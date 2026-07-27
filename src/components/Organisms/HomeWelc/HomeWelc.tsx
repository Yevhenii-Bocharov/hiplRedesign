import React, { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

import styles from "./HomeWelc.module.scss";

interface HomeWelcProps {
  theme?: "dark" | "light";
}

export function HomeWelc({ theme = "dark" }: HomeWelcProps) {
  const isLight = theme === "light";

  // Raw cursor coordinate motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth physics springs for organic floating delay
  // Orb 1: Faster, primary follower
  const orb1X = useSpring(mouseX, { stiffness: 40, damping: 25 });
  const orb1Y = useSpring(mouseY, { stiffness: 40, damping: 25 });

  // Orb 2: Slower, offset secondary follower for depth/parallax
  const orb2X = useSpring(mouseX, { stiffness: 20, damping: 30 });
  const orb2Y = useSpring(mouseY, { stiffness: 20, damping: 30 });

  useEffect(() => {
    // Set initial center coordinates
    mouseX.set(window.innerWidth / 2);
    mouseY.set(window.innerHeight / 2);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY]);

  return (
    <section className={isLight ? styles.containerLight : styles.container}>
      {/* Background Atmosphere */}
      <div className={isLight ? styles.atmosphereLight : styles.atmosphere} />

      {/* Primary Light Orb — Directly follows cursor with spring physics */}
      <motion.div
        className={isLight ? styles.movingOrbLight : styles.movingOrb}
        style={{
          x: orb1X,
          y: orb1Y,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: [1, 1.15, 1],
          opacity: isLight ? [0.45, 0.75, 0.45] : [0.35, 0.65, 0.35],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Secondary Light Orb — Follows slower with offset for parallax depth */}
      <motion.div
        className={
          isLight ? styles.movingOrbSecondaryLight : styles.movingOrbSecondary
        }
        style={{
          x: orb2X,
          y: orb2Y,
          translateX: "-35%",
          translateY: "-35%",
        }}
        animate={{
          scale: [1.1, 0.9, 1.1],
          opacity: isLight ? [0.35, 0.6, 0.35] : [0.25, 0.5, 0.25],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Film Grain Overlay */}
      <div className={isLight ? styles.noiseLight : styles.noise} />

      {/* Main Content Area */}
      <div className={styles.contentContainer}>
        <div className={styles.contentTextBox}>
          {/* Subtle Headline Background Glow */}
          <motion.div
            className={isLight ? styles.headingGlowLight : styles.headingGlow}
            animate={{
              scale: [0.95, 1.2, 0.95],
              opacity: isLight ? [0.35, 0.65, 0.35] : [0.4, 0.8, 0.4],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Headline */}
          <motion.h1
            className={isLight ? styles.titleLight : styles.title}
            initial={{
              opacity: 0,
              y: 25,
              filter: "blur(12px)",
            }}
            whileInView={{
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
            }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{
              duration: 1.2,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            Websites That Build Businesses
          </motion.h1>

          {/* Subtitle */}
          <motion.h3
            className={isLight ? styles.subtitleLight : styles.subtitle}
            initial={{
              opacity: 0,
              y: 18,
              filter: "blur(8px)",
            }}
            whileInView={{
              opacity: 0.85,
              y: 0,
              filter: "blur(0px)",
            }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{
              duration: 1.2,
              delay: 0.2,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            Founded by Yevhenii Bocharov
          </motion.h3>
        </div>
      </div>
    </section>
  );
}

export default HomeWelc;
