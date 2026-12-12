import { Link } from "react-router-dom";
import { FEATURE_INFO } from "../constants/featureNames";
import { DotBackground } from "../components/ui/dot-background";
import { GlowBorder } from "../components/ui/glowing-effect";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <section className="relative mt-10 rounded-2xl border border-line bg-surface p-8 text-left">
            <GlowBorder />
            <h2 className="text-2xl font-bold">{title}</h2>
            <div className="mt-4 space-y-3 leading-7 text-ink-muted">{children}</div>
        </section>
    );
}

export default function AboutPage() {
    return (
        <div className="flex flex-1 justify-center px-6 pb-20">
            <div className="w-full max-w-4xl pt-6">
                <DotBackground className="py-10">
                    <h1 className="text-5xl font-bold text-center">Tentang VerifyIt XAI</h1>
                    <p className="mt-4 text-center text-ink-muted">
                        Pendeteksi URL phishing yang menjelaskan alasannya (XAI = Explainable AI). Dibuat untuk
                        tugas mata kuliah Data Mining.
                    </p>
                </DotBackground>

                <Section title="Cara kerja singkat">
                    <p>Anda memasukkan sebuah URL. Aplikasi lalu:</p>
                    <ol className="list-decimal pl-6 space-y-1">
                        <li>mengubah teks URL menjadi 11 angka (fitur),</li>
                        <li>memasukkannya ke model <b>Random Forest</b> yang menghitung peluang URL itu phishing,</li>
                        <li>memakai <b>SHAP</b> untuk menunjukkan fitur mana yang mendorong hasil ke phishing atau ke aman.</li>
                    </ol>
                    <p>Jika peluang phishing 50% atau lebih, URL dinilai phishing.</p>
                </Section>

                <Section title="Model dan dataset">
                    <p>
                        Model dilatih dengan dataset <b>PhiUSIIL</b>: 235.795 baris, setelah 425 duplikat
                        dihapus menjadi <b>235.370</b> baris. Modelnya Random Forest (100 pohon).
                    </p>
                    <p>
                        Hasil pada subset data dengan format URL yang setara (split per domain, tanpa "www.", rata-rata 5 percobaan
                        acak, ambang 0,5): <b>F1 phishing 0,518 ± 0,021</b> dan <b>recall 0,427</b>. Artinya model baru
                        menangkap sekitar 4 dari 10 URL phishing, jadi jangan dianggap sempurna.
                    </p>
                    <p>
                        <b>Temuan penting (kebocoran format):</b> di dataset ini semua URL asli berbentuk{" "}
                        <code>https://domain</code> tanpa path. Model naif bisa mendapat skor ~0,99 hanya dari
                        bentuk URL, bukan dari isinya. Karena itu data dibagi berdasarkan <b>domain</b> (grouped
                        split) dan evaluasi dilakukan pada subset berformat setara, sehingga skornya lebih jujur
                        tetapi lebih rendah.
                    </p>
                </Section>

                <Section title="11 fitur yang dibaca model">
                    <p>Semua fitur dihitung dari teks URL saja:</p>
                    <ul className="space-y-2">
                        {Object.values(FEATURE_INFO).map((f) => (
                            <li key={f.name}>
                                <b>{f.name}</b>: <span className="text-ink-muted">{f.hint}</span>
                            </li>
                        ))}
                    </ul>
                </Section>

                <Section title="Apa itu SHAP?">
                    <p>
                        SHAP membagi keputusan model menjadi kontribusi tiap fitur. Model mulai dari peluang
                        phishing rata-rata (nilai dasar), lalu setiap fitur menambah atau mengurangi peluang itu.
                        Jumlah nilai dasar dan semua kontribusi sama dengan peluang akhir.
                    </p>
                    <p>
                        Pada grafik hasil, batang <span className="font-semibold text-danger">merah</span>{" "}
                        mendorong ke phishing dan batang <span className="font-semibold text-safe">hijau</span>{" "}
                        mendorong ke aman. Makin panjang batang, makin besar pengaruhnya pada URL itu.
                    </p>
                </Section>

                <Section title="Privasi">
                    <p>
                        URL yang Anda masukkan <b>tidak disimpan</b> dan <b>tidak dikunjungi</b>. Server hanya menghitung
                        hasilnya lalu mengirimkannya kembali ke layar Anda.
                    </p>
                </Section>

                <Section title="Keterbatasan (baca ini)">
                    <ul className="list-disc pl-6 space-y-2">
                        <li>
                            <b>Awalan "www." diabaikan.</b> Model versi pertama sangat sensitif pada "www.":{" "}
                            <code>google.com</code> dinilai phishing (~100%) tetapi <code>www.google.com</code> hanya
                            2%, karena di data latih 100% URL aslinya berawalan "https://www." (phishing hanya 41,5%). Model sekarang
                            dilatih ulang dengan "www." dihapus dari semua URL, dan aplikasi juga menghapusnya
                            sebelum analisis.
                        </li>
                        <li>
                            <b>Subdomain selain "www" tetap berisiko salah:</b> situs asli dengan subdomain (misalnya{" "}
                            <code>mail.google.com</code> 28%, <code>docs.python.org</code> 52%) cenderung dinilai
                            lebih mencurigakan. Angka di path (misalnya <code>/3/</code>) juga menaikkan risiko.
                        </li>
                        <li>
                            Model bisa salah menandai <b>URL asli yang punya path</b> (misalnya{" "}
                            <code>/login</code>) sebagai phishing, karena data URL asli di dataset tidak punya path.
                        </li>
                        <li>
                            Model hanya membaca <b>teks URL</b>. Ia tidak membuka website, tidak memeriksa
                            sertifikat, isi halaman, atau umur domain.
                        </li>
                        <li>Recall 0,427: lebih dari separuh URL phishing bisa lolos tidak terdeteksi.</li>
                        <li>
                            Model sangat memperhatikan <b>akhiran domain (TLD)</b>. Situs asli dengan akhiran yang jarang
                            dipakai di data latih (misalnya <code>.xyz</code>) bisa salah dinilai phishing.
                        </li>
                    </ul>
                    <p>Gunakan hasil sebagai bahan pertimbangan, bukan kepastian.</p>
                </Section>

                <div className="mt-10 text-center">
                    <Link to="/analyze" className="inline-block rounded-lg bg-accent px-8 py-3 font-medium text-white hover:bg-accent-hover">
                        Coba analisis URL
                    </Link>
                </div>
            </div>
        </div>
    );
}
