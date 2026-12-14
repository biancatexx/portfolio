import { Reveal } from "@/components/reveal";
import { certifications, education, experiences } from "@/data/profile";
import { cn } from "@/lib/utils";

function Title({ children }: { children: string }) {
  return (
    <h2 className="mb-8 text-3xl tracking-tight sm:text-4xl">{children}</h2>
  );
}

/** Formação, experiências e certificações, sobre o mesmo fundo creme → lilás claro. */
export function Trajetoria() {
  const jobs = experiences.filter((e) => e.featured);

  return (
    <div className="bg-creme">
      <section id="formacao" className="container pt-24">
        <Reveal>
          <Title>Formação Acadêmica</Title>
        </Reveal>
        <ul className="border-b border-preto">
          {education.map((ed, i) => (
            <li key={ed.course} className="group border-t border-preto">
              <Reveal delay={i * 120}>
                <div className="grid gap-x-10 gap-y-4 py-7 md:grid-cols-[18rem_1fr_auto] md:items-center md:py-8">
                  <p className="font-display text-2xl font-bold leading-none tracking-tight lg:text-3xl">
                    <span className="relative isolate inline-block">
                      <span
                        className="absolute inset-x-0 bottom-[-0.06em] -z-10 h-[0.3em] rounded-sm bg-lilas-profundo transition-all duration-300 group-hover:h-[1.15em]"
                        aria-hidden="true"
                      />
                      {ed.degree}
                    </span>
                  </p>
                  <div>
                    <h3 className="text-xl leading-tight tracking-tight">
                      {ed.course}
                    </h3>
                    <p className="mt-1 text-muted-foreground">
                      {ed.institution}
                    </p>
                  </div>
                  <p className="text-muted-foreground">{ed.period}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section id="experiencia" className="container pt-24">
        <Reveal>
          <Title>Experiências Profissionais</Title>
        </Reveal>
        <ol>
          {jobs.map((job, i) => (
            <li
              key={`${job.company}-${job.period}`}
              className="relative pb-12 pl-12"
            >
              <span
                className={cn(
                  "absolute left-0 top-1 h-5 w-5 rounded-full",
                  i === 0 ? "bg-lilas-profundo" : "bg-preto",
                )}
                aria-hidden="true"
              />
              {
                <span
                  className={cn(
                    "absolute -bottom-1 left-[9px] top-6 border-l-2 border-preto/40",
                    i === 0 && "border-dashed",
                  )}
                  aria-hidden="true"
                />
              }
              <Reveal from="left" delay={i * 80}>
                <h3 className="text-xl tracking-tight">{job.company}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {job.period}
                  {job.location && ` · ${job.location}`}
                </p>
                <p className="mt-1 font-bold">{job.role}</p>
                <p className="mt-2 max-w-2xl text-preto/80">
                  {job.description}
                </p>
                {job.highlights.length > 0 && (
                  <ul className="mt-3 flex max-w-2xl flex-wrap gap-2">
                    {job.highlights.map((h) => (
                      <li
                        key={h}
                        className="rounded-3xl border border-preto/25 bg-lilas-claro px-3 py-1 text-xs font-medium"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section id="certificacoes" className="container py-24">
        <Reveal>
          <Title>Certificações Extracurriculares</Title>
          <ul className="flex max-w-4xl flex-wrap gap-3">
            {certifications.map((c) => (
              <li
                key={c}
                className="rounded-3xl border border-preto/25 bg-lilas-claro px-5 py-2 text-sm font-medium"
              >
                {c}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
    </div>
  );
}
