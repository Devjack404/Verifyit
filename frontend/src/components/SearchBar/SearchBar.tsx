import AnalyzeButton from "./AnalyzeButton";
import ClearButton from "./ClearButton";
import SearchIcon from "./SearchIcon";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { analyzeUrl } from "../../api/analyzeApi";
import { PlaceholdersAndVanishInput } from "../ui/placeholders-and-vanish-input";
import { useReducedMotion } from "motion/react";
import AnalysisOverlay, { JEDA_MUNCUL_MS, JEDA_TAHAP_MS, LAMA_KELUAR_MS } from "./AnalysisOverlay";

const tunggu = (ms: number) => new Promise((r) => setTimeout(r, ms));
// Tempo overlay (total ±3,9 detik): 4 tahap berurutan, tahan sebentar saat semua tercentang,
// lalu memudar keluar sebelum pindah ke Hasil.
// Kalau backend lebih lama, tahap terakhir tetap tampil sampai hasilnya datang.
const MINIMAL_MS = JEDA_MUNCUL_MS + 3 * JEDA_TAHAP_MS + 550;
const TAHAN_SELESAI_MS = 500;

// Contoh yang bergantian muncul di kotak input
const CONTOH_BERGANTI = [
  "Tempel URL di sini",
  "https://www.google.com",
  "secure-login-paypal-verify.xyz",
  "https://docs.python.org/3/",
];

type SearchBarProps = {
  // Contoh URL yang bisa diklik untuk mengisi kotak input (opsional)
  examples?: string[];
  // id kotak input; perlu berbeda kalau ada dua search bar di satu halaman
  inputId?: string;
};

export default function SearchBar({ examples, inputId = "url-input" }: SearchBarProps) {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selesai, setSelesai] = useState(false);
  const [keluar, setKeluar] = useState(false);
  const navigate = useNavigate();
  const kurangiGerak = useReducedMotion();

  // Dipanggil saat tombol Analisis diklik atau tombol Enter ditekan
  const handleAnalyze = async () => {
    if (loading) return;
    setError("");
    setSelesai(false);
    setKeluar(false);
    setLoading(true);
    const mulai = performance.now();
    try {
      const hasil = await analyzeUrl(url);
      // Animasi tahap: tunggu sampai lama minimal, tandai semua tahap selesai, lalu pindah halaman.
      // Pengguna "kurangi animasi" langsung dibawa ke hasil.
      if (!kurangiGerak) {
        const sisa = MINIMAL_MS - (performance.now() - mulai);
        if (sisa > 0) await tunggu(sisa);
        setSelesai(true);
        await tunggu(TAHAN_SELESAI_MS);
        setKeluar(true);
        await tunggu(LAMA_KELUAR_MS + 50);
      }
      window.scrollTo({ top: 0 });
      navigate("/result", {
        state: { hasil, dateTimeAnalyze: new Date().toLocaleString("id-ID") },
      });
    } catch (e) {
      // Error langsung ditampilkan (tidak ditahan animasi)
      setError(e instanceof Error ? e.message : "Terjadi kesalahan.");
    } finally {
      setLoading(false);
      setSelesai(false);
      setKeluar(false);
    }
  };

  return (
    <div className="w-full">
      <label htmlFor={inputId} className="sr-only">URL yang ingin dianalisis</label>
      <PlaceholdersAndVanishInput
        inputId={inputId}
        placeholders={CONTOH_BERGANTI}
        value={url}
        onValueChange={setUrl}
        onSubmit={handleAnalyze}
        icon={<SearchIcon />}
        button={
          <>
            {url && <ClearButton onClick={() => setUrl("")} />}
            <AnalyzeButton loading={loading} />
          </>
        }
      />

      <AnalysisOverlay aktif={loading} selesai={selesai} keluar={keluar} url={url} />

      {error && (
        <p role="alert" className="mt-3 text-left text-sm text-danger">
          {error}
        </p>
      )}

      {examples && examples.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
          <span className="text-ink-subtle">Coba contoh:</span>
          {examples.map((ex) => (
            <button
              key={ex}
              type="button"
              onClick={() => setUrl(ex)}
              className="rounded-full border border-line bg-surface px-3 py-1 text-ink-muted hover:border-accent-text hover:text-accent-text"
            >
              {ex}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
