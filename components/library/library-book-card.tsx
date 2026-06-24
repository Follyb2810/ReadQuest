"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { Heart, Download, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import type { BookWithProgress } from "@/types";

interface LibraryBookCardProps {
  book: BookWithProgress;
  onFavorite?: (bookId: string) => void;
  onDownload?: (bookId: string) => void;
}

export function LibraryBookCard({ book, onFavorite, onDownload }: LibraryBookCardProps) {
  const hasProgress = (book.percentage ?? 0) > 0;

  return (
    <motion.article
      whileHover={{ y: -6, scale: 1.02 }}
      className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-kid dark:bg-card"
    >
      <Link href={`/book/${book.id}`} className="relative block">
        <div className={cn("flex aspect-[3/4] items-center justify-center bg-gradient-to-br", book.coverGradient ?? "from-violet-400 to-purple-600")}>
          <span className="text-6xl transition-transform group-hover:scale-110">{book.coverEmoji ?? "📖"}</span>
        </div>
        {hasProgress && (
          <div className="absolute bottom-0 left-0 right-0 bg-black/50 p-2">
            <Progress value={book.percentage} className="h-2" />
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <h3 className="font-heading font-bold text-kid-text line-clamp-1">{book.title}</h3>
          <p className="text-sm text-kid-text/60">{book.authorName}</p>
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-kid-primary/10 px-2 py-0.5 font-semibold text-kid-primary">
            {book.readingTime} min
          </span>
          <span className="rounded-full bg-kid-accent/10 px-2 py-0.5 font-semibold text-kid-accent capitalize">
            {book.difficulty}
          </span>
          <span className="rounded-full bg-kid-secondary/10 px-2 py-0.5 font-semibold text-kid-secondary">
            Ages {book.ageMin}-{book.ageMax}
          </span>
        </div>

        <div className="mt-auto flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            className={cn("rounded-xl", book.isFavorite && "text-kid-pink")}
            onClick={() => onFavorite?.(book.id)}
            aria-label={book.isFavorite ? "Remove from favorites" : "Add to favorites"}
          >
            <Heart className={cn("size-5", book.isFavorite && "fill-current")} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-xl"
            onClick={() => onDownload?.(book.id)}
            aria-label="Download for offline"
          >
            <Download className="size-5" />
          </Button>
          <Button asChild className="font-button ml-auto flex-1 rounded-2xl bg-kid-primary font-bold">
            <Link href={hasProgress ? `/read/${book.id}` : `/book/${book.id}`}>
              <BookOpen className="size-4" />
              {hasProgress ? "Continue" : "Read"}
            </Link>
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
