export interface ElectronAPI {
  minimizeWindow(): Promise<void>;
  maximizeWindow(): Promise<void>;
  closeWindow(): Promise<void>;
  isWindowMaximized(): Promise<boolean>;
  onMaximizeChange(callback: (maximized: boolean) => void): () => void;

  getAppearanceSettings(): Promise<{ success: boolean; data: unknown }>;
  saveAppearanceSettings(settings: unknown): Promise<{ success: boolean; error?: { code: string; message: string } }>;
  resetAppearanceSettings(): Promise<{ success: boolean; error?: { code: string; message: string } }>;
  applyWindowSettings(opts: { width?: number; height?: number; borderRadius?: number }): Promise<{ success: boolean; error?: { code: string; message: string } }>;
  selectBackgroundFiles(fileTypes: string[], mode: string): Promise<{ success: boolean; data?: string; error?: { code: string; message: string } }>;
  checkFileExists(filePath: string): Promise<{ success: boolean; data: boolean }>;
  getThemeList(): Promise<{ success: boolean; data: unknown }>;
  saveThemeList(data: unknown): Promise<{ success: boolean; error?: { code: string; message: string } }>;

  // General settings (layout + locale)
  getGeneralSettings(): Promise<{ success: boolean; data: unknown }>;
  saveGeneralSettings(settings: unknown): Promise<{ success: boolean; error?: { code: string; message: string } }>;
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}
