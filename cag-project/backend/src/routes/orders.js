const router = require("express").Router();
const prisma = require("../utils/prisma");
const { authenticate, authorize } = require("../middleware/auth");
const { v4: uuid } = require("uuid");

router.get("/", authenticate, async (req, res, next) => {
  try {
    const where = req.user.role === "ADMIN" ? {} : { buyerId: req.user.id };
    const orders = await prisma.order.findMany({ where, orderBy: { createdAt: "desc" }, include: { items: { include: { artwork: { select: { id:true, title:true, images:true, emoji:true } } } }, certificates: true } });
    res.json({ orders });
  } catch (err) { next(err); }
});

router.get("/:id", authenticate, async (req, res, next) => {
  try {
    const order = await prisma.order.findUnique({ where: { id: req.params.id }, include: { items: { include: { artwork: true } }, buyer: { select: { id:true, name:true, email:true } }, certificates: true } });
    if (!order) return res.status(404).json({ error: "Not found" });
    if (order.buyerId !== req.user.id && req.user.role !== "ADMIN") return res.status(403).json({ error: "Forbidden" });
    res.json({ order });
  } catch (err) { next(err); }
});

module.exports = router;
