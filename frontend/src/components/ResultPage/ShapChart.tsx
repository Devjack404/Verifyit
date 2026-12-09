import type { AnalyzeResult } from "../../types/analyze";
import { FEATURE_INFO, featureName } from "../../constants/featureNames";

export default function ShapChart({ hasil }: { hasil: AnalyzeResult }) {
    const maks = Math.max(...hasil.shap.map((s) => Math.abs(s.contribution)), 0.0001);
    const pct = (x: number) => (x * 100).toFixed(1) + "%";

    return (
        <div className="w-full mb-20 mt-5 rounded-2xl bg-white p-8 shadow-md text-left">
            <h3 className="text-lg font-semibold">Kenapa model memutuskan begini? (SHAP)</h3>
            <p className="mt-2 text-gray-600 leading-7">
                Model mulai dari peluang phishing rata-rata <b>{pct(hasil.base_value)}</b>. Tiap fitur lalu
                menambah atau mengurangi peluang itu, sampai akhirnya menjadi <b>{pct(hasil.probability)}</b>.
                Batang <span className="font-semibold text-red-600">merah</span> mendorong ke phishing,
                batang <span className="font-semibold text-green-600">hijau</span> mendorong ke aman.
            </p>

            <div className="mt-6 space-y-3">
                {hasil.shap.map((s) => {
                    const lebar = (Math.abs(s.contribution) / maks) * 50; // % dari lebar total
                    const phishing = s.contribution > 0;
                    return (
                        <div key={s.feature} className="flex items-center gap-4" title={FEATURE_INFO[s.feature]?.hint}>
                            <div className="w-56 shrink-0 text-sm">
                                <div className="font-medium">{featureName(s.feature)}</div>
                                <div className="text-gray-500">nilai: {Number(s.value.toFixed(2))}</div>
                            </div>

                            {/* garis tengah = 0; kanan = ke phishing, kiri = ke aman */}
                            <div className="relative h-6 flex-1 rounded bg-gray-100">
                                <div className="absolute left-1/2 top-0 h-full w-px bg-gray-400" />
                                <div
                                    className={`absolute top-0 h-full ${phishing ? "bg-red-500 rounded-r" : "bg-green-500 rounded-l"}`}
                                    style={{
                                        width: `${lebar}%`,
                                        left: phishing ? "50%" : `${50 - lebar}%`,
                                    }}
                                />
                            </div>

                            <div className={`w-20 shrink-0 text-right text-sm font-semibold ${phishing ? "text-red-600" : "text-green-600"}`}>
                                {phishing ? "+" : ""}{(s.contribution * 100).toFixed(1)} poin
                            </div>
                        </div>
                    );
                })}
            </div>
            <p className="mt-4 text-xs text-gray-500">Arahkan kursor ke nama fitur untuk melihat artinya.</p>
        </div>
    );
}
