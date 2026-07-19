# Changelog

## 0.2.0

### Added
- Theme preset system with 5 built-in themes (Dark, Light, Midnight, High Contrast, Transparent)
- Theme selector dropdown at top of Appearance page
- User theme operations: Save As, Copy, Rename, Delete
- Theme list IPC (`settings:themes:get-list`, `settings:themes:save-list`)
- Theme persistence: `{userData}/appearance/themes.json`
- Light mode now has proper white/gray color scheme (Apple-style)

### Changed
- `global.css` now uses CSS variables for all colors (no hardcoded dark values)
- `applyCssVariables` covers all 10 layout CSS variables dynamically
- `buildAntdTheme` uses correct algorithm per mode (defaultAlgorithm for light, darkAlgorithm for dark)
- `EditArea` terminal now uses `var(--panel-bg)` / `var(--text-primary)` instead of hardcoded dark colors
- `appearanceStore` now manages theme preset list with CRUD actions
- `AppearanceProvider` loads both settings and theme list on mount
- `AppearancePanel` includes `ThemeManagerCard` at the top

## 0.1.0

### Added
- Language selector in General Settings (Chinese/English)
- Appearance settings module (Phase 1):
  - Theme mode: System / Light / Dark
  - Window settings: width, height, border radius, opacity
  - Global color pickers: 14 color tokens
  - AppearanceProvider (Ant Design ConfigProvider wrapper)
  - Background renderer (solid color, image, video)
  - Draft/preview/saved state model with undo/redo
  - Electron IPC: load, save, reset, apply window, file dialogs
  - i18n: all Phase 1 strings in English and Simplified Chinese
- Documentation: `docs/appearance.md`, `docs/changelog.md`

### Changed
- `src/app/App.tsx` now uses `AppearanceProvider` instead of hardcoded `ConfigProvider`
- Leftbar menu includes "Appearance" item (between General and Proxy)
- Shared types: `LeftbarItemId` now includes `"appearance"`
