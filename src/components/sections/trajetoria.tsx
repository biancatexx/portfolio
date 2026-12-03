import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { certifications, education, experiences, services } from "@/data/profile";
import { cn } from "@/lib/utils";

function Title({ children }: { children: string }) {
  return <h2 className="mb-8 text-3xl tracking-tight sm:text-4xl">{children}</h2>;
}

/** Formação, certificações, serviços e experiências, sobre o mesmo fundo creme → lilás claro. */
export function Trajetoria() {
  const jobs = experiences.filter((e) => e.featured);

  return (
    <div className="bg-creme-lilas">
      <section id="formacao" className="container pt-24">
        <Reveal>
          <Title>Formação Acadêmica</Title>
        </Reveal>
        <div className="grid gap-8 md:grid-cols-2">
          {education.map((ed, i) => (
            <Reveal key={ed.course} delay={i * 120}>
              <div className="border-l-2 border-malva pl-5">
                <p className="font-display font-bold text-malva">{ed.period}</p>
                <p className="mt-1 text-lg uppercase">
                  <strong className="font-bold">{ed.degree}</strong> {ed.course}
                </p>
                <p className="mt-1 text-muted-foreground">{ed.institution}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="certificacoes" className="container pt-24">
        <Reveal>
          <Title>Certificações Extracurriculares</Title>
          <ul className="flex max-w-4xl flex-wrap gap-3">
            {certifications.map((c) => (
              <li key={c} className="rounded-3xl border border-preto/50 px-5 py-2 text-sm font-medium">
                {c}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section id="servicos" className="pt-24">
        <Reveal className="container">
          <Title>Serviços</Title>
        </Reveal>
        <ul className="grid border-y border-preto/10 bg-lilas sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <li
              key={s.title}
              className="flex flex-col border-preto/10 [&:not(:last-child)]:border-b sm:border-r lg:[&:not(:last-child)]:border-b-0"
            >
              <div className="flex-1 px-8 pb-10 pt-14">
                <h3 className="text-2xl tracking-tight">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-preto/80">{s.text}</p>
              </div>
              <Link
                to="/#contato"
                aria-label={`Saiba mais sobre ${s.title}`}
                className="group flex items-center gap-2 border-t border-preto/10 px-8 py-5 text-sm font-bold uppercase tracking-wide transition-colors hover:bg-lilas-profundo"
              >
                Saiba mais <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="experiencia" className="container py-24">
        <Reveal>
          <Title>Experiências Profissionais</Title>
        </Reveal>
        <ol>
          {jobs.map((job, i) => (
            <li key={`${job.company}-${job.period}`} className="relative pb-12 pl-12 last:pb-0">
              <span
                className={cn("absolute left-0 top-1 h-5 w-5 rounded-full", i === 0 ? "bg-malva" : "bg-preto")}
                aria-hidden="true"
              />
              {i < jobs.length - 1 && (
                <span
                  className={cn(
                    "absolute -bottom-1 left-[9px] top-6 border-l-2 border-preto/40",
                    job.company === jobs[i + 1].company && "border-dashed",
                  )}
                  aria-hidden="true"
                />
              )}
              <Reveal from="left" delay={i * 80}>
                <h3 className="text-xl tracking-tight">{job.company}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{job.period}</p>
                <p className="mt-1 font-bold">{job.role}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
