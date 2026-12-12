// Ilustrasi beranda: contoh hasil nyata dari aplikasi (URL palsu "secure-login-paypal-verify.xyz",
// lihat screenshot ss13). Menunjukkan inti aplikasi: peluang phishing + alasan per fitur (SHAP).
const CONTOH = [
    { nama: "Keamanan akhiran domain (TLD)", poin: 60.9 },
    { nama: "Kata mencurigakan", poin: 9.0 },
    { nama: "Kelancaran susunan karakter", poin: 6.0 },
    { nama: "Jumlah tanda strip (-)", poin: 4.3 },
];

export default function HeroIllustration() {
    const maks = CONTOH[0].poin;
    return (
        <figure className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <figcaption className="text-xs text-gray-500">Contoh hasil analisis</figcaption>
            <div className="mt-2 flex items-baseline justify-between gap-4">
                <p className="truncate font-semibold text-gray-900">secure-login-paypal-verify.xyz</p>
                <p className="shrink-0 text-3xl font-bold text-red-600">98%</p>
            </div>
            <p className="text-right text-xs text-gray-500">peluang phishing</p>

            <ul className="mt-5 space-y-3">
                {CONTOH.map((c) => (
                    <li key={c.nama} className="text-sm">
                        <div className="flex justify-between gap-4">
                            <span className="text-gray-700">{c.nama}</span>
                            <span className="font-semibold text-red-600">+{c.poin.toFixed(1)}</span>
                        </div>
                        <div className="mt-1 h-2 rounded bg-gray-100">
                            <div className="h-2 rounded bg-red-500" style={{ width: `${(c.poin / maks) * 100}%` }} />
                        </div>
                    </li>
                ))}
            </ul>
            <p className="mt-4 text-xs text-gray-500">
                Batang merah = ciri yang mendorong ke phishing (poin persen).
            </p>
        </figure>
    );
}
