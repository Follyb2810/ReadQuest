"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Play, Pause } from "lucide-react";
import { cardHover } from "@/lib/animations";
import type { AudioStory } from "@/lib/data/homepage";
import { cn } from "@/lib/utils";

interface AudioCardProps {
  story: AudioStory;
}

function Waveform({ active }: { active: boolean }) {
  const bars = [3, 5, 8, 4, 7, 5, 9, 4, 6, 3];
  return (
    <div className="flex h-6 items-end gap-0.5" aria-hidden>
      {bars.map((height, i) => (
        <motion.div
          key={i}
          className="w-1 rounded-full bg-kid-accent"
          animate={
            active
              ? {
                  height: [height, height + 6, height],
                  transition: {
                    duration: 0.6,
                    repeat: Infinity,
                    delay: i * 0.08,
                  },
                }
              : { height }
          }
          style={{ height: active ? undefined : height }}
        />
      ))}
    </div>
  );
}

export function AudioCard({ story }: AudioCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      className="group flex items-center gap-4 rounded-3xl bg-kid-card p-4 shadow-kid transition-shadow hover:shadow-kid-hover dark:bg-card md:gap-5 md:p-5"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      {...cardHover}
    >
      <div
        className={cn(
          "flex size-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-3xl md:size-20 md:text-4xl",
          story.gradient
        )}
        aria-hidden
      >
        {story.illustration}
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="font-heading text-base font-bold text-kid-text line-clamp-1 md:text-lg">
          {story.title}
        </h3>
        <p className="mt-0.5 text-sm text-kid-text/60">{story.duration}</p>
        <div className="mt-2">
          <Waveform active={hovered} />
        </div>
      </div>

      <motion.button
        type="button"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label={`Play ${story.title}`}
        className="flex size-12 shrink-0 items-center justify-center rounded-full bg-kid-accent text-white shadow-md transition-colors hover:bg-kid-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kid-accent focus-visible:ring-offset-2 md:size-14"
      >
        {hovered ? (
          <Pause className="size-5 fill-current" />
        ) : (
          <Play className="size-5 fill-current" />
        )}
      </motion.button>
    </motion.article>
  );
}
