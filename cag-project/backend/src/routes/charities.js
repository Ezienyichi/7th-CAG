const router = require("express").Router();
const prisma = require("../utils/prisma");
const { authenticate, authorize } = require("../middleware/auth");

router.get("/", async (req, res, next) => {
  try {
    const { sdg, search } = req.query;
    const where = {};
    if (sdg) where.sdgGoals = { has: parseInt(sdg) };
    if (search) where.OR = [{ name: { contains: search, mode: "insensitive" } }, { description: { contains: search, mode: "insensitive" } }];
    const charities = await prisma.charity.findMany({ where, include: { user: { select: { id:true, name:true } }, _count: { select: { artworks:true } } } });
    res.json({ charities });
  } catch (err) { next(err); }
});

router.get("/:id", async (req, res, next) => {
  try {
    const charity = await prisma.charity.findUnique({ where: { id: req.params.id }, include: { user: { select: { id:true, name:true, avatar:true } }, artworks: { where: { status: "ACTIVE" }, take: 12 }, _count: { select: { artworks:true, payouts:true } } } });
    if (!charity) return res.status(404).json({ error: "Not found" });
    res.json({ charity });
  } catch (err) { next(err); }
});

router.post("/", authenticate, authorize("CHARITY","ADMIN"), async (req, res, next) => {
  try {
    const { name, description, logo, coverImage, registrationNo, sdgGoals, website, country } = req.body;
    const charity = await prisma.charity.create({ data: { userId: req.user.id, name, description, logo, coverImage, registrationNo, sdgGoals: sdgGoals||[], website, country } });
    res.status(201).json({ charity });
  } catch (err) { next(err); }
});

module.exports = router;
