import { Card, Select, Typography } from "antd";
import { GlobalOutlined } from "@ant-design/icons";
import { useTranslation } from "../../../framework/i18n/useTranslation";
import { useLocaleStore } from "../../../framework/i18n/useLocaleStore";
import type { Locale } from "../../../framework/i18n/messages";
import styles from "./GeneralSettingsPage.module.css";

const localeOptions: { value: Locale; labelKey: string }[] = [
  { value: "en", labelKey: "languageEn" },
  { value: "zhCN", labelKey: "languageZhCN" },
];

export function GeneralSettingsPage() {
  const t = useTranslation();
  const locale = useLocaleStore((s) => s.locale);
  const setLocale = useLocaleStore((s) => s.setLocale);

  return (
    <div className={styles.page}>
      <Typography.Title level={4} className={styles.title}>
        {t("generalSettings")}
      </Typography.Title>
      <Typography.Text className={styles.description}>
        {t("generalDescription")}
      </Typography.Text>

      <Card
        size="small"
        title={
          <span>
            <GlobalOutlined style={{ marginRight: 6 }} />
            {t("language")}
          </span>
        }
        styles={{ body: { padding: 12 } }}
      >
        <div className={styles.row}>
          <Typography.Text className={styles.label}>
            {t("languageLabel")}
          </Typography.Text>
          <Select
            value={locale}
            onChange={(v: Locale) => setLocale(v)}
            style={{ width: 160 }}
            options={localeOptions.map((o) => ({
              value: o.value,
              label: t(o.labelKey),
            }))}
          />
        </div>
      </Card>
    </div>
  );
}
