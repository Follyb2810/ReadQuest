"use client";

import { motion } from "motion/react";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { CategoryCard } from "@/components/cards/CategoryCard";
import { categories } from "@/lib/data/homepage";
import { staggerContainer } from "@/lib/animations";

export function Categories() {
  return (
    <SectionContainer id="categories">
      <SectionHeading
        title="Popular Categories"
        subtitle="Pick a world to explore — animals, space, fairy tales, and so much more!"
      />

      <motion.div
        className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </motion.div>
    </SectionContainer>
  );
}
