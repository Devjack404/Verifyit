import type { AnalyzeResult } from "../../types/analyze";

// Cincin skor: panjang lingkaran berwarna = peluang phishing
export default function TrustScoreCard({ hasil }: { hasil: AnalyzeResult }) {
    const phishing = hasil.label === "phishing";
    const persen = Math.round(hasil.probability * 100);
    const r = 52;
    const keliling = 2 * Math.PI * r;

    return (
        <div className="relative h-48 w-48 shrink-0">
            <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
                <circle cx="60" cy="60" r={r} fill="none" stroke="#e5e7eb" strokeWidth="12" />
                <circle
                    cx="60" cy="60" r={r} fill="none"
                    stroke={phishing ? "#dc2626" : "#16a34a"}
                    strokeWidth="12" strokeLinecap="round"
                    strokeDasharray={`${(persen / 100) * keliling} ${keliling}`}
                />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className={`text-5xl font-bold ${phishing ? "text-red-700" : "text-green-700"}`}>{persen}%</p>
                <p className="mt-1 text-xs font-medium text-gray-600">peluang phishing</p>
            </div>
        </div>
    );
}
