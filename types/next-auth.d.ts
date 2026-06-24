import type { DefaultSession } from "next-auth";

export type UserRole = "parent" | "child";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: UserRole;
      parentId?: string;
      avatar?: string;
    } & DefaultSession["user"];
  }

  interface User {
    role: UserRole;
    parentId?: string;
    avatar?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: UserRole;
    parentId?: string;
    avatar?: string;
  }
}
