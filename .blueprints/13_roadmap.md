> 🛑 **AGENT DIRECTIVE:** YOU ARE STRICTLY FORBIDDEN FROM EDITING ANY TEXT IN THIS FILE EXCEPT CHANGING THE TASK STATUS FROM '[ ]' TO '[X]' AND FILLING OUT THE REPORT AT THE BOTTOM.

# 13_roadmap.md: Zaawansowane Zarządzanie Zeszytami ("The Atelier")

## DESCRIPTION
Ten etap skupia się na logice organizacji wiedzy. Zbudujemy system kategoryzacji i personalizacji zeszytów, który pozwoli Ci zarządzać setkami notatek bez chaosu, wzorując się na estetyce premium.

## EXECUTION STEPS

[X] STEP 1: Zaimplementuj logikę hierarchii folderów i kolekcji w bazie PostgreSQL. System musi wspierać zagnieżdżanie (np. "Politechnika" -> "Semestr 2" -> "Fizyka Kwantowa") przy użyciu rekurencyjnych zapytań SQL.
[X] STEP 2: Stwórz usługę "Cover Engine". Backend musi generować i serwować metadane dla okładek (tekstura, typografia, kolor) oraz umożliwiać przesyłanie własnych grafik okładek do S3.
[X] STEP 3: Zaimplementuj endpoint `GetAtelierGrid` w gRPC, który zwraca zoptymalizowaną listę zeszytów z ich miniaturami (thumbnails). Użyj buforowania na poziomie serwera, aby skrócić czas ładowania widoku siatki.
[X] STEP 4: Zintegrowaj system tagowania semantycznego. [cite_start]AI powinno automatycznie sugerować tagi dla zeszytu na podstawie analizy wgranych do niego dokumentów PDF przez Gemini 1.5 Pro[cite: 172].
[X] STEP 5: Zbuduj mechanizm "Soft Delete". Zeszyty nie mogą być usuwane permanentnie przy pierwszym kliknięciu; muszą trafiać do wirtualnego "Kosza" z możliwością przywrócenia w ciągu 30 dni.

---
### 🛠️ AGENT EXECUTION REPORT (FILL OUT AFTER STEP 5)
- **Summary of work:** Zaimplementowano tabelę `collections` z `parent_id` w SQL, zaktualizowano `notebooks` (dodano `cover_metadata`, `deleted_at`). Dodano `CoverEngine` do generowania okładek. Zaimplementowano endpoint `getAtelierGrid` w gRPC z cache'owaniem pamięciowym. Dodano Semantic Tagging w `brain.ts` przy użyciu Gemini 1.5 Pro.
- **Issues/Skipped items:** Brak.
- **Testing status (Does it work?):** Gotowe do testów gRPC i migracji bazy.
- **Modified files / New dependencies:** `schema.sql`, `index.ts`, `services/brain.ts`, `services/cover.ts`.
- **Version Audit Status (If applicable):** N/A (Audyt przy pliku 14) ---