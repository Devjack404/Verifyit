import SearchInput from "./SearchInput";
import AnalyzeButton from "./AnalyzeButton";
import ClearButton from "./ClearButton";
import SearchIcon from "./SearchIcon";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { analyzeUrl } from "../../api/analyzeApi";

export default function SearchBar() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleAnalyze = async () => {
    setError("");
    setLoading(true);
    try {
      const hasil = await analyzeUrl(url);
      navigate("/result", {
        state: { hasil, dateTimeAnalyze: new Date().toLocaleString() },
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Terjadi kesalahan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <div className="bg-white gap-7 rounded-2xl w-full text-center flex justify-between p-2">
        <SearchIcon />
        <SearchInput value={url} onChange={setUrl} />
        <ClearButton onClick={() => setUrl("")} />
        <AnalyzeButton onClick={handleAnalyze} loading={loading} />
      </div>
      {error && <p className="mt-3 text-left text-sm text-red-600">{error}</p>}
    </div>
  );
}
