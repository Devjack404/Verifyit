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
                        Pendeteksi URL phishing yang menjelaskan alasannya. Proyek mata kuliah Data Mining.
                    </p>
                </DotBackground>

                <Section title="Cara kerja">
                    <ol className="list-decimal pl-6 space-y-1">
                        <li>Teks URL diubah menjadi 11 angka (ciri).</li>
                        <li><b>Random Forest</b> menghitung peluang phishing. Mulai 50% = phishing.</li>
                        <li><b>SHAP</b> menunjukkan ciri mana yang paling berpengaruh.</li>
                    </ol>
                </Section>

                <Section title="Model dan dataset">
                    <p>
                        Dataset <b>PhiUSIIL</b>: 235.795 baris, menjadi <b>235.370</b> setelah 425 duplikat
                        dihapus. Model: Random Forest, 100 pohon.
                    </p>
                    <p>
                        Hasil (split per domain, tanpa "www.", rata-rata 5 percobaan, ambang 0,5):{" "}
                        <b>F1 phishing 0,518 ± 0,021</b>, <b>recall 0,427</b>. Artinya sekitar 4 dari 10 URL
                        phishing tertangkap.
                    </p>
                    <p>
                        Kenapa skornya tidak tinggi? Di dataset ini semua URL asli berbentuk{" "}
                        <code>https://domain</code> tanpa path, sehingga model bisa "curang" dari bentuk URL saja
                        (skor ~0,99). Data lalu dibagi per <b>domain</b> dan diuji pada format yang setara, jadi
                        skornya lebih rendah tapi jujur.
                    </p>
                </Section>

                <Section title="11 ciri yang dibaca">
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
                        SHAP memecah keputusan model per ciri. Dari peluang rata-rata, tiap ciri menambah atau
                        mengurangi sampai jadi peluang akhir. Batang{" "}
                        <span className="font-semibold text-danger">merah</span> ke phishing,{" "}
                        <span className="font-semibold text-safe">hijau</span> ke aman. Makin panjang, makin besar
                        pengaruhnya.
                    </p>
                </Section>

                <Section title="Privasi">
                    <p>URL tidak disimpan dan tidak dibuka. Server hanya menghitung lalu mengirim hasilnya.</p>
                </Section>

                <Section title="Keterbatasan">
                    <ul className="list-disc pl-6 space-y-2">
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
                    <p>Pakai hasilnya sebagai pertimbangan, bukan kepastian.</p>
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
