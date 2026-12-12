import { useId } from "react";
import { Link } from "react-router-dom";
import { cn } from "../../lib/utils";

// Logo: ikon perisai (SVG) + nama sebagai teks biasa, jadi ikut font aplikasi (Google Sans)
// dan tetap tajam di semua ukuran.
const UKURAN = {
  sm: { ikon: "h-7 w-7", teks: "text-base", xai: "text-sm" },
  md: { ikon: "h-9 w-9", teks: "text-xl", xai: "text-base" },
};

export default function Logo({ size = "md" }: { size?: keyof typeof UKURAN }) {
  const u = UKURAN[size];
  // id gradien harus unik: logo bisa muncul beberapa kali (navbar laptop, navbar HP, footer)
  const id = useId();
  const perisai = `perisai-${id}`;
  const centang = `centang-${id}`;
  return (
    <Link to="/" aria-label="VerifyIt XAI, ke beranda" className="inline-flex items-center gap-2">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="8 6 76 80"
        className={cn("shrink-0", u.ikon)}
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={perisai} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
          <linearGradient id={centang} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
        </defs>
        <g transform="translate(6, 5)">
          {/* Perisai */}
          <path
            d="M40 8 C58 8 72 15 74 30 C74 54 40 76 40 76 C40 76 6 54 6 30 C8 15 22 8 40 8 Z"
            stroke={`url(#${perisai})`}
            strokeWidth="6.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Centang */}
          <path
            d="M25 40 L35 51 L56 26"
            stroke={`url(#${centang})`}
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="56" cy="26" r="3.5" fill="#06b6d4" />
          <circle cx="25" cy="40" r="3" fill="#2563eb" />
        </g>
      </svg>
      <span className={cn("font-bold tracking-tight text-ink", u.teks)} aria-hidden="true">
        Verify<span className="text-accent-text">It</span>{" "}
        <span className={cn("font-semibold text-ink-muted", u.xai)}>XAI</span>
      </span>
    </Link>
  );
}
