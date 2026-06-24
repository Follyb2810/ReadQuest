"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  illustration?: React.ReactNode;
  footer?: React.ReactNode;
}

export function AuthLayout({
  children,
  title,
  subtitle,
  illustration,
  footer,
}: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="relative hidden flex-1 items-center justify-center overflow-hidden bg-gradient-to-br from-kid-primary via-violet-500 to-kid-pink p-12 lg:flex"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.2),transparent_50%)]" />
        {illustration ?? (
          <div className="relative text-center text-white">
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="text-8xl"
            >
              📚
            </motion.div>
            <h2 className="mt-6 font-heading text-3xl font-bold">
              Welcome to ReadQuest
            </h2>
            <p className="mt-2 max-w-sm text-lg text-white/80">
              Magical stories and adventures for curious young readers
            </p>
          </div>
        )}
      </motion.div>

      <div className="flex flex-1 flex-col justify-center px-6 py-12 md:px-12 lg:px-16">
        <Link
          href="/"
          className="mb-8 flex items-center gap-2 self-start"
          aria-label="ReadQuest home"
        >
          <div className="flex size-10 items-center justify-center rounded-2xl bg-kid-primary text-white">
            <BookOpen className="size-5" />
          </div>
          <span className="font-heading text-xl font-bold text-kid-primary">
            ReadQuest
          </span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mx-auto w-full max-w-md"
        >
          <h1 className="font-heading text-3xl font-bold text-kid-text">{title}</h1>
          {subtitle && (
            <p className="mt-2 text-kid-text/70">{subtitle}</p>
          )}
          <div className="mt-8">{children}</div>
          {footer && <div className="mt-6 text-center text-sm">{footer}</div>}
        </motion.div>
      </div>
    </div>
  );
}

export function AuthLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "font-semibold text-kid-primary underline-offset-4 hover:underline",
        className
      )}
    >
      {children}
    </Link>
  );
}
