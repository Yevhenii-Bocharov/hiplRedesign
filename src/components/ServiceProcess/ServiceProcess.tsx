import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import styles from "./ServiceProcess.module.scss";

interface Step {
  step: string;
  title: string;
  description: string;
}

interface ServiceProcessProps {
  theme?: "dark" | "light";
}

const steps: Step[] = [
  {
    step: "01",
    title: "Discovery & Strategy",
    description:
      "We analyze your business model, target audience, and functional requirements to map out a clear technical blueprint.",
  },
  {
    step: "02",
    title: "Design & Architecture",
    description:
      "We craft custom user interfaces and robust code structures focused on speed, brand consistency, and high conversion paths.",
  },
  {
    step: "03",
    title: "Development & Testing",
    description:
      "Rigorous full-stack implementation utilizing modern frameworks, responsive checks, and performance optimization.",
  },
  {
    step: "04",
    title: "Launch & Support",
    description:
      "Seamless deployment to your production environment followed by proactive maintenance and growth iteration.",
  },
];

export function ServiceProcess({ theme = "dark" }: ServiceProcessProps) {
  const isLight = theme === "light";
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 35%", "end 65%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 25,
    mass: 0.8,
  });

  const activeColor = isLight ? "#0b0d14" : "#ffffff";

  const inactiveColor = isLight
    ? "rgba(11, 13, 20, 0.35)"
    : "rgba(255, 255, 255, 0.35)";

  const stepColors = steps.map((_, index) => {
    const start = index / steps.length;

    return useTransform(
      smoothProgress,
      [start - 0.02, start + 0.02],
      [inactiveColor, activeColor],
    );
  });

  const textAnimations = steps.map((_, index) => {
    const start = index / steps.length;

    return {
      opacity: useTransform(
        smoothProgress,
        [start - 0.05, start + 0.03],
        [index === 0 ? 1 : 0, 1],
      ),

      y: useTransform(
        smoothProgress,
        [start - 0.05, start + 0.03],
        [index === 0 ? 0 : 35, 0],
      ),

      filter: useTransform(
        smoothProgress,
        [start - 0.05, start + 0.03],
        [index === 0 ? "blur(0px)" : "blur(12px)", "blur(0px)"],
      ),
    };
  });

  return (
    <section className={isLight ? styles.containerLight : styles.container}>
      <div className={styles.wrapper} ref={containerRef}>
        <div className={styles.headerBox}>
          <motion.h2
            className={isLight ? styles.sectionTitleLight : styles.sectionTitle}
            initial={{
              opacity: 0,
              y: 30,
              filter: "blur(10px)",
            }}
            whileInView={{
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
            }}
            viewport={{
              once: true,
              margin: "-50px",
            }}
            transition={{
              duration: 1,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            Our Development Process
          </motion.h2>
        </div>

        <div className={styles.timeline}>
          <div className={styles.lineTrack}>
            <motion.div
              className={isLight ? styles.lineFillLight : styles.lineFill}
              style={{
                scaleY: smoothProgress,
                transformOrigin: "top",
              }}
            />
          </div>

          {steps.map((item, index) => (
            <div key={index} className={styles.timelineItem}>
              <div className={styles.numberWrapper}>
                <motion.div
                  className={
                    isLight ? styles.stepNumberLight : styles.stepNumber
                  }
                  style={{
                    color: stepColors[index],
                  }}
                >
                  {item.step}
                </motion.div>
              </div>

              <motion.div
                className={styles.stepContent}
                style={{
                  opacity: textAnimations[index].opacity,
                  y: textAnimations[index].y,
                  filter: textAnimations[index].filter,
                }}
                transition={{
                  duration: 1.4,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <h3
                  className={isLight ? styles.stepTitleLight : styles.stepTitle}
                >
                  {item.title}
                </h3>

                <p className={isLight ? styles.stepDescLight : styles.stepDesc}>
                  {item.description}
                </p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServiceProcess;
