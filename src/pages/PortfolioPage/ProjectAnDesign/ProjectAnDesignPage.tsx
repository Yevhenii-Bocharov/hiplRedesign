import React, { useEffect, useState, useCallback, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import { Header } from "../../../components/Organisms/Header/Header";
import { HeaderMob } from "../../../components/Organisms/HeaderMob/HeaderMob";
import { Footer } from "../../../components/Organisms/Footer/Footer";

import { portfolioItems } from "../portfolioData";

import styles from "./ProjectAnDesignPage.module.scss";

interface ProjectAnDesignPageProps {
  theme?: "dark" | "light";
}

const PLACEHOLDER_IMAGE =
  "https://images.unsplash.com/photo-1776715139597-35efd061cc00?q=80&w=1750&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

const EASE = [0.16, 1, 0.3, 1] as const;

function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView] as const;
}

function GlassCursorCard({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) {
  const glowRef = useRef<HTMLDivElement | null>(null);
  const target = useRef({ x: 50, y: 50 });
  const current = useRef({ x: 50, y: 50 });
  const frame = useRef<number>();

  useEffect(() => {
    const animate = () => {
      current.current.x += (target.current.x - current.current.x) * 0.08;
      current.current.y += (target.current.y - current.current.y) * 0.08;

      if (glowRef.current) {
        glowRef.current.style.left = `${current.current.x}%`;
        glowRef.current.style.top = `${current.current.y}%`;
      }

      frame.current = requestAnimationFrame(animate);
    };

    animate();
    return () => {
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, []);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    target.current = {
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    };
  }

  return (
    <div className={className} onMouseMove={handleMouseMove}>
      <div ref={glowRef} className={styles.cursorGlow} />
      <div className={styles.cardContent}>{children}</div>
    </div>
  );
}

export default function ProjectAnDesignPage({
  theme = "light",
}: ProjectAnDesignPageProps) {
  const navigate = useNavigate();
  const isLight = theme === "light";

  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [activeImage, setActiveImage] = useState<number | null>(null);
  const [direction, setDirection] = useState(0);

  // Cursor interaction state for the hero image
  const heroImageRef = useRef<HTMLDivElement>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isHoveringHero, setIsHoveringHero] = useState(false);

  const [heroRef, heroVisible] = useInView<HTMLDivElement>(0.1);
  const [snapshotRef, snapshotVisible] = useInView<HTMLDivElement>(0.2);
  const [challengeRef, challengeVisible] = useInView<HTMLDivElement>(0.2);
  const [approachRef, approachVisible] = useInView<HTMLDivElement>(0.2);
  const [outcomeRef, outcomeVisible] = useInView<HTMLDivElement>(0.2);
  const [galleryRef, galleryVisible] = useInView<HTMLDivElement>(0.1);
  const [ctaRef, ctaVisible] = useInView<HTMLDivElement>(0.3);

  useEffect(() => {
    const resize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  const currentIndex = portfolioItems.findIndex(
    (item) => item.slug === "project-andesign",
  );
  const project = portfolioItems[currentIndex];
  const nextProject =
    portfolioItems.length > 1
      ? portfolioItems[(currentIndex + 1) % portfolioItems.length]
      : undefined;

  const gallery = [PLACEHOLDER_IMAGE, PLACEHOLDER_IMAGE, PLACEHOLDER_IMAGE];

  const isLive = project?.status?.toLowerCase() === "live";

  const closeLightbox = useCallback(() => {
    setActiveImage(null);
  }, []);

  const nextImage = useCallback(() => {
    setDirection(1);
    setActiveImage((prev) =>
      prev === null ? null : (prev + 1) % gallery.length,
    );
  }, [gallery.length]);

  const previousImage = useCallback(() => {
    setDirection(-1);
    setActiveImage((prev) =>
      prev === null ? null : (prev - 1 + gallery.length) % gallery.length,
    );
  }, [gallery.length]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") previousImage();
    },
    [closeLightbox, nextImage, previousImage],
  );

  useEffect(() => {
    if (activeImage !== null) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handleKeyDown);
      };
    }
  }, [activeImage, handleKeyDown]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!heroImageRef.current) return;
    const rect = heroImageRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCursorPos({ x, y });
  };

  if (!project) return null;

  const handleBack = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate("/portfolio");
  };

  const openImage = (index: number) => {
    setDirection(0);
    setActiveImage(index);
  };

  const slideVariants = {
    enter: (dir: number) => ({
      opacity: 0,
      scale: 0.96,
      x: dir === 0 ? 0 : dir > 0 ? 60 : -60,
    }),
    center: {
      opacity: 1,
      scale: 1,
      x: 0,
    },
    exit: (dir: number) => ({
      opacity: 0,
      scale: 0.96,
      x: dir === 0 ? 0 : dir > 0 ? -60 : 60,
    }),
  };

  return (
    <div className={isLight ? styles.pageLight : styles.pageDark}>
      <div className={styles.ambientGlow} aria-hidden="true" />

      {windowWidth <= 1100 ? <HeaderMob /> : <Header />}

      <main className={styles.main}>
        <button className={styles.backButton} onClick={handleBack}>
          <span className={styles.backArrow}>←</span> Back to projects
        </button>

        {/* ============ HERO ============ */}
        <section
          ref={heroRef}
          className={`${styles.hero} ${heroVisible ? styles.reveal : ""}`}
        >
          <div className={styles.heroText}>
            <span
              className={`${styles.status} ${isLive ? styles.statusLive : ""}`}
            >
              {project.status}
            </span>

            <h1>{project.title}</h1>

            <p>{project.summary}</p>

            <div className={styles.actionRow}>
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className={styles.externalLink}
              >
                Visit live website →
              </a>

              <Link to="/contact" className={styles.ghostLink}>
                Start a similar project
              </Link>
            </div>
          </div>

          <div className={styles.heroImageFrame}>
            <div
              ref={heroImageRef}
              className={styles.heroImage}
              style={{
                backgroundImage: `url(${PLACEHOLDER_IMAGE})`,
              }}
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsHoveringHero(true)}
              onMouseLeave={() => setIsHoveringHero(false)}
            >
              <div
                className={styles.heroCursorGlow}
                style={{
                  transform: `translate(${cursorPos.x}px, ${cursorPos.y}px)`,
                  opacity: isHoveringHero ? 1 : 0,
                }}
              />
            </div>
          </div>
        </section>

        {/* ============ SNAPSHOT ============ */}
        <section
          ref={snapshotRef}
          className={`${styles.snapshotSection} ${snapshotVisible ? styles.reveal : ""}`}
        >
          <GlassCursorCard className={styles.snapshotCard}>
            <div className={styles.snapshotItem}>
              <span className={styles.snapshotLabel}>Role</span>
              <span className={styles.snapshotValue}>{project.role}</span>
            </div>

            <div className={styles.snapshotDivider} />

            <div className={styles.snapshotItem}>
              <span className={styles.snapshotLabel}>Timeline</span>
              <span className={styles.snapshotValue}>{project.timeline}</span>
            </div>

            <div className={styles.snapshotDivider} />

            {/* <div className={styles.snapshotItemWide}>
              <span className={styles.snapshotLabel}>Stack</span>
              <div className={styles.techList}>
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div> */}
          </GlassCursorCard>
        </section>

        {/* ============ THE CHALLENGE ============ */}
        <section
          ref={challengeRef}
          className={`${styles.narrative} ${challengeVisible ? styles.reveal : ""}`}
        >
          <span className={styles.narrativeEyebrow}>01 — The Challenge</span>
          <h2>What the client was up against</h2>
          <div className={styles.accentDivider} />
          <p>{project.challenge}</p>
        </section>

        {/* ============ THE APPROACH ============ */}
        <section
          ref={approachRef}
          className={`${styles.narrative} ${approachVisible ? styles.reveal : ""}`}
        >
          <span className={styles.narrativeEyebrow}>02 — The Approach</span>
          <h2>How we built the solution</h2>
          <div className={styles.accentDivider} />
          <p>{project.description}</p>
        </section>

        {/* ============ THE OUTCOME ============ */}
        <section
          ref={outcomeRef}
          className={`${styles.outcomeSection} ${outcomeVisible ? styles.reveal : ""}`}
        >
          <GlassCursorCard className={styles.outcomeCard}>
            <span className={styles.narrativeEyebrow}>03 — The Outcome</span>
            <p className={styles.outcomeText}>{project.outcome}</p>
          </GlassCursorCard>
        </section>

        {/* ============ GALLERY ============ */}
        <section
          ref={galleryRef}
          className={`${styles.gallery} ${galleryVisible ? styles.reveal : ""}`}
        >
          <div className={styles.sectionHeader}>
            <h2>See it in action</h2>
            <p>
              A closer look at the pages and screens we designed and built for
              this project.
            </p>
          </div>

          <div className={styles.accentDivider} />

          <div className={styles.galleryGrid}>
            {gallery.map((img, index) => (
              <button
                key={`${img}-${index}`}
                className={styles.galleryItem}
                style={{ backgroundImage: `url(${img})` }}
                onClick={() => openImage(index)}
                type="button"
              >
                <span className={styles.galleryItemOverlay}>
                  <span className={styles.galleryItemIcon}>⤢</span>
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* ============ CTA ============ */}
        <section
          ref={ctaRef}
          className={`${styles.cta} ${ctaVisible ? styles.reveal : ""}`}
        >
          <h2>Have a project like this in mind?</h2>
          <p>
            We take on a limited number of projects at a time so every client
            gets our full attention, from first draft to launch and beyond.
          </p>

          <div className={styles.ctaActions}>
            <Link to="/contact" className={styles.externalLink}>
              Start your project →
            </Link>

            <Link to="/portfolio" className={styles.ghostLink}>
              View more work
            </Link>
          </div>
        </section>

        {/* ============ NEXT PROJECT ============ */}
        {nextProject && (
          <Link
            to={`/portfolio/${nextProject.slug}`}
            className={styles.nextProject}
          >
            <div
              className={styles.nextProjectImage}
              style={{
                backgroundImage: `url(${nextProject.picLink || PLACEHOLDER_IMAGE})`,
              }}
            />

            <div className={styles.nextProjectText}>
              <span className={styles.snapshotLabel}>Next project</span>
              <h3>{nextProject.title}</h3>
            </div>

            <span className={styles.nextProjectArrow}>→</span>
          </Link>
        )}
      </main>

      <AnimatePresence>
        {activeImage !== null && (
          <motion.div
            className={styles.lightbox}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            onClick={closeLightbox}
          >
            <motion.button
              className={styles.lightboxClose}
              onClick={(e) => {
                e.stopPropagation();
                closeLightbox();
              }}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1, ease: EASE }}
              aria-label="Close"
            >
              ✕
            </motion.button>

            <motion.button
              className={styles.galleryPrev}
              onClick={(e) => {
                e.stopPropagation();
                previousImage();
              }}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.1, ease: EASE }}
              aria-label="Previous image"
            >
              ←
            </motion.button>

            <div className={styles.lightboxStage} onClick={closeLightbox}>
              <AnimatePresence mode="wait" custom={direction}>
                <motion.img
                  key={activeImage}
                  className={styles.lightboxImage}
                  src={gallery[activeImage]}
                  alt={`${project.title} screenshot ${activeImage + 1}`}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.5, ease: EASE }}
                  onClick={(e) => e.stopPropagation()}
                />
              </AnimatePresence>
            </div>

            <motion.button
              className={styles.galleryNext}
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.1, ease: EASE }}
              aria-label="Next image"
            >
              →
            </motion.button>

            <motion.div
              className={styles.lightboxCounter}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15, ease: EASE }}
            >
              {activeImage + 1} / {gallery.length}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
