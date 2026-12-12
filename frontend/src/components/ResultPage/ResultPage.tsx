import AnalysisSummarryContainer from "./AnalysisSummaryContainer";
import AdviceContainer from "./AdviceContainer";
import ShapChart from "./ShapChart";
import Notices, { Disclaimer } from "./Notices";
import UrlChecker from "./UrlChecker";
import AboutSecurityContainer from "./AboutSecurityContainer";

import type { AnalyzeResult } from "../../types/analyze";

type ResultPageProps = {
    hasil : AnalyzeResult;
    dateTime : string;
}

// Urutan baca: skor dan ringkasan, peringatan, alasan (SHAP), catatan, lalu langkah berikutnya
export default function ResultPage ({hasil, dateTime}: ResultPageProps){
    return (
        <div className="w-full max-w-7xl space-y-8 pb-20 pt-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
                <AnalysisSummarryContainer hasil={hasil} dateTime={dateTime} />
                <AdviceContainer hasil={hasil} />
            </div>

            <Notices hasil={hasil} />

            <ShapChart hasil={hasil} />

            <Disclaimer />

            <div className="pt-8">
                <UrlChecker />
            </div>

            <section className="pt-8">
                <h2 className="mb-6 text-2xl font-bold text-gray-900">Pelajari lebih lanjut</h2>
                <AboutSecurityContainer />
            </section>
        </div>
    );
}
