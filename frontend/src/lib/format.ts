// Format angka gaya Indonesia (koma desimal), dipakai di semua halaman supaya seragam.
const cache = new Map<number, Intl.NumberFormat>();

export function angka(x: number, digit = 1): string {
    let f = cache.get(digit);
    if (!f) {
        f = new Intl.NumberFormat("id-ID", { minimumFractionDigits: 0, maximumFractionDigits: digit });
        cache.set(digit, f);
    }
    return f.format(x);
}

/** Peluang 0–1 menjadi persen, mis. 0.98 -> "98%" dan 0.074 -> "7,4%" */
export function persen(p: number, digit = 1): string {
    return angka(p * 100, digit) + "%";
}

/** Sumbangan SHAP (0–1) menjadi poin bertanda, mis. +60,9 atau −2,4. Sangat kecil -> "<0,1". */
export function poin(kontribusi: number): string {
    const v = kontribusi * 100;
    if (Math.abs(v) < 0.05) return "<0,1";
    return (v > 0 ? "+" : "−") + new Intl.NumberFormat("id-ID", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(Math.abs(v));
}
