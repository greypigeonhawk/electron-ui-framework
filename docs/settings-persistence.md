# Settings Persistence System

The app auto-saves all user settings on change and auto-loads them on startup.

## Architecture

```
┌─────────────────────────────────────────────────────┐
│  Main Process (electron)                             │
│                                                      │
│  appearanceIpc.ts  ← reads/writes appearance.json    │
│  themesIpc.ts      ← reads/writes themes.json        │
│  generalIpc.ts     ← reads/writes general.json       │
│  settingsManager.ts ← registers before-quit handler   │
├─────────────────────────────────────────────────────┤
│  IPC Bridge (preload.ts)                              │
├─────────────────────────────────────────────────────┤
│  Renderer Process (React + Zustand)                   │
│                                                      │
│  useSettingsPersistence.ts  ← load/save orchestrator  │
│  appearanceStore.ts         ← auto-saves on Apply     │
│  useLocaleStore.ts          ← persists locale          │
│  useLayoutStore.ts          ← persists layout state    │
└─────────────────────────────────────────────────────┘
```

## File Storage

All settings are stored in `app.getPath("userData")/settings/`:

| File | Contents | IPC Channel |
|------|----------|-------------|
| `appearance.json` | Full `AppearanceSettings` object | `settings:appearance:*` |
| `themes.json` | User theme presets | `settings:themes:*` |
| `general.json` | Locale + layout state | `settings:general:*` |

For dev/test, the `userData` path is typically:
- **Linux:** `~/.config/ui-framework/settings/`
- **Windows:** `%APPDATA%/ui-framework/settings/`

## Auto-Save Triggers

| Event | What saves | How |
|-------|-----------|-----|
| Appearance "Apply" button | `appearance.json` + `themes.json` | `appearanceStore.applyDraft()` |
| Theme CRUD (save/copy/rename/delete) | `themes.json` | `persistThemeList()` in `appearanceStore` |
| Language change | `general.json` | `useLocaleStore.setLocale()` |
| Window close / reload | `general.json` (layout) | `beforeunload` handler in `useSettingsPersistence` |

## Adding a New Persisted Setting

1. Add the field to the appropriate settings type (`GeneralSettings` or `AppearanceSettings`)
2. Create or extend the IPC handler on the main process side
3. Add the IPC channel name to `preload.ts`
4. Add the type to `electron-api.d.ts`
5. Wire up save in the relevant Zustand action
6. Wire up load in the store's init or in `useSettingsPersistence`
