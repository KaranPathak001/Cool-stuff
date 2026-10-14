"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Music2, Pause } from "lucide-react";

export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.65;
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setPlaying(true))
        .catch(() => {
          // Browser requires user interaction before audio can play
          setPlaying(false);
        });
    }
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  return (
    <>
      {/* Drop an mp3 into /public/music and update the src below to enable playback. */}
      <audio ref={audioRef} loop src="/music/birthday-theme.mp3" />

      <motion.button
        onClick={toggle}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1 }}
        aria-label={playing ? "Pause birthday music" : "Play birthday music"}
        className="glass gradient-border fixed right-5 top-5 z-40 flex items-center gap-2 rounded-full px-4 py-2.5 shadow-lg"
      >
        <motion.span
          animate={playing ? { rotate: 360 } : { rotate: 0 }}
          transition={{ duration: 4, repeat: playing ? Infinity : 0, ease: "linear" }}
        >
          {playing ? (
            <Pause className="h-4 w-4 text-plum" />
          ) : (
            <Music2 className="h-4 w-4 text-plum" />
          )}
        </motion.span>
        <span className="hidden font-body text-xs text-plum/70 sm:inline">
          {playing ? "Playing" : "Play music"}
        </span>
      </motion.button>
    </>
  );
}
