import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Servicos } from "@/components/sections/servicos";
import { Sobre } from "@/components/sections/sobre";
import { Trabalhos } from "@/components/sections/trabalhos";
import { Trajetoria } from "@/components/sections/trajetoria";

export default function Inicio() {
  return (
    <>
      <Hero />
      <Sobre />
      <Trajetoria />
      <Servicos />
      <Trabalhos />
      <Contact />
    </>
  );
}
