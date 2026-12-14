import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CheckIcon } from "../icons/Icons";
import { cn } from "../../lib/utils";

// Tahap yang benar-benar dikerjakan backend untuk setiap URL (dalam satu permintaan).
// Animasinya hanya mengatur tempo tampilan; urutannya sama dengan cara kerja model.
const TAHAP = [
  { judul: "Membaca teks URL", ket: "Situsnya tidak dibuka" },
  { judul: "Menghitung 11 ciri", ket: "Panjang, TLD, subdomain, angka, kata mencurigakan" },
  { judul: "Random Forest menilai", ket: "100 pohon keputusan memberi suara" },
  { judul: "SHAP menyusun alasan", ket: "Ciri mana yang mendorong hasilnya" },
];

// Tempo animasi (ms). Dipakai juga oleh SearchBar untuk menghitung lama tampil.
export const JEDA_MUNCUL_MS = 250;  // overlay muncul setelah ini (efek "menguap" di input sempat terlihat)
export const JEDA_TAHAP_MS = 700;   // jarak antar-tahap
export const LAMA_KELUAR_MS = 450;  // kartu memudar dan layar menggelap sebelum pindah ke Hasil

// Kurva lembut: cepat di awal, melambat di akhir
const HALUS = [0.22, 1, 0.36, 1] as const;

type Props = {
  aktif: boolean;   // sedang menganalisis
  selesai: boolean; // hasil sudah datang, semua tahap dicentang
  keluar: boolean;  // kartu memudar, layar jadi gelap penuh, lalu halaman Hasil muncul pelan
  url: string;
};

export default function AnalysisOverlay({ aktif, selesai, keluar, url }: Props) {
  const kurangiGerak = useReducedMotion();
  const [tampil, setTampil] = useState(false);
  const [tahap, setTahap] = useState(0);

  // Muncul setelah jeda singkat, lalu maju satu tahap tiap JEDA_TAHAP_MS.
  // Tahap terakhir tetap berputar sampai backend selesai (kalau API lambat).
  useEffect(() => {
    if (!aktif) {
      setTampil(false);
      return;
    }
    setTahap(0);
    const jedaMuncul = kurangiGerak ? 400 : JEDA_MUNCUL_MS;
    const timers: number[] = [window.setTimeout(() => setTampil(true), jedaMuncul)];
    for (let i = 1; i < TAHAP.length; i++) {
      timers.push(window.setTimeout(() => setTahap(i), jedaMuncul + i * JEDA_TAHAP_MS));
    }
    return () => timers.forEach(clearTimeout);
  }, [aktif, kurangiGerak]);

  const jumlahSelesai = selesai ? TAHAP.length : tahap;
  const progres = selesai ? 1 : (tahap + 0.6) / TAHAP.length;

  return createPortal(
    <AnimatePresence>
      {aktif && tampil && (
        <motion.div
          key="overlay-analisis"
          initial={kurangiGerak ? { opacity: 0 } : { opacity: 0, backdropFilter: "blur(0px)" }}
          animate={kurangiGerak ? { opacity: 1 } : { opacity: 1, backdropFilter: "blur(6px)" }}
          exit={{ opacity: 0 }}
          transition={{ duration: kurangiGerak ? 0 : LAMA_KELUAR_MS / 1000, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-bg/85 px-4"
        >
          {/* Saat keluar, latar menjadi gelap penuh supaya perpindahan ke Hasil tidak terlihat patah */}
          <motion.div
            className="absolute inset-0 bg-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: keluar ? 1 : 0 }}
            transition={{ duration: LAMA_KELUAR_MS / 1000, ease: "easeInOut" }}
          />
          <motion.div
            initial={kurangiGerak ? false : { opacity: 0, y: 20, scale: 0.97 }}
            animate={keluar ? { opacity: 0, y: -10, scale: 0.98 } : { opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: keluar ? LAMA_KELUAR_MS / 1000 : 0.6, ease: HALUS }}
            role="status"
            aria-live="polite"
            className="relative w-full max-w-md overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-black/50"
          >
            {/* Garis progres di atas kartu, bergerak pelan mengikuti tahap */}
            <div className="h-1 w-full bg-surface-2">
              <motion.div
                className="h-full origin-left bg-accent-text"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: progres }}
                transition={{ duration: kurangiGerak ? 0 : 0.7, ease: "easeInOut" }}
              />
            </div>

            <div className="p-6 sm:p-7">
              <motion.p
                key={selesai ? "selesai" : "jalan"}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="text-lg font-semibold text-ink"
              >
                {selesai ? "Selesai, membuka hasil" : "Menganalisis URL"}
              </motion.p>
              <p className="mt-1 truncate text-sm text-ink-subtle" title={url}>{url}</p>

              <ol className="mt-5 space-y-3.5">
                {TAHAP.map((t, i) => {
                  const beres = i < jumlahSelesai;
                  const jalan = !beres && i === tahap;
                  const menyala = beres || jalan;
                  return (
                    <motion.li
                      key={t.judul}
                      className="flex items-start gap-3"
                      initial={kurangiGerak ? false : { opacity: 0, x: -6 }}
                      animate={{ opacity: menyala ? 1 : 0.45, x: 0 }}
                      transition={{ duration: 0.4, ease: HALUS }}
                    >
                      <span
                        className={cn(
                          "relative mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors duration-500",
                          beres && "border-accent-text bg-accent-text/15 text-accent-text",
                          jalan && "border-accent-text/60",
                          !menyala && "border-line"
                        )}
                        aria-hidden="true"
                      >
                        <AnimatePresence initial={false}>
                          {beres ? (
                            <motion.span
                              key="cek"
                              className="absolute"
                              initial={kurangiGerak ? false : { scale: 0.5, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ type: "spring", stiffness: 220, damping: 18 }}
                            >
                              <CheckIcon className="h-3.5 w-3.5" />
                            </motion.span>
                          ) : jalan ? (
                            <motion.span
                              key="putar"
                              className={cn(
                                "absolute h-3.5 w-3.5 rounded-full border-2 border-accent-text border-t-transparent",
                                !kurangiGerak && "animate-spin [animation-duration:1.1s]"
                              )}
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.25 }}
                            />
                          ) : null}
                        </AnimatePresence>
                      </span>
                      <div className="min-w-0">
                        <p className={cn("text-sm font-medium transition-colors duration-500", menyala ? "text-ink" : "text-ink-subtle")}>
                          {t.judul}
                        </p>
                        <p className="text-xs text-ink-subtle">{t.ket}</p>
                      </div>
                    </motion.li>
                  );
                })}
              </ol>
              <span className="sr-only">
                {selesai ? "Analisis selesai." : `Tahap ${tahap + 1} dari ${TAHAP.length}: ${TAHAP[tahap].judul}.`}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
