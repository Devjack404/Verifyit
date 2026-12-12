import DomainCard from "./DomainCard"
import TrustScoreCard from "./TrustScoreCard"
import AnalysisSummarryCard from "./AnalysisSummaryCard"

import { GlowingEffect } from "../ui/glowing-effect";
import type { AnalyzeResult } from "../../types/analyze";

type AnalysisSummaryProps = {
    hasil : AnalyzeResult;
    dateTime : string;
}

export default function AnalysisSummarryContainer ({ hasil, dateTime }: AnalysisSummaryProps){
    return (
        <div className="relative h-full w-full rounded-2xl border border-line bg-surface p-6 lg:p-10">
            <GlowingEffect disabled={false} glow={false} spread={40} proximity={64} inactiveZone={0.01} borderWidth={2} />
            <DomainCard url={hasil.url} dateTime={dateTime}/>

            <div className="mt-8 flex flex-col items-center gap-8 sm:flex-row sm:items-start">
                <TrustScoreCard hasil={hasil} />
                <div className="flex-1">
                    <AnalysisSummarryCard hasil={hasil} />
                </div>
            </div>
        </div>
    )
}
