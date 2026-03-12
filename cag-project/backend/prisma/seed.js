const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");
const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding Change Art Gallery database...");

  // Admin user
  const adminHash = await bcrypt.hash("admin123456", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@changeartgallery.com" },
    update: {},
    create: { email: "admin@changeartgallery.com", passwordHash: adminHash, name: "CAG Admin", role: "ADMIN" },
  });

  // Demo artist
  const artistHash = await bcrypt.hash("artist123456", 12);
  const artist = await prisma.user.upsert({
    where: { email: "amara@demo.com" },
    update: {},
    create: { email: "amara@demo.com", passwordHash: artistHash, name: "Amara Okafor", role: "ARTIST", bio: "Contemporary African artist exploring identity through mixed media", location: "Lagos, Nigeria", avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&q=80" },
  });
  await prisma.artistProfile.upsert({
    where: { userId: artist.id },
    update: {},
    create: { userId: artist.id, displayName: "Amara Okafor", specialty: "Mixed Media", medium: ["Oil","Acrylic","Mixed Media"], verified: true },
  });

  // Demo charity
  const charityHash = await bcrypt.hash("charity123456", 12);
  const charityUser = await prisma.user.upsert({
    where: { email: "wateraid@demo.com" },
    update: {},
    create: { email: "wateraid@demo.com", passwordHash: charityHash, name: "Clean Water Initiative", role: "CHARITY" },
  });
  const charity = await prisma.charity.upsert({
    where: { userId: charityUser.id },
    update: {},
    create: { userId: charityUser.id, name: "Clean Water Initiative", description: "Providing clean water access to communities across Sub-Saharan Africa", sdgGoals: [6, 3], country: "Kenya", verified: true },
  });

  // Demo buyer
  const buyerHash = await bcrypt.hash("buyer123456", 12);
  await prisma.user.upsert({
    where: { email: "buyer@demo.com" },
    update: {},
    create: { email: "buyer@demo.com", passwordHash: buyerHash, name: "Demo Buyer", role: "BUYER" },
  });

  // Demo artworks
  const artworks = [
    { title: "Roots of Tomorrow", description: "A vibrant exploration of African heritage meeting contemporary vision", price: 450, medium: "Oil on Canvas", dimensions: "80 × 100 cm", year: 2024, emoji: "🌍", sdgGoals: [4, 10], tags: ["contemporary", "african", "oil"], charityPercent: 30, featured: true,
      images: [{ url: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80", label: "Front View" }, { url: "https://images.unsplash.com/photo-1580136579312-94651dfd596d?w=800&q=80", label: "Detail" }] },
    { title: "Ocean Whispers", description: "Abstract seascape reflecting the power and fragility of marine ecosystems", price: 620, medium: "Acrylic on Canvas", dimensions: "90 × 120 cm", year: 2024, emoji: "🌊", sdgGoals: [14, 13], tags: ["abstract", "seascape", "environmental"], charityPercent: 35, featured: true,
      images: [{ url: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=800&q=80", label: "Front View" }, { url: "https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?w=800&q=80", label: "Close Up" }] },
    { title: "Unity in Colour", description: "Bold geometric patterns celebrating cultural diversity and inclusion", price: 380, medium: "Mixed Media", dimensions: "70 × 70 cm", year: 2023, emoji: "🎨", sdgGoals: [10, 16], tags: ["geometric", "diversity", "mixed-media"], charityPercent: 25,
      images: [{ url: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=800&q=80", label: "Front View" }] },
  ];

  for (const a of artworks) {
    await prisma.artwork.create({ data: { ...a, artistId: artist.id, charityId: charity.id } });
  }

  // Demo coupon
  await prisma.coupon.upsert({
    where: { code: "WELCOME10" },
    update: {},
    create: { code: "WELCOME10", discount: 10, isPercent: true, maxUses: 100 },
  });

  console.log("✅ Seed complete!");
}

main().catch(console.error).finally(() => prisma.$disconnect());
