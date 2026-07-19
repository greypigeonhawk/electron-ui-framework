export type NavbarItemId = "settings";
export type LeftbarItemId = "general" | "proxy" | "appearance";

export interface LayoutState {
  activeNavbarItem: NavbarItemId;
  activeLeftbarItem: LeftbarItemId;

  leftbarWidth: number;
  rightbarWidth: number;
  showAreaRatio: number;

  leftbarCollapsed: boolean;
  rightbarCollapsed: boolean;
  editAreaCollapsed: boolean;

  setActiveNavbarItem(id: NavbarItemId): void;
  setActiveLeftbarItem(id: LeftbarItemId): void;

  setLeftbarWidth(width: number): void;
  setRightbarWidth(width: number): void;
  setShowAreaRatio(ratio: number): void;

  setLeftbarCollapsed(collapsed: boolean): void;
  setRightbarCollapsed(collapsed: boolean): void;
  setEditAreaCollapsed(collapsed: boolean): void;

  toggleLeftbar(): void;
  toggleRightbar(): void;
  toggleEditArea(): void;
}

export const LEFTBAR_MIN = 160;
export const LEFTBAR_MAX = 420;
export const LEFTBAR_DEFAULT = 220;

export const RIGHTBAR_MIN = 180;
export const RIGHTBAR_MAX = 480;
export const RIGHTBAR_DEFAULT = 260;

export const SHOW_AREA_MIN_RATIO = 0.2;
export const SHOW_AREA_MAX_RATIO = 0.8;
export const SHOW_AREA_DEFAULT_RATIO = 0.7;

export type { GeneralSettings } from "./settings";
export { DEFAULT_GENERAL_SETTINGS, GENERAL_SETTINGS_VERSION } from "./settings";
