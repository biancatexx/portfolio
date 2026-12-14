/**
 * Todo o conteúdo do portfólio fica aqui.
 * Fontes: perfil do LinkedIn e guia de identidade visual. Trechos com [EDITAR] ainda precisam de você.
 *
 * Tom de voz da marca: curiosa, clara (frases curtas, sem jargão) e inovadora (mostra o porquê).
 */

import { aprender } from "./case-studies/aprender";

export type SocialLink = {
  label: string;
  href: string;
  icon: "linkedin" | "github" | "mail";
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  /** Aparece na linha do tempo da home. */
  featured?: boolean;
  location?: string;
  description: string;
  highlights: string[];
};

export type Education = {
  degree: string;
  course: string;
  institution: string;
  period: string;
};

export type Service = {
  icon: "ux" | "web" | "code" | "marketing";
  title: string;
  text: string;
  /** O que entra no serviço. */
  items: string[];
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  tags: string[];
  /** Trabalho independente (aparece na seção própria da home). */
  independent?: boolean;
  /** Ainda sem conteúdo: o card aparece sem link, com o aviso "Em breve". */
  comingSoon?: boolean;
  link?: string;
  repo?: string;
  /** Imagem da capa no card (opcional; sem ela, o card usa uma capa colorida). */
  cover?: string;
  /** Mais imagens do projeto, mostradas na página dele (caminhos em public/). */
  gallery?: string[];
  /** Estudo de caso completo (opcional; sem ele, a página mostra só a descrição). */
  caseStudy?: CaseStudy;
};

export type CaseStudy = {
  client: string;
  role: string;
  period: string;
  team: string;
  platforms: string[];
  stack: string[];
  overview: string;
  challenge: { intro: string; problems: { title: string; text: string; image?: string }[] };
  process: { title: string; text: string }[];
  solutions: { title: string; text: string; before?: string; after?: string; mobile?: boolean }[];
  gallery: { src: string; caption: string }[];
  results: { value: string; label: string }[];
  extras: string[];
  learnings: string[];
};

export const profile = {
  name: "Bianca Teixeira",
  role: "Web Designer",
  location: "Fortaleza, Ceará, Brasil",
  tagline: "Do desenho ao código.",
  /** Texto do "Sobre mim": cada item vira um parágrafo. */
  about: [
    "Oi! Sou Bianca, Web Designer, apaixonada por transformar ideias em experiências digitais intuitivas, funcionais e que geram impacto.",
    "Estou sempre em busca de desafios que me permitam explorar ideias, experimentar soluções e evoluir profissionalmente.",
    "Meu trabalho vai além do layout: participo da definição do produto, busco entender as necessidades de quem vai utilizá-lo, desenho soluções e acompanho sua implementação no front-end.",
    "Vamos criar algo incrível juntos?",
  ],
  /** Frase curta do topo. */
  intro: "Gosto de projetos que trazem mudança e inovação. Desenho a experiência e acompanho até o código.",
  photo: "/foto-polaroid.webp", // em public/, de preferência com fundo transparente (vazio = a seção Sobre fica só com o texto)
  email: "", // [EDITAR] ex.: "contato@seudominio.com" (vazio = não aparece)
  whatsapp: "", // [EDITAR] só números com DDI e DDD, ex.: "5585999999999" (vazio = não aparece)
  resumeUrl: "", // [EDITAR] link para o currículo em PDF (vazio = botão escondido)
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/biancatex/", icon: "linkedin" },
    // { label: "GitHub", href: "https://github.com/seu-usuario", icon: "github" }, // [EDITAR]
  ] satisfies SocialLink[],
};

/** Frases da faixa que passa abaixo do topo. */
export const marquee = [
  "Experiência digital para o seu negócio",
  "Design que conecta, experiência que transforma",
  "Design estratégico para o seu produto digital",
];

export const services: Service[] = [
  {
    icon: "ux",
    title: "UI/UX",
    text: "Pesquisa, fluxos e telas navegáveis, desenhadas para quem vai usar.",
    items: ["Pesquisa de usuário", "Arquitetura da informação", "Protótipos navegáveis"],
  },
  {
    icon: "web",
    title: "Web Design",
    text: "Sites e páginas com identidade, claros e fáceis de entender.",
    items: ["Design de interface", "Sites e páginas", "Design systems"],
  },
  {
    icon: "code",
    title: "Front-end",
    text: "Interfaces implementadas com fidelidade ao design.",
    items: ["Desenvolvimento de sites", "Sistemas web"],
  },
  {
    icon: "marketing",
    title: "Marketing Digital",
    text: "Presença online com SEO e tráfego pago para o site ser encontrado.",
    items: ["SEO", "Google Ads", "Google Analytics"],
  },
];

