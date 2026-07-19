export interface GeneralSettings {
  schemaVersion: number;
  locale: "en" | "zhCN";
  layout: {
    activeNavbarItem: string;
    activeLeftbarItem: string;
    leftbarWidth: number;
    rightbarWidth: number;
    showAreaRatio: number;
    leftbarCollapsed: boolean;
    rightbarCollapsed: boolean;
    editAreaCollapsed: boolean;
  };
}

export const GENERAL_SETTINGS_VERSION = 1;

export const DEFAULT_GENERAL_SETTINGS: GeneralSettings = {
  schemaVersion: GENERAL_SETTINGS_VERSION,
  locale: "en",
  layout: {
    activeNavbarItem: "settings",
    activeLeftbarItem: "general",
    leftbarWidth: 220,
    rightbarWidth: 260,
    showAreaRatio: 0.7,
    leftbarCollapsed: false,
    rightbarCollapsed: false,
    editAreaCollapsed: false,
  },
};
