import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useAudioSettings } from "../../../utils/audioSettings";
import { useThemeSettings } from "../../../utils/themeSettings";
import styles from "./Header.module.scss";

interface HeaderProps {
  collapsible?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ collapsible = true }) => {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [prevScrollY, setPrevScrollY] = useState(0);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setSettingsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 20);

      if (collapsible) {
        if (currentScrollY > prevScrollY && currentScrollY > 100) {
          setVisible(false);
          setSettingsOpen(false);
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
  }, [prevScrollY, collapsible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.header
          className={`${isLight ? styles.headerLight : styles.header} ${
            scrolled ? styles.scrolled : ""
          }`}
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className={styles.toolbar}>
            <div className={styles.container}>
              <a href="/" className={styles.logoLink} aria-label="Home">
                <div className={`${styles.logo} ${styles.logoDefault}`} />
              </a>

              <div className={styles.navContainer}>
                <nav className={styles.navLinks}>
                  <a href="/" className={styles.headerLink}>
                    {t("nav.home")}
                    <span className={styles.linkUnderline} />
                  </a>
                  <a href="/services" className={styles.headerLink}>
                    {t("nav.services")}
                    <span className={styles.linkUnderline} />
                  </a>
                  <a href="/portfolio" className={styles.headerLink}>
                    {t("nav.portfolio")}
                    <span className={styles.linkUnderline} />
                  </a>
                </nav>

                <div className={styles.controlsGroup}>
                  {/* Frosted Glass Contact Button */}
                  <a href="/contact" className={styles.glassContactBtn}>
                    {t("nav.contact")}
                  </a>

                  {/* Settings Gear Dropdown Wrapper */}
                  <div className={styles.settingsWrapper} ref={dropdownRef}>
                    <motion.button
                      className={styles.glassButton}
                      onClick={() => setSettingsOpen(!settingsOpen)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      aria-label="Settings"
                    >
                      <svg
                        className={styles.controlIcon}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
                        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06-.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1Z" />
                      </svg>
                    </motion.button>

                    {/* Horizontal Ultra-Glassy Dropdown Menu */}
                    <AnimatePresence>
                      {settingsOpen && (
                        <motion.div
                          className={`${styles.dropdownMenu} ${
                            isLight ? styles.dropdownMenuLight : ""
                          }`}
                          initial={{ opacity: 0, y: 10, scale: 0.94 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.96 }}
                          transition={{
                            duration: 0.25,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                        >
                          {/* Language Toggle Button */}
                          <motion.button
                            className={`${styles.glassButton} ${styles.langButton}`}
                            onClick={toggleLanguage}
                            whileHover={{ scale: 1.08 }}
                            whileTap={{ scale: 0.94 }}
                            aria-label="Switch language"
                          >
                            <AnimatePresence mode="wait" initial={false}>
                              <motion.span
                                key={currentLang}
                                className={styles.langText}
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 4 }}
                                transition={{ duration: 0.15 }}
                              >
                                {currentLang}
                              </motion.span>
                            </AnimatePresence>
                          </motion.button>

                          {/* Theme Toggle Button */}
                          <motion.button
                            className={styles.glassButton}
                            onClick={toggleTheme}
                            whileHover={{ scale: 1.08 }}
                            whileTap={{ scale: 0.94 }}
                            aria-label="Switch theme"
                          >
                            <AnimatePresence mode="wait" initial={false}>
                              {isLight ? (
                                <motion.svg
                                  key="sun"
                                  className={styles.controlIcon}
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="1.8"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  initial={{
                                    opacity: 0,
                                    rotate: -45,
                                    scale: 0.8,
                                  }}
                                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                                  exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                                  transition={{ duration: 0.15 }}
                                >
                                  <circle cx="12" cy="12" r="5" />
                                  <line x1="12" y1="1" x2="12" y2="3" />
                                  <line x1="12" y1="21" x2="12" y2="23" />
                                  <line
                                    x1="4.22"
                                    y1="4.22"
                                    x2="5.64"
                                    y2="5.64"
                                  />
                                  <line
                                    x1="18.36"
                                    y1="18.36"
                                    x2="19.78"
                                    y2="19.78"
                                  />
                                  <line x1="1" y1="12" x2="3" y2="12" />
                                  <line x1="21" y1="12" x2="23" y2="12" />
                                  <line
                                    x1="4.22"
                                    y1="19.78"
                                    x2="5.64"
                                    y2="18.36"
                                  />
                                  <line
                                    x1="18.36"
                                    y1="5.64"
                                    x2="19.78"
                                    y2="4.22"
                                  />
                                </motion.svg>
                              ) : (
                                <motion.svg
                                  key="moon"
                                  className={styles.controlIcon}
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="1.8"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  initial={{
                                    opacity: 0,
                                    rotate: 45,
                                    scale: 0.8,
                                  }}
                                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                                  exit={{ opacity: 0, rotate: -45, scale: 0.8 }}
                                  transition={{ duration: 0.15 }}
                                >
                                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                                </motion.svg>
                              )}
                            </AnimatePresence>
                          </motion.button>

                          {/* Sound Toggle Button */}
                          <motion.button
                            className={styles.glassButton}
                            onClick={toggleSound}
                            whileHover={{ scale: 1.08 }}
                            whileTap={{ scale: 0.94 }}
                            aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                          >
                            <AnimatePresence mode="wait" initial={false}>
                              {isMuted ? (
                                <motion.svg
                                  key="muted"
                                  className={styles.controlIcon}
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="1.8"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  initial={{ opacity: 0, scale: 0.8 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  exit={{ opacity: 0, scale: 0.8 }}
                                  transition={{ duration: 0.15 }}
                                >
                                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                                  <line x1="23" y1="9" x2="17" y2="15" />
                                  <line x1="17" y1="9" x2="23" y2="15" />
                                </motion.svg>
                              ) : (
                                <motion.svg
                                  key="unmuted"
                                  className={styles.controlIcon}
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="1.8"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  initial={{ opacity: 0, scale: 0.8 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  exit={{ opacity: 0, scale: 0.8 }}
                                  transition={{ duration: 0.15 }}
                                >
                                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                                </motion.svg>
                              )}
                            </AnimatePresence>
                          </motion.button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.header>
      )}
    </AnimatePresence>
  );
};

export default Header;
