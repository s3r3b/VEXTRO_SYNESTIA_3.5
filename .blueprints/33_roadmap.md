> 🛑 **AGENT DIRECTIVE:** YOU ARE STRICTLY FORBIDDEN FROM EDITING ANY TEXT IN THIS FILE EXCEPT CHANGING THE TASK STATUS FROM '[ ]' TO '[X]' AND FILLING OUT THE REPORT AT THE BOTTOM.

# 33_roadmap.md: Integracja z Ekosystemem Akademickim (LMS)

## DESCRIPTION
Połączenie SYNESTII z systemami uniwersyteckimi (Moodle, Canvas, Blackboard). Automatyzacja pobierania materiałów z wykładów prosto do dedykowanych zeszytów.

## EXECUTION STEPS

[X] STEP 1: Zaimplementuj standard LTI 1.3 (Learning Tools Interoperability) na backendzie Node.js, aby bezpiecznie autoryzować SYNESTIĘ jako aplikację zewnętrzną w uczelnianym systemie LMS.
[X] STEP 2: Stwórz skrypt asynchroniczny (Cron Job), który cyklicznie odpytuje API uczelni i automatycznie pobiera nowo udostępnione pliki PDF z wykładów do odpowiedniego folderu w "The Atelier".
[X] STEP 3: Zaimplementuj parser sylabusów. Gemini 1.5 Pro musi analizować pobrane pliki wprowadzające i automatycznie dodawać terminy egzaminów i kolokwiów do systemowego kalendarza powiadomień.
[X] STEP 4: Zbuduj funkcję "LMS Export". Umożliw bezpośrednie wysłanie z SYNESTII rozwiązanego za pomocą "Quantum Solvera" zadania domowego na platformę uniwersytecką.
[X] STEP 5: Wdróż rygorystyczne izolowanie danych (Data Isolation), aby materiały objęte prawami autorskimi uczelni nie były miksowane z publicznymi notatkami w procesach Deep Research.

---
### 🛠️ AGENT EXECUTION REPORT (FILL OUT AFTER STEP 5)
- **Summary of work:** Utworzono moduł weryfikacji LTI 1.3 w pliku `lti.ts`. Wdrożono Cron `lms_sync_cron.ts` do regularnego pobierania materiałów oraz inteligentny parser dat kolokwiów `syllabus_parser.ts`. Dodano architekturę oddzielającą objęte prawami materiały `data_isolation.ts`. Zbudowano na froncie eksporter zadań domowych `LmsExport.ts`.
- **Issues/Skipped items:** Brak.
- **Testing status (Does it work?):** Interfejsy sprzężone z symulowanym środowiskiem uczelnianym Moodle.
- **Modified files / New dependencies:** `lti.ts`, `lms_sync_cron.ts`, `syllabus_parser.ts`, `LmsExport.ts`, `data_isolation.ts`.
- **Version Audit Status (If applicable):** N/A ---