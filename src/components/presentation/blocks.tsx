import { Fragment, type ReactNode } from "react";
import { ArrowRight, Check } from "lucide-react";

import { BeforeAfter } from "@/components/case-study/before-after";
import { Reveal } from "@/components/reveal";
import type { Block } from "@/data/presentation";
import { cn } from "@/lib/utils";
import { Browser, Laptop, MacBook, Phone } from "./devices";

type Tone = "white" | "light" | "dark" | "primary";

const toneClass: Record<Tone, string> = {
  white: "bg-white text-[var(--p-ink)]",
  light: "bg-[var(--p-light)] text-[var(--p-ink)]",
  dark: "bg-[var(--p-dark)] text-white",
  primary: "bg-[var(--p-primary)] text-white",
};

function Module({ tone, children, className }: { tone: Tone; children: ReactNode; className?: string }) {
  return (
    <section className={cn("py-24 sm:py-32", toneClass[tone], className)}>
      <div className="mx-auto w-full max-w-6xl px-6">{children}</div>
    </section>
  );
}

function Eyebrow({ children, onDark }: { children: ReactNode; onDark?: boolean }) {
  return (
    <p
      className={cn(
        "mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em]",
        onDark ? "text-white/80" : "opacity-70",
      )}
    >
      <span className="h-1 w-8 rounded-full bg-[var(--p-accent)]" aria-hidden="true" />
      {children}
    </p>
  );
}

function Title({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={cn("max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl", className)}>
      {children}
    </h2>
  );
}

export function PresentationBlock({ block, index }: { block: Block; index: number }) {
  switch (block.type) {
    case "cover":
      return (
        <section
          className="relative isolate overflow-hidden text-white"
          style={{ background: "linear-gradient(160deg, #0a2a30 0%, #061c21 55%, #04161a 100%)" }}
        >
          {/* brilhos de cor, como nas capas do Behance */}
          <div
            className="pointer-events-none absolute -right-40 -top-56 -z-10 h-[38rem] w-[38rem] rounded-full opacity-60 blur-[120px]"
            style={{ backgroundColor: "var(--p-primary)" }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-64 right-[8%] -z-10 h-[32rem] w-[32rem] rounded-full opacity-45 blur-[120px]"
            style={{ backgroundColor: "oklch(0.64 0.14 155)" }}
            aria-hidden="true"
          />

          <div className="mx-auto grid min-h-[88vh] max-w-[90rem] items-center gap-12 py-20 pl-6 lg:grid-cols-[0.8fr_1.2fr] lg:pl-24">
            <Reveal from="left" className="pr-6">
              <img src={block.logo} alt="Aprender" className="h-12 w-auto sm:h-14" />
              <h1 className="mt-6 text-3xl font-semibold leading-tight sm:text-4xl">{block.title}</h1>
              <p className="mt-4 max-w-sm text-white/70">{block.subtitle}</p>
              <ul className="mt-10 flex flex-wrap gap-2 text-sm text-white/70">
                {block.meta.map((m) => (
                  <li key={m.label} className="rounded-full border border-white/15 px-3 py-1">
                    {m.value}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal from="right" delay={150} className="relative">
              {/* notebook maior que a coluna, saindo pela borda direita */}
              <div className="relative w-[118%] lg:w-[112%]">
                {block.phone && (
                  <div className="absolute -right-[6%] top-[-6%] hidden w-[24%] sm:block" aria-hidden="true">
                    <div className="rounded-[1.6rem] bg-[#0d0d0f] p-[4%] ring-1 ring-white/10">
                      <div className="overflow-hidden rounded-[1.2rem] bg-white">
                        <img src={block.phone} alt="" className="block w-full" />
                      </div>
                    </div>
                  </div>
                )}
                <MacBook className="relative">
                  <img src={block.screen} alt="Novo site do Aprender" className="block w-full" />
                </MacBook>
              </div>
            </Reveal>
          </div>
          <div className="flex h-2" aria-hidden="true">
            {["#00acc6", "oklch(0.64 0.14 155)", "oklch(0.81 0.14 115)", "oklch(0.86 0.11 72)", "oklch(0.77 0.16 78)"].map((c) => (
              <span key={c} className="flex-1" style={{ backgroundColor: c }} />
            ))}
          </div>
        </section>
      );

    case "intro":
      return (
        <Module tone="white">
          <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr]">
            <Reveal from="left">
              <Eyebrow>{block.eyebrow}</Eyebrow>
              <Title>{block.title}</Title>
            </Reveal>
            <Reveal from="right" className="space-y-5 text-lg leading-relaxed opacity-80 lg:pt-12">
              {block.text.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </Reveal>
          </div>
          {block.meta && (
            <Reveal>
              <dl className="mt-16 grid gap-8 border-t pt-8 sm:grid-cols-3">
                {block.meta.map((m) => (
                  <div key={m.label}>
                    <dt className="text-xs uppercase tracking-[0.18em] opacity-60">{m.label}</dt>
                    <dd className="mt-1 text-lg font-semibold">{m.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          )}
        </Module>
      );

    case "problems":
      return (
        <Module tone="light">
          <Reveal>
            <Eyebrow>{block.eyebrow}</Eyebrow>
            <Title>{block.title}</Title>
            {block.text && <p className="mt-5 max-w-2xl text-lg opacity-75">{block.text}</p>}
          </Reveal>
          <div className="mt-16 grid gap-8 md:grid-cols-2">
            {block.items.map((p, i) => (
              <Reveal key={p.title} from={i % 2 ? "right" : "left"} delay={(i % 2) * 120}>
                {p.image && (
                  <Browser>
                    <img src={p.image} alt={p.title} className="aspect-[16/10] w-full object-cover object-top" loading="lazy" />
                  </Browser>
                )}
                <div className="mt-6 flex gap-5">
                  <span className="text-5xl font-extrabold leading-none text-[var(--p-primary)]">0{i + 1}</span>
                  <div>
                    <h3 className="text-xl font-bold">{p.title}</h3>
                    <p className="mt-1 opacity-75">{p.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Module>
      );

    case "goals":
      return (
        <Module tone="primary">
          <Reveal>
            <Eyebrow onDark>{block.eyebrow}</Eyebrow>
            <Title>{block.title}</Title>
          </Reveal>
          <ol className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-white/25 sm:grid-cols-2">
            {block.items.map((g, i) => (
              <li key={g} className="bg-[var(--p-primary)] p-8">
                <Reveal delay={i * 100}>
                  <span className="text-sm font-bold text-white/70">Objetivo {i + 1}</span>
                  <p className="mt-3 text-2xl font-bold leading-snug sm:text-3xl">{g}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Module>
      );

    case "process":
      return (
        <Module tone="white">
          <Reveal>
            <Eyebrow>{block.eyebrow}</Eyebrow>
            <Title>{block.title}</Title>
          </Reveal>
          <ol className="relative mt-16 grid gap-10 md:grid-cols-5 md:gap-6">
            <span className="absolute left-0 right-0 top-6 hidden h-0.5 bg-[var(--p-primary)]/25 md:block" aria-hidden="true" />
            {block.steps.map((s, i) => (
              <li key={s.title} className="relative">
                <Reveal delay={i * 120}>
                  <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[var(--p-primary)] text-lg font-extrabold text-white">
                    {i + 1}
                  </span>
                  <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-[var(--p-primary)]">{s.phase}</p>
                  <h3 className="mt-1 text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed opacity-70">{s.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Module>
      );

    case "audience":
      return (
        <Module tone="light">
          <Reveal>
            <Eyebrow>{block.eyebrow}</Eyebrow>
            <Title>{block.title}</Title>
          </Reveal>
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {block.profiles.map((p, i) => (
              <Reveal key={p.name} from={i ? "right" : "left"} className="h-full">
                <div className="h-full rounded-2xl bg-white p-8">
                  <div className="flex items-center gap-4">
                    <span
                      className="flex h-14 w-14 items-center justify-center rounded-full text-xl font-extrabold text-white"
                      style={{ backgroundColor: i ? "var(--p-accent)" : "var(--p-primary)" }}
                    >
                      {p.name[0]}
                    </span>
                    <h3 className="text-2xl font-bold">{p.name}</h3>
                  </div>
                  <p className="mt-5 opacity-75">{p.description}</p>
                  <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] opacity-60">Precisa de</p>
                  <ul className="mt-3 space-y-2">
                    {p.needs.map((n) => (
                      <li key={n} className="flex gap-2">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--p-primary)]" /> {n}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Module>
      );

    case "sitemap":
      return (
        <Module tone="white">
          <Reveal>
            <Eyebrow>{block.eyebrow}</Eyebrow>
            <Title>{block.title}</Title>
          </Reveal>
          <Reveal className="mt-16">
            <div className="flex justify-center">
              <span className="rounded-xl bg-[var(--p-dark)] px-6 py-3 font-bold text-white">{block.root}</span>
            </div>
            <div className="mx-auto h-8 w-0.5 bg-[var(--p-primary)]/40" aria-hidden="true" />
            <div className="grid gap-6 border-t-2 border-[var(--p-primary)]/40 pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {block.groups.map((g) => (
                <div key={g.title}>
                  <p className="rounded-lg bg-[var(--p-primary)] px-4 py-2.5 text-center font-bold text-white">{g.title}</p>
                  <ul className="mt-3 space-y-2 border-l-2 border-[var(--p-primary)]/30 pl-4">
                    {g.items.map((it) => (
                      <li key={it} className="rounded-md bg-[var(--p-light)] px-3 py-2 text-sm">
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </Module>
      );

    case "flow":
      return (
        <Module tone="dark">
          <Reveal>
            <Eyebrow onDark>{block.eyebrow}</Eyebrow>
            <Title>{block.title}</Title>
          </Reveal>
          <ol className="mt-16 flex flex-wrap items-center gap-3">
            {block.steps.map((s, i) => (
              <Fragment key={s}>
                <Reveal delay={i * 90}>
                  <li
                    className={cn(
                      "rounded-full px-5 py-3 font-semibold",
                      i === 0 || i === block.steps.length - 1
                        ? "bg-[var(--p-accent)] text-[var(--p-ink)]"
                        : "border border-white/30",
                    )}
                  >
                    {s}
                  </li>
                </Reveal>
                {i < block.steps.length - 1 && <ArrowRight className="h-5 w-5 text-white/50" aria-hidden="true" />}
              </Fragment>
            ))}
          </ol>
        </Module>
      );

    case "wireframe":
      return (
        <Module tone="light">
          <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.4fr]">
            <Reveal from="left">
              <Eyebrow>{block.eyebrow}</Eyebrow>
              <Title className="sm:text-5xl">{block.title}</Title>
              <p className="mt-5 text-lg opacity-75">{block.text}</p>
            </Reveal>
            <Reveal from="right">
              <Wireframe />
            </Reveal>
          </div>
        </Module>
      );

    case "styleguide":
      return (
        <Module tone="white">
          <Reveal>
            <Eyebrow>{block.eyebrow}</Eyebrow>
            <Title>{block.title}</Title>
          </Reveal>

          <Reveal className="mt-16 grid gap-6 md:grid-cols-2">
            <div className="flex aspect-[2/1] items-center justify-center rounded-2xl bg-[var(--p-light)]">
              <img src={block.logo} alt="Logo" className="h-16 w-auto" />
            </div>
            <div className="flex aspect-[2/1] items-center justify-center rounded-2xl bg-[var(--p-dark)]">
              <img src={block.logoOnDark} alt="Logo em fundo escuro" className="h-16 w-auto" />
            </div>
          </Reveal>

          <Reveal className="mt-16">
            <h3 className="text-2xl font-bold">Cores da marca</h3>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {block.colors.map((c) => (
                <div key={c.code}>
                  <div className="aspect-[4/3] rounded-xl" style={{ backgroundColor: c.value }} />
                  <p className="mt-2 font-bold">{c.name}</p>
                  <p className="font-mono text-xs opacity-60">{c.value}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="mt-14">
            <h3 className="text-2xl font-bold">Escala do primary</h3>
            <div className="mt-6 flex overflow-hidden rounded-xl">
              {block.scale.map((s, i) => (
                <div
                  key={s.name}
                  className={cn("flex-1 px-2 py-6 text-center text-xs font-bold", i >= 5 ? "text-white" : "text-[var(--p-ink)]")}
                  style={{ backgroundColor: s.value }}
                >
                  {s.name}
                  <span className="mt-1 block font-mono font-normal opacity-80">{s.value}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="mt-14 grid gap-6 md:grid-cols-[1.3fr_1fr]">
            <div className="rounded-2xl bg-[var(--p-light)] p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] opacity-60">Tipografia</p>
              <p className="mt-4 text-8xl font-extrabold leading-none">Aa</p>
              <p className="mt-4 text-2xl font-bold">{block.font.family}</p>
              <p className="opacity-60">{block.font.weights}</p>
              <p className="mt-6 text-3xl font-extrabold">{block.font.sample}</p>
            </div>
            <div className="space-y-4 rounded-2xl bg-[var(--p-light)] p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] opacity-60">Componentes</p>
              <button type="button" className="w-full rounded-full bg-[var(--p-primary)] px-5 py-3 font-bold text-white">
                Ver cursos
              </button>
              <button type="button" className="w-full rounded-full border border-black/15 bg-white px-5 py-3 font-bold">
                Escolher cidade
              </button>
              <div className="flex flex-wrap gap-2 pt-2">
                {["Todas", "Direito", "Educação", "Saúde"].map((c, i) => (
                  <span
                    key={c}
                    className={cn(
                      "rounded-full border px-3 py-1 text-sm",
                      i === 0 ? "border-[var(--p-primary)] bg-[#e6f7fa] font-bold" : "border-black/10 bg-white",
                    )}
                  >
                    {c}
                  </span>
                ))}
              </div>
              <div className="rounded-full border border-black/10 bg-white px-4 py-3 text-sm opacity-60">Buscar cursos</div>
            </div>
          </Reveal>
        </Module>
      );

    case "screen":
      return (
        <Module tone={block.tone}>
          {(block.eyebrow || block.title) && (
            <Reveal className="mb-14 text-center">
              {block.eyebrow && (
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] opacity-70">{block.eyebrow}</p>
              )}
              {block.title && <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">{block.title}</h2>}
            </Reveal>
          )}
          <Reveal>
            <Laptop>
              <img src={block.image} alt={block.title ?? "Tela"} className="block w-full" loading={index < 2 ? "eager" : "lazy"} />
            </Laptop>
          </Reveal>
        </Module>
      );

    case "gallery":
      return (
        <Module tone="light">
          <Reveal>
            <Eyebrow>{block.eyebrow}</Eyebrow>
            <Title>{block.title}</Title>
          </Reveal>
          <div className="mt-16 grid gap-x-8 gap-y-12 md:grid-cols-2">
            {block.items.map((g, i) => (
              <Reveal key={g.image} from={i % 2 ? "right" : "left"} delay={(i % 2) * 120}>
                <figure>
                  <Browser>
                    <img src={g.image} alt={g.caption} className="block w-full" loading="lazy" />
                  </Browser>
                  <figcaption className="mt-4 font-semibold">{g.caption}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </Module>
      );

    case "beforeAfter":
      return (
        <Module tone="white">
          <Reveal>
            <Eyebrow>{block.eyebrow}</Eyebrow>
            <Title>{block.title}</Title>
            {block.text && <p className="mt-5 text-lg opacity-75">{block.text}</p>}
          </Reveal>
          <div className="mt-16 space-y-16">
            {block.pairs.map((p) => (
              <Reveal key={p.title}>
                <h3 className="mb-5 text-2xl font-bold">{p.title}</h3>
                <Browser>
                  <BeforeAfter before={p.before} after={p.after} alt={p.title} />
                </Browser>
              </Reveal>
            ))}
          </div>
        </Module>
      );

    case "mobile":
      return (
        <Module tone="primary">
          <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.2fr]">
            <Reveal from="left">
              <Eyebrow onDark>{block.eyebrow}</Eyebrow>
              <Title className="sm:text-5xl">{block.title}</Title>
              <p className="mt-5 max-w-md text-lg text-white/85">{block.text}</p>
            </Reveal>
            <div className="flex justify-center gap-6 sm:gap-10">
              {block.images.map((m, i) => (
                <Reveal key={m.src} delay={i * 150} className={cn(i % 2 === 1 && "sm:mt-16")}>
                  <Phone>
                    <img src={m.src} alt={m.label} className="block w-full" loading="lazy" />
                  </Phone>
                  <p className="mt-4 text-center text-sm font-bold uppercase tracking-[0.18em] text-white/80">{m.label}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </Module>
      );

    case "results":
      return (
        <Module tone="light">
          <Reveal>
            <Eyebrow>{block.eyebrow}</Eyebrow>
            <Title>{block.title}</Title>
          </Reveal>
          <div className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-black/10 sm:grid-cols-2 lg:grid-cols-4">
            {block.stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 100} className="bg-white p-8">
                <p className="text-5xl font-extrabold text-[var(--p-primary)]">{s.value}</p>
                <p className="mt-3 opacity-75">{s.label}</p>
              </Reveal>
            ))}
          </div>
          {block.extras && (
            <Reveal className="mt-10 flex flex-wrap gap-3">
              {block.extras.map((e) => (
                <span key={e} className="rounded-full bg-white px-4 py-2 text-sm font-semibold">
                  {e}
                </span>
              ))}
            </Reveal>
          )}
        </Module>
      );

    case "thanks":
      return (
        <section className="bg-[var(--p-dark)] py-32 text-center text-white">
          <Reveal className="mx-auto max-w-3xl px-6">
            <h2 className="text-6xl font-extrabold tracking-tight sm:text-8xl">{block.title}</h2>
            <p className="mt-6 text-xl text-white/80">{block.text}</p>
            <dl className="mt-14 flex flex-wrap justify-center gap-x-12 gap-y-6">
              {block.credits.map((c) => (
                <div key={c.label}>
                  <dt className="text-xs uppercase tracking-[0.18em] text-white/60">{c.label}</dt>
                  <dd className="mt-1 font-semibold">{c.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </section>
      );
  }
}

/** Wireframe esquemático da home (blocos cinza), desenhado em HTML. */
function Wireframe() {
  const bar = "rounded bg-black/10";
  return (
    <div className="rounded-2xl border-2 border-dashed border-black/15 bg-white p-4 sm:p-6" aria-label="Wireframe da home">
      <div className="flex items-center gap-3">
        <div className="h-6 w-20 rounded bg-[var(--p-primary)]/40" />
        <div className={cn(bar, "h-6 w-16")} />
        <div className={cn(bar, "h-6 flex-1")} />
        <div className={cn(bar, "h-6 w-6")} />
        <div className="h-6 w-16 rounded bg-[var(--p-primary)]/40" />
      </div>
      <div className="mt-3 flex gap-2">
        {[10, 14, 14, 10, 12, 8].map((w, i) => (
          <div key={i} className={cn(bar, "h-2")} style={{ width: `${w}%` }} />
        ))}
      </div>
      <div className="mt-4 grid grid-cols-[1.2fr_1fr] gap-4 rounded-lg bg-black/5 p-4">
        <div className="space-y-2 py-4">
          <div className={cn(bar, "h-2 w-1/4")} />
          <div className="h-5 w-4/5 rounded bg-black/20" />
          <div className="h-5 w-3/5 rounded bg-black/20" />
          <div className={cn(bar, "h-2 w-11/12")} />
          <div className="flex gap-2 pt-2">
            <div className="h-5 w-20 rounded-full bg-[var(--p-primary)]/50" />
            <div className="h-5 w-16 rounded-full bg-black/10" />
          </div>
        </div>
        <div className="rounded-lg bg-black/10" />
      </div>
      <div className="mx-auto mt-5 h-3 w-1/3 rounded bg-black/20" />
      <div className="mt-3 grid grid-cols-3 gap-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex h-10 items-center gap-2 rounded-md bg-black/5 px-2">
            <div className="h-5 w-5 rounded bg-black/15" />
            <div className={cn(bar, "h-2 flex-1")} />
          </div>
        ))}
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="space-y-2 rounded-lg border border-black/10 p-2">
            <div className="aspect-[4/3] rounded bg-black/10" />
            <div className={cn(bar, "h-2 w-3/4")} />
            <div className={cn(bar, "h-2 w-1/2")} />
            <div className="h-4 rounded-full bg-[var(--p-primary)]/40" />
          </div>
        ))}
      </div>
    </div>
  );
}
