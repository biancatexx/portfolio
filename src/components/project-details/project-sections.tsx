import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowUpRight, Check, Mail, Search, X } from "lucide-react";

import { BrowserFrame } from "@/components/case-study/browser-frame";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import type { ProjectDetails, SitemapNode } from "@/data/profile";
import { cn } from "@/lib/utils";

type Identity = NonNullable<ProjectDetails["identity"]>;

/** Cabeçalho comum das seções: número, título e texto de apoio. */
function SectionHeader({
  index,
  title,
  intro,
}: {
  index: number;
  title: string;
  intro?: string;
}) {
  return (
    <Reveal className="mb-12 grid gap-4 lg:grid-cols-[1fr_2fr]">
      <h2 className="flex items-baseline gap-3 text-3xl tracking-tight sm:text-4xl">
        <span className="font-sans text-sm font-bold text-preto/50">
          {String(index).padStart(2, "0")}
        </span>
        {title}
      </h2>
      {intro && <p className="max-w-2xl text-lg text-preto/75">{intro}</p>}
    </Reveal>
  );
}

function Section({
  id,
  className,
  children,
}: {
  id: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn("scroll-mt-28 py-20", className)}>
      <div className="container">{children}</div>
    </section>
  );
}

/* ---------------------------------- Ficha --------------------------------- */

