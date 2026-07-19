import { useEffect, useRef } from "react";
import { useLayoutStore } from "./useLayoutStore";
import { useLocaleStore } from "../i18n/useLocaleStore";
import type { GeneralSettings } from "../../shared/types";
import { DEFAULT_GENERAL_SETTINGS } from "../../shared/types";

function loadGeneralSettings(): void {
  window.electronAPI?.getGeneralSettings().then((res) => {
    if (!res.success || !res.data) {
      console.log("[Settings] No saved general settings, using defaults");
      return;
    }
    const gs = res.data as GeneralSettings;

    // Apply locale
    if (gs.locale) {
      useLocaleStore.getState().loadFromSettings(gs.locale);
    }

    // Apply layout
    if (gs.layout) {
      const ls = useLayoutStore.getState();
      if (gs.layout.leftbarWidth) ls.setLeftbarWidth(gs.layout.leftbarWidth);
      if (gs.layout.rightbarWidth) ls.setRightbarWidth(gs.layout.rightbarWidth);
      if (gs.layout.showAreaRatio) ls.setShowAreaRatio(gs.layout.showAreaRatio);
      if (gs.layout.leftbarCollapsed !== undefined) ls.setLeftbarCollapsed(gs.layout.leftbarCollapsed);
      if (gs.layout.rightbarCollapsed !== undefined) ls.setRightbarCollapsed(gs.layout.rightbarCollapsed);
      if (gs.layout.editAreaCollapsed !== undefined) ls.setEditAreaCollapsed(gs.layout.editAreaCollapsed);
      if (gs.layout.activeNavbarItem) ls.setActiveNavbarItem(gs.layout.activeNavbarItem as any);
      if (gs.layout.activeLeftbarItem) ls.setActiveLeftbarItem(gs.layout.activeLeftbarItem as any);
    }

    console.log("[Settings] Loaded general settings");
  }).catch(() => {});
}

function collectGeneralSettings(): GeneralSettings {
  const ls = useLayoutStore.getState();
  const lc = useLocaleStore.getState();
  return {
    schemaVersion: 1,
    locale: lc.locale,
    layout: {
      activeNavbarItem: ls.activeNavbarItem,
      activeLeftbarItem: ls.activeLeftbarItem,
      leftbarWidth: ls.leftbarWidth,
      rightbarWidth: ls.rightbarWidth,
      showAreaRatio: ls.showAreaRatio,
      leftbarCollapsed: ls.leftbarCollapsed,
      rightbarCollapsed: ls.rightbarCollapsed,
      editAreaCollapsed: ls.editAreaCollapsed,
    },
  };
}

export function saveGeneralSettings(): void {
  const settings = collectGeneralSettings();
  window.electronAPI?.saveGeneralSettings(settings).then((r) => {
    if (r.success) console.log("[Settings] General settings saved");
    else console.error("[Settings] Save failed", r.error);
  }).catch(() => {});
}

export function resetGeneralSettings(): void {
  const lc = useLocaleStore.getState();
  lc.setLocale(DEFAULT_GENERAL_SETTINGS.locale);
  // Reset locale store directly
  useLocaleStore.setState({ locale: DEFAULT_GENERAL_SETTINGS.locale });
  // Reload page to reset layout
  window.location.reload();
}

/**
 * Hook: loads settings on mount, saves on beforeunload.
 * Place once in App.tsx.
 */
export function useSettingsPersistence(): void {
  const loadedRef = useRef(false);

  useEffect(() => {
    if (loadedRef.current) return;
    loadedRef.current = true;
    loadGeneralSettings();
  }, []);

  useEffect(() => {
    const handleBeforeUnload = () => {
      saveGeneralSettings();
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, []);
}

export { loadGeneralSettings, collectGeneralSettings };
