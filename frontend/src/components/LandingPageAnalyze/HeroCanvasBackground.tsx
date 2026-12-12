import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";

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

export default function HeroCanvasBackground({ children }: { children: ReactNode }) {
    const [hovered, setHovered] = useState(false);
    const timerTutup = useRef<ReturnType<typeof setTimeout> | null>(null);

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
    useEffect(() => () => {
        if (timerTutup.current) clearTimeout(timerTutup.current);
    }, []);

    return (
        <section
            onMouseEnter={masuk}
            onMouseLeave={keluar}
            className="relative overflow-hidden border-b border-line bg-black"
        >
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
            <div className="pointer-events-none absolute inset-0 bg-black/60 [mask-image:radial-gradient(700px_at_30%_50%,white,transparent)]" />

            <div className="relative z-20">{children}</div>
        </section>
    );
}
