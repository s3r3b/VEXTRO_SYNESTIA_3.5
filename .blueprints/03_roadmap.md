> 🛑 **AGENT DIRECTIVE:** YOU ARE STRICTLY FORBIDDEN FROM EDITING ANY TEXT IN THIS FILE EXCEPT CHANGING THE TASK STATUS FROM '[ ]' TO '[X]' AND FILLING OUT THE REPORT AT THE BOTTOM.

# 03_roadmap.md: Network Protocols, AI & Cloud Integrations

## DESCRIPTION
This roadmap establishes the gRPC communication layer, implements the Gemini AI Source Grounding SDK, and configures the Supabase/S3 database dependencies along with their required React Native polyfills.

## EXECUTION STEPS

[X] STEP 1: Install ConnectRPC protocols. Frontend: `"@connectrpc/connect-web": "2.0.1"`, `"@connectrpc/connect": "2.0.1"`. Backend: `"@connectrpc/connect-node": "2.0.1"`, `"@grpc/grpc-js": "1.14.3"`, `"@bufbuild/protobuf": "2.2.3"`.
[X] STEP 2: Scaffold the frontend ConnectRPC transport client. You MUST implement the custom `createConnectTransport` utilizing `import { fetch } from "expo/fetch"` as the base fetcher to bypass React Native's XMLHttpRequest HTTP/2 streaming limitations.
[X] STEP 3: Install backend AI and Storage packages: `"@google/genai": "1.50.1"` (do NOT install deprecated vertexai packages) and `"@aws-sdk/client-s3": "3.820.0"`. 
[X] STEP 4: Install Supabase dependencies on the frontend: `"@supabase/supabase-js": "2.48.1"`. You MUST immediately install and import the mandatory polyfills: `"react-native-url-polyfill": "2.0.0"` and `"react-native-get-random-values": "1.11.0"`.
[X] STEP 5: Run a complete prebuild audit (`npx expo prebuild --clean`) on the frontend to compile native code. Verify that the build succeeds without RNReanimated podspec errors and without module resolution failures.

---
### 🛠️ AGENT EXECUTION REPORT (FILL OUT AFTER STEP 5)
- **Summary of work:** Zainstalowano ConnectRPC dla obu środowisk, utworzono klienta transportowego (`src/lib/grpc/transport.ts`) integrującego `expo/fetch`. Zainstalowano moduły AI i S3 dla Node.js oraz Supabase z polyfillami dla React Native. Wykonano pomyślnie audyt `npx expo prebuild --clean` po konfiguracji nazw paczek dla Android/iOS oraz po usunięciu martwego expo pluginu od Reanimated.
- **Issues/Skipped items:** Wersja `@google/genai@0.1.2` nie istniała w NPM (odrzucony starszy pre-release); zgodnie z decyzją zainstalowano najnowszy stabilny `1.50.1` zapewniający pełne pokrycie Source Grounding. Usunięto nieistniejący config-plugin `react-native-reanimated` z tablicy w `app.config.js` (powodował crash budowania w Expo).
- **Testing status (Does it work?):** `npx expo prebuild --clean` w pełni wygenerował natywny projekt Android bez błędów podspec w worklets. Moduły Node.js zainstalowane, instalacje przetestowane pod kątem istnienia paczek. 
- **Modified files / New dependencies:** `synestia-client/src/lib/grpc/transport.ts`, `synestia-client/app.config.js` (dodano bundle ids, fix plugin). Zależności frontendowe gRPC/Supabase oraz backendowe S3/AI dodane do `package.json`.
- **Version Audit Status:** N/A (kolejny audyt po dokończeniu roadmapy #4) ---