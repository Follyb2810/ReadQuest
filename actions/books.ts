"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import type { ActionResult } from "@/actions/auth";
import { progressSchema, favoriteSchema, downloadSchema } from "@/schemas/book";
import { revalidatePath } from "next/cache";

export async function getBooks(filters?: {
  category?: string;
  difficulty?: string;
  age?: number;
  search?: string;
}) {
  const where: Record<string, unknown> = { published: true };

  if (filters?.search) {
    where.OR = [
      { title: { contains: filters.search } },
      { author: { name: { contains: filters.search } } },
    ];
  }

  if (filters?.difficulty) {
    where.difficulty = filters.difficulty;
  }

  if (filters?.age) {
    where.ageMin = { lte: filters.age };
    where.ageMax = { gte: filters.age };
  }

  if (filters?.category) {
    where.bookCategories = {
      some: { category: { slug: filters.category } },
    };
  }

  return prisma.book.findMany({
    where,
    include: {
      author: true,
      bookCategories: { include: { category: true } },
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function getBookById(bookId: string) {
  return prisma.book.findUnique({
    where: { id: bookId },
    include: {
      author: true,
      bookCategories: { include: { category: true } },
      audioBook: true,
    },
  });
}

export async function getBooksWithProgress(childId: string) {
  const books = await prisma.book.findMany({
    where: { published: true },
    include: {
      author: true,
      bookCategories: { include: { category: true } },
      readingProgress: { where: { childId } },
      favorites: { where: { childId } },
      downloadedBooks: { where: { childId } },
    },
    orderBy: { createdAt: "desc" },
  });

  return books.map((book) => ({
    id: book.id,
    title: book.title,
    authorName: book.author.name,
    coverEmoji: book.coverEmoji,
    coverGradient: book.coverGradient,
    readingTime: book.readingTime,
    difficulty: book.difficulty,
    ageMin: book.ageMin,
    ageMax: book.ageMax,
    pages: book.pages,
    percentage: book.readingProgress[0]?.percentage ?? 0,
    currentPage: book.readingProgress[0]?.currentPage ?? 1,
    isFavorite: book.favorites.length > 0,
    isDownloaded: book.downloadedBooks.some((d) => d.status === "downloaded"),
    categories: book.bookCategories.map((bc) => bc.category),
  }));
}

export async function saveReadingProgress(
  data: unknown
): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user || session.user.role !== "child") {
    return { success: false, error: "Unauthorized" };
  }

  const parsed = progressSchema.safeParse(data);
  if (!parsed.success) {
    return { success: false, error: "Invalid progress data" };
  }

  const { bookId, currentPage, percentage, readingTime } = parsed.data;
  const childId = session.user.id;

  await prisma.readingProgress.upsert({
    where: { childId_bookId: { childId, bookId } },
    create: {
      childId,
      bookId,
      currentPage,
      percentage,
      readingTime: readingTime ?? 0,
      lastReadAt: new Date(),
    },
    update: {
      currentPage,
      percentage,
      readingTime: readingTime
        ? { increment: readingTime }
        : undefined,
      lastReadAt: new Date(),
    },
  });

  if (percentage >= 100) {
    await checkAndUnlockAchievements(childId);
  }

  await updateStreak(childId);
  revalidatePath("/home");
  revalidatePath("/library");
  return { success: true };
}

export async function toggleFavorite(bookId: string): Promise<ActionResult<{ isFavorite: boolean }>> {
  const session = await auth();
  if (!session?.user || session.user.role !== "child") {
    return { success: false, error: "Unauthorized" };
  }

  const parsed = favoriteSchema.safeParse({ bookId });
  if (!parsed.success) return { success: false, error: "Invalid book" };

  const childId = session.user.id;
  const existing = await prisma.favorite.findUnique({
    where: { childId_bookId: { childId, bookId } },
  });

  if (existing) {
    await prisma.favorite.delete({ where: { id: existing.id } });
    revalidatePath("/favorites");
    return { success: true, data: { isFavorite: false } };
  }

  await prisma.favorite.create({ data: { childId, bookId, type: "book" } });
  revalidatePath("/favorites");
  return { success: true, data: { isFavorite: true } };
}

export async function requestDownload(bookId: string): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user || session.user.role !== "child") {
    return { success: false, error: "Unauthorized" };
  }

  const parsed = downloadSchema.safeParse({ bookId });
  if (!parsed.success) return { success: false, error: "Invalid book" };

  const childId = session.user.id;

  await prisma.downloadedBook.upsert({
    where: { childId_bookId: { childId, bookId } },
    create: { childId, bookId, status: "pending" },
    update: { status: "syncing" },
  });

  revalidatePath("/downloads");
  return { success: true };
}