// [EDITAR] confira: um dos nomes não ficou legível no modelo
export const tools = ["Adobe XD", "Figma", "Notion"];

export const experiences: Experience[] = [
  {
    role: "UX/UI Designer",
    company: "Grupo Aqui Você Pode",
    period: "2020 — Hoje",
    featured: true,
    location: "",
    description: "",
    highlights: [ ],
  },
  {
    role: "Web Designer",
    company: "Grupo Carmais",
    period: "2016 — 2019",
    featured: true,
    description: "",
    highlights: [],
  },
  // {
  //   role: "Desenvolvedora Web",
  //   company: "SuperAvaliação",
  //   period: "2017 — 2018",
  //   featured: true,
  //   description: "Desenvolvimento web com foco na experiência do usuário.",
  //   highlights: ["Desenvolvimento de sites", "Desenvolvimento de sistema web de leilão de veículos"],
  // },
  // {
  //   role: "Marketing Digital",
  //   company: "CARMAIS",
  //   period: "2016 — 2017",
  //   featured: true,
  //   location: "Fortaleza e Região",
  //   description: "Gestão e acompanhamento de canais digitais.",
  //   highlights: ["Acompanhamento de campanhas do Google Adwords", "Monitoramento de sites pelo Google Analytics"],
  // },
  // {
  //   role: "Administrativo",
  //   company: "CARMAIS",
  //   period: "2014 — 2016",
  //   featured: true,
  //   location: "Fortaleza e Região",
  //   description: "Rotinas operacionais do segmento de seguros de veículos.",
  //   highlights: [
  //     "Execução de rotinas operacionais de seguros de veículos",
  //     "Apoio na implantação do sistema de gestão TELEPORT",
  //   ],
  // },
];

export const education: Education[] = [
  { degree: "Pós-graduação", course: "Experiência do Usuário (UX)", institution: "Anhanguera", period: "2024" },
  { degree: "Graduação", course: "Sistemas para Internet", institution: "UniGrande", period: "2023" },
];

// [EDITAR] nomes lidos do modelo em baixa resolução: confira a grafia
export const certifications = [
  "PHP Developer",
  "Adobe XD",
  "Design Gráfico",
  "Tráfego Pago",
  "Design App",
  "SEO",
  "PhoneGap",
  "JavaScript Developer",
  "HTML & CSS",
  "Arquitetura da informação e Projeto de sistemas",
  "UX e UI Design",
  "DevOps & Agile Culture",
  "Big Data & Analytics",
  "Design Thinking",
];

/** Cria um trabalho independente. A página dele fica em /projetos/<slug>. */
const independente = (slug: string, title: string, tags: string[], cover?: string): Project => ({
  slug,
  cover,
  title,
  summary: "", // [EDITAR] uma frase sobre o projeto (aparece no card e no topo da página)
  description: "", // [EDITAR] o que foi feito, para quem e o resultado (aparece na página)
  tags: ["Trabalho independente", ...tags],
  independent: true,
});

// [EDITAR] complete os trabalhos independentes e ajuste as tags de cada um
export const projects: Project[] = [
  {
    slug: "instituto-aprender",
    title: "Instituto Aprender",
    summary: "Redesign do site, do portal do aluno e do painel de uma escola de cursos online e presenciais.",
    description:
      "Redesign completo da vitrine de cursos, do checkout, do portal do aluno e do painel administrativo, do protótipo ao código em produção.",
    tags: ["UX/UI", "Redesign", "Design system", "Front-end"],
    link: "https://www.educacionalaprender.com.br",
    cover: "/projetos/aprender/depois-cursos.jpg",
    caseStudy: aprender,
  },
  independente("pollina", "Pollina", ["Redesign de site"], "/projetos/pollina/pollina-capa.png"),
  independente("unigrande", "UniGrande", ["Redesign de site"], "/projetos/unigrande/capa-unigrande.png"),
  independente("castin", "Castin", ["Redesign de site"], "/projetos/castin/capa-castin.png"),
  independente("proterede", "Proterede", ["Redesign de site"], "/projetos/proterede/proterede-capa.png"),
];
