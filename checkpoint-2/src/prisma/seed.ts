import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.user.deleteMany();
  await prisma.post.deleteMany();
  await prisma.comment.deleteMany();
  await prisma.category.deleteMany();

  const user1 = await prisma.user.create({
    data: {
      name: "Rizqi Kafa",
      email: "rizqi@example.com",
    },
  });

  const user2 = await prisma.user.create({
    data: {
      name: "Kafa Muntaqa",
      email: "kafa@example.com",
    },
  });

  const catTech = await prisma.category.create({
    data: { name: "Technology" },
  });

  const catEdu = await prisma.category.create({
    data: { name: "Education" },
  });

  const catLife = await prisma.category.create({
    data: { name: "Lifestyle" },
  });

  const post1 = await prisma.post.create({
    data: {
      title: "Belajar Prisma ORM",
      content: "Prisma membuat relasi database jadi mudah sekali!",
      authorId: user1.id,
      categories: {
        connect: [{ id: catTech.id }, { id: catEdu.id }],
      },
    },
  });

  const post2 = await prisma.post.create({
    data: {
      title: "Tips Menjaga Keseimbangan Hidup",
      content: "Antara kerja dan istirahat harus seimbang!",
      authorId: user2.id,
      categories: {
        connect: [{ id: catLife.id }],
      },
    },
  });

  const post3 = await prisma.post.create({
    data: {
      title: "Tips Memperbaiki Komputer",
      content: "Langkah-langkah dasar memperbaiki komputer sendiri di rumah.",
      authorId: user2.id,
      categories: {
        connect: [{ id: catTech.id }],
      },
    },
  });

  await prisma.comment.createMany({
    data: [
      { text: "Wah, artikelnya bermanfaat!", postId: post1.id },
      { text: "Terima kasih!", postId: post1.id },
      { text: "Mantap!", postId: post1.id },
      { text: "Terima kasih sudah berbagi!", postId: post2.id },
      { text: "Sangat menginspirasi!", postId: post2.id },
      { text: "Terima kasih!", postId: post2.id },
      { text: "Ini yang saya cari!", postId: post3.id },
      { text: "Sangat membantu!", postId: post3.id },
      { text: "Terima kasih banyak!", postId: post3.id },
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
