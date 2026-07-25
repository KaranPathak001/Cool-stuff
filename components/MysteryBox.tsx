"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Gift, Sparkles } from "lucide-react";
import AmbientNight from "./AmbientNight";

export default function MysteryBox({ onOpen }: { onOpen: () => void }) {
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    if (clicked) return;
    setClicked(true);
    setTimeout(onOpen, 900);
  };

  return (
    <motion.section
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-40 flex flex-col items-center justify-center aurora-dark overflow-hidden"
    >
      <AmbientNight />

      <motion.div
        animate={clicked ? { scale: 1.15 } : { scale: 1 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="relative flex flex-col items-center"
      >
        <motion.button
          aria-label="Open your mystery gift"
          onClick={handleClick}
          onHoverStart={() => setHovered(true)}
          onHoverEnd={() => setHovered(false)}
          animate={{
            y: [0, -14, 0],
            rotate: clicked ? 0 : [0, -2, 2, 0],
          }}
          transition={{ duration: 5, repeat: clicked ? 0 : Infinity, ease: "easeInOut" }}
          whileHover={{ scale: 1.06, y: -20 }}
          whileTap={{ scale: 0.96 }}
          className="group relative z-10 cursor-pointer"
        >
          {/* burst particles on hover */}
          {hovered &&
            Array.from({ length: 10 }).map((_, i) => (
              <motion.span
                key={i}
                className="absolute left-1/2 top-1/2 h-1 w-1 rounded-full bg-gold"
                initial={{ x: 0, y: 0, opacity: 1 }}
                animate={{
                  x: Math.cos((i / 10) * Math.PI * 2) * 90,
                  y: Math.sin((i / 10) * Math.PI * 2) * 90,
                  opacity: 0,
                }}
                transition={{ duration: 1, repeat: Infinity, delay: i * 0.05 }}
              />
            ))}

          <div className="relative rounded-[2rem] bg-gradient-to-br from-[#3a1d5c] via-[#5c2a63] to-[#7c4fa6] p-10 shadow-[0_0_60px_rgba(240,201,135,0.25)] ring-1 ring-white/10 backdrop-blur-sm transition-shadow duration-300 group-hover:shadow-[0_0_90px_rgba(240,201,135,0.5)]">
            <div className="absolute inset-0 rounded-[2rem] bg-white/5 [mask-image:linear-gradient(135deg,white,transparent_60%)]" />
            <Gift
              className="relative h-20 w-20 text-gold drop-shadow-[0_0_18px_rgba(240,201,135,0.7)]"
              strokeWidth={1.25}
            />
            {/* ribbon glow line */}
            <motion.div
              animate={{ opacity: hovered ? [0.4, 0.9, 0.4] : 0.4 }}
              transition={{ duration: 1.4, repeat: Infinity }}
              className="pointer-events-none absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-gradient-to-r from-transparent via-gold to-transparent"
            />
            <motion.div
              animate={{ opacity: hovered ? [0.4, 0.9, 0.4] : 0.4 }}
              transition={{ duration: 1.4, repeat: Infinity }}
              className="pointer-events-none absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-gradient-to-b from-transparent via-gold to-transparent"
            />
          </div>
        </motion.button>

        <Sparkles className="absolute -right-6 -top-4 h-6 w-6 text-blush animate-twinkle" />
        <Sparkles className="absolute -left-8 bottom-2 h-4 w-4 text-lilac animate-twinkle [animation-delay:1.5s]" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="relative z-10 mt-12 max-w-md px-6 text-center"
      >
        <p className="font-script text-2xl italic text-cream/95 sm:text-3xl">
          Someone has prepared something special just for you&hellip;
        </p>
        <p className="mt-3 font-body text-sm tracking-wide text-cream/60 sm:text-base">
          Click the mystery box and let the magic begin.
        </p>
      </motion.div>
    </motion.section>
  );
}
