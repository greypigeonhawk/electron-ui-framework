import type { AppearanceSettings, ThemePreset, RegionId } from "../types";

function cv(hex: string, alpha = 1) {
  return { hex, alpha };
}

function defaultRegions(): Record<RegionId, any> {
  const ids: RegionId[] = ["window", "header", "navbar", "leftbar", "showArea", "editArea", "rightbar", "footer"];
  const r: any = {};
  for (const id of ids) {
    r[id] = {
      enabled: false,
      background: cv("#000000", 0),
      foreground: cv("#ffffff"),
      borderColor: cv("#343434"),
      accent: cv("#4c8dff"),
      hover: cv("#2a2d2e"),
      selected: cv("#37373d"),
      opacity: 1,
      blur: 0,
      borderWidth: 0,
      borderRadius: 0,
    };
  }
  return r;
}

const BASE_REGIONS = defaultRegions();

export const DARK_SETTINGS: AppearanceSettings = {
  schemaVersion: 1,
  mode: "dark",
  density: "default",
  window: {
    defaultWidth: 1200,
    defaultHeight: 800,
    minWidth: 800,
    minHeight: 600,
    borderRadius: 16,
    opacity: 1,
    rememberLastSize: true,
    centerOnStartup: true,
  },
  globalColors: {
    primary: cv("#4c8dff"),
    secondary: cv("#6c757d"),
    success: cv("#52c41a"),
    warning: cv("#faad14"),
    error: cv("#ff4d4f"),
    info: cv("#1677ff"),
    mainText: cv("#e8e8e8"),
    secondaryText: cv("#a0a0b0"),
    appBackground: cv("#121212"),
    containerBackground: cv("#1e1e1e"),
    border: cv("#2a2a3e"),
    selection: cv("#264f78"),
    focus: cv("#4c8dff"),
    shadow: cv("#000000", 0.3),
  },
  regions: BASE_REGIONS,
  components: {},
  background: {
    mode: "none",
    solidColor: cv("#ffffff"),
    gradientStart: cv("#ffffff"),
    gradientEnd: cv("#000000"),
    gradientAngle: 90,
    mediaPath: "",
    mediaPaths: [],
    display: "cover",
    position: "center",
    blur: 0,
    brightness: 100,
    saturation: 100,
    overlayColor: cv("#000000"),
    overlayOpacity: 0,
    playlistMode: "sequential",
    playlistInterval: 5000,
    videoAutoplay: true,
    videoLoop: true,
    videoMute: true,
    videoPauseOnFocusLost: true,
    videoPauseOnBattery: true,
  },
  accessibility: {
    contrastWarning: true,
    lowOpacityWarning: true,
    invisibleBorderWarning: true,
    invalidWindowSizeWarning: true,
    excessiveBlurWarning: true,
    missingFileWarning: true,
  },
  performance: {
    throttleColorPreview: true,
    debounceSlider: 80,
    applyWindowSizeOnDragEnd: true,
  },
};

export const LIGHT_SETTINGS: AppearanceSettings = {
  ...DARK_SETTINGS,
  schemaVersion: 1,
  mode: "light",
  window: {
    ...DARK_SETTINGS.window,
    borderRadius: 12,
  },
  globalColors: {
    primary: cv("#0071e3"),
    secondary: cv("#86868b"),
    success: cv("#34c759"),
    warning: cv("#ff9f0a"),
    error: cv("#ff453a"),
    info: cv("#007aff"),
    mainText: cv("#1d1d1f"),
    secondaryText: cv("#86868b"),
    appBackground: cv("#f5f5f7"),
    containerBackground: cv("#ffffff"),
    border: cv("#d2d2d7"),
    selection: cv("#b8d4fc"),
    focus: cv("#0071e3"),
    shadow: cv("#000000", 0.1),
  },
};

