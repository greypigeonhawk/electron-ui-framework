import { useTranslation } from "../../i18n/useTranslation";
import styles from "./Footer.module.css";

export function Footer() {
  const t = useTranslation();

  return (
    <footer className={styles.footer}>
      <span className={styles.left}>{t("ready")}</span>
      <span className={styles.right}>{t("electronReact")}</span>
    </footer>
  );
}
