import AnalysisSummarryContainer from "./AnalysisSummaryContainer";
import AdviceContainer from "./AdviceContainer";
import ShapChart from "./ShapChart";
import Notices, { Disclaimer } from "./Notices";
import UrlChecker from "./UrlChecker";

import type { AnalyzeResult } from "../../types/analyze";

type ResultPageProps = {
    hasil : AnalyzeResult;
    dateTime : string;
}

// Urutan baca: putusan dan skor, saran, peringatan, alasan (SHAP), catatan singkat, lalu cek URL lain.
// (Tiga kartu "Pelajari lebih lanjut" diganti satu tautan di catatan, karena semuanya menuju halaman Tentang.)
export default function ResultPage ({hasil, dateTime}: ResultPageProps){
    return (
        <div className="w-full max-w-7xl space-y-5 pb-16 pt-4 sm:space-y-6 sm:pt-8">
            <div className="grid gap-5 sm:gap-6 lg:grid-cols-[1fr_22rem]">
                <AnalysisSummarryContainer hasil={hasil} dateTime={dateTime} />
                <AdviceContainer hasil={hasil} />
            </div>

            <Notices hasil={hasil} />

            <ShapChart hasil={hasil} />

            <Disclaimer />

            <UrlChecker />
        </div>
    );
}
