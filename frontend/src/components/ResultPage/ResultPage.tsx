import AnalysisSummarryContainer from "./AnalysisSummaryContainer";
import AdviceContainer from "./AdviceContainer";
import ShapChart from "./ShapChart";
import Notices from "./Notices";
import UrlChecker from "./UrlChecker";
import AboutSecurityContainer from "./AboutSecurityContainer";

import type { AnalyzeResult } from "../../types/analyze";

type ResultPageProps = {
    hasil : AnalyzeResult;
    dateTime : string;
}


export default function ResultPage ({hasil, dateTime}: ResultPageProps){
    return (
        <div className="w-full max-w-7xl">
            {/* Analysis Summary Container */}
            <div className="w-full gap-10 flex pt-10 items-stretch">

                {/* left container  */}
                <div className="flex-1">
                    <AnalysisSummarryContainer hasil={hasil} dateTime={dateTime} />
                </div>

                {/* Right Container */}
                <div className="flex w-96 shrink-0">
                    <AdviceContainer hasil={hasil} />
                </div>

            </div>

            {/* Analysis Indicator Container */}

            <Notices hasil={hasil} />

            <h2 className="font-bold mt-15 text-2xl">Analysis Indicator</h2>
            <div className="text-left">
                <ShapChart hasil={hasil} />
            </div>

            <div>
                <UrlChecker /> 
            </div>
            
            <h2 className="mt-20 font-bold text-2xl">Learn More About Security</h2>
            <div className="mt-10">
                <AboutSecurityContainer />     
            </div>        
        </div>
    );
}