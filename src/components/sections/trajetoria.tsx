import { Reveal } from "@/components/reveal";
import { certifications, education, experiences } from "@/data/profile";
import { cn } from "@/lib/utils";

function Title({ children }: { children: string }) {
  return <h2 className="mb-8 text-3xl tracking-tight sm:text-4xl">{children}</h2>;
}

/** Formação, certificações e experiências, sobre o mesmo fundo creme → lilás claro. */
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
