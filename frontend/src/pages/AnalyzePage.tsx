import SearchBar from "../components/SearchBar/SearchBar";
import { DotBackground } from "../components/ui/dot-background";

// Contoh: satu situs asli, satu tiruan phishing, satu situs asli yang sering keliru (subdomain + angka di path)
const CONTOH_URL = [
  "https://www.google.com",
  "secure-login-paypal-verify.xyz",
  "https://docs.python.org/3/",
];

export default function AnalyzePage() {
  return (
    <DotBackground>
    <div className="flex flex-1 flex-col items-center px-6 pb-24 pt-20">
      <h1 className="text-center text-4xl font-bold text-ink lg:text-5xl">Analisis URL</h1>

      <p className="mt-4 max-w-2xl text-center text-lg leading-8 text-ink-muted">
        Tempel alamat website yang Anda ragukan. Model akan menghitung peluang phishing dan
        menunjukkan alasannya.
      </p>

      <div className="mt-12 w-full max-w-2xl">
        <SearchBar examples={CONTOH_URL} />
      </div>

      <p className="mt-8 max-w-2xl text-center text-sm text-ink-subtle">
        URL yang Anda masukkan <b>tidak disimpan</b> dan <b>tidak dikunjungi</b>. Aplikasi hanya
        membaca teks URL untuk menghitung hasilnya.
      </p>
    </div>
    </DotBackground>
  );
}
