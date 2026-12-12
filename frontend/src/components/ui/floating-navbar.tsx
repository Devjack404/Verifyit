// Diadaptasi dari Aceternity UI "floating-navbar".
// Perubahan dari versi asli:
// - Selalu terlihat di bagian atas halaman (versi asli tersembunyi di atas,
//   sehingga di halaman pendek seperti Analisis navbar tidak pernah muncul).
// - Hanya bersembunyi saat menggulir ke bawah, muncul lagi saat menggulir ke atas.
// - Memakai Link dari react-router (tidak memuat ulang halaman) dan warna palet aplikasi.
// - Muncul lagi kalau salah satu tautannya mendapat fokus keyboard.
// - Pengguna "kurangi animasi": navbar selalu terlihat, tanpa gerakan.
import { useState, type ReactNode } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { NavLink } from "react-router-dom";
import { cn } from "../../lib/utils";

// Navbar baru disembunyikan setelah pengguna menggulir lebih dari sekian piksel
const BATAS_SEMBUNYI_PX = 120;

export type FloatingNavItem = { name: string; link: string; icon?: ReactNode };

export function FloatingNav({
  brand,
  navItems,
  action,
  className,
}: {
  brand?: ReactNode;
  navItems: FloatingNavItem[];
  action?: ReactNode;
  className?: string;
}) {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(true);
  const kurangiGerak = useReducedMotion();

  useMotionValueEvent(scrollY, "change", (sekarang) => {
    const sebelumnya = scrollY.getPrevious() ?? 0;
    if (sekarang < BATAS_SEMBUNYI_PX) setVisible(true);
    else setVisible(sekarang < sebelumnya); // ke atas = muncul, ke bawah = sembunyi
  });

  const tampil = visible || !!kurangiGerak;

  return (
    <motion.nav
      aria-label="Navigasi utama"
      initial={false}
      animate={{ y: tampil ? 0 : -120, opacity: tampil ? 1 : 0 }}
      transition={{ duration: kurangiGerak ? 0 : 0.25, ease: "easeOut" }}
      onFocusCapture={() => setVisible(true)}
      className={cn("fixed inset-x-0 top-4 z-50 mx-auto flex w-max max-w-[calc(100%-1.5rem)] items-center", className)}
    >
      <div className="flex items-center gap-1 rounded-full border border-white/10 bg-surface/60 py-1.5 pl-4 pr-1.5 shadow-lg shadow-black/40 backdrop-blur-md sm:gap-2">
        {brand && <div className="mr-1 flex shrink-0 items-center sm:mr-3">{brand}</div>}

        <ul className="flex items-center gap-0.5 sm:gap-1">
          {navItems.map((item) => (
            <li key={item.link}>
              <NavLink
                to={item.link}
                end
                aria-label={item.name}
                className={({ isActive }) =>
                  cn(
                    "flex items-center rounded-full px-3 py-2 text-sm font-medium transition-colors sm:px-4",
                    isActive ? "bg-white/10 text-ink" : "text-ink-muted hover:bg-white/5 hover:text-ink"
                  )
                }
              >
                {item.icon && <span className="block sm:hidden">{item.icon}</span>}
                <span className={cn(item.icon ? "hidden sm:block" : "block")}>{item.name}</span>
              </NavLink>
            </li>
          ))}
        </ul>

        {action && (
          <>
            <div aria-hidden="true" className="mx-1 h-5 w-px bg-white/10" />
            {action}
          </>
        )}
      </div>
    </motion.nav>
  );
}
