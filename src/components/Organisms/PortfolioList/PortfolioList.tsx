import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring } from "framer-motion";
import styles from "./PortfolioList.module.scss";

interface PortfolioItem {
  id: number;
  slug: string;
  title: string;
  description: string;
  picLink: string;
  link: string;
  technologies?: string[];
  status?: string;
}

interface PortfolioListProps {
  items: PortfolioItem[];
  theme?: "dark" | "light";
}

const PortfolioList: React.FC<PortfolioListProps> = ({
  items,
  theme = "dark",
}) => {
  const isLight = theme === "light";

  return (
    <section className={isLight ? styles.containerLight : styles.container}>
      <div className={styles.wrapper}>
        <div className={styles.grid}>
          {items.map((item) => (
            <PortfolioCard key={item.id} item={item} light={isLight} />
          ))}
        </div>
      </div>
    </section>
  );
};

function PortfolioCard({
  item,
  light,
}: {
  item: PortfolioItem;
  light: boolean;
}) {
  const imageRef = useRef<HTMLDivElement>(null);

  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const cursorX = useSpring(mouseX, {
    stiffness: 500,
    damping: 35,
  });

  const cursorY = useSpring(mouseY, {
    stiffness: 500,
    damping: 35,
  });

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = imageRef.current?.getBoundingClientRect();

    if (!rect) return;

    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  const truncatedDescription =
    item.description.length > 250
      ? item.description.slice(0, 250) + "..."
      : item.description;

  return (
    <motion.article
      className={styles.card}
      initial={{
        opacity: 0,
        y: 30,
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
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <Link to={`/portfolio/${item.slug}`}>
        <div
          ref={imageRef}
          className={styles.imageBox}
          onMouseMove={handleMove}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <motion.img
            src={item.picLink}
            alt={item.title}
            className={styles.image}
            animate={{
              scale: hovered ? 1.06 : 1,
            }}
            transition={{
              duration: 0.8,
              ease: [0.16, 1, 0.3, 1],
            }}
          />

          <motion.div
            className={styles.cursor}
            style={{
              x: cursorX,
              y: cursorY,
            }}
            animate={{
              opacity: hovered ? 1 : 0,
              scale: hovered ? 1 : 0.5,
            }}
            transition={{
              duration: 0.35,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            View
          </motion.div>

          <div className={styles.glassOverlay} />
        </div>

        <div className={styles.info}>
          <h3 className={light ? styles.titleLight : styles.title}>
            {item.title}
          </h3>

          <span className={styles.arrow}>→</span>
        </div>

        <p className={light ? styles.descriptionLight : styles.description}>
          {truncatedDescription}
        </p>

        {/* <div className={styles.tags}>
          {item.technologies?.slice(0, 4).map((tech) => (
            <span key={tech} className={light ? styles.tagLight : styles.tag}>
              {tech}
            </span>
          ))}
        </div> */}
      </Link>
    </motion.article>
  );
}

export default PortfolioList;
