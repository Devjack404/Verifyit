import { Link } from "react-router-dom";

export default function FooterLinks() {
  return (
    <div className="flex gap-8 text-gray-700">
      <Link to="/about" className="hover:text-blue-800">Tentang</Link>
      <a href="https://github.com/Devjack404/Verifyit" target="_blank" rel="noreferrer" className="hover:text-blue-800">
        GitHub
      </a>
    </div>
  );
}
