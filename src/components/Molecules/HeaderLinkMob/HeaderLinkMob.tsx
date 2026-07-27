import React from "react";
import styles from "./HeaderLinkMob.module.scss";

interface HeaderLinkProps {
  text: string;
  href: string;
}

export const HeaderLinkMob: React.FC<HeaderLinkProps> = ({ text, href }) => {
  return (
    <a href={href} className={styles.headerLink}>
      {text}
    </a>
  );
};
