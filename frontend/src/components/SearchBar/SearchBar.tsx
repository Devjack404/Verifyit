import AnalyzeButton from "./AnalyzeButton";
import ClearButton from "./ClearButton";
import SearchIcon from "./SearchIcon";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { analyzeUrl } from "../../api/analyzeApi";
import { PlaceholdersAndVanishInput } from "../ui/placeholders-and-vanish-input";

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
  const navigate = useNavigate();

  // Dipanggil saat tombol Analisis diklik atau tombol Enter ditekan
  const handleAnalyze = async () => {
    setError("");
    setLoading(true);
    try {
      const hasil = await analyzeUrl(url);
      navigate("/result", {
        state: { hasil, dateTimeAnalyze: new Date().toLocaleString("id-ID") },
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Terjadi kesalahan.");
    } finally {
      setLoading(false);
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
