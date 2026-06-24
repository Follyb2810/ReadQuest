"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import {
  LayoutDashboard,
  Users,
  Library,
  BookOpen,
  FolderOpen,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { logout } from "@/actions/auth";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/children", label: "Children", icon: Users },
  { href: "/manage/library", label: "Library", icon: Library },
  { href: "/manage/books", label: "Books", icon: BookOpen },
  { href: "/manage/categories", label: "Categories", icon: FolderOpen },
  { href: "/reports", label: "Reading Reports", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function ParentSidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const NavContent = () => (
    <>
      <div className="flex h-16 items-center gap-2 border-b border-border px-6">
        <div className="flex size-9 items-center justify-center rounded-xl bg-kid-primary text-white">
          <BookOpen className="size-4" />
        </div>
        <span className="font-heading text-lg font-bold text-kid-primary">ReadQuest</span>
      </div>

      <nav className="flex-1 space-y-1 p-4" aria-label="Parent navigation">
        {navItems.map((item) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-kid-primary text-white"
                  : "text-kid-text/70 hover:bg-kid-primary/10 hover:text-kid-primary"
              )}
            >
              <item.icon className="size-5 shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-4">
        <form action={logout}>
          <Button
            type="submit"
            variant="ghost"
            className="w-full justify-start gap-3 rounded-xl text-kid-text/70 hover:text-destructive"
          >
            <LogOut className="size-5" />
            Logout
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
        className="fixed left-4 top-4 z-50 lg:hidden"
        onClick={() => setMobileOpen(true)}
        aria-label="Open menu"
      >
        <Menu className="size-5" />
      </Button>

      <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-kid-card dark:bg-card lg:flex">
        <NavContent />
      </aside>

      {mobileOpen && (
        <>
          <div className="fixed inset-0 z-50 bg-black/40 lg:hidden" onClick={() => setMobileOpen(false)} />
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            className="fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-kid-card shadow-xl lg:hidden dark:bg-card"
          >
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 top-3"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <X className="size-5" />
            </Button>
            <NavContent />
          </motion.aside>
        </>
      )}
    </>
  );
}
