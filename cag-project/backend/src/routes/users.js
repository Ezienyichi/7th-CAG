const router = require("express").Router();
const prisma = require("../utils/prisma");
const { authenticate } = require("../middleware/auth");

router.get("/profile/:id", async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.params.id }, select: { id:true, name:true, avatar:true, bio:true, location:true, website:true, role:true, createdAt:true, artistProfile:true, charityProfile:true, _count: { select: { artworks:true, reviews:true } } } });
    if (!user) return res.status(404).json({ error: "Not found" });
    res.json({ user });
  } catch (err) { next(err); }
});

router.put("/profile", authenticate, async (req, res, next) => {
  try {
    const { name, bio, location, website, avatar } = req.body;
    const user = await prisma.user.update({ where: { id: req.user.id }, data: { name, bio, location, website, avatar }, select: { id:true, name:true, email:true, role:true, avatar:true, bio:true, location:true, website:true } });
    res.json({ user });
  } catch (err) { next(err); }
});

module.exports = router;
