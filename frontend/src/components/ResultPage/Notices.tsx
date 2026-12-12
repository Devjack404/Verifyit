import { angka } from "../../lib/format";
import type { AnalyzeResult } from "../../types/analyze";

// Ambil kontribusi SHAP (dalam poin) dan nilai sebuah fitur
function ambil(hasil: AnalyzeResult, fitur: string) {
    const s = hasil.shap.find((x) => x.feature === fitur);
    return { poin: (s?.contribution ?? 0) * 100, nilai: s?.value ?? 0 };
}

export default function Notices({ hasil }: { hasil: AnalyzeResult }) {
    const curiga = hasil.probability >= 0.25; // hanya tampil kalau hasilnya mengarah ke phishing
    const sub = ambil(hasil, "jml_subdomain");
    const dataAngka = ambil(hasil, "jml_angka");

    const peringatSubdomain = curiga && sub.nilai > 0 && sub.poin >= 10;
    const peringatAngka = curiga && dataAngka.nilai > 0 && dataAngka.poin >= 10;

    if (!peringatSubdomain && !peringatAngka) return null;

    return (
        <div className="space-y-4 text-left">
            {peringatSubdomain && (
                <div className="rounded-2xl border border-warn-line bg-warn-tint p-5 text-warn-soft">
                    <p className="font-semibold">Subdomain ikut menaikkan skor</p>
                    <p className="mt-1 leading-7">
                        +{angka(sub.poin, 0)} poin dari subdomain. Situs asli seperti <code>mail.</code> atau{" "}
                        <code>docs.</code> sering ikut dicurigai. Periksa nama domain utamanya.
                    </p>
                </div>
            )}

            {peringatAngka && (
                <div className="rounded-2xl border border-warn-line bg-warn-tint p-5 text-warn-soft">
                    <p className="font-semibold">Angka di URL ikut menaikkan skor</p>
                    <p className="mt-1 leading-7">
                        +{angka(dataAngka.poin, 0)} poin dari {dataAngka.nilai} angka. Angka di path situs asli (misalnya{" "}
                        <code>/docs/3/</code>) bisa membuat model keliru.
                    </p>
                </div>
            )}

        </div>
    );
}


// Disclaimer ditaruh di bawah grafik supaya tidak memotong alur baca hasil
export function Disclaimer() {
    return (
        <div className="rounded-2xl border border-line bg-surface p-5 text-[0.9375rem] leading-6 text-ink-muted">
            <p className="font-semibold text-ink">Catatan penting</p>
            <p className="mt-1 leading-7">
                Ini perkiraan model dan bisa salah, terutama untuk URL dengan path (misalnya{" "}
                <code>/login</code>) atau subdomain. Hanya teks URL yang dibaca, awalan &quot;www.&quot; diabaikan.
            </p>
            <p className="mt-2 leading-7">URL tidak disimpan dan tidak dibuka.</p>
        </div>
    );
}
