import { create } from "zustand";
import type { Locale } from "./messages";

export interface LocaleState {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  /** Load locale from persisted general settings */
  loadFromSettings: (locale: Locale) => void;
}

export const useLocaleStore = create<LocaleState>((set) => ({
  locale: "en",
  setLocale: (locale: Locale) => {
    set({ locale });
    // Persist to general settings
    window.electronAPI?.getGeneralSettings().then((res) => {
      if (res.success && res.data) {
        const gs = { ...res.data as any, locale };
        window.electronAPI?.saveGeneralSettings(gs);
      } else {
        // Create new general settings
        window.electronAPI?.saveGeneralSettings({
          schemaVersion: 1,
          locale,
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
        });
      }
    }).catch(() => {});
    console.log(`[Locale] Language set to ${locale}`);
  },
  loadFromSettings: (locale: Locale) => {
    set({ locale });
    console.log(`[Locale] Loaded language: ${locale}`);
  },
}));
