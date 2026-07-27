import React, { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

import styles from "./ContactInfo.module.scss";

interface ContactInfoProps {
  theme?: "dark" | "light";
}

export function ContactInfo({ theme = "dark" }: ContactInfoProps) {
  const isLight = theme === "light";

  // =========================
  // DEBUG
  // =========================
  console.log("========== CONTACT INFO ==========");
  console.log("theme:", theme);
  console.log("isLight:", isLight);
  console.log("styles:", styles);
  console.log("container:", styles.container);
  console.log("containerLight:", styles.containerLight);
  console.log("glass:", styles.glass);
  console.log("glassLight:", styles.glassLight);
  console.log("=================================");

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const orb1X = useSpring(mouseX, {
    stiffness: 40,
    damping: 25,
  });

  const orb1Y = useSpring(mouseY, {
    stiffness: 40,
    damping: 25,
  });

  const orb2X = useSpring(mouseX, {
    stiffness: 20,
    damping: 30,
  });

  const orb2Y = useSpring(mouseY, {
    stiffness: 20,
    damping: 30,
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      mouseX.set(window.innerWidth / 2);
      mouseY.set(window.innerHeight / 2);
    }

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
    <section
      className={isLight ? styles.containerLight : styles.container}
      data-theme={theme}
      data-is-light={String(isLight)}
    >
      {/* BACKGROUND SYSTEM */}

      <div className={isLight ? styles.atmosphereLight : styles.atmosphere} />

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

      <div className={isLight ? styles.noiseLight : styles.noise} />

      {/* CONTENT */}

      <div className={styles.contentContainer}>
        <motion.div
          className={styles.header}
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
          viewport={{
            once: true,
            margin: "-100px",
          }}
          transition={{
            duration: 1.2,
            ease: [0.16, 1, 0.3, 1],
          }}
        >

          <h1 className={isLight ? styles.titleLight : styles.title}>
            Let's build
            <br />
            something
            <br />
            exceptional.
          </h1>

          <p className={isLight ? styles.subtitleLight : styles.subtitle}>
            Have a project in mind? Let's turn your idea into a scalable digital
            product.
          </p>
        </motion.div>

        <div className={styles.grid}>
          <motion.form
            className={isLight ? styles.glassLight : styles.glass}
            initial={{
              opacity: 0,
              y: 40,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.8,
            }}
          >
            <h2>Send a message</h2>

            <input placeholder="Name" />
            <input placeholder="Email" />
            <input placeholder="Company" />

            <textarea placeholder="Tell us about your project" />

            <button
              type="submit"
              className={
                isLight ? styles.submitButtonLight : styles.submitButton
              }
            >
              Send message
            </button>
          </motion.form>

          <motion.div
            className={isLight ? styles.glassLight : styles.glass}
            initial={{
              opacity: 0,
              y: 40,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.8,
              delay: 0.15,
            }}
          >
            <h2>Contact</h2>

            <div className={styles.item}>
              <span>EMAIL</span>
              <p>hiplmontreal@gmail.com</p>
            </div>

            <div className={styles.item}>
              <span>PHONE</span>
              <p>+1 (438) 336 6420</p>
            </div>

            <div className={styles.item}>
              <span>LOCATION</span>
              <p>Montreal, Canada</p>
            </div>

            <div className={styles.item}>
              <span>SOCIAL</span>
              <p>Instagram · LinkedIn</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default ContactInfo;
