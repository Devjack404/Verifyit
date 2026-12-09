import ShieldIcon from "../icons/ShieldIcon";
import type { AnalyzeResult } from "../../types/analyze";

export default function AdviceContainer({ hasil }: { hasil: AnalyzeResult }) {
  const phishing = hasil.label === "phishing";
  return (
    <aside className={`w-full flex-col flex rounded-2xl h-full p-8 text-white shadow-lg ${phishing ? "bg-red-700" : "bg-blue-700"}`}>
      <div className="flex items-center gap-3">
        <ShieldIcon />
        <h2 className="text-2xl font-bold">Saran Keamanan</h2>
      </div>

      <p className="mt-6 leading-7 text-white/90">
        {phishing
          ? "Hindari memasukkan kata sandi, data kartu, atau data pribadi di situs ini. Jangan klik tautan dari pesan yang tidak dikenal, dan buka situs resminya langsung lewat pencarian atau alamat yang Anda ketik sendiri."
          : "Model tidak menemukan tanda kuat phishing, tetapi tidak ada jaminan. Tetap periksa alamat situs dengan teliti, gunakan kata sandi unik, dan aktifkan verifikasi dua langkah (2FA) bila tersedia."}
      </p>
    </aside>
  );
}
