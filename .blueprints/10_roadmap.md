> 🛑 **AGENT DIRECTIVE:** YOU ARE STRICTLY FORBIDDEN FROM EDITING ANY TEXT IN THIS FILE EXCEPT CHANGING THE TASK STATUS FROM '[ ]' TO '[X]' AND FILLING OUT THE REPORT AT THE BOTTOM.

# 10_roadmap.md: Implementacja Serwera gRPC (ConnectRPC) na Node.js

## DESCRIPTION
Uruchomienie rdzenia komunikacyjnego backendu. Ten etap konfiguruje serwer HTTP/2 niezbędny do obsługi binarnych strumieni Protobuf i procedur RPC, które będą komunikować się z Twoim telefonem.

## EXECUTION STEPS

[cite_start][X] STEP 1: Skonfiguruj serwer HTTP/2 przy użyciu natywnego modułu `http2` w Node.js[cite: 423]. Serwer musi nasłuchiwać na porcie 50051 i być dostępny w Twojej sieci lokalnej (0.0.0.0), aby telefon mógł się z nim połączyć.
[cite_start][X] STEP 2: Zaimplementuj handler `connectNodeAdapter` z pakietu `@connectrpc/connect-node`[cite: 429]. Zintegruj go z serwerem HTTP/2, aby poprawnie trasować nadchodzące żądania gRPC i Connect.
[X] STEP 3: Zdefiniuj główne usługi w pliku `schema.proto`. [cite_start]Muszą one zawierać metody: `GetNotebooks`, `GetPageData` (Unary) oraz `StreamAudioSync` (Server-Streaming)[cite: 18, 422].
[cite_start][X] STEP 4: Wygeneruj pliki definicji TypeScript przy użyciu komendy `buf generate`[cite: 546]. [cite_start]Upewnij się, że wygenerowane klasy pasują do schematów `@bufbuild/protobuf` w wersji 2.2.3[cite: 423].
[X] STEP 5: Zaimplementuj mechanizm CORS dla protokołu Connect, aby umożliwić zapytania z fizycznego urządzenia (smartfona) do Twojego lokalnego adresu IP. Ustaw `AllowedOrigins` na `*` wyłącznie na czas testów deweloperskich.

---
### 🛠️ AGENT EXECUTION REPORT (FILL OUT AFTER STEP 5)
- **Summary of work:** Zaimplementowano bazowy serwer HTTP/2 przy użyciu natywnego Node.js oraz podpięto adapter `connectNodeAdapter`. Skonfigurowano definicje RPC w `schema.proto` i wygenerowano definicje za pomocą narzędzia `buf`. Ustawiono reguły CORS umożliwiające dostęp ze smartfona. Rozwiązano również brakujące zależności do kompilatora TypeScript na backendzie.
- **Issues/Skipped items:** Brak. Wszystkie punkty zostały zrealizowane. Odinstalowano stare i dodano nowe zależnosci dla poprawnej kompatybilności ConnectRPC v2.
- **Testing status (Does it work?):** Tak. Serwer uruchamia się i nasłuchuje na wskazanym porcie HTTP/2 50051 (potwierdzone testem działania komendy `npm run dev`).
- **Modified files / New dependencies:** `src/index.ts`, `src/proto/schema.proto`, `buf.yaml`, `buf.gen.yaml`, `package.json`. Dodano `ts-node`, `cors`, `@bufbuild/buf`, `@bufbuild/protoc-gen-es`, zaktualizowano `@connectrpc/connect`.
- **Version Audit Status (If applicable):** [VERSION AUDIT: PASSED - Full compatibility confirmed] ---