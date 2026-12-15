import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ExternalLink, Github } from "lucide-react";

import { CaseStudyView } from "@/components/case-study/case-study-view";
import { LogoMark } from "@/components/logo";
import {
  ProjectMeta,
  ProjectSectionNav,
  ProjectSections,
} from "@/components/project-details/project-sections";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/profile";
import NaoEncontrada from "./nao-encontrada";

/** Página de um projeto. Com estudo de caso, usa a página completa; sem ele, capa, texto e galeria. */
export default function DetalheProjeto() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) return <NaoEncontrada />;
  if (project.caseStudy)
    return (
      <CaseStudyView project={{ ...project, caseStudy: project.caseStudy }} />
    );

  // o próximo da lista (volta ao primeiro no fim), sem contar os que ainda não têm página
  const linkable = projects.filter((p) => !p.comingSoon);
  const next = linkable[(linkable.indexOf(project) + 1) % linkable.length];
  const tags = project.tags.filter((t) => t !== "Trabalho independente");

  return (
    <article>
      <header className="container pb-12 pt-10">
        <Button variant="ghost" size="sm" asChild className="-ml-3 mb-8">
          <Link to="/projetos">
            <ArrowLeft /> Voltar para projetos
          </Link>
        </Button>

        <Reveal>
          {project.independent && (
            <p className="mb-4 flex items-center gap-2 text-sm font-bold">
              <span
                className="h-3 w-3 rounded-sm bg-lilas-profundo"
                aria-hidden="true"
              />
              Trabalho independente
            </p>
          )}
          <h1 className="max-w-4xl text-4xl leading-[1.05] tracking-tight sm:text-6xl">
            {project.title}
          </h1>
          {project.summary && (
            <p className="mt-5 max-w-2xl text-xl text-muted-foreground">
              {project.summary}
            </p>
          )}
          {tags.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {tags.map((t) => (
                <li
                  key={t}
                  className="rounded-3xl border border-preto/25 bg-lilas-claro px-4 py-1.5 text-sm font-medium"
                >
                  {t}
                </li>
              ))}
            </ul>
          )}
          {(project.link || project.repo) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.link && (
                <Button size="lg" asChild>
                  <a href={project.link} target="_blank" rel="noreferrer">
                    <ExternalLink /> Ver site
                  </a>
                </Button>
              )}
              {project.repo && (
                <Button size="lg" variant="outline" asChild>
                  <a href={project.repo} target="_blank" rel="noreferrer">
                    <Github /> Código
                  </a>
                </Button>
              )}
            </div>
          )}
          {project.details && <ProjectSectionNav details={project.details} />}
          {project.details && <ProjectMeta details={project.details} />}
        </Reveal>

        <Reveal delay={150} className="mt-12">
          <div className="overflow-hidden rounded-2xl border border-preto/10 bg-lilas">
            {project.cover ? (
              <img
                src={project.cover}
                alt={`Capa do projeto ${project.title}`}
                className="block w-full"
              />
            ) : (
              <div className="flex aspect-video items-center justify-center">
                <LogoMark className="h-24" />
              </div>
            )}
          </div>
        </Reveal>
      </header>

      <section className="bg-white py-20">
        <div className="container grid gap-10 lg:grid-cols-[1fr_2fr]">
          <Reveal from="left">
            <h2 className="text-3xl tracking-tight sm:text-4xl">
              Sobre o projeto
            </h2>
          </Reveal>
          <Reveal delay={100}>
            {project.description ? (
              <p className="whitespace-pre-line text-lg leading-relaxed text-preto/85">
                {project.description}
              </p>
            ) : (
              <p className="text-lg text-muted-foreground">
                Em breve, mais detalhes sobre este projeto.
              </p>
            )}
          </Reveal>
        </div>

        {project.gallery && project.gallery.length > 0 && (
          <div className="container mt-16 grid gap-6 md:grid-cols-2">
            {project.gallery.map((src, i) => (
              <Reveal
                key={src}
                delay={(i % 2) * 120}
                className={i === 0 ? "md:col-span-2" : undefined}
              >
                <img
                  src={src}
                  alt={`${project.title}, imagem ${i + 1}`}
                  className="block w-full rounded-2xl border border-preto/10"
                  loading="lazy"
                />
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {project.details && (
        <ProjectSections details={project.details} title={project.title} />
      )}

      {next && next !== project && (
        <Link
          to={`/projetos/${next.slug}`}
          className="group block bg-preto py-16 text-white transition-colors hover:bg-preto/95"
        >
          <div className="container flex items-center justify-between gap-6">
            <div>
              <p className="text-sm text-white/60">Próximo projeto</p>
              <p className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-5xl">
                {next.title}
              </p>
            </div>
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-lilas text-preto transition-transform group-hover:translate-x-1">
              <ArrowRight />
            </span>
          </div>
        </Link>
      )}
    </article>
  );
}
