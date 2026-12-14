import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import { LogoMark } from "@/components/logo";
import type { Project } from "@/data/profile";

/** Card do modelo: fundo creme, tela no meio, título embaixo e selo no canto. */
export function ProjectCard({ project }: { project: Project }) {
  // "Trabalho independente" já é o título da seção, então não vira tag no card
  const allTags = project.tags.filter((t) => t !== "Trabalho independente");
  // sem estudo de caso, o selo do canto mostra a primeira tag (ex.: "Redesign de site")
  const tagBadge = project.caseStudy ? undefined : allTags[0];
  const badge = project.caseStudy
    ? "Estudo de caso"
    : (tagBadge ?? (project.comingSoon ? "Em breve" : "Ver projeto"));
  const tags = tagBadge ? allTags.slice(1) : allTags;
  const card = (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-preto/10 bg-creme p-5 text-preto">
      <div className="mx-auto aspect-[16/10] w-full overflow-hidden rounded-lg bg-white/70">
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
      <span className="absolute right-8 top-8 z-10 rounded-full bg-preto px-3 py-1.5 text-xs font-bold text-white">
        <span className="flex items-center gap-1">
          {badge}
          {!project.comingSoon && <ArrowUpRight className="h-3.5 w-3.5" />}
        </span>
      </span>
      <h3 className="mt-6 text-2xl leading-tight tracking-tight">
        {project.title}
      </h3>
      {!project.comingSoon && project.summary && (
        <p className="mt-2">{project.summary}</p>
      )}
      {tags.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-2">
          {tags.map((t) => (
            <li
              key={t}
              className="rounded-full border border-preto/25 bg-white/60 px-3 py-1 text-xs font-medium"
            >
              {t}
            </li>
          ))}
        </ul>
      )}
    </div>
  );

  if (project.comingSoon) return card;
  return (
    <Link to={`/projetos/${project.slug}`} className="block h-full rounded-2xl">
      {card}
    </Link>
  );
}
