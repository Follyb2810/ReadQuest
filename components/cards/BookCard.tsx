"use client";

import { motion } from "motion/react";
import { Heart, Star, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cardHover } from "@/lib/animations";
import type { Book } from "@/lib/data/homepage";
import { cn } from "@/lib/utils";

interface BookCardProps {
  book: Book;
}

export function BookCard({ book }: BookCardProps) {
  return (
    <motion.article
      className="group flex h-full flex-col overflow-hidden rounded-3xl bg-kid-card shadow-kid transition-shadow hover:shadow-kid-hover dark:bg-card"
      {...cardHover}
    >
      <div
        className={cn(
          "relative flex aspect-[3/4] items-center justify-center bg-gradient-to-br",
          book.coverGradient
        )}
      >
        <span className="text-6xl drop-shadow-lg transition-transform duration-300 group-hover:scale-110 md:text-7xl">
          {book.coverEmoji}
        </span>
        <button
          type="button"
          aria-label={`Add ${book.title} to favorites`}
          className="absolute right-3 top-3 flex size-10 items-center justify-center rounded-full bg-white/90 text-kid-pink shadow-md transition-colors hover:bg-white hover:text-red-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kid-primary"
        >
          <Heart className="size-5" />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4 md:p-5">
        <div>
          <h3 className="font-heading text-lg font-bold text-kid-text line-clamp-1">
            {book.title}
          </h3>
          <p className="mt-0.5 text-sm text-kid-text/60">{book.author}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge className="rounded-full bg-kid-primary/10 text-kid-primary border-0 font-semibold">
            Ages {book.ageRange}
          </Badge>
          <span className="flex items-center gap-1 text-xs text-kid-text/60">
            <Clock className="size-3.5" aria-hidden />
            {book.readingTime}
          </span>
          <span className="flex items-center gap-1 text-xs font-semibold text-kid-secondary">
            <Star className="size-3.5 fill-kid-secondary text-kid-secondary" aria-hidden />
            {book.rating}
          </span>
        </div>

        <motion.div className="mt-auto" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
          <Button
            className="font-button h-11 w-full rounded-2xl bg-kid-primary text-base font-bold hover:bg-kid-primary/90"
            aria-label={`Read ${book.title}`}
          >
            Read
          </Button>
        </motion.div>
      </div>
    </motion.article>
  );
}
