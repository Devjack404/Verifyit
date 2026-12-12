type AnalyzeButtonProps = {
  loading: boolean;
};

// Tombol kirim form: bisa diklik atau dipicu tombol Enter
export default function AnalyzeButton({ loading }: AnalyzeButtonProps) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="shrink-0 rounded-lg bg-accent px-5 py-2.5 font-medium text-white hover:bg-accent-hover disabled:cursor-wait disabled:opacity-60"
    >
      {loading ? "Menganalisis..." : "Analisis"}
    </button>
  );
}
