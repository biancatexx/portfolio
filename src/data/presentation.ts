/**
 * Modelo de apresentação no formato Behance: uma sequência de módulos em tela cheia.
 * Para criar uma apresentação nova, copie `presentations/aprender.ts`, troque o conteúdo
 * e registre o slug em `presentations` (fim deste arquivo). A ordem dos blocos é a ordem na página.
 */

export type PresentationTheme = {
  /** cor principal da marca do cliente */
  primary: string;
  /** fundo escuro dos módulos de destaque */
  dark: string;
  /** fundo claro dos módulos neutros */
  light: string;
  /** cor de apoio (números, detalhes) */
  accent: string;
  /** cor do texto sobre fundo claro */
  ink: string;
  /** fonte do cliente (Google Fonts), usada nos módulos */
  font?: { family: string; googleUrl: string };
};

type Meta = { label: string; value: string };

export type Block =
  | {
      type: "cover";
      title: string;
      subtitle: string;
      logo: string;
      /** tela do site novo, exibida no notebook */
      screen: string;
      /** tela do celular, que aparece atrás do notebook (opcional) */
      phone?: string;
      meta: Meta[];
    }
  | { type: "intro"; eyebrow: string; title: string; text: string[]; meta?: Meta[] }
  | { type: "problems"; eyebrow: string; title: string; text?: string; items: { title: string; text: string; image?: string }[] }
  | { type: "goals"; eyebrow: string; title: string; items: string[] }
  | { type: "process"; eyebrow: string; title: string; steps: { phase: string; title: string; text: string }[] }
  | { type: "audience"; eyebrow: string; title: string; profiles: { name: string; description: string; needs: string[] }[] }
  | { type: "sitemap"; eyebrow: string; title: string; root: string; groups: { title: string; items: string[] }[] }
  | { type: "flow"; eyebrow: string; title: string; steps: string[] }
  | { type: "wireframe"; eyebrow: string; title: string; text: string }
  | {
      type: "styleguide";
      eyebrow: string;
      title: string;
      logo: string;
      logoOnDark: string;
      colors: { name: string; value: string; code: string }[];
      scale: { name: string; value: string }[];
      font: { family: string; weights: string; sample: string };
    }
  | { type: "screen"; eyebrow?: string; title?: string; image: string; tone: "dark" | "light" | "primary" }
  | { type: "gallery"; eyebrow: string; title: string; items: { image: string; caption: string }[] }
  | { type: "beforeAfter"; eyebrow: string; title: string; text?: string; pairs: { title: string; before: string; after: string }[] }
  | { type: "mobile"; eyebrow: string; title: string; text: string; images: { src: string; label: string }[] }
  | { type: "results"; eyebrow: string; title: string; stats: { value: string; label: string }[]; extras?: string[] }
  | { type: "thanks"; title: string; text: string; credits: Meta[] };

export type Presentation = {
  slug: string;
  title: string;
  theme: PresentationTheme;
  blocks: Block[];
};
