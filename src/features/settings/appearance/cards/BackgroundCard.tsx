import { useState, useEffect } from "react";
import { Card, Segmented, Button, Alert, Switch, Typography, Collapse } from "antd";
import { FolderOpenOutlined, DeleteOutlined } from "@ant-design/icons";
import { useTranslation } from "../../../../framework/i18n/useTranslation";
import { useAppearanceStore } from "../store/appearanceStore";
import { SliderNumberField } from "../fields/SliderNumberField";
import { ColorField } from "../fields/ColorField";
import { BackgroundFilters } from "./BackgroundFilters";
import type { BackgroundMode, BackgroundSettings } from "../types";
import styles from "./BackgroundCard.module.css";

const modeOptions: { value: BackgroundMode; labelKey: string }[] = [
  { value: "none", labelKey: "bgNone" },
  { value: "solidColor", labelKey: "bgSolid" },
  { value: "gradient", labelKey: "bgGradient" },
  { value: "image", labelKey: "bgImage" },
  { value: "video", labelKey: "bgVideo" },
];

const IMAGE_EXTENSIONS = ["png", "jpg", "jpeg", "webp", "gif"];
const VIDEO_EXTENSIONS = ["mp4", "webm", "mov", "mkv"];

function getFileName(p: string): string {
  const parts = p.replace(/\\/g, "/").split("/");
  return parts[parts.length - 1] || p;
}

export function BackgroundCard() {
  const t = useTranslation();
  const bg = useAppearanceStore((s) => s.active.background);
  const editing = useAppearanceStore((s) => s.editing);
  const beginEditing = useAppearanceStore((s) => s.beginEditing);
  const updateDraft = useAppearanceStore((s) => s.updateDraft);

  const [fileExists, setFileExists] = useState<boolean | null>(null);

  const update = (partial: Partial<BackgroundSettings>) => {
    if (!editing) beginEditing();
    updateDraft({ background: { ...bg, ...partial } });
  };

  // check file existence
  useEffect(() => {
    if (!bg.mediaPath || bg.mode === "none" || bg.mode === "solidColor" || bg.mode === "gradient") {
      setFileExists(null);
      return;
    }
    setFileExists(null);
    window.electronAPI?.checkFileExists(bg.mediaPath).then((res) => {
      setFileExists(res.success && res.data ? true : false);
    });
  }, [bg.mediaPath, bg.mode]);

  const handleSelectFile = async () => {
    const exts = bg.mode === "video" ? VIDEO_EXTENSIONS : IMAGE_EXTENSIONS;
    const res = await window.electronAPI?.selectBackgroundFiles(exts, bg.mode);
    if (res?.success && res.data) {
      update({ mediaPath: res.data });
    }
  };

  const handleRemove = () => {
    update({ mediaPath: "" });
  };

  const videoItems = bg.mode === "video" ? [
    {
      key: "video",
      label: t("videoControls"),
      children: (
        <div className={styles.videoGrid}>
          <div className={styles.switchRow}>
            <Typography.Text className={styles.switchLabel}>{t("autoplay")}</Typography.Text>
            <Switch size="small" checked={bg.videoAutoplay} onChange={(v) => update({ videoAutoplay: v })} />
          </div>
          <div className={styles.switchRow}>
            <Typography.Text className={styles.switchLabel}>{t("loop")}</Typography.Text>
            <Switch size="small" checked={bg.videoLoop} onChange={(v) => update({ videoLoop: v })} />
          </div>
          <div className={styles.switchRow}>
            <Typography.Text className={styles.switchLabel}>{t("mute")}</Typography.Text>
            <Switch size="small" checked={bg.videoMute} onChange={(v) => update({ videoMute: v })} />
          </div>
          <div className={styles.switchRow}>
            <Typography.Text className={styles.switchLabel}>{t("pauseOnFocusLost")}</Typography.Text>
            <Switch size="small" checked={bg.videoPauseOnFocusLost} onChange={(v) => update({ videoPauseOnFocusLost: v })} />
          </div>
        </div>
      ),
    },
  ] : [];

  const gradientItems = bg.mode === "gradient" ? [
    {
      key: "gradient",
      label: t("gradientSettings"),
      children: (
        <div className={styles.gradientGrid}>
          <ColorField label={t("gradientStart")} value={bg.gradientStart} onChange={(v) => update({ gradientStart: v })} />
          <ColorField label={t("gradientEnd")} value={bg.gradientEnd} onChange={(v) => update({ gradientEnd: v })} />
          <SliderNumberField label={t("gradientAngle")} value={bg.gradientAngle} min={0} max={360} step={5} unit="°" onChange={(v) => update({ gradientAngle: v })} />
        </div>
      ),
    },
  ] : [];

  const showFilePicker = bg.mode === "image" || bg.mode === "video";

  return (
    <Card size="small" title={t("background")} styles={{ body: { padding: 12 } }}>
      <Segmented
        value={bg.mode}
        onChange={(v) => update({ mode: v as BackgroundMode })}
        options={modeOptions.map((m) => ({ value: m.value, label: t(m.labelKey) }))}
        block
        style={{ marginBottom: 12 }}
      />

      {bg.mode === "solidColor" && (
        <ColorField label={t("solidColor")} value={bg.solidColor} onChange={(v) => update({ solidColor: v })} />
      )}

      {showFilePicker && (
        <div className={styles.fileRow}>
          <Button size="small" icon={<FolderOpenOutlined />} onClick={handleSelectFile}>
            {t("selectFile")}
          </Button>
          {bg.mediaPath ? (
            <>
              <Typography.Text className={styles.fileName} ellipsis>
                {getFileName(bg.mediaPath)}
              </Typography.Text>
              <Button size="small" icon={<DeleteOutlined />} onClick={handleRemove} danger type="text" />
            </>
          ) : (
            <Typography.Text className={styles.noFile}>{t("noFileSelected")}</Typography.Text>
          )}
        </div>
      )}

      {fileExists === false && (
        <Alert type="warning" message={t("fileNotFound")} banner style={{ marginTop: 8 }} />
      )}

      <BackgroundFilters bg={bg} onChange={update} />

      {videoItems.length > 0 && (
        <Collapse ghost size="small" items={videoItems} />
      )}

      {gradientItems.length > 0 && (
        <Collapse ghost size="small" items={gradientItems} />
      )}
    </Card>
  );
}
