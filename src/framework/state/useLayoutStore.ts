import { create } from "zustand";
import type { LayoutState, NavbarItemId, LeftbarItemId } from "../../shared/types";
import {
  LEFTBAR_MIN,
  LEFTBAR_MAX,
  LEFTBAR_DEFAULT,
  RIGHTBAR_MIN,
  RIGHTBAR_MAX,
  RIGHTBAR_DEFAULT,
  SHOW_AREA_MIN_RATIO,
  SHOW_AREA_MAX_RATIO,
  SHOW_AREA_DEFAULT_RATIO,
} from "../../shared/types";

export const useLayoutStore = create<LayoutState>((set) => ({
  activeNavbarItem: "settings",
  activeLeftbarItem: "general",

  leftbarWidth: LEFTBAR_DEFAULT,
  rightbarWidth: RIGHTBAR_DEFAULT,
  showAreaRatio: SHOW_AREA_DEFAULT_RATIO,

  leftbarCollapsed: false,
  rightbarCollapsed: false,
  editAreaCollapsed: false,

  setActiveNavbarItem: (id: NavbarItemId) => set({ activeNavbarItem: id }),

  setActiveLeftbarItem: (id: LeftbarItemId) => set({ activeLeftbarItem: id }),

  setLeftbarWidth: (width: number) =>
    set({ leftbarWidth: Math.max(LEFTBAR_MIN, Math.min(LEFTBAR_MAX, width)) }),

  setRightbarWidth: (width: number) =>
    set({
      rightbarWidth: Math.max(RIGHTBAR_MIN, Math.min(RIGHTBAR_MAX, width)),
    }),

  setShowAreaRatio: (ratio: number) =>
    set({
      showAreaRatio: Math.max(
        SHOW_AREA_MIN_RATIO,
        Math.min(SHOW_AREA_MAX_RATIO, ratio)
      ),
    }),

  setLeftbarCollapsed: (collapsed: boolean) =>
    set({ leftbarCollapsed: collapsed }),

  setRightbarCollapsed: (collapsed: boolean) =>
    set({ rightbarCollapsed: collapsed }),

  setEditAreaCollapsed: (collapsed: boolean) =>
    set({ editAreaCollapsed: collapsed }),

  toggleLeftbar: () =>
    set((state) => ({ leftbarCollapsed: !state.leftbarCollapsed })),

  toggleRightbar: () =>
    set((state) => ({ rightbarCollapsed: !state.rightbarCollapsed })),

  toggleEditArea: () =>
    set((state) => ({ editAreaCollapsed: !state.editAreaCollapsed })),
}));