export function ProjectMeta({ details }: { details: ProjectDetails }) {
  const items = [
    { label: "Cliente", value: details.client },
    { label: "Meu papel", value: details.role },
    { label: "Ano", value: details.year },
    { label: "Ferramentas", value: details.tools?.join(", ") },
  ].filter((i) => i.value);
  if (items.length === 0) return null;
  return (
    <dl className="mt-10 grid gap-6 border-t border-preto/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((i) => (
        <div key={i.label}>
          <dt className="text-sm text-muted-foreground">{i.label}</dt>
          <dd className="mt-1 font-bold">{i.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/* --------------------------------- Processo -------------------------------- */

function Process({
  index,
  steps,
}: {
  index: number;
  steps: NonNullable<ProjectDetails["process"]>;
}) {
  return (
    <Section id="processo" className="bg-preto text-white">
      <Reveal className="mb-12">
        <h2 className="flex items-baseline gap-3 text-3xl tracking-tight sm:text-4xl">
          <span className="font-sans text-sm font-bold text-white/50">
            {String(index).padStart(2, "0")}
          </span>
          Processo de design
        </h2>
      </Reveal>
      <ol className="grid gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.title} className="bg-preto">
            <Reveal delay={(i % 3) * 100} className="h-full p-7">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-lilas font-display font-bold text-preto">
                {i + 1}
              </span>
              <h3 className="mt-5 text-xl tracking-tight">{s.title}</h3>
              <p className="mt-2 text-white/70">{s.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* --------------------------------- Persona --------------------------------- */

function Personas({
  index,
  personas,
}: {
  index: number;
  personas: NonNullable<ProjectDetails["personas"]>;
}) {
  return (
    <Section id="persona" className="bg-lilas-claro">
      <SectionHeader
        index={index}
        title={personas.length > 1 ? "Personas" : "Persona"}
      />
      <div className="grid gap-8">
        {personas.map((p) => {
          const initials = p.name
            .split(" ")
            .map((n) => n[0])
            .slice(0, 2)
            .join("");
          return (
            <Reveal
              key={p.name}
              className="grid gap-8 rounded-2xl border border-preto/10 bg-white p-6 sm:p-10 lg:grid-cols-[1fr_1.6fr]"
            >
              <div>
                {p.photo ? (
                  <img
                    src={p.photo}
                    alt={`Persona ${p.name}`}
                    className="h-24 w-24 rounded-full object-cover"
                  />
                ) : (
                  <span
                    className="flex h-24 w-24 items-center justify-center rounded-full bg-lilas font-display text-3xl font-bold"
                    aria-hidden="true"
                  >
                    {initials}
                  </span>
                )}
                <h3 className="mt-5 text-2xl tracking-tight">{p.name}</h3>
                <p className="mt-1 text-muted-foreground">{p.info}</p>
                {p.quote && (
                  <blockquote className="mt-6 border-l-4 border-lilas-profundo pl-4 text-lg font-medium">
                    “{p.quote}”
                  </blockquote>
                )}
              </div>
              <div className="grid gap-8">
                <p className="text-lg leading-relaxed text-preto/85">{p.bio}</p>
                <div className="grid gap-6 sm:grid-cols-2">
                  <PersonaList
                    title="Objetivos"
                    items={p.goals}
                    icon={<Check className="h-4 w-4" />}
                    tone="bg-lilas"
                  />
                  <PersonaList
                    title="Frustrações"
                    items={p.pains}
                    icon={<X className="h-4 w-4" />}
                    tone="bg-creme"
                  />
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

function PersonaList({
  title,
  items,
  icon,
  tone,
}: {
  title: string;
  items: string[];
  icon: ReactNode;
  tone: string;
}) {
  return (
    <div>
      <h4 className="font-display text-lg font-bold">{title}</h4>
      <ul className="mt-3 space-y-2">
        {items.map((i) => (
          <li key={i} className="flex gap-3">
            <span
              className={cn(
                "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full",
                tone,
              )}
            >
              {icon}
            </span>
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------- Arquitetura da informação ----------------------- */

function Architecture({
  index,
  data,
}: {
  index: number;
  data: NonNullable<ProjectDetails["architecture"]>;
}) {
  return (
    <Section id="arquitetura" className="bg-creme">
      <SectionHeader
        index={index}
        title="Arquitetura da informação"
        intro={data.intro}
      />
      {data.sitemap && data.sitemap.length > 0 && (
        <Reveal className="overflow-x-auto rounded-2xl border border-preto/10 bg-white p-6 sm:p-10">
          <Sitemap nodes={data.sitemap} />
        </Reveal>
      )}
      {data.image && (
        <Reveal className="mt-8">
          <img
            src={data.image}
            alt="Mapa do site"
            className="block w-full rounded-2xl border border-preto/10 bg-white"
            loading="lazy"
          />
        </Reveal>
      )}
    </Section>
  );
}

/** Mapa do site: a raiz "Site" em cima, as páginas lado a lado e as subpáginas em coluna embaixo de cada uma. */
function Sitemap({ nodes }: { nodes: SitemapNode[] }) {
  return (
    <div className="mx-auto flex w-max min-w-full flex-col items-center">
      <span className="rounded-full bg-preto px-6 py-2.5 font-bold text-white">
        Site
      </span>
      <span className="h-8 w-0.5 bg-preto/30" aria-hidden="true" />
      <ul className="flex">
        {nodes.map((n, i) => (
          <li
            key={n.label}
            className="relative flex flex-col items-center px-3"
          >
            {/* traço horizontal que liga as páginas irmãs */}
            <span
              className={cn(
                "absolute top-0 h-0.5 bg-preto/30",
                i === 0
                  ? "left-1/2 right-0"
                  : i === nodes.length - 1
                    ? "left-0 right-1/2"
                    : "inset-x-0",
                nodes.length === 1 && "hidden",
              )}
              aria-hidden="true"
            />
            <span className="h-6 w-0.5 bg-preto/30" aria-hidden="true" />
            <span className="whitespace-nowrap rounded-xl border-2 border-preto bg-lilas px-4 py-2 font-bold">
              {n.label}
            </span>
            {n.children && n.children.length > 0 && (
              <ul className="mt-0 flex flex-col items-center">
                {n.children.map((c) => (
                  <li key={c.label} className="flex flex-col items-center">
                    <span
                      className="h-4 w-0.5 bg-preto/30"
                      aria-hidden="true"
                    />
                    <span className="whitespace-nowrap rounded-xl border border-preto/25 bg-white px-3 py-1.5 text-sm">
                      {c.label}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* --------------------------------- Identidade ------------------------------ */

/** Escolhe texto preto ou branco conforme a cor de fundo. */
function readableOn(hex: string) {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.replace(/./g, (c) => c + c) : h;
  const [r, g, b] = [0, 2, 4].map(
    (i) => parseInt(full.slice(i, i + 2), 16) / 255,
  );
  const lin = (c: number) =>
    c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  const lum = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  return lum > 0.4 ? "#101111" : "#FFFFFF";
}

/** Carrega as fontes do projeto no Google Fonts só enquanto a página está aberta. */
function useGoogleFonts(fonts: Identity["fonts"]) {
  const key = fonts.map((f) => `${f.family}:${f.weights.join(",")}`).join("|");
  useEffect(() => {
    if (!key) return;
    const families = fonts
      .map(
        (f) =>
          `family=${encodeURIComponent(f.family)}:wght@${[...f.weights].sort((a, b) => a - b).join(";")}`,
      )
      .join("&");
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = `https://fonts.googleapis.com/css2?${families}&display=swap`;
    document.head.appendChild(link);
    return () => link.remove();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
}

function IdentitySection({ index, data }: { index: number; data: Identity }) {
  useGoogleFonts(data.fonts);
  const bodyFont = data.fonts[data.fonts.length - 1]?.family;
  return (
    <Section id="identidade" className="bg-white">
      <SectionHeader
        index={index}
        title="Identidade visual"
        intro={data.intro}
      />

      <h3 className="mb-5 text-xl tracking-tight">Cores</h3>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {data.colors.map((c, i) => (
          <li key={c.hex + c.name}>
            <Reveal delay={(i % 4) * 80}>
              <div
                className="flex aspect-[4/3] items-end rounded-2xl border border-preto/10 p-4"
                style={{ backgroundColor: c.hex, color: readableOn(c.hex) }}
              >
                <span className="font-mono text-sm font-medium uppercase">
                  {c.hex}
                </span>
              </div>
              <p className="mt-2 font-bold">{c.name}</p>
            </Reveal>
          </li>
        ))}
      </ul>

      <h3 className="mb-5 mt-16 text-xl tracking-tight">Tipografia</h3>
      <div className="grid gap-4 md:grid-cols-2">
        {data.fonts.map((f) => (
          <Reveal key={f.family}>
            <div
              className="h-full rounded-2xl border border-preto/10 bg-creme p-7"
              style={{ fontFamily: `"${f.family}", sans-serif` }}
            >
              <p className="font-sans text-sm text-muted-foreground">
                {f.role}
              </p>
              <p
                className="mt-1 text-2xl"
                style={{ fontWeight: Math.max(...f.weights) }}
              >
                {f.family}
              </p>
              <p
                className="mt-4 text-7xl leading-none"
                style={{ fontWeight: Math.max(...f.weights) }}
              >
                Aa
              </p>
              <p className="mt-4 break-words text-preto/75">
                ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789
              </p>
              <ul className="mt-4 flex flex-wrap gap-2 font-sans">
                {f.weights.map((w) => (
                  <li
                    key={w}
                    className="rounded-full border border-preto/25 bg-white px-3 py-1 text-xs font-medium"
                  >
                    {w}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <h3 className="mb-5 mt-16 text-xl tracking-tight">Botões e campos</h3>
      <Reveal>
        <Components data={data} font={bodyFont} />
      </Reveal>
    </Section>
  );
}

/** Botões e campos desenhados com as cores, a fonte e o arredondamento do projeto. */
function Components({ data, font }: { data: Identity; font?: string }) {
  const [value, setValue] = useState("");
  const primary = data.primary;
  const onPrimary = data.onPrimary ?? "#FFFFFF";
  const radius = data.radius ?? "8px";
  const base: CSSProperties = {
    borderRadius: radius,
    fontFamily: font ? `"${font}", sans-serif` : undefined,
  };
  const btn =
    "inline-flex h-11 items-center gap-2 px-5 text-sm font-semibold transition-opacity hover:opacity-85";
  const field = "h-11 w-full border bg-white px-3 text-sm outline-none";

  return (
    <div className="grid gap-px overflow-hidden rounded-2xl border border-preto/10 bg-preto/10 lg:grid-cols-2">
      <div className="bg-white p-7" style={{ fontFamily: base.fontFamily }}>
        <p className="mb-5 font-sans text-sm text-muted-foreground">Botões</p>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            className={btn}
            style={{ ...base, backgroundColor: primary, color: onPrimary }}
          >
            Primário <ArrowUpRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            className={cn(btn, "border-2")}
            style={{
              ...base,
              borderColor: primary,
              color: primary,
              backgroundColor: "transparent",
            }}
          >
            Secundário
          </button>
          <button
            type="button"
            className={cn(btn, "underline underline-offset-4")}
            style={{ ...base, color: primary }}
          >
            Link
          </button>
          <button
            type="button"
            disabled
            className={cn(
              btn,
              "cursor-not-allowed bg-preto/10 text-preto/40 hover:opacity-100",
            )}
            style={base}
          >
            Desativado
          </button>
        </div>
      </div>

      <div
        className="grid gap-5 bg-white p-7 sm:grid-cols-2"
        style={{ fontFamily: base.fontFamily }}
      >
        <p className="font-sans text-sm text-muted-foreground sm:col-span-2">
          Campos
        </p>
        <label className="grid gap-1.5 text-sm font-medium">
          Nome
          <input
            className={cn(field, "border-preto/25")}
            style={base}
            placeholder="Seu nome"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onFocus={(e) => (e.currentTarget.style.borderColor = primary)}
            onBlur={(e) => (e.currentTarget.style.borderColor = "")}
          />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Busca (com foco)
          <span className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-preto/50" />
            <input
              className={cn(field, "border-2 pl-9")}
              style={{
                ...base,
                borderColor: primary,
                boxShadow: `0 0 0 3px ${primary}33`,
              }}
              defaultValue="Casa com 3 quartos"
              readOnly
            />
          </span>
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          E-mail (erro)
          <span className="relative">
            <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-preto/50" />
            <input
              className={cn(field, "border-2 border-red-600 pl-9")}
              style={base}
              defaultValue="carla@email"
              readOnly
              aria-invalid="true"
            />
          </span>
          <span className="text-xs font-normal text-red-700">
            Digite um e-mail válido.
          </span>
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Assunto
          <select
            className={cn(field, "border-preto/25")}
            style={base}
            defaultValue="Quero comprar"
          >
            <option>Quero comprar</option>
            <option>Quero alugar</option>
            <option>Outro assunto</option>
          </select>
        </label>
      </div>
    </div>
  );
}

/* --------------------------------- Protótipos ------------------------------ */

function Prototypes({
  index,
  data,
  title,
}: {
  index: number;
  data: NonNullable<ProjectDetails["prototypes"]>;
  title: string;
}) {
  const desktop = data.images.filter((i) => !i.mobile);
  const mobile = data.images.filter((i) => i.mobile);
  return (
    <Section id="prototipos" className="bg-lilas">
      <SectionHeader index={index} title="Protótipos" intro={data.intro} />
      {data.link && (
        <Button size="lg" asChild className="-mt-4 mb-12">
          <a href={data.link} target="_blank" rel="noreferrer">
            Abrir protótipo navegável <ArrowUpRight />
          </a>
        </Button>
      )}
      <div className="grid gap-10">
        {desktop.map((img) => (
          <Reveal key={img.src}>
            <figure>
              <BrowserFrame>
                <img
                  src={img.src}
                  alt={`${title}, ${img.caption}`}
                  className="block w-full"
                  loading="lazy"
                />
              </BrowserFrame>
              <figcaption className="mt-3 text-sm font-medium">
                {img.caption}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
      {mobile.length > 0 && (
        <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
          {mobile.map((img, i) => (
            <Reveal key={img.src} delay={(i % 4) * 80}>
              <figure>
                <BrowserFrame mobile>
                  <img
                    src={img.src}
                    alt={`${title}, ${img.caption}`}
                    className="block w-full"
                    loading="lazy"
                  />
                </BrowserFrame>
                <figcaption className="mt-3 text-center text-sm font-medium">
                  {img.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      )}
    </Section>
  );
}

/* ---------------------------------- Página --------------------------------- */

/** Ordem fixa das seções do padrão; cada uma só aparece se tiver conteúdo, e a numeração acompanha. */
export function ProjectSections({
  details,
  title,
}: {
  details: ProjectDetails;
  title: string;
}) {
  const blocks: ((n: number) => ReactNode)[] = [];
  if (details.process?.length)
    blocks.push((n) => <Process key="p" index={n} steps={details.process!} />);
  if (details.personas?.length)
    blocks.push((n) => (
      <Personas key="pe" index={n} personas={details.personas!} />
    ));
  if (details.architecture)
    blocks.push((n) => (
      <Architecture key="a" index={n} data={details.architecture!} />
    ));
  if (details.identity)
    blocks.push((n) => (
      <IdentitySection key="i" index={n} data={details.identity!} />
    ));
  if (details.prototypes?.images.length)
    blocks.push((n) => (
      <Prototypes key="pr" index={n} data={details.prototypes!} title={title} />
    ));
  return <>{blocks.map((b, i) => b(i + 1))}</>;
}

/** Atalhos para as seções que existem nesta página. */
export function ProjectSectionNav({ details }: { details: ProjectDetails }) {
  const links = [
    details.process?.length && { id: "processo", label: "Processo" },
    details.personas?.length && { id: "persona", label: "Persona" },
    details.architecture && { id: "arquitetura", label: "Arquitetura" },
    details.identity && { id: "identidade", label: "Identidade" },
    details.prototypes?.images.length && {
      id: "prototipos",
      label: "Protótipos",
    },
  ].filter(Boolean) as { id: string; label: string }[];
  if (links.length === 0) return null;
  return (
    <nav aria-label="Seções do projeto" className="mt-8 flex flex-wrap gap-2">
      {links.map((l) => (
        <a
          key={l.id}
          href={`#${l.id}`}
          onClick={(e) => {
            e.preventDefault();
            document
              .getElementById(l.id)
              ?.scrollIntoView({ behavior: "smooth" });
          }}
          className="rounded-full border border-preto/25 bg-white px-4 py-1.5 text-sm font-medium transition-colors hover:bg-preto hover:text-white"
        >
          {l.label}
        </a>
      ))}
    </nav>
  );
}
