"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles, Star, Gift } from "lucide-react";

function seeded(i: number, salt: number) {
  const x = Math.sin(i * 12.9898 + salt) * 43758.5453;
  return x - Math.floor(x);
}

const ICONS = [Heart, Sparkles, Star, Gift];
const COLORS = ["text-blush", "text-lilac", "text-gold", "text-skyglow"];

export default function FloatingDecorations() {
  const items = useMemo(
    () =>
      Array.from({ length: 16 }).map((_, i) => ({
        top: seeded(i, 31) * 90 + 3,
        left: seeded(i, 32) * 92 + 2,
        size: 14 + seeded(i, 33) * 18,
        duration: 8 + seeded(i, 34) * 8,
        delay: seeded(i, 35) * 5,
        Icon: ICONS[i % ICONS.length],
        color: COLORS[i % COLORS.length],
      })),
    []
  );

  const balloons = useMemo(
    () =>
      Array.from({ length: 5 }).map((_, i) => ({
        left: 8 + i * 21 + seeded(i, 41) * 6,
        color: [
          "from-blush to-pink-300",
          "from-lilac to-purple-300",
          "from-gold to-amber-200",
          "from-skyglow to-blue-200",
          "from-blush to-lilac",
        ][i % 5],
        delay: seeded(i, 42) * 4,
        duration: 10 + seeded(i, 43) * 6,
      })),
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* light rays */}
      <div className="absolute -top-1/4 left-1/2 h-[140%] w-[200%] -translate-x-1/2 rotate-6 bg-[conic-gradient(from_180deg_at_50%_50%,transparent,rgba(240,201,135,0.08),transparent_30%)] animate-[spin_60s_linear_infinite]" />

      {/* balloons drifting up from the bottom */}
      {balloons.map((b, i) => (
        <motion.div
          key={`balloon-${i}`}
          className="absolute bottom-[-10%]"
          style={{ left: `${b.left}%` }}
          animate={{ y: ["0%", "-130vh"], x: [0, 15, -15, 0] }}
          transition={{ duration: b.duration + 14, delay: b.delay, repeat: Infinity, ease: "linear" }}
        >
          <div className={`h-14 w-11 rounded-full bg-gradient-to-b ${b.color} opacity-70 shadow-lg`} />
          <div className="mx-auto h-8 w-px bg-white/30" />
        </motion.div>
      ))}

      {/* floating icons: hearts, sparkles, stars, gifts */}
      {items.map((it, i) => {
        const { Icon } = it;
        return (
          <motion.div
            key={`icon-${i}`}
            className={`absolute ${it.color} opacity-40`}
            style={{ top: `${it.top}%`, left: `${it.left}%` }}
            animate={{ y: [0, -20, 0], rotate: [0, 6, -6, 0], opacity: [0.25, 0.55, 0.25] }}
            transition={{ duration: it.duration, delay: it.delay, repeat: Infinity, ease: "easeInOut" }}
          >
            <Icon size={it.size} strokeWidth={1.3} />
          </motion.div>
        );
      })}
    </div>
  );
}
