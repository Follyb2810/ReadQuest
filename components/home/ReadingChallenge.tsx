"use client";

import { motion, useMotionValue, useTransform, animate } from "motion/react";
import { useEffect } from "react";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { readingChallenge } from "@/lib/data/homepage";
import { fadeRight, floatAnimation, buttonBounce } from "@/lib/animations";

function AnimatedProgressBar({ value, max }: { value: number; max: number }) {
  const percent = (value / max) * 100;
  const motionValue = useMotionValue(0);
  const width = useTransform(motionValue, (v) => `${v}%`);

  useEffect(() => {
    const controls = animate(motionValue, percent, {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
    });
    return controls.stop;
  }, [motionValue, percent]);

  return (
    <div
      className="h-4 w-full overflow-hidden rounded-full bg-white/50"
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-label={`Challenge progress: ${value} of ${max} stories`}
    >
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-kid-secondary to-kid-pink"
        style={{ width }}
      />
    </div>
  );
}

export function ReadingChallenge() {
  const { title, description, progress, total, starsEarned, totalStars } =
    readingChallenge;

  return (
    <SectionContainer>
      <motion.div
        variants={fadeRight}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="overflow-hidden rounded-3xl bg-gradient-to-br from-kid-secondary/20 via-kid-pink/15 to-kid-primary/20 p-6 shadow-kid md:p-10 lg:p-12"
      >
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-kid-secondary/30 px-3 py-1 font-heading text-sm font-bold text-kid-text">
                🏆 Reward
              </span>
            </div>

            <h2 className="mt-4 font-heading text-3xl font-bold text-kid-text md:text-4xl">
              {title}
            </h2>
            <p className="mt-2 text-base text-kid-text/70 md:text-lg">
              {description}
            </p>

            <div className="mt-6 flex items-center gap-1">
              {Array.from({ length: totalStars }).map((_, i) => (
                <Star
                  key={i}
                  className={`size-8 ${
                    i < starsEarned
                      ? "fill-kid-secondary text-kid-secondary"
                      : "text-kid-text/20"
                  }`}
                  aria-hidden
                />
              ))}
              <span className="ml-2 text-sm font-semibold text-kid-text/70">
                {starsEarned}/{totalStars} stars
              </span>
            </div>

            <div className="mt-6 max-w-md">
              <div className="mb-2 flex justify-between text-sm font-semibold text-kid-text">
                <span>{progress} stories read</span>
                <span>{total} goal</span>
              </div>
              <AnimatedProgressBar value={progress} max={total} />
            </div>

            <motion.div className="mt-8" {...buttonBounce}>
              <Button className="font-button h-14 rounded-2xl bg-kid-secondary px-8 text-base font-bold text-kid-text hover:bg-kid-secondary/90">
                Continue Challenge
              </Button>
            </motion.div>
          </div>

          <motion.div
            className="flex justify-center"
            animate={floatAnimation}
            aria-hidden
          >
            <div className="relative">
              <span className="text-8xl md:text-9xl">🎁</span>
              <motion.span
                className="absolute -right-4 -top-2 text-4xl"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                ✨
              </motion.span>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </SectionContainer>
  );
}
