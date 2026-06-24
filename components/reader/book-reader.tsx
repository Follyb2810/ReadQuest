"use client";

import { useEffect, useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Bookmark,
  Maximize,
  Minimize,
  Minus,
  Plus,
  Sun,
  Moon,
  Volume2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { saveReadingProgress } from "@/actions/books";
import { useAppStore } from "@/store/use-app-store";
import { useReaderStore } from "@/store/use-reader-store";
import { cn } from "@/lib/utils";

interface BookReaderProps {
  book: {
    id: string;
    title: string;
    pages: number;
    content: string | null;
    currentPage: number;
    percentage: number;
  };
}

function generatePageContent(title: string, page: number, total: number): string {
  return `Page ${page} of ${total}\n\n${title}\n\nOnce upon a time, in a magical land far away, wonderful adventures awaited young readers. The story continued with exciting discoveries, friendly creatures, and lessons about kindness and courage.\n\nEvery page turned brought new surprises and joy. The characters laughed, learned, and grew together through their amazing journey.`;
}

export function BookReader({ book }: BookReaderProps) {
  const router = useRouter();
  const { readerSettings, setReaderSettings } = useAppStore();
  const { setPage, startSession, endSession } = useReaderStore();
  const [currentPage, setCurrentPage] = useState(book.currentPage || 1);
  const [direction, setDirection] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const totalPages = book.pages;
  const percentage = Math.round((currentPage / totalPages) * 100);

  const saveProgress = useCallback(async (page: number) => {
    const duration = endSession();
    await saveReadingProgress({
      bookId: book.id,
      currentPage: page,
      percentage: (page / totalPages) * 100,
      readingTime: duration,
    });
    startSession();
  }, [book.id, totalPages, endSession, startSession]);

  useEffect(() => {
    startSession();
    return () => { endSession(); };
  }, [startSession, endSession]);

  useEffect(() => {
    const timer = setTimeout(() => saveProgress(currentPage), 2000);
    return () => clearTimeout(timer);
  }, [currentPage, saveProgress]);

  function goToPage(page: number) {
    if (page < 1 || page > totalPages) return;
    setDirection(page > currentPage ? 1 : -1);
    setCurrentPage(page);
    setPage(page);
  }

  const themeClasses = {
    light: "bg-white text-kid-text",
    dark: "bg-gray-900 text-gray-100",
    sepia: "bg-amber-50 text-amber-950",
  };

  return (
    <div className={cn("fixed inset-0 z-50 flex flex-col", themeClasses[readerSettings.theme])}>
      <header className="flex items-center justify-between border-b border-border/50 px-4 py-3">
        <Button variant="ghost" size="icon" onClick={() => router.back()} aria-label="Close reader">
          <X className="size-5" />
        </Button>
        <div className="text-center">
          <p className="font-heading font-bold line-clamp-1">{book.title}</p>
          <p className="text-xs opacity-60">Page {currentPage} of {totalPages} · {percentage}%</p>
        </div>
        <div className="flex gap-1">
          <Button variant="ghost" size="icon" onClick={() => setReaderSettings({ fontSize: Math.max(14, readerSettings.fontSize - 2) })} aria-label="Decrease font size">
            <Minus className="size-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => setReaderSettings({ fontSize: Math.min(28, readerSettings.fontSize + 2) })} aria-label="Increase font size">
            <Plus className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setReaderSettings({ theme: readerSettings.theme === "dark" ? "light" : "dark" })}
            aria-label="Toggle theme"
          >
            {readerSettings.theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </Button>
          <Button variant="ghost" size="icon" aria-label="Read aloud">
            <Volume2 className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsFullscreen(!isFullscreen)}
            aria-label="Toggle fullscreen"
          >
            {isFullscreen ? <Minimize className="size-4" /> : <Maximize className="size-4" />}
          </Button>
        </div>
      </header>

      <div className="flex-1 overflow-hidden px-4 py-8 md:px-16">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentPage}
            custom={direction}
            initial={{ opacity: 0, x: direction * 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -50 }}
            transition={{ duration: 0.3 }}
            className="mx-auto max-w-2xl"
            style={{
              fontSize: readerSettings.fontSize,
              lineHeight: readerSettings.lineHeight,
            }}
          >
            <p className="whitespace-pre-wrap leading-relaxed">
              {book.content ?? generatePageContent(book.title, currentPage, totalPages)}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <footer className="flex items-center justify-between border-t border-border/50 px-4 py-4">
        <Button
          variant="outline"
          className="rounded-2xl"
          disabled={currentPage <= 1}
          onClick={() => goToPage(currentPage - 1)}
        >
          <ChevronLeft className="size-5" /> Previous
        </Button>

        <Button variant="ghost" size="icon" className="rounded-xl" aria-label="Bookmark page">
          <Bookmark className="size-5" />
        </Button>

        <Button
          className="rounded-2xl bg-kid-primary font-bold"
          disabled={currentPage >= totalPages}
          onClick={() => goToPage(currentPage + 1)}
        >
          Next <ChevronRight className="size-5" />
        </Button>
      </footer>

      <div className="h-1 bg-border">
        <motion.div
          className="h-full bg-kid-primary"
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </div>
  );
}