export async function markDownloaded(bookId: string): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user || session.user.role !== "child") {
    return { success: false, error: "Unauthorized" };
  }

  await prisma.downloadedBook.update({
    where: {
      childId_bookId: { childId: session.user.id, bookId },
    },
    data: { status: "downloaded", downloadedAt: new Date() },
  });

  revalidatePath("/downloads");
  return { success: true };
}

async function updateStreak(childId: string) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const streak = await prisma.streak.findUnique({ where: { childId } });
  if (!streak) return;

  const lastRead = streak.lastReadDate ? new Date(streak.lastReadDate) : null;
  if (lastRead) lastRead.setHours(0, 0, 0, 0);

  if (lastRead?.getTime() === today.getTime()) return;

  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const isConsecutive = lastRead?.getTime() === yesterday.getTime();
  const newStreak = isConsecutive ? streak.currentStreak + 1 : 1;

  await prisma.streak.update({
    where: { childId },
    data: {
      currentStreak: newStreak,
      longestStreak: Math.max(newStreak, streak.longestStreak),
      lastReadDate: new Date(),
    },
  });
}

async function checkAndUnlockAchievements(childId: string) {
  const completedCount = await prisma.readingProgress.count({
    where: { childId, percentage: { gte: 100 } },
  });

  const milestones = [
    { slug: "first-book", count: 1 },
    { slug: "10-books", count: 10 },
    { slug: "50-books", count: 50 },
    { slug: "100-books", count: 100 },
  ];

  for (const milestone of milestones) {
    if (completedCount >= milestone.count) {
      const achievement = await prisma.achievement.findUnique({
        where: { slug: milestone.slug },
      });
      if (!achievement) continue;

      const existing = await prisma.childAchievement.findUnique({
        where: {
          childId_achievementId: { childId, achievementId: achievement.id },
        },
      });
      if (existing) continue;

      await prisma.$transaction([
        prisma.childAchievement.create({
          data: { childId, achievementId: achievement.id },
        }),
        prisma.child.update({
          where: { id: childId },
          data: {
            xp: { increment: achievement.xpReward },
            coins: { increment: achievement.coinReward },
          },
        }),
        prisma.reward.create({
          data: {
            childId,
            type: "achievement",
            amount: achievement.xpReward,
            reason: `Unlocked: ${achievement.name}`,
          },
        }),
      ]);
    }
  }
}

export async function getParentDashboardStats() {
  const session = await auth();
  if (!session?.user || session.user.role !== "parent") return null;

  const children = await prisma.child.findMany({
    where: { parentId: session.user.id },
    select: { id: true },
  });
  const childIds = children.map((c) => c.id);

  const [booksRead, readingTime, achievements, downloadedBooks] =
    await Promise.all([
      prisma.readingProgress.count({
        where: { childId: { in: childIds }, percentage: { gte: 100 } },
      }),
      prisma.readingProgress.aggregate({
        where: { childId: { in: childIds } },
        _sum: { readingTime: true },
      }),
      prisma.childAchievement.count({
        where: { childId: { in: childIds } },
      }),
      prisma.downloadedBook.count({
        where: { childId: { in: childIds }, status: "downloaded" },
      }),
    ]);

  return {
    totalChildren: children.length,
    booksRead,
    readingTimeMinutes: Math.round((readingTime._sum.readingTime ?? 0) / 60),
    achievements,
    downloadedBooks,
  };
}

export async function getCategories() {
  return prisma.category.findMany({ orderBy: { name: "asc" } });
}
