import { lazy, Suspense, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";

// Diadaptasi dari Aceternity UI "canvas-reveal-effect-demo-3":
// latar hitam, titik-titik biru/ungu muncul saat kursor berada di atas hero.
// Efek (three.js) baru diunduh saat pertama kali di-hover, jadi beranda tetap cepat dibuka.
const CanvasRevealEffect = lazy(() =>
    import("../ui/canvas-reveal-effect").then((m) => ({ default: m.CanvasRevealEffect }))
);

const kurangiGerak =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function HeroCanvasBackground({ children }: { children: ReactNode }) {
    const [hovered, setHovered] = useState(false);

    return (
        <section
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="relative overflow-hidden border-b border-line bg-black"
        >
            <AnimatePresence>
                {hovered && !kurangiGerak && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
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
