import { Navigate, useLocation } from "react-router-dom";
import ResultPage from "../components/ResultPage/ResultPage";
import type { AnalyzeResult } from "../types/analyze";

export default function DisplayResultPage() {
  const { state } = useLocation();
  const hasil: AnalyzeResult | undefined = state?.hasil;

  // Halaman dibuka tanpa data (misal langsung ketik /result): kembali ke /analyze
  if (!hasil) return <Navigate to="/analyze" replace />;

  return (
    <div className="flex flex-1 justify-center px-4 sm:px-6">
      <ResultPage hasil={hasil} dateTime={state.dateTimeAnalyze} />
    </div>
  );
}
