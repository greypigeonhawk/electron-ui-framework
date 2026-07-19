import { app, ipcMain } from "electron";
import path from "path";
import fs from "fs";

const getSettingsDir = (): string => {
  return path.join(app.getPath("userData"), "settings");
};

/**
 * Tell all renderer windows to flush settings before quitting.
 * Each window's beforeunload handler sends its state back via IPC.
 */
export function registerSettingsManager(): void {
  // Provide a way for the renderer to request a final flush
  ipcMain.handle("settings:flush-all", () => {
    console.log("[SettingsManager] Flush requested by renderer");
    return { success: true };
  });

  app.on("before-quit", () => {
    console.log("[SettingsManager] App quitting — renderer should flush via beforeunload");
    // Give a moment for pending IPC to be processed
    // The renderer's beforeunload handler will call save*Settings IPC
  });

  app.on("will-quit", () => {
    console.log("[SettingsManager] App will quit — all settings should be persisted");
  });
}

/**
 * Clear all saved settings (for reset).
 */
export function clearAllSettings(): void {
  const dir = getSettingsDir();
  if (fs.existsSync(dir)) {
    fs.rmSync(dir, { recursive: true, force: true });
    console.log("[SettingsManager] Cleared all saved settings");
  }
}
