import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { authConfig } from "@/auth.config";
import { prisma } from "@/lib/prisma";
import { verifyPassword, verifyPin } from "@/lib/password";
import type { UserRole } from "@/types";

export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      id: "parent",
      name: "Parent",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email = credentials?.email as string;
        const password = credentials?.password as string;

        if (!email || !password) return null;

        const parent = await prisma.parent.findUnique({ where: { email } });
        if (!parent) return null;

        const valid = await verifyPassword(password, parent.passwordHash);
        if (!valid) return null;

        return {
          id: parent.id,
          name: parent.name,
          email: parent.email,
          role: "parent" as UserRole,
        };
      },
    }),
    Credentials({
      id: "child",
      name: "Child",
      credentials: {
        name: { label: "Name", type: "text" },
        avatar: { label: "Avatar", type: "text" },
        pin: { label: "PIN", type: "password" },
      },
      async authorize(credentials) {
        const name = (credentials?.name as string)?.trim();
        const avatar = credentials?.avatar as string;
        const pin = credentials?.pin as string;

        if (!name || !avatar || !pin) return null;

        const candidates = await prisma.child.findMany({
          where: { avatar, isPaused: false },
        });

        const child = candidates.find(
          (c) => c.name.trim().toLowerCase() === name.toLowerCase()
        );

        if (!child) return null;

        const valid = await verifyPin(pin, child.pinHash);
        if (!valid) return null;

        return {
          id: child.id,
          name: child.name,
          role: "child" as UserRole,
          parentId: child.parentId,
          avatar: child.avatar,
        };
      },
    }),
  ],
});
