"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Gift } from "lucide-react";

const PARTICLE_COUNT = 24;

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const duration = 2600;
    const tick = () => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(onComplete, 400);
      }
    };
    const raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  const particles = Array.from({ length: PARTICLE_COUNT }).map((_, i) => {
    const angle = (i / PARTICLE_COUNT) * Math.PI * 2;
    const radius = 160;
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
      delay: i * 0.03,
    };
  });

  return (
    <motion.div
      key="loading"
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center aurora-dark overflow-hidden"
    >
      <div className="relative h-64 w-64 flex items-center justify-center">
        {particles.map((p, i) => (
          <motion.span
            key={i}
            className="absolute h-1.5 w-1.5 rounded-full bg-gold"
            initial={{ x: p.x, y: p.y, opacity: 0, scale: 0 }}
            animate={{ x: 0, y: 0, opacity: [0, 1, 0.6], scale: [0, 1, 0.8] }}
            transition={{
              duration: 2.2,
              delay: p.delay,
              repeat: Infinity,
              repeatDelay: 0.3,
              ease: "easeInOut",
            }}
          />
        ))}

        <motion.div
          animate={{ y: [0, -10, 0], rotate: [0, 3, -3, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="relative z-10 rounded-3xl bg-gradient-to-br from-blush via-lilac to-plum p-6 glow-gold"
        >
          <Gift className="h-12 w-12 text-cream" strokeWidth={1.5} />
        </motion.div>
      </div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-10 font-script italic text-2xl text-cream/90 text-glow"
      >
        Preparing your surprise&hellip;
      </motion.p>

      <div className="mt-6 h-[2px] w-52 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full bg-gradient-to-r from-blush via-gold to-lilac"
          style={{ width: `${progress}%` }}
        />
      </div>
    </motion.div>
  );
}
