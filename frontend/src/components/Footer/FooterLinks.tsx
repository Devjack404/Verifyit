import { Link } from "react-router-dom";

export default function FooterLinks() {
  return (
    <div className="flex gap-8 text-ink-muted">
      <Link to="/about" className="hover:text-accent-text">Tentang</Link>
      <a href="https://github.com/Devjack404/Verifyit" target="_blank" rel="noreferrer" className="hover:text-accent-text">
        GitHub
      </a>
    </div>
  );
}
