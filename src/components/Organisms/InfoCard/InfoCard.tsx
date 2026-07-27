import React from "react";
import { useTranslation } from "react-i18next";
import classNames from "classnames";
import { useThemeSettings } from "../../../utils/themeSettings";
import styles from "./InfoCard.module.scss";

interface InfoCardProps {
  titleKey: string;
  descriptionKey: string;
  color?: "red" | "blue" | "black";
}

export const InfoCard: React.FC<InfoCardProps> = ({
  titleKey,
  descriptionKey,
  color = "black",
}) => {
  const { t } = useTranslation();
  const { theme } = useThemeSettings();
  const isLight = theme === "light";

  return (
    <div
      className={classNames(
        isLight ? styles.containerLight : styles.container,
        styles[color],
      )}
    >
      <div className={styles.buttonBox}>
        <h2 className={styles.title}>{t(titleKey)}</h2>
        <div className={styles.boxDivider}>
          <a href="/projects" className={styles.seeButton}>
            {t("infoCard.seeMore", "See more")}
          </a>
          <a href="/contact" className={styles.contactButton}>
            {t("infoCard.contactUs", "Contact Us")}
          </a>
        </div>
      </div>
      <h3 className={styles.description}>{t(descriptionKey)}</h3>
    </div>
  );
};

export default InfoCard;
