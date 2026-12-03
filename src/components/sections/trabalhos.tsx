import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { Sparkle } from "@/components/sparkle";
import { Button } from "@/components/ui/button";
import { projects, tools } from "@/data/profile";

/** Faixa de ferramentas, trabalhos independentes e o estudo de caso em destaque. */
export function Trabalhos() {
  const independent = projects.filter((p) => p.independent);
  const study = projects.find((p) => p.caseStudy);

  return (
    <section id="projetos" className="bg-preto text-white">
      <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-b border-white/25 px-6 py-6">
        {tools.map((t) => (
          <li key={t} className="flex items-center gap-8 font-display font-bold">
            {t} <Sparkle className="h-3.5 w-3.5 text-lilas" />
          </li>
        ))}
      </ul>

      <div className="container py-24">
        <Reveal className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl tracking-tight text-lilas sm:text-4xl">Trabalhos Independentes</h2>
          <Button variant="secondary" asChild>
            <Link to="/projetos">
              Ver todos <ArrowRight />
            </Link>
          </Button>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2">
          {independent.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 120}>
              <ProjectCard project={p} index={i} />
            </Reveal>
          ))}
        </div>

        {study && (
          <div className="mt-24">
            <Reveal>
              <h2 className="mb-10 text-3xl tracking-tight text-lilas sm:text-4xl">Estudo de caso</h2>
            </Reveal>
            <Reveal>
              <Link
                to={`/projetos/${study.slug}`}
                className="group grid items-center overflow-hidden rounded-2xl bg-lilas text-preto lg:grid-cols-[1fr_1.3fr]"
              >
                <div className="p-8 sm:p-12">
                  <h3 className="text-3xl tracking-tight">{study.title}</h3>
                  <p className="mt-4 text-lg leading-relaxed">{study.summary}</p>
                  <span className="mt-8 inline-flex items-center gap-2 rounded-full bg-preto px-6 py-3 text-sm font-bold text-white">
                    Ver estudo de caso
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
                {study.cover && (
                  <img
                    src={study.cover}
                    alt={`Tela do projeto ${study.title}`}
                    className="aspect-[4/3] h-full w-full object-cover object-left-top"
                    loading="lazy"
                  />
                )}
              </Link>
            </Reveal>
          </div>
        )}
      </div>
    </section>
  );
}
