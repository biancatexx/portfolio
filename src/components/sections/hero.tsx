import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import { LogoMark } from "@/components/logo";
import { ParticleNetwork } from "@/components/particle-network";
import { Reveal } from "@/components/reveal";
import { Sparkle } from "@/components/sparkle";
import { Button } from "@/components/ui/button";
import { marquee, profile } from "@/data/profile";

function Marquee() {
  // a lista é repetida em duas metades iguais para o movimento não ter emenda
  const half = [...marquee, ...marquee];
  return (
    <div className="relative overflow-hidden bg-lilas py-3.5 text-preto">
      <div className="animate-marquee flex w-max">
        {[0, 1].map((n) => (
          <ul key={n} aria-hidden={n === 1} className="flex shrink-0">
            {half.map((text, i) => (
              <li
                key={i}
                aria-hidden={i >= marquee.length}
                className="flex items-center gap-8 pr-8 text-sm font-medium uppercase tracking-wide"
              >
                {text}
                <span
                  className="h-2 w-2 rounded-full bg-preto"
                  aria-hidden="true"
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  const linkedin = profile.socials.find((s) => s.icon === "linkedin");

  return (
    <section className="relative isolate -mt-[98px] overflow-hidden bg-preto pt-[98px] text-white">
      <ParticleNetwork />
      <div className="container relative grid min-h-[calc(100svh-98px-3rem)] items-center gap-14 py-16 lg:grid-cols-[1.25fr_1fr] lg:py-20">
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-white/20 px-4 py-1.5 text-sm font-medium">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lilas opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-lilas" />
              </span>
              Agenda aberta para novos projetos
            </p>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="mt-8 text-5xl leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl">
              Eu sou{" "}
              <span className="relative isolate inline-block">
                <span
                  className="absolute inset-x-0 -bottom-[0.06em] -z-10 h-[0.14em] rounded-sm bg-lilas-profundo"
                  aria-hidden="true"
                />
                Bianca,
              </span>
              <br />
              {profile.role}
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/80">
              {profile.intro}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button size="lg" variant="secondary" asChild>
                <Link to="/projetos">
                  Ver projetos <ArrowRight />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/40 bg-transparent hover:bg-white/10 hover:text-white"
                asChild
              >
                <Link to="/#contato">Contate-me</Link>
              </Button>
            </div>
            {linkedin && (
              <a
                href={linkedin.href}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-2 text-sm text-white/70 underline underline-offset-4 transition-colors hover:text-white"
              >
                linkedin.com/in/biancatex
              </a>
            )}
          </Reveal>
        </div>

        {/* o símbolo da marca, grande, com o anel e as estrelas */}
        <Reveal
          from="right"
          delay={200}
          className="relative mx-auto flex aspect-square w-full max-w-[17rem] items-center justify-center sm:max-w-md lg:max-w-none"
        >
          <svg
            viewBox="0 0 400 400"
            className="absolute inset-0 h-full w-full overflow-visible"
            fill="none"
            aria-hidden="true"
          >
            <ellipse
              cx="200"
              cy="200"
              rx="196"
              ry="118"
              stroke="white"
              strokeOpacity="0.45"
              strokeWidth="1.2"
              transform="rotate(-24 200 200)"
            />
            <circle
              cx="200"
              cy="200"
              r="150"
              stroke="white"
              strokeOpacity="0.12"
              strokeWidth="1"
              strokeDasharray="3 7"
            />
          </svg>
          <LogoMark className="relative h-auto w-[58%] text-white" />
          <Sparkle className="animate-twinkle absolute left-[4%] top-[12%] h-9 w-9 text-lilas sm:h-11 sm:w-11" />
          <Sparkle className="animate-twinkle absolute bottom-[10%] right-[4%] h-12 w-12 text-white [animation-delay:-2s] sm:h-14 sm:w-14" />
        </Reveal>
      </div>
      <Marquee />
    </section>
  );
}
