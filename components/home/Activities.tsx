"use client";

import { motion } from "motion/react";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ActivityCard } from "@/components/cards/ActivityCard";
import { activities } from "@/lib/data/homepage";
import { staggerContainer } from "@/lib/animations";

export function Activities() {
  return (
    <SectionContainer id="games" className="bg-white/50 dark:bg-card/30">
      <SectionHeading
        title="Learning Activities"
        subtitle="Play, learn, and create with fun interactive games"
      />

      <motion.div
        className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
      >
        {activities.map((activity) => (
          <ActivityCard key={activity.id} activity={activity} />
        ))}
      </motion.div>
    </SectionContainer>
  );
}
