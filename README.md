# VerifyIt XAI

Aplikasi web pendeteksi URL phishing yang **menjelaskan alasannya**. Dibuat untuk tugas mata kuliah Data Mining.

Pengguna memasukkan sebuah URL. Model Random Forest menghitung peluang URL itu phishing, lalu SHAP menunjukkan fitur mana yang mendorong hasilnya (XAI = Explainable AI).

![Preview](./frontend/src/assets/Readme%20Images/VerifyIt%20Preview.png)

## Cara kerja

```text
React (frontend/)
   │  POST /api/analyze  { "url": "..." }
   ▼
FastAPI (backend/main.py)
   ├─ features.PembuatFitur.transform → 11 fitur dari teks URL
   ├─ RandomForest.predict_proba      → peluang phishing
   └─ shap.TreeExplainer              → kontribusi tiap fitur
```

## Tech stack

| Bagian | Teknologi |
|---|---|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS 4, React Router |
| Backend | Python 3.12, FastAPI, Uvicorn |
| Machine learning | scikit-learn 1.6.1 (Random Forest), SHAP 0.54.1, pandas, numpy, tldextract |

## Menjalankan di komputer sendiri

> **Panduan lengkap untuk pemula di Windows (PowerShell, termasuk troubleshooting): [CARA_MENJALANKAN.txt](CARA_MENJALANKAN.txt)**

Ringkasnya, butuh Git, Python 3.12 (3.11 sampai 3.13), dan Node.js 22 LTS (minimal 20.19).

### 1. Siapkan model
File `backend/model_final.joblib` **tidak ada di GitHub** (ukurannya 124 MB). Model ada di [folder Google Drive ini](https://drive.google.com/drive/folders/1FPGeHxd6D-ajaT30jf_qAe9mjW9YQPYK?usp=sharing). Setelah `pip install -r requirements.txt` di langkah 2, jalankan `python unduh_model.py` dari folder `backend/` untuk mengunduhnya otomatis (pakai gdown), atau unduh manual lalu taruh di `backend/`. File `backend/features.py` sudah ada di repo.

### 2. Backend
Gunakan Python **3.12** (scikit-learn 1.6.1 belum mendukung Python 3.14).

```bash
cd backend
python3.12 -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python unduh_model.py              # unduh model dari Google Drive (sekali saja)
uvicorn main:app --reload --port 8000
```
Dokumentasi API interaktif: http://localhost:8000/docs

### 3. Frontend
```bash
cd frontend
cp .env.example .env               # isi: VITE_API_URL=http://localhost:8000
pnpm install                       # atau: npm install
pnpm dev                           # atau: npm run dev
```
Buka http://localhost:5173

## API

| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/api/health` | Cek server hidup, mengembalikan `{"status":"OK"}` |
| POST | `/api/analyze` | Analisis URL |

Contoh:
```bash
curl -X POST http://localhost:8000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{"url":"https://www.google.com"}'
```
Detail lengkap ada di [docs/api.md](docs/api.md).

## Model dan keterbatasan

- Dataset: PhiUSIIL, 235.370 baris setelah 425 duplikat dihapus.
- Hasil pada subset berformat setara (split per domain, model tanpa `www.`): F1 phishing 0,518 ± 0,021, recall 0,427 (rata-rata 5 seed, ambang 0,5; skema acak: F1 0,558, recall 0,470). Angka lama dari satu pembagian data: 0,597 / 0,507 (model versi pertama: 0,617 / 0,523).
- Awalan `www.` dibuang dari URL sebelum fitur dihitung (model versi pertama salah menilai `google.com` sebagai phishing karena data latih hampir semua URL aslinya berawalan `www.`).
- Model masih bisa salah untuk URL asli yang punya subdomain lain (`docs.python.org`), angka di path, atau path seperti `/login`.
- Fitur hanya dari teks URL; website tidak dibuka.

Penjelasan lengkap: [docs/analysisWorks.md](docs/analysisWorks.md), atau halaman **/about** di aplikasi.

## Struktur repo

```text
backend/    FastAPI + model (main.py, features.py, requirements.txt)
frontend/   React + Vite
docs/       Dokumentasi
```

## Di luar cakupan
Database, login, riwayat analisis, Redis, Docker, dan integrasi PhishTank/URLhaus tidak dikerjakan.

## Author
Devjack404
