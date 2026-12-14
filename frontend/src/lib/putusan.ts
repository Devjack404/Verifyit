import type { AnalyzeResult } from "../types/analyze";

// Cara MENAMPILKAN hasil ke pengguna. Model dan ambangnya (50%) tidak berubah:
// label "phishing"/"legitimate" tetap dari backend. Zona "cek" hanya menandai bahwa
// peluangnya dekat ambang sehingga model sebenarnya ragu.
export const ZONA_RAGU = { bawah: 0.4, atas: 0.6 };

export type Tingkat = "phishing" | "cek" | "aman";

export function tingkatHasil(hasil: AnalyzeResult): Tingkat {
    const p = hasil.probability;
    if (p >= ZONA_RAGU.bawah && p < ZONA_RAGU.atas) return "cek";
    return hasil.label === "phishing" ? "phishing" : "aman";
}

// Teks dan warna per tingkat, dipakai di kartu ringkasan, cincin skor, dan saran
export const TAMPILAN: Record<Tingkat, {
    judul: string;
    warnaTeks: string;
    warnaCincin: string;
    latar: string;
    saran: string[];
}> = {
    phishing: {
        judul: "Kemungkinan besar phishing",
        warnaTeks: "text-danger",
        warnaCincin: "#ef4444",
        latar: "border-danger-bar bg-danger-tint text-danger-soft",
        saran: [
            "Jangan isi kata sandi atau data pribadi di sini.",
            "Jangan klik tautan dari pesan tak dikenal.",
            "Buka situs resmi dengan mengetik alamatnya sendiri.",
        ],
    },
    cek: {
        judul: "Perlu dicek",
        warnaTeks: "text-warn",
        warnaCincin: "#f59e0b",
        latar: "border-warn-bar bg-warn-tint text-warn-soft",
        saran: [
            "Model ragu. Jangan langsung percaya, tapi juga jangan langsung panik.",
            "Pastikan nama domain utamanya benar, misalnya python.org pada docs.python.org.",
            "Kalau diminta login, buka situs resminya dengan mengetik alamatnya sendiri.",
        ],
    },
    aman: {
        judul: "Kemungkinan aman",
        warnaTeks: "text-safe",
        warnaCincin: "#22c55e",
        latar: "border-safe-bar bg-safe-tint text-safe-soft",
        saran: [
            "Tidak ada tanda kuat phishing, tapi bukan jaminan.",
            "Tetap cek ejaan alamatnya.",
            "Pakai kata sandi unik dan aktifkan 2FA.",
        ],
    },
};
