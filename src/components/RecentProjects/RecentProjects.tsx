import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import styles from "./RecentProjects.module.scss";

interface Project {
  image: string;
  title: string;
  description: string;
}

interface RecentProjectsProps {
  theme?: "dark" | "light";
}

const projects: Project[] = [
  {
    image:
      "https://images.unsplash.com/photo-1596827306685-84e9cabb5b69?q=80&w=776&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "École de Conduite Mike Pro",
    description:
      "A modern driving school platform designed to simplify booking and customer management.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1704544945298-826b7642a358?q=80&w=654&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "Custom Business Website",
    description:
      "A high-performance website built around branding, user experience, and conversions.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "E-commerce Experience",
    description:
      "A scalable online store focused on smooth interactions and customer growth.",
  },
];

export function RecentProjects({ theme = "dark" }: RecentProjectsProps) {
  const isLight = theme === "light";

  return (
    <section className={isLight ? styles.containerLight : styles.container}>
      <div className={styles.wrapper}>
        <motion.h2
          className={isLight ? styles.titleLight : styles.title}
          initial={{
            opacity: 0,
            y: 20,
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
          Recent Projects
        </motion.h2>

        <div className={styles.grid}>
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} light={isLight} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, light }: { project: Project; light: boolean }) {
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
      <div
        ref={imageRef}
        className={styles.imageBox}
        onMouseMove={handleMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <motion.img
          src={project.image}
          alt={project.title}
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
      </div>

      <div className={styles.info}>
        <h3 className={light ? styles.cardTitleLight : styles.cardTitle}>
          {project.title}
        </h3>

        <div className={styles.arrow}>→</div>
      </div>

      <p className={light ? styles.descLight : styles.desc}>
        {project.description}
      </p>
    </motion.article>
  );
}

export default RecentProjects;
