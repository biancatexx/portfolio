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
  /** Seções do padrão de página de projeto (cada uma só aparece se for preenchida). */
  details?: ProjectDetails;
  /** Estudo de caso completo (opcional; sem ele, a página mostra só a descrição). */
  caseStudy?: CaseStudy;
};

/** Um item do mapa do site; os filhos aparecem embaixo dele. */
export type SitemapNode = { label: string; children?: SitemapNode[] };

export type ProjectDetails = {
  /** Ficha do projeto, no topo da página. */
  client?: string;
  role?: string;
  year?: string;
  tools?: string[];
  /** Etapas do processo de design, na ordem. */
  process?: { title: string; text: string }[];
  personas?: {
    name: string;
    /** ex.: "38 anos · Corretora de imóveis" */
    info: string;
    photo?: string;
    quote?: string;
    bio: string;
    goals: string[];
    pains: string[];
  }[];
  architecture?: {
    intro?: string;
    /** Mapa do site desenhado na página. */
    sitemap?: SitemapNode[];
    /** Ou uma imagem pronta do mapa/fluxo (aparece abaixo do mapa, se houver os dois). */
    image?: string;
  };
  identity?: {
    intro?: string;
    colors: { name: string; hex: string }[];
    /** family: nome da fonte no Google Fonts (é carregada só nesta página). */
    fonts: { family: string; role: string; weights: number[] }[];
    /** Cor dos botões e do foco dos campos. */
    primary: string;
    /** Cor do texto sobre a primária (padrão: branco). */
    onPrimary?: string;
    /** Arredondamento dos botões e campos, ex.: "8px" ou "999px". */
    radius?: string;
  };
  prototypes?: {
    intro?: string;
    /** Link do protótipo navegável (Figma, Adobe XD...). */
    link?: string;
    images: { src: string; caption: string; mobile?: boolean }[];
  };
};

export type CaseStudy = {
  client: string;
  role: string;
  period: string;
  team: string;
  platforms: string[];
  stack: string[];
  overview: string;
  challenge: {
    intro: string;
    problems: { title: string; text: string; image?: string }[];
  };
  process: { title: string; text: string }[];
  solutions: {
    title: string;
    text: string;
    before?: string;
    after?: string;
    mobile?: boolean;
  }[];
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
  intro:
    "Gosto de projetos que trazem mudança e inovação. Desenho a experiência e acompanho até o código.",
  photo: "/foto-polaroid.webp", // em public/, de preferência com fundo transparente (vazio = a seção Sobre fica só com o texto)
  email: "", // [EDITAR] ex.: "contato@seudominio.com" (vazio = não aparece)
  whatsapp: "", // [EDITAR] só números com DDI e DDD, ex.: "5585999999999" (vazio = não aparece)
  resumeUrl: "", // [EDITAR] link para o currículo em PDF (vazio = botão escondido)
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/biancatex/",
      icon: "linkedin",
    },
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
    items: [
      "Pesquisa de usuário",
      "Arquitetura da informação",
      "Protótipos navegáveis",
    ],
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
    highlights: [],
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
  {
    degree: "Pós-graduação",
    course: "Experiência do Usuário (UX)",
    institution: "Anhanguera",
    period: "2024",
  },
  {
    degree: "Graduação",
    course: "Sistemas para Internet",
    institution: "UniGrande",
    period: "2023",
  },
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

/**
 * [EDITAR] EXEMPLO do padrão de página, montado para você ver o layout.
 * O mapa do site saiu do menu que aparece na capa; as cores foram tiradas da capa a olho;
 * o processo, a persona e as fontes são textos de exemplo e precisam ser trocados pelos reais.
 * Para usar em outro projeto, copie este bloco e passe-o como último argumento de independente(...).
 */
