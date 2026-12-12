type AnalyzeButtonProps = {
  loading: boolean;
};

// Tombol kirim form: bisa diklik atau dipicu tombol Enter
export default function AnalyzeButton({ loading }: AnalyzeButtonProps) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="shrink-0 rounded-lg bg-blue-800 px-6 py-3 font-medium text-white hover:bg-blue-700 disabled:cursor-wait disabled:opacity-60"
    >
      {loading ? "Menganalisis..." : "Analisis"}
    </button>
  );
}
