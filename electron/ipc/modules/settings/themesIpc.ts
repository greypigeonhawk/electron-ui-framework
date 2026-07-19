import { ipcMain, app } from "electron";
import fs from "fs";
import path from "path";

const getThemesDir = (): string => {
  return path.join(app.getPath("userData"), "appearance");
};

const getThemesFilePath = (): string => {
  return path.join(getThemesDir(), "themes.json");
};

function ensureDir(p: string): void {
  if (!fs.existsSync(p)) {
    fs.mkdirSync(p, { recursive: true });
  }
}

function validateThemeList(data: unknown): boolean {
  if (!data || typeof data !== "object") return false;
  const d = data as Record<string, unknown>;
  return typeof d.activeThemeId === "string" && Array.isArray(d.presets);
}

export function registerThemesIpc(): void {
  ipcMain.handle("settings:themes:get-list", () => {
    try {
      const filePath = getThemesFilePath();
      if (!fs.existsSync(filePath)) {
        return { success: true, data: null };
      }
      const raw = fs.readFileSync(filePath, "utf-8");
      const parsed = JSON.parse(raw);
      if (!validateThemeList(parsed)) {
        console.warn("[Settings:Themes] Invalid themes file");
        return { success: true, data: null };
      }
      return { success: true, data: parsed };
    } catch (err) {
      console.error("[Settings:Themes] Failed to load theme list", err);
      return { success: true, data: null };
    }
  });

  ipcMain.handle("settings:themes:save-list", (_event, data: unknown) => {
    try {
      if (!validateThemeList(data)) {
        return { success: false, error: { code: "INVALID_DATA", message: "Invalid theme list" } };
      }
      const dir = getThemesDir();
      ensureDir(dir);
      const filePath = getThemesFilePath();
      const tmpPath = filePath + ".tmp";
      fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), "utf-8");
      fs.renameSync(tmpPath, filePath);
      console.log("[Settings:Themes] Saved theme list");
      return { success: true, data: null };
    } catch (err) {
      console.error("[Settings:Themes] Failed to save theme list", err);
      return { success: false, error: { code: "SAVE_FAILED", message: "Failed to save" } };
    }
  });
}
