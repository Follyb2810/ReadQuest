"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { BookOpen, Moon, Search, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { cn } from "@/lib/utils";
import { buttonBounce } from "@/lib/animations";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#library", label: "Library" },
  { href: "#categories", label: "Categories" },
  { href: "#games", label: "Games" },
  { href: "#about", label: "About" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300",
        scrolled
          ? "border-b border-border/60 bg-kid-bg/80 shadow-sm backdrop-blur-lg"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:h-20 md:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kid-primary"
          aria-label="ReadQuest home"
        >
          <div className="flex size-10 items-center justify-center rounded-2xl bg-kid-primary text-white shadow-md">
            <BookOpen className="size-5" aria-hidden />
          </div>
          <span className="font-heading text-xl font-bold text-kid-primary md:text-2xl">
            ReadQuest
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-xl px-4 py-2 font-heading text-sm font-semibold text-kid-text transition-colors hover:bg-kid-primary/10 hover:text-kid-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kid-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="hidden size-11 rounded-2xl lg:flex"
            aria-label="Search stories"
          >
            <Search className="size-5" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="hidden size-11 rounded-2xl lg:flex"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle dark mode"
          >
            {mounted && theme === "dark" ? (
              <Sun className="size-5" />
            ) : (
              <Moon className="size-5" />
            )}
          </Button>

          <Button
            variant="outline"
            className="font-button hidden h-11 rounded-2xl px-5 text-sm font-semibold lg:flex"
            asChild
          >
            <Link href="/login">Parent Login</Link>
          </Button>

          <motion.div className="hidden lg:block" {...buttonBounce}>
            <Button asChild className="font-button h-11 rounded-2xl bg-kid-primary px-6 text-sm font-bold hover:bg-kid-primary/90">
              <Link href="/child-login">Start Reading</Link>
            </Button>
          </motion.div>

          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
