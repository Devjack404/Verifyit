import { NavLink } from "react-router-dom";

const LINKS = [
  { to: "/", label: "Beranda" },
  { to: "/about", label: "Tentang" },
];

export default function NavLinks() {
  return (
    <ul className="hidden items-center gap-8 text-sm sm:flex">
      {LINKS.map((l) => (
        <li key={l.to}>
          <NavLink
            to={l.to}
            end
            className={({ isActive }) =>
              isActive ? "font-semibold text-blue-800" : "text-gray-700 hover:text-blue-800"
            }
          >
            {l.label}
          </NavLink>
        </li>
      ))}
    </ul>
  );
}
