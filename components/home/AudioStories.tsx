"use client";

import { motion } from "motion/react";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AudioCard } from "@/components/cards/AudioCard";
import { audioStories } from "@/lib/data/homepage";
import { staggerContainer } from "@/lib/animations";

export function AudioStories() {
  return (
    <SectionContainer id="audio" className="bg-white/50 dark:bg-card/30">
      <SectionHeading
        title="Audio Stories"
        subtitle="Cozy bedtime tales and adventures — just press play!"
      />

      <motion.div
        className="grid gap-4 md:grid-cols-2"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
      >
        {audioStories.map((story) => (
          <AudioCard key={story.id} story={story} />
        ))}
      </motion.div>
    </SectionContainer>
  );
}
