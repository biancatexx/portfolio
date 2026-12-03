import { useEffect, type CSSProperties } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { PresentationBlock } from "@/components/presentation/blocks";
import { presentations } from "@/data/presentations";
import NaoEncontrada from "./nao-encontrada";

/** Página de apresentação estilo Behance: módulos em tela cheia, na identidade do cliente. */
export default function Apresentacao() {
  const { slug } = useParams();
  const p = slug ? presentations[slug] : undefined;

  // carrega a fonte do cliente só nesta página
  useEffect(() => {
    if (!p?.theme.font) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = p.theme.font.googleUrl;
    document.head.appendChild(link);
    return () => link.remove();
  }, [p]);

  if (!p) return <NaoEncontrada />;

  const style = {
    "--p-primary": p.theme.primary,
    "--p-dark": p.theme.dark,
    "--p-light": p.theme.light,
    "--p-accent": p.theme.accent,
    "--p-ink": p.theme.ink,
    fontFamily: p.theme.font ? `"${p.theme.font.family}", system-ui, sans-serif` : undefined,
  } as CSSProperties;

  return (
    <div style={style} className="presentation">
      <div className="fixed bottom-5 left-5 z-30">
        <Link
          to={`/projetos/${p.slug}`}
          className="inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-[var(--p-ink)] ring-1 ring-black/10 backdrop-blur transition-colors hover:bg-white"
        >
          <ArrowLeft className="h-4 w-4" /> Estudo de caso
        </Link>
      </div>
      {p.blocks.map((block, i) => (
        <PresentationBlock key={i} block={block} index={i} />
      ))}
    </div>
  );
}
