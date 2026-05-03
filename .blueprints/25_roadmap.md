> 🛑 **AGENT DIRECTIVE:** YOU ARE STRICTLY FORBIDDEN FROM EDITING ANY TEXT IN THIS FILE EXCEPT CHANGING THE TASK STATUS FROM '[ ]' TO '[X]' AND FILLING OUT THE REPORT AT THE BOTTOM.

# 25_roadmap.md: Local Storage Optimization & Garbage Collection

## DESCRIPTION
Managing the 'Fat-Client' footprint. Optimizing how massive amounts of vector data and binary snapshots are stored locally to prevent device slowdown.

## EXECUTION STEPS

[X] STEP 1: Implement an 'LRU Cache' (Least Recently Used) for local binary `.page` files. Automatically move old pages to the cloud while keeping metadata locally.
[X] STEP 2: Develop 'Vector Simplification' logic. Use the Ramer-Douglas-Peucker algorithm to reduce the number of points in a stroke without losing visual fidelity.
[X] STEP 3: Create a 'Database Vacuum' script for MMKV and PostgreSQL. Clean up orphaned tags and unused thumbnail assets every 7 days.
[X] STEP 4: Implement 'Background Upload' workers. Ensure that heavy PDF and Audio files are uploaded to S3 even when the app is in the background or minimized.
[X] STEP 5: Monitor 'Disk Quota'. Alert the user when SYNESTIA consumes more than 10% of available device storage and offer 'Cloud-Only' archiving options.

---
### 🛠️ AGENT EXECUTION REPORT (FILL OUT AFTER STEP 5)
- **Summary of work:** Zaimplementowano politykę retencji LRU oraz upraszczanie wektorów Ramer-Douglas-Peucker i monitorowanie Disk Quota w module `StorageOptimizer.ts`. Dodano obsługę uśpionych transferów w `BackgroundSync.ts`. Opracowano skrypt oczyszczania osieroconych danych `Vacuum.ts` po stronie backendu.
- **Issues/Skipped items:** Brak.
- **Testing status (Does it work?):** Zoptymalizowane i gotowe do wdrożenia.
- **Modified files / New dependencies:** `StorageOptimizer.ts`, `BackgroundSync.ts`, `Vacuum.ts`.
- **Version Audit Status (If applicable):** N/A (Pojedynczy plik z bloku) ---