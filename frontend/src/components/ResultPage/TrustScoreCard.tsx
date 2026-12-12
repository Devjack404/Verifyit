import type { AnalyzeResult } from "../../types/analyze";
import { TAMPILAN, tingkatHasil } from "../../lib/putusan";
import { cn } from "../../lib/utils";
import { useEffect } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";

const DURASI_S = 1.6;
const TUNDA_S = 0.35; // mulai setelah halaman sempat muncul

// Cincin skor: panjang lingkaran berwarna = peluang phishing.
// Ukurannya lebih kecil di HP supaya putusan dan saran muat di layar pertama.
// Saat halaman dibuka, cincin terisi dari 0 dan angkanya menghitung naik (kecuali "kurangi animasi").
export default function TrustScoreCard({ hasil }: { hasil: AnalyzeResult }) {
    const t = TAMPILAN[tingkatHasil(hasil)];
    const persen = Math.round(hasil.probability * 100);
    const r = 52;
    const keliling = 2 * Math.PI * r;
    const kurangiGerak = useReducedMotion();
    // Satu nilai bergerak untuk cincin dan angka, supaya keduanya selalu sejalan
    const nilai = useMotionValue(kurangiGerak ? persen : 0);
    const dash = useTransform(nilai, (v) => `${(v / 100) * keliling} ${keliling}`);
    const angkaTampil = useTransform(nilai, (v) => `${Math.round(v)}%`);

    useEffect(() => {
        if (kurangiGerak) {
            nilai.set(persen);
            return;
        }
        nilai.set(0);
        const kontrol = animate(nilai, persen, { duration: DURASI_S, delay: TUNDA_S, ease: [0.22, 1, 0.36, 1] });
        return () => kontrol.stop();
    }, [persen, kurangiGerak, nilai]);

    return (
        <div className="relative h-24 w-24 shrink-0 sm:h-36 sm:w-36">
            <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
                <circle cx="60" cy="60" r={r} fill="none" stroke="#2a2a33" strokeWidth="12" />
                <motion.circle
                    cx="60" cy="60" r={r} fill="none"
                    stroke={t.warnaCincin}
                    strokeWidth="12" strokeLinecap="round"
                    style={{ strokeDasharray: dash }}
                />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className={cn("text-2xl font-bold tabular-nums sm:text-4xl", t.warnaTeks)}>
                    <span className="sr-only">{persen}%</span>
                    <motion.span aria-hidden="true">{angkaTampil}</motion.span>
                </p>
                <p className="mt-0.5 text-[0.625rem] font-medium leading-tight text-ink-muted sm:text-xs">peluang<br className="sm:hidden" /> phishing</p>
            </div>
        </div>
    );
}
