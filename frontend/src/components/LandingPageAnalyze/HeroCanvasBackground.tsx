import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "../../lib/utils";

// Diadaptasi dari Aceternity UI "canvas-reveal-effect-demo-3":
// latar hitam, titik-titik biru/ungu muncul saat kursor berada di atas hero.
// Efek (three.js) baru diunduh saat pertama kali di-hover, jadi beranda tetap cepat dibuka.
const CanvasRevealEffect = lazy(() =>
    import("../ui/canvas-reveal-effect").then((m) => ({ default: m.CanvasRevealEffect }))
);

// Berapa lama efek tetap tampil setelah kursor keluar dari hero
const JEDA_SEBELUM_PUDAR_MS = 800;

const kurangiGerak =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

type Props = {
    children: ReactNode;
    /** Kelas tambahan untuk section pembungkus (mis. border atau tinggi minimum) */
    className?: string;
    /** Posisi lapisan gelap di belakang teks: "kiri" untuk hero beranda, "tengah" untuk teks rata tengah */
    posisiTeks?: "kiri" | "tengah";
    /** Tampilkan titik diam samar saat efek animasi tidak aktif */
    titikDiam?: boolean;
};

const LAPISAN_GELAP = {
    kiri: "[mask-image:radial-gradient(700px_at_30%_50%,white,transparent)]",
    tengah: "[mask-image:radial-gradient(ellipse_720px_440px_at_50%_35%,white_40%,transparent)]",
};

export default function HeroCanvasBackground({
    children,
    className,
    posisiTeks = "kiri",
    titikDiam = false,
}: Props) {
    const [hovered, setHovered] = useState(false);
    const timerTutup = useRef<ReturnType<typeof setTimeout> | null>(null);

    const sectionRef = useRef<HTMLElement>(null);
    const diDalam = useRef(false);

    // Kursor masuk: batalkan rencana menutup, tampilkan efek
    const masuk = () => {
        if (timerTutup.current) clearTimeout(timerTutup.current);
        timerTutup.current = null;
        setHovered(true);
    };
    // Kursor keluar: tunggu sebentar dulu, baru efek memudar pelan (tidak hilang mendadak)
    const keluar = () => {
        if (timerTutup.current) clearTimeout(timerTutup.current);
        timerTutup.current = setTimeout(() => setHovered(false), JEDA_SEBELUM_PUDAR_MS);
    };

    // Posisi kursor dicek terhadap kotak section (bukan onMouseEnter), supaya efek tetap
    // menyala saat kursor berada di atas navbar yang mengambang di atas section ini.
    useEffect(() => {
        if (kurangiGerak) return;
        const cek = (e: PointerEvent) => {
            const kotak = sectionRef.current?.getBoundingClientRect();
            if (!kotak) return;
            const dalam =
                e.clientX >= kotak.left && e.clientX <= kotak.right &&
                e.clientY >= kotak.top && e.clientY <= kotak.bottom;
            if (dalam === diDalam.current) return;
            diDalam.current = dalam;
            if (dalam) masuk(); else keluar();
        };
        const keluarJendela = () => {
            if (!diDalam.current) return;
            diDalam.current = false;
            keluar();
        };
        window.addEventListener("pointermove", cek, { passive: true });
        document.documentElement.addEventListener("pointerleave", keluarJendela);
        return () => {
            window.removeEventListener("pointermove", cek);
            document.documentElement.removeEventListener("pointerleave", keluarJendela);
            if (timerTutup.current) clearTimeout(timerTutup.current);
        };
    }, []);

    return (
        // Section dimulai dari tepi atas layar (di belakang navbar mengambang) dan setinggi
        // satu layar penuh. pt-20 memberi ruang supaya isi tidak tertutup navbar.
        <section
            ref={sectionRef}
            className={cn("relative flex min-h-svh flex-col justify-center overflow-hidden bg-bg pt-20", className)}
        >
            {titikDiam && (
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 [background-image:radial-gradient(#4a4a58_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
                />
            )}

            <AnimatePresence>
                {hovered && !kurangiGerak && (
                    <motion.div
                        key="efek-titik"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1, transition: { duration: 0.5, ease: "easeOut" } }}
                        exit={{ opacity: 0, transition: { duration: 1.2, ease: "easeInOut" } }}
                        className="absolute inset-0 h-full w-full"
                        aria-hidden="true"
                    >
                        <Suspense fallback={null}>
                            <CanvasRevealEffect
                                animationSpeed={5}
                                containerClassName="bg-transparent"
                                colors={[
                                    [59, 130, 246],
                                    [139, 92, 246],
                                ]}
                                opacities={[0.2, 0.2, 0.2, 0.2, 0.2, 0.4, 0.4, 0.4, 0.4, 1]}
                                dotSize={2}
                            />
                        </Suspense>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Lapisan gelap di belakang teks supaya tulisan tetap mudah dibaca */}
            <div className={cn("pointer-events-none absolute inset-0 bg-black/60", LAPISAN_GELAP[posisiTeks])} />

            <div className="relative z-20 w-full">{children}</div>
        </section>
    );
}
