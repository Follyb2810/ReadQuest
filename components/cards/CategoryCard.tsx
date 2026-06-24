"use client";

import { motion } from "motion/react";
import { fadeUp } from "@/lib/animations";
import type { Category } from "@/lib/data/homepage";
import { cn } from "@/lib/utils";

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <motion.button
      type="button"
      variants={fadeUp}
      whileHover={{
        y: -8,
        scale: 1.04,
        boxShadow: "0 16px 48px -12px rgba(124, 58, 237, 0.3)",
      }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "group flex flex-col items-center gap-3 rounded-3xl bg-gradient-to-br p-6 text-center shadow-kid transition-shadow hover:glow-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kid-primary focus-visible:ring-offset-2 md:p-8",
        category.color
      )}
      aria-label={`Browse ${category.title} stories`}
    >
      <span className="text-5xl transition-transform duration-300 group-hover:scale-125 md:text-6xl">
        {category.emoji}
      </span>
      <div>
        <h3 className="font-heading text-xl font-bold text-kid-text">
          {category.title}
        </h3>
        <p className="mt-1 text-sm text-kid-text/70">{category.description}</p>
      </div>
    </motion.button>
  );
}
