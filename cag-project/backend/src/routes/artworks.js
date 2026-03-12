const router = require("express").Router();
const prisma = require("../utils/prisma");
const { authenticate, authorize } = require("../middleware/auth");

router.get("/", async (req, res, next) => {
  try {
    const { page=1, limit=12, sdg, medium, minPrice, maxPrice, sort, search, featured, artistId, charityId } = req.query;
    const where = { status: "ACTIVE" };
    if (sdg) where.sdgGoals = { has: parseInt(sdg) };
    if (medium) where.medium = { contains: medium, mode: "insensitive" };
    if (minPrice || maxPrice) where.price = { ...(minPrice && { gte: parseFloat(minPrice) }), ...(maxPrice && { lte: parseFloat(maxPrice) }) };
    if (search) where.OR = [{ title: { contains: search, mode: "insensitive" } }, { description: { contains: search, mode: "insensitive" } }];
    if (featured === "true") where.featured = true;
    if (artistId) where.artistId = artistId;
    if (charityId) where.charityId = charityId;
    const orderBy = sort === "price_asc" ? { price: "asc" } : sort === "price_desc" ? { price: "desc" } : sort === "popular" ? { views: "desc" } : { createdAt: "desc" };
    const [artworks, total] = await Promise.all([
      prisma.artwork.findMany({ where, orderBy, skip: (parseInt(page)-1)*parseInt(limit), take: parseInt(limit), include: { artist: { select: { id:true, name:true, avatar:true } }, charity: { select: { id:true, name:true, logo:true } }, _count: { select: { reviews:true } } } }),
      prisma.artwork.count({ where }),
    ]);
    res.json({ artworks, total, page: parseInt(page), pages: Math.ceil(total/parseInt(limit)) });
  } catch (err) { next(err); }
});

router.get("/:id", async (req, res, next) => {
  try {
    const artwork = await prisma.artwork.update({ where: { id: req.params.id }, data: { views: { increment: 1 } },
      include: { artist: { select: { id:true, name:true, avatar:true, bio:true, artistProfile:true } }, charity: { select: { id:true, name:true, logo:true, description:true, sdgGoals:true } }, reviews: { include: { user: { select: { id:true, name:true, avatar:true } } }, orderBy: { createdAt: "desc" }, take: 10 }, _count: { select: { reviews:true, wishlistItems:true } } } });
    if (!artwork) return res.status(404).json({ error: "Artwork not found" });
    res.json({ artwork });
  } catch (err) { next(err); }
});

router.post("/", authenticate, authorize("ARTIST","ADMIN"), async (req, res, next) => {
  try {
    const { title, description, price, medium, dimensions, year, edition, emoji, images, video, videoThumb, sdgGoals, charityPercent, charityId, tags } = req.body;
    const artwork = await prisma.artwork.create({ data: { title, description, price: parseFloat(price), medium, dimensions, year: year ? parseInt(year) : null, edition, emoji, images: images||[], video, videoThumb, sdgGoals: sdgGoals||[], charityPercent: charityPercent ? parseFloat(charityPercent) : 30, charityId, tags: tags||[], artistId: req.user.id } });
    res.status(201).json({ artwork });
  } catch (err) { next(err); }
});

router.put("/:id", authenticate, authorize("ARTIST","ADMIN"), async (req, res, next) => {
  try {
    const existing = await prisma.artwork.findUnique({ where: { id: req.params.id } });
    if (!existing) return res.status(404).json({ error: "Not found" });
    if (existing.artistId !== req.user.id && req.user.role !== "ADMIN") return res.status(403).json({ error: "Forbidden" });
    const artwork = await prisma.artwork.update({ where: { id: req.params.id }, data: req.body });
    res.json({ artwork });
  } catch (err) { next(err); }
});

router.delete("/:id", authenticate, authorize("ARTIST","ADMIN"), async (req, res, next) => {
  try {
    const existing = await prisma.artwork.findUnique({ where: { id: req.params.id } });
    if (!existing) return res.status(404).json({ error: "Not found" });
    if (existing.artistId !== req.user.id && req.user.role !== "ADMIN") return res.status(403).json({ error: "Forbidden" });
    await prisma.artwork.update({ where: { id: req.params.id }, data: { status: "ARCHIVED" } });
    res.json({ message: "Archived" });
  } catch (err) { next(err); }
});

module.exports = router;
