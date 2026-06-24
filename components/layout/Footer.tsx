"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { BookOpen, Heart, Mail, MessageCircle, Video } from "lucide-react";
import { twinkleAnimation } from "@/lib/animations";

const exploreLinks = [
  { href: "#home", label: "Home" },
  { href: "#library", label: "Library" },
  { href: "#categories", label: "Categories" },
  { href: "#games", label: "Games" },
];

const parentLinks = [
  { href: "#", label: "Dashboard" },
  { href: "#", label: "Progress" },
  { href: "#", label: "Settings" },
];

const supportLinks = [
  { href: "#", label: "FAQ" },
  { href: "#", label: "Contact" },
  { href: "#", label: "Privacy" },
  { href: "#", label: "Terms" },
];

const socialLinks = [
  { href: "#", label: "Community", icon: Heart },
  { href: "#", label: "Messages", icon: MessageCircle },
  { href: "#", label: "Email", icon: Mail },
  { href: "#", label: "Videos", icon: Video },
];

const stars = [
  { top: "10%", left: "5%", delay: 0 },
  { top: "30%", left: "90%", delay: 0.5 },
  { top: "60%", left: "15%", delay: 1 },
  { top: "80%", left: "75%", delay: 1.5 },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-kid-card dark:bg-card">
      {stars.map((star, i) => (
        <motion.span
          key={i}
          className="pointer-events-none absolute text-kid-secondary"
          style={{ top: star.top, left: star.left }}
          animate={twinkleAnimation}
          transition={{
            ...twinkleAnimation.transition,
            delay: star.delay,
          }}
          aria-hidden
        >
          ✦
        </motion.span>
      ))}

      <div className="relative mx-auto max-w-7xl px-4 py-16 md:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              href="/"
              className="flex items-center gap-2"
              aria-label="ReadQuest home"
            >
              <div className="flex size-10 items-center justify-center rounded-2xl bg-kid-primary text-white">
                <BookOpen className="size-5" aria-hidden />
              </div>
              <span className="font-heading text-xl font-bold text-kid-primary">
                ReadQuest
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-kid-text/70">
              Magical stories and learning adventures for curious kids ages 3–12.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-base font-bold text-kid-text">
              Explore
            </h3>
            <ul className="mt-4 space-y-2">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-kid-text/70 transition-colors hover:text-kid-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-base font-bold text-kid-text">
              Parents
            </h3>
            <ul className="mt-4 space-y-2">
              {parentLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-kid-text/70 transition-colors hover:text-kid-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-base font-bold text-kid-text">
              Support
            </h3>
            <ul className="mt-4 space-y-2">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-kid-text/70 transition-colors hover:text-kid-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-kid-text/60">
            &copy; {new Date().getFullYear()} ReadQuest. All rights reserved.
          </p>
          <div className="flex gap-3">
            {socialLinks.map(({ href, label, icon: Icon }) => (
              <Link
                key={label}
                href={href}
                aria-label={label}
                className="flex size-10 items-center justify-center rounded-full bg-kid-primary/10 text-kid-primary transition-colors hover:bg-kid-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kid-primary"
              >
                <Icon className="size-4" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
