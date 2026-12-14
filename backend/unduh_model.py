"""Unduh model_final.joblib dari folder Google Drive ke folder backend/.

Jalankan (venv aktif, sudah `pip install -r requirements.txt`):
    python unduh_model.py
"""
import shutil
import sys
from pathlib import Path

URL_FOLDER = "https://drive.google.com/drive/folders/1FPGeHxd6D-ajaT30jf_qAe9mjW9YQPYK"
NAMA_MODEL = "model_final.joblib"

BACKEND = Path(__file__).resolve().parent
TUJUAN = BACKEND / NAMA_MODEL
SEMENTARA = BACKEND / "_unduhan_model"


def main():
    if TUJUAN.exists():
        print(f"Model sudah ada: {TUJUAN}")
        return

    try:
        import gdown
    except ImportError:
        sys.exit("gdown belum terpasang. Jalankan dulu: pip install gdown")

    print("Mengunduh folder model dari Google Drive (sekitar 125 MB)...")
    gdown.download_folder(URL_FOLDER, output=str(SEMENTARA), quiet=False)

    ketemu = list(SEMENTARA.rglob(NAMA_MODEL))
    if not ketemu:
        sys.exit(
            f"{NAMA_MODEL} tidak ada di hasil unduhan ({SEMENTARA}).\n"
            "Unduh manual dari Google Drive lalu taruh di folder backend/."
        )
    shutil.move(str(ketemu[0]), TUJUAN)
    shutil.rmtree(SEMENTARA, ignore_errors=True)
    print(f"Selesai. Model tersimpan di: {TUJUAN}")


if __name__ == "__main__":
    main()
