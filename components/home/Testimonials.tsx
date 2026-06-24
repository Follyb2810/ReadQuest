"use client";

import { motion } from "motion/react";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { TestimonialCard } from "@/components/cards/TestimonialCard";
import { testimonials } from "@/lib/data/homepage";
import { staggerContainer } from "@/lib/animations";

export function Testimonials() {
  return (
    <SectionContainer className="bg-white/50 dark:bg-card/30">
      <SectionHeading
        title="Happy Readers & Parents"
        subtitle="See what families are saying about ReadQuest"
      />

      <motion.div
        className="grid gap-6 md:grid-cols-2"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
      >
        {testimonials.map((testimonial) => (
          <TestimonialCard key={testimonial.id} testimonial={testimonial} />
        ))}
      </motion.div>
    </SectionContainer>
  );
}
