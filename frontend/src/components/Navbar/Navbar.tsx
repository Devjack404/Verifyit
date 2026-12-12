import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  Navbar as ResizableNavbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "../ui/resizable-navbar";
import { cn } from "../../lib/utils";

const MENU = [
  { name: "Beranda", link: "/" },
  { name: "Tentang", link: "/about" },
];

// Halaman yang bagian atasnya memakai latar animasi penuh layar.
// Di sana latar sengaja dimulai dari tepi atas (di belakang navbar), jadi tidak perlu ruang kosong.
const HALAMAN_LATAR_PENUH = ["/", "/analyze"];

// Tombol utama memakai warna aksen aplikasi (bukan putih seperti sumber)
const TOMBOL_UTAMA = "rounded-full bg-accent px-5 text-white hover:bg-accent-hover";

export default function Navbar() {
  const { pathname } = useLocation();
  const latarPenuh = HALAMAN_LATAR_PENUH.includes(pathname);
  const [menuHpTerbuka, setMenuHpTerbuka] = useState(false);

  // Tutup menu HP setiap kali pindah halaman
  useEffect(() => setMenuHpTerbuka(false), [pathname]);

  return (
    <>
      <ResizableNavbar>
        {/* Navigasi laptop/desktop */}
        <NavBody>
          <NavbarLogo />
          <NavItems items={MENU} />
          <div className="flex items-center gap-4">
            <NavbarButton as={Link} to="/analyze" variant="primary" className={TOMBOL_UTAMA}>
              Analisis URL
            </NavbarButton>
          </div>
        </NavBody>

        {/* Navigasi HP dan tablet */}
        <MobileNav>
          <MobileNavHeader>
            <NavbarLogo />
            <MobileNavToggle
              isOpen={menuHpTerbuka}
              controls="menu-hp"
              onClick={() => setMenuHpTerbuka(!menuHpTerbuka)}
            />
          </MobileNavHeader>

          <MobileNavMenu id="menu-hp" isOpen={menuHpTerbuka} onClose={() => setMenuHpTerbuka(false)}>
            {MENU.map((item, idx) => (
              <NavLink
                key={`mobile-link-${idx}`}
                to={item.link}
                end
                onClick={() => setMenuHpTerbuka(false)}
                className={({ isActive }) =>
                  cn(
                    "relative w-full rounded-lg px-3 py-2 text-base text-neutral-600 dark:text-neutral-300",
                    isActive && "bg-white/10 font-semibold dark:text-white",
                  )
                }
              >
                <span className="block">{item.name}</span>
              </NavLink>
            ))}
            <div className="flex w-full flex-col gap-4">
              <NavbarButton
                as={Link}
                to="/analyze"
                onClick={() => setMenuHpTerbuka(false)}
                variant="primary"
                className={cn(TOMBOL_UTAMA, "w-full py-3")}
              >
                Analisis URL
              </NavbarButton>
            </div>
          </MobileNavMenu>
        </MobileNav>
      </ResizableNavbar>

      {/* Ruang kosong setinggi navbar supaya konten paling atas tidak tertutup */}
      {!latarPenuh && <div aria-hidden="true" className="h-24" />}
    </>
  );
}
