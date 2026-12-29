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

### Pagamento (Stripe)

A sacola paga pela Stripe. A sessão de checkout é criada por uma função de servidor, em `netlify/functions/checkout.mts`, que recalcula os preços a partir de `src/data/catalog.ts` (o valor que vem do navegador nunca é usado). O `netlify.toml` já aponta o build e a pasta das funções.

No painel da hospedagem:

- `STRIPE_SECRET_KEY`: a chave secreta da Stripe (comece pela de teste, `sk_test_...`).
- `VITE_CHECKOUT_URL=/api/checkout`: liga o botão de pagar à função. Sem essa variável, a sacola roda em modo de teste e nada é cobrado.
- `STRIPE_PIX=1`: só quando a Stripe liberar o Pix na conta. Junto, mude `SEVEN.pix` para `true` em `src/data/catalog.ts`.

Antes de ir ao ar, faça um pedido no modo de teste da Stripe com implantação e mensalidade juntas e confira que a implantação é cobrada na hora e a mensalidade só no 2º mês. A volta do pagamento cai em `/?pedido=ok` (ou `/?pedido=cancelado`), e a sacola mostra o que foi contratado e o botão do WhatsApp.
