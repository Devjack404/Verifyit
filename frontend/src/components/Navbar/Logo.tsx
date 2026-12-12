import { Link } from "react-router-dom";

export default function Logo({ className = "h-10 w-auto" }: { className?: string }) {
  return (
    <Link to="/" aria-label="VerifyIt XAI, ke beranda" className="inline-flex">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 380 90"
        className={className}
        fill="none"
        role="img"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="v-shield-grad"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>

          <linearGradient
            id="v-check-grad"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
        </defs>

        {/* Icon Mark */}
        <g transform="translate(10, 5)">
          {/* Outer Geometric Shield Frame */}
          <path
            d="M40 8 C58 8 72 15 74 30 C74 54 40 76 40 76 C40 76 6 54 6 30 C8 15 22 8 40 8 Z"
            stroke="url(#v-shield-grad)"
            strokeWidth="6.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />

          {/* Checkmark */}
          <path
            d="M25 40 L35 51 L56 26"
            stroke="url(#v-check-grad)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />

          {/* Link Node Accents */}
          <circle cx="56" cy="26" r="3.5" fill="#06b6d4" />
          <circle cx="25" cy="40" r="3" fill="#2563eb" />
        </g>

        {/* Typography */}
        <text
          x="102"
          y="56"
          fontFamily="'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
          fontWeight="800"
          fontSize="40"
          fill="#f4f4f5"
          letterSpacing="-1"
        >
          Verify
          <tspan fill="#60a5fa">It</tspan>
          <tspan fill="#a1a1aa" fontWeight="700" fontSize="34" dx="12">XAI</tspan>
        </text>
      </svg>
    </Link>
  );
}