"use client";

import { motion } from "motion/react";
import { Star } from "lucide-react";
import { fadeUp } from "@/lib/animations";
import type { Testimonial } from "@/lib/data/homepage";
import { cn } from "@/lib/utils";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <motion.blockquote
      variants={fadeUp}
      className="flex h-full flex-col rounded-3xl bg-kid-card p-6 shadow-kid dark:bg-card md:p-8"
    >
      <div className="flex items-center gap-3">
        <div
          className={cn(
            "flex size-12 items-center justify-center rounded-full text-lg font-bold text-white",
            testimonial.avatarColor
          )}
          aria-hidden
        >
          {testimonial.avatar}
        </div>
        <div>
          <cite className="font-heading text-base font-bold text-kid-text not-italic">
            {testimonial.name}
          </cite>
          <p className="text-sm text-kid-text/60">{testimonial.role}</p>
        </div>
      </div>

      <div
        className="mt-4 flex gap-0.5"
        role="img"
        aria-label={`${testimonial.rating} out of 5 stars`}
      >
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star
            key={i}
            className="size-4 fill-kid-secondary text-kid-secondary"
            aria-hidden
          />
        ))}
      </div>

      <p className="mt-4 flex-1 text-base leading-relaxed text-kid-text/80">
        &ldquo;{testimonial.comment}&rdquo;
      </p>
    </motion.blockquote>
  );
}
