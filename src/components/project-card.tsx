import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import { LogoMark } from "@/components/logo";
import type { Project } from "@/data/profile";
import { cn } from "@/lib/utils";

// fundos alternados nas cores da marca (texto sempre preto)
const tones = ["bg-lilas", "bg-creme", "bg-lilas-claro", "bg-lilas-profundo"];

/** Card do modelo: fundo colorido, tela no meio, título embaixo e selo no canto. */
export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  const card = (
    <div
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-preto/10 p-5 text-preto",
        tones[index % tones.length],
      )}
    >
      <div className="mx-auto mt-8 aspect-[4/3] w-[76%] overflow-hidden rounded-lg bg-white/70">
        {project.cover ? (
          <img
            src={project.cover}
            alt={`Tela do projeto ${project.title}`}
            className="h-full w-full object-cover object-left-top transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <LogoMark className="h-12 opacity-20" />
          </div>
        )}
      </div>
      <span className="absolute right-4 top-4 rounded-full bg-preto px-3 py-1.5 text-xs font-bold text-white">
        {project.comingSoon ? (
          "Em breve"
        ) : (
          <span className="flex items-center gap-1">
            {project.caseStudy ? "Estudo de caso" : "Ver projeto"} <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        )}
      </span>
      <h3 className="mt-6 text-2xl leading-tight tracking-tight">{project.title}</h3>
      {!project.comingSoon && <p className="mt-2">{project.summary}</p>}
    </div>
  );

  if (project.comingSoon) return card;
  return (
    <Link to={`/projetos/${project.slug}`} className="block h-full rounded-2xl">
      {card}
    </Link>
  );
}
