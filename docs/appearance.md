# Appearance Module

## Feature Overview

The Appearance module provides settings for theme mode, window configuration, global colors, layout region styles, component-specific overrides, background media, and accessibility validations.

Current implementation: **Phase 1 + Theme Presets** (Theme mode, Window settings, Global colors, AppearanceProvider, Persistence, i18n, Theme preset management with save/copy/rename/delete, 5 built-in themes).

## Module Structure

```
src/features/settings/appearance/
├── types/                    # TypeScript interfaces
├── constants/                # Default values + built-in themes
├── store/                    # Zustand store (draft/preview/saved model + theme presets)
├── runtime/                  # Provider, background renderer, theme builder
├── components/               # Shared UI components (panel, toolbar)
├── cards/                    # Card-level settings sections (ThemeManager, Window, Colors...)
├── fields/                   # Reusable field controls
├── registry/                 # Component/region registries (planned)
├── services/                 # Business logic (planned)
├── utils/                    # Utility functions (planned)
└── index.ts                  # Public exports
```

## State Model

Three states are maintained in the Zustand store:

- **saved** — Persisted settings (loaded from disk, written on Apply)
- **draft** — In-progress edits (created on Begin Editing, cleared on Apply/Cancel)
- **active** — Currently active settings (equals draft during editing, saved otherwise)

### Workflow

```
Open Appearance:
  → beginEditing() creates a draft from saved
  → updateDraft() updates both draft and active
  → Apply → applyDraft() writes draft to saved, persists to disk
  → Cancel → cancelEditing() restores active from saved
```

### Undo/Redo

- 20-entry undo stack
- updateDraft() pushes previous state to undo stack
- undo() / redo() navigate the history

## Theme Runtime Flow

1. `AppearanceProvider` loads saved settings from Electron IPC on mount
2. Builds Ant Design theme config via `buildAntdTheme()`
3. Wraps app content in `ConfigProvider` with the computed theme
4. Applies CSS variables to `:root` via `applyCssVariables()`
5. Listens for system theme changes (prefers-color-scheme)
6. Renders `BackgroundRenderer` behind all app content

## Theme Presets

5 built-in themes + user-created custom themes. Selected via dropdown at the top of the Appearance page.

### Built-in Themes

| Theme | Mode | Description |
|-------|------|-------------|
| Dark | dark | Deep navy/dark gray, blue accent (default) |
| Light | light | Apple-style white/gray, blue accent (#0071e3) |
| Midnight | dark | Deep purple/blue dark theme |
| High Contrast | dark | Black/white, high readability |
| Transparent | dark | Semi-transparent frosted glass style |

### User Theme Operations

- **Select** dropdown: switch between built-in + custom themes
- **Save As**: save current settings as a new named theme
- **Copy**: duplicate current theme
- **Rename**: rename user themes (built-in cannot be renamed)
- **Delete**: delete user themes (built-in cannot be deleted)

Selecting a theme loads its settings into the draft preview — Apply is required to persist.

### Theme Storage

- User themes: `{userData}/appearance/themes.json`
- Structure: `{ activeThemeId: string, presets: ThemePreset[] }`
- Built-in themes are compiled into the renderer code, not persisted

## IPC Channels

| Channel | Direction | Purpose |
|---------|-----------|---------|
| `settings:appearance:get` | Renderer → Main | Load saved settings |
| `settings:appearance:save` | Renderer → Main | Persist settings |
| `settings:appearance:reset` | Renderer → Main | Delete saved settings |
| `settings:appearance:apply-window` | Renderer → Main | Resize window |
| `settings:appearance:select-background-files` | Renderer → Main | Native file dialog |
| `settings:appearance:file-exists` | Renderer → Main | Check file existence |
| `settings:themes:get-list` | Renderer → Main | Load user theme list |
| `settings:themes:save-list` | Renderer → Main | Save user theme list |

All channels return `OperationResult<T>`.

## Persistence

- Location: `app.getPath("userData")/appearance/appearance.json`
- Schema version 1
- Atomic save via temp file + rename
- Validation on load
- Fallback to defaults on corruption
- Auto-saved when user clicks Apply (via `appearanceStore.applyDraft()`)
- Theme list auto-saved on preset CRUD operations (save/copy/rename/delete)
- Auto-loaded in `AppearanceProvider` on startup

See [settings-persistence.md](settings-persistence.md) for the full system overview.

## i18n Keys

All user-facing strings use the existing i18n system under the `settings.appearance.*` namespace pattern. Keys are prefixed directly (e.g., `themeMode`, `defaultWidth`, `colorPrimary`).

## Current Implementation Status (Phase 1 + Theme Presets)

### Implemented:
- Appearance module folder structure
- Full TypeScript types for all planned features including theme presets
- Appearance store with draft/preview/saved/undo/redo + theme preset CRUD
- 5 built-in theme presets (Dark, Light, Midnight, High Contrast, Transparent)
- Theme selector dropdown with built-in/custom grouping
- User theme save/copy/rename/delete
- Theme mode selector (System/Light/Dark)
- Window size, border radius, opacity settings
- Global color pickers (14 color tokens)
- Ant Design theme integration via AppearanceProvider
- CSS variable application (all layout surfaces now dynamic)
- Light mode now has proper white/gray colors instead of dark
- Background renderer (solid color, image, video support)
- Electron IPC: load/save/reset/apply window/select files + theme list CRUD
- Preload bridge with typed APIs
- i18n for all strings (EN/ZH-CN)
- Compact setting toolbar (edit/apply/cancel/undo/redo/reset)
- Terminal EditArea now uses CSS variables (adapts to theme)

### Not Yet Implemented (Planned for Later Phases):
- Region style overrides
- Component-level theme overrides and registry
- Background playlist
- Image/video background file selection UI
- Background filters (brightness, saturation, blur via UI)
- Accessibility warnings
- Theme import/export
- Command-line reset (`--reset-appearance`)
- Schema migration

## Windows/Linux Notes

- File dialogs use Electron's native `dialog.showOpenDialog`
- Window opacity works on both platforms (Electron supports it)
- Window border-radius via frameless transparent window
- Path handling uses `path.join()` throughout
- Platform-safe separation: Electron service layer handles OS differences
- Not tested on Windows specifically; Linux behavior verified

## Safe Reset

Two recovery methods:
1. **UI**: Open Appearance → click Reset All in the toolbar → Apply
2. **Manual**: Delete `{userData}/appearance/appearance.json` and restart

If settings fail to validate on load, defaults are used and the error is logged.

## Manual Test Steps

1. Open Settings → Appearance
2. Switch between light, dark, and system modes
3. Change default width/height
4. Change global border radius
5. Change primary color
6. Click Edit → modify settings → Apply
7. Click Edit → modify → Cancel (verify restoration)
8. Use Undo/Redo after multiple edits
9. Verify persisted after app restart
10. Verify Chinese/English translations switch correctly
