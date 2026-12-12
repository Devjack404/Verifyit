import DomainCard from "./DomainCard"
import TrustScoreCard from "./TrustScoreCard"
import AnalysisSummarryCard from "./AnalysisSummaryCard"

import { GlowBorder } from "../ui/glowing-effect";
import type { AnalyzeResult } from "../../types/analyze";
import { TAMPILAN, tingkatHasil } from "../../lib/putusan";
import { cn } from "../../lib/utils";
import { useReducedMotion } from "motion/react";

type AnalysisSummaryProps = {
    hasil : AnalyzeResult;
    dateTime : string;
}

// Kartu utama: putusan sebagai judul (yang paling ingin diketahui), lalu skor, domain, ringkasan, aksi.
export default function AnalysisSummarryContainer ({ hasil, dateTime }: AnalysisSummaryProps){
    const t = TAMPILAN[tingkatHasil(hasil)];
    const kurangiGerak = useReducedMotion();

    // Ke kotak "Cek URL lain" di bawah dan langsung fokus ke inputnya
    const keCekLain = () => {
        const input = document.getElementById("url-input-hasil");
        input?.scrollIntoView({ behavior: kurangiGerak ? "auto" : "smooth", block: "center" });
        input?.focus({ preventScroll: true });
    };

    return (
        <div className="relative h-full w-full rounded-2xl border border-line bg-surface p-5 sm:p-8">
            <GlowBorder />
            <div className="flex items-center gap-4 sm:gap-6">
                <TrustScoreCard hasil={hasil} />
                <div className="min-w-0 flex-1">
                    <h1 className={cn("text-2xl font-bold leading-tight sm:text-3xl", t.warnaTeks)}>{t.judul}</h1>
                    <div className="mt-2">
                        <DomainCard url={hasil.url} dateTime={dateTime} />
                    </div>
                </div>
            </div>

            <div className="mt-5 border-t border-line pt-5">
                <AnalysisSummarryCard hasil={hasil} />
                <button
                    type="button"
                    onClick={keCekLain}
                    className="mt-4 rounded-full border border-line px-5 py-2 text-sm font-medium text-ink hover:bg-surface-2"
                >
                    Cek URL lain
                </button>
            </div>
        </div>
    )
}
