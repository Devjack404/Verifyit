import { useState } from "react";
import type { AnalyzeResult } from "../../types/analyze";
import { FEATURE_INFO, featureName } from "../../constants/featureNames";
import { Tooltip } from "../ui/tooltip-card";
import { GlowBorder } from "../ui/glowing-effect";
import { angka, persen, poin } from "../../lib/format";
import { motion, useReducedMotion } from "motion/react";

// Awalnya hanya ciri paling berpengaruh yang ditampilkan, supaya mudah dibaca orang awam
const JUMLAH_AWAL = 5;

export default function ShapChart({ hasil }: { hasil: AnalyzeResult }) {
    const [semua, setSemua] = useState(false);
    const urut = [...hasil.shap].sort((a, b) => Math.abs(b.contribution) - Math.abs(a.contribution));
    const tampil = semua ? urut : urut.slice(0, JUMLAH_AWAL);
    const maks = Math.max(...urut.map((s) => Math.abs(s.contribution)), 0.0001);
    // Batang tumbuh dari garis tengah satu per satu, berurutan dari ciri paling berpengaruh
    const kurangiGerak = useReducedMotion();

    return (
        <section className="relative w-full rounded-2xl border border-line bg-surface p-5 text-left sm:p-8">
            <GlowBorder />
            <h2 className="text-2xl font-bold text-ink">Kenapa hasilnya begini?</h2>
            <p className="mt-3 max-w-3xl leading-7 text-ink-muted">
                Rata-rata URL punya peluang phishing <b>{persen(hasil.base_value)}</b>. Tiap ciri di bawah
                menaikkan atau menurunkan angka itu sampai menjadi <b>{persen(hasil.probability)}</b>.{" "}
                <b className="text-ink">1 poin = 1% peluang.</b>
            </p>

            {/* Keterangan arah, ditaruh di atas supaya terbaca sebelum grafik */}
            <div className="mt-5 flex justify-between text-sm sm:pl-60 sm:pr-24">
                <span className="font-medium text-safe">← ke aman</span>
                <span className="font-medium text-danger">ke phishing →</span>
            </div>

            <div id="daftar-ciri" className="mt-2 space-y-4 sm:space-y-3">
                {tampil.map((s, i) => {
                    const lebar = (Math.abs(s.contribution) / maks) * 50; // % dari lebar total
                    const phishing = s.contribution > 0;
                    const info = FEATURE_INFO[s.feature];
                    return (
                        <div
                            key={s.feature}
                            className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 sm:grid-cols-[14rem_1fr_5rem] sm:gap-x-4"
                        >
                            <Tooltip
                                content={
                                    <>
                                        {info?.hint ?? s.feature}
                                        <span className="mt-1 block text-ink-subtle">Nilai di URL ini: {angka(s.value, 2)}</span>
                                    </>
                                }
                                containerClassName="order-1 block cursor-help text-sm"
                            >
                                <div className="font-medium underline decoration-ink-subtle decoration-dotted underline-offset-4">{featureName(s.feature)}</div>
                            </Tooltip>

                            {/* garis tengah = 0; kanan = ke phishing, kiri = ke aman */}
                            <div className="relative order-3 col-span-2 h-5 rounded bg-surface-2 sm:order-2 sm:col-span-1">
                                <div className="absolute left-1/2 top-0 h-full w-px bg-ink-subtle" />
                                <motion.div
                                    className={`absolute top-0 h-full ${phishing ? "bg-danger-bar rounded-r" : "bg-safe-bar rounded-l"}`}
                                    style={{
                                        width: `${lebar}%`,
                                        left: phishing ? "50%" : `${50 - lebar}%`,
                                        transformOrigin: phishing ? "left" : "right",
                                    }}
                                    initial={kurangiGerak ? false : { scaleX: 0 }}
                                    whileInView={{ scaleX: 1 }}
                                    viewport={{ once: true, amount: 0.6 }}
                                    transition={{
                                        duration: 0.8,
                                        ease: [0.22, 1, 0.36, 1],
                                        // 5 batang pertama menunggu cincin skor mulai, lalu tumbuh satu per satu
                                        delay: i < JUMLAH_AWAL ? 0.6 + i * 0.12 : (i - JUMLAH_AWAL) * 0.08,
                                    }}
                                />
                            </div>

                            <div className={`order-2 text-right text-sm font-semibold sm:order-3 ${phishing ? "text-danger" : "text-safe"}`}>
                                {poin(s.contribution)} poin
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                {urut.length > JUMLAH_AWAL && (
                    <button
                        type="button"
                        onClick={() => setSemua(!semua)}
                        aria-expanded={semua}
                        aria-controls="daftar-ciri"
                        className="rounded-full border border-line px-4 py-2 text-sm font-medium text-ink hover:bg-surface-2"
                    >
                        {semua ? `Tampilkan ${JUMLAH_AWAL} teratas saja` : `Lihat semua ${urut.length} ciri`}
                    </button>
                )}
                <p className="text-xs text-ink-subtle">Ketuk atau arahkan kursor ke nama ciri untuk melihat artinya.</p>
            </div>
        </section>
    );
}
