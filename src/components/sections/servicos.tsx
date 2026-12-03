import { Link } from "react-router-dom";
import { ArrowRight, Code2, Megaphone, MonitorSmartphone, PenTool } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { services, type Service } from "@/data/profile";

const icons: Record<Service["icon"], typeof PenTool> = {
  ux: PenTool,
  web: MonitorSmartphone,
  code: Code2,
  marketing: Megaphone,
};

export function Servicos() {
  return (
    <section id="servicos" className="bg-lilas py-24 text-preto">
      <div className="container grid gap-12 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
        <Reveal from="left">
          <div className="lg:sticky lg:top-32">
            <h2 className="text-4xl tracking-tight sm:text-5xl">Serviços</h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed">
              Da primeira pergunta ao site no ar. Você pode contratar uma etapa ou o projeto inteiro.
            </p>
            <Button size="lg" className="mt-8" asChild>
              <Link to="/#contato">
                Pedir uma proposta <ArrowRight />
              </Link>
            </Button>
          </div>
        </Reveal>

        <ul className="grid gap-5 sm:grid-cols-2">
          {services.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <li key={s.title}>
                <Reveal delay={(i % 2) * 120} className="h-full">
                  <div className="group flex h-full flex-col rounded-2xl bg-white p-7 transition-colors duration-300 hover:bg-preto hover:text-white">
                    <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-lilas text-preto">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-8 text-2xl tracking-tight">{s.title}</h3>
                    <p className="mb-6 mt-3 leading-relaxed">{s.text}</p>
                    <ul className="mt-auto space-y-2 border-t border-preto/10 group-hover:border-white/20 pt-5 text-sm font-medium">
                      {s.items.map((item) => (
                        <li key={item} className="flex items-center gap-3">
                          <span className="h-2 w-2 shrink-0 rounded-full bg-lilas-profundo" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
