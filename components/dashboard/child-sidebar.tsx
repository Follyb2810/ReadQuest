"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { logout } from "@/actions/auth";
import { getAvatar } from "@/lib/constants/avatars";

const navItems = [
  { href: "/home", label: "Home", emoji: "🏠" },
  { href: "/library", label: "My Library", emoji: "📚" },
  { href: "/favorites", label: "Favorites", emoji: "❤️" },
  { href: "/continue", label: "Continue Reading", emoji: "📖" },
  { href: "/audio", label: "Audio Books", emoji: "🎧" },
  { href: "/games", label: "Learning Games", emoji: "🎮" },
  { href: "/achievements", label: "Achievements", emoji: "🏆" },
  { href: "/rewards", label: "Rewards", emoji: "⭐" },
  { href: "/downloads", label: "Offline Books", emoji: "📥" },
  { href: "/profile", label: "My Profile", emoji: "👤" },
  { href: "/settings", label: "Settings", emoji: "⚙️" },
];

interface ChildSidebarProps {
  childName: string;
  avatarId: string;
}

export function ChildSidebar({ childName, avatarId }: ChildSidebarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const avatar = getAvatar(avatarId);

  const NavContent = () => (
    <>
      <div className="border-b border-border p-5 text-center">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-kid-primary/20 to-kid-pink/20 text-4xl">
          {avatar?.emoji ?? "🌟"}
        </div>
        <p className="mt-2 font-heading text-lg font-bold text-kid-text">Hi, {childName}!</p>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3" aria-label="Child navigation">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-4 py-3 text-base font-semibold transition-all",
                active
                  ? "bg-gradient-to-r from-kid-primary to-violet-500 text-white shadow-md"
                  : "text-kid-text hover:bg-kid-primary/10"
              )}
            >
              <span className="text-xl" aria-hidden>{item.emoji}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-3">
        <form action={logout}>
          <Button type="submit" variant="ghost" className="w-full rounded-2xl font-semibold">
            👋 Logout
          </Button>
        </form>
      </div>
    </>
  );

  return (
    <>
      <Button
        variant="outline"
        size="icon"
        className="fixed left-4 top-4 z-50 size-12 rounded-2xl lg:hidden"
        onClick={() => setMobileOpen(true)}
        aria-label="Open menu"
      >
        <Menu className="size-6" />
      </Button>

      <aside className="hidden w-72 shrink-0 flex-col rounded-r-3xl border-r border-border bg-white shadow-sm dark:bg-card lg:flex">
        <NavContent />
      </aside>

      {mobileOpen && (
        <>
          <div className="fixed inset-0 z-50 bg-black/40 lg:hidden" onClick={() => setMobileOpen(false)} />
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            className="fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-white shadow-xl lg:hidden dark:bg-card"
          >
            <Button variant="ghost" size="icon" className="absolute right-2 top-3" onClick={() => setMobileOpen(false)}>
              <X className="size-5" />
            </Button>
            <NavContent />
          </motion.aside>
        </>
      )}
    </>
  );
}
