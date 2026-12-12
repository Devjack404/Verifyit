import { poin } from "../../lib/format";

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
        <figure className="rounded-2xl border border-line bg-surface p-6">
            <figcaption className="text-xs text-ink-subtle">Contoh hasil analisis</figcaption>
            <div className="mt-2 flex items-baseline justify-between gap-4">
                <p className="truncate font-semibold text-ink">secure-login-paypal-verify.xyz</p>
                <p className="shrink-0 text-3xl font-bold text-danger">98%</p>
            </div>
            <p className="text-right text-xs text-ink-subtle">peluang phishing</p>

            <ul className="mt-5 space-y-3">
                {CONTOH.map((c) => (
                    <li key={c.nama} className="text-sm">
                        <div className="flex justify-between gap-4">
                            <span className="text-ink-muted">{c.nama}</span>
                            <span className="font-semibold text-danger">{poin(c.poin / 100)}</span>
                        </div>
                        <div className="mt-1 h-2 rounded bg-surface-2">
                            <div className="h-2 rounded bg-danger-bar" style={{ width: `${(c.poin / maks) * 100}%` }} />
                        </div>
                    </li>
                ))}
            </ul>
            <p className="mt-4 text-xs text-ink-subtle">
                Merah = mendorong ke phishing.
            </p>
        </figure>
    );
}
