const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { z } = require("zod");
const prisma = require("../utils/prisma");
const { authenticate } = require("../middleware/auth");
const { validate } = require("../middleware/validate");

const registerSchema = z.object({ email: z.string().email(), password: z.string().min(8), name: z.string().min(2), role: z.enum(["BUYER","ARTIST","CHARITY"]).optional() });
const loginSchema = z.object({ email: z.string().email(), password: z.string() });
const signToken = (userId) => jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "7d" });

router.post("/register", validate(registerSchema), async (req, res, next) => {
  try {
    const { email, password, name, role } = req.body;
    if (await prisma.user.findUnique({ where: { email } })) return res.status(409).json({ error: "Email already registered" });
    const passwordHash = await bcrypt.hash(password, 12);
    const user = await prisma.user.create({ data: { email, passwordHash, name, role: role || "BUYER" }, select: { id:true, email:true, name:true, role:true, avatar:true, createdAt:true } });
    if (user.role === "ARTIST") await prisma.artistProfile.create({ data: { userId: user.id, displayName: name } });
    res.status(201).json({ user, token: signToken(user.id) });
  } catch (err) { next(err); }
});

router.post("/login", validate(loginSchema), async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) return res.status(401).json({ error: "Invalid credentials" });
    res.json({ user: { id: user.id, email: user.email, name: user.name, role: user.role, avatar: user.avatar }, token: signToken(user.id) });
  } catch (err) { next(err); }
});

router.get("/me", authenticate, async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.user.id }, select: { id:true, email:true, name:true, role:true, avatar:true, bio:true, location:true, website:true, createdAt:true } });
    res.json({ user });
  } catch (err) { next(err); }
});

module.exports = router;
