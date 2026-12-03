import { LogoMark } from "@/components/logo";
import { Reveal } from "@/components/reveal";
import { Sparkle } from "@/components/sparkle";
import { marquee, profile } from "@/data/profile";

function Marquee() {
  // a lista é repetida em duas metades iguais para o movimento não ter emenda
  const half = [...marquee, ...marquee];
  return (
    <div className="overflow-hidden bg-lilas py-3.5 text-preto">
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
                <span className="h-2 w-2 rounded-full bg-preto" aria-hidden="true" />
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
    <section className="overflow-hidden">
      <div className="container flex flex-col items-center pb-20 pt-10 text-center sm:pt-14">
        <Reveal>
          <h1 className="text-5xl leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
            Eu sou <span className="relative isolate inline-block">
              <span
                className="absolute inset-x-0 bottom-[0.12em] -z-10 h-[0.24em] rounded-sm bg-lilas-profundo"
                aria-hidden="true"
              />
              Bianca,
            </span>
            <br />
            {profile.role}
          </h1>
        </Reveal>

        <Reveal delay={150} className="w-full">
          <div className="relative mx-auto mt-12 flex h-[19rem] w-full max-w-xl justify-center sm:h-[24rem]">
            {/* anel inclinado, atrás do arco */}
            <svg
              viewBox="0 0 560 380"
              className="absolute inset-0 h-full w-full overflow-visible text-preto"
              fill="none"
              aria-hidden="true"
            >
              <ellipse
                cx="280"
                cy="180"
                rx="272"
                ry="160"
                stroke="currentColor"
                strokeWidth="1.5"
                transform="rotate(-14 280 180)"
              />
            </svg>
            <Sparkle className="animate-twinkle absolute left-0 top-6 h-9 w-9 sm:h-11 sm:w-11" />
            <Sparkle className="animate-twinkle absolute bottom-6 right-0 h-12 w-12 sm:h-16 sm:w-16" />

            <div className="relative flex h-full w-48 items-center justify-center overflow-hidden rounded-b-md rounded-t-full bg-lilas sm:w-72">
              {profile.photo ? (
                <img src={profile.photo} alt={profile.name} className="h-full w-full object-cover" />
              ) : (
                <LogoMark className="h-24 sm:h-32" />
              )}
            </div>

          </div>
        </Reveal>

        {linkedin && (
          <a
            href={linkedin.href}
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-flex items-center gap-3 text-left"
          >
            <LogoMark className="h-7" />
            <span className="leading-tight">
              <span className="block font-display font-medium">{profile.name}</span>
              <span className="block text-sm text-muted-foreground underline underline-offset-4">
                linkedin.com/in/biancatex
              </span>
            </span>
          </a>
        )}
      </div>
      <Marquee />
    </section>
  );
}
