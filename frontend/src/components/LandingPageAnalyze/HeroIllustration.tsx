import { useState, type ReactNode } from "react";
import { cn } from "../../lib/utils";
import { poin } from "../../lib/format";

// Ilustrasi beranda: hasil NYATA model untuk URL palsu "secure-login-paypal-verify.xyz"
// (peluang 0,98; rata-rata 0,074; kontribusi SHAP dari POST /api/analyze, sama dengan ss13).
// Bagian URL yang memicu tiap ciri ditandai langsung di teks URL, lalu dihubungkan ke alasannya.

type Kunci = "tld" | "kata" | "susunan" | "strip";

const ALASAN: { kunci: Kunci; nama: string; bagian: string; kontribusi: number }[] = [
    { kunci: "tld", nama: "Keamanan akhiran domain (TLD)", bagian: "akhiran .xyz jarang dipakai situs aman", kontribusi: 0.609 },
    { kunci: "kata", nama: "Kata mencurigakan", bagian: "ada secure, login, paypal, verify", kontribusi: 0.09 },
    { kunci: "susunan", nama: "Kelancaran susunan karakter", bagian: "dibaca dari seluruh nama domain", kontribusi: 0.06 },
    { kunci: "strip", nama: "Jumlah tanda strip (-)", bagian: "ada 3 tanda strip", kontribusi: 0.043 },
];

// Gaya penanda di teks URL; contoh kecilnya dipakai lagi di daftar alasan
const PENANDA: Record<Kunci, string> = {
    tld: "rounded-[3px] bg-danger-bar/25 px-0.5 text-danger",
    kata: "underline decoration-danger-soft decoration-2 underline-offset-[7px]",
    strip: "px-[2px] font-bold text-danger",
    susunan: "underline decoration-1 underline-offset-[14px]",
};

export default function HeroIllustration() {
    const [aktif, setAktif] = useState<Kunci | null>(null);

    // Satu potongan URL; meredup kalau ciri lain sedang disorot
    const potong = (k: Exclude<Kunci, "susunan">, isi: ReactNode, key?: string) => (
        <span
            key={key}
            className={cn(
                PENANDA[k],
                "transition-opacity duration-300",
                aktif && aktif !== k && aktif !== "susunan" && "opacity-35"
            )}
            onMouseEnter={() => setAktif(k)}
        >
            {isi}
        </span>
    );

    return (
        <figure className="overflow-hidden rounded-2xl border border-line bg-surface/95 text-left">
            {/* Putusan, sama seperti di halaman hasil */}
            <div className="flex items-center gap-3 px-6 pt-6">
                <svg viewBox="0 0 40 40" className="h-11 w-11 shrink-0 -rotate-90" aria-hidden="true">
                    <circle cx="20" cy="20" r="16" fill="none" stroke="#2a2a33" strokeWidth="5" />
                    <circle cx="20" cy="20" r="16" fill="none" stroke="#ef4444" strokeWidth="5" strokeLinecap="round"
                        strokeDasharray={`${0.98 * 2 * Math.PI * 16} ${2 * Math.PI * 16}`} />
                </svg>
                <div className="min-w-0">
                    <p className="font-semibold leading-tight text-danger">Kemungkinan besar phishing</p>
                    <p className="text-sm text-ink-muted"><span className="font-semibold tabular-nums text-ink">98%</span> peluang phishing</p>
                </div>
            </div>

            {/* URL yang dianalisis, dengan bagian pemicu ditandai di tempatnya */}
            <div className="px-6 pb-6 pt-5">
                <p className="text-xs text-ink-subtle">https://</p>
                <p
                    className={cn(
                        "mt-1 break-words text-[1.35rem] font-semibold leading-[2.4rem] tracking-tight text-ink sm:text-[1.6rem]",
                        PENANDA.susunan,
                        "transition-[text-decoration-color] duration-300",
                        aktif === "susunan" ? "decoration-ink-muted" : "decoration-transparent"
                    )}
                    onMouseLeave={() => setAktif(null)}
                >
                    {potong("kata", "secure")}{potong("strip", "-")}{potong("kata", "login")}{potong("strip", "-")}
                    {potong("kata", "paypal")}{potong("strip", "-")}{potong("kata", "verify")}{potong("tld", ".xyz")}
                </p>
            </div>

            {/* Alasan: tiap baris menunjuk ke penandanya di URL (arahkan kursor atau fokus) */}
            <ul className="border-t border-line">
                {ALASAN.map((a) => (
                    <li
                        key={a.kunci}
                        tabIndex={0}
                        onMouseEnter={() => setAktif(a.kunci)}
                        onMouseLeave={() => setAktif(null)}
                        onFocus={() => setAktif(a.kunci)}
                        onBlur={() => setAktif(null)}
                        className={cn(
                            "grid cursor-default grid-cols-[3.25rem_1fr_auto] items-baseline gap-x-3 border-b border-line/60 px-6 py-3 outline-none transition-colors duration-300 last:border-b-0 focus-visible:bg-surface-2",
                            aktif === a.kunci && "bg-surface-2"
                        )}
                    >
                        <span className="text-sm font-semibold text-ink" aria-hidden="true">
                            {a.kunci === "tld" && <span className={PENANDA.tld}>.xyz</span>}
                            {a.kunci === "kata" && <span className={PENANDA.kata}>login</span>}
                            {a.kunci === "strip" && <span className={cn(PENANDA.strip, "tracking-[0.2em]")}>- - -</span>}
                            {a.kunci === "susunan" && <span className="underline decoration-ink-muted decoration-1 underline-offset-[6px]">a–z</span>}
                        </span>
                        <span className="min-w-0">
                            <span className="block text-sm font-medium text-ink">{a.nama}</span>
                            <span className="block text-xs text-ink-subtle">{a.bagian}</span>
                        </span>
                        <span className="text-sm font-semibold tabular-nums text-danger">{poin(a.kontribusi)}</span>
                    </li>
                ))}
            </ul>

            <figcaption className="border-t border-line bg-bg/40 px-6 py-3 text-xs leading-5 text-ink-subtle">
                Hasil asli model. Dari rata-rata <span className="text-ink-muted">7,4%</span>, tiap ciri menambah poin
                sampai <span className="text-danger">98%</span>.
            </figcaption>
        </figure>
    );
}
