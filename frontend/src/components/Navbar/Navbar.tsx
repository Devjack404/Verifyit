import { Link, useLocation } from "react-router-dom";
import Logo from "./Logo";
import { FloatingNav } from "../ui/floating-navbar";
import { HomeIcon, InfoIcon } from "../icons/Icons";

const MENU = [
  { name: "Beranda", link: "/", icon: <HomeIcon className="h-4 w-4" /> },
  { name: "Tentang", link: "/about", icon: <InfoIcon className="h-4 w-4" /> },
];

// Halaman yang bagian atasnya memakai latar animasi penuh layar.
// Di sana latar sengaja dimulai dari tepi atas (di belakang navbar), jadi tidak perlu ruang kosong.
const HALAMAN_LATAR_PENUH = ["/", "/analyze"];

export default function Navbar() {
  const { pathname } = useLocation();
  const latarPenuh = HALAMAN_LATAR_PENUH.includes(pathname);
  return (
    <>
      <FloatingNav
        brand={<Logo className="h-7 w-auto sm:h-8" />}
        navItems={MENU}
        action={
          <Link
            to="/analyze"
            className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-white transition hover:bg-accent-hover sm:px-5"
          >
            <span className="sm:hidden">Analisis</span>
            <span className="hidden sm:inline">Analisis URL</span>
          </Link>
        }
      />
      {/* Ruang kosong setinggi navbar supaya konten paling atas tidak tertutup */}
      {!latarPenuh && <div aria-hidden="true" className="h-20" />}
    </>
  );
}
