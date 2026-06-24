"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { BookOpen, Headphones, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  fadeUp,
  staggerContainer,
  floatAnimation,
  floatSlowAnimation,
  twinkleAnimation,
  buttonBounce,
} from "@/lib/animations";

const badges = [
  { icon: BookOpen, label: "1000+ Stories", emoji: "📚" },
  { icon: Headphones, label: "Audio Books", emoji: "🎧" },
  { icon: Trophy, label: "Reading Rewards", emoji: "🏆" },
];

const clouds = [
  { className: "left-[5%] top-[15%] scale-100", delay: 0 },
  { className: "right-[10%] top-[20%] scale-75", delay: 1 },
  { className: "left-[20%] top-[60%] scale-90", delay: 2 },
  { className: "right-[5%] top-[55%] scale-80", delay: 0.5 },
];

const stars = [
  { top: "12%", left: "18%", size: "text-lg" },
  { top: "25%", left: "75%", size: "text-sm" },
  { top: "45%", left: "88%", size: "text-base" },
  { top: "70%", left: "12%", size: "text-sm" },
  { top: "80%", left: "60%", size: "text-lg" },
];

function Cloud({ className }: { className: string }) {
  return (
    <motion.div
      className={`absolute ${className}`}
      animate={floatSlowAnimation}
      aria-hidden
    >
      <div className="relative h-16 w-28 rounded-full bg-white/70 shadow-lg backdrop-blur-sm md:h-20 md:w-36">
        <div className="absolute -left-4 top-4 size-12 rounded-full bg-white/70 md:size-14" />
        <div className="absolute -right-3 top-6 size-10 rounded-full bg-white/70 md:size-12" />
        <div className="absolute left-6 -top-3 size-10 rounded-full bg-white/70 md:size-12" />
      </div>
    </motion.div>
  );
}

function ChildrenReadingIllustration() {
  return (
    <motion.div
      className="relative mx-auto w-full max-w-md"
      animate={floatAnimation}
      aria-hidden
    >
      <div className="relative rounded-[3rem] bg-gradient-to-br from-kid-pink/30 via-kid-primary/20 to-kid-accent/30 p-8 shadow-kid md:p-12">
        <div className="flex items-end justify-center gap-4">
          <div className="flex flex-col items-center">
            <div className="flex size-20 items-center justify-center rounded-full bg-kid-secondary text-4xl shadow-md md:size-24 md:text-5xl">
              👧
            </div>
            <div className="mt-3 h-16 w-20 rounded-t-3xl bg-kid-pink/40 md:h-20 md:w-24" />
          </div>
          <div className="mb-4 flex size-28 flex-col items-center justify-center rounded-2xl bg-white shadow-kid md:size-32">
            <span className="text-4xl md:text-5xl">📖</span>
            <div className="mt-2 h-1 w-16 rounded-full bg-kid-primary/30" />
            <div className="mt-1 h-1 w-12 rounded-full bg-kid-primary/20" />
          </div>
          <div className="flex flex-col items-center">
            <div className="flex size-20 items-center justify-center rounded-full bg-kid-accent text-4xl shadow-md md:size-24 md:text-5xl">
              👦
            </div>
            <div className="mt-3 h-16 w-20 rounded-t-3xl bg-kid-accent/40 md:h-20 md:w-24" />
          </div>
        </div>
        <motion.div
          className="absolute -right-2 -top-2 text-3xl"
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          ⭐
        </motion.div>
        <motion.div
          className="absolute -bottom-2 -left-2 text-2xl"
          animate={{ rotate: [0, -15, 15, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          🌈
        </motion.div>
      </div>
    </motion.div>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden md:min-h-[calc(100vh-5rem)]"
    >
      <div
        className="absolute inset-0 bg-gradient-to-br from-violet-100 via-kid-bg to-amber-50 dark:from-violet-950/40 dark:via-kid-bg dark:to-amber-950/20"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,183,3,0.15),_transparent_50%)]"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(124,58,237,0.12),_transparent_50%)]"
        aria-hidden
      />

      {clouds.map((cloud, i) => (
        <Cloud key={i} className={cloud.className} />
      ))}

      {stars.map((star, i) => (
        <motion.span
          key={i}
          className={`pointer-events-none absolute text-kid-secondary ${star.size}`}
          style={{ top: star.top, left: star.left }}
          animate={twinkleAnimation}
          transition={{ ...twinkleAnimation.transition, delay: i * 0.4 }}
          aria-hidden
        >
          ✦
        </motion.span>
      ))}

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-4 py-16 md:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="text-center lg:text-left"
        >
          <motion.p
            variants={fadeUp}
            className="mb-4 inline-block rounded-full bg-kid-secondary/20 px-4 py-1.5 font-heading text-sm font-semibold text-kid-text"
          >
            ✨ Stories for ages 3–12
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="font-heading text-4xl font-bold leading-tight tracking-tight text-kid-text sm:text-5xl lg:text-6xl"
          >
            Adventure Begins With{" "}
            <span className="text-gradient-rainbow">Every Story</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl text-lg leading-relaxed text-kid-text/70 lg:text-xl"
          >
            Discover magical books, exciting adventures, and fun learning
            experiences made just for kids.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start"
          >
            <motion.div {...buttonBounce}>
              <Button
                asChild
                className="font-button h-14 w-full rounded-2xl bg-kid-primary px-8 text-lg font-bold shadow-kid hover:bg-kid-primary/90 sm:w-auto"
              >
                <Link href="#library">Start Reading</Link>
              </Button>
            </motion.div>
            <motion.div {...buttonBounce}>
              <Button
                asChild
                variant="outline"
                className="font-button h-14 w-full rounded-2xl border-2 border-kid-accent px-8 text-lg font-bold text-kid-accent hover:bg-kid-accent/10 sm:w-auto"
              >
                <Link href="#audio">Listen to Stories</Link>
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-wrap justify-center gap-3 lg:justify-start"
          >
            {badges.map((badge) => (
              <span
                key={badge.label}
                className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-semibold text-kid-text shadow-md backdrop-blur-sm dark:bg-card/80"
              >
                <span aria-hidden>{badge.emoji}</span>
                {badge.label}
              </span>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <ChildrenReadingIllustration />
        </motion.div>
      </div>
    </section>
  );
}
