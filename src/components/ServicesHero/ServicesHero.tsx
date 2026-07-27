import React, { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import styles from "./ServicesHero.module.scss";

interface ServicesHeroProps {
  theme?: "dark" | "light";
}

export function ServicesHero({ theme = "dark" }: ServicesHeroProps) {
  const isLight = theme === "light";

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const orb1X = useSpring(mouseX, { stiffness: 40, damping: 25 });
  const orb1Y = useSpring(mouseY, { stiffness: 40, damping: 25 });
  const orb2X = useSpring(mouseX, { stiffness: 20, damping: 30 });
  const orb2Y = useSpring(mouseY, { stiffness: 20, damping: 30 });

  useEffect(() => {
    mouseX.set(window.innerWidth / 2);
    mouseY.set(window.innerHeight / 2);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section className={isLight ? styles.containerLight : styles.container}>
      <div className={isLight ? styles.atmosphereLight : styles.atmosphere} />

      <motion.div
        className={isLight ? styles.movingOrbLight : styles.movingOrb}
        style={{ x: orb1X, y: orb1Y, translateX: "-50%", translateY: "-50%" }}
        animate={{
          scale: [1, 1.15, 1],
          opacity: isLight ? [0.45, 0.7, 0.45] : [0.35, 0.65, 0.35],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className={isLight ? styles.movingOrbSecondaryLight : styles.movingOrbSecondary}
        style={{ x: orb2X, y: orb2Y, translateX: "-35%", translateY: "-35%" }}
        animate={{
          scale: [1.1, 0.9, 1.1],
          opacity: isLight ? [0.35, 0.6, 0.35] : [0.25, 0.5, 0.25],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className={isLight ? styles.noiseLight : styles.noise} />

      <div className={styles.contentContainer}>
        <div className={styles.contentTextBox}>
          <motion.div
            className={isLight ? styles.headingGlowLight : styles.headingGlow}
            animate={{
              scale: [0.95, 1.2, 0.95],
              opacity: isLight ? [0.35, 0.6, 0.35] : [0.4, 0.8, 0.4],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />

          <motion.h1
            className={isLight ? styles.titleLight : styles.title}
            initial={{ opacity: 0, y: 25, filter: "blur(12px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            Engineering Digital Excellence
          </motion.h1>

          <motion.p
            className={isLight ? styles.subtitleLight : styles.subtitle}
            initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
            whileInView={{ opacity: 0.85, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            High-performance web architecture, tailored e-commerce, and bespoke digital solutions designed to scale your business.
          </motion.p>
        </div>
      </div>
    </section>
  );
}

export default ServicesHero;