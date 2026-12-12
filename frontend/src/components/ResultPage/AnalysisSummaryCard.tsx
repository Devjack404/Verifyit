import { persen } from "../../lib/format";
import type { AnalyzeResult } from "../../types/analyze";
import { featureName } from "../../constants/featureNames";
import { tingkatHasil } from "../../lib/putusan";

// Ringkasan dalam bahasa awam + 3 faktor utama
export default function AnalysisSummarryCard({ hasil }: { hasil: AnalyzeResult }) {
    const phishing = hasil.label === "phishing";
    const tingkat = tingkatHasil(hasil);
    // 3 fitur paling berpengaruh yang searah dengan keputusan model
    const alasan = hasil.shap
        .filter((s) => (phishing ? s.contribution > 0 : s.contribution < 0))
        .slice(0, 3)
        .map((s) => featureName(s.feature).toLowerCase().replace("tld", "TLD").replace(" url", " URL"));

    const kalimat = {
        phishing: <>Peluang phishing <b>{persen(hasil.probability)}</b>. Model cukup yakin ini situs tiruan.</>,
        cek: (
            <>
                Peluang phishing <b>{persen(hasil.probability)}</b>, dekat batas 50%. Model menilainya{" "}
                <b>{phishing ? "phishing" : "aman"}</b>, tapi tidak yakin.
            </>
        ),
        aman: <>Peluang phishing <b>{persen(hasil.probability)}</b>. Tidak ada tanda kuat phishing.</>,
    }[tingkat];

    return (
        <p className="leading-7 text-ink-muted">
            {kalimat}
            {alasan.length > 0 && <> Faktor utama: {alasan.join(", ")}.</>}
        </p>
    );
}
