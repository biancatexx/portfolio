import { Link } from "react-router-dom";

import { LogoMark } from "@/components/logo";

export const navLinks = [
  { to: "/#sobre", label: "Sobre" },
  { to: "/#servicos", label: "Serviços" },
  { to: "/projetos", label: "Projetos" },
  { to: "/#contato", label: "Contato" },
];

/** Menu em pílula preta, centralizado, que acompanha a rolagem. */
export function Header() {
  return (
    <header className="pointer-events-none sticky top-0 z-40 flex justify-center px-4 py-5">
      <nav
        aria-label="Principal"
        className="pointer-events-auto flex items-center rounded-full border sm:gap-1 border-white/15 bg-preto py-1.5 pl-1.5 pr-2 sm:pr-3 text-white"
      >
        <Link
          to="/"
          aria-label="Bianca Teixeira, início"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-white/10"
        >
          <LogoMark className="h-6" />
        </Link>
        {navLinks.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className="rounded-full px-2 py-2.5 text-[13px] font-medium min-[400px]:px-3 min-[400px]:text-sm transition-colors hover:bg-white/10 sm:px-4"
          >
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
