import { Fragment, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { FEATURE_INFO } from "../constants/featureNames";
import { DotBackground } from "../components/ui/dot-background";
import { GlowBorder } from "../components/ui/glowing-effect";
import { BarsIcon, CpuIcon, LinkIcon, ListCheckIcon, LockIcon } from "../components/icons/Icons";
import { cn } from "../lib/utils";

// Kartu dasar untuk layout bento. Padding sengaja lebih rapat (p-6) supaya halaman tidak boros gulir.
function Kartu({ title, icon, className, children }: { title: string; icon?: ReactNode; className?: string; children: ReactNode }) {
    return (
        <section className={cn("relative rounded-2xl border border-line bg-surface p-6 text-left", className)}>
            <GlowBorder />
            <h2 className="flex items-center gap-2 text-xl font-bold text-ink">
                {icon && <span className="text-accent-text">{icon}</span>}
                {title}
            </h2>
            <div className="mt-3 space-y-3 leading-7 text-ink-muted">{children}</div>
        </section>
    );
}

// Alur kerja: dari teks URL sampai penjelasan SHAP
const LANGKAH = [
    { icon: <LinkIcon />, judul: "Teks URL", isi: "Alamat yang Anda tempel. Website tidak dibuka." },
    { icon: <ListCheckIcon />, judul: "11 ciri", isi: "Teks URL diubah menjadi 11 angka (ciri)." },
    { icon: <CpuIcon />, judul: "Random Forest", isi: "Menghitung peluang phishing. Mulai 50% = phishing." },
    { icon: <BarsIcon />, judul: "SHAP", isi: "Menunjukkan ciri mana yang paling berpengaruh." },
];

// Fakta resmi model (CLAUDE.md bagian 8). Jangan diubah tanpa evaluasi ulang.
const ANGKA = [
    { nilai: "235.370", label: "URL setelah 425 duplikat dihapus" },
    { nilai: "11", label: "ciri dari teks URL" },
    { nilai: "0,518", label: "F1 phishing (± 0,021)" },
    { nilai: "0,427", label: "recall: ±4 dari 10 phishing tertangkap" },
];

export default function AboutPage() {
    return (
        <div className="flex flex-1 justify-center px-4 pb-16 sm:px-6">
            <div className="w-full max-w-6xl">
                {/* Hero pendek */}
                <DotBackground className="py-6">
                    <h1 className="text-center text-4xl font-bold lg:text-5xl">Tentang VerifyIt XAI</h1>
                    <p className="mt-3 text-center text-lg text-ink-muted">
                        Pendeteksi URL phishing yang menjelaskan alasannya. Proyek mata kuliah Data Mining.
                    </p>
                </DotBackground>

                {/* Cara kerja: 4 langkah mendatar (bertumpuk di HP) */}
                <section aria-labelledby="judul-cara-kerja" className="mt-6">
                    <h2 id="judul-cara-kerja" className="sr-only">Cara kerja</h2>
                    <ol className="grid grid-cols-2 items-stretch gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
                        {LANGKAH.map((l, i) => (
                            <Fragment key={l.judul}>
                                {i > 0 && (
                                    <li aria-hidden="true" className="hidden items-center justify-center text-ink-subtle md:flex">
                                        →
                                    </li>
                                )}
                                <li className="relative rounded-2xl border border-line bg-surface p-4 sm:p-5">
                                    <GlowBorder />
                                    <div className="flex items-center gap-2 sm:gap-3">
                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-surface-2 text-accent-text">
                                            {l.icon}
                                        </span>
                                        <h3 className="text-[0.9375rem] font-semibold leading-tight text-ink sm:text-base">
                                            <span className="text-ink-subtle">{i + 1}.</span> {l.judul}
                                        </h3>
                                    </div>
                                    <p className="mt-2 text-sm leading-6 text-ink-muted sm:mt-3 sm:text-[0.9375rem]">{l.isi}</p>
                                </li>
                            </Fragment>
                        ))}
                    </ol>
                </section>

                {/* Strip angka model */}
                <section aria-label="Model dalam angka" className="relative mt-4 rounded-2xl border border-line">
                    <GlowBorder />
                    {/* gap-px + latar garis = garis pemisah tipis antar angka */}
                    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-line md:grid-cols-4">
                        {ANGKA.map((a) => (
                            <div key={a.label} className="bg-surface px-5 py-4 sm:px-6 sm:py-5">
                                <dt className="text-3xl font-bold text-accent-text lg:text-4xl">{a.nilai}</dt>
                                <dd className="mt-1 text-sm leading-5 text-ink-muted">{a.label}</dd>
                            </div>
                        ))}
                    </dl>
                </section>

                {/* Privasi: cukup satu baris */}
                <section aria-label="Privasi" className="relative mt-4 flex items-start gap-3 rounded-2xl border border-line bg-surface px-5 py-4 sm:items-center sm:px-6">
                    <GlowBorder />
                    <span className="mt-0.5 text-accent-text sm:mt-0"><LockIcon /></span>
                    <p className="leading-7 text-ink-muted">
                        <b className="text-ink">Privasi:</b> URL tidak disimpan dan tidak dibuka. Server hanya
                        menghitung lalu mengirim hasilnya.
                    </p>
                </section>

                {/* Bento: ukuran kartu bervariasi */}
                <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
                    <Kartu title="Model dan dataset" className="lg:col-span-2">
                        <p>
                            Dataset <b>PhiUSIIL</b>: 235.795 baris, menjadi <b>235.370</b> setelah 425 duplikat
                            dihapus. Model: Random Forest, 100 pohon. Hasil (split per domain, tanpa "www.", rata-rata
                            5 percobaan, ambang 0,5): <b>F1 phishing 0,518 ± 0,021</b>, <b>recall 0,427</b>.
                        </p>
                        <p>
                            Kenapa skornya tidak tinggi? Di dataset ini semua URL asli berbentuk{" "}
                            <code>https://domain</code> tanpa path, sehingga model bisa "curang" dari bentuk URL saja
                            (skor ~0,99). Data lalu dibagi per <b>domain</b> dan diuji pada format yang setara, jadi
                            skornya lebih rendah tapi jujur.
                        </p>
                    </Kartu>

                    <Kartu title="Apa itu SHAP?">
                        <p>
                            SHAP memecah keputusan model per ciri. Dari peluang rata-rata, tiap ciri menambah atau
                            mengurangi sampai jadi peluang akhir.
                        </p>
                        {/* Contoh kecil cara membaca batang */}
                        <div aria-hidden="true" className="space-y-2 rounded-xl bg-surface-2 p-3">
                            <div className="relative h-3 rounded bg-bg">
                                <div className="absolute left-1/2 top-0 h-full w-1/3 rounded-r bg-danger-bar" />
                            </div>
                            <div className="relative h-3 rounded bg-bg">
                                <div className="absolute right-1/2 top-0 h-full w-1/5 rounded-l bg-safe-bar" />
                            </div>
                        </div>
                        <p>
                            Batang <span className="font-semibold text-danger">merah</span> ke phishing,{" "}
                            <span className="font-semibold text-safe">hijau</span> ke aman. Makin panjang, makin besar
                            pengaruhnya.
                        </p>
                    </Kartu>

                    <Kartu title="11 ciri yang dibaca" className="lg:col-span-3">
                        <dl className="grid gap-x-6 gap-y-2 text-[0.9375rem] leading-6 sm:grid-cols-2 lg:grid-cols-3">
                            {Object.values(FEATURE_INFO).map((f) => (
                                <div key={f.name}>
                                    <dt className="inline font-semibold text-ink">{f.name}</dt>
                                    <dd className="inline">: {f.hint}</dd>
                                </div>
                            ))}
                        </dl>
                    </Kartu>

                    <Kartu title="Keterbatasan" className="lg:col-span-3">
                        <ul className="grid list-disc gap-x-10 gap-y-2 pl-5 lg:grid-cols-2">
                            <li>
                                <b>"www." diabaikan.</b> Di data latih 100% URL asli berawalan "www." (phishing 41,5%),
                                jadi model versi pertama menilai <code>google.com</code> ~100% phishing. Kini "www."
                                dihapus saat latih dan saat analisis.
                            </li>
                            <li>
                                <b>Subdomain lain</b> masih menaikkan skor, misalnya <code>mail.google.com</code> 28%,{" "}
                                <code>docs.python.org</code> 52%. Begitu juga angka di path (<code>/3/</code>).
                            </li>
                            <li>URL asli yang punya <b>path</b> (misalnya <code>/login</code>) bisa dinilai phishing.</li>
                            <li>
                                Hanya <b>teks URL</b> yang dibaca: tidak memeriksa sertifikat, isi halaman, atau umur
                                domain.
                            </li>
                            <li>Recall 0,427: lebih dari separuh URL phishing bisa lolos.</li>
                            <li>Akhiran domain yang jarang (misalnya <code>.xyz</code>) bisa membuat situs asli dinilai phishing.</li>
                        </ul>
                        <p className="font-medium text-ink">Pakai hasilnya sebagai pertimbangan, bukan kepastian.</p>
                    </Kartu>
                </div>

                <div className="mt-8 text-center">
                    <Link to="/analyze" className="inline-block rounded-full bg-accent px-8 py-3 font-medium text-white hover:bg-accent-hover">
                        Coba analisis URL
                    </Link>
                </div>
            </div>
        </div>
    );
}
