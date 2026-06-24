"use client";

import { useState, useTransition } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import { LibraryBookCard } from "@/components/library/library-book-card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toggleFavorite, requestDownload, markDownloaded } from "@/actions/books";
import { useOfflineStore } from "@/store/use-offline-store";
import { cacheBookOffline } from "@/services/offline";
import { toast } from "sonner";
import type { BookWithProgress } from "@/types";

interface LibraryGridProps {
  books: BookWithProgress[];
  categories: { slug: string; name: string; emoji: string | null }[];
}

export function LibraryGrid({ books, categories }: LibraryGridProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [difficulty, setDifficulty] = useState("all");
  const [, startTransition] = useTransition();
  const addToQueue = useOfflineStore((s) => s.addToQueue);
  const updateStatus = useOfflineStore((s) => s.updateStatus);

  const filtered = books.filter((book) => {
    const matchesSearch =
      !search ||
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.authorName.toLowerCase().includes(search.toLowerCase());
    const matchesDifficulty = difficulty === "all" || book.difficulty === difficulty;
    return matchesSearch && matchesDifficulty;
  });

  function handleFavorite(bookId: string) {
    startTransition(async () => {
      const result = await toggleFavorite(bookId);
      if (result.success) {
        toast.success(result.data?.isFavorite ? "Added to favorites!" : "Removed from favorites");
      }
    });
  }

  function handleDownload(bookId: string) {
    const book = books.find((b) => b.id === bookId);
    if (!book) return;

    startTransition(async () => {
      addToQueue({
        bookId: book.id,
        title: book.title,
        coverEmoji: book.coverEmoji,
      });

      const result = await requestDownload(bookId);
      if (!result.success) {
        toast.error("Could not queue download");
        return;
      }

      if (!navigator.onLine) {
        toast.info("Offline — book will download when you're back online");
        return;
      }

      updateStatus(bookId, "syncing");
      try {
        const res = await fetch(`/api/books/${bookId}/content`);
        if (res.ok) {
          const data = await res.json();
          await cacheBookOffline({
            bookId: book.id,
            title: book.title,
            content: data.content ?? "",
            coverEmoji: book.coverEmoji,
          });
          await markDownloaded(bookId);
          updateStatus(bookId, "downloaded");
          toast.success("Book downloaded for offline reading!");
        } else {
          updateStatus(bookId, "pending");
          toast.success("Download queued!");
        }
      } catch {
        updateStatus(bookId, "pending");
        toast.success("Download queued!");
      }
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row">
        <Input
          placeholder="Search books..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-12 flex-1 rounded-2xl border-2"
          aria-label="Search books"
        />
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="h-12 w-full rounded-2xl border-2 sm:w-44">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((c) => (
              <SelectItem key={c.slug} value={c.slug}>{c.emoji} {c.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={difficulty} onValueChange={setDifficulty}>
          <SelectTrigger className="h-12 w-full rounded-2xl border-2 sm:w-40">
            <SelectValue placeholder="Difficulty" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Levels</SelectItem>
            <SelectItem value="easy">Easy</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="hard">Hard</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl bg-white p-12 text-center shadow-kid dark:bg-card">
          <div className="text-5xl">📚</div>
          <p className="mt-4 text-kid-text/60">No books found. Try different filters!</p>
        </div>
      ) : (
        <motion.div
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4"
        >
          {filtered.map((book) => (
            <LibraryBookCard
              key={book.id}
              book={book}
              onFavorite={handleFavorite}
              onDownload={handleDownload}
            />
          ))}
        </motion.div>
      )}
    </div>
  );
}
