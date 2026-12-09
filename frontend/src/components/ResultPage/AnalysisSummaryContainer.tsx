import DomainCard from "./DomainCard"
import TrustScoreCard from "./TrustScoreCard"
import AnalysisSummarryCard from "./AnalysisSummaryCard"

import type { AnalyzeResult } from "../../types/analyze";

type AnalysisSummaryProps = {
    hasil : AnalyzeResult;
    dateTime : string;
}

export default function AnalysisSummarryContainer ({
    hasil, dateTime,
    }: AnalysisSummaryProps){
    return (
        <div className="w-full bg-gray-50 p-10 rounded-2xl ">
            <DomainCard url={hasil.url} dateTime={dateTime}/>

            <div className="flex items-start gap-15 mt-10">
                <TrustScoreCard hasil={hasil} />

                <div className="flex-1">
                    <AnalysisSummarryCard hasil={hasil} />
                </div>
            </div>
        </div>
    )
}