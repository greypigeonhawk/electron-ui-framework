import { useEffect, useState } from "react";
import { AppLayout } from "../framework/layout/AppLayout";
import { AppearanceProvider } from "../features/settings/appearance/runtime/AppearanceProvider";
import { useSettingsPersistence } from "../framework/state/useSettingsPersistence";

export function App() {
  const [maximized, setMaximized] = useState(false);

  // Load persisted settings on startup, save on beforeunload
  useSettingsPersistence();

  useEffect(() => {
    window.electronAPI?.isWindowMaximized().then(setMaximized);
    const cleanup = window.electronAPI?.onMaximizeChange(setMaximized);
    return cleanup;
  }, []);

  useEffect(() => {
    const root = document.getElementById("root");
    if (root) {
      root.style.borderRadius = maximized ? "0" : "";
    }
  }, [maximized]);

  return (
    <AppearanceProvider>
      <AppLayout />
    </AppearanceProvider>
  );
}
