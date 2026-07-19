import { Typography } from "antd";
import { useTranslation } from "../../../framework/i18n/useTranslation";
import { AppearancePanel } from "../appearance/components/AppearancePanel";
import styles from "./AppearanceSettingsPage.module.css";

export function AppearanceSettingsPage() {
  const t = useTranslation();

  return (
    <div className={styles.page}>
      <Typography.Title level={4} className={styles.title}>
        {t("appearance")}
      </Typography.Title>
      <Typography.Text className={styles.description}>
        {t("appearanceDescription")}
      </Typography.Text>
      <AppearancePanel />
    </div>
  );
}
