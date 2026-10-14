"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, Heart, Star, ZoomIn } from "lucide-react";

interface SpotlightProps {
  photos: string[];
}

const CAPTIONS = [
  "From childhood wonder to the present day — the same radiant smile.",
  "Grace, warmth, and joy in every chapter of your journey.",
];

export default function SpotlightGallery({ photos }: { photos: string[] }) {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  if (!photos || photos.length === 0) return null;

  return (
    <section className="relative mx-auto max-w-5xl px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/20 px-3 py-1 font-body text-xs font-semibold uppercase tracking-widest text-plum">
          <Sparkles className="h-3 w-3 text-gold" />
          Spotlight Spotlight
        </span>
        <h2 className="mt-3 font-display text-4xl font-semibold text-plum sm:text-5xl">
          Captured Chapters
        </h2>
        <p className="mx-auto mt-2 max-w-md font-body text-sm text-plum/70">
          Click any photo to view in high detail.
        </p>
      </motion.div>

      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2">
        {photos.map((src, i) => (
          <motion.div
            key={src}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.2 }}
            whileHover={{ y: -8 }}
            onClick={() => setSelectedIdx(i)}
            className="group glass gradient-border relative cursor-pointer overflow-hidden rounded-3xl p-4 shadow-xl transition-all duration-500 hover:shadow-2xl"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-plum/5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt="Portrait"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-plum/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end justify-between p-6">
                <span className="font-script text-2xl text-cream">
                  {i === 0 ? "Then ✨" : "Now 🌸"}
                </span>
                <span className="flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs text-cream backdrop-blur-md">
                  <ZoomIn className="h-3.5 w-3.5" /> Enlarge
                </span>
              </div>
            </div>

            <div className="mt-4 px-2 text-center">
              <p className="font-script text-xl italic text-plum sm:text-2xl">
                {CAPTIONS[i % CAPTIONS.length]}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIdx(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-plum/80 p-4 backdrop-blur-md"
          >
            <button
              onClick={() => setSelectedIdx(null)}
              aria-label="Close"
              className="absolute right-6 top-6 rounded-full bg-white/10 p-2 text-cream hover:bg-white/20 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85vh] max-w-md overflow-hidden rounded-3xl bg-cream/10 p-2 shadow-2xl backdrop-blur-xl border border-white/20"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photos[selectedIdx]}
                alt="Enlarged portrait"
                className="max-h-[75vh] w-auto rounded-2xl object-contain mx-auto"
              />
              <div className="p-4 text-center">
                <p className="font-script text-2xl italic text-cream">
                  {CAPTIONS[selectedIdx % CAPTIONS.length]}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
