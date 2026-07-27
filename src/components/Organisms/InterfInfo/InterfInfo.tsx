import React, { useState, useEffect, useRef } from "react";
import styles from "./InterfInfo.module.scss";

interface InterfInfoProps {
  title: string;
  description: string;
  theme?: "dark" | "light";
}

export function InterfInfo({
  title,
  description,
  theme = "dark",
}: InterfInfoProps) {
  const [isVisible, setIsVisible] = useState(false);

  const blockRef = useRef<HTMLDivElement>(null);

  const isLight = theme === "light";

  useEffect(() => {
    const node = blockRef.current;

    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);

          observer.disconnect();
        }
      },
      {
        threshold: 0.2,
      },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`${styles.container} ${isLight ? styles.light : styles.dark}`}
    >
      <div ref={blockRef} className={styles.interfBlock}>
        <div className={styles.contentBox}>
          <h2
            className={`${styles.title} ${
              isVisible ? styles.visibleTitle : ""
            }`}
          >
            {title}
          </h2>

          <p
            className={`${styles.description} ${
              isVisible ? styles.visibleDescription : ""
            }`}
          >
            {description}
          </p>

          <div
            className={`${styles.dividerline} ${
              isVisible ? styles.visibleDivider : ""
            }`}
          />
        </div>
      </div>
    </div>
  );
}

export default InterfInfo;
