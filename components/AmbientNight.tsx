"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

function seeded(i: number, salt: number) {
  const x = Math.sin(i * 12.9898 + salt) * 43758.5453;
  return x - Math.floor(x);
}

export default function AmbientNight() {
  const stars = useMemo(
    () =>
      Array.from({ length: 70 }).map((_, i) => ({
        top: seeded(i, 1) * 100,
        left: seeded(i, 2) * 100,
        size: seeded(i, 3) * 2 + 1,
        delay: seeded(i, 4) * 4,
      })),
    []
  );

  const fireflies = useMemo(
    () =>
      Array.from({ length: 18 }).map((_, i) => ({
        top: seeded(i, 5) * 100,
        left: seeded(i, 6) * 100,
        delay: seeded(i, 7) * 5,
        duration: 6 + seeded(i, 8) * 6,
      })),
    []
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {stars.map((s, i) => (
        <span
          key={`star-${i}`}
          className="absolute rounded-full bg-white animate-twinkle"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}

      {fireflies.map((f, i) => (
        <motion.span
          key={`firefly-${i}`}
          className="absolute h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_12px_4px_rgba(240,201,135,0.6)]"
          style={{ top: `${f.top}%`, left: `${f.left}%` }}
          animate={{
            x: [0, 20, -10, 0],
            y: [0, -25, 10, 0],
            opacity: [0.2, 1, 0.4, 0.2],
          }}
          transition={{
            duration: f.duration,
            delay: f.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-plum/20 blur-[120px]" />
    </div>
  );
}
