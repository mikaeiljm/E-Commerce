import { prisma } from "../src/config/database";

async function main() {
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();

  const electronics = await prisma.category.create({
    data: { name: "لوازم الکترونیکی", slug: "electronics" },
  });

  const books = await prisma.category.create({
    data: { name: "کتاب", slug: "books" },
  });

  await prisma.product.createMany({
    data: [
      {
        name: "هدفون بلوتوثی",
        description: "هدفون بی‌سیم",
        price: 1500000,
        stock: 20,
        categoryId: electronics.id,
      },
      {
        name: "ماوس بی‌سیم",
        description: "ماوس ارگونومیک",
        price: 450000,
        stock: 50,
        categoryId: electronics.id,
      },
      {
        name: "کتاب جاوااسکریپت",
        description: "آموزش مقدماتی",
        price: 300000,
        stock: 100,
        categoryId: books.id,
      },
    ],
  });

  console.log("Seed completed");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
