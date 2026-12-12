import DomainCard from "./DomainCard"
import TrustScoreCard from "./TrustScoreCard"
import AnalysisSummarryCard from "./AnalysisSummaryCard"

import type { AnalyzeResult } from "../../types/analyze";

type AnalysisSummaryProps = {
    hasil : AnalyzeResult;
    dateTime : string;
}

export default function AnalysisSummarryContainer ({ hasil, dateTime }: AnalysisSummaryProps){
    return (
        <div className="h-full w-full rounded-2xl bg-surface p-6 border border-line lg:p-10">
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
