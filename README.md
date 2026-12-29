<<<<<<< HEAD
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
| `src/heroes/` | As heroes animadas do início, da Tecnologia e da Presença. Tem um guia próprio na pasta |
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

### Hospedagem e pagamento

O site é estático e vai para a Vercel: build `npm run build`, pasta de saída `dist/`.

O pagamento é pela InfinitePay, fora do site. A sacola monta o pedido e manda pronto para o WhatsApp da Seven; a equipe responde com o link de pagamento (Pix ou cartão em até 12x). Para ligar, preencha `SEVEN.wa` em `src/data/catalog.ts` com o número só em dígitos, com DDI e DDD (ex.: `5543999999999`). Sem o número, a sacola roda em modo de prévia.
=======
<div align="center">

<img src="public/assets/seven-symbol.png" alt="Símbolo da Seven" width="72">

# Seven

**O site da aceleradora de negócios jurídicos que começa com um diagnóstico, não com um formulário.**

Sete perguntas, um minuto, e o advogado descobre onde o escritório trava e por onde começar.

![React](https://img.shields.io/badge/React-19-5B3DF5?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-7-5B3DF5?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-5B3DF5?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-5B3DF5?logo=tailwindcss&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-5B3DF5?logo=threedotjs&logoColor=white)

[Destaques](#destaques) · [Como funciona o Raio-X](#como-funciona-o-raio-x) · [Rodar localmente](#rodando-localmente) · [Estrutura](#estrutura)

<img src="docs/readme/hero.webp" alt="Início do site da Seven, com uma petição de papel dobrada até virar o 7" width="100%">

</div>

---

## Sobre

A Seven reúne quatro frentes para escritórios de advocacia: **Educação**, com Ellen Conrado; o software jurídico
**7Box**; **Tecnologia** sob medida, com estagiários de IA e automações; e **Presença digital**.

O desafio do site é apresentar as quatro sem confundir quem chega. A resposta é o **Raio-X do escritório**: em vez de
um menu cheio de serviços, a pessoa responde a sete perguntas e recebe uma recomendação feita para o caso dela.

| Raio-X do escritório | Tecnologia | Presença digital |
|---|---|---|
| ![Raio-X](docs/readme/raio-x.webp) | ![Tecnologia](docs/readme/tecnologia.webp) | ![Presença digital](docs/readme/presenca.webp) |

## Destaques

- **Uma cena para cada frente.** No início, uma petição se dobra até virar o 7. Na Tecnologia, o estagiário de IA escreve
  a peça no papel timbrado. Na Presença, uma busca levanta a cidade e encontra o escritório.
- **Diagnóstico com resultado em PDF.** O relatório é gerado no próprio navegador, sem enviar as respostas a nenhum
  servidor.
- **Páginas prontas antes do JavaScript.** O build gera o HTML completo das sete páginas, com título, descrição e
  endereço canônico próprios.
- **Feito para busca e para IA.** O build também grava dados estruturados (`schema.org`), `sitemap.xml` e `llms.txt`. Os
  preços deles vêm do mesmo catálogo que alimenta a tela. Um dado, uma fonte.
- **Animação com sentido.** Cenas em pixels explicam cada produto. Quem prefere menos movimento recebe uma versão calma.
- **Claro e escuro**, com a troca de tema abrindo em círculo a partir do botão (View Transitions).

## Como funciona o Raio-X

```mermaid
flowchart LR
  P["7 perguntas"] --> N["Nota por frente<br/>gestão, organização,<br/>tecnologia e presença"]
  P --> I["Intenção<br/>peso de cada resposta"]
  N --> R{"Recomendação"}
  I --> R
  R --> A["Por onde começar"]
  R --> B["Duas alternativas"]
  A --> PDF["Relatório em PDF"]
  B --> PDF
```

Duas leituras acontecem ao mesmo tempo. A **nota** mede a situação do escritório em quatro frentes. A **intenção** soma
o que cada resposta indica que a pessoa quer resolver. A recomendação combina as duas, normaliza o peso de cada frente
e dá um bônus para a que mais trava.

O equilíbrio foi conferido com força bruta: nas **492 mil combinações possíveis** de respostas, nenhuma frente domina
as recomendações. A regra inteira está em [`src/data/quiz.ts`](src/data/quiz.ts), separada da interface.

## Rodando localmente

Precisa de Node.js 22.12 ou superior.

```bash
git clone https://github.com/luiggji/seven.git
cd seven
npm install
npm run dev
```

O endereço local aparece no terminal. Não há variável de ambiente nem back-end para configurar.

| Comando | O que faz |
|---|---|
| `npm run dev` | desenvolvimento com recarga automática |
| `npm run build` | build do site, build de servidor e pré-renderização das páginas |
| `npm run preview` | serve o resultado de `dist/` |
| `npm run check` | checagem de tipos |
| `npm run lint` | Oxlint |

### O que o build produz

```mermaid
flowchart LR
  C["Código React"] --> V["vite build"] --> D["dist/"]
  C --> S["build de servidor"] --> P["prerender.mjs"]
  K["Catálogo e perguntas<br/>src/data"] --> P
  P --> D
  D --> O["7 páginas em HTML<br/>sitemap.xml · llms.txt"]
```

A saída é estática: qualquer hospedagem de arquivos serve o site.

## Estrutura

```
src/
├── pages/            uma por frente: Início, Educação, 7Box, Tecnologia, Presença, Preços e Contato
├── components/       seções, cabeçalho, Raio-X, carrinho e cenas animadas
│   ├── SevenStage    o 7 de vidro em Three.js
│   ├── Ecossistema   as cenas em pixels de cada produto
│   └── ui/           peças pequenas reutilizáveis
├── data/             perguntas, catálogo, ofertas e textos: tudo o que muda sem mexer na tela
├── lib/              rotas, tema e geração do PDF
└── entry-server.tsx  HTML, dados estruturados e llms.txt no build
scripts/prerender.mjs grava uma página por rota
DESIGN.md             as regras visuais do projeto, revisão por revisão
```

## Decisões que valem contar

| Decisão | Por quê |
|---|---|
| Pré-renderizar em vez de usar um framework com servidor | o conteúdo muda pouco; arquivos estáticos são rápidos, baratos e simples de hospedar |
| Respostas só no navegador | quem responde fala do próprio escritório; nada precisa sair do aparelho |
| Three.js e jsPDF em pacotes separados | são as partes mais pesadas; o gerador de PDF só carrega quando alguém pede o relatório |
| Preço, SEO e dados estruturados na mesma fonte | evita o clássico preço diferente entre a tela e o Google |

## Status

As telas acima são da branch `development`, a próxima versão a entrar no ar.

Em evolução ativa. O carrinho está em **modo de teste**: percorre o fluxo inteiro, mas não cobra nem envia o pedido.

## Autoria e direitos

Desenvolvido por **Luiz Felipe Borges** ([@luiggji](https://github.com/luiggji)). Marca, textos e imagens pertencem à
Seven. O código está aberto para leitura; para reutilizar, fale com o autor.
>>>>>>> origin/main
