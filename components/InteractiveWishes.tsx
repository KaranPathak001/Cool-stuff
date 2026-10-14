"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, Wand2, Star, PartyPopper } from "lucide-react";
import Confetti from "./Confetti";

const WISHES = [
  "✨ Endless smiles, unstoppable laughter, and days filled with pure warmth.",
  "🌸 Unwavering confidence, calm peace of mind, and time to enjoy every small delight.",
  "🚀 Bold new journeys, unexpected triumphs, and goals achieved beyond expectations.",
  "🌟 Cherished people by your side, gentle memories, and unconditional love always.",
  "🎉 New creative adventures, cozy celebrations, and dreams taking flight today.",
  "💫 A year as bright, vibrant, and genuinely inspiring as you are to everyone around."
];

export default function InteractiveWishes() {
  const [wishes, setWishes] = useState<string[]>([]);
  const [burstCount, setBurstCount] = useState(0);
  const [jarCount, setJarCount] = useState(0);

  const pullWish = () => {
    const random = WISHES[Math.floor(Math.random() * WISHES.length)];
    setWishes((prev) => [random, ...prev.slice(0, 3)]);
    setJarCount((c) => c + 1);
    setBurstCount((b) => b + 1);
  };

  return (
    <section className="relative mx-auto max-w-3xl px-6 py-20 text-center">
      {burstCount > 0 && <Confetti key={burstCount} count={40} />}

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="glass gradient-border relative rounded-3xl p-8 sm:p-12 shadow-xl glow-lilac"
      >
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blush/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-plum">
          <Wand2 className="h-3.5 w-3.5 text-blush" />
          Interactive Wishing Jar
        </div>

        <h2 className="font-display text-3xl font-semibold text-plum sm:text-4xl">
          Tap for a Special Birthday Wish ✨
        </h2>
        <p className="mx-auto mt-3 max-w-lg font-body text-sm text-plum/70 sm:text-base">
          Click the bottle below to uncork a personalized wish sent just for you today!
        </p>

        <div className="mt-8 flex justify-center">
          <motion.button
            onClick={pullWish}
            whileHover={{ scale: 1.08, rotate: [0, -3, 3, 0] }}
            whileTap={{ scale: 0.93 }}
            className="group relative flex items-center gap-3 rounded-full bg-gradient-to-r from-blush via-lilac to-gold px-7 py-3.5 font-display text-base font-semibold text-white shadow-lg transition-all duration-300 hover:shadow-2xl hover:shadow-gold/40"
          >
            <Sparkles className="h-5 w-5 transition-transform duration-500 group-hover:rotate-180" />
            <span>Unseal a Birthday Wish</span>
            <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs font-mono">
              {jarCount}
            </span>
          </motion.button>
        </div>

        {/* Revealed wishes */}
        <div className="mt-8 space-y-3">
          <AnimatePresence>
            {wishes.map((w, idx) => (
              <motion.div
                key={`${w}-${idx}`}
                initial={{ opacity: 0, y: 15, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="flex items-center justify-center gap-3 rounded-2xl bg-white/60 p-4 shadow-sm backdrop-blur-md"
              >
                <Star className="h-4 w-4 shrink-0 text-gold" fill="currentColor" />
                <p className="font-script text-xl italic text-plum sm:text-2xl">
                  {w}
                </p>
                <Sparkles className="h-4 w-4 shrink-0 text-blush" />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
