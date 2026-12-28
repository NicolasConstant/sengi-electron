# AGENTS.md

## What this repo is

Electron wrapper only. The actual Sengi app lives in a separate repo (`NicolasConstant/sengi`) and is loaded at runtime from a remote URL (`https://sengi.nicolas-constant.com`, set in `main-electron.js`). There is no app source code here — only two files matter:

- `main-electron.js` — main process: window, menus, spellcheck, IPC handlers
- `preload.js` — contextBridge; IPC channels are whitelisted here

## Commands

- `npm start` — run the app (`electron .`). This is the only verification step; there are no tests, lint, or typecheck (`npm run build` and `npm run test` are empty scripts).
- `npm run dist` — package with electron-builder, publish on tag or draft.
- `npm run release` — package for mac/windows/linux, publish always.

Release flow is CI-driven (`.github/workflows/build.yml`): every push builds on macOS/Ubuntu/Windows (Node 16, `skip_build: true`), and publishing happens only when a tag starting with `v` is pushed. Bump `version` in `package.json` before tagging.

## Conventions and gotchas

- All electron-builder config lives in the `build` key of `package.json` (no separate config file). Output goes to `release/`.
- `dist/` is listed under builder `files`, but nothing in this repo generates it — the window loads the remote URL. Don't add a build step for it.
- Adding an IPC channel requires updating both `preload.js` (whitelist) and `main-electron.js` (handler/sender).
- Menus are defined twice: the general template and a separate macOS (`process.platform === "darwin"`) application menu. Changes usually need to go in both.
- `NODE_ENV=development` changes how `globalAny.__static` (icon path) is resolved; icon paths differ per platform (`.ico` on Windows).
- User settings are persisted via `electron-settings`: `spellcheckLanguage` and `menuAutohide`.
- `npmRebuild: false` is intentional in the builder config; the two runtime deps (`electron-settings`, `languagedetect`) need no native rebuild.
