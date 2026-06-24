import { PrismaClient } from "@prisma/client";
import { hashPassword, hashPin } from "../lib/password";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  const categories = await Promise.all(
    [
      { name: "Animals", slug: "animals", emoji: "🦁", color: "from-amber-100 to-orange-200" },
      { name: "Space", slug: "space", emoji: "🚀", color: "from-indigo-100 to-violet-200" },
      { name: "Fairy Tales", slug: "fairy-tales", emoji: "🧚", color: "from-pink-100 to-rose-200" },
      { name: "Dinosaurs", slug: "dinosaurs", emoji: "🦖", color: "from-green-100 to-emerald-200" },
      { name: "Ocean", slug: "ocean", emoji: "🌊", color: "from-cyan-100 to-sky-200" },
    ].map((c) =>
      prisma.category.upsert({
        where: { slug: c.slug },
        update: c,
        create: c,
      })
    )
  );

  const authors = await Promise.all(
    ["Lily Starlight", "Max Orion", "Emma Dreamweaver", "Rex Boulder", "Coral Waters"].map(
      (name) =>
        prisma.author.upsert({
          where: { id: name.toLowerCase().replace(/\s/g, "-") },
          update: { name },
          create: { id: name.toLowerCase().replace(/\s/g, "-"), name },
        })
    )
  );

  const booksData = [
    {
      title: "The Magic Tree House",
      authorId: authors[0].id,
      description: "Join siblings Annie and Jack as they discover a magical tree house that transports them through time and space on incredible adventures.",
      coverEmoji: "🌳",
      coverGradient: "from-violet-400 to-purple-600",
      ageMin: 5, ageMax: 8, pages: 24, readingTime: 12, difficulty: "easy",
      categories: ["fairy-tales"],
    },
    {
      title: "Cosmic Puppy Adventures",
      authorId: authors[1].id,
      description: "Blast off with Cosmo the puppy as he explores the galaxy, makes alien friends, and learns about the wonders of space.",
      coverEmoji: "🐶",
      coverGradient: "from-sky-400 to-indigo-500",
      ageMin: 4, ageMax: 7, pages: 16, readingTime: 8, difficulty: "easy",
      categories: ["space", "animals"],
    },
    {
      title: "Princess of the Rainbow",
      authorId: authors[2].id,
      description: "Princess Aurora discovers she can paint rainbows that come to life, bringing color and joy to her entire kingdom.",
      coverEmoji: "👸",
      coverGradient: "from-pink-400 to-rose-500",
      ageMin: 5, ageMax: 9, pages: 28, readingTime: 15, difficulty: "medium",
      categories: ["fairy-tales"],
    },
    {
      title: "Dino Detective Club",
      authorId: authors[3].id,
      description: "Three young dinosaur detectives solve prehistoric mysteries using teamwork, logic, and a whole lot of curiosity.",
      coverEmoji: "🦕",
      coverGradient: "from-emerald-400 to-teal-600",
      ageMin: 7, ageMax: 10, pages: 32, readingTime: 18, difficulty: "medium",
      categories: ["dinosaurs"],
    },
    {
      title: "Ocean Explorer Squad",
      authorId: authors[4].id,
      description: "Dive deep with Marina and her friends as they discover underwater cities, friendly dolphins, and hidden treasures.",
      coverEmoji: "🐠",
      coverGradient: "from-cyan-400 to-blue-500",
      ageMin: 5, ageMax: 8, pages: 20, readingTime: 10, difficulty: "easy",
      categories: ["ocean", "animals"],
    },
  ];

  for (const book of booksData) {
    const { categories: catSlugs, ...bookData } = book;
    const created = await prisma.book.upsert({
      where: { id: book.title.toLowerCase().replace(/\s/g, "-") },
      update: bookData,
      create: { id: book.title.toLowerCase().replace(/\s/g, "-"), ...bookData },
    });

    for (const slug of catSlugs) {
      const cat = categories.find((c) => c.slug === slug);
      if (cat) {
        await prisma.bookCategory.upsert({
          where: { bookId_categoryId: { bookId: created.id, categoryId: cat.id } },
          update: {},
          create: { bookId: created.id, categoryId: cat.id },
        });
      }
    }
  }

  const achievements = [
    { slug: "first-book", name: "First Book", description: "Complete your first book", icon: "📖", xpReward: 50, coinReward: 10 },
    { slug: "10-books", name: "Bookworm", description: "Complete 10 books", icon: "🐛", xpReward: 100, coinReward: 25 },
    { slug: "50-books", name: "Super Reader", description: "Complete 50 books", icon: "🦸", xpReward: 250, coinReward: 50 },
    { slug: "100-books", name: "Story Master", description: "Complete 100 books", icon: "👑", xpReward: 500, coinReward: 100 },
    { slug: "night-reader", name: "Night Reader", description: "Read after bedtime", icon: "🌙", xpReward: 30, coinReward: 5 },
    { slug: "fast-reader", name: "Speed Reader", description: "Finish a book in one session", icon: "⚡", xpReward: 40, coinReward: 10 },
    { slug: "explorer", name: "Explorer", description: "Read from 5 different categories", icon: "🧭", xpReward: 75, coinReward: 20 },
  ];

  for (const a of achievements) {
    await prisma.achievement.upsert({
      where: { slug: a.slug },
      update: a,
      create: a,
    });
  }

  await prisma.dailyChallenge.upsert({
    where: { date: new Date(new Date().toISOString().split("T")[0]) },
    update: {},
    create: {
      title: "Daily Reader",
      description: "Read for 15 minutes today",
      target: 15,
      xpReward: 20,
      date: new Date(new Date().toISOString().split("T")[0]),
    },
  });

  // Demo parent account: parent@readquest.com / Password1
  const passwordHash = await hashPassword("Password1");
  const parent = await prisma.parent.upsert({
    where: { email: "parent@readquest.com" },
    update: {},
    create: {
      name: "Demo Parent",
      email: "parent@readquest.com",
      passwordHash,
    },
  });

  const pinHash = await hashPin("1234");
  await prisma.child.upsert({
    where: { id: "demo-child-emma" },
    update: {},
    create: {
      id: "demo-child-emma",
      parentId: parent.id,
      name: "Emma",
      age: 7,
      avatar: "unicorn",
      pinHash,
      readingLevel: "beginner",
      favoriteCategory: "fairy-tales",
      streak: { create: {} },
    },
  });

  console.log("✅ Seed complete!");
  console.log("   Demo parent: parent@readquest.com / Password1");
  console.log("   Demo child:  Emma / unicorn avatar / PIN 1234");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
