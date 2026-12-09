import type { AnalyzeResult } from "../../types/analyze";

function hostDari(url: string) {
    try {
        return new URL(url.includes("//") ? url : "https://" + url).hostname;
    } catch {
        return "";
    }
}

export default function Notices({ hasil }: { hasil: AnalyzeResult }) {
    const tanpaWww = !hostDari(hasil.url).startsWith("www.");

    return (
        <div className="mt-8 space-y-4 text-left">
            {tanpaWww && (
                <div className="rounded-2xl border border-yellow-300 bg-yellow-50 p-5 text-yellow-900">
                    <p className="font-semibold">Peringatan: URL ini tidak diawali "www."</p>
                    <p className="mt-1 leading-7">
                        Dalam pengujian, model cenderung salah menandai domain asli tanpa "www." sebagai
                        phishing (contoh: <code>google.com</code> dinilai phishing, tetapi <code>www.google.com</code> aman).
                        Kemungkinan ini karena pola data latih, bukan karena isi domainnya. Jangan hanya
                        mengandalkan hasil ini; coba juga dengan awalan "www." dan periksa sumber lain.
                    </p>
                </div>
            )}

            <div className="rounded-2xl bg-gray-200 p-5 text-gray-700">
                <p className="font-semibold">Disclaimer</p>
                <p className="mt-1 leading-7">
                    Hasil ini hanyalah perkiraan model dan bisa salah, terutama untuk URL asli yang memiliki
                    path (misalnya <code>/login</code>). Model hanya membaca teks URL, tidak membuka
                    websitenya. Gunakan sebagai bahan pertimbangan, bukan kepastian.
                </p>
            </div>
        </div>
    );
}
