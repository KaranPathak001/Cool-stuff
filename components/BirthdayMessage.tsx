"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function BirthdayMessage() {
  return (
    <section className="relative mx-auto max-w-2xl px-6 py-32">
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9 }}
        className="glass gradient-border relative animate-breathe rounded-[2rem] p-10 text-center glow-lilac sm:p-14"
      >
        <Heart className="mx-auto mb-6 h-8 w-8 text-blush" fill="currentColor" strokeWidth={0} />
        <p className="font-script text-2xl italic leading-relaxed text-plum sm:text-3xl">
          On this day, the world got a little more wonderful. Every laugh you&rsquo;ve shared, every
          kindness you&rsquo;ve given, every quiet strength you carry — it all adds up to someone truly
          rare. I hope today wraps you in the same warmth you give everyone else, and that this next
          year brings you every joy you deserve, and then some.
        </p>
        <p className="mt-8 font-display text-lg font-semibold text-plum/80">
          With all my love, always. ❤️
        </p>
      </motion.div>
    </section>
  );
}
