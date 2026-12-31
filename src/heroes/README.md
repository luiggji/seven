# Heroes animadas (início, Tecnologia, Presença e 7Box)

| Arquivo | O que é |
|---|---|
| `Heroes.tsx` | Os componentes React: `HeroInicio`, `HeroEstagiario`, `HeroPresenca` e `HeroBox`. A página passa o texto (título, parágrafo, botões) como filhos. |
| `heroes.css` | Todo o visual. Só vale dentro de `.h7`, então não vaza para o resto do site. |
| `sete.ts`, `tec.ts`, `pres.ts` | A animação de cada hero, sem React. Cada um exporta `hero(section, pasta)`, que monta e devolve a função que desmonta. Só são baixados quando a hero aparece. |
| `box.ts`, `box.css`, `box-letras.ts` | A hero do 7Box (a Justiça que tira a venda): a animação, o visual só dela e as letras de "Opere no claro.", que são escritas pela luz. |
| `base.ts` | O que elas usam em comum: eventos e laços que param sozinhos ao sair da página, pacotes de quadros e a malha do fundo. |
| `fontes/` | A Crimson, usada na folha da petição. |
| `public/assets/heroes/` | Vídeo do 7 (`sete/`), quadros prontos (`pac/`) e imagens (`tec/`, `pres/`, `box/`). Cerca de 12 MB; só o que a página aberta usa é baixado. |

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

## A hero do 7Box

É a única mais alta que a tela: a cena fica presa enquanto a página rola. O primeiro gesto (clique ou rolagem) solta a venda, e a luz dos olhos toma o texto inteiro de uma vez; essa parte roda no próprio tempo, mais depressa se a página já estiver adiante. Daí em diante quem conduz é a rolagem: o farol esquenta, a frase troca dentro da luz e o facho se abre em leque, a partir dos olhos, até a noite sumir atrás dela. A cena para onde a pessoa parar e volta pelo mesmo caminho. A estátua, o texto e o botão ficam no mesmo lugar.

- O texto todo está em `src/pages/SeteBox.tsx`: título, frases, botão e o texto do dia. Cada peça do texto do dia é alinhada à sua par da noite (rótulo, título, parágrafo e botão), então as duas colunas precisam manter a mesma ordem e o mesmo número de linhas no título. A animação reparte as letras sozinha e devolve tudo ao sair da página.
- Exceção: a frase "Opere no claro." tem as letras desenhadas em `box-letras.ts`. Se a frase mudar, os contornos precisam ser gerados de novo.
- A volta é a ida ao contrário: o que aparece na tela depende só do ponto da cena (`s` e `virou`), nunca do sentido. Ao mudar um tempo, os dois lados mudam juntos; só a velocidade da volta é própria (um pouco mais rápida).
- Quem pula a hero inteira num arremesso e volta de baixo já a encontra no claro (em `pintar`).
- O desfecho (`fecho`) é a única parte da virada com tempo próprio: começa com o dia assentado, dura uns 5 segundos e se apaga junto com a rolagem quando a pessoa sobe. `dia-ouro.webp` é o ouro pronto; `OURO` é o caminho que ele percorre, nas medidas da imagem. Os tempos são `CORRE`, `FRASE`, `BRILHA` e `VOLTA`. Com "menos movimento", o ouro já aparece pronto.
- O leque usa o degradê cônico do canvas. Em navegador que não tem, e para quem pede menos movimento, a troca é uma fusão curta.
- Um ponteiro só: `r` é a rolagem amaciada (`conduz`), e câmera, farol, frase, leque, sol e cabeçalho são contas em cima dele. Nada na virada pode ter relógio próprio, senão um arremesso da roda separa as partes. A câmera anda desde o primeiro movimento e acompanha a queda da venda, na ida e na volta.
- Os trechos estão em `VIRA` (em alturas de tela): até onde só o texto aceso, onde a frase troca, onde o leque fecha, onde o sol assenta, onde a câmera chega. `VIRA.troca` é o único pedaço que se completa sozinho, no sentido em que a pessoa rolava, para nunca parar com as duas frases pela metade. Mudou `VIRA.fim`, mude a altura de `.percurso` em `box.css` (é `fim` mais uns 20% de tela). Os tempos da queda da venda ficam em `T` (em segundos).
- O cabeçalho troca de tom com a cena: a hero avisa pelo evento `seven:tom`, que o `App.tsx` escuta. Durante o leque ele clareia por onde a borda da luz passa (`corta`): a cor de fundo é cortada na mesma linha e cada link ou botão recebe `data-mode` quando a luz chega nele. O CSS disso está no começo de `box.css`; ao sair da página tudo é desfeito. Com a hero parada a estátua aparece inteira; quando ela começa a subir (`--sai`), o pé dela escurece até o fundo do site, que é escuro (V20). A faixa logo depois da hero é clara nos dois temas, porque a página já chegou ao claro.
- Em computador mais lento entra sozinha uma versão mais leve. Se os arquivos não carregarem, fica o texto da página, legível.

## O que não mexer à mão

- As constantes `CFG7`, `CFGT` e `CFGP` e os arquivos de `public/assets/heroes/` saem juntos do estúdio de render (Blender). Se uma imagem mudar, a medida muda junto.
- Os arquivos `.ts` das animações estão com `// @ts-nocheck`: vieram prontos e testados em JavaScript puro. Texto, links e botões ficam nas páginas, não neles.
- Nada de WebGL aqui (regra do DESIGN.md).

## Trocas comuns

- Frases da conversa do estagiário: `PEDIDOS` e as chamadas de `responde(` em `tec.ts`. (O texto das três peças vem desenhado letra por letra no pacote de quadros; para mudar a peça é preciso gerar de novo no estúdio.)
- Palavras que trocam no título do início: `PAL` em `sete.ts`.
- Buscas, ramos e mensagens da Presença: a lista no começo de `pres.ts`.
