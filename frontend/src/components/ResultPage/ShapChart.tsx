import type { AnalyzeResult } from "../../types/analyze";
import { FEATURE_INFO, featureName } from "../../constants/featureNames";

export default function ShapChart({ hasil }: { hasil: AnalyzeResult }) {
    const maks = Math.max(...hasil.shap.map((s) => Math.abs(s.contribution)), 0.0001);
    const pct = (x: number) => (x * 100).toFixed(1) + "%";

    return (
        <section className="w-full rounded-2xl bg-white p-6 text-left shadow-sm lg:p-8">
            <h2 className="text-2xl font-bold text-gray-900">Kenapa model memutuskan begini?</h2>
            <p className="mt-1 text-sm text-gray-500">Penjelasan per ciri dengan metode SHAP</p>
            <p className="mt-4 max-w-3xl text-gray-600 leading-7">
                Model mulai dari peluang phishing rata-rata <b>{pct(hasil.base_value)}</b>. Tiap fitur lalu
                menambah atau mengurangi peluang itu, sampai akhirnya menjadi <b>{pct(hasil.probability)}</b>.
                Batang <span className="font-semibold text-red-600">merah</span> mendorong ke phishing,
                batang <span className="font-semibold text-green-600">hijau</span> mendorong ke aman.
            </p>

            <div className="mt-6 space-y-4 sm:space-y-3">
                {hasil.shap.map((s) => {
                    const lebar = (Math.abs(s.contribution) / maks) * 50; // % dari lebar total
                    const phishing = s.contribution > 0;
                    return (
                        <div
                            key={s.feature}
                            title={FEATURE_INFO[s.feature]?.hint}
                            className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 sm:grid-cols-[14rem_1fr_5rem] sm:gap-x-4"
                        >
                            <div className="order-1 text-sm">
                                <div className="font-medium">{featureName(s.feature)}</div>
                                <div className="text-gray-500">nilai: {Number(s.value.toFixed(2))}</div>
                            </div>

                            {/* garis tengah = 0; kanan = ke phishing, kiri = ke aman */}
                            <div className="relative order-3 col-span-2 h-6 rounded bg-gray-100 sm:order-2 sm:col-span-1">
                                <div className="absolute left-1/2 top-0 h-full w-px bg-gray-400" />
                                <div
                                    className={`absolute top-0 h-full ${phishing ? "bg-red-500 rounded-r" : "bg-green-500 rounded-l"}`}
                                    style={{
                                        width: `${lebar}%`,
                                        left: phishing ? "50%" : `${50 - lebar}%`,
                                    }}
                                />
                            </div>

                            <div className={`order-2 text-right text-sm font-semibold sm:order-3 ${phishing ? "text-red-600" : "text-green-600"}`}>
                                {phishing ? "+" : ""}{(s.contribution * 100).toFixed(1)} poin
                            </div>
                        </div>
                    );
                })}
            </div>
            <div className="mt-4 flex justify-between text-xs text-gray-500 sm:pl-60 sm:pr-24">
                <span>← ke aman</span>
                <span>ke phishing →</span>
            </div>
            <p className="mt-4 text-xs text-gray-500">Arahkan kursor ke nama ciri untuk melihat artinya.</p>
        </section>
    );
}
