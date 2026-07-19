import { Collapse, Select, Typography } from "antd";
import { useTranslation } from "../../../../framework/i18n/useTranslation";
import { SliderNumberField } from "../fields/SliderNumberField";
import { ColorField } from "../fields/ColorField";
import type { BackgroundSettings } from "../types";
import styles from "./BackgroundFilters.module.css";

interface Props {
  bg: BackgroundSettings;
  onChange: (partial: Partial<BackgroundSettings>) => void;
}

export function BackgroundFilters({ bg, onChange }: Props) {
  const t = useTranslation();
  const isMedia = bg.mode === "image" || bg.mode === "video";

  const items = [
    {
      key: "filters",
      label: t("advanced"),
      children: (
        <div className={styles.grid}>
          {isMedia && (
            <div className={styles.row}>
              <Typography.Text className={styles.label}>{t("displayMode")}</Typography.Text>
              <Select
                size="small"
                value={bg.display}
                style={{ width: 120 }}
                onChange={(v) => onChange({ display: v })}
                options={[
                  { value: "cover", label: t("cover") },
                  { value: "contain", label: t("contain") },
                  { value: "fill", label: t("fill") },
                  { value: "center", label: t("center") },
                ]}
              />
            </div>
          )}
          {isMedia && (
            <SliderNumberField
              label={t("blur")}
              value={bg.blur}
              min={0} max={50} step={1} unit="px"
              onChange={(v) => onChange({ blur: v })}
            />
          )}
          {isMedia && (
            <SliderNumberField
              label={t("brightness")}
              value={bg.brightness}
              min={0} max={200} step={5} unit="%"
              onChange={(v) => onChange({ brightness: v })}
            />
          )}
          {isMedia && (
            <SliderNumberField
              label={t("saturation")}
              value={bg.saturation}
              min={0} max={200} step={5} unit="%"
              onChange={(v) => onChange({ saturation: v })}
            />
          )}
          <ColorField
            label={t("overlayColor")}
            value={bg.overlayColor}
            onChange={(v) => onChange({ overlayColor: v })}
          />
          <SliderNumberField
            label={t("overlayOpacity")}
            value={Math.round(bg.overlayOpacity * 100)}
            min={0} max={100} step={5} unit="%"
            onChange={(v) => onChange({ overlayOpacity: v / 100 })}
          />
        </div>
      ),
    },
  ];

  return <Collapse ghost size="small" items={items} />;
}
