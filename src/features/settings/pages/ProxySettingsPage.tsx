import { Typography } from "antd";
import { useTranslation } from "../../../framework/i18n/useTranslation";
import styles from "./ProxySettingsPage.module.css";

export function ProxySettingsPage() {
  const t = useTranslation();

  return (
    <div className={styles.page}>
      <Typography.Title level={4} className={styles.title}>
        {t("proxySettings")}
      </Typography.Title>
      <Typography.Text className={styles.description}>
        {t("proxyDescription")}
      </Typography.Text>
    </div>
  );
}
