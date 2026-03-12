const router = require("express").Router();
const prisma = require("../utils/prisma");
const { authenticate } = require("../middleware/auth");
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
const { v4: uuid } = require("uuid");

// Create checkout session
router.post("/checkout", authenticate, async (req, res, next) => {
  try {
    const { items, couponCode, shippingAddress } = req.body;
    if (!items?.length) return res.status(400).json({ error: "No items" });

    const artworkIds = items.map(i => i.artworkId);
    const artworks = await prisma.artwork.findMany({ where: { id: { in: artworkIds }, status: "ACTIVE" }, include: { charity: true, artist: true } });
    if (artworks.length !== items.length) return res.status(400).json({ error: "Some artworks unavailable" });

    let discount = 0;
    if (couponCode) {
      const coupon = await prisma.coupon.findUnique({ where: { code: couponCode } });
      if (coupon?.active && (!coupon.expiresAt || coupon.expiresAt > new Date()) && (!coupon.maxUses || coupon.usedCount < coupon.maxUses)) {
        discount = coupon.isPercent ? coupon.discount : coupon.discount;
      }
    }

    const subtotal = artworks.reduce((sum, a) => sum + a.price, 0);
    const discountAmount = discount > 0 ? (discount <= 100 ? subtotal * discount / 100 : Math.min(discount, subtotal)) : 0;
    const total = Math.max(subtotal - discountAmount, 0);
    const platformFee = total * (parseFloat(process.env.STRIPE_PLATFORM_FEE_PERCENT || 5) / 100);

    const lineItems = artworks.map(a => ({
      price_data: { currency: "gbp", product_data: { name: a.title, description: `By ${a.artist.name} • ${a.charityPercent}% to ${a.charity.name}`, images: Array.isArray(a.images) && a.images[0]?.url ? [a.images[0].url] : [] }, unit_amount: Math.round(a.price * 100) },
      quantity: 1,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: lineItems,
      customer_email: req.user.email,
      metadata: { userId: req.user.id, artworkIds: JSON.stringify(artworkIds), couponCode: couponCode || "" },
      success_url: `${process.env.FRONTEND_URL}/order-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_URL}/cart`,
    });

    res.json({ sessionId: session.id, url: session.url });
  } catch (err) { next(err); }
});

// Stripe Connect onboarding
router.post("/connect/onboard", authenticate, async (req, res, next) => {
  try {
    let accountId = req.user.stripeAccountId;
    if (!accountId) {
      const account = await stripe.accounts.create({ type: "express", email: req.user.email, metadata: { userId: req.user.id } });
      accountId = account.id;
      await prisma.user.update({ where: { id: req.user.id }, data: { stripeAccountId: accountId } });
    }
    const link = await stripe.accountLinks.create({ account: accountId, refresh_url: `${process.env.FRONTEND_URL}/dashboard`, return_url: `${process.env.FRONTEND_URL}/dashboard`, type: "account_onboarding" });
    res.json({ url: link.url });
  } catch (err) { next(err); }
});

// Webhook
router.post("/webhook", async (req, res) => {
  const sig = req.headers["stripe-signature"];
  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    return res.status(400).json({ error: `Webhook Error: ${err.message}` });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const { userId, artworkIds, couponCode } = session.metadata;
    const ids = JSON.parse(artworkIds);
    const artworks = await prisma.artwork.findMany({ where: { id: { in: ids } }, include: { charity: true, artist: true } });
    const subtotal = artworks.reduce((s, a) => s + a.price, 0);
    const platformFeePercent = parseFloat(process.env.STRIPE_PLATFORM_FEE_PERCENT || 5);
    const platformFee = subtotal * platformFeePercent / 100;
    const charityAmount = artworks.reduce((s, a) => s + a.price * a.charityPercent / 100, 0);
    const artistPayout = subtotal - charityAmount - platformFee;

    const order = await prisma.order.create({
      data: {
        orderNumber: `CAG-${Date.now().toString(36).toUpperCase()}`,
        buyerId: userId, subtotal, charityAmount, platformFee, artistPayout, total: subtotal,
        stripePaymentId: session.payment_intent, couponCode, status: "PAID",
        items: { create: artworks.map(a => ({ artworkId: a.id, price: a.price })) },
      },
    });

    // Generate certificates
    for (const a of artworks) {
      await prisma.certificate.create({
        data: { certNumber: `COA-${uuid().split("-")[0].toUpperCase()}`, orderId: order.id, artworkId: a.id,
          buyerName: (await prisma.user.findUnique({ where: { id: userId } })).name,
          artistName: a.artist.name, artworkTitle: a.title },
      });
    }

    // Mark artworks as sold
    await prisma.artwork.updateMany({ where: { id: { in: ids } }, data: { status: "SOLD" } });

    // Update coupon usage
    if (couponCode) await prisma.coupon.update({ where: { code: couponCode }, data: { usedCount: { increment: 1 } } }).catch(() => {});
  }

  res.json({ received: true });
});

module.exports = router;
