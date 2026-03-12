const router = require("express").Router();
const prisma = require("../utils/prisma");
const { authenticate } = require("../middleware/auth");

router.get("/artwork/:artworkId", async (req, res, next) => {
  try {
    const reviews = await prisma.review.findMany({ where: { artworkId: req.params.artworkId }, include: { user: { select: { id:true, name:true, avatar:true } } }, orderBy: { createdAt: "desc" } });
    res.json({ reviews });
  } catch (err) { next(err); }
});

router.post("/", authenticate, async (req, res, next) => {
  try {
    const { artworkId, rating, comment } = req.body;
    const review = await prisma.review.upsert({ where: { userId_artworkId: { userId: req.user.id, artworkId } }, update: { rating, comment }, create: { userId: req.user.id, artworkId, rating, comment } });
    res.status(201).json({ review });
  } catch (err) { next(err); }
});

module.exports = router;
