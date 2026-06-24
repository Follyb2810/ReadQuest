"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { Flame, Star, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { LibraryBookCard } from "@/components/library/library-book-card";
import type { BookWithProgress } from "@/types";

interface ChildHomeProps {
  childName: string;
  streak: number;
  level: number;
  stars: number;
  continueReading: BookWithProgress | null;
  recentBooks: BookWithProgress[];
  recommended: BookWithProgress[];
}

export function ChildHome({
  childName,
  streak,
  level,
  stars,
  continueReading,
  recentBooks,
  recommended,
}: ChildHomeProps) {
  const dailyGoal = 15;
  const dailyProgress = 8;

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl bg-gradient-to-r from-kid-primary via-violet-500 to-kid-pink p-6 text-white shadow-kid md:p-8"
      >
        <motion.h1
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="font-heading text-3xl font-bold md:text-4xl"
        >
          Welcome back, {childName}! 🌟
        </motion.h1>
        <p className="mt-2 text-white/80">Ready for today&apos;s reading adventure?</p>

        <div className="mt-6 flex flex-wrap gap-4">
          <div className="flex items-center gap-2 rounded-2xl bg-white/20 px-4 py-2 backdrop-blur-sm">
            <Flame className="size-5 text-kid-secondary" />
            <span className="font-bold">{streak} day streak</span>
          </div>
          <div className="flex items-center gap-2 rounded-2xl bg-white/20 px-4 py-2 backdrop-blur-sm">
            <Star className="size-5 fill-kid-secondary text-kid-secondary" />
            <span className="font-bold">Level {level}</span>
          </div>
          <div className="flex items-center gap-2 rounded-2xl bg-white/20 px-4 py-2 backdrop-blur-sm">
            <span className="text-lg">⭐</span>
            <span className="font-bold">{stars} stars</span>
          </div>
        </div>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="rounded-3xl bg-white p-6 shadow-kid dark:bg-card"
        >
          <div className="flex items-center gap-2">
            <Target className="size-5 text-kid-accent" />
            <h2 className="font-heading text-lg font-bold">Today&apos;s Challenge</h2>
          </div>
          <p className="mt-2 text-sm text-kid-text/70">Read for {dailyGoal} minutes today!</p>
          <div className="mt-4">
            <div className="mb-1 flex justify-between text-sm font-semibold">
              <span>{dailyProgress} min</span>
              <span>{dailyGoal} min</span>
            </div>
            <Progress value={(dailyProgress / dailyGoal) * 100} className="h-3" />
          </div>
        </motion.div>

        {continueReading && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4 rounded-3xl bg-gradient-to-r from-kid-accent/20 to-kid-primary/20 p-6 shadow-kid"
          >
            <span className="text-5xl">{continueReading.coverEmoji}</span>
            <div className="flex-1">
              <p className="text-sm font-semibold text-kid-primary">Continue Reading</p>
              <h3 className="font-heading text-xl font-bold">{continueReading.title}</h3>
              <Progress value={continueReading.percentage} className="mt-2 h-2" />
              <p className="mt-1 text-sm text-kid-text/60">{Math.round(continueReading.percentage ?? 0)}% complete</p>
            </div>
            <Button asChild className="font-button rounded-2xl bg-kid-primary font-bold">
              <Link href={`/read/${continueReading.id}`}>Read</Link>
            </Button>
          </motion.div>
        )}
      </div>

      {recentBooks.length > 0 && (
        <section>
          <h2 className="mb-4 font-heading text-2xl font-bold">Recently Added</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {recentBooks.map((book) => (
              <LibraryBookCard key={book.id} book={book} />
            ))}
          </div>
        </section>
      )}

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-heading text-2xl font-bold">Recommended For You</h2>
          <Button asChild variant="outline" className="rounded-2xl">
            <Link href="/library">See All</Link>
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {recommended.map((book) => (
            <LibraryBookCard key={book.id} book={book} />
          ))}
        </div>
      </section>
    </div>
  );
}
