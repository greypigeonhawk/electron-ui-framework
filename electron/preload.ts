import { contextBridge, ipcRenderer } from "electron";

const electronAPI = {
  minimizeWindow: (): Promise<void> => ipcRenderer.invoke("window:minimize"),
  maximizeWindow: (): Promise<void> => ipcRenderer.invoke("window:maximize"),
  closeWindow: (): Promise<void> => ipcRenderer.invoke("window:close"),
  isWindowMaximized: (): Promise<boolean> =>
    ipcRenderer.invoke("window:isMaximized"),
  onMaximizeChange: (callback: (maximized: boolean) => void): (() => void) => {
    const handler = (_event: Electron.IpcRendererEvent, maximized: boolean) => {
      callback(maximized);
    };
    ipcRenderer.on("window:maximizeChange", handler);
    return () => {
      ipcRenderer.removeListener("window:maximizeChange", handler);
    };
  },

  // Appearance APIs
  getAppearanceSettings: (): Promise<{ success: boolean; data: unknown }> =>
    ipcRenderer.invoke("settings:appearance:get"),
  saveAppearanceSettings: (settings: unknown): Promise<{ success: boolean; error?: { code: string; message: string } }> =>
    ipcRenderer.invoke("settings:appearance:save", settings),
  resetAppearanceSettings: (): Promise<{ success: boolean; error?: { code: string; message: string } }> =>
    ipcRenderer.invoke("settings:appearance:reset"),
  applyWindowSettings: (opts: { width?: number; height?: number; borderRadius?: number }): Promise<{ success: boolean; error?: { code: string; message: string } }> =>
    ipcRenderer.invoke("settings:appearance:apply-window", opts),
  selectBackgroundFiles: (fileTypes: string[], mode: string): Promise<{ success: boolean; data?: string; error?: { code: string; message: string } }> =>
    ipcRenderer.invoke("settings:appearance:select-background-files", fileTypes, mode),
  checkFileExists: (filePath: string): Promise<{ success: boolean; data: boolean }> =>
    ipcRenderer.invoke("settings:appearance:file-exists", filePath),

  // Theme presets APIs
  getThemeList: (): Promise<{ success: boolean; data: unknown }> =>
    ipcRenderer.invoke("settings:themes:get-list"),
  saveThemeList: (data: unknown): Promise<{ success: boolean; error?: { code: string; message: string } }> =>
    ipcRenderer.invoke("settings:themes:save-list", data),

  // General settings APIs
  getGeneralSettings: (): Promise<{ success: boolean; data: unknown }> =>
    ipcRenderer.invoke("settings:general:get"),
  saveGeneralSettings: (settings: unknown): Promise<{ success: boolean; error?: { code: string; message: string } }> =>
    ipcRenderer.invoke("settings:general:save", settings),
};

contextBridge.exposeInMainWorld("electronAPI", electronAPI);
