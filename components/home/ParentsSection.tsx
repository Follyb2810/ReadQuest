"use client";

import { motion } from "motion/react";
import { Check } from "lucide-react";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { parentFeatures } from "@/lib/data/homepage";
import { fadeLeft, fadeRight, floatAnimation } from "@/lib/animations";

function ParentsIllustration() {
  return (
    <motion.div
      className="relative mx-auto w-full max-w-sm"
      animate={floatAnimation}
      aria-hidden
    >
      <div className="rounded-[3rem] bg-gradient-to-br from-kid-accent/20 to-kid-primary/20 p-10 shadow-kid">
        <div className="flex flex-col items-center gap-4">
          <span className="text-7xl">👨‍👩‍👧‍👦</span>
          <div className="flex gap-3">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-kid-success/20 text-2xl">
              🛡️
            </span>
            <span className="flex size-14 items-center justify-center rounded-2xl bg-kid-primary/20 text-2xl">
              📊
            </span>
            <span className="flex size-14 items-center justify-center rounded-2xl bg-kid-secondary/20 text-2xl">
              📱
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function ParentsSection() {
  return (
    <SectionContainer id="about">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <ParentsIllustration />
        </motion.div>

        <motion.div
          variants={fadeRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h2 className="font-heading text-3xl font-bold text-kid-text md:text-4xl lg:text-5xl">
            Why Parents Love Us
          </h2>
          <p className="mt-4 text-lg text-kid-text/70">
            A safe, ad-free space where kids fall in love with reading — and
            parents stay in the loop.
          </p>

          <ul className="mt-8 space-y-4">
            {parentFeatures.map((feature, i) => (
              <motion.li
                key={feature}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-3"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-kid-success/15 text-kid-success">
                  <Check className="size-4" aria-hidden />
                </span>
                <span className="font-heading text-base font-semibold text-kid-text md:text-lg">
                  {feature}
                </span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </SectionContainer>
  );
}
