import React from "react";
import { motion } from "framer-motion";
import styles from "./ServicesCTA.module.scss";

interface CallToActionProps {
  theme?: "dark" | "light";
  title?: string;
  subtitle?: string;
  buttonText?: string;
  onActionClick?: () => void;
}

export function ServicesCTA({
  theme = "dark",
  title = "Let’s Build Something Exceptional Together.",
  subtitle = "Whether you need a bespoke full-stack platform, a high-converting e-commerce engine, or a deep architectural performance audit, our team is ready to scale your vision.",
  buttonText = "Start a Project",
  onActionClick,
}: CallToActionProps) {
  const isLight = theme === "light";

  return (
    <section className={isLight ? styles.containerLight : styles.container}>
      <div className={styles.wrapper}>
        <motion.div
          className={isLight ? styles.cardLight : styles.card}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{
            duration: 1.0,
            type: "spring",
            stiffness: 70,
            damping: 20,
          }}
        >
          <div className={styles.content}>
            <h2 className={isLight ? styles.titleLight : styles.title}>
              {title}
            </h2>
            <p
              className={isLight ? styles.descriptionLight : styles.description}
            >
              {subtitle}
            </p>

            <div className={styles.actionWrapper}>
              <motion.a
                href="/contact"
                onClick={(e) => {
                  if (onActionClick) {
                    e.preventDefault();
                    onActionClick();
                  }
                }}
                className={isLight ? styles.ctaButtonLight : styles.ctaButton}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <span>{buttonText}</span>
                <motion.svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className={styles.arrowIcon}
                >
                  <path
                    d="M3.33334 8H12.6667"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M8 3.33334L12.6667 8L8 12.6667"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </motion.svg>
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default ServicesCTA;
