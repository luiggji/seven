import { useEffect, useRef, type ReactNode } from 'react'
import './heroes.css'
import './box.css'

/* As heroes animadas do Seven: início (a petição que se dobra no 7), Tecnologia (o Seven escreve a peça e deixa a caneta na folha),
   Presença (a busca que levanta a cidade) e 7Box (a Justiça que tira a venda e ilumina o texto, no fim do arquivo).
   O React cuida só da coluna de texto (título, parágrafo e botões, que cada página passa como filhos). A animação é um módulo à parte,
   sem React (sete.ts, tec.ts e pres.ts), que só é baixado quando a hero aparece e se desmonta sozinho ao sair da página.
   Os arquivos (vídeo, quadros e imagens) ficam em public/assets/heroes/. O visual fica todo em heroes.css, dentro de .h7. */

const PASTA = 'assets/heroes/'
type Motor = { hero: (sec: HTMLElement, pasta: string) => () => void; aquece?: (pasta: string) => Promise<unknown> }
const motorInicio = (): Promise<Motor> => import('./sete')
const motorEstagiario = (): Promise<Motor> => import('./tec')
const motorPresenca = (): Promise<Motor> => import('./pres')

function Palco({ id, titulo, motor, ativo = true, extra, children }: { id: string; titulo: string; motor: () => Promise<Motor>; ativo?: boolean; extra?: ReactNode; children: ReactNode }) {
  const sec = useRef<HTMLElement>(null)
  const esperou = useRef(false)
  useEffect(() => {
    // enquanto algo cobre a tela (o Raio-X), só adianta o download; a animação entra quando a cortina termina de subir
    if (!ativo) { esperou.current = true; motor().then(m => m.aquece?.(PASTA)).catch(() => {}); return }
    let desmonta: (() => void) | undefined, vivo = true
    const t = setTimeout(() => { motor().then(m => { if (vivo && sec.current) desmonta = m.hero(sec.current, PASTA) }).catch(e => console.warn(e)) }, esperou.current ? 650 : 0)
    return () => { vivo = false; clearTimeout(t); desmonta?.() }
  }, [motor, ativo])
  return (
    <div className={`h7 h7-${id}`}>
      <section ref={sec} id={id} className="hero" aria-labelledby={titulo}>
        <div className="txt">{children}</div>
        {extra}
      </section>
    </div>
  )
}

/** A seta dentro do círculo, do botão principal: <a className="btn">Texto<Seta /></a> */
export function Seta({ baixo = false }: { baixo?: boolean }) {
  return <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={baixo ? 'M12 5v14M6 13l6 6 6-6' : 'M5 12h14M13 6l6 6-6 6'} /></svg></span>
}

type Props = { /** id do título (h1) que está nos filhos */ titulo: string; children: ReactNode }

/** Hero do início. `ativo` segura a animação enquanto o Raio-X cobre a tela. A palavra em <i className="troca"> é trocada pela animação. */
export function HeroInicio({ titulo, ativo, children }: Props & { ativo?: boolean }) {
  return <Palco id="inicio" titulo={titulo} motor={motorInicio} ativo={ativo}>{children}</Palco>
}

/** Hero de Tecnologia. A conversa (pedido, resposta do Seven e sugestões) é preenchida pela animação, numa caixa de pedido no meio,
    embaixo, como a de um assistente: fora da coluna de texto, para o título começar na mesma altura das outras heroes (V19). */
export function HeroEstagiario({ titulo, children }: Props) {
  return <Palco id="h7-tec" titulo={titulo} motor={motorEstagiario} extra={<div className="conv" data-h7="conv" />}>{children}</Palco>
}

/** Hero de Presença digital. */
export function HeroPresenca({ titulo, children }: Props) {
  return <Palco id="h7-pres" titulo={titulo} motor={motorPresenca}>{children}</Palco>
}

/** Avisa o cabeçalho (App) sobre o fundo que está atrás dele na página do 7Box. */
const avisaTom = (t?: 'light' | 'dark') => dispatchEvent(new CustomEvent('seven:tom', { detail: t }))

type PropsBox = Props & {
  /** o texto do dia, na mesma ordem do texto da noite: rótulo, h2 (<span>duas linhas</span> <i>segunda voz</i>), parágrafo e botão. Cada peça fica em cima da sua par */
  final: ReactNode
}

/** Hero do 7Box. É mais alta que a tela: a cena fica presa enquanto a página rola (o título aceso e, com mais um gesto, o dia).
 *  O título precisa ser "… <i>Opere no claro.</i>": essa segunda frase é escrita pela luz e tem as letras desenhadas em box-letras.ts. */
export function HeroBox({ titulo, final, children }: PropsBox) {
  const sec = useRef<HTMLElement>(null)
  useEffect(() => {
    let desmonta: (() => void) | undefined, vivo = true
    import('./box').then(m => { if (vivo && sec.current) desmonta = m.hero(sec.current, PASTA, avisaTom) })
      .catch(e => { console.warn(e); sec.current?.querySelector('.hero')?.classList.add('parada') })   // sem a cena, fica o texto, aceso
    return () => { vivo = false; desmonta?.() }
  }, [])
  return (
    <section ref={sec} id="h7-box" className="h7 h7-box" aria-labelledby={titulo}>
      <div className="hero">
        <div className="txt">{children}</div>
        <div className="manha"><div className="mt">{final}</div></div>
      </div>
      <div className="percurso" aria-hidden="true" />
    </section>
  )
}
