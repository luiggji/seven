# Heroes animadas (início, Tecnologia e Presença)

| Arquivo | O que é |
|---|---|
| `Heroes.tsx` | Os três componentes React: `HeroInicio`, `HeroEstagiario`, `HeroPresenca`. A página passa o texto (título, parágrafo, botões) como filhos. |
| `heroes.css` | Todo o visual. Só vale dentro de `.h7`, então não vaza para o resto do site. |
| `sete.ts`, `tec.ts`, `pres.ts` | A animação de cada hero, sem React. Cada um exporta `hero(section, pasta)`, que monta e devolve a função que desmonta. Só são baixados quando a hero aparece. |
| `base.ts` | O que as três usam: eventos e laços que param sozinhos ao sair da página, pacotes de quadros e a malha do fundo. |
| `fontes/` | A Crimson, usada na folha da petição. |
| `public/assets/heroes/` | Vídeo do 7 (`sete/`), quadros prontos (`pac/`) e imagens (`tec/`, `pres/`). Cerca de 7 MB; só o que a página aberta usa é baixado. |

## Como usar numa página

```tsx
import { HeroPresenca, Seta } from '@/heroes/Heroes'

<HeroPresenca titulo="h-pr">
  <p className="olho">Presença digital</p>
  <h1 id="h-pr">Antes de ligar, o cliente <i>pesquisa você.</i></h1>
  <p className="t">Texto de apoio.</p>
  <div className="acoes">
    <a className="btn" href="#/presenca/pacotes">Montar a minha presença<Seta /></a>
    <a className="btn b2" href={href('precos')}>Ver preços</a>
  </div>
</HeroPresenca>
```

Classes do texto: `sobre` (descritor em Fraunces), `olho` (rótulo), `t` (parágrafo), `acoes`, `btn` (principal, com `<Seta />`) e `btn b2` (secundário). O `<i>` dentro do título é a segunda voz, em Fraunces lilás.

## O que não mexer à mão

- As constantes `CFG7`, `CFGT` e `CFGP` e os arquivos de `public/assets/heroes/` saem juntos do estúdio de render (Blender). Se uma imagem mudar, a medida muda junto.
- Os arquivos `.ts` das animações estão com `// @ts-nocheck`: vieram prontos e testados em JavaScript puro. Texto, links e botões ficam nas páginas, não neles.
- Nada de WebGL aqui (regra do DESIGN.md).

## Trocas comuns

- Frases da conversa do estagiário: `PEDIDOS` e as chamadas de `responde(` em `tec.ts`. (O texto das três peças vem desenhado letra por letra no pacote de quadros; para mudar a peça é preciso gerar de novo no estúdio.)
- Palavras que trocam no título do início: `PAL` em `sete.ts`.
- Buscas, ramos e mensagens da Presença: a lista no começo de `pres.ts`.
