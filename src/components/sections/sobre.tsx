import { Link } from "react-router-dom";
import { Download } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { Sparkle } from "@/components/sparkle";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";

export function Sobre() {
  return (
    <section id="sobre" className="bg-preto py-28 text-white">
      <Reveal className="container flex flex-col items-center text-center">
        <h2 className="flex items-center gap-4 text-4xl tracking-tight">
          Sobre mim <Sparkle className="h-6 w-6 text-lilas" />
        </h2>
        <p className="mt-6 max-w-3xl text-balance text-lg leading-relaxed text-white/90">{profile.about}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {profile.resumeUrl && (
            <Button
              size="lg"
              variant="outline"
              className="border-white/40 bg-transparent hover:bg-white/10 hover:text-white"
              asChild
            >
              <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
                <Download /> Baixar CV
              </a>
            </Button>
          )}
          <Button size="lg" variant="secondary" asChild>
            <Link to="/#contato">Contate-me</Link>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
