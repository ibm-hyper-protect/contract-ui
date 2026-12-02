# AGENTS.md

This file provides guidance to agents when working with code in this repository.

Electron + React 19 + Vite app (Carbon Design System, Zustand). Plain JS/JSX (no TypeScript). No linter or formatter is configured.

## Commands
- `npm run dev` runs Vite (port 5173, `strictPort`) and Electron together. `npm start` runs Vite only, so there is no `window.electron`.
- `npm test` runs only `test/*.test.mjs`. Tests in `tests/` (including `.cjs`) are NOT picked up by it.
- Single test (verified, works for `test/` and `tests/`, `.mjs` and `.cjs`): `node --import ./test/register.mjs --test tests/contractInput.test.mjs`
- `npm run build` runs `clean` first (`prebuild`), which deletes `dist/`. The packaged app only loads `dist/index.html`.

## Architecture / gotchas
- `main/` is CommonJS (`require`) and `src/` is ESM. Don't mix module styles.
- All crypto, key storage, file dialogs and `contract-cli` calls live in `main/`. They reach the renderer only through `window.electron.*`, exposed in `main/preload.js`. Adding an IPC feature takes three edits:
  1. `registerIpcHandler('ns:name', ...)` in `main/index.js`. Don't use raw `ipcMain.handle`, because the wrapper enforces the trusted-sender check.
  2. A matching `ipcRenderer.invoke` in `main/preload.js`.
  3. A renderer wrapper in `src/services/`, for example `cryptoService.js`.
- The renderer runs with `sandbox: true`, `contextIsolation: true` and `nodeIntegration: false`. Private keys must never reach the renderer. Store them via `main/crypto/keyStorage.js` (Electron `safeStorage`).
- Guard every `window.electron` use with optional chaining (see `src/store/configStore.js`), because the UI can run under plain Vite.
- All HTTP goes through the axios singleton in `src/services/apiClient.js`. Its interceptor adds the Bearer token and RSA-PSS signature headers (`src/services/signatureMiddleware.js`) on POST/PUT/PATCH/DELETE. Endpoints that the backend exempts from signing must also be added to `isSignatureExempt`.
- The backend URL defaults to `http://localhost:8080`. The main process persists it to `~/.config/ibm-cc-contract-builder/config.json` (platform-specific path), not to localStorage.
- Cross-module UI signalling uses `window` CustomEvents (`auth:forced-logout`, `server-config:changed`, `server-connection:changed`), not store subscriptions.
- `src/store/mockData.js` is mock data only. Don't treat it as the real API shape.

## Code style
- Match the existing style: 2-space indent, single quotes, semicolons. Use functional components and hooks only, Carbon (`@carbon/react`) for UI, Zustand for global state, and SCSS in `src/styles/`.
- Keep pure logic in `src/utils/*.js` with no React or DOM imports, so `node:test` can import it. `test/register.mjs` lets `src/**/*.js` files use extensionless relative imports under Node, as Vite does. Test files themselves import with explicit `.js`, for example `../src/utils/contractInput.js`.
- Tests use `node:test` and `node:assert/strict`. Use `.cjs` with `require` for CommonJS `main/` modules (for example `main/composeWorkload.js`).
- New files carry the IBM Apache-2.0 copyright header (copy it from `tests/*.test.mjs`).
- Handle errors explicitly and never swallow them. Don't log secrets or key material. Errors returned across IPC or to the UI should be generic.
- Commits follow Conventional Commits (validated on PRs). PRs need a linked issue.
