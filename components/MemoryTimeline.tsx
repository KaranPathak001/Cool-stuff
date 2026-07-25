"use client";

import { motion } from "framer-motion";

const MEMORIES = [
  { emoji: "✨", title: "First Memory", text: "The moment your story began — and everything got a little brighter." },
  { emoji: "❤️", title: "Best Laugh", text: "The kind of laugh that makes an entire room feel lighter." },
  { emoji: "🎂", title: "Amazing Adventures", text: "Every road taken, every leap made — all of it, unmistakably you." },
  { emoji: "🌸", title: "Beautiful Moments", text: "The quiet, ordinary days that turned out to be the sweetest of all." },
];

export default function MemoryTimeline() {
  return (
    <section className="relative mx-auto max-w-3xl px-6 py-32">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-20 text-center font-display text-4xl font-semibold text-plum sm:text-5xl"
      >
        A Little Timeline of You
      </motion.h2>

      <div className="relative space-y-10">
        <div className="absolute left-6 top-2 hidden h-[calc(100%-1rem)] w-px bg-gradient-to-b from-blush via-lilac to-gold sm:block" />

        {MEMORIES.map((m, i) => (
          <motion.div
            key={m.title}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: i * 0.1 }}
            animate={{ y: [0, -6, 0] }}
            className="relative sm:pl-16"
            style={{ animationDelay: `${i * 0.4}s` }}
          >
            <span className="absolute left-0 top-4 hidden h-4 w-4 -translate-x-1/2 rounded-full bg-gold ring-4 ring-cream sm:block" />
            <div className="glass gradient-border rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{m.emoji}</span>
                <h3 className="font-display text-xl font-semibold text-plum sm:text-2xl">{m.title}</h3>
              </div>
              <p className="mt-3 font-body text-sm leading-relaxed text-plum/70 sm:text-base">{m.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
