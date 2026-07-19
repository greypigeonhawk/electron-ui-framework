import { create } from "zustand";
import type { AppearanceSettings, ThemePreset } from "../types";
import { BUILT_IN_THEMES } from "../constants/builtInThemes";

function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

function persistThemeList(state: AppearanceState): void {
  const presets = state.themes.filter((t) => !t.isBuiltIn);
  window.electronAPI?.saveThemeList({ activeThemeId: state.activeThemeId, presets }).then((r) => {
    if (r.success) console.log("[Appearance] Theme list saved");
    else console.error("[Appearance] Theme list save failed", r.error);
  });
}

export interface AppearanceState {
  saved: AppearanceSettings;
  draft: AppearanceSettings | null;
  active: AppearanceSettings;
  editing: boolean;
  undoStack: AppearanceSettings[];
  redoStack: AppearanceSettings[];

  // Theme presets
  themes: ThemePreset[];
  activeThemeId: string;
}

export interface AppearanceActions {
  beginEditing: () => void;
  updateDraft: (partial: Partial<AppearanceSettings>) => void;
  applyDraft: () => void;
  cancelEditing: () => void;
  resetSection: (section: keyof AppearanceSettings) => void;
  resetAll: () => void;
  undo: () => void;
  redo: () => void;
  loadSaved: (settings: AppearanceSettings) => void;
  resolveMode: () => "light" | "dark";

  // Theme preset actions
  applyTheme: (themeId: string) => void;
  saveAsTheme: (name: string) => void;
  copyTheme: (themeId: string) => void;
  renameTheme: (themeId: string, name: string) => void;
  deleteTheme: (themeId: string) => void;
  loadThemeList: (themes: ThemePreset[], activeId: string) => void;
  getActivePreset: () => ThemePreset | undefined;
  getPresetsForExport: () => ThemePreset[];
}

const MAX_UNDO = 20;

