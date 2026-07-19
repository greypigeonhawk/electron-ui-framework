import { Card, Collapse } from "antd";
import { useTranslation } from "../../../../framework/i18n/useTranslation";
import { useAppearanceStore } from "../store/appearanceStore";
import { ColorField } from "../fields/ColorField";
import type { GlobalColorSettings } from "../types";
import styles from "./GlobalColorsCard.module.css";

const colorKeys: { key: keyof GlobalColorSettings; labelKey: string }[] = [
  { key: "primary", labelKey: "colorPrimary" },
  { key: "secondary", labelKey: "colorSecondary" },
  { key: "success", labelKey: "colorSuccess" },
  { key: "warning", labelKey: "colorWarning" },
  { key: "error", labelKey: "colorError" },
  { key: "info", labelKey: "colorInfo" },
  { key: "mainText", labelKey: "colorMainText" },
  { key: "secondaryText", labelKey: "colorSecondaryText" },
  { key: "appBackground", labelKey: "colorAppBackground" },
  { key: "containerBackground", labelKey: "colorContainerBackground" },
  { key: "border", labelKey: "colorBorder" },
  { key: "selection", labelKey: "colorSelection" },
  { key: "focus", labelKey: "colorFocus" },
  { key: "shadow", labelKey: "colorShadow" },
];

export function GlobalColorsCard() {
  const t = useTranslation();
  const colors = useAppearanceStore((s) => s.active.globalColors);
  const editing = useAppearanceStore((s) => s.editing);
  const beginEditing = useAppearanceStore((s) => s.beginEditing);
  const updateDraft = useAppearanceStore((s) => s.updateDraft);

  const update = (key: keyof GlobalColorSettings, value: typeof colors.primary) => {
    if (!editing) beginEditing();
    updateDraft({ globalColors: { ...colors, [key]: value } });
  };

  const basic = colorKeys.slice(0, 6);
  const advanced = colorKeys.slice(6);

  const items = [
    {
      key: "advanced",
      label: t("advanced"),
      children: (
        <div className={styles.grid}>
          {advanced.map((c) => (
            <ColorField
              key={c.key}
              label={t(c.labelKey)}
              value={colors[c.key]}
              onChange={(v) => update(c.key, v)}
            />
          ))}
        </div>
      ),
    },
  ];

  return (
    <Card size="small" title={t("globalColors")} styles={{ body: { padding: 12 } }}>
      <div className={styles.grid}>
        {basic.map((c) => (
          <ColorField
            key={c.key}
            label={t(c.labelKey)}
            value={colors[c.key]}
            onChange={(v) => update(c.key, v)}
          />
        ))}
      </div>
      <Collapse ghost size="small" items={items} />
    </Card>
  );
}
