import { Card, Collapse, Switch, Typography } from "antd";
import { useTranslation } from "../../../../framework/i18n/useTranslation";
import { useAppearanceStore } from "../store/appearanceStore";
import { SliderNumberField } from "../fields/SliderNumberField";
import type { RegionId, RegionAppearanceSettings } from "../types";
import styles from "./RegionStylesCard.module.css";

const regionList: { id: RegionId; labelKey: string }[] = [
  { id: "header", labelKey: "regionHeader" },
  { id: "footer", labelKey: "regionFooter" },
  { id: "navbar", labelKey: "regionNavbar" },
  { id: "leftbar", labelKey: "regionLeftbar" },
  { id: "rightbar", labelKey: "regionRightbar" },
  { id: "showArea", labelKey: "regionShowArea" },
  { id: "editArea", labelKey: "regionEditArea" },
];

export function RegionStylesCard() {
  const t = useTranslation();
  const regions = useAppearanceStore((s) => s.active.regions);
  const editing = useAppearanceStore((s) => s.editing);
  const beginEditing = useAppearanceStore((s) => s.beginEditing);
  const updateDraft = useAppearanceStore((s) => s.updateDraft);

  const update = (id: RegionId, partial: Partial<RegionAppearanceSettings>) => {
    if (!editing) beginEditing();
    updateDraft({ regions: { ...regions, [id]: { ...regions[id], ...partial } } } as any);
  };

  const items = regionList.map((r) => ({
    key: r.id,
    label: (
      <div className={styles.itemHeader}>
        <Typography.Text className={styles.itemLabel}>{t(r.labelKey)}</Typography.Text>
        <Switch
          size="small"
          checked={regions[r.id].enabled}
          onClick={(checked, e) => {
            e.stopPropagation();
            update(r.id, { enabled: checked });
          }}
        />
      </div>
    ),
    children: (
      <div className={styles.itemBody}>
        <SliderNumberField
          label={t("opacity")}
          value={Math.round(regions[r.id].opacity * 100)}
          min={0} max={100} step={5} unit="%"
          onChange={(v) => update(r.id, { opacity: v / 100 })}
        />
      </div>
    ),
  }));

  return (
    <Card size="small" title={t("layoutRegions")} styles={{ body: { padding: 12 } }}>
      <Collapse ghost size="small" items={items} />
    </Card>
  );
}
