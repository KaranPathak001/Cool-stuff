"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { Camera } from "lucide-react";

function MarqueeRow({
  photos,
  direction,
  duration,
}: {
  photos: string[];
  direction: "left" | "right";
  duration: number;
}) {
  // Repeat enough times to fill the viewport, then duplicate for a seamless loop
  const strip = useMemo(() => {
    const minCount = 6;
    const filled = [...photos];
    while (filled.length < minCount) filled.push(...photos);
    return [...filled, ...filled];
  }, [photos]);

  return (
    <div className="relative overflow-hidden py-3">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#fff8f0] to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#fff8f0] to-transparent sm:w-28" />

      <motion.div
        className="flex w-max gap-5 sm:gap-7"
        animate={{ x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"] }}
        transition={{
          x: {
            duration,
            ease: "linear",
            repeat: Infinity,
            repeatType: "loop",
          },
        }}
      >
        {strip.map((src, i) => (
          <div
            key={`${src}-${i}`}
            className="group relative h-48 w-36 shrink-0 overflow-hidden rounded-2xl shadow-[0_12px_40px_rgba(74,25,66,0.18)] sm:h-64 sm:w-48"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt="A cherished memory"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              draggable={false}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-plum/35 via-transparent to-transparent opacity-70" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function PhotoGallery({ photos }: { photos: string[] }) {
  const rowA = useMemo(() => photos.filter((_, i) => i % 2 === 0), [photos]);
  const rowB = useMemo(() => {
    const odd = photos.filter((_, i) => i % 2 === 1);
    return odd.length > 0 ? odd : photos;
  }, [photos]);

  return (
    <section className="relative w-full py-28 sm:py-32">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8 }}
        className="mb-4 text-center font-display text-4xl font-semibold text-plum sm:text-5xl"
      >
        Moments With You
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.15 }}
        className="mx-auto mb-14 max-w-md px-6 text-center font-body text-plum/60"
      >
        A soft stream of memories, drifting by.
      </motion.p>

      {photos.length === 0 ? (
        <div className="glass gradient-border mx-auto flex max-w-md flex-col items-center gap-3 rounded-3xl p-10 text-center">
          <Camera className="h-8 w-8 text-plum/50" strokeWidth={1.4} />
          <p className="font-body text-sm text-plum/60">
            Drop photos into <code className="rounded bg-plum/10 px-1.5 py-0.5">/public/photos</code> and
            they&rsquo;ll appear here automatically.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          <MarqueeRow photos={rowA.length ? rowA : photos} direction="left" duration={28} />
          <MarqueeRow photos={rowB} direction="right" duration={34} />
        </div>
      )}
    </section>
  );
}
