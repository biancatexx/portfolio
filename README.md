# Portfólio — Bianca Teixeira

React 18 + TypeScript + Vite (SWC) + React Router + Tailwind CSS + shadcn/ui + lucide-react.

## Rodar

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera dist/
npm run preview  # serve o build
```

## Onde editar

- **Conteúdo** (sobre, serviços, ferramentas, experiências, formação, certificações, projetos, contato): `src/data/profile.ts`. Os trechos com `[EDITAR]` ainda precisam ser preenchidos.
- **Cores da marca**: variáveis em `src/index.css` (preto, lilás, lilás profundo, lilás claro, creme, malva). No Tailwind: `bg-preto`, `bg-lilas`, `bg-lilas-profundo`, `bg-lilas-claro`, `bg-creme`, `text-malva`.
- **Fontes**: Bricolage Grotesque Bold (títulos, classe `font-display`) e DM Sans (textos), carregadas em `index.html`.
- **Logo**: `src/components/logo.tsx`. Sempre uma só cor: preto em fundo claro, branco em fundo escuro.
- **Componentes de UI** (shadcn/ui): `src/components/ui/`. Para adicionar mais: `npx shadcn@latest add <componente>`.

## Páginas

- `/` — apresentação, sobre, formação, certificações, serviços, experiências, trabalhos independentes, estudo de caso e contato
- `/projetos` — todos os projetos com filtro por tag
- `/projetos/:slug` — detalhe de um projeto

## Apresentações estilo Behance

Página em módulos de tela cheia, na identidade do cliente: `/projetos/<slug>/apresentacao`.

- Modelo e tipos dos módulos: `src/data/presentation.ts` (capa, sobre, desafio, objetivos, processo, público, arquitetura, fluxo, wireframe, guia de estilo, tela em notebook, galeria, antes e depois, celular, resultados e agradecimento).
- Exemplo completo: `src/data/presentations/aprender.ts`.
- Para criar outra: copie o exemplo, troque `slug`, `theme` (cores e fonte do cliente) e os blocos, e registre em `src/data/presentations/index.ts`. Se o projeto também tiver estudo de caso, o botão "Ver apresentação" aparece sozinho.
