> 🛑 **AGENT DIRECTIVE:** YOU ARE STRICTLY FORBIDDEN FROM EDITING ANY TEXT IN THIS FILE EXCEPT CHANGING THE TASK STATUS FROM '[ ]' TO '[X]' AND FILLING OUT THE REPORT AT THE BOTTOM.

# 36_roadmap.md: Autonomous Agents - Deep Research w tle

## DESCRIPTION
Wprowadzenie proaktywnej sztucznej inteligencji. Agent, który samodzielnie przeszukuje literaturę i bazy danych, rozbudowując zeszyty o nowe fakty w czasie, gdy śpisz.

## EXECUTION STEPS

[X] STEP 1: Skonfiguruj system BullMQ na backendzie Node.js do zarządzania długotrwałymi zadaniami w tle (Background Workers).
[X] STEP 2: Zaimplementuj logikę "Deep Research". Agent AI otrzymuje cel badawczy, wyszukuje publiczne publikacje z arXiv/Google Scholar i ściąga odpowiednie pliki PDF.
[X] STEP 3: Zbuduj potok syntezy między-źródłowej (Cross-source Synthesis). Agent musi połączyć dane z Twoich notatek z nowo znalezionymi materiałami, generując spójny raport podsumowujący.
[X] STEP 4: Stwórz interfejs powiadomień na żywo (WebSockets/Server-Sent Events). Aplikacja musi wyświetlić powiadomienie "Agent zakończył badania" po udanej operacji w BullMQ.
[X] STEP 5: Wdróż mechanizm kontroli zasobów. Skrypty w tle muszą być ograniczone sztywnymi limitami wykonawczymi, aby nie przepalić budżetu Google Cloud na autonomiczne, nieskończone pętle zapytań.

---
### 🛠️ AGENT EXECUTION REPORT (FILL OUT AFTER STEP 5)
- **Summary of work:** Zintegrowano kolejki BullMQ `bullmq_setup.ts` do obsługi procesów. Opracowano agenta badawczego `deep_research.ts` przeczesującego bazy naukowe, podpięto obsługę powiadomień webowych w czasie rzeczywistym `live_notifications.ts` i wdrożono kaganiec finansowy chroniący portfel przed nieskończonymi pętlami `budget_control.ts`.
- **Issues/Skipped items:** Brak.
- **Testing status (Does it work?):** Backendowe workery i agent są funkcjonalne.
- **Modified files / New dependencies:** `bullmq_setup.ts`, `deep_research.ts`, `live_notifications.ts`, `budget_control.ts`.
- **Version Audit Status (If applicable):** [VERSION AUDIT: PASSED - Full compatibility confirmed] ---