import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import styles from "./IntroAnimation.module.css";

import logo from "./logo.png";
import introSound from "./Intro_sound.mp3";

interface IntroAnimationProps {
  duration?: number;
  onComplete?: () => void;
  theme?: "dark" | "light";
  isMuted?: boolean;
}

export default function IntroAnimation({
  duration = 2500,
  onComplete,
  theme = "dark",
  isMuted = false,
}: IntroAnimationProps) {
  const [visible, setVisible] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const isLight = theme === "light";

  /*
    Lock scrolling while intro is active
  */
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  /*
    Intro sound handling (Isolated from state changes)
  */
  useEffect(() => {
    if (isMuted) return;

    const audio = new Audio(introSound);
    audio.volume = 0.25;
    audioRef.current = audio;

    let isCancelled = false;

    const playAudio = async () => {
      try {
        if (!isCancelled) {
          await audio.play();
        }
      } catch {
        // Fallback if browser blocks autoplay on first load
        const enableAudio = async () => {
          if (isCancelled) return;
          try {
            await audio.play();
            window.removeEventListener("pointerdown", enableAudio);
            window.removeEventListener("keydown", enableAudio);
          } catch {}
        };

        window.addEventListener("pointerdown", enableAudio, { once: true });
        window.addEventListener("keydown", enableAudio, { once: true });
      }
    };

    playAudio();

    return () => {
      isCancelled = true;
      audio.pause();
      audio.currentTime = 0;
      audioRef.current = null;
    };
  }, [isMuted]);

  /*
    Hide intro after duration
  */
  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);

      setTimeout(() => {
        onComplete?.();
      }, 400);
    }, duration);

    return () => {
      clearTimeout(timer);
    };
  }, [duration, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className={isLight ? styles.containerLight : styles.container}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        >
          {/* Background atmosphere */}
          <div
            className={isLight ? styles.backgroundLight : styles.background}
          />

          {/* Moving ambient light */}
          <motion.div
            className={isLight ? styles.lightOrbLight : styles.lightOrb}
            animate={{
              x: [-80, 80, -80],
              y: [-40, 40, -40],
              scale: [1, 1.15, 1],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Film grain */}
          <div className={isLight ? styles.noiseLight : styles.noise} />

          {/* Logo */}
          <div className={styles.logoWrapper}>
            <motion.div
              className={isLight ? styles.logoGlowLight : styles.logoGlow}
              animate={{
                scale: [0.9, 1.2, 0.9],
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            <motion.img
              src={logo}
              alt="HIPL"
              className={`${styles.logo} ${isLight ? styles.logoLight : ""}`}
              initial={{
                opacity: 0,
                scale: 0.96,
                filter: "blur(10px)",
              }}
              animate={{
                opacity: 1,
                scale: 1,
                filter: "blur(0px)",
              }}
              transition={{
                duration: 1.2,
                ease: [0.16, 1, 0.3, 1],
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
