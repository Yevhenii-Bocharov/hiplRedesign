import React from "react";
import styles from "./Footer.module.scss";

interface FooterProps {
  theme?: "dark" | "light";
}

export const Footer: React.FC<FooterProps> = ({ theme = "dark" }) => {
  const currentYear = new Date().getFullYear();
  const isLight = theme === "light";

  return (
    <footer
      className={`${styles.footer} ${isLight ? styles.light : styles.dark}`}
    >
      {/* Subtle top border glow */}
      <div className={styles.topGlow} />

      <div className={styles.container}>
        {/* Top Header/Brand Row */}
        <div className={styles.brandRow}>
          <a href="/" className={styles.logoLink} aria-label="HIPL Home">
            <div className={styles.logoImgBox}>
              <div className={styles.logoImg} />
            </div>
          </a>
        </div>

        {/* Links Navigation Grid */}
        <div className={styles.linksGrid}>
          {/* Pages */}
          <div className={styles.column}>
            <p className={styles.subTitle}>Pages</p>
            <a className={styles.link} href="/">
              Home
              <span className={styles.linkUnderline} />
            </a>
            <a className={styles.link} href="/services">
              Services
              <span className={styles.linkUnderline} />
            </a>
            <a className={styles.link} href="/portfolio">
              Portfolio
              <span className={styles.linkUnderline} />
            </a>
            <a className={styles.link} href="/contact">
              Contact
              <span className={styles.linkUnderline} />
            </a>
          </div>

          {/* Social Media */}
          <div className={styles.column}>
            <p className={styles.subTitle}>Social Media</p>
            <a
              className={styles.link}
              href="#"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
              <span className={styles.linkUnderline} />
            </a>
            <a
              className={styles.link}
              href="#"
              target="_blank"
              rel="noreferrer"
            >
              Facebook
              <span className={styles.linkUnderline} />
            </a>
            <a
              className={styles.link}
              href="#"
              target="_blank"
              rel="noreferrer"
            >
              X
              <span className={styles.linkUnderline} />
            </a>
            <a
              className={styles.link}
              href="#"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
              <span className={styles.linkUnderline} />
            </a>
          </div>

          {/* Contact Details */}
          <div className={styles.column}>
            <p className={styles.subTitle}>Contact</p>
            <a className={styles.link} href="tel:+14383366420">
              +1 (438) 336 6420
              <span className={styles.linkUnderline} />
            </a>
            <a className={styles.link} href="mailto:hiplmontreal@gmail.com">
              hiplmontreal@gmail.com
              <span className={styles.linkUnderline} />
            </a>
            <a className={styles.link} href="/contact#form">
              Write us
              <span className={styles.linkUnderline} />
            </a>
          </div>
        </div>

        {/* Bottom Bar Divider */}
        <div className={styles.divider} />

        {/* Copyright */}
        <div className={styles.bottomBar}>
          <p className={styles.copyrightText}>
            Copyright © {currentYear} HIPL - All rights reserved | Founded by
            Yevhenii Bocharov
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
