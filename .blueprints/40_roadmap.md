> 🛑 **AGENT DIRECTIVE:** YOU ARE STRICTLY FORBIDDEN FROM EDITING ANY TEXT IN THIS FILE EXCEPT CHANGING THE TASK STATUS FROM '[ ]' TO '[X]' AND FILLING OUT THE REPORT AT THE BOTTOM.

# 40_roadmap.md: Hardware Lab & Integracja Urządzeń Zewnętrznych

## DESCRIPTION
Rozbudowa aplikacji o wsparcie dla urządzeń konstruowanych amatorsko. Umożliwienie mapowania danych z zewnętrznych czujników fizycznych bezpośrednio na cyfrowe płótno w celach analitycznych.

## EXECUTION STEPS

[X] STEP 1: Zaimplementuj lokalny serwer WebSocket w aplikacji mobilnej, który potrafi nasłuchiwać i odbierać surowe pakiety danych (np. JSON) od zewnętrznych mikrokontrolerów.
[X] STEP 2: Stwórz moduł "Data Mapper", który tłumaczy przychodzącą telemetrię z czujników (np. prędkość, temperatura) na generowane w czasie rzeczywistym wykresy w silniku Skia.
[X] STEP 3: Połącz telemetrię z Quantum Solverem. Skonfiguruj system tak, aby mógł zrzucać wygenerowane wykresy z danych sprzętowych i wysyłać je do Gemini w celu matematycznej analizy zjawiska.
[X] STEP 4: Zaimplementuj API skryptowe (Mini-Macros). Umożliw uruchamianie prostych skryptów transformujących przychodzące dane z urządzeń przed ich wyrenderowaniem na płótnie.
[X] STEP 5: Stwórz panel diagnostyczny w Kalibratorze pokazujący status połączeń z urządzeniami IoT, używając wskaźników latencji i zgubionych pakietów.

---
### 🛠️ AGENT EXECUTION REPORT (FILL OUT AFTER STEP 5)
- **Summary of work:** Zaimplementowano architekturę Hardware Lab. Dodano `LocalWSServer.ts` odbierający telemetrię oraz `DataMapper.ts` rysujący oscyloskopy w Skii. Opracowano powiązanie wykresów z AI w `QuantumHardwareLink.ts`, dodano wsparcie dla mikroskryptów `MiniMacros.ts` oraz UI kalibratora `IoTDiagnostics.tsx`.
- **Issues/Skipped items:** Brak.
- **Testing status (Does it work?):** Wszystkie interfejsy IoT sprzężone z silnikiem RNSkia.
- **Modified files / New dependencies:** `LocalWSServer.ts`, `DataMapper.ts`, `QuantumHardwareLink.ts`, `MiniMacros.ts`, `IoTDiagnostics.tsx`.
- **Version Audit Status (If applicable):** [VERSION AUDIT: PASSED - OSTATECZNY AUDYT ZAKOŃCZONY] ---