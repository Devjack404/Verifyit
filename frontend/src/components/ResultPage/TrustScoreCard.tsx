import type { AnalyzeResult } from "../../types/analyze";
import { TAMPILAN, tingkatHasil } from "../../lib/putusan";
import { cn } from "../../lib/utils";

// Cincin skor: panjang lingkaran berwarna = peluang phishing.
// Ukurannya lebih kecil di HP supaya putusan dan saran muat di layar pertama.
export default function TrustScoreCard({ hasil }: { hasil: AnalyzeResult }) {
    const t = TAMPILAN[tingkatHasil(hasil)];
    const persen = Math.round(hasil.probability * 100);
    const r = 52;
    const keliling = 2 * Math.PI * r;

    return (
        <div className="relative h-24 w-24 shrink-0 sm:h-36 sm:w-36">
            <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
                <circle cx="60" cy="60" r={r} fill="none" stroke="#2a2a33" strokeWidth="12" />
                <circle
                    cx="60" cy="60" r={r} fill="none"
                    stroke={t.warnaCincin}
                    strokeWidth="12" strokeLinecap="round"
                    strokeDasharray={`${(persen / 100) * keliling} ${keliling}`}
                />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className={cn("text-2xl font-bold sm:text-4xl", t.warnaTeks)}>{persen}%</p>
                <p className="mt-0.5 text-[0.625rem] font-medium leading-tight text-ink-muted sm:text-xs">peluang<br className="sm:hidden" /> phishing</p>
            </div>
        </div>
    );
}
