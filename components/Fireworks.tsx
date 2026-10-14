"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

const COLORS = ["#f4c9c9", "#c9a7e0", "#f0c987", "#a8d8ea", "#ffffff"];

function seeded(i: number, salt: number) {
  const x = Math.sin(i * 12.9898 + salt) * 43758.5453;
  return x - Math.floor(x);
}

export default function Fireworks({ bursts = 6 }: { bursts?: number }) {
  const shells = useMemo(
    () =>
      Array.from({ length: bursts }).map((_, i) => ({
        top: 15 + seeded(i, 61) * 45,
        left: 10 + seeded(i, 62) * 80,
        delay: seeded(i, 63) * 3,
        color: COLORS[i % COLORS.length],
      })),
    [bursts]
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {shells.map((s, si) => (
        <div key={si} className="absolute" style={{ top: `${s.top}%`, left: `${s.left}%` }}>
          {Array.from({ length: 16 }).map((_, i) => {
            const angle = (i / 16) * Math.PI * 2;
            const dist = 50 + seeded(i, si + 70) * 30;
            return (
              <motion.span
                key={i}
                className="absolute h-1 w-1 rounded-full"
                style={{ backgroundColor: s.color, boxShadow: `0 0 6px 2px ${s.color}` }}
                initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
                animate={{
                  x: Math.cos(angle) * dist,
                  y: Math.sin(angle) * dist,
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0.5],
                }}
                transition={{
                  duration: 1.6,
                  delay: s.delay,
                  repeat: Infinity,
                  repeatDelay: 2.5 + seeded(si, 80) * 2,
                  ease: "easeOut",
                }}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
