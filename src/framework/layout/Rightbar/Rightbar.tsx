import { Tabs, Typography } from "antd";
import { useLayoutStore } from "../../state/useLayoutStore";
import { useTranslation } from "../../i18n/useTranslation";
import styles from "./Rightbar.module.css";

export function Rightbar() {
  const t = useTranslation();
  const activeNavbarItem = useLayoutStore((s) => s.activeNavbarItem);
  const activeLeftbarItem = useLayoutStore((s) => s.activeLeftbarItem);

  const tabItems = [
    {
      key: "information",
      label: t("information"),
      children: (
        <div className={styles.infoContent}>
          <Typography.Text className={styles.infoLine}>
            {t("selectedModule")}: {t(activeNavbarItem)}
          </Typography.Text>
          <Typography.Text className={styles.infoLine}>
            {t("selectedPage")}: {t(activeLeftbarItem)}
          </Typography.Text>
        </div>
      ),
    },
    {
      key: "preview",
      label: t("preview"),
      children: (
        <div className={styles.previewContent}>
          <Typography.Text className={styles.previewTitle}>
            {t("previewArea")}
          </Typography.Text>
          <Typography.Text className={styles.previewText}>
            {t("previewPlaceholder")}
          </Typography.Text>
        </div>
      ),
    },
  ];

  return (
    <div className={styles.rightbar}>
      <Tabs
        className={styles.tabs}
        items={tabItems}
        size="small"
        tabBarStyle={{ margin: 0, paddingLeft: 12 }}
      />
    </div>
  );
}
