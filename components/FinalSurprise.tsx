"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Sparkles as SparklesIcon } from "lucide-react";
import Fireworks from "./Fireworks";
import Confetti from "./Confetti";
import AmbientNight from "./AmbientNight";

const CANDLE_COUNT = 5;

export default function FinalSurprise() {
  const [open, setOpen] = useState(false);
  const [lit, setLit] = useState<boolean[]>(Array(CANDLE_COUNT).fill(true));

  const allBlownOut = lit.every((l) => !l);

  const blowCandle = (i: number) => {
    setLit((prev) => prev.map((v, idx) => (idx === i ? false : v)));
  };

  const reset = () => {
    setOpen(false);
    setTimeout(() => setLit(Array(CANDLE_COUNT).fill(true)), 400);
  };

  return (
    <section className="relative flex justify-center px-6 pb-40 pt-10">
      <motion.button
        onClick={() => setOpen(true)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        animate={{ boxShadow: ["0 0 30px rgba(240,201,135,0.35)", "0 0 55px rgba(240,201,135,0.6)", "0 0 30px rgba(240,201,135,0.35)"] }}
        transition={{ boxShadow: { duration: 2.4, repeat: Infinity } }}
        className="rounded-full bg-gradient-to-r from-blush via-lilac to-gold px-8 py-4 font-display text-lg font-semibold text-white sm:text-xl"
      >
        ✨ One Last Surprise ✨
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex flex-col items-center justify-center overflow-hidden aurora-dark px-6"
          >
            <AmbientNight />
            <Fireworks bursts={5} />
            {allBlownOut && <Confetti count={90} />}

            <button
              onClick={reset}
              aria-label="Close"
              className="absolute right-5 top-5 z-20 rounded-full bg-white/10 p-2 text-cream hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>

            <motion.h3
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative z-10 mb-10 text-center font-script text-2xl italic text-cream sm:text-3xl"
            >
              {allBlownOut ? "Your wish is on its way ✨" : "Make a wish, then blow out the candles"}
            </motion.h3>

            {/* Cake */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="flex items-end justify-center gap-2">
                {lit.map((isLit, i) => (
                  <motion.button
                    key={i}
                    onClick={() => blowCandle(i)}
                    whileHover={{ scale: 1.15 }}
                    aria-label={`Candle ${i + 1}`}
                    className="relative flex flex-col items-center"
                  >
                    <AnimatePresence>
                      {isLit && (
                        <motion.div
                          initial={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0, y: -10 }}
                          animate={{
                            scale: [1, 1.2, 0.95, 1.1, 1],
                            opacity: [1, 0.85, 1, 0.9, 1],
                          }}
                          transition={{ duration: 0.6, repeat: Infinity }}
                          className="mb-0.5 h-4 w-2.5 rounded-full bg-gradient-to-t from-orange-500 via-gold to-yellow-200 shadow-[0_0_10px_4px_rgba(240,201,135,0.7)]"
                        />
                      )}
                    </AnimatePresence>
                    {!isLit && (
                      <motion.div
                        initial={{ opacity: 1, y: 0 }}
                        animate={{ opacity: 0, y: -20 }}
                        transition={{ duration: 1.4 }}
                        className="mb-0.5 h-4 w-3 rounded-full bg-white/40 blur-[2px]"
                      />
                    )}
                    <div className="h-6 w-1 bg-cream/80" />
                  </motion.button>
                ))}
              </div>

              <div className="h-8 w-56 rounded-t-xl bg-gradient-to-b from-blush to-pink-200 sm:w-72" />
              <div className="h-10 w-64 rounded-lg bg-gradient-to-b from-lilac to-purple-300 sm:w-80" />
              <div className="h-12 w-72 rounded-lg bg-gradient-to-b from-gold to-amber-300 sm:w-96" />
            </div>

            <AnimatePresence>
              {allBlownOut && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                  className="glass-dark relative z-10 mt-12 max-w-lg rounded-2xl p-8 text-center"
                >
                  <SparklesIcon className="mx-auto mb-4 h-6 w-6 text-gold" />
                  <p className="font-script text-xl italic leading-relaxed text-cream sm:text-2xl">
                    You deserve every happiness this world has to offer.
                    <br />
                    May all your dreams come true.
                    <br />
                    Happy Birthday ❤️
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
