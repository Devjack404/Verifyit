type AnalyzeButtonProps = {
  onClick: () => void;
  loading: boolean;
};

export default function AnalyzeButton({ onClick, loading }: AnalyzeButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="bg-blue-800 py-3 px-8 rounded-lg text-white disabled:opacity-60 disabled:cursor-wait"
    >
      {loading ? "Menganalisis..." : "Analyze"}
    </button>
  );
}
