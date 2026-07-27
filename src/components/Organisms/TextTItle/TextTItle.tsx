import React, { useEffect, useRef, useState } from "react";
import styles from "./TextTItle.module.scss";

interface TextTitleProps {
  text: string;
  noDivider?: boolean;
  theme?: "dark" | "light";
}

export const TextTitle: React.FC<TextTitleProps> = ({
  text,
  noDivider = false,
  theme = "dark",
}) => {
  const [isAnimated, setIsAnimated] = useState(false);

  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = titleRef.current;

    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsAnimated(true);

          observer.disconnect();
        }
      },
      {
        threshold: 0.3,
      },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  const isLight = theme === "light";

  return (
    <section
      ref={titleRef}
      className={isLight ? styles.containerLight : styles.container}
    >
      <div className={styles.wrapper}>
        <h1
          className={`
            ${isLight ? styles.titleLight : styles.title}
            ${isAnimated ? styles.animated : ""}
          `}
        >
          {text}
        </h1>

        {!noDivider && (
          <div
            className={`
              ${isLight ? styles.dividerLight : styles.divider}
              ${isAnimated ? styles.dividerAnimated : ""}
            `}
          />
        )}
      </div>
    </section>
  );
};

export default TextTitle;
