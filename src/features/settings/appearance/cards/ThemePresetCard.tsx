import { Card, Segmented } from "antd";
import { useTranslation } from "../../../../framework/i18n/useTranslation";
import { useAppearanceStore } from "../store/appearanceStore";
import type { AppearanceMode } from "../types";

const modes: { value: AppearanceMode; labelKey: string }[] = [
  { value: "system", labelKey: "themeSystem" },
  { value: "light", labelKey: "themeLight" },
  { value: "dark", labelKey: "themeDark" },
];

export function ThemePresetCard() {
  const t = useTranslation();
  const active = useAppearanceStore((s) => s.active);
  const editing = useAppearanceStore((s) => s.editing);
  const updateDraft = useAppearanceStore((s) => s.updateDraft);
  const beginEditing = useAppearanceStore((s) => s.beginEditing);

  const handleModeChange = (mode: AppearanceMode) => {
    if (!editing) beginEditing();
    updateDraft({ mode });
  };

  return (
    <Card size="small" title={t("themeMode")} styles={{ body: { padding: 12 } }}>
      <Segmented
        value={active.mode}
        onChange={(v) => handleModeChange(v as AppearanceMode)}
        options={modes.map((m) => ({
          value: m.value,
          label: t(m.labelKey),
        }))}
        block
      />
    </Card>
  );
}
