import React from "react";
import styles from "./HeaderLink.module.scss";

interface HeaderLinkProps {
  text: string;
  href: string;
}

export const HeaderLink: React.FC<HeaderLinkProps> = ({ text, href }) => {
  return (
    <a href={href} className={styles.headerLink}>
      {text}
    </a>
  );
};
