import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.user.deleteMany();
  await prisma.supplier.deleteMany();
  await prisma.product.deleteMany();
  await prisma.order.deleteMany();

  const users = await prisma.user.createMany({
    data: [
      {
        name: "Rizqi",
        email: "rizqi@example.com",
        profile: "src/uploads/profile-icon.jpg",
        point: 10,
        password: "password1",
      },
      {
        name: "Kafa",
        email: "kafa@example.com",
        profile: "src/uploads/profile-icon.jpg",
        point: 20,
        password: "password2",
      },
      {
        name: "Muntaqa",
        email: "muntaqa@example.com",
        profile: "src/uploads/profile-icon.jpg",
        point: 30,
        password: "password3",
      },
    ],
  });

  const suppliers = await prisma.supplier.createMany({
    data: [
      {
        username: "Pak Aman",
        password:
          "$2a$10$sr0hHHZ0j.JWVE0lwc9PTOD3s3dvKEIlO0OXyQCmYDS8WH0Fq7d6.",
        role: "supplier",
        stocks: 50,
      },
      {
        username: "Mas Budi",
        password:
          "$2a$10$sr0hHHZ0j.JWVE0lwc9PTOD3s3dvKEIlO0OXyQCmYDS8WH0Fq7d6.",
        role: "supplier",
        stocks: 60,
      },
      {
        username: "Mbak Cinta",
        password:
          "$2a$10$sr0hHHZ0j.JWVE0lwc9PTOD3s3dvKEIlO0OXyQCmYDS8WH0Fq7d6.",
        role: "supplier",
        stocks: 70,
      },
      {
        username: "Bu Dewi",
        password:
          "$2a$10$sr0hHHZ0j.JWVE0lwc9PTOD3s3dvKEIlO0OXyQCmYDS8WH0Fq7d6.",
        role: "supplier",
        stocks: 80,
      },
      {
        username: "Pak Erwin",
        password:
          "$2a$10$sr0hHHZ0j.JWVE0lwc9PTOD3s3dvKEIlO0OXyQCmYDS8WH0Fq7d6.",
        role: "supplier",
        stocks: 90,
      },
      {
        username: "Bu Fatimah",
        password:
          "$2a$10$sr0hHHZ0j.JWVE0lwc9PTOD3s3dvKEIlO0OXyQCmYDS8WH0Fq7d6.",
        role: "supplier",
        stocks: 100,
      },
      {
        username: "Mas Guntur",
        password:
          "$2a$10$sr0hHHZ0j.JWVE0lwc9PTOD3s3dvKEIlO0OXyQCmYDS8WH0Fq7d6.",
        role: "supplier",
        stocks: 110,
      },
      {
        username: "Mbak Hani",
        password:
          "$2a$10$sr0hHHZ0j.JWVE0lwc9PTOD3s3dvKEIlO0OXyQCmYDS8WH0Fq7d6.",
        role: "supplier",
        stocks: 120,
      },
      {
        username: "Pak Irfan",
        password:
          "$2a$10$sr0hHHZ0j.JWVE0lwc9PTOD3s3dvKEIlO0OXyQCmYDS8WH0Fq7d6.",
        role: "supplier",
        stocks: 130,
      },
      {
        username: "Bu Juwita",
        password:
          "$2a$10$sr0hHHZ0j.JWVE0lwc9PTOD3s3dvKEIlO0OXyQCmYDS8WH0Fq7d6.",
        role: "supplier",
        stocks: 140,
      },
    ],
  });

  const products = await prisma.product.createMany({
    data: [
      {
        name: "Mie Ayam",
        price: 10000,
        supplierId: 1,
        stock: 10,
        image: "src/uploads/qustion_mark.jpg",
      },
      {
        name: "Bakso",
        price: 12000,
        supplierId: 2,
        stock: 15,
        image: "src/uploads/qustion_mark.jpg",
      },
      {
        name: "Soto",
        price: 15000,
        supplierId: 3,
        stock: 20,
        image: "src/uploads/qustion_mark.jpg",
      },
      {
        name: "Nasi Goreng",
        price: 10000,
        supplierId: 4,
        stock: 25,
        image: "src/uploads/qustion_mark.jpg",
      },
      {
        name: "Gado-Gado",
        price: 9000,
        supplierId: 5,
        stock: 30,
        image: "src/uploads/qustion_mark.jpg",
      },
      {
        name: "Pecel Lele",
        price: 15000,
        supplierId: 6,
        stock: 35,
        image: "src/uploads/qustion_mark.jpg",
      },
      {
        name: "Sop Buntut",
        price: 8000,
        supplierId: 7,
        stock: 40,
        image: "src/uploads/qustion_mark.jpg",
      },
      {
        name: "Ayam Goreng",
        price: 11000,
        supplierId: 8,
        stock: 45,
        image: "src/uploads/qustion_mark.jpg",
      },
      {
        name: "Rendang",
        price: 20000,
        supplierId: 9,
        stock: 50,
        image: "src/uploads/qustion_mark.jpg",
      },
      {
        name: "Nasi Uduk",
        price: 7000,
        supplierId: 10,
        stock: 55,
        image: "src/uploads/qustion_mark.jpg",
      },
    ],
  });

  const orders = await prisma.order.createMany({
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
