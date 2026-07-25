"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

const COLORS = ["#f4c9c9", "#c9a7e0", "#f0c987", "#a8d8ea", "#ffffff"];

function seeded(i: number, salt: number) {
  const x = Math.sin(i * 12.9898 + salt) * 43758.5453;
  return x - Math.floor(x);
}

export default function Confetti({ count = 70 }: { count?: number }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        left: seeded(i, 91) * 100,
        delay: seeded(i, 92) * 2.5,
        duration: 3 + seeded(i, 93) * 2.5,
        size: 5 + seeded(i, 94) * 6,
        color: COLORS[i % COLORS.length],
        rotate: seeded(i, 95) * 360,
      })),
    [count]
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {pieces.map((p, i) => (
        <motion.span
          key={i}
          className="absolute top-0 rounded-sm"
          style={{ left: `${p.left}%`, width: p.size, height: p.size * 0.4, backgroundColor: p.color }}
          initial={{ y: -30, opacity: 1, rotate: 0 }}
          animate={{ y: "110%", opacity: [1, 1, 0], rotate: p.rotate }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "linear" }}
        />
      ))}
    </div>
  );
}
