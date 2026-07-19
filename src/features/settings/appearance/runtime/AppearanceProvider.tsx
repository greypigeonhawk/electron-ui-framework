import { useEffect, useMemo, useRef, type ReactNode } from "react";
import { ConfigProvider } from "antd";
import { useAppearanceStore } from "../store/appearanceStore";
import { buildAntdTheme } from "./buildAntdTheme";
import { applyCssVariables } from "./applyCssVariables";
import { BackgroundRenderer } from "./BackgroundRenderer";

interface Props {
  children: ReactNode;
}

export function AppearanceProvider({ children }: Props) {
  const active = useAppearanceStore((s) => s.active);
  const loadSaved = useAppearanceStore((s) => s.loadSaved);
  const loadThemeList = useAppearanceStore((s) => s.loadThemeList);
  const loadedRef = useRef(false);

  useEffect(() => {
    if (loadedRef.current) return;
    loadedRef.current = true;

    console.log("[Settings:Appearance] Loading appearance settings");
    window.electronAPI?.getAppearanceSettings().then((res) => {
      if (res.success && res.data) {
        loadSaved(res.data as any);
      }
    });

    window.electronAPI?.getThemeList().then((res) => {
      if (res.success && res.data) {
        const data = res.data as { activeThemeId: string; presets: any[] };
        loadThemeList(data.presets, data.activeThemeId);
      }
    });
  }, [loadSaved, loadThemeList]);

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (!mq) return;
    const handler = () => {
      const store = useAppearanceStore.getState();
      if (store.active.mode === "system") {
        store.updateDraft({ mode: "system" });
      }
    };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const themeConfig = useMemo(() => buildAntdTheme(active), [active]);
  useEffect(() => { applyCssVariables(active); }, [active]);

  return (
    <ConfigProvider theme={themeConfig}>
      <BackgroundRenderer />
      {children}
    </ConfigProvider>
  );
}
