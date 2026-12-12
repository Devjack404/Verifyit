import type { AnalyzeResult } from "../../types/analyze";
import { featureName } from "../../constants/featureNames";

export default function AnalysisSummarryCard({ hasil }: { hasil: AnalyzeResult }) {
    const phishing = hasil.label === "phishing";
    // 3 fitur paling berpengaruh yang searah dengan keputusan model
    const alasan = hasil.shap
        .filter((s) => (phishing ? s.contribution > 0 : s.contribution < 0))
        .slice(0, 3)
        .map((s) => featureName(s.feature).toLowerCase().replace("tld", "TLD").replace(" url", " URL"));

    return (
        <>
            <div>
                <p className={`inline-block rounded-full px-4 py-1 text-base font-semibold ${phishing ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}>
                    {phishing ? "Phishing" : "Aman"}
                </p>
            </div>

            <div className="mt-4">
                <h3 className="text-lg font-semibold">Ringkasan Analisis</h3>
                <p className="mt-3 leading-7 text-gray-600">
                    Model memperkirakan peluang URL ini phishing sebesar{" "}
                    <b>{(hasil.probability * 100).toFixed(1)}%</b>, sehingga dinilai{" "}
                    <b>{phishing ? "phishing" : "aman"}</b> (ambang 50%).
                    {alasan.length > 0 && (
                        <> Faktor yang paling {phishing ? "mendorong ke phishing" : "mendorong ke aman"}:{" "}
                        {alasan.join(", ")}.</>
                    )}
                </p>
            </div>
        </>
    );
}
