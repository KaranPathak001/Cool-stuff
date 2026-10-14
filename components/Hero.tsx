"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <motion.span
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-4 font-body text-xs uppercase tracking-[0.4em] text-plum/70"
      >
        A little celebration, made just for you
      </motion.span>

      <motion.h1
        initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 1, delay: 0.2 }}
        className="font-display text-5xl font-bold leading-tight text-plum drop-shadow-sm sm:text-7xl md:text-8xl"
      >
        Happy Birthday <span className="text-blush">❤</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.6 }}
        className="mt-8 max-w-xl font-script text-2xl italic text-plum/80 sm:text-3xl"
      >
        Every year, the world gets a little brighter — because you&rsquo;re in it.
        Today is your day to be celebrated exactly as you deserve.
      </motion.p>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 flex flex-col items-center gap-2 text-plum/50"
      >
        <span className="text-xs uppercase tracking-widest">scroll</span>
        <div className="h-8 w-px bg-gradient-to-b from-plum/50 to-transparent" />
      </motion.div>
    </section>
  );
}
