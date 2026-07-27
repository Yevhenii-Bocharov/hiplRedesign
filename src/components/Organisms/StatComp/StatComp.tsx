import React from "react";
import { motion } from "framer-motion";
import styles from "./StatComp.module.scss";

interface Stat {
  value: string;
  label: string;
}

interface StatCompProps {
  theme?: "dark" | "light";
  stats: Stat[];
  isMarginTop?: boolean;
}

export function StatComp({
  theme = "dark",
  stats,
  isMarginTop = false,
}: StatCompProps) {
  const isLight = theme === "light";

  return (
    <section
      className={`${isLight ? styles.containerLight : styles.container} ${
        isMarginTop ? styles.marginTop : ""
      }`}
    >
      <div className={styles.wrapper}>
        <div className={styles.grid}>
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className={styles.stat}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.8,
                delay: index * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <h3 className={isLight ? styles.valueLight : styles.value}>
                {stat.value}
              </h3>

              <p className={isLight ? styles.labelLight : styles.label}>
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className={isLight ? styles.dividerLight : styles.divider}
          initial={{ width: 0, opacity: 0 }}
          whileInView={{ width: "100%", opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 1.2,
            ease: [0.16, 1, 0.3, 1],
          }}
        />
      </div>
    </section>
  );
}

export default StatComp;
