"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { buttonBounce } from "@/lib/animations";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#library", label: "Library" },
  { href: "#categories", label: "Categories" },
  { href: "#games", label: "Games" },
  { href: "#about", label: "About" },
];

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="size-11 rounded-2xl lg:hidden"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
      >
        <Menu className="size-6" />
      </Button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm lg:hidden"
              onClick={() => setOpen(false)}
              aria-hidden
            />
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              className="fixed inset-y-0 right-0 z-50 flex w-[min(100%,320px)] flex-col bg-kid-card p-6 shadow-2xl dark:bg-card lg:hidden"
              aria-label="Mobile navigation"
            >
              <div className="flex items-center justify-between">
                <span className="font-heading text-xl font-bold text-kid-primary">
                  ReadQuest
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-11 rounded-2xl"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                >
                  <X className="size-6" />
                </Button>
              </div>

              <ul className="mt-8 flex flex-col gap-2">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-2xl px-4 py-3 font-heading text-lg font-semibold text-kid-text transition-colors hover:bg-kid-primary/10 hover:text-kid-primary"
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-auto flex flex-col gap-3 pt-8">
                <Button
                  variant="outline"
                  className="font-button h-12 rounded-2xl text-base"
                  onClick={() =>
                    setTheme(theme === "dark" ? "light" : "dark")
                  }
                  aria-label="Toggle dark mode"
                >
                  {mounted && theme === "dark" ? (
                    <>
                      <Sun className="size-5" /> Light Mode
                    </>
                  ) : (
                    <>
                      <Moon className="size-5" /> Dark Mode
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  className="font-button h-12 rounded-2xl text-base"
                >
                  Parent Login
                </Button>
                <motion.div {...buttonBounce}>
                  <Button className="font-button h-12 w-full rounded-2xl bg-kid-primary text-base font-bold">
                    Start Reading
                  </Button>
                </motion.div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