export const useAppearanceStore = create<AppearanceState & AppearanceActions>((set, get) => ({
  saved: deepClone(BUILT_IN_THEMES[0].settings),
  draft: null,
  active: deepClone(BUILT_IN_THEMES[0].settings),
  editing: false,
  undoStack: [],
  redoStack: [],
  themes: BUILT_IN_THEMES,
  activeThemeId: BUILT_IN_THEMES[0].id,

  beginEditing: () => {
    set({
      draft: deepClone(get().saved),
      editing: true,
      undoStack: [],
      redoStack: [],
    });
  },

  updateDraft: (partial) => {
    const { draft, editing, undoStack } = get();
    if (!editing || !draft) return;
    const prev = deepClone(draft);
    const updated = { ...draft, ...partial } as AppearanceSettings;
    const newUndo = [...undoStack, prev].slice(-MAX_UNDO);
    set({
      draft: updated,
      active: updated,
      undoStack: newUndo,
      redoStack: [],
    });
  },

  applyDraft: () => {
    const { draft, activeThemeId, themes } = get();
    if (!draft) return;
    const updated = deepClone(draft);
    set({
      saved: updated,
      draft: null,
      editing: false,
      active: updated,
      undoStack: [],
      redoStack: [],
    });
    const idx = themes.findIndex((t) => t.id === activeThemeId);
    if (idx >= 0 && !themes[idx].isBuiltIn) {
      const newThemes = [...themes];
      newThemes[idx] = { ...newThemes[idx], settings: updated, updatedAt: new Date().toISOString() };
      set({ themes: newThemes });
    }
    // Persist to disk
    window.electronAPI?.saveAppearanceSettings(updated).then((r) => {
      if (r.success) console.log("[Appearance] Settings saved");
      else console.error("[Appearance] Save failed", r.error);
    });
  },

  cancelEditing: () => {
    const { saved } = get();
    set({
      draft: null,
      editing: false,
      active: deepClone(saved),
      undoStack: [],
      redoStack: [],
    });
  },

  resetSection: (section) => {
    const { draft, editing } = get();
    if (!editing || !draft) return;
    const defaultVal = BUILT_IN_THEMES[0].settings[section];
    const updated = { ...draft, [section]: deepClone(defaultVal) } as AppearanceSettings;
    get().updateDraft(updated);
  },

  resetAll: () => {
    get().updateDraft(deepClone(BUILT_IN_THEMES[0].settings));
  },

  undo: () => {
    const { undoStack, draft, editing } = get();
    if (!editing || !draft || undoStack.length === 0) return;
    const prev = undoStack[undoStack.length - 1];
    const newUndo = undoStack.slice(0, -1);
    const newRedo = [deepClone(draft), ...get().redoStack];
    set({
      draft: prev,
      active: prev,
      undoStack: newUndo,
      redoStack: newRedo,
    });
  },

  redo: () => {
    const { redoStack, draft, editing } = get();
    if (!editing || !draft || redoStack.length === 0) return;
    const next = redoStack[0];
    const newRedo = redoStack.slice(1);
    const newUndo = [...get().undoStack, deepClone(draft)];
    set({
      draft: next,
      active: next,
      undoStack: newUndo,
      redoStack: newRedo,
    });
  },

  loadSaved: (settings) => {
    if (!settings) return;
    const merged = { ...deepClone(BUILT_IN_THEMES[0].settings), ...settings };
    set({
      saved: deepClone(merged),
      active: deepClone(merged),
      draft: null,
      editing: false,
    });
  },

  resolveMode: () => {
    const { active } = get();
    if (active.mode === "system") {
      return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    return active.mode;
  },

  // Theme preset actions
  applyTheme: (themeId) => {
    const { themes, editing } = get();
    const preset = themes.find((t) => t.id === themeId);
    if (!preset) return;
    const settings = deepClone(preset.settings);
    if (!editing) {
      get().beginEditing();
    }
    const store = get();
    const updated = { ...store.draft, ...settings } as AppearanceSettings;
    set({
      activeThemeId: themeId,
      draft: updated,
      active: updated,
    });
  },

  saveAsTheme: (name) => {
    const { active, themes } = get();
    const newPreset: ThemePreset = {
      id: `user-${Date.now()}`,
      name,
      isBuiltIn: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      settings: deepClone(active),
    };
    set({
      themes: [...themes, newPreset],
      activeThemeId: newPreset.id,
    });
    persistThemeList(get());
  },

  copyTheme: (themeId) => {
    const { themes } = get();
    const preset = themes.find((t) => t.id === themeId);
    if (!preset) return;
    const copy: ThemePreset = {
      ...deepClone(preset),
      id: `user-${Date.now()}`,
      name: `${preset.name} (copy)`,
      isBuiltIn: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    set({
      themes: [...themes, copy],
      activeThemeId: copy.id,
    });
    persistThemeList(get());
  },

  renameTheme: (themeId, name) => {
    const { themes } = get();
    set({
      themes: themes.map((t) =>
        t.id === themeId ? { ...t, name, updatedAt: new Date().toISOString() } : t
      ),
    });
    persistThemeList(get());
  },

  deleteTheme: (themeId) => {
    const { themes, activeThemeId } = get();
    const preset = themes.find((t) => t.id === themeId);
    if (!preset || preset.isBuiltIn) return;
    const newThemes = themes.filter((t) => t.id !== themeId);
    let newActiveId = activeThemeId;
    if (activeThemeId === themeId) {
      newActiveId = BUILT_IN_THEMES[0].id;
      const firstBuiltIn = BUILT_IN_THEMES[0];
      set({
        active: deepClone(firstBuiltIn.settings),
        saved: deepClone(firstBuiltIn.settings),
        draft: null,
        editing: false,
      });
    }
    set({ themes: newThemes, activeThemeId: newActiveId });
    persistThemeList(get());
  },

  loadThemeList: (themes, activeId) => {
    if (!themes || themes.length === 0) return;
    const merged = [...BUILT_IN_THEMES, ...themes.filter((t) => !t.isBuiltIn)];
    set({ themes: merged, activeThemeId: activeId });
  },

  getActivePreset: () => {
    const { themes, activeThemeId } = get();
    return themes.find((t) => t.id === activeThemeId);
  },

  getPresetsForExport: () => {
    return get().themes.filter((t) => !t.isBuiltIn);
  },
}));
