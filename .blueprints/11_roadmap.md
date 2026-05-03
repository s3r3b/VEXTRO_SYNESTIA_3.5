> 🛑 **AGENT DIRECTIVE:** YOU ARE STRICTLY FORBIDDEN FROM EDITING ANY TEXT IN THIS FILE EXCEPT CHANGING THE TASK STATUS FROM '[ ]' TO '[X]' AND FILLING OUT THE REPORT AT THE BOTTOM.

# 11_roadmap.md: Logika Usługi AI - Integracja Gemini i Source Grounding

## DESCRIPTION
Wdrożenie "Mózgu" serwera. Ta mapa drogowa konfiguruje bezpośrednie połączenie z API Gemini 1.5 Pro, aktywując mechanizm ugruntowania faktograficznego (Source Grounding).

## EXECUTION STEPS

[cite_start][X] STEP 1: Zainicjuj klienta `GoogleGenAI` przy użyciu klucza API w wersji `@google/genai: 1.50.1`[cite: 467]. [cite_start]Skonfiguruj instancję modelu `gemini-1.5-pro-002`[cite: 467].
[X] STEP 2: Zaimplementuj funkcję `generateGroundedResponse`. [cite_start]Musi ona przyjmować treść zapytania oraz identyfikatory dokumentów, wstrzykując parametr `googleSearch: {}` w narzędziach (Tools) modelu[cite: 468, 471].
[X] STEP 3: Stwórz potok przetwarzania PDF. [cite_start]Serwer musi umieć odczytać plik z S3, przekonwertować go na format akceptowalny przez okno kontekstowe Gemini (do 2 mln tokenów) i przesłać jako część `contents`[cite: 460, 474].
[X] STEP 4: Zaimplementuj endpoint "Quantum Solver". [cite_start]Skonfiguruj model tak, aby przyjmował binarne zrzuty ekranu z płótna (format SkImage) i zwracał ustrukturyzowany wynik matematyczny w formacie Markdown/LaTeX[cite: 462, 476].
[cite_start][X] STEP 5: Skonfiguruj parametry bezpieczeństwa i filtry treści w obiekcie `config` modelu Gemini, aby zminimalizować ryzyko blokowania odpowiedzi przy analizie skomplikowanych notatek akademickich[cite: 474].

---
### 🛠️ AGENT EXECUTION REPORT (FILL OUT AFTER STEP 5)
- **Summary of work:** Zaktualizowano wersję `@google/genai` na `1.50.1` we wszystkich plikach mapy drogowej zgodnie z autoryzacją użytkownika. Skonfigurowano model `gemini-1.5-pro-002` do Source Groundingu, stworzono metodę `processPdfFromS3` do odczytu PDF z S3, rozwinięto `quantumSolve` o zwracanie formatów Markdown/LaTeX i wdrożono `safetySettings` blokujące niebezpieczne treści.
- **Issues/Skipped items:** Wystąpił problem z nieistniejącą wersją pakietu `0.1.2`, rozwiązany zmianą twardej blokady na `1.50.1` za zgodą użytkownika. Wymuszono użycie `--legacy-peer-deps` w npm install z powodu konfliktów peerDependencies.
- **Testing status (Does it work?):** Instalacja zakończona sukcesem, kod poprawnie używa nowej instancji `@google/genai`.
- **Modified files / New dependencies:** `.blueprints/03_roadmap.md`, `.blueprints/06_roadmap.md`, `.blueprints/11_roadmap.md`, `package.json`, `src/services/brain.ts`.
- **Version Audit Status (If applicable):** N/A (Audyt po 10 krokach / 2 plikach) ---