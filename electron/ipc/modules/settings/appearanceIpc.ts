import { ipcMain, app, BrowserWindow, dialog, screen } from "electron";
import fs from "fs";
import path from "path";

const getUserDataPath = (): string => {
  return path.join(app.getPath("userData"), "appearance");
};

const getSettingsFilePath = (): string => {
  return path.join(getUserDataPath(), "appearance.json");
};

function ensureDir(p: string): void {
  if (!fs.existsSync(p)) {
    fs.mkdirSync(p, { recursive: true });
  }
}

function validateSettings(data: unknown): boolean {
  if (!data || typeof data !== "object") return false;
  const d = data as Record<string, unknown>;
  return typeof d.schemaVersion === "number" && typeof d.mode === "string";
}

export function registerAppearanceIpc(): void {
  ipcMain.handle("settings:appearance:get", () => {
    try {
      const filePath = getSettingsFilePath();
      if (!fs.existsSync(filePath)) {
        return { success: true, data: null };
      }
      const raw = fs.readFileSync(filePath, "utf-8");
      const parsed = JSON.parse(raw);
      if (!validateSettings(parsed)) {
        console.error("[Settings:Appearance] Invalid settings file, returning null");
        return { success: true, data: null };
      }
      return { success: true, data: parsed };
    } catch (err) {
      console.error("[Settings:Appearance] Failed to load settings", err);
      return { success: false, data: null };
    }
  });

  ipcMain.handle("settings:appearance:save", (_event, settings: unknown) => {
    try {
      if (!validateSettings(settings)) {
        return { success: false, error: { code: "INVALID_SETTINGS", message: "Invalid settings data" } };
      }
      const dir = getUserDataPath();
      ensureDir(dir);
      const filePath = getSettingsFilePath();
      const tmpPath = filePath + ".tmp";
      fs.writeFileSync(tmpPath, JSON.stringify(settings, null, 2), "utf-8");
      fs.renameSync(tmpPath, filePath);
      console.log("[Settings:Appearance] Saved appearance settings");
      return { success: true, data: null };
    } catch (err) {
      console.error("[Settings:Appearance] Failed to save settings", err);
      return { success: false, error: { code: "SAVE_FAILED", message: "Failed to save" } };
    }
  });

  ipcMain.handle("settings:appearance:reset", () => {
    try {
      const filePath = getSettingsFilePath();
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
      console.log("[Settings:Appearance] Reset appearance settings");
      return { success: true, data: null };
    } catch (err) {
      console.error("[Settings:Appearance] Failed to reset", err);
      return { success: false, error: { code: "RESET_FAILED", message: "Failed to reset" } };
    }
  });

  ipcMain.handle("settings:appearance:apply-window", (_event, opts: { width?: number; height?: number; borderRadius?: number }) => {
    try {
      const win = BrowserWindow.getFocusedWindow();
      if (!win) return { success: false, error: { code: "NO_WINDOW", message: "No window" } };
      if (opts.width && opts.height) {
        const display = screen.getDisplayMatching(win.getBounds());
        const { width: maxW, height: maxH } = display.workAreaSize;
        const w = Math.min(opts.width, maxW);
        const h = Math.min(opts.height, maxH);
        win.setSize(w, h);
        console.log(`[Settings:Appearance] Applied window size: ${w}x${h}`);
      }
      return { success: true, data: null };
    } catch (err) {
      console.error("[Settings:Appearance] Failed to apply window", err);
      return { success: false, error: { code: "APPLY_FAILED", message: "Failed to apply window" } };
    }
  });

  ipcMain.handle("settings:appearance:select-background-files", async (_event, fileTypes: string[], mode: string) => {
    try {
      const win = BrowserWindow.getFocusedWindow();
      if (!win) return { success: false, error: { code: "NO_WINDOW", message: "No window" } };
      const result = await dialog.showOpenDialog(win, {
        properties: ["openFile"],
        filters: [{ name: "Media", extensions: fileTypes }],
      });
      if (result.canceled || result.filePaths.length === 0) return { success: true, data: "" };

      const srcPath = result.filePaths[0];
      const isVideo = mode === "video";
      const subDir = isVideo ? "video" : "pic";
      const resourcesDir = path.join(app.getAppPath(), "resources", subDir);
      ensureDir(resourcesDir);

      const ext = path.extname(srcPath);
      const destName = `bg_${Date.now()}${ext}`;
      const destPath = path.join(resourcesDir, destName);

      fs.copyFileSync(srcPath, destPath);
      console.log(`[Settings:Appearance] Copied background file to ${destPath}`);

      return { success: true, data: destPath };
    } catch (err) {
      console.error("[Settings:Appearance] File dialog error", err);
      return { success: false, error: { code: "DIALOG_ERROR", message: "File dialog failed" } };
    }
  });

  ipcMain.handle("settings:appearance:file-exists", (_event, filePath: string) => {
    try {
      return { success: true, data: fs.existsSync(filePath) };
    } catch {
      return { success: true, data: false };
    }
  });
}
