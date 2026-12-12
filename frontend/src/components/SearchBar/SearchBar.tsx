import SearchInput from "./SearchInput";
import AnalyzeButton from "./AnalyzeButton";
import ClearButton from "./ClearButton";
import SearchIcon from "./SearchIcon";
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { analyzeUrl } from "../../api/analyzeApi";

type SearchBarProps = {
  // Contoh URL yang bisa diklik untuk mengisi kotak input (opsional)
  examples?: string[];
};

export default function SearchBar({ examples }: SearchBarProps) {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Dipanggil saat tombol Analisis diklik atau tombol Enter ditekan
  const handleAnalyze = async (e: FormEvent) => {
    e.preventDefault();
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
      <form
        onSubmit={handleAnalyze}
        className="flex w-full items-center gap-3 rounded-2xl border border-line bg-surface p-2 pl-4 focus-within:border-accent-text focus-within:ring-2 focus-within:ring-accent/40"
      >
        <SearchIcon />
        <SearchInput value={url} onChange={setUrl} />
        {url && <ClearButton onClick={() => setUrl("")} />}
        <AnalyzeButton loading={loading} />
      </form>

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