export const MIDNIGHT_SETTINGS: AppearanceSettings = {
  ...DARK_SETTINGS,
  schemaVersion: 1,
  mode: "dark",
  window: {
    ...DARK_SETTINGS.window,
    borderRadius: 18,
  },
  globalColors: {
    primary: cv("#7c5cbf"),
    secondary: cv("#9b8ec4"),
    success: cv("#5cb85c"),
    warning: cv("#f0ad4e"),
    error: cv("#d9534f"),
    info: cv("#5bc0de"),
    mainText: cv("#e8e0f0"),
    secondaryText: cv("#a898c0"),
    appBackground: cv("#0d0d1a"),
    containerBackground: cv("#1a1a30"),
    border: cv("#2a2a50"),
    selection: cv("#3a2a6a"),
    focus: cv("#7c5cbf"),
    shadow: cv("#000000", 0.4),
  },
};

export const HIGH_CONTRAST_SETTINGS: AppearanceSettings = {
  ...DARK_SETTINGS,
  schemaVersion: 1,
  mode: "dark",
  window: {
    ...DARK_SETTINGS.window,
    borderRadius: 4,
    opacity: 1,
  },
  globalColors: {
    primary: cv("#ffff00"),
    secondary: cv("#ffffff"),
    success: cv("#00ff00"),
    warning: cv("#ffaa00"),
    error: cv("#ff0000"),
    info: cv("#00ffff"),
    mainText: cv("#ffffff"),
    secondaryText: cv("#cccccc"),
    appBackground: cv("#000000"),
    containerBackground: cv("#111111"),
    border: cv("#ffffff"),
    selection: cv("#333333"),
    focus: cv("#ffff00"),
    shadow: cv("#000000", 0),
  },
};

export const TRANSPARENT_SETTINGS: AppearanceSettings = {
  ...DARK_SETTINGS,
  schemaVersion: 1,
  mode: "dark",
  window: {
    ...DARK_SETTINGS.window,
    borderRadius: 24,
    opacity: 0.85,
  },
  globalColors: {
    primary: cv("#4c8dff"),
    secondary: cv("#a0a0a0"),
    success: cv("#52c41a"),
    warning: cv("#faad14"),
    error: cv("#ff4d4f"),
    info: cv("#1677ff"),
    mainText: cv("#f0f0f0"),
    secondaryText: cv("#b0b0b0"),
    appBackground: cv("#1a1a2e", 0.4),
    containerBackground: cv("#1e1e3a", 0.3),
    border: cv("#3a3a5a", 0.3),
    selection: cv("#4c8dff", 0.3),
    focus: cv("#4c8dff"),
    shadow: cv("#000000", 0.5),
  },
  background: {
    ...DARK_SETTINGS.background,
    mode: "solidColor",
    solidColor: cv("#1a1a2e"),
  },
};

export const BUILT_IN_THEMES: ThemePreset[] = [
  {
    id: "builtin-dark",
    name: "Dark",
    isBuiltIn: true,
    createdAt: "2025-01-01T00:00:00.000Z",
    updatedAt: "2025-01-01T00:00:00.000Z",
    settings: DARK_SETTINGS,
  },
  {
    id: "builtin-light",
    name: "Light",
    isBuiltIn: true,
    createdAt: "2025-01-01T00:00:00.000Z",
    updatedAt: "2025-01-01T00:00:00.000Z",
    settings: LIGHT_SETTINGS,
  },
  {
    id: "builtin-midnight",
    name: "Midnight",
    isBuiltIn: true,
    createdAt: "2025-01-01T00:00:00.000Z",
    updatedAt: "2025-01-01T00:00:00.000Z",
    settings: MIDNIGHT_SETTINGS,
  },
  {
    id: "builtin-high-contrast",
    name: "High Contrast",
    isBuiltIn: true,
    createdAt: "2025-01-01T00:00:00.000Z",
    updatedAt: "2025-01-01T00:00:00.000Z",
    settings: HIGH_CONTRAST_SETTINGS,
  },
  {
    id: "builtin-transparent",
    name: "Transparent",
    isBuiltIn: true,
    createdAt: "2025-01-01T00:00:00.000Z",
    updatedAt: "2025-01-01T00:00:00.000Z",
    settings: TRANSPARENT_SETTINGS,
  },
];
