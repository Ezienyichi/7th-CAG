const router = require("express").Router();
const prisma = require("../utils/prisma");
const { authenticate, authorize } = require("../middleware/auth");

router.post("/validate", authenticate, async (req, res, next) => {
  try {
    const { code } = req.body;
    const coupon = await prisma.coupon.findUnique({ where: { code } });
    if (!coupon || !coupon.active) return res.status(404).json({ error: "Invalid coupon" });
    if (coupon.expiresAt && coupon.expiresAt < new Date()) return res.status(400).json({ error: "Coupon expired" });
    if (coupon.maxUses && coupon.usedCount >= coupon.maxUses) return res.status(400).json({ error: "Coupon fully redeemed" });
    res.json({ coupon: { code: coupon.code, discount: coupon.discount, isPercent: coupon.isPercent } });
  } catch (err) { next(err); }
});

router.post("/", authenticate, authorize("ADMIN"), async (req, res, next) => {
  try {
    const coupon = await prisma.coupon.create({ data: req.body });
    res.status(201).json({ coupon });
  } catch (err) { next(err); }
});

module.exports = router;
