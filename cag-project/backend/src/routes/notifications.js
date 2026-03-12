const router = require("express").Router();
const prisma = require("../utils/prisma");
const { authenticate } = require("../middleware/auth");

router.get("/", authenticate, async (req, res, next) => {
  try {
    const notifications = await prisma.notification.findMany({ where: { userId: req.user.id }, orderBy: { createdAt: "desc" }, take: 50 });
    const unread = await prisma.notification.count({ where: { userId: req.user.id, read: false } });
    res.json({ notifications, unread });
  } catch (err) { next(err); }
});

router.put("/read-all", authenticate, async (req, res, next) => {
  try {
    await prisma.notification.updateMany({ where: { userId: req.user.id, read: false }, data: { read: true } });
    res.json({ message: "All marked read" });
  } catch (err) { next(err); }
});

module.exports = router;
