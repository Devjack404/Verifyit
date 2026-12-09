"""Backend VerifyIt XAI (FastAPI).

Alur: URL -> 11 fitur -> RandomForest (peluang phishing) -> SHAP (alasan per fitur).
Jalankan dari folder backend/:  uvicorn main:app --reload --port 8000
"""
import ipaddress
import re
from contextlib import asynccontextmanager
from urllib.parse import urlparse

import joblib
import shap
import tldextract
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

import features  # noqa: F401  (dibutuhkan joblib untuk membuka PembuatFitur)

AMBANG = 0.5  # peluang >= 0.5 -> phishing
KELAS_PHISHING = 1

state = {}


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Dimuat SEKALI saat server start
    paket = joblib.load("model_final.joblib")
    state["model"] = paket["model"]
    state["pembuat"] = paket["pembuat"]
    state["explainer"] = shap.TreeExplainer(paket["model"])
    yield
    state.clear()


app = FastAPI(title="VerifyIt XAI", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class PermintaanAnalisis(BaseModel):
    url: str


def url_valid(url: str) -> bool:
    """Cek sederhana: ada host yang berupa domain (punya TLD) atau alamat IP."""
    host = urlparse(url if "//" in url else "//" + url).hostname
    if not host:
        return False
    try:
        ipaddress.ip_address(host)
        return True
    except ValueError:
        pass
    e = tldextract.extract(host)
    return bool(e.domain and e.suffix)


def normalkan(url: str) -> str:
    """Samakan bentuk URL dengan data latih: ada skema, dan 'www.' di awal dibuang
    (features.py hanya membuang 'www.' kalau ada http(s):// dan huruf kecil)."""
    if "//" not in url:
        url = "https://" + url
    return re.sub(r"^(https?://)www\.", r"\1", url, flags=re.IGNORECASE)


def ambil_kelas_1(nilai):
    """SHAP bentuknya beda tiap versi: list per kelas, atau array (n, fitur, kelas)."""
    if isinstance(nilai, list):
        return nilai[KELAS_PHISHING][0]
    if nilai.ndim == 3:
        return nilai[0, :, KELAS_PHISHING]
    return nilai[0]


@app.get("/api/health")
def health():
    return {"status": "OK"}


@app.post("/api/analyze")
def analyze(req: PermintaanAnalisis):
    url = req.url.strip()
    if not url:
        raise HTTPException(status_code=400, detail="URL tidak boleh kosong.")
    if not url_valid(url):
        raise HTTPException(
            status_code=400,
            detail="URL tidak valid. Contoh yang benar: https://contoh.com/login",
        )

    X = state["pembuat"].transform([normalkan(url)])
    peluang = float(state["model"].predict_proba(X)[0, KELAS_PHISHING])

    sv = ambil_kelas_1(state["explainer"].shap_values(X))
    ev = state["explainer"].expected_value
    base_value = float(ev[KELAS_PHISHING] if hasattr(ev, "__len__") else ev)

    shap_list = [
        {"feature": nama, "value": float(X.iloc[0][nama]), "contribution": float(c)}
        for nama, c in zip(X.columns, sv)
    ]
    shap_list.sort(key=lambda d: abs(d["contribution"]), reverse=True)

    return {
        "url": url,
        "label": "phishing" if peluang >= AMBANG else "legitimate",
        "probability": peluang,
        "base_value": base_value,
        "shap": shap_list,
    }
