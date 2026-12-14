# Arsitektur

```text
React (frontend/)  ──POST /api/analyze──▶  FastAPI (backend/main.py)
                                              │
                                              ├─ PembuatFitur.transform([url]) → 11 fitur
                                              ├─ RandomForest.predict_proba    → peluang phishing (kelas 1)
                                              └─ TreeExplainer.shap_values     → kontribusi tiap fitur
```

## Backend (`backend/`)
- `main.py`: server FastAPI. Model dan SHAP explainer dimuat **sekali** saat server start.
- `features.py`: kelas `PembuatFitur`. Dibutuhkan saat `joblib.load` karena model menyimpan objek ini.
- `model_final.joblib`: dict `{'model': RandomForestClassifier, 'pembuat': PembuatFitur}`. Tidak ada di git (lihat README).
- Aplikasi **tidak pernah melatih ulang** model; hanya `transform` + `predict_proba`.

## Frontend (`frontend/src/`)
- `pages/`: `LandingPageAnalyze` (`/`), `AnalyzePage` (`/analyze`), `DisplayResultPage` (`/result`), `AboutPage` (`/about`).
- `components/SearchBar/SearchBar.tsx`: memanggil API sekali, mengatur loading/error, lalu `navigate("/result", { state })`.
- `components/ResultPage/`: menampilkan hasil (skor, label, grafik SHAP, peringatan "www", disclaimer).
- `api/analyzeApi.tsx`: pemanggilan API, alamat dari `VITE_API_URL`.
- `constants/featureNames.ts`: nama fitur yang mudah dipahami.

## Alur data
1. Pengguna mengetik URL di `SearchBar`, menekan Analyze.
2. `analyzeUrl()` mengirim `POST /api/analyze`.
3. Hasil dikirim ke `/result` lewat router state. Membuka `/result` tanpa data diarahkan ke `/analyze`.
