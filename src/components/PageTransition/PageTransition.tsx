import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import styles from "./PageTransition.module.scss";

interface PageTransitionProps {
  children: React.ReactNode;
  theme?: "dark" | "light";
}

export function PageTransition({
  children,
  theme = "dark",
}: PageTransitionProps) {
  const { pathname } = useLocation();
  const [showOverlay, setShowOverlay] = useState(true);

  // Mouse coordinates mapped to window size
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for cursor follow effects
  const smoothConfig = { damping: 50, stiffness: 150 };
  const cursorX = useSpring(mouseX, smoothConfig);
  const cursorY = useSpring(mouseY, smoothConfig);

  const secondarySpringConfig = { damping: 70, stiffness: 80 };
  const secondaryX = useSpring(mouseX, secondarySpringConfig);
  const secondaryY = useSpring(mouseY, secondarySpringConfig);

  useEffect(() => {
    window.scrollTo(0, 0);
    setShowOverlay(true);
  }, [pathname]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    mouseX.set(clientX);
    mouseY.set(clientY);
  };

  const isLight = theme === "light";

  return (
    <div
      className={isLight ? styles.pageWrapperLight : styles.pageWrapper}
      onMouseMove={handleMouseMove}
    >
      <div className={isLight ? styles.backgroundLight : styles.background} />

      {/* Primary Interactive Light (Follows Cursor Closely) */}
      <div className={styles.lightOrbWrapper}>
        <motion.div
          className={isLight ? styles.lightOrbLight : styles.lightOrb}
          style={{
            x: cursorX,
            y: cursorY,
            translateX: "-50%",
            translateY: "-50%",
          }}
        />
      </div>

      {/* Secondary Interactive Light (Lagging/Floating Follower) */}
      <motion.div
        className={isLight ? styles.secondaryLightLight : styles.secondaryLight}
        style={{
          x: secondaryX,
          y: secondaryY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />

      <div className={isLight ? styles.noiseLight : styles.noise} />

      <div className={styles.contentContainer}>{children}</div>

      <AnimatePresence>
        {showOverlay && (
          <motion.div
            className={isLight ? styles.overlayLight : styles.overlayDark}
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.8,
              ease: [0.16, 1, 0.3, 1],
            }}
            style={{ pointerEvents: "none" }}
            onAnimationComplete={() => setShowOverlay(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
