import type { AppearanceSettings, RegionId } from "../types";

function cv(c: { hex: string; alpha: number }): string {
  if (c.alpha >= 1) return c.hex;
  const r = parseInt(c.hex.slice(1, 3), 16);
  const g = parseInt(c.hex.slice(3, 5), 16);
  const b = parseInt(c.hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${c.alpha})`;
}

const regionVarMap: Record<RegionId, string> = {
  window: "app",
  header: "header",
  navbar: "navbar",
  leftbar: "sidebar",
  showArea: "center",
  editArea: "panel",
  rightbar: "sidebar",
  footer: "header",
};

export function applyCssVariables(settings: AppearanceSettings): void {
  const root = document.documentElement;
  const gc = settings.globalColors;

  // Component surface colors (opaque)
  root.style.setProperty("--app-bg", cv(gc.appBackground));
  root.style.setProperty("--center-bg", cv(gc.containerBackground));
  root.style.setProperty("--panel-bg", cv(gc.containerBackground));
  root.style.setProperty("--border-color", cv(gc.border));
  root.style.setProperty("--text-primary", cv(gc.mainText));
  root.style.setProperty("--text-secondary", cv(gc.secondaryText));
  root.style.setProperty("--accent-color", cv(gc.primary));
  root.style.setProperty("--active-bg", cv(gc.selection));
  root.style.setProperty("--hover-bg", cv({
    hex: gc.selection.hex,
    alpha: Math.min(gc.selection.alpha * 0.5, 0.15),
  }));
  root.style.setProperty("--header-bg", cv(gc.containerBackground));
  root.style.setProperty("--navbar-bg", cv(gc.appBackground));
  root.style.setProperty("--sidebar-bg", cv({
    hex: gc.appBackground.hex,
    alpha: Math.min(gc.appBackground.alpha + 0.05, 1),
  }));
  root.style.setProperty("--border-radius", `${settings.window.borderRadius}px`);

  // Region opacity — make background transparent so body image shows through
  for (const [regionId, cssSuffix] of Object.entries(regionVarMap)) {
    const rs = settings.regions[regionId as RegionId];
    const opacity = rs?.enabled ? rs.opacity : 1;
    root.style.setProperty(`--${cssSuffix}-opacity`, String(opacity));
  }
  if (!settings.regions.window?.enabled) {
    root.style.setProperty("--app-opacity", "1");
  }

  // Apply region background transparency based on opacity
  const allRegions: Record<string, string> = {
    "app": "--app-bg",
    "header": "--header-bg",
    "navbar": "--navbar-bg",
    "sidebar": "--sidebar-bg",
    "center": "--center-bg",
    "panel": "--panel-bg",
  };
  for (const [cssSuffix, bgVar] of Object.entries(allRegions)) {
    const opacity = parseFloat(root.style.getPropertyValue(`--${cssSuffix}-opacity`)) || 1;
    const bgColor = root.style.getPropertyValue(bgVar) || "#121212";
    const rgba = bgColor.startsWith("#") ? hexToRgba(bgColor, opacity) : bgColor;
    root.style.setProperty(`${bgVar}-transparent`, rgba);
  }
}

function hexToRgba(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}
