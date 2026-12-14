// Bentuk data dari POST /api/analyze (lihat kontrak API di CLAUDE.md)
export type ShapItem = {
  feature: string;
  value: number;
  contribution: number;
};

export type AnalyzeResult = {
  url: string;
  label: "phishing" | "legitimate";
  probability: number; // peluang phishing, 0..1
  base_value: number;
  shap: ShapItem[];
};
