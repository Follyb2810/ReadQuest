"use client";

import { motion } from "motion/react";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { BookCard } from "@/components/cards/BookCard";
import { books } from "@/lib/data/homepage";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { fadeUp } from "@/lib/animations";

export function FeaturedBooks() {
  return (
    <SectionContainer id="library" className="bg-white/50 dark:bg-card/30">
      <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <SectionHeading
          title="Featured Books"
          subtitle="Hand-picked stories your little readers will adore"
        />
      </motion.div>

      <div className="relative px-2 md:px-12">
        <Carousel
          opts={{ align: "start", loop: true }}
          className="w-full"
          aria-label="Featured books carousel"
        >
          <CarouselContent className="-ml-3 md:-ml-4">
            {books.map((book) => (
              <CarouselItem
                key={book.id}
                className="basis-[85%] pl-3 sm:basis-1/2 md:basis-1/3 md:pl-4 lg:basis-1/4"
              >
                <BookCard book={book} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden border-2 border-kid-primary/20 bg-kid-card text-kid-primary hover:bg-kid-primary hover:text-white md:flex -left-2 lg:-left-4" />
          <CarouselNext className="hidden border-2 border-kid-primary/20 bg-kid-card text-kid-primary hover:bg-kid-primary hover:text-white md:flex -right-2 lg:-right-4" />
        </Carousel>
      </div>
    </SectionContainer>
  );
}
