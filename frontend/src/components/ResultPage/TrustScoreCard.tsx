import type { AnalyzeResult } from "../../types/analyze";

export default function TrustScoreCard({ hasil }: { hasil: AnalyzeResult }) {
    const phishing = hasil.label === "phishing";
    return (
        <div className={`flex flex-col border-13 rounded-full w-50 h-50 shrink-0 items-center justify-center ${phishing ? "border-red-500" : "border-green-500"}`}>
            <h3 className="text-5xl font-bold">{Math.round(hasil.probability * 100)}%</h3>
            <p className="text-center text-sm">PELUANG PHISHING</p>
        </div>
    );
}
