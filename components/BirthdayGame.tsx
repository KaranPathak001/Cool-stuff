"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Trophy, RotateCcw, Heart, Smile, Star, Coffee, Sun, Music } from "lucide-react";
import Confetti from "./Confetti";

interface Card {
  id: number;
  icon: any;
  label: string;
}

const BASE_CARDS = [
  { icon: Heart, label: "Heart" },
  { icon: Star, label: "Star" },
  { icon: Smile, label: "Smile" },
  { icon: Sun, label: "Sun" },
  { icon: Music, label: "Music" },
  { icon: Coffee, label: "Coffee" },
];

function generateDeck(): Card[] {
  const cards = BASE_CARDS.flatMap((c, i) => [
    { id: i * 2, icon: c.icon, label: c.label },
    { id: i * 2 + 1, icon: c.icon, label: c.label },
  ]);
  return cards.sort(() => Math.random() - 0.5);
}

export default function BirthdayGame() {
  const [deck, setDeck] = useState<Card[]>(() => generateDeck());
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);

  const isWon = matched.length === BASE_CARDS.length;

  const handleFlip = (idx: number) => {
    if (flipped.length === 2 || flipped.includes(idx)) return;
    const currentCard = deck[idx];
    if (matched.includes(currentCard.label)) return;

    const nextFlipped = [...flipped, idx];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [firstIdx, secondIdx] = nextFlipped;
      if (deck[firstIdx].label === deck[secondIdx].label) {
        setMatched((prev) => [...prev, deck[firstIdx].label]);
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 900);
      }
    }
  };

  const resetGame = () => {
    setDeck(generateDeck());
    setFlipped([]);
    setMatched([]);
    setMoves(0);
  };

  return (
    <section className="relative mx-auto max-w-2xl px-6 py-20 text-center">
      {isWon && <Confetti count={120} />}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="glass gradient-border rounded-3xl p-8 sm:p-10 shadow-xl glow-lilac"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full bg-lilac/20 px-3 py-1 font-body text-xs font-semibold uppercase tracking-widest text-plum">
          <Sparkles className="h-3 w-3 text-lilac" /> Mini Celebration Game
        </span>

        <h2 className="mt-3 font-display text-3xl font-semibold text-plum sm:text-4xl">
          Birthday Match Quest
        </h2>
        <p className="mt-2 font-body text-sm text-plum/70">
          Match each celebratory pair in the fewest flips possible!
        </p>

        <div className="mt-4 flex items-center justify-center gap-6 text-sm font-semibold text-plum/80">
          <span>Flips: {moves}</span>
          <span>Matched: {matched.length} / {BASE_CARDS.length}</span>
          <button
            onClick={resetGame}
            className="inline-flex items-center gap-1 text-blush hover:underline"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Restart
          </button>
        </div>

        {/* Card Grid */}
        <div className="mt-8 grid grid-cols-4 gap-3 sm:gap-4 max-w-md mx-auto">
          {deck.map((card, idx) => {
            const isCardFlipped = flipped.includes(idx) || matched.includes(card.label);
            const Icon = card.icon;

            return (
              <motion.button
                key={card.id}
                onClick={() => handleFlip(idx)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label={`Card ${idx + 1}`}
                className={`aspect-square rounded-2xl flex items-center justify-center text-xl transition-all duration-300 shadow-md ${
                  isCardFlipped
                    ? "bg-gradient-to-br from-gold/30 via-lilac/30 to-blush/30 border border-gold/40 text-plum"
                    : "bg-white/70 border border-plum/10 hover:bg-white text-plum/40 hover:text-plum/60"
                }`}
              >
                {isCardFlipped ? (
                  <motion.div
                    initial={{ rotateY: 90, scale: 0.8 }}
                    animate={{ rotateY: 0, scale: 1 }}
                    transition={{ duration: 0.25 }}
                  >
                    <Icon className="h-7 w-7 text-plum" strokeWidth={1.8} />
                  </motion.div>
                ) : (
                  <span className="font-display text-sm font-bold opacity-40">✦</span>
                )}
              </motion.button>
            );
          })}
        </div>

        {isWon && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8 rounded-2xl bg-gold/20 p-5 border border-gold/40 text-center"
          >
            <Trophy className="mx-auto h-8 w-8 text-gold animate-bounce" />
            <p className="mt-2 font-display text-lg font-bold text-plum">
              You won in {moves} flips! 🎉
            </p>
            <p className="font-script text-xl italic text-plum/80">
              Wishing you triumph and sweetness in everything you do!
            </p>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
