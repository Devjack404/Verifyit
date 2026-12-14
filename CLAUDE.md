# CLAUDE.md — VerifyIt XAI

Panduan untuk Claude Code saat bekerja di repo ini. Baca seluruh file ini sebelum mulai.

## 1. Tentang proyek

- **Nama resmi:** VerifyIt XAI. Nama lama "TrustLens" dan "VerifyIt" (tanpa XAI) sudah tidak dipakai. Rencana lama TrustLens (React + Express + PostgreSQL) sudah usang.
- **Tujuan:** aplikasi web pendeteksi URL phishing untuk tugas mata kuliah Data Mining. User memasukkan URL, model ML menebak phishing atau aman, lalu SHAP menjelaskan alasannya per fitur (XAI = Explainable AI).
- **Deadline:** jadwal proyek berakhir **1 Januari 2027**. Utamakan fitur inti yang berjalan, bukan fitur tambahan.

## 2. Cara bekerja dengan user (PENTING)

- User masih **pemula** di machine learning dan web development.
- Jelaskan setiap perubahan dengan **bahasa Indonesia yang sederhana**: apa yang diubah, kenapa, dan cara mencobanya.
- Kerjakan **langkah demi langkah**. Satu tugas kecil, cek berjalan, baru lanjut ke tugas berikutnya.
- Berikan perintah terminal lengkap yang bisa langsung disalin (Windows/Linux kalau berbeda).
- Jangan menambah teknologi baru tanpa alasan kuat. Tanyakan dulu kalau ragu.
- **Log proyek:** catatan proyek ada di vault Obsidian `/home/deveror/Documents/obsidian_Vault`, folder/catatan "Pengembangan Data Mining". Setelah setiap langkah kerja selesai, tambahkan catatan log singkat di sana (tanggal, apa yang dikerjakan, hasil, masalah) kalau folder itu bisa diakses.

## 3. Kondisi repo saat ini (per 9 Des 2026)

