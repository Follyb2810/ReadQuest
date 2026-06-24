"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { hashPin } from "@/lib/password";
import type { ActionResult } from "@/actions/auth";
import { childProfileSchema } from "@/schemas/auth";
import { revalidatePath } from "next/cache";

export async function getParentChildren() {
  const session = await auth();
  if (!session?.user || session.user.role !== "parent") return [];

  return prisma.child.findMany({
    where: { parentId: session.user.id },
    include: {
      streak: true,
      _count: {
        select: {
          readingProgress: true,
          achievements: true,
          downloadedBooks: true,
        },
      },
    },
    orderBy: { createdAt: "asc" },
  });
}

export async function getChildById(childId: string) {
  const session = await auth();
  if (!session?.user || session.user.role !== "parent") return null;

  return prisma.child.findFirst({
    where: { id: childId, parentId: session.user.id },
    include: { streak: true },
  });
}

export async function updateChild(
  childId: string,
  data: Partial<{
    name: string;
    age: number;
    readingLevel: string;
    isPaused: boolean;
    favoriteCategory: string;
  }>
): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user || session.user.role !== "parent") {
    return { success: false, error: "Unauthorized" };
  }

  const child = await prisma.child.findFirst({
    where: { id: childId, parentId: session.user.id },
  });
  if (!child) return { success: false, error: "Child not found" };

  await prisma.child.update({ where: { id: childId }, data });
  revalidatePath("/children");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function resetChildPin(
  childId: string,
  pin: string
): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user || session.user.role !== "parent") {
    return { success: false, error: "Unauthorized" };
  }

  const child = await prisma.child.findFirst({
    where: { id: childId, parentId: session.user.id },
  });
  if (!child) return { success: false, error: "Child not found" };

  const pinHash = await hashPin(pin);
  await prisma.child.update({ where: { id: childId }, data: { pinHash } });
  return { success: true };
}

export async function deleteChild(childId: string): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user || session.user.role !== "parent") {
    return { success: false, error: "Unauthorized" };
  }

  const child = await prisma.child.findFirst({
    where: { id: childId, parentId: session.user.id },
  });
  if (!child) return { success: false, error: "Child not found" };

  await prisma.child.delete({ where: { id: childId } });
  revalidatePath("/children");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function createChild(
  data: unknown
): Promise<ActionResult<{ id: string }>> {
  const session = await auth();
  if (!session?.user || session.user.role !== "parent") {
    return { success: false, error: "Unauthorized" };
  }

  const parsed = childProfileSchema.safeParse(data);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const pinHash = await hashPin(parsed.data.pin);

  const child = await prisma.child.create({
    data: {
      parentId: session.user.id,
      name: parsed.data.name,
      age: parsed.data.age,
      gender: parsed.data.gender,
      avatar: parsed.data.avatar,
      pinHash,
      readingLevel: parsed.data.readingLevel,
      favoriteCategory: parsed.data.favoriteCategory,
      streak: { create: {} },
    },
  });

  revalidatePath("/children");
  revalidatePath("/onboarding");
  return { success: true, data: { id: child.id } };
}

export async function getCurrentChildProfile() {
  const session = await auth();
  if (!session?.user || session.user.role !== "child") return null;

  return prisma.child.findUnique({
    where: { id: session.user.id },
    include: {
      streak: true,
      achievements: { include: { achievement: true }, take: 5, orderBy: { unlockedAt: "desc" } },
      _count: {
        select: {
          readingProgress: true,
          favorites: true,
          downloadedBooks: true,
          achievements: true,
        },
      },
    },
  });
}
