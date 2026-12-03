import type { Presentation } from "../presentation";

const img = (nome: string) => `/projetos/aprender/${nome}`;

/** Apresentação estilo Behance do redesign do Instituto Aprender. */
export const aprenderPresentation: Presentation = {
  slug: "instituto-aprender",
  title: "Instituto Aprender · Redesign do site e portais",
  theme: {
    primary: "#00acc6",
    dark: "#00454f",
    light: "oklch(0.975 0.005 85)",
    accent: "oklch(0.77 0.16 78)",
    ink: "oklch(0.28 0.015 75)",
    font: {
      family: "Manrope",
      googleUrl: "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap",
    },
  },
  blocks: [
    {
      type: "cover",
      title: "Redesign do site e portais",
      subtitle: "Vitrine de cursos, checkout, portal do aluno e painel administrativo em um só produto.",
      logo: img("nova-logo-aprender-branca.png"),
      screen: img("depois-cursos.jpg"),
      phone: img("depois-mobile.jpg"),
      meta: [
        { label: "Cliente", value: "Instituto Educacional Aprender" },
        { label: "Ano", value: "2026" },
        { label: "Papel", value: "UX/UI Designer e front-end" },
        { label: "Escopo", value: "Site · Portal · Painel" },
      ],
    },
    {
      type: "intro",
      eyebrow: "Sobre o projeto",
      title: "Uma escola que vende, ensina e administra pelo mesmo site.",
      text: [
        "O Aprender oferece cursos livres online e presenciais em várias cidades. O site é a vitrine e o caixa: é nele que o aluno escolhe, paga e depois acompanha os cursos.",
        "O projeto redesenhou os três produtos do instituto, do protótipo ao código em produção, mantendo a API, as regras de compra e os endereços que já existiam.",
      ],
      meta: [
        { label: "Período", value: "jul. — nov. 2026" },
        { label: "Equipe", value: "1 designer + 2 devs" },
        { label: "Ferramentas", value: "v0, Next.js, Tailwind, shadcn/ui" },
      ],
    },
    {
      type: "problems",
      eyebrow: "O desafio",
      title: "Onde o site antigo travava",
      text: "Antes de desenhar, percorri os fluxos de ponta a ponta e anotei onde as pessoas paravam.",
      items: [
        {
          title: "Uma porta antes da vitrine",
          text: "Escolher a cidade era obrigatório antes de ver qualquer curso, até os online.",
          image: img("antes-cidade.jpg"),
        },
        {
          title: "Cards que diziam tudo",
          text: "Bandeiras de pagamento, parcelamento e endereço em todos os cards. Difícil comparar.",
          image: img("antes-cursos.jpg"),
        },
        {
          title: "Uma marca, vários estilos",
          text: "Degradês, sombras e três formas de estilizar convivendo no mesmo projeto.",
          image: img("antes-carrinho.jpg"),
        },
        {
          title: "Painel espalhado",
          text: "59 telas no painel. Só o financeiro tinha cinco telas de boleto e seis de nota fiscal.",
          image: img("antes-admin.jpg"),
        },
      ],
    },
    {
      type: "goals",
      eyebrow: "Objetivos",
      title: "O que o novo site precisava fazer",
      items: [
        "Mostrar os cursos sem barreiras na entrada",
        "Facilitar a comparação e a escolha do curso",
        "Unificar site, portal e painel num só visual",
        "Migrar sem quebrar links nem regras de compra",
      ],
    },
    {
      type: "process",
      eyebrow: "Processo",
      title: "Do desenho ao código",
      steps: [
        { phase: "Descobrir", title: "Auditoria", text: "Rotas, regras de compra e telas do site, portal e painel." },
        { phase: "Definir", title: "Problemas e objetivos", text: "Atritos priorizados e o que não podia mudar." },
        { phase: "Prototipar", title: "Protótipo navegável", text: "Montado no v0 e refinado em mais de 100 iterações." },
        { phase: "Sistematizar", title: "Design system", text: "Cores, tipografia e componentes numa página viva." },
        { phase: "Entregar", title: "Construção e migração", text: "Tela a tela sobre a API, com redirecionamentos." },
      ],
    },
    {
      type: "audience",
      eyebrow: "Para quem",
      title: "Dois públicos, um produto",
      profiles: [
        {
          name: "Aluno",
          description: "Busca um curso livre para crescer na carreira, online ou perto de casa.",
          needs: [
            "Encontrar rápido um curso da sua área",
            "Comparar formato, carga horária e preço",
            "Pagar com Pix, cartão ou boleto",
            "Acessar aulas e certificado num só lugar",
          ],
        },
        {
          name: "Equipe do instituto",
          description: "Administradores e coordenadores que cuidam das turmas e do financeiro.",
          needs: [
            "Cadastrar turmas, cursos e docentes",
            "Acompanhar matrículas e pagamentos",
            "Emitir notas fiscais e dar baixa em boletos",
            "Ver relatórios por cidade e por mês",
          ],
        },
      ],
    },
    {
      type: "sitemap",
      eyebrow: "Arquitetura da informação",
      title: "Três produtos, um mapa",
      root: "Aprender",
      groups: [
        {
          title: "Site",
          items: ["Início", "Cursos online", "Cursos presenciais", "Página do curso", "Sobre nós", "Validar diploma", "Contato", "Dúvidas"],
        },
        { title: "Checkout", items: ["Carrinho", "Identificação", "Pagamento", "Pix e boleto"] },
        {
          title: "Portal do aluno",
          items: ["Início", "Meus cursos", "Ambiente virtual", "Financeiro", "Crédito", "Certificados", "Histórico", "Perfil"],
        },
        {
          title: "Painel",
          items: ["Painel", "Alunos", "Turmas", "Cursos", "Docentes", "Cidades e unidades", "Financeiro", "NFS-e", "Relatórios", "Configurações"],
        },
      ],
    },
    {
      type: "flow",
      eyebrow: "Fluxo principal",
      title: "Da busca ao certificado",
      steps: ["Encontrar o curso", "Página do curso", "Carrinho", "Identificação", "Pagamento", "Portal do aluno", "Aulas e certificado"],
    },
    {
      type: "wireframe",
      eyebrow: "Estrutura",
      title: "A nova home, em blocos",
      text: "Busca e cidade sempre no topo, categorias antes da lista e cursos logo na primeira rolagem.",
    },
    {
      type: "styleguide",
      eyebrow: "Guia de estilo",
      title: "Design system do Aprender",
      logo: img("nova-logo-aprender.png"),
      logoOnDark: img("nova-logo-aprender-branca.png"),
      colors: [
        { name: "Ciano", value: "oklch(0.70 0.12 210)", code: "brand-cyan" },
        { name: "Verde", value: "oklch(0.64 0.14 155)", code: "brand-green" },
        { name: "Lima", value: "oklch(0.81 0.14 115)", code: "brand-lime" },
        { name: "Âmbar", value: "oklch(0.77 0.16 78)", code: "brand-amber" },
        { name: "Laranja", value: "oklch(0.86 0.11 72)", code: "brand-orange" },
        { name: "Rosa", value: "oklch(0.72 0.14 355)", code: "brand-pink" },
        { name: "Roxo", value: "oklch(0.62 0.14 300)", code: "brand-purple" },
        { name: "Tinta", value: "oklch(0.28 0.015 75)", code: "brand-ink" },
      ],
      scale: [
        { name: "50", value: "#e6f7fa" },
        { name: "100", value: "#cceef4" },
        { name: "200", value: "#99dee8" },
        { name: "300", value: "#66cddd" },
        { name: "400", value: "#33bdd1" },
        { name: "500", value: "#00acc6" },
        { name: "600", value: "#008a9e" },
        { name: "700", value: "#006777" },
        { name: "800", value: "#00454f" },
        { name: "900", value: "#002228" },
      ],
      font: { family: "Manrope", weights: "400 · 500 · 600 · 700 · 800", sample: "Impulsione sua carreira" },
    },
    { type: "screen", eyebrow: "Interface", title: "Home", image: img("depois-home.jpg"), tone: "primary" },
    { type: "screen", title: "Categorias e catálogo", image: img("depois-home-categorias.jpg"), tone: "light" },
    {
      type: "gallery",
      eyebrow: "Telas",
      title: "Da vitrine ao painel",
      items: [
        { image: img("depois-cursos.jpg"), caption: "Cursos online com filtros salvos na URL" },
        { image: img("depois-curso.jpg"), caption: "Página do curso com compra sempre à vista" },
        { image: img("depois-checkout.jpg"), caption: "Checkout em três passos" },
        { image: img("depois-portal.jpg"), caption: "Entrada do portal do aluno" },
        { image: img("depois-admin.jpg"), caption: "Login do painel administrativo" },
        { image: img("depois-ds.jpg"), caption: "Design system vivo, dentro do site" },
      ],
    },
    {
      type: "beforeAfter",
      eyebrow: "Antes e depois",
      title: "O que mudou na prática",
      text: "Arraste a linha para comparar.",
      pairs: [
        { title: "Entrada do site", before: img("antes-cidade.jpg"), after: img("depois-home.jpg") },
        { title: "Catálogo de cursos", before: img("antes-cursos.jpg"), after: img("depois-cursos.jpg") },
        { title: "Carrinho e checkout", before: img("antes-carrinho.jpg"), after: img("depois-checkout.jpg") },
      ],
    },
    {
      type: "mobile",
      eyebrow: "Responsivo",
      title: "Pensado para o celular",
      text: "Busca, cidade e carrinho ao alcance do polegar. A foto do topo deixou de ocupar a tela inteira.",
      images: [
        { src: img("antes-mobile.jpg"), label: "Antes" },
        { src: img("depois-mobile.jpg"), label: "Depois" },
      ],
    },
    {
      type: "results",
      eyebrow: "Resultados",
      title: "No ar desde novembro de 2026",
      stats: [
        { value: "3 em 1", label: "site, portal e painel num só app" },
        { value: "5 → 1", label: "telas de boleto agrupadas em abas" },
        { value: "6 → 1", label: "telas de nota fiscal num só painel" },
        { value: "13", label: "endereços antigos redirecionados" },
      ],
      extras: [
        "Contraste e tamanho de fonte ajustáveis",
        "Validação pública de diploma por QR Code",
        "Pix acompanhado em tempo real",
      ],
    },
    {
      type: "thanks",
      title: "Obrigada!",
      text: "Gostou do projeto? Vamos conversar sobre o seu.",
      credits: [
        { label: "Design e front-end", value: "Bianca Teixeira" },
        { label: "Cliente", value: "Instituto Educacional Aprender" },
      ],
    },
  ],
};
