export interface ColorValue {
  hex: string;
  alpha: number;
}

export interface WindowAppearanceSettings {
  defaultWidth: number;
  defaultHeight: number;
  minWidth: number;
  minHeight: number;
  borderRadius: number;
  opacity: number;
  rememberLastSize: boolean;
  centerOnStartup: boolean;
}

export interface GlobalColorSettings {
  primary: ColorValue;
  secondary: ColorValue;
  success: ColorValue;
  warning: ColorValue;
  error: ColorValue;
  info: ColorValue;
  mainText: ColorValue;
  secondaryText: ColorValue;
  appBackground: ColorValue;
  containerBackground: ColorValue;
  border: ColorValue;
  selection: ColorValue;
  focus: ColorValue;
  shadow: ColorValue;
}

export type RegionId = "window" | "header" | "navbar" | "leftbar" | "showArea" | "editArea" | "rightbar" | "footer";

export interface RegionAppearanceSettings {
  enabled: boolean;
  background: ColorValue;
  foreground: ColorValue;
  borderColor: ColorValue;
  accent: ColorValue;
  hover: ColorValue;
  selected: ColorValue;
  opacity: number;
  blur: number;
  borderWidth: number;
  borderRadius: number;
}

export type ComponentId = "Button" | "Input" | "InputNumber" | "Select" | "Card" | "Collapse" | "Tabs" | "Menu" | "Table" | "Modal" | "Drawer" | "Tooltip" | "Notification" | "Slider" | "Switch" | "ColorPicker" | "Scrollbar";

export type ComponentThemeOverrides = Partial<Record<ComponentId, Record<string, string>>>;

export type AppearanceMode = "system" | "light" | "dark";
export type DensityMode = "default" | "compact";

export interface AppearanceSettings {
  schemaVersion: number;
  mode: AppearanceMode;
  density: DensityMode;
  window: WindowAppearanceSettings;
  globalColors: GlobalColorSettings;
  regions: Record<RegionId, RegionAppearanceSettings>;
  components: ComponentThemeOverrides;
  background: BackgroundSettings;
  accessibility: AccessibilitySettings;
  performance: AppearancePerformanceSettings;
}

export type BackgroundMode = "none" | "solidColor" | "gradient" | "image" | "video" | "playlist";

export interface BackgroundSettings {
  mode: BackgroundMode;
  solidColor: ColorValue;
  gradientStart: ColorValue;
  gradientEnd: ColorValue;
  gradientAngle: number;
  mediaPath: string;
  mediaPaths: string[];
  display: "cover" | "contain" | "fill" | "center";
  position: string;
  blur: number;
  brightness: number;
  saturation: number;
  overlayColor: ColorValue;
  overlayOpacity: number;
  playlistMode: "sequential" | "random" | "randomOnStartup";
  playlistInterval: number;
  videoAutoplay: boolean;
  videoLoop: boolean;
  videoMute: boolean;
  videoPauseOnFocusLost: boolean;
  videoPauseOnBattery: boolean;
}

export interface AccessibilitySettings {
  contrastWarning: boolean;
  lowOpacityWarning: boolean;
  invisibleBorderWarning: boolean;
  invalidWindowSizeWarning: boolean;
  excessiveBlurWarning: boolean;
  missingFileWarning: boolean;
}

export interface AppearancePerformanceSettings {
  throttleColorPreview: boolean;
  debounceSlider: number;
  applyWindowSizeOnDragEnd: boolean;
}

export type OperationResult<T> =
  | { success: true; data: T }
  | { success: false; error: { code: string; message: string } };

export interface ThemePreset {
  id: string;
  name: string;
  isBuiltIn: boolean;
  createdAt: string;
  updatedAt: string;
  settings: AppearanceSettings;
}

export interface ThemePresetList {
  activeThemeId: string;
  presets: ThemePreset[];
}
