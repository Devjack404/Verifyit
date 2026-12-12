import type { AnalyzeResult } from "../../types/analyze";

// Ambil kontribusi SHAP (dalam poin) dan nilai sebuah fitur
function ambil(hasil: AnalyzeResult, fitur: string) {
    const s = hasil.shap.find((x) => x.feature === fitur);
    return { poin: (s?.contribution ?? 0) * 100, nilai: s?.value ?? 0 };
}

export default function Notices({ hasil }: { hasil: AnalyzeResult }) {
    const curiga = hasil.probability >= 0.25; // hanya tampil kalau hasilnya mengarah ke phishing
    const sub = ambil(hasil, "jml_subdomain");
    const angka = ambil(hasil, "jml_angka");

    const peringatSubdomain = curiga && sub.nilai > 0 && sub.poin >= 10;
    const peringatAngka = curiga && angka.nilai > 0 && angka.poin >= 10;

    if (!peringatSubdomain && !peringatAngka) return null;

    return (
        <div className="space-y-4 text-left">
            {peringatSubdomain && (
                <div className="rounded-2xl border border-yellow-300 bg-yellow-50 p-5 text-yellow-900">
                    <p className="font-semibold">Peringatan: subdomain ikut menaikkan risiko</p>
                    <p className="mt-1 leading-7">
                        Fitur <b>jumlah subdomain</b> menambah peluang phishing sebesar {sub.poin.toFixed(0)} poin.
                        Model belajar dari data latih yang URL aslinya hampir tidak punya subdomain selain
                        &quot;www.&quot; (yang sudah diabaikan), jadi situs asli dengan subdomain seperti{" "}
                        <code>mail.</code> atau <code>docs.</code> bisa ikut dinilai mencurigakan. Periksa
                        nama domain utamanya, jangan hanya percaya angka ini.
                    </p>
                </div>
            )}

            {peringatAngka && (
                <div className="rounded-2xl border border-yellow-300 bg-yellow-50 p-5 text-yellow-900">
                    <p className="font-semibold">Peringatan: angka di URL ikut menaikkan risiko</p>
                    <p className="mt-1 leading-7">
                        Fitur <b>jumlah angka</b> menambah peluang phishing sebesar {angka.poin.toFixed(0)} poin
                        (terhitung {angka.nilai} angka). Angka di path situs asli, misalnya{" "}
                        <code>/docs/3/</code> atau nomor artikel, bisa membuat model keliru.
                    </p>
                </div>
            )}

        </div>
    );
}


// Disclaimer ditaruh di bawah grafik supaya tidak memotong alur baca hasil
export function Disclaimer() {
    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-5 text-sm text-gray-600">
            <p className="font-semibold text-gray-800">Catatan penting</p>
            <p className="mt-1 leading-7">
                Hasil ini hanyalah perkiraan model dan bisa salah, terutama untuk URL asli yang memiliki
                path (misalnya <code>/login</code>) atau subdomain. Model hanya membaca teks URL, tidak
                membuka websitenya. Awalan &quot;www.&quot; diabaikan saat analisis. Gunakan hasil ini sebagai
                bahan pertimbangan, bukan kepastian.
            </p>
            <p className="mt-2 leading-7">
                URL yang Anda masukkan <b>tidak disimpan</b> dan tidak dikunjungi.
            </p>
        </div>
    );
}
