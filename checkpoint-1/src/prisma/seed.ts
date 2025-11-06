import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.user.deleteMany();
  await prisma.product.deleteMany();
  await prisma.order.deleteMany();

  const users = await prisma.user.createMany({
    data: [
      { name: "Rizqi", email: "rizqi@example.com" },
      { name: "Kafa", email: "kafa@example.com" },
      { name: "Muntaqa", email: "muntaqa@example.com" },
    ],
  });

  const products = await prisma.product.createMany({
    data: [
      { name: "Mie Ayam", price: 10000, stock: 10 },
      { name: "Bakso", price: 12000, stock: 12 },
      { name: "Soto", price: 15000, stock: 15 },
      { name: "Nasi Goreng", price: 10000, stock: 8 },
      { name: "Gado-Gado", price: 9000, stock: 20 },
      { name: "Pecel Lele", price: 15000, stock: 5 },
      { name: "Sop Buntut", price: 8000, stock: 15 },
      { name: "Ayam Goreng", price: 11000, stock: 7 },
      { name: "Rendang", price: 20000, stock: 4 },
      { name: "Nasi Uduk", price: 7000, stock: 25 },
    ],
  });

  await prisma.order.createMany({
    data: [
      { userId: 1, productId: 1, quantity: 2 },
      { userId: 2, productId: 2, quantity: 1 },
      { userId: 3, productId: 3, quantity: 3 },
      { userId: 1, productId: 4, quantity: 2 },
      { userId: 2, productId: 5, quantity: 1 },
      { userId: 3, productId: 6, quantity: 3 },
      { userId: 1, productId: 7, quantity: 2 },
      { userId: 2, productId: 8, quantity: 1 },
      { userId: 3, productId: 9, quantity: 3 },
      { userId: 1, productId: 10, quantity: 2 },
      { userId: 2, productId: 1, quantity: 1 },
      { userId: 3, productId: 2, quantity: 3 },
      { userId: 1, productId: 3, quantity: 2 },
      { userId: 2, productId: 4, quantity: 1 },
      { userId: 3, productId: 5, quantity: 3 },
      { userId: 1, productId: 6, quantity: 2 },
      { userId: 2, productId: 7, quantity: 1 },
      { userId: 3, productId: 8, quantity: 3 },
      { userId: 1, productId: 9, quantity: 2 },
      { userId: 2, productId: 10, quantity: 1 },
      { userId: 3, productId: 1, quantity: 3 },
    ],
  });
}

main()
  .then(() => {
    console.log("Seeding completed.");
  })
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
