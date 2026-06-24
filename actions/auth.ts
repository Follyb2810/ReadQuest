"use server";

import { signIn, signOut } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { hashPassword, hashPin } from "@/lib/password";
import {
  registerSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  type LoginInput,
  type RegisterInput,
  type ForgotPasswordInput,
  type ChildLoginInput,
} from "@/schemas/auth";
import { randomBytes } from "crypto";
import { redirect } from "next/navigation";

export type ActionResult<T = void> =
  | { success: true; data?: T }
  | { success: false; error: string };

function isCredentialsSignInError(error: unknown): boolean {
  return (
    error instanceof Error &&
    (error.name === "CredentialsSignin" ||
      error.message.toLowerCase().includes("credentialssignin"))
  );
}

async function safeSignIn(
  provider: string,
  credentials: Record<string, string>
): Promise<ActionResult> {
  try {
    const result = await signIn(provider, { ...credentials, redirect: false });
    if (result?.error) {
      return { success: false, error: "Invalid credentials" };
    }
    return { success: true };
  } catch (error) {
    if (isCredentialsSignInError(error)) {
      return { success: false, error: "Invalid credentials" };
    }
    throw error;
  }
}

export async function loginParent(data: LoginInput): Promise<ActionResult> {
  const result = await safeSignIn("parent", {
    email: data.email.trim(),
    password: data.password,
  });

  if (!result.success) {
    return { success: false, error: "Invalid email or password" };
  }

  return { success: true };
}

export async function loginChild(data: ChildLoginInput): Promise<ActionResult> {
  const result = await safeSignIn("child", {
    name: data.name.trim(),
    avatar: data.avatar,
    pin: data.pin,
  });

  if (!result.success) {
    return {
      success: false,
      error: "Wrong name, avatar, or PIN. Try again!",
    };
  }

  return { success: true };
}

export async function registerParent(
  data: RegisterInput
): Promise<ActionResult> {
  const parsed = registerSchema.safeParse(data);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const existing = await prisma.parent.findUnique({
    where: { email: parsed.data.email },
  });
  if (existing) {
    return { success: false, error: "An account with this email already exists" };
  }

  const passwordHash = await hashPassword(parsed.data.password);

  await prisma.parent.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      passwordHash,
    },
  });

  await signIn("parent", {
    email: parsed.data.email,
    password: parsed.data.password,
    redirect: false,
  });

  return { success: true };
}

export async function forgotPassword(
  data: ForgotPasswordInput
): Promise<ActionResult<{ message: string }>> {
  const parsed = forgotPasswordSchema.safeParse(data);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const parent = await prisma.parent.findUnique({
    where: { email: parsed.data.email },
  });

  if (parent) {
    const token = randomBytes(32).toString("hex");
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000);

    await prisma.passwordResetToken.deleteMany({ where: { parentId: parent.id } });
    await prisma.passwordResetToken.create({
      data: { parentId: parent.id, token, expiresAt },
    });

    const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"}/reset-password?token=${token}`;
    console.log(`[Password Reset] ${parsed.data.email}: ${resetUrl}`);
  }

  return {
    success: true,
    data: {
      message: "If an account exists, a reset link has been sent to your email.",
    },
  };
}

export async function resetPassword(
  token: string,
  password: string,
  confirmPassword: string
): Promise<ActionResult> {
  const parsed = resetPasswordSchema.safeParse({ password, confirmPassword });
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const resetToken = await prisma.passwordResetToken.findUnique({
    where: { token },
    include: { parent: true },
  });

  if (!resetToken || resetToken.expiresAt < new Date()) {
    return { success: false, error: "Invalid or expired reset link" };
  }

  const passwordHash = await hashPassword(parsed.data.password);

  await prisma.$transaction([
    prisma.parent.update({
      where: { id: resetToken.parentId },
      data: { passwordHash },
    }),
    prisma.passwordResetToken.delete({ where: { id: resetToken.id } }),
  ]);

  return { success: true };
}

export async function logout(): Promise<void> {
  await signOut({ redirectTo: "/" });
}

export async function createChildProfile(
  data: {
    name: string;
    age: number;
    gender?: string;
    avatar: string;
    pin: string;
    readingLevel: string;
    favoriteCategory?: string;
  }
): Promise<ActionResult<{ id: string }>> {
  const { auth } = await import("@/lib/auth");
  const session = await auth();
  if (!session?.user || session.user.role !== "parent") {
    return { success: false, error: "Unauthorized" };
  }

  const pinHash = await hashPin(data.pin);

  const child = await prisma.child.create({
    data: {
      parentId: session.user.id,
      name: data.name,
      age: data.age,
      gender: data.gender,
      avatar: data.avatar,
      pinHash,
      readingLevel: data.readingLevel,
      favoriteCategory: data.favoriteCategory,
      streak: { create: {} },
    },
  });

  return { success: true, data: { id: child.id } };
}

export async function completeOnboarding(): Promise<void> {
  redirect("/dashboard");
}
