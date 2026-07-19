import { ipcMain, app } from "electron";
import fs from "fs";
import path from "path";

const getSettingsDir = (): string => {
  return path.join(app.getPath("userData"), "settings");
};

const getGeneralFilePath = (): string => {
  return path.join(getSettingsDir(), "general.json");
};

function ensureDir(p: string): void {
  if (!fs.existsSync(p)) {
    fs.mkdirSync(p, { recursive: true });
  }
}

export interface GeneralSettingsData {
  schemaVersion: number;
  locale: string;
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

function validateGeneralSettings(data: unknown): data is GeneralSettingsData {
  if (!data || typeof data !== "object") return false;
  const d = data as Record<string, unknown>;
  return typeof d.schemaVersion === "number" && typeof d.locale === "string" && d.layout !== undefined;
}

export function registerGeneralIpc(): void {
  ipcMain.handle("settings:general:get", () => {
    try {
      const filePath = getGeneralFilePath();
      if (!fs.existsSync(filePath)) {
        return { success: true, data: null };
      }
      const raw = fs.readFileSync(filePath, "utf-8");
      const parsed = JSON.parse(raw);
      if (!validateGeneralSettings(parsed)) {
        console.warn("[Settings:General] Invalid general settings file");
        return { success: true, data: null };
      }
      console.log("[Settings:General] Loaded general settings");
      return { success: true, data: parsed };
    } catch (err) {
      console.error("[Settings:General] Failed to load general settings", err);
      return { success: true, data: null };
    }
  });

  ipcMain.handle("settings:general:save", (_event, settings: unknown) => {
    try {
      if (!validateGeneralSettings(settings)) {
        return { success: false, error: { code: "INVALID_SETTINGS", message: "Invalid general settings data" } };
      }
      const dir = getSettingsDir();
      ensureDir(dir);
      const filePath = getGeneralFilePath();
      const tmpPath = filePath + ".tmp";
      fs.writeFileSync(tmpPath, JSON.stringify(settings, null, 2), "utf-8");
      fs.renameSync(tmpPath, filePath);
      console.log("[Settings:General] Saved general settings");
      return { success: true };
    } catch (err) {
      console.error("[Settings:General] Failed to save general settings", err);
      return { success: false, error: { code: "SAVE_FAILED", message: "Failed to save general settings" } };
    }
  });
}
