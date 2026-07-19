import { Card, Collapse, Switch, Typography } from "antd";
import { useTranslation } from "../../../../framework/i18n/useTranslation";
import { useAppearanceStore } from "../store/appearanceStore";
import { SliderNumberField } from "../fields/SliderNumberField";
import styles from "./WindowCard.module.css";

export function WindowCard() {
  const t = useTranslation();
  const win = useAppearanceStore((s) => s.active.window);
  const editing = useAppearanceStore((s) => s.editing);
  const beginEditing = useAppearanceStore((s) => s.beginEditing);
  const updateDraft = useAppearanceStore((s) => s.updateDraft);

  const update = (partial: Partial<typeof win>) => {
    if (!editing) beginEditing();
    updateDraft({ window: { ...win, ...partial } });
  };

  const items = [
    {
      key: "advanced",
      label: t("advanced"),
      children: (
        <div className={styles.advanced}>
          <SliderNumberField
            label={t("minWidth")}
            value={win.minWidth}
            min={400}
            max={2000}
            step={50}
            unit="px"
            onChange={(v) => update({ minWidth: v })}
          />
          <SliderNumberField
            label={t("minHeight")}
            value={win.minHeight}
            min={300}
            max={1500}
            step={50}
            unit="px"
            onChange={(v) => update({ minHeight: v })}
          />
          <div className={styles.switchRow}>
            <Typography.Text className={styles.switchLabel}>{t("rememberSize")}</Typography.Text>
            <Switch
              size="small"
              checked={win.rememberLastSize}
              onChange={(v) => update({ rememberLastSize: v })}
            />
          </div>
          <div className={styles.switchRow}>
            <Typography.Text className={styles.switchLabel}>{t("centerOnStartup")}</Typography.Text>
            <Switch
              size="small"
              checked={win.centerOnStartup}
              onChange={(v) => update({ centerOnStartup: v })}
            />
          </div>
        </div>
      ),
    },
  ];

  return (
    <Card size="small" title={t("window")} styles={{ body: { padding: 12 } }}>
      <div className={styles.grid}>
        <SliderNumberField
          label={t("defaultWidth")}
          value={win.defaultWidth}
          min={400}
          max={4000}
          step={50}
          unit="px"
          onChange={(v) => update({ defaultWidth: v })}
        />
        <SliderNumberField
          label={t("defaultHeight")}
          value={win.defaultHeight}
          min={300}
          max={3000}
          step={50}
          unit="px"
          onChange={(v) => update({ defaultHeight: v })}
        />
        <SliderNumberField
          label={t("borderRadius")}
          value={win.borderRadius}
          min={0}
          max={40}
          step={1}
          unit="px"
          onChange={(v) => update({ borderRadius: v })}
        />
        <SliderNumberField
          label={t("windowOpacity")}
          value={Math.round(win.opacity * 100)}
          min={10}
          max={100}
          step={5}
          unit="%"
          onChange={(v) => update({ opacity: v / 100 })}
        />
      </div>
      <Collapse ghost size="small" items={items} />
    </Card>
  );
}
