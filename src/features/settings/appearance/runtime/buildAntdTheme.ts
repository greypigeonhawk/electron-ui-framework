import { theme as antdTheme } from "antd";
import type { AppearanceSettings } from "../types";

function cv(c: { hex: string; alpha: number }): string {
  if (c.alpha >= 1) return c.hex;
  const r = parseInt(c.hex.slice(1, 3), 16);
  const g = parseInt(c.hex.slice(3, 5), 16);
  const b = parseInt(c.hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${c.alpha})`;
}

export function buildAntdTheme(settings: AppearanceSettings) {
  const gc = settings.globalColors;

  const baseTheme = settings.mode === "light"
    ? antdTheme.defaultAlgorithm
    : antdTheme.darkAlgorithm;

  const algorithm = settings.density === "compact"
    ? [baseTheme, antdTheme.compactAlgorithm]
    : [baseTheme];

  return {
    algorithm,
    token: {
      colorPrimary: cv(gc.primary),
      colorSuccess: cv(gc.success),
      colorWarning: cv(gc.warning),
      colorError: cv(gc.error),
      colorInfo: cv(gc.info),
      colorText: cv(gc.mainText),
      colorTextSecondary: cv(gc.secondaryText),
      colorBgContainer: cv(gc.containerBackground),
      colorBgElevated: cv({
        hex: gc.containerBackground.hex,
        alpha: Math.min(gc.containerBackground.alpha + 0.05, 1),
      }),
      colorBorder: cv(gc.border),
      borderRadius: settings.window.borderRadius,
      fontSize: 13,
    },
  };
}
