# Seven

Site da Seven, aceleradora de negócios jurídicos: Educação (com a Ellen Conrado), 7Box, Tecnologia e Presença digital, com o Raio-X do escritório na entrada.

## Como rodar

Precisa do Node 22 ou mais novo.

```bash
npm install
npm run dev      # servidor local com recarga automática
npm run build    # gera o site final em dist/
npm run preview  # abre o dist/ localmente
npm run check    # confere os tipos (TypeScript)
```

O `npm run build` faz três coisas: gera o site com o Vite, gera a versão de servidor (`dist-ssr/`) e pré-renderiza as páginas em HTML (`scripts/prerender.mjs`), para o Google ler o conteúdo sem precisar rodar o JavaScript.

## Onde fica cada coisa

| Pasta | O que tem |
|---|---|
| `src/pages/` | Uma página por rota: início, Educação, 7Box, Tecnologia, Presença, Preços e Contato |
| `src/components/` | Partes do site: menu, Raio-X, palco 3D do herói, ecossistema, rota, artes de cada frente |
| `src/components/ui/` | Componentes de base (beams, kit de seções, efeitos, Magic UI adaptado) |
| `src/data/` | Conteúdo e regras: perguntas do Raio-X, catálogo de preços, perguntas frequentes, carrinho |
| `src/lib/` | Rotas por hash, modo claro e escuro, geração do PDF |
| `public/assets/` | Imagens, logos e fontes servidas como estão |
| `scripts/prerender.mjs` | Pré-renderização das páginas e do `sitemap.xml` |
| `DESIGN.md` | Regras de design e de texto combinadas em cada revisão. Leia antes de mexer no visual |

## Tecnologias

React 19, Vite, Tailwind CSS v4, Motion, Three.js (herói em 3D) e Lenis (rolagem suave).

## Branches e pull requests

- `main`: a versão aprovada, que vai para o ar.
- `development`: onde as mudanças se juntam antes de ir para a `main`.
- Cada mudança nasce numa branch própria (`feat/...`, `fix/...`, `docs/...`), vira um pull request para a `development` e é mesclada lá.
- Quando a `development` estiver aprovada, ela é mesclada na `main` para o deploy.

## Deploy

O resultado do `npm run build` é um site estático: basta publicar a pasta `dist/`. As rotas usam `#/` (por exemplo, `#/tecnologia`), então não precisa de regra de redirecionamento no servidor.
