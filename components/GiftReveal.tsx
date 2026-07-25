"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";

const CONFETTI_COLORS = ["#f4c9c9", "#c9a7e0", "#f0c987", "#a8d8ea", "#ffffff"];

function seeded(i: number, salt: number) {
  const x = Math.sin(i * 12.9898 + salt) * 43758.5453;
  return x - Math.floor(x);
}

export default function GiftReveal({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const t = setTimeout(onComplete, 2400);
    return () => clearTimeout(t);
  }, [onComplete]);

  const confetti = Array.from({ length: 60 }).map((_, i) => ({
    left: seeded(i, 11) * 100,
    delay: seeded(i, 12) * 0.6,
    duration: 1.6 + seeded(i, 13) * 1.2,
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    rotate: seeded(i, 14) * 360,
    size: 6 + seeded(i, 15) * 6,
  }));

  return (
    <motion.div
      key="reveal"
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-void"
    >
      {/* golden explosion */}
      <motion.div
        initial={{ scale: 0, opacity: 0.9 }}
        animate={{ scale: 12, opacity: 0 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="absolute h-40 w-40 rounded-full bg-gradient-radial from-gold via-blush to-transparent"
        style={{ background: "radial-gradient(circle, #f0c987 0%, #f4c9c9 40%, transparent 70%)" }}
      />

      {/* screen brighten */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 1.2, times: [0, 0.4, 1] }}
        className="absolute inset-0 bg-white"
      />

      {/* sparkle burst */}
      {Array.from({ length: 30 }).map((_, i) => {
        const angle = (i / 30) * Math.PI * 2;
        const dist = 300 + seeded(i, 20) * 200;
        return (
          <motion.span
            key={i}
            className="absolute h-1.5 w-1.5 rounded-full bg-gold"
            initial={{ x: 0, y: 0, opacity: 1, scale: 1.5 }}
            animate={{
              x: Math.cos(angle) * dist,
              y: Math.sin(angle) * dist,
              opacity: 0,
            }}
            transition={{ duration: 1.3, ease: "easeOut" }}
          />
        );
      })}

      {/* confetti */}
      {confetti.map((c, i) => (
        <motion.span
          key={i}
          className="absolute top-0 rounded-sm"
          style={{
            left: `${c.left}%`,
            width: c.size,
            height: c.size * 0.4,
            backgroundColor: c.color,
          }}
          initial={{ y: -40, opacity: 1, rotate: 0 }}
          animate={{ y: "110vh", opacity: [1, 1, 0], rotate: c.rotate }}
          transition={{ duration: c.duration, delay: c.delay, ease: "easeIn" }}
        />
      ))}

      <motion.p
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: [0, 1, 1, 0], scale: 1 }}
        transition={{ duration: 2, times: [0, 0.3, 0.7, 1] }}
        className="relative z-10 font-script text-3xl italic text-gold text-glow sm:text-4xl"
      >
        The magic begins&hellip;
      </motion.p>
    </motion.div>
  );
}
