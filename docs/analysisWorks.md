# Cara kerja analisis

## Model
- Random Forest (100 pohon, `random_state=42`), dilatih di Google Colab, disimpan di `model_final.joblib`.
- Kelas 1 = phishing. SHAP menjelaskan kelas 1.
- Dataset: **PhiUSIIL**, 235.795 baris; 425 duplikat dihapus → **235.370** baris.

## 11 fitur (urutan tetap, semua dari teks URL)
1. `panjang_domain`: panjang host
2. `jml_subdomain`: jumlah subdomain
3. `jml_angka`: jumlah digit di URL
4. `jml_strip`: jumlah `-` di nama domain
5. `kata_curiga`: 1 jika ada kata seperti login, secure, verify, bank
6. `entropi`: keacakan nama domain
7. `tld_langka`: 1 jika TLD bukan yang umum
8. `rasio_vokal`: rasio huruf vokal
9. `peluang_tld`: seberapa sering TLD muncul di URL aman (data latih)
10. `laju_lanjut`: seberapa sering jenis karakter berganti
11. `peluang_huruf`: kewajaran susunan huruf dibanding domain aman

## Temuan kebocoran format
Semua URL legitimate di dataset berbentuk `https://domain` tanpa path (`URLLength - DomainLength == 7` pada 100% data legitimate). Model naif bisa mendapat skor ~0,99 hanya dari format URL. Karena itu data dibagi berdasarkan **domain** (grouped split) dan evaluasi dilakukan pada subset berformat setara.

## Hasil
- Model final (tanpa `www.`, split per domain, subset format-setara): **F1 phishing 0,518 ± 0,021**, **recall 0,427** (rata-rata 5 seed, ambang 0,5, 12 Des 2026). Angka lama dari satu pembagian data: 0,597 / 0,507.
- Model versi pertama (dengan `www.`): F1 0,617, recall 0,523. Turun sedikit karena model tidak lagi memakai `www.` sebagai jalan pintas.
- Ablasi (F1 phishing): 0,442 → 0,542 → 0,589 → 0,617 → **tanpa www: 0,597**.
- **Bukti di data:** 100% URL legitimate berawalan `https://www.`, sedangkan phishing hanya 41,5%. Jadi `www.` membocorkan label.

## Keterbatasan
- **Riwayat "www." (9 Des 2026):** model versi pertama menilai `google.com`, `github.com`, `wikipedia.org` sebagai phishing (~1,0), sedangkan `www.google.com` hanya 0,02. Penyebabnya: 100% URL legitimate di data berawalan `https://www.` (phishing 41,5%), dan lewat fitur `jml_subdomain`: nilai 0 menyumbang +73 sampai +93 poin ke phishing. Perbaikan: `www.` dibuang dari URL sebelum fitur dihitung (di `features.py`, dan `main.py` menyamakan bentuk URL). Uji ulang 24 URL naik dari 17/24 menjadi 23/24.
- **Sisa masalah:** subdomain selain `www` masih menaikkan risiko (`mail.google.com` 28%, `docs.python.org` 52%). Angka di path ikut menaikkan risiko. `www2.` dianggap subdomain biasa (85%). UI menampilkan peringatan untuk kedua kasus ini berdasarkan kontribusi SHAP.
- URL asli yang punya path bisa salah ditandai phishing.
- Hanya teks URL; website tidak dibuka (tanpa sertifikat, isi halaman, umur domain).
- Recall 0,427: lebih dari separuh URL phishing bisa lolos.
