import type { AnalyzeResult } from "../types/analyze";

const API_URL = import.meta.env.VITE_API_URL;

export async function analyzeUrl(url: string): Promise<AnalyzeResult> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}/api/analyze`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });
  } catch {
    throw new Error("Tidak bisa terhubung ke server. Pastikan backend sudah berjalan.");
  }

  if (!response.ok) {
    // Backend mengirim pesan bahasa Indonesia di field "detail" untuk error 400
    const body = await response.json().catch(() => null);
    throw new Error(
      typeof body?.detail === "string" ? body.detail : "Gagal menganalisis URL."
    );
  }

  return response.json();
}
