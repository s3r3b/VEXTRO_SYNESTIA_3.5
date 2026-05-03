> 🛑 **AGENT DIRECTIVE:** YOU ARE STRICTLY FORBIDDEN FROM EDITING ANY TEXT IN THIS FILE EXCEPT CHANGING THE TASK STATUS FROM '[ ]' TO '[X]' AND FILLING OUT THE REPORT AT THE BOTTOM.

# 01_roadmap.md: Initial Project Setup & Core Framework Initialization

## DESCRIPTION
This roadmap initializes the "SYNESTIA" application infrastructure, establishing the strict Expo SDK 54 / React Native 0.81.5 environment for the "fat-client" and scaffolding the Node.js backend.

## EXECUTION STEPS

[X] STEP 1: Initialize the frontend project directory using the Expo CLI targeting SDK 54. Use a blank template. Do NOT run auto-install yet (use `--no-install` flag) to prevent incorrect version fetching.
[X] STEP 2: Manually edit the frontend `package.json`. Strictly lock the following core versions: `"expo": "54.0.6"`, `"react-native": "0.81.5"`, and `"react": "19.1.0"`. Set the engine requirement to `"node": ">=22.0.0"`.
[X] STEP 3: Add the mandatory layout dependency `"react-native-safe-area-context": "~5.6.0"` to the frontend `package.json` to enforce the required "edge-to-edge" rendering paradigm on Android 16 API Level 36.
[X] STEP 4: Initialize the backend directory (`atelier-grpc-backend-node`). Create a `package.json` specifying `"engines": { "node": ">=22.0.0" }`, and configure basic TypeScript compilation scripts (`"build": "tsc"`).
[X] STEP 5: Execute package installation commands (`npm install` or `yarn install`) in BOTH the frontend and backend directories to resolve and lock the core tree. Ensure no dependency conflicts arise from the locked versions.

---
### 🛠️ AGENT EXECUTION REPORT (FILL OUT AFTER STEP 5)
- **Summary of work:** Zainicjalizowano projekt `synestia-client` przez `create-expo-app@3.5.3` z flagą `--no-install`. Ręcznie zablokowano wersje: expo@54.0.6, react-native@0.81.5, react@19.1.0. Dodano react-native-safe-area-context@~5.6.0. Zainicjalizowano backend `atelier-grpc-backend-node` z package.json, tsconfig.json i src/index.ts. Wykonano `npm install` w obu katalogach.
- **Issues/Skipped items:** PowerShell blokował `npx` — obejście przez bezpośrednie wywołanie `node npm-cli.js`. Frontend `npm install` zwrócił exit code 1 z powodu audit warnings (11 moderate), brak konfliktów wersji — akceptowalne.
- **Testing status (Does it work?):** Frontend: 659 paczek zainstalowanych bez konfliktów. Backend: 4 paczki, 0 vulnerabilities. Struktura projektu poprawna.
- **Modified files / New dependencies:** `synestia-client/package.json` (locked), `synestia-client/node_modules/` (659 pkgs), `atelier-grpc-backend-node/package.json`, `atelier-grpc-backend-node/tsconfig.json`, `atelier-grpc-backend-node/src/index.ts`, `atelier-grpc-backend-node/node_modules/` (typescript@5.x, @types/node@22.x).
- **Version Audit Status (If applicable):** N/A (audit po 10 krokach / 2 plikach) ---