const router = require("express").Router();
const prisma = require("../utils/prisma");
const { authenticate, authorize } = require("../middleware/auth");

router.get("/artist", authenticate, authorize("ARTIST"), async (req, res, next) => {
  try {
    const [artworks, orders, profile] = await Promise.all([
      prisma.artwork.findMany({ where: { artistId: req.user.id }, include: { _count: { select: { reviews:true, wishlistItems:true } } } }),
      prisma.orderItem.findMany({ where: { artwork: { artistId: req.user.id } }, include: { order: true, artwork: { select: { title:true, price:true } } } }),
      prisma.artistProfile.findUnique({ where: { userId: req.user.id } }),
    ]);
    const totalRevenue = orders.reduce((s, i) => s + i.price, 0);
    const totalSales = orders.length;
    res.json({ artworks, orders, profile, stats: { totalRevenue, totalSales, totalArtworks: artworks.length, totalViews: artworks.reduce((s, a) => s + a.views, 0) } });
  } catch (err) { next(err); }
});

router.get("/buyer", authenticate, async (req, res, next) => {
  try {
    const [orders, wishlist, cart] = await Promise.all([
      prisma.order.findMany({ where: { buyerId: req.user.id }, include: { items: { include: { artwork: true } }, certificates: true }, orderBy: { createdAt: "desc" } }),
      prisma.wishlistItem.findMany({ where: { userId: req.user.id }, include: { artwork: { include: { artist: { select: { name:true } } } } } }),
      prisma.cartItem.findMany({ where: { userId: req.user.id }, include: { artwork: { include: { artist: { select: { name:true } } } } } }),
    ]);
    res.json({ orders, wishlist, cart, stats: { totalOrders: orders.length, totalSpent: orders.reduce((s, o) => s + o.total, 0), totalDonated: orders.reduce((s, o) => s + o.charityAmount, 0) } });
  } catch (err) { next(err); }
});

router.get("/charity", authenticate, authorize("CHARITY"), async (req, res, next) => {
  try {
    const charity = await prisma.charity.findUnique({ where: { userId: req.user.id }, include: { artworks: { include: { _count: { select: { reviews:true } } } }, payouts: { orderBy: { createdAt: "desc" } } } });
    if (!charity) return res.status(404).json({ error: "Charity profile not found" });
    res.json({ charity, stats: { totalReceived: charity.totalReceived, totalArtworks: charity.artworks.length, totalPayouts: charity.payouts.length } });
  } catch (err) { next(err); }
});

router.get("/admin", authenticate, authorize("ADMIN"), async (req, res, next) => {
  try {
    const [users, artworks, orders, charities] = await Promise.all([
      prisma.user.count(), prisma.artwork.count(), prisma.order.count(), prisma.charity.count(),
    ]);
    const revenue = await prisma.order.aggregate({ _sum: { total: true, charityAmount: true, platformFee: true } });
    res.json({ stats: { users, artworks, orders, charities, totalRevenue: revenue._sum.total || 0, totalDonated: revenue._sum.charityAmount || 0, platformRevenue: revenue._sum.platformFee || 0 } });
  } catch (err) { next(err); }
});

module.exports = router;
