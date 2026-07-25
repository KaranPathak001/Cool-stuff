"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface Sparkle {
  id: number;
  x: number;
  y: number;
}

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const idRef = useRef(0);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { damping: 25, stiffness: 300 });
  const springY = useSpring(y, { damping: 25, stiffness: 300 });

  useEffect(() => {
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    setEnabled(isFinePointer);
    if (!isFinePointer) return;

    let lastSpark = 0;
    const handleMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);

      const now = Date.now();
      if (now - lastSpark > 60) {
        lastSpark = now;
        const id = idRef.current++;
        setSparkles((s) => [...s.slice(-14), { id, x: e.clientX, y: e.clientY }]);
      }
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[999] h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/70 mix-blend-difference"
        style={{ x: springX, y: springY }}
      />
      {sparkles.map((s) => (
        <motion.span
          key={s.id}
          initial={{ opacity: 1, scale: 1 }}
          animate={{ opacity: 0, scale: 0 }}
          transition={{ duration: 0.7 }}
          onAnimationComplete={() =>
            setSparkles((cur) => cur.filter((sp) => sp.id !== s.id))
          }
          className="pointer-events-none fixed z-[998] h-1 w-1 rounded-full bg-gold shadow-[0_0_6px_2px_rgba(240,201,135,0.7)]"
          style={{ left: s.x, top: s.y }}
        />
      ))}
    </>
  );
}
