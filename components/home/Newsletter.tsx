"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { fadeUp, floatAnimation, buttonBounce } from "@/lib/animations";

export function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEmail("");
  };

  return (
    <SectionContainer>
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="overflow-hidden rounded-3xl bg-gradient-to-r from-kid-primary/15 via-kid-pink/10 to-kid-accent/15 p-6 shadow-kid md:p-10 lg:p-12"
      >
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <h2 className="font-heading text-3xl font-bold text-kid-text md:text-4xl">
              Stay Updated
            </h2>
            <p className="mt-3 text-base text-kid-text/70 md:text-lg">
              Get new story alerts, reading tips, and fun activities delivered
              to your inbox.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-6 flex flex-col gap-3 sm:flex-row"
              aria-label="Newsletter subscription"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <Input
                id="newsletter-email"
                type="email"
                required
                placeholder="parent@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-14 flex-1 rounded-2xl border-2 border-kid-primary/20 bg-white px-5 text-base dark:bg-card"
                aria-label="Email address for newsletter"
              />
              <motion.div {...buttonBounce}>
                <Button
                  type="submit"
                  className="font-button h-14 rounded-2xl bg-kid-primary px-8 text-base font-bold hover:bg-kid-primary/90"
                >
                  <Send className="size-5" aria-hidden />
                  Subscribe
                </Button>
              </motion.div>
            </form>
          </div>

          <motion.div
            className="hidden justify-center lg:flex"
            animate={floatAnimation}
            aria-hidden
          >
            <span className="text-8xl">📬</span>
          </motion.div>
        </div>
      </motion.div>
    </SectionContainer>
  );
}
