# API

Backend: FastAPI, port default 8000. CORS hanya untuk frontend lokal (`http://localhost:<port>` dan `http://127.0.0.1:<port>`). Dokumentasi interaktif di `/docs`.

## GET /api/health
```json
{ "status": "OK" }
```

## POST /api/analyze

Request:
```json
{ "url": "https://contoh.com/login" }
```

Response 200:
```json
{
  "url": "https://contoh.com/login",
  "label": "phishing",
  "probability": 0.83,
  "base_value": 0.07,
  "shap": [
    { "feature": "panjang_domain", "value": 10, "contribution": 0.12 }
  ]
}
```

| Field | Arti |
|---|---|
| `label` | `"phishing"` jika `probability >= 0.5`, selain itu `"legitimate"` |
| `probability` | peluang phishing (kelas 1), 0 sampai 1 |
| `base_value` | nilai dasar SHAP (peluang phishing rata-rata) untuk kelas 1 |
| `shap` | 11 fitur, diurutkan dari `|contribution|` terbesar |
| `shap[].contribution` | positif = mendorong ke phishing, negatif = ke aman. `base_value` + jumlah semua kontribusi = `probability` |

Error 400 (pesan bahasa Indonesia di `detail`):
- URL kosong: `"URL tidak boleh kosong."`
- URL tanpa host yang valid: `"URL tidak valid. Contoh yang benar: https://contoh.com/login"`

Alamat IP dianggap valid. URL tanpa `http(s)://` juga diterima asalkan punya domain.
