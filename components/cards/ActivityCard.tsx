"use client";

import { motion } from "motion/react";
import { fadeUp } from "@/lib/animations";
import type { Activity } from "@/lib/data/homepage";
import { cn } from "@/lib/utils";

interface ActivityCardProps {
  activity: Activity;
}

export function ActivityCard({ activity }: ActivityCardProps) {
  return (
    <motion.button
      type="button"
      variants={fadeUp}
      whileHover={{ y: -6, rotate: 1 }}
      whileTap={{ scale: 0.97 }}
      className={cn(
        "group flex flex-col items-start gap-3 rounded-3xl bg-gradient-to-br p-5 text-left shadow-kid transition-shadow hover:shadow-kid-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kid-primary focus-visible:ring-offset-2 md:p-6",
        activity.color
      )}
      aria-label={`Start ${activity.title} activity`}
    >
      <span className="text-4xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
        {activity.icon}
      </span>
      <div>
        <h3 className="font-heading text-lg font-bold text-kid-text">
          {activity.title}
        </h3>
        <p className="mt-1 text-sm text-kid-text/70">{activity.description}</p>
      </div>
    </motion.button>
  );
}
