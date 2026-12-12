import { AlertIcon, CheckIcon } from "../icons/Icons";
import type { AnalyzeResult } from "../../types/analyze";

export default function AdviceContainer({ hasil }: { hasil: AnalyzeResult }) {
  const phishing = hasil.label === "phishing";
  const saran = phishing
    ? [
        "Jangan masukkan kata sandi, data kartu, atau data pribadi di situs ini.",
        "Jangan klik tautan dari pesan yang tidak dikenal.",
        "Buka situs resminya lewat alamat yang Anda ketik sendiri.",
      ]
    : [
        "Model tidak menemukan tanda kuat phishing, tetapi tidak ada jaminan.",
        "Tetap periksa ejaan alamat situs dengan teliti.",
        "Gunakan kata sandi unik dan aktifkan verifikasi dua langkah (2FA).",
      ];

  return (
    <aside
      className={`flex h-full w-full flex-col rounded-2xl border-l-4 p-8 ${
        phishing ? "border-red-600 bg-red-50 text-red-950" : "border-green-600 bg-green-50 text-green-950"
      }`}
    >
      <div className="flex items-center gap-3">
        {phishing ? <AlertIcon className="h-6 w-6 text-red-700" /> : <CheckIcon className="h-6 w-6 text-green-700" />}
        <h2 className="text-xl font-bold">Saran keamanan</h2>
      </div>

      <ul className="mt-5 list-disc space-y-3 pl-5 leading-7">
        {saran.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </aside>
  );
}
