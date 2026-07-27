import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import Hamburger from "hamburger-react";
import { useAudioSettings } from "../../../utils/audioSettings";
import { useThemeSettings } from "../../../utils/themeSettings";
import styles from "./HeaderMob.module.scss";

interface HeaderMobProps {
  collapsible?: boolean;
}

export const HeaderMob: React.FC<HeaderMobProps> = ({ collapsible = true }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [prevScrollY, setPrevScrollY] = useState(0);

  const { t, i18n } = useTranslation();
  const { isMuted, toggleSound } = useAudioSettings();
  const { theme, toggleTheme } = useThemeSettings();

  const isLight = theme === "light";
  const currentLang = (i18n.language || "en").toUpperCase().slice(0, 2);

  const toggleLanguage = () => {
    const nextLang = currentLang === "EN" ? "fr" : "en";
    i18n.changeLanguage(nextLang);
    document.documentElement.setAttribute("lang", nextLang);
  };

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  // Hide / show header on scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 20);

      if (collapsible && !isMenuOpen) {
        if (currentScrollY > prevScrollY && currentScrollY > 100) {
          setVisible(false);
        } else {
          setVisible(true);
        }
      } else {
        setVisible(true);
      }
      setPrevScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [prevScrollY, collapsible, isMenuOpen]);

  return (
    <>
      <AnimatePresence>
        {(visible || isMenuOpen) && (
          <motion.header
            className={`${isLight ? styles.headerLight : styles.header} ${
              scrolled ? styles.scrolled : ""
            } ${isMenuOpen ? styles.menuOpen : ""}`}
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className={styles.toolbar}>
              <div className={styles.container}>
                <a href="/" className={styles.logoLink} aria-label="Home">
                  <div className={`${styles.logo} ${styles.logoDefault}`} />
                </a>

                <div className={styles.hamburgerWrapper}>
                  <Hamburger
                    toggled={isMenuOpen}
                    toggle={setIsMenuOpen}
                    size={20}
                    color={isLight ? "#0b0d14" : "#ffffff"}
                  />
                </div>
              </div>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Fullscreen Glass Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className={`${styles.menuDrawer} ${
              isLight ? styles.menuDrawerLight : ""
            }`}
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className={styles.mobContainer}>
              <div className={styles.navList}>
                {/* Home Link */}
                <div className={styles.navItemWrapper}>
                  <motion.a
                    href="/"
                    className={styles.headerLink}
                    onClick={() => setIsMenuOpen(false)}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.06,
                      duration: 0.22,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <span>{t("nav.home")}</span>
                    <span className={styles.navArrow}>➔</span>
                  </motion.a>
                  <div className={styles.divider} />
                </div>

                {/* Portfolio Link */}
                <div className={styles.navItemWrapper}>
                  <motion.a
                    href="/portfolio"
                    className={styles.headerLink}
                    onClick={() => setIsMenuOpen(false)}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.11,
                      duration: 0.22,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <span>{t("nav.portfolio")}</span>
                    <span className={styles.navArrow}>➔</span>
                  </motion.a>
                  <div className={styles.divider} />
                </div>

                {/* Contact Link */}
                <div className={styles.navItemWrapper}>
                  <motion.a
                    href="/contact"
                    className={styles.headerLink}
                    onClick={() => setIsMenuOpen(false)}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.16,
                      duration: 0.22,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <span>{t("nav.contact")}</span>
                    <span className={styles.navArrow}>➔</span>
                  </motion.a>
                  <div className={styles.divider} />
                </div>
              </div>

              {/* Control Buttons Group */}
              <motion.div
                className={styles.controlsGroup}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.21, duration: 0.22 }}
              >
                {/* Language Button */}
                <button
                  className={`${styles.glassButton} ${styles.langButton}`}
                  onClick={toggleLanguage}
                  aria-label="Switch language"
                >
                  <span className={styles.langText}>{currentLang}</span>
                </button>

                {/* Theme Button */}
                <button
                  className={styles.glassButton}
                  onClick={toggleTheme}
                  aria-label="Switch theme"
                >
                  {isLight ? (
                    <svg
                      className={styles.controlIcon}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="5" />
                      <line x1="12" y1="1" x2="12" y2="3" />
                      <line x1="12" y1="21" x2="12" y2="23" />
                      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                      <line x1="1" y1="12" x2="3" y2="12" />
                      <line x1="21" y1="12" x2="23" y2="12" />
                      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                    </svg>
                  ) : (
                    <svg
                      className={styles.controlIcon}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                    </svg>
                  )}
                </button>

                {/* Sound Button */}
                <button
                  className={styles.glassButton}
                  onClick={toggleSound}
                  aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                >
                  {isMuted ? (
                    <svg
                      className={styles.controlIcon}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                      <line x1="23" y1="9" x2="17" y2="15" />
                      <line x1="17" y1="9" x2="23" y2="15" />
                    </svg>
                  ) : (
                    <svg
                      className={styles.controlIcon}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                      <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                    </svg>
                  )}
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default HeaderMob;
