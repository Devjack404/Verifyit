// Diadaptasi dari Aceternity UI "Grid and Dot Backgrounds" (dot-background-demo).
// Murni CSS (tanpa JavaScript), warnanya mengikuti palet di style.css.
import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

export function DotBackground({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("relative w-full", className)}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:radial-gradient(#3a3a46_1px,transparent_1px)] [background-size:20px_20px]"
      />
      {/* Pinggir dibuat memudar supaya titik hanya terlihat di tengah */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-bg [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
