import { Link } from "react-router-dom";
import { Download, MapPin } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { Sparkle } from "@/components/sparkle";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";

export function Sobre() {
  return (
    <section id="sobre" className="bg-lilas-claro py-28 text-preto">
      <div className="container grid items-center gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        {profile.photo && (
          <Reveal
            from="left"
            className="relative mx-auto w-full max-w-[15rem] sm:max-w-xs"
          >
            {/* estrelas em volta da foto */}
            <Sparkle className="animate-twinkle absolute -left-6 top-2 z-10 h-9 w-9 text-lilas-profundo" />
            <Sparkle className="animate-twinkle absolute -right-8 top-1/3 h-5 w-5 text-preto [animation-delay:-1s]" />
            <Sparkle className="animate-twinkle absolute -bottom-6 -left-2 h-6 w-6 text-preto [animation-delay:-2s]" />
            <Sparkle className="animate-twinkle absolute -bottom-2 -right-6 z-10 h-12 w-12 text-preto [animation-delay:-3s]" />
            <Sparkle className="animate-twinkle absolute -top-8 right-6 h-3.5 w-3.5 text-preto [animation-delay:-1.5s]" />
            <img
              src={profile.photo}
              alt={`Foto de ${profile.name} numa polaroid`}
              width={712}
              height={830}
              loading="lazy"
              className="relative w-full -rotate-3 transition-transform duration-500 hover:rotate-0"
            />
          </Reveal>
        )}
        <Reveal
          from="right"
          className={profile.photo ? "" : "mx-auto text-center lg:col-span-2"}
        >
          <h2 className="flex items-center gap-4 text-4xl tracking-tight">
            Sobre mim <Sparkle className="h-6 w-6 text-lilas-profundo" />
            <Sparkle className="-ml-2 h-3.5 w-3.5 self-start text-preto" />
          </h2>
          <p className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-preto/25 bg-white/70 px-3 py-1 text-sm font-medium">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            {profile.location}
          </p>
          <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-preto/85">
            {profile.about.map((p, i) => (
              <p
                key={p}
                className={
                  i === profile.about.length - 1
                    ? "font-bold text-preto"
                    : undefined
                }
              >
                {p}
              </p>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            {profile.resumeUrl && (
              <Button
                size="lg"
                variant="outline"
                className="border-preto bg-transparent hover:bg-preto hover:text-white"
                asChild
              >
                <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
                  <Download /> Baixar CV
                </a>
              </Button>
            )}
            <Button size="lg" asChild>
              <Link to="/#contato">Contate-me</Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