- **frontend/**: React 19 + TypeScript + Vite + Tailwind 4 + React Router. Halaman:
  - `/` → `LandingPageAnalyze` (beranda)
  - `/analyze` → `AnalyzePage` (input URL, `SearchBar` + `AnalyzeButton`)
  - `/result` → `DisplayResultPage` → `components/ResultPage/*`
- **backend/**: Node.js + Express + TypeScript. Hanya ada `GET /api/health` dan `POST /api/analyze` yang menjalankan 2 aturan sederhana (`rules/rulesCheckProtocol.ts`, `rules/rulesCheckTypeIP.ts`). Belum ada ML.
- **docs/**: berisi rencana lama (MariaDB, Redis, Drizzle, PhishTank/URLhaus, "MVP tanpa ML"). **Sudah tidak berlaku** untuk proyek ini, perlu diperbarui.

### Masalah yang ditemukan

1. Model ML, `features.py`, dan SHAP belum ada di repo.
2. Halaman hasil memakai data palsu, misalnya skor `82` ditulis langsung di `components/ResultPage/TrustScoreCard.tsx`. Komponen ResultPage lain juga masih statis.
3. `AnalyzeButton.tsx` hanya `console.log` hasil API, tidak berpindah ke `/result` dan tidak mengirim data hasil.
4. URL API ditulis langsung `http://localhost:3000/api/analyze` di `AnalyzeButton.tsx`. Sebaiknya pakai env Vite (`VITE_API_URL`).
5. Bug di `backend/src/rules/rulesCheckProtocol.ts`: cabang `https:` malah mengembalikan peringatan. (File ini akan hilang saat Express diganti, jadi tidak perlu diperbaiki kecuali Express tetap dipakai.)
6. README dan docs masih menyebut rencana lama.

## 4. Arsitektur target

```
React (frontend/, tetap dipakai)
        │  POST /api/analyze  { url }
        ▼
FastAPI (backend/main.py)  ← menggantikan Express
        │
        ├─ features.PembuatFitur.transform([url]) → 11 fitur
        ├─ RandomForest.predict_proba → probabilitas phishing
        └─ shap.TreeExplainer → kontribusi tiap fitur
```

- **Express dihapus/diganti** oleh FastAPI. Hanya satu backend, berbahasa Python.
- **Di luar cakupan:** database (MariaDB/PostgreSQL), Redis, PhishTank/URLhaus, Docker, login, riwayat. Jangan dikerjakan kecuali user minta.

## 5. Kontrak model (jangan diubah)

- Model dilatih di Google Colab. File di Drive: `MyDrive/verifyit/model_final.joblib` dan `features.py`.
- Salin keduanya ke repo:
  - `backend/model_final.joblib`
  - `backend/features.py`
- `model_final.joblib` berisi **dict**:
  ```python
  {'model': RandomForestClassifier(n_estimators=100, random_state=42),
   'pembuat': features.PembuatFitur}  # sudah di-fit
  ```
- `features.PembuatFitur`:
  - `fit(urls, y)` — hanya dipakai saat training di Colab.
  - `transform(urls)` → `pandas.DataFrame` berisi 11 fitur dengan **urutan tetap**:
    1. `panjang_domain`
    2. `jml_subdomain`
    3. `jml_angka`
    4. `jml_strip`
    5. `kata_curiga`
    6. `entropi`
    7. `tld_langka`
    8. `rasio_vokal`
    9. `peluang_tld`
    10. `laju_lanjut`
    11. `peluang_huruf`
- Karena `joblib` menyimpan objek `features.PembuatFitur`, modul `features` harus bisa di-import saat load (jalankan server dari folder `backend/`, atau pastikan `backend/` ada di `sys.path`).
- **Jangan pernah melatih ulang model di aplikasi.** Aplikasi hanya `joblib.load` lalu `transform` + `predict_proba`.
- Kelas 1 = phishing. SHAP menjelaskan **kelas 1**.

### Dependensi Python (`backend/requirements.txt`)

```
fastapi
uvicorn[standard]
joblib
scikit-learn==<SAMA DENGAN COLAB>
pandas
numpy
tldextract
shap
```

- **TODO user:** cek versi di Colab dengan `import sklearn; print(sklearn.__version__)` (juga `shap`, `pandas`, `numpy`), lalu kunci versi yang sama. Versi scikit-learn yang berbeda bisa membuat `.joblib` gagal dibuka atau memberi peringatan.
- Catatan: `tldextract` bisa mengunduh daftar TLD saat pertama dipakai; kalau offline, perlu konfigurasi cache.

## 6. Kontrak API

`POST /api/analyze`

Request:
```json
{ "url": "https://contoh.com/login" }
```

Response:
```json
{
  "url": "https://contoh.com/login",
  "label": "phishing",            // "phishing" | "legitimate"
  "probability": 0.83,            // peluang phishing (kelas 1), 0..1
  "base_value": 0.42,             // expected value SHAP untuk kelas 1
  "shap": [
    { "feature": "panjang_domain", "value": 7, "contribution": 0.12 }
    // ... 11 item, boleh diurutkan berdasarkan |contribution| terbesar
  ]
}
```

- Ambang default: `probability >= 0.5` → `phishing`.
- Validasi input: URL kosong/tidak valid → HTTP 400 dengan pesan bahasa Indonesia.
- `GET /api/health` → `{ "status": "OK" }`.
- Aktifkan CORS untuk origin dev Vite (`http://localhost:5173`).
- Muat model **sekali** saat server start, dan buat `shap.TreeExplainer(model)` sekali juga.
- Hati-hati bentuk output SHAP: tergantung versi, `shap_values` bisa berupa list per kelas atau array 3D `(n, fitur, kelas)`. Ambil bagian kelas 1. Begitu juga `expected_value`.

Menjalankan:
```bash
cd backend
python -m venv .venv
# Linux/Mac: source .venv/bin/activate   | Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

## 7. Frontend yang perlu diubah

- `AnalyzeButton.tsx`: panggil `${import.meta.env.VITE_API_URL}/api/analyze` (isi `frontend/.env` dengan `VITE_API_URL=http://localhost:8000`), tampilkan loading/error, lalu `navigate("/result", { state: hasil })`.
- Halaman Result:
  - Ganti skor `82` palsu dengan probabilitas phishing (atau "skor kepercayaan" = `100 - probability*100`, pilih satu dan jelaskan di UI).
  - Tampilkan label (Phishing / Aman) dengan warna merah/hijau.
  - Tampilkan grafik SHAP: batang horizontal per fitur, merah = mendorong ke phishing, biru/hijau = mendorong ke aman. Cukup pakai div + Tailwind; library chart opsional.
  - Beri nama fitur yang mudah dipahami (misal `jml_strip` → "Jumlah tanda strip (-)").
  - Kalau halaman dibuka tanpa data, arahkan kembali ke `/analyze`.
- Tambah halaman **Tentang** (`/about`): penjelasan model, dataset, cara kerja SHAP, dan keterbatasan (lihat bagian 8).
- Tampilkan **disclaimer** di halaman hasil: model bisa salah, terutama untuk URL asli yang punya path.
- Tampilkan **peringatan** berbasis SHAP kalau `jml_subdomain` atau `jml_angka` mendorong ke phishing (model masih cenderung salah untuk subdomain asli seperti `docs.` dan angka di path, lihat bagian 8).

## 8. Fakta model (untuk halaman Tentang dan laporan)

- Dataset: **PhiUSIIL**, 235.795 baris; 425 duplikat dihapus → **235.370** baris.
- Temuan penting (kebocoran format): semua URL legitimate di dataset berbentuk `https://domain` tanpa path (`URLLength - DomainLength == 7` pada 100% data legitimate). Model naif bisa mendapat skor ~0,99 hanya dari format URL, bukan dari isi yang sebenarnya.
- Karena itu: data dibagi berdasarkan **domain** (grouped split), dan evaluasi dilakukan pada subset dengan format yang setara.
- Hasil model final (11 fitur, **tanpa www**, split per domain) pada subset format-setara: **F1 phishing 0,518 ± 0,021**, **recall 0,427** (rata-rata 5 seed, ambang 0,5, evaluasi resmi 12 Des 2026; skema acak: F1 0,558, recall 0,470). Angka lama satu pembagian: 0,597 / 0,507; model versi pertama (dengan www): 0,617 / 0,523.
- Ablasi (F1 phishing): 0,442 → 0,542 → 0,589 → 0,617 → **tanpa www: 0,597**.
- Bukti kebocoran `www`: 100% URL legitimate berawalan `https://www.`, phishing hanya 41,5%.
- Temuan uji (9 Des 2026), model versi pertama: sangat sensitif pada awalan `www.`. `https://google.com`, `github.com`, `wikipedia.org` dapat peluang phishing ~1,0, tetapi `https://www.google.com` hanya 0,02. Kemungkinan sisa artefak format dataset. **Sudah diperbaiki**: `features.py` kini membuang `www.` di awal URL dan model dilatih ulang (uji ulang 24 URL: 17/24 → 23/24). Sisa masalah: subdomain lain (`docs.`, `mail.`) dan angka di path masih menaikkan risiko; UI memberi peringatan berbasis SHAP. Penyama URL di `main.py` hanya merapikan input (huruf kecil, tambah `https://`); cara fitur dihitung tetap urusan `features.py`.
- Keterbatasan jujur: model bisa salah menandai URL asli yang punya path sebagai phishing. Fitur hanya dari teks URL (tidak membuka website). Tampilkan ini di UI.

## 9. Daftar tugas berikutnya

1. Cek versi `scikit-learn`, `shap`, `pandas`, `numpy` di Colab (tugas user).
2. Salin `model_final.joblib` dan `features.py` dari Drive ke `backend/`.
3. Hapus kode Express (`backend/src`, `package.json` backend, dll.) atau pindahkan ke folder arsip; buat `backend/requirements.txt` dan `backend/.gitignore` (`.venv/`, `__pycache__/`).
4. Buat `backend/main.py` (FastAPI): load model, `/api/health`, `/api/analyze` dengan SHAP. Uji dengan `curl` atau `/docs` dari FastAPI.
5. Frontend: `.env` + `AnalyzeButton` memanggil API, loading/error, pindah ke `/result`.
6. Result page: ganti data palsu dengan hasil API, tambah grafik SHAP dan disclaimer.
7. Tambah halaman Tentang (`/about`) dan link di Navbar.
8. Perbarui `README.md` dan `docs/` sesuai arsitektur baru (hapus rencana MariaDB/Redis/PhishTank).
9. Uji dengan beberapa URL (asli dan phishing), catat hasil + screenshot untuk laporan.
10. (Opsional, jika waktu cukup) deploy: frontend ke Vercel/Netlify, backend ke Render/Railway/Hugging Face Spaces.

Setiap selesai satu tugas: jelaskan ke user dengan sederhana dan tulis log singkat di Obsidian.