const pollinaDetails: ProjectDetails = {
  client: "Pollina Participações",
  role: "Web Designer",
  year: "", // [EDITAR]
  tools: ["Figma"],
  process: [
    {
      title: "Imersão",
      text: "Conversa com o cliente para entender o negócio, o público e o que não funcionava no site antigo.",
    },
    {
      title: "Pesquisa",
      text: "Análise de sites de imobiliárias e de como as pessoas procuram imóveis na internet.",
    },
    {
      title: "Arquitetura",
      text: "Organização das páginas e do caminho até o contato com um corretor.",
    },
    {
      title: "Wireframes",
      text: "Estrutura das telas em baixa fidelidade, validada com o cliente antes do visual.",
    },
    {
      title: "Interface",
      text: "Design das telas em alta fidelidade, seguindo a identidade da marca.",
    },
    {
      title: "Protótipo",
      text: "Protótipo navegável para testar o fluxo e apresentar ao cliente.",
    },
  ],
  personas: [
    {
      name: "Carla Mendes",
      info: "38 anos · Professora, casada, dois filhos",
      quote: "Quero ver fotos boas e saber o preço antes de ligar para alguém.",
      bio: "Procura uma casa maior para a família. Pesquisa pelo celular à noite e só entra em contato quando o imóvel parece valer a visita.",
      goals: [
        "Comparar imóveis com calma",
        "Ver fotos, planta e localização",
        "Falar com um corretor pelo WhatsApp",
      ],
      pains: [
        "Sites lentos e confusos",
        "Anúncios sem preço ou sem fotos",
        "Formulários longos",
      ],
    },
  ],
  architecture: {
    intro: "Menos páginas e um caminho curto até o contato.",
    sitemap: [
      {
        label: "Início",
        children: [{ label: "Destaques" }, { label: "Lançamentos" }],
      },
      { label: "Sobre" },
      {
        label: "Propriedades",
        children: [
          { label: "Lista de imóveis" },
          { label: "Página do imóvel" },
        ],
      },
      {
        label: "Contato",
        children: [{ label: "Formulário" }, { label: "WhatsApp" }],
      },
    ],
  },
  identity: {
    intro:
      "Verde da marca com um fundo escuro, passando segurança e sofisticação.",
    colors: [
      { name: "Verde Pollina", hex: "#5BA846" },
      { name: "Verde escuro", hex: "#1C2F2B" },
      { name: "Cinza", hex: "#6B7280" },
      { name: "Branco", hex: "#FFFFFF" },
    ],
    fonts: [
      { family: "Montserrat", role: "Títulos", weights: [700] },
      { family: "Open Sans", role: "Textos", weights: [400, 600] },
    ],
    primary: "#5BA846",
    radius: "6px",
  },
  prototypes: {
    intro: "Telas principais do site, no computador e no celular.",
    images: [
      { src: "/projetos/pollina/pollina-capa.png", caption: "Página inicial" },
    ],
  },
};

/** Cria um trabalho independente. A página dele fica em /projetos/<slug>. */
const independente = (
  slug: string,
  title: string,
  tags: string[],
  cover?: string,
  details?: ProjectDetails,
): Project => ({
  slug,
  cover,
  details,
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
    summary:
      "Redesign do site, do portal do aluno e do painel de uma escola de cursos online e presenciais.",
    description:
      "Redesign completo da vitrine de cursos, do checkout, do portal do aluno e do painel administrativo, do protótipo ao código em produção.",
    tags: ["UX/UI", "Redesign", "Design system", "Front-end"],
    link: "https://www.educacionalaprender.com.br",
    cover: "/projetos/aprender/depois-cursos.jpg",
    caseStudy: aprender,
  },
  independente(
    "pollina",
    "Pollina",
    ["Redesign de site"],
    "/projetos/pollina/pollina-capa.png",
    pollinaDetails,
  ),
  independente(
    "unigrande",
    "UniGrande",
    ["Redesign de site"],
    "/projetos/unigrande/capa-unigrande.png",
  ),
  independente(
    "castin",
    "Castin",
    ["Redesign de site"],
    "/projetos/castin/capa-castin.png",
  ),
  independente(
    "proterede",
    "Proterede",
    ["Redesign de site"],
    "/projetos/proterede/proterede-capa.png",
  ),
];
