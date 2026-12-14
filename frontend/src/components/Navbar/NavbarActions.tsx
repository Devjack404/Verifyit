import { Link } from "react-router-dom";

export default function NavActions() {
  return (
    <Link
      to="/analyze"
      className="rounded-3xl bg-accent px-6 py-3 text-sm font-medium text-white transition hover:bg-accent-hover"
    >
      Analisis URL
    </Link>
  );
}
