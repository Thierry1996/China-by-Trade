import { PrismaClient, UserRole, LeadSource, LeadStatus } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding CBT database...");

  const [admin, buyer] = await Promise.all([
    prisma.user.upsert({
      where: { email: "admin@chinabytrade.com" },
      update: {},
      create: {
        email: "admin@chinabytrade.com",
        name: "CBT Admin",
        role: UserRole.SUPER_ADMIN,
        country: "China",
      },
    }),
    prisma.user.upsert({
      where: { email: "buyer@example.com" },
      update: {},
      create: {
        email: "buyer@example.com",
        name: "Jane Doe",
        role: UserRole.BUYER,
        country: "Nigeria",
        company: "Lagos Linen Co.",
        phone: "+2348000000000",
      },
    }),
  ]);

  // Wipe suppliers and reseed (no natural unique key on Supplier.name)
  await prisma.supplier.deleteMany();
  await prisma.supplier.createMany({
    data: [
      { name: "Quanzhou Hengtai Leather Co., Ltd.", city: "Quanzhou", yearsActive: 12, verified: true, rating: 4.8, auditScore: 92, certifications: ["ISO9001", "BSCI", "SLF"] },
      { name: "Foshan Lianhe Kitchen Appliance Co.", city: "Foshan", yearsActive: 9, verified: true, rating: 4.7, auditScore: 89, certifications: ["ISO9001", "CE"] },
      { name: "Shenzhen Yuanda Electronics Ltd.", city: "Shenzhen", yearsActive: 15, verified: true, rating: 4.9, auditScore: 95, certifications: ["ISO9001", "FCC", "RoHS"] },
      { name: "Yiwu Baoli Textiles Co.", city: "Yiwu", yearsActive: 7, verified: false, rating: 4.4, auditScore: 78, certifications: ["OEKO-TEX"] },
      { name: "Guangzhou Jincheng Solar Co.", city: "Guangzhou", yearsActive: 11, verified: true, rating: 4.8, auditScore: 91, certifications: ["IEC", "TUV", "CE"] },
    ],
  });

  await prisma.lead.createMany({
    data: [
      {
        name: "Carlos Mendoza",
        email: "carlos@mendozaimports.mx",
        phone: "+521555000000",
        country: "Mexico",
        product: "Air fryers — 5L CE certified",
        quantity: "2,000 units",
        budget: "$120,000",
        source: LeadSource.CONSULTATION,
        status: LeadStatus.QUALIFIED,
        tags: ["kitchen", "MX"],
      },
      {
        name: "Adaeze Okafor",
        email: "adaeze@lagoslinen.ng",
        phone: "+2348012345678",
        country: "Nigeria",
        product: "Hotel-grade linen sheets",
        quantity: "5,000 sets",
        source: LeadSource.CONTACT,
        status: LeadStatus.PROPOSAL,
        tags: ["textiles", "hospitality"],
      },
    ],
    skipDuplicates: true,
  });

  await prisma.testimonial.createMany({
    data: [
      {
        name: "Carlos Mendoza",
        company: "Mendoza Imports",
        country: "Mexico",
        quote: "From RFQ to factory floor in 11 days. Best sourcing partner we've used.",
        rating: 5,
        verified: true,
        published: true,
      },
      {
        name: "Adaeze Okafor",
        company: "Lagos Linen Co.",
        country: "Nigeria",
        quote: "CBT replaced our broker and three middlemen. Our cost per container dropped 22%.",
        rating: 5,
        verified: true,
        published: true,
      },
    ],
    skipDuplicates: true,
  });

  await prisma.blogPost.upsert({
    where: { slug: "sourcing-leather-footwear-from-quanzhou" },
    update: {},
    create: {
      slug: "sourcing-leather-footwear-from-quanzhou",
      title: "Sourcing Leather Footwear From Quanzhou: The Honest Playbook",
      excerpt:
        "Quanzhou makes more shoes than most countries. Here's how to pick the right factory.",
      body: "Full article body…",
      cover: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1600&q=80",
      author: "Wei Zhang",
      category: "Sourcing",
      tags: ["leather", "footwear", "Quanzhou"],
      readTime: 9,
      publishedAt: new Date(),
    },
  });

  console.log({
    users: [admin.email, buyer.email],
    suppliers: 5,
    leads: 2,
    testimonials: 2,
    posts: 1,
  });
}

main()
  .then(async () => await prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
