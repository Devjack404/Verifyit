// Sumber: Aceternity UI "placeholders-and-vanish-input" (ui.aceternity.com).
// Diubah untuk VerifyIt:
// - nilai input dikendalikan dari luar (value + onValueChange), supaya tombol contoh URL bisa mengisi;
// - tombol kirim diganti slot `button` (tombol "Analisis" kita), ditambah ikon kaca pembesar;
// - setelah efek "menguap", teks dikembalikan (kalau analisis gagal, URL tidak hilang);
// - warna mengikuti palet gelap, efek dimatikan jika pengguna memilih "kurangi animasi".
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { cn } from "../../lib/utils";

type Titik = { x: number; y: number; r: number; color: string };

export function PlaceholdersAndVanishInput({
  placeholders,
  value,
  onValueChange,
  onSubmit,
  button,
  icon,
  inputId,
  className,
}: {
  placeholders: string[];
  value: string;
  onValueChange: (value: string) => void;
  onSubmit: () => void;
  button: ReactNode;
  icon?: ReactNode;
  inputId?: string;
  className?: string;
}) {
  const kurangiGerak = useReducedMotion();
  const [currentPlaceholder, setCurrentPlaceholder] = useState(0);

  // Ganti contoh teks tiap 3 detik (berhenti saat tab tidak terlihat)
  useEffect(() => {
    if (kurangiGerak) return;
    let interval: ReturnType<typeof setInterval> | null = null;
    const mulai = () => {
      interval = setInterval(() => setCurrentPlaceholder((p) => (p + 1) % placeholders.length), 3000);
    };
    const onVisibility = () => {
      if (document.visibilityState !== "visible" && interval) {
        clearInterval(interval);
        interval = null;
      } else if (document.visibilityState === "visible" && !interval) {
        mulai();
      }
    };
    mulai();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      if (interval) clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [placeholders, kurangiGerak]);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const newDataRef = useRef<Titik[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const [animating, setAnimating] = useState(false);

  // Gambar teks input ke canvas, lalu simpan setiap piksel sebagai titik
  const draw = useCallback(() => {
    if (!inputRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    canvas.width = 800;
    canvas.height = 800;
    ctx.clearRect(0, 0, 800, 800);
    const computedStyles = getComputedStyle(inputRef.current);
    const fontSize = parseFloat(computedStyles.getPropertyValue("font-size"));
    ctx.font = `${fontSize * 2}px ${computedStyles.fontFamily}`;
    ctx.fillStyle = "#FFF";
    ctx.fillText(value, 16, 40);

    const pixelData = ctx.getImageData(0, 0, 800, 800).data;
    const newData: Titik[] = [];
    for (let t = 0; t < 800; t++) {
      const i = 4 * t * 800;
      for (let n = 0; n < 800; n++) {
        const e = i + 4 * n;
        if (pixelData[e] !== 0 && pixelData[e + 1] !== 0 && pixelData[e + 2] !== 0) {
          newData.push({
            x: n,
            y: t,
            r: 1,
            color: `rgba(${pixelData[e]}, ${pixelData[e + 1]}, ${pixelData[e + 2]}, ${pixelData[e + 3]})`,
          });
        }
      }
    }
    newDataRef.current = newData;
  }, [value]);

  const animate = (start: number) => {
    const animateFrame = (pos: number = 0) => {
      requestAnimationFrame(() => {
        const newArr: Titik[] = [];
        for (const current of newDataRef.current) {
          if (current.x < pos) {
            newArr.push(current);
          } else {
            if (current.r <= 0) continue;
            current.x += Math.random() > 0.5 ? 1 : -1;
            current.y += Math.random() > 0.5 ? 1 : -1;
            current.r -= 0.05 * Math.random();
            newArr.push(current);
          }
        }
        newDataRef.current = newArr;
        const ctx = canvasRef.current?.getContext("2d");
        if (ctx) {
          ctx.clearRect(pos, 0, 800, 800);
          newDataRef.current.forEach(({ x, y, r, color }) => {
            if (x > pos) {
              ctx.beginPath();
              ctx.rect(x, y, r, r);
              ctx.fillStyle = color;
              ctx.strokeStyle = color;
              ctx.stroke();
            }
          });
        }
        if (newDataRef.current.length > 0) {
          animateFrame(pos - 8);
        } else {
          setAnimating(false);
        }
      });
    };
    animateFrame(start);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (animating) return;
    if (value && !kurangiGerak) {
      setAnimating(true);
      draw();
      const maxX = newDataRef.current.reduce((prev, cur) => (cur.x > prev ? cur.x : prev), 0);
      animate(maxX);
    }
    onSubmit();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "relative flex h-14 w-full items-center overflow-hidden rounded-2xl border border-line bg-surface transition-colors focus-within:border-accent-text",
        className
      )}
    >
      {icon && <span className="pointer-events-none absolute left-4 z-20">{icon}</span>}

      <canvas
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute left-9 top-3.5 origin-top-left scale-50 text-base",
          animating ? "opacity-100" : "opacity-0"
        )}
        ref={canvasRef}
      />

      <input
        id={inputId}
        ref={inputRef}
        value={value}
        type="text"
        inputMode="url"
        autoComplete="off"
        spellCheck={false}
        onChange={(e) => {
          if (!animating) onValueChange(e.target.value);
        }}
        className={cn(
          "relative z-10 h-full min-w-0 flex-1 border-0 bg-transparent pl-11 pr-2 text-base outline-none focus:outline-none",
          animating ? "text-transparent" : "text-ink"
        )}
      />

      <div className="relative z-20 flex shrink-0 items-center gap-1 pr-2">{button}</div>

      {/* Contoh teks yang berganti-ganti (pengganti placeholder biasa) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 right-32 flex items-center">
        <AnimatePresence mode="wait">
          {!value && (
            <motion.p
              initial={{ y: 5, opacity: 0 }}
              key={`placeholder-${currentPlaceholder}`}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -15, opacity: 0 }}
              transition={{ duration: 0.3, ease: "linear" }}
              className="truncate pl-11 text-left text-base text-ink-subtle"
            >
              {placeholders[currentPlaceholder]}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
