import { Link } from "react-router-dom";

import { LogoMark } from "@/components/logo";

export const navLinks = [
  { to: "/#sobre", label: "Sobre" },
  { to: "/projetos", label: "Projetos" },
  { to: "/#contato", label: "Contato" },
];

/** Menu em pílula preta, centralizado, que acompanha a rolagem. */
export function Header() {
  return (
    <header className="pointer-events-none sticky top-0 z-40 flex justify-center px-4 py-5">
      <nav
        aria-label="Principal"
        className="pointer-events-auto flex items-center gap-1 rounded-full border border-white/15 bg-preto py-1.5 pl-2 pr-3 text-white"
      >
        <Link
          to="/"
          aria-label="Bianca Teixeira, início"
          className="mr-1 flex h-11 w-12 items-center justify-center rounded-full transition-colors hover:bg-white/10"
        >
          <LogoMark className="h-6" />
        </Link>
        {navLinks.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className="rounded-full px-3 py-2.5 text-sm font-medium transition-colors hover:bg-white/10 sm:px-4"
          >
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
