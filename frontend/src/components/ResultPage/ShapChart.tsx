import type { AnalyzeResult } from "../../types/analyze";
import { FEATURE_INFO, featureName } from "../../constants/featureNames";
import { Tooltip } from "../ui/tooltip-card";
import { GlowBorder } from "../ui/glowing-effect";

export default function ShapChart({ hasil }: { hasil: AnalyzeResult }) {
    const maks = Math.max(...hasil.shap.map((s) => Math.abs(s.contribution)), 0.0001);
    const pct = (x: number) => (x * 100).toFixed(1) + "%";

    return (
        <section className="relative w-full rounded-2xl border border-line bg-surface p-6 text-left lg:p-8">
            <GlowBorder />
            <h2 className="text-2xl font-bold text-ink">Kenapa model memutuskan begini?</h2>
            <p className="mt-1 text-sm text-ink-subtle">Penjelasan per ciri dengan metode SHAP</p>
            <p className="mt-4 max-w-3xl text-ink-muted leading-7">
                Model mulai dari peluang phishing rata-rata <b>{pct(hasil.base_value)}</b>. Tiap fitur lalu
                menambah atau mengurangi peluang itu, sampai akhirnya menjadi <b>{pct(hasil.probability)}</b>.
                Batang <span className="font-semibold text-danger">merah</span> mendorong ke phishing,
                batang <span className="font-semibold text-safe">hijau</span> mendorong ke aman.
            </p>

            <div className="mt-6 space-y-4 sm:space-y-3">
                {hasil.shap.map((s) => {
                    const lebar = (Math.abs(s.contribution) / maks) * 50; // % dari lebar total
                    const phishing = s.contribution > 0;
                    return (
                        <div
                            key={s.feature}
                            className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 sm:grid-cols-[14rem_1fr_5rem] sm:gap-x-4"
                        >
                            <Tooltip
                                content={FEATURE_INFO[s.feature]?.hint ?? s.feature}
                                containerClassName="order-1 block cursor-help text-sm"
                            >
                                <div className="font-medium underline decoration-ink-subtle decoration-dotted underline-offset-4">{featureName(s.feature)}</div>
                                <div className="text-ink-subtle">nilai: {Number(s.value.toFixed(2))}</div>
                            </Tooltip>

                            {/* garis tengah = 0; kanan = ke phishing, kiri = ke aman */}
                            <div className="relative order-3 col-span-2 h-6 rounded bg-surface-2 sm:order-2 sm:col-span-1">
                                <div className="absolute left-1/2 top-0 h-full w-px bg-ink-subtle" />
                                <div
                                    className={`absolute top-0 h-full ${phishing ? "bg-danger-bar rounded-r" : "bg-safe-bar rounded-l"}`}
                                    style={{
                                        width: `${lebar}%`,
                                        left: phishing ? "50%" : `${50 - lebar}%`,
                                    }}
                                />
                            </div>

                            <div className={`order-2 text-right text-sm font-semibold sm:order-3 ${phishing ? "text-danger" : "text-safe"}`}>
                                {phishing ? "+" : ""}{(s.contribution * 100).toFixed(1)} poin
                            </div>
                        </div>
                    );
                })}
            </div>
            <div className="mt-4 flex justify-between text-xs text-ink-subtle sm:pl-60 sm:pr-24">
                <span>← ke aman</span>
                <span>ke phishing →</span>
            </div>
            <p className="mt-4 text-xs text-ink-subtle">Arahkan kursor atau ketuk nama ciri untuk melihat artinya.</p>
        </section>
    );
}
