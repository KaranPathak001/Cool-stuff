"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import LoadingScreen from "./LoadingScreen";
import MysteryBox from "./MysteryBox";
import GiftReveal from "./GiftReveal";
import CustomCursor from "./CustomCursor";
import FloatingDecorations from "./FloatingDecorations";
import Hero from "./Hero";
import PhotoGallery from "./PhotoGallery";
import MemoryTimeline from "./MemoryTimeline";
import BirthdayMessage from "./BirthdayMessage";
import FinalSurprise from "./FinalSurprise";
import MusicPlayer from "./MusicPlayer";
import SpotlightGallery from "./SpotlightGallery";
import InteractiveWishes from "./InteractiveWishes";
import BirthdayGame from "./BirthdayGame";

type Stage = "loading" | "mystery" | "revealing" | "birthday";

export default function BirthdayExperience({ photos }: { photos: string[] }) {
  const [stage, setStage] = useState<Stage>("loading");

  return (
    <main className="relative min-h-screen w-full">
      <CustomCursor />

      <AnimatePresence mode="wait">
        {stage === "loading" && (
          <LoadingScreen key="loading" onComplete={() => setStage("mystery")} />
        )}

        {stage === "mystery" && (
          <MysteryBox key="mystery" onOpen={() => setStage("revealing")} />
        )}

        {stage === "revealing" && (
          <GiftReveal key="revealing" onComplete={() => setStage("birthday")} />
        )}
      </AnimatePresence>

      {stage === "birthday" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="relative aurora-light"
        >
          <FloatingDecorations />
          <MusicPlayer />
          <div className="relative z-10">
            <Hero />
            <SpotlightGallery photos={photos} />
            <PhotoGallery photos={photos} />
            <MemoryTimeline />
            <InteractiveWishes />
            <BirthdayGame />
            <BirthdayMessage />
            <FinalSurprise />
          </div>
        </motion.div>
      )}
    </main>
  );
}
