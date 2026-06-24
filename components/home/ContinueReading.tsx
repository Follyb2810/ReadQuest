"use client";

import { motion, useMotionValue, useTransform, animate } from "motion/react";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { continueReadingBook } from "@/lib/data/homepage";
import { fadeLeft, buttonBounce } from "@/lib/animations";
import { cn } from "@/lib/utils";

function AnimatedProgressBar({ value }: { value: number }) {
  const motionValue = useMotionValue(0);
  const width = useTransform(motionValue, (v) => `${v}%`);

  useEffect(() => {
    const controls = animate(motionValue, value, {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
    });
    return controls.stop;
  }, [motionValue, value]);

  return (
    <div
      className="h-3 w-full overflow-hidden rounded-full bg-kid-primary/15"
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`Reading progress: ${value}%`}
    >
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-kid-primary to-kid-accent"
        style={{ width }}
      />
    </div>
  );
}

export function ContinueReading() {
  return (
    <SectionContainer>
      <motion.div
        variants={fadeLeft}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="overflow-hidden rounded-3xl bg-gradient-to-r from-kid-primary/10 via-kid-pink/10 to-kid-secondary/10 p-6 shadow-kid md:p-8 lg:p-10"
      >
        <div className="flex flex-col items-center gap-6 md:flex-row md:gap-8">
          <div
            className={cn(
              "flex size-28 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br text-5xl shadow-kid md:size-32",
              continueReadingBook.gradient
            )}
            aria-hidden
          >
            {continueReadingBook.coverEmoji}
          </div>

          <div className="flex-1 text-center md:text-left">
            <p className="text-sm font-semibold uppercase tracking-wide text-kid-primary">
              Continue Reading
            </p>
            <h2 className="mt-1 font-heading text-2xl font-bold text-kid-text md:text-3xl">
              {continueReadingBook.title}
            </h2>

            <div className="mt-4 flex items-center gap-3">
              <AnimatedProgressBar value={continueReadingBook.progress} />
              <span className="shrink-0 font-heading text-lg font-bold text-kid-primary">
                {continueReadingBook.progress}%
              </span>
            </div>
          </div>

          <motion.div {...buttonBounce} className="shrink-0">
            <Button className="font-button h-14 rounded-2xl bg-kid-primary px-8 text-base font-bold hover:bg-kid-primary/90">
              Continue Reading
            </Button>
          </motion.div>
        </div>
      </motion.div>
    </SectionContainer>
  );
}
