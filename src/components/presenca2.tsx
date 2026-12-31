import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'motion/react'
import { ArrowRight, Check, CheckCheck, ChevronDown, Clock, Globe, MapPin, MessageCircle, Navigation, Phone, Search, Star } from 'lucide-react'
import { PK, brl } from '@/data/catalog'
import { openOrc } from '@/components/Orcamento'
import { EASE, Section, SH, reveal } from '@/components/ui/kit'
import { Iphone } from '@/components/ui/magic'

/* Presença (V19): três seções novas no lugar do "caminho" do mapa, da ficha que enchia sozinha e dos painéis por área.
   Tudo com um escritório fictício ("Seu Escritório") e sem nota, avaliação ou número inventado. */

const rm = () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
// troca de etapa sozinha enquanto a seção está na tela; o mouse ou o toque prende
function useCiclo(n: number, ms: number, view: React.RefObject<Element | null>) {
  const [i, setI] = useState(0), [pin, setPin] = useState(false)
  const inView = useInView(view, { margin: '-20%' })
  useEffect(() => {
    if (pin || !inView || rm()) return
    const t = setTimeout(() => setI(x => (x + 1) % n), ms)
    return () => clearTimeout(t)
  }, [i, pin, inView, n, ms])
  return { i, setI, pin, setPin, inView }
}

/* ───────── 1. O caminho de quem procura: do Google ao WhatsApp, no celular ───────── */
const PASSOS = [
  { t: 'Procura no Google', d: 'Digita a área e a cidade. O seu escritório aparece no mapa, com o horário certo.', toque: [50, 61] },
  { t: 'Abre a sua ficha', d: 'Fotos de verdade, endereço e os botões que ela precisa. Toca em "Site".', toque: [63, 63] },
  { t: 'Lê a página da área', d: 'Uma página sobre o caso dela, explicada sem juridiquês, com as dúvidas de sempre.', toque: [50, 79] },
  { t: 'Chama no WhatsApp', d: 'A mensagem já chega dizendo de onde ela veio e sobre o que quer falar.', toque: null },
] as const
const tela = 'absolute inset-0 overflow-hidden bg-[#F7F7FB] text-[#16142B]'
function TelaBusca() {
  return (
    <div className={tela}>
      <div className="px-4 pb-2 pt-11">
        <div className="flex h-9 items-center gap-2 rounded-full bg-white px-3 text-[11px] shadow-[0_1px_4px_rgba(22,20,43,.12)]"><Search className="size-3.5 text-[#5F6368]" />advogada de família perto de mim</div>
        <div className="mt-2 flex gap-1.5 text-[9.5px] text-[#5F6368]">{['Todas', 'Maps', 'Notícias'].map((x, j) => <span key={x} className={`rounded-full px-2 py-0.5 ${j === 1 ? 'bg-[#E8E5FF] font-medium text-[#3A2BB0]' : 'border border-[#E2E2EA]'}`}>{x}</span>)}</div>
      </div>
      <div className="relative mx-4 h-[92px] overflow-hidden rounded-xl bg-[#E6EBEF]">
        <svg viewBox="0 0 200 92" className="absolute inset-0 size-full"><g stroke="#fff" strokeWidth="5" fill="none"><path d="M-5 30 L210 52" /><path d="M60 -5 L80 100" /><path d="M140 -5 L120 100" /></g><g stroke="#fff" strokeWidth="2" fill="none" opacity=".8"><path d="M-5 72 L210 80" /><path d="M20 -5 L30 100" /><path d="M175 -5 L185 100" /></g></svg>
        {[[44, 40, true], [118, 26, false], [150, 62, false]].map(([x, y, on], j) => <MapPin key={j} className={`absolute size-5 -translate-x-1/2 -translate-y-full ${on ? 'text-[#4A32C8]' : 'text-[#9AA0A6]'}`} style={{ left: `${(Number(x) / 200) * 100}%`, top: `${(Number(y) / 92) * 100}%` }} fill={on ? '#7C5CFF' : '#DADCE0'} />)}
      </div>
      <div className="mx-4 mt-2 grid gap-1.5">
        {[['Seu Escritório Advocacia', 'Advogada de família, aberto agora', true], ['Escritório Exemplo', 'Advogado, fecha às 17h', false], ['Outro Escritório', 'Advogado, sem horário', false]].map(([n, d, on]) => (
          <div key={String(n)} className={`rounded-xl bg-white px-3 py-2 ${on ? 'shadow-[0_0_0_1.5px_#7C5CFF,0_6px_16px_-8px_rgba(74,50,200,.5)]' : 'opacity-55 shadow-[0_0_0_1px_#E6E6EE]'}`}>
            <p className="text-[11.5px] font-medium">{n}</p><p className={`text-[9.5px] ${on ? 'text-[#188038]' : 'text-[#5F6368]'}`}>{d}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
function TelaFicha() {
  return (
    <div className={tela}>
      <div className="grid h-[112px] grid-cols-[1.4fr_1fr] gap-1 pt-0">
        <div style={{ background: 'linear-gradient(160deg,#C9BEFF,#5B47D6)' }} /><div className="grid gap-1"><div style={{ background: 'linear-gradient(160deg,#E7E1FF,#9C84FF)' }} /><div style={{ background: 'linear-gradient(160deg,#B8C4FF,#3D4FB8)' }} /></div>
      </div>
      <div className="px-4 pt-3">
        <p className="text-[14px] font-medium leading-tight">Seu Escritório Advocacia</p>
        <p className="mt-0.5 text-[10px] text-[#5F6368]">Advogada de família e inventário</p>
        <p className="mt-1.5 flex items-center gap-1 text-[10px]"><Clock className="size-3 text-[#188038]" /><span><span className="text-[#188038]">Aberto agora</span><span className="text-[#5F6368]">, fecha às 18h</span></span></p>
        <div className="mt-3 grid grid-cols-4 gap-1.5">
          {[[Phone, 'Ligar'], [Navigation, 'Rotas'], [Globe, 'Site'], [MessageCircle, 'WhatsApp']].map(([I, t], j) => { const Ic = I as typeof Phone; return (
            <span key={String(t)} className="grid justify-items-center gap-1 text-[9px] text-[#3A2BB0]"><span className={`grid size-8 place-items-center rounded-full ${j === 2 ? 'bg-[#4A32C8] text-white' : 'bg-[#ECE8FF]'}`}><Ic className="size-3.5" /></span>{String(t)}</span>
          ) })}
        </div>
        <div className="mt-3 flex items-start gap-2 border-t border-[#ECECF2] pt-2.5 text-[10px] text-[#3C4043]"><MapPin className="mt-px size-3 shrink-0 text-[#5F6368]" />Rua do Escritório, 100, Centro</div>
        <div className="mt-1.5 flex items-start gap-2 text-[10px] text-[#3C4043]"><Globe className="mt-px size-3 shrink-0 text-[#5F6368]" />seuescritorio.com.br</div>
      </div>
    </div>
  )
}
function TelaPagina() {
  return (
    <div className={tela}>
      <div className="flex items-center gap-2 bg-white px-3 pb-2 pt-10 text-[9.5px] text-[#5F6368] shadow-[0_1px_0_#ECECF2]"><span className="flex-1 truncate rounded-full bg-[#F1F1F6] px-2.5 py-1">seuescritorio.com.br/<b className="font-medium text-[#16142B]">familia</b></span></div>
      <div className="px-4 pt-4">
        <p className="text-[9.5px] font-medium tracking-[.12em] text-[#4A32C8]">FAMÍLIA</p>
        <p className="mt-1 text-[17px] font-medium leading-[1.12] tracking-[-0.02em]">Separação, guarda e pensão, explicadas com calma.</p>
        <p className="mt-1.5 text-[10px] leading-snug text-[#5F6368]">O que muda para os filhos, como funciona cada etapa e o que separar antes da conversa.</p>
        <div className="mt-3 grid gap-1.5">{['Como funciona a guarda compartilhada?', 'O que entra no cálculo da pensão?'].map(q => <div key={q} className="flex items-center justify-between rounded-lg bg-white px-2.5 py-2 text-[10px] shadow-[0_0_0_1px_#E6E6EE]">{q}<ChevronDown className="size-3 text-[#5F6368]" /></div>)}</div>
        <span className="mt-3.5 flex h-9 items-center justify-center gap-1.5 rounded-full bg-[#25D366] text-[11px] font-medium text-[#05210F]"><MessageCircle className="size-3.5" />Falar no WhatsApp</span>
      </div>
    </div>
  )
}
function TelaWhats() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#0B141A] text-[#E9EDEF]">
      <div className="flex items-center gap-2 bg-[#202C33] px-3 pb-2.5 pt-10"><span className="grid size-7 place-items-center rounded-full bg-[#4A32C8] text-[10px] font-medium">SE</span><span><span className="block text-[11.5px] font-medium">Seu Escritório</span><span className="block text-[9px] text-[#8696A0]">Conta comercial</span></span></div>
      <div className="grid gap-2 px-3 pt-4">
        <motion.p initial={{ opacity: 0, y: 8, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 0.35, type: 'spring', stiffness: 380, damping: 28 }} className="ml-auto max-w-[86%] rounded-xl rounded-tr-[4px] bg-[#005C4B] px-2.5 py-1.5 text-[10.5px] leading-snug">Olá! Vi a página de Família e queria conversar sobre a guarda do meu filho.<span className="mt-0.5 flex justify-end"><CheckCheck className="size-3 text-[#53BDEB]" /></span></motion.p>
        <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, duration: 0.4 }} className="max-w-[80%] rounded-xl rounded-tl-[4px] bg-[#202C33] px-2.5 py-1.5 text-[10.5px] leading-snug">Olá! Que bom que você chamou. Me conta um pouco do seu caso?</motion.p>
      </div>
    </div>
  )
}
const TELAS = [TelaBusca, TelaFicha, TelaPagina, TelaWhats]
export function CaminhoCelular() {
  const view = useRef<HTMLDivElement>(null)
  const { i, setI, setPin } = useCiclo(PASSOS.length, 3800, view)
  const T = TELAS[i], toque = PASSOS[i].toque
  return (
    <Section id="caminho" label="O caminho de quem procura" className="overflow-x-clip">
      <SH k="O caminho de quem procura" title={<>Do Google ao seu WhatsApp, <span className="serif text-acc">em quatro toques.</span></>} lead="É o caminho que a Seven arruma de ponta a ponta: a ficha, a página da área e a conversa. Cada toque leva ao próximo, sem a pessoa se perder." />
      <div ref={view} className="mt-14 grid items-center gap-12 [&>*]:min-w-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <ol className="grid gap-2 lg:col-start-1" onMouseLeave={() => setPin(false)}>
          {PASSOS.map((p, j) => (
            <li key={p.t}>
              <button type="button" aria-pressed={i === j} onMouseEnter={() => { setI(j); setPin(true) }} onClick={() => { setI(j); setPin(true) }} className={`relative w-full overflow-hidden rounded-2xl px-5 py-4 text-left transition-colors duration-300 ${i === j ? 'bg-card shadow-[0_0_0_1px_var(--line2)]' : 'hover:bg-card/50'}`}>
                <span className="flex items-baseline gap-3"><span className={`text-[13px] font-medium tabular-nums ${i === j ? 'text-acc' : 'text-mut'}`}>{j + 1}</span><span className={`text-[18px] font-medium tracking-[-0.02em] ${i === j ? 'text-ink' : 'text-ink2'}`}>{p.t}</span></span>
                <span className={`grid transition-[grid-template-rows,opacity] duration-500 ${i === j ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}><span className="min-h-0 overflow-hidden"><span className="block pl-[26px] pt-1.5 text-[14.5px] leading-relaxed text-ink2">{p.d}</span></span></span>
                {i === j && <motion.span key={`b${i}`} aria-hidden="true" className="absolute inset-x-5 bottom-0 h-px origin-left bg-acc/70" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 3.8, ease: 'linear' }} />}
              </button>
            </li>
          ))}
        </ol>
        <div className="relative mx-auto w-[min(100%,248px)] lg:col-start-2">
          <div aria-hidden="true" className="absolute -inset-16 -z-10 rounded-full opacity-70 blur-3xl" style={{ background: 'radial-gradient(closest-side, rgba(124,92,255,.35), transparent)' }} />
          <Iphone>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div key={i} className="absolute inset-0" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.45, ease: EASE }}><T /></motion.div>
            </AnimatePresence>
            {toque && <motion.span key={`t${i}`} aria-hidden="true" className="pointer-events-none absolute z-10 size-9 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#7C5CFF] bg-[#7C5CFF]/25" style={{ left: `${toque[0]}%`, top: `${toque[1]}%` }} initial={{ opacity: 0, scale: 1.6 }} animate={{ opacity: [0, 1, 1, 0], scale: [1.6, 1, 0.85, 1.4] }} transition={{ delay: 2.6, duration: 1, times: [0, 0.3, 0.55, 1] }} />}
          </Iphone>
        </div>
      </div>
    </Section>
  )
}

/* ───────── 2. O que a gente arruma: a ficha do Google com as partes apontadas ───────── */
const PARTES = [
  { k: 'nome', t: 'Nome e categoria', d: 'O nome do escritório e a área certa, para aparecer em quem busca o que você faz.' },
  { k: 'fotos', t: 'Fotos de verdade', d: 'Fachada, recepção e equipe. Quem vê o lugar confia antes de ligar.' },
  { k: 'hora', t: 'Horário e endereço', d: 'Sempre atualizados, com feriados e o pino no lugar certo do mapa.' },
  { k: 'botoes', t: 'Botões de contato', d: 'Ligar, rotas e WhatsApp a um toque, levando para a conversa.' },
  { k: 'site', t: 'Ligada ao seu site', d: 'O botão "Site" abre a página da área, não a página inicial.' },
  { k: 'aval', t: 'Avaliações respondidas', d: 'Cada avaliação recebe resposta, com educação e sem expor ninguém.' },
] as const
type Parte = typeof PARTES[number]['k']
export function AnatomiaFicha() {
  const view = useRef<HTMLDivElement>(null), card = useRef<HTMLDivElement>(null)
  const alvo = useRef<Record<string, HTMLElement | null>>({}), rot = useRef<(HTMLElement | null)[]>([])
  const { i, setI, setPin, inView } = useCiclo(PARTES.length, 2600, view)
  const [linhas, setLinhas] = useState<string[]>([])
  const [box, setBox] = useState({ w: 0, h: 0 })
  const on = PARTES[i].k
  // as linhas saem do rótulo e chegam na parte da ficha; medidas de novo quando a tela muda de tamanho
  useLayoutEffect(() => {
    const mede = () => {
      const v = view.current; if (!v) return
      const R = v.getBoundingClientRect(); setBox({ w: R.width, h: R.height })
      if (innerWidth < 1024) { setLinhas([]); return }
      setLinhas(PARTES.map((p, j) => {
        const a = rot.current[j]?.querySelector('.porta')?.getBoundingClientRect(), b = alvo.current[p.k]?.getBoundingClientRect()
        if (!a || !b) return ''
        const esq = j < 3, x1 = a.left + a.width / 2 - R.left, y1 = a.top + a.height / 2 - R.top
        const x2 = (esq ? b.left - 6 : b.right + 6) - R.left, y2 = b.top + b.height / 2 - R.top, dx = (x2 - x1) * 0.5
        return `M${x1.toFixed(1)} ${y1.toFixed(1)} C${(x1 + dx).toFixed(1)} ${y1.toFixed(1)} ${(x2 - dx).toFixed(1)} ${y2.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`
      }))
    }
    mede(); const ro = new ResizeObserver(mede); if (view.current) ro.observe(view.current); addEventListener('resize', mede)
    const t = setTimeout(mede, 600)
    return () => { ro.disconnect(); removeEventListener('resize', mede); clearTimeout(t) }
  }, [])
  const marca = (k: Parte, j: number) => ({ ref: (el: HTMLElement | null) => { alvo.current[k] = el }, 'data-on': on === k ? '' : undefined, 'data-n': j + 1 })
  const rotulo = (j: number) => {
    const p = PARTES[j], ativo = i === j, esq = j < 3
    return (
      <button key={p.k} ref={el => { rot.current[j] = el }} type="button" aria-pressed={ativo} onMouseEnter={() => { setI(j); setPin(true) }} onClick={() => { setI(j); setPin(true) }}
        className={`group flex w-full items-start gap-3 rounded-2xl px-4 py-3.5 text-left transition-colors duration-300 lg:max-w-[300px] ${esq ? 'lg:flex-row-reverse lg:text-right' : ''} ${ativo ? 'bg-card shadow-[0_0_0_1px_var(--line2)]' : 'hover:bg-card/60'}`}>
        <span className={`porta relative mt-0.5 grid size-7 shrink-0 place-items-center rounded-full text-[12px] font-medium transition-colors ${ativo ? 'bg-acc text-white' : 'border border-line2 text-ink2'}`}>{j + 1}</span>
        <span><span className={`block text-[16px] font-medium tracking-[-0.015em] ${ativo ? 'text-ink' : 'text-ink2'}`}>{p.t}</span><span className="mt-1 block text-[13.5px] leading-snug text-ink2">{p.d}</span></span>
      </button>
    )
  }
  return (
    <Section id="anatomia" label="O que a gente arruma">
      <SH k="O que a gente arruma" title={<>A ficha do Google, <span className="serif text-acc">peça por peça.</span></>} lead="Cada parte da ficha responde uma pergunta de quem procura. A Seven preenche, confere e liga tudo ao seu site e ao WhatsApp." />
      <div ref={view} className="relative mt-14 grid items-center gap-8 [&>*]:min-w-0 lg:grid-cols-[1fr_minmax(0,380px)_1fr] lg:gap-14" onMouseLeave={() => setPin(false)}>
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 hidden size-full overflow-visible lg:block" viewBox={`0 0 ${box.w || 1} ${box.h || 1}`}>
          {linhas.map((d, j) => d && (
            <g key={j}>
              <path d={d} fill="none" stroke="var(--line2)" strokeWidth="1" strokeDasharray="3 5" />
              {i === j && inView && <motion.path key={`l${i}`} d={d} fill="none" stroke="var(--acc)" strokeWidth="1.6" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7, ease: EASE }} />}
            </g>
          ))}
        </svg>
        <div className="order-2 grid gap-2 lg:order-1 lg:justify-items-end">{[0, 1, 2].map(rotulo)}</div>
        {/* a ficha: as partes marcadas com data-on acendem quando o rótulo delas está ativo */}
        <motion.div {...reveal(0.05)} ref={card} className="ficha relative order-1 mx-auto w-full max-w-[380px] overflow-hidden rounded-[22px] bg-white text-[#202124] shadow-[0_30px_70px_-30px_rgba(21,18,43,.45),0_0_0_1px_rgba(21,18,43,.08)] lg:order-2">
          <div {...marca('fotos', 1)} className="parte grid h-[120px] grid-cols-[1.5fr_1fr] gap-[3px] !rounded-none">
            <div style={{ background: 'linear-gradient(160deg,#C9BEFF,#5B47D6)' }} /><div className="grid gap-[3px]"><div style={{ background: 'linear-gradient(160deg,#E7E1FF,#9C84FF)' }} /><div style={{ background: 'linear-gradient(160deg,#B8C4FF,#3D4FB8)' }} /></div>
          </div>
          <div className="px-5 pb-5 pt-4">
            <div {...marca('nome', 0)} className="parte -mx-2 px-2 py-1"><p className="text-[19px] leading-tight">Seu Escritório Advocacia</p><p className="mt-0.5 text-[12.5px] text-[#5F6368]">Advogada de família e inventário</p></div>
            <div {...marca('aval', 5)} className="parte -mx-2 mt-1.5 flex items-center gap-1.5 px-2 py-1 text-[12px] text-[#5F6368]"><Star className="size-3.5 text-[#B4A7FF]" fill="#B4A7FF" />Avaliações<span className="ml-auto rounded-full bg-[#F1EEFF] px-2 py-0.5 text-[10.5px] font-medium text-[#3A2BB0]">todas respondidas</span></div>
            <div {...marca('botoes', 3)} className="parte -mx-2 mt-3 grid grid-cols-4 gap-2 px-2 py-2">
              {[[Phone, 'Ligar'], [Navigation, 'Rotas'], [Globe, 'Site'], [MessageCircle, 'WhatsApp']].map(([I, t]) => { const Ic = I as typeof Phone; return <span key={String(t)} className="grid justify-items-center gap-1 text-[10.5px] text-[#3A2BB0]"><span className="grid size-9 place-items-center rounded-full bg-[#ECE8FF]"><Ic className="size-4" /></span>{String(t)}</span> })}
            </div>
            <div {...marca('hora', 2)} className="parte -mx-2 mt-2 grid gap-1.5 border-t border-[#ECECF2] px-2 pb-1 pt-3 text-[12px] text-[#3C4043]">
              <p className="flex items-center gap-2"><Clock className="size-3.5 text-[#188038]" /><span><span className="text-[#188038]">Aberto agora</span>, fecha às 18h</span></p>
              <p className="flex items-center gap-2"><MapPin className="size-3.5 text-[#5F6368]" />Rua do Escritório, 100, Centro</p>
            </div>
            <div {...marca('site', 4)} className="parte -mx-2 mt-1 flex items-center gap-2 px-2 py-1.5 text-[12px] text-[#3A2BB0]"><Globe className="size-3.5" />seuescritorio.com.br/familia</div>
          </div>
        </motion.div>
        <div className="order-3 grid gap-2 lg:justify-items-start">{[3, 4, 5].map(rotulo)}</div>
      </div>
      <p className="mt-6 text-[12.5px] text-mut">Ficha ilustrativa de um escritório fictício. A Seven não cria avaliação nem pede nota: responde as que chegam.</p>
    </Section>
  )
}

/* ───────── 3. Site por área: cada busca cai na página certa ───────── */
const AREAS = [
  { t: 'Família', q: 'como funciona a guarda compartilhada', url: 'familia', h: 'Separação, guarda e pensão, explicadas com calma.', p: 'O que muda para os filhos, como funciona cada etapa e o que separar antes da conversa.', faq: ['Como funciona a guarda compartilhada?', 'O que entra no cálculo da pensão?'], msg: 'Vi a página de Família e queria conversar sobre a guarda do meu filho.' },
  { t: 'Herança', q: 'inventário em cartório ou na justiça', url: 'inventario', h: 'Inventário e herança, passo a passo.', p: 'Quando dá para fazer em cartório, quanto tempo leva e quais documentos separar.', faq: ['Inventário em cartório ou na Justiça?', 'Quais documentos separar?'], msg: 'Vi a página de Herança e queria entender o inventário do meu pai.' },
  { t: 'Imóveis', q: 'o que conferir antes de comprar imóvel', url: 'imoveis', h: 'Compra, venda e regularização sem susto.', p: 'O que olhar na matrícula, antes do sinal e na hora de passar a escritura.', faq: ['O que conferir antes do sinal?', 'Como regularizar um imóvel?'], msg: 'Vi a página de Imóveis e queria ajuda com um contrato de compra.' },
  { t: 'Trabalhista', q: 'o que conferir na rescisão', url: 'trabalhista', h: 'Direitos de quem trabalha, com clareza.', p: 'O que entra na rescisão, os prazos para reclamar e como juntar as provas.', faq: ['O que conferir na rescisão?', 'Quanto tempo tenho para reclamar?'], msg: 'Vi a página Trabalhista e queria tirar uma dúvida sobre a rescisão.' },
]
function Digita({ txt, on, ms = 26 }: { txt: string; on: boolean; ms?: number }) {
  const [n, setN] = useState(on ? 0 : txt.length)
  useEffect(() => {
    if (!on || rm()) { setN(txt.length); return }
    setN(0); let k = 0
    const t = setInterval(() => { k += 1; setN(k); if (k >= txt.length) clearInterval(t) }, ms)
    return () => clearInterval(t)
  }, [on, txt, ms])
  return <>{txt.slice(0, n)}{on && n < txt.length && <span className="ml-px inline-block h-[1em] w-px translate-y-[2px] animate-pulse bg-current" />}</>
}
export function SitePorArea() {
  const view = useRef<HTMLDivElement>(null)
  const { i, setI, setPin } = useCiclo(AREAS.length, 4600, view)
  const x = AREAS[i]
  return (
    <Section id="paginas" label="Site por área de atuação">
      <SH k="Site por área de atuação" title={<>Cada busca <span className="serif text-acc">cai na página certa.</span></>} lead="Quem pesquisa inventário chega na página de inventário, não na página inicial. A pessoa entende o caso dela e chama você já sabendo do assunto." />
      <div ref={view} className="mt-14 grid items-center gap-8 [&>*]:min-w-0 lg:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] lg:gap-12" onMouseLeave={() => setPin(false)}>
        <div className="grid min-w-0 gap-2.5">
          {AREAS.map((a, j) => (
            <button key={a.t} type="button" aria-pressed={i === j} onMouseEnter={() => { setI(j); setPin(true) }} onClick={() => { setI(j); setPin(true) }}
              className={`relative flex w-full min-w-0 items-center gap-3 rounded-full py-3 pl-4 pr-5 text-left transition-[background-color,box-shadow] duration-300 ${i === j ? 'bg-card shadow-[0_0_0_1px_var(--line2),0_18px_40px_-24px_rgba(124,92,255,.6)]' : 'hover:bg-card/50'}`}>
              <Search className={`size-4 shrink-0 ${i === j ? 'text-acc' : 'text-mut'}`} />
              <span className="min-w-0 flex-1"><span className={`block truncate text-[15.5px] ${i === j ? 'text-ink' : 'text-ink2'}`}>{a.q}</span><span className="block truncate text-[12px] text-mut">abre seuescritorio.com.br/<span className={i === j ? 'text-acc' : ''}>{a.url}</span></span></span>
              <span className={`text-[12.5px] font-medium ${i === j ? 'text-acc' : 'text-mut'}`}>{a.t}</span>
            </button>
          ))}
        </div>
        {/* o navegador com a página da área */}
        <motion.div {...reveal(0.06)} className="overflow-hidden rounded-[20px] bg-[#F7F7FB] text-[#16142B] shadow-[0_40px_90px_-40px_rgba(0,0,0,.8),0_0_0_1px_rgba(255,255,255,.08)]">
          <div className="flex items-center gap-3 border-b border-[#E7E7EF] bg-white px-4 py-3">
            <span className="flex gap-1.5">{['#FF5F57', '#FEBC2E', '#28C840'].map(c => <span key={c} className="size-2.5 rounded-full" style={{ background: c }} />)}</span>
            <span className="flex h-7 min-w-0 flex-1 items-center gap-1.5 rounded-full bg-[#F1F1F6] px-3 text-[12px] text-[#5F6368]"><Globe className="size-3 shrink-0" /><span className="truncate">seuescritorio.com.br/<b className="font-medium text-[#16142B]"><Digita key={x.url} txt={x.url} on /></b></span></span>
          </div>
          <div className="flex items-center justify-between px-6 pt-4 text-[12px]">
            <span className="flex items-center gap-2 font-medium"><span className="grid size-6 place-items-center rounded-md bg-[#16142B] text-[10px] text-white">SE</span>Seu Escritório</span>
            <span className="hidden gap-4 text-[#5F6368] sm:flex">{AREAS.map((a, j) => <span key={a.t} className={`relative pb-1 ${i === j ? 'font-medium text-[#16142B]' : ''}`}>{a.t}{i === j && <motion.span layoutId="aba-area" className="absolute inset-x-0 -bottom-px h-[2px] rounded bg-[#4A32C8]" />}</span>)}</span>
          </div>
          <div className="relative min-h-[330px] px-6 pb-6 pt-6 md:min-h-[300px]">
            <AnimatePresence mode="wait">
              <motion.div key={x.url} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease: EASE }} className="grid gap-6 md:grid-cols-[1.25fr_1fr]">
                <div>
                  <p className="text-[11px] font-medium tracking-[.14em] text-[#4A32C8]">{x.t.toUpperCase()}</p>
                  <p className="mt-2 text-[clamp(22px,2.3vw,30px)] font-medium leading-[1.08] tracking-[-0.025em]">{x.h}</p>
                  <p className="mt-3 max-w-[40ch] text-[13.5px] leading-relaxed text-[#5F6368]">{x.p}</p>
                  <div className="mt-4 grid gap-2">{x.faq.map(q => <div key={q} className="flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5 text-[12.5px] shadow-[0_0_0_1px_#E6E6EE]">{q}<ChevronDown className="size-3.5 text-[#5F6368]" /></div>)}</div>
                </div>
                <div className="flex flex-col justify-end gap-3">
                  <div className="rounded-2xl rounded-br-[6px] bg-[#DCF8C6] px-3.5 py-2.5 text-[12.5px] leading-snug text-[#0B3D1E] shadow-[0_8px_20px_-12px_rgba(0,0,0,.35)]">Olá! {x.msg}<span className="mt-1 flex justify-end"><Check className="size-3.5 text-[#34B7F1]" /></span></div>
                  <span className="flex h-11 items-center justify-center gap-2 rounded-full bg-[#25D366] text-[13.5px] font-medium text-[#05210F]"><MessageCircle className="size-4" />Falar no WhatsApp</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
      <p className="mt-6 text-[12.5px] text-mut">Exemplo ilustrativo. As áreas e as perguntas de cada página saem das buscas reais da sua cidade.</p>
    </Section>
  )
}

/* ───────── a barra "nesta página": fica presa embaixo do cabeçalho depois da hero e marca onde a pessoa está ───────── */
export function NestaPagina({ base, itens }: { base: string; itens: [string, string][] }) {
  const [on, setOn] = useState(itens[0][0])
  const bar = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setOn(e.target.id) }), { rootMargin: '-40% 0px -55% 0px' })
    itens.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [itens])
  // a pílula ativa fica sempre à vista na barra (no celular a barra rola de lado)
  useEffect(() => { bar.current?.querySelector<HTMLElement>(`[data-id="${on}"]`)?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }) }, [on])
  return (
    <nav aria-label="Nesta página" className="sticky top-[72px] z-30 border-b border-line bg-bg/75 backdrop-blur-xl">
      <div ref={bar} className="frame flex items-center gap-1 overflow-x-auto py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <span className="mr-2 hidden shrink-0 text-[12.5px] text-mut md:inline">Nesta página</span>
        {itens.map(([id, t]) => (
          <a key={id} data-id={id} href={`#/${base}/${id}`} aria-current={on === id ? 'true' : undefined} className={`shrink-0 rounded-full px-3.5 py-1.5 text-[13.5px] transition-colors duration-300 ${on === id ? 'bg-card text-ink shadow-[0_0_0_1px_var(--line2)]' : 'text-ink2 hover:text-ink'}`}>{t}</a>
        ))}
      </div>
    </nav>
  )
}

/* ───────── V21: do pedido ao ar. Os passos reais da contratação e, por serviço, o que ter em mãos e o prazo médio
   (só onde ele existe na tabela de orçamento). Entrou no lugar do bloco de orçamento, que repetia os preços. ───────── */
const ETAPAS: [string, string][] = [
  ['Você escolhe e envia o pedido', 'Pela sacola, que manda o pedido já escrito para o WhatsApp da Seven.'],
  ['Paga pelo link', 'A equipe confere e responde com o link da InfinitePay: Pix ou cartão em até 12x.'],
  ['Manda o material', 'O que cada serviço pede está ao lado. Quanto antes chega, antes fica pronto.'],
  ['A Seven entrega e liga tudo', 'Ficha, página e WhatsApp conectados, cada um levando ao próximo.'],
]
const SERV: { k: string; t: string; need: string[]; prazo?: string; m?: string; orc?: string }[] = [
  { k: 'google', t: 'Perfil no Google', need: PK.google.need, m: `gestão mensal opcional, ${brl(PK.gmb.m || 0)}/mês` },
  { k: 'landing', t: 'Landing page', need: PK.landing.need, m: `mensalidade de ${brl(PK.landing.m || 0)}/mês` },
  { k: 'site', t: 'Site', need: PK.site2.need, prazo: 'Prazo médio: 2 a 3 semanas no Essencial, 3 a 5 no Profissional e 5 a 8 no Avançado.', m: `mensalidade a partir de ${brl(PK.site1.m || 0)}/mês`, orc: 'site' },
  { k: 'marca', t: 'Identidade visual', need: PK.marca1.need },
]
export function DoPedidoAoAr() {
  const [k, setK] = useState(0)
  const S = SERV[k]
  return (
    <Section id="entrega" label="Do pedido ao ar">
      <SH k="Do pedido ao ar" title={<>O que acontece <span className="serif text-acc">depois do pedido.</span></>} lead="Quatro passos, com o preço que você viu na tela, e o que cada serviço pede para começar." />
      <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <ol className="relative grid gap-7 border-l border-line pl-8">
          {ETAPAS.map(([t, d], j) => (
            <motion.li key={t} {...reveal(j * 0.06)} className="relative">
              <span className="absolute -left-[45px] top-0 grid size-[26px] place-items-center rounded-full border border-line2 bg-bg text-[12.5px] font-medium tabular-nums text-ink">{j + 1}</span>
              <p className="text-[18px] font-medium tracking-[-0.015em] text-ink">{t}</p>
              <p className="mt-1 max-w-[46ch] text-[15px] leading-relaxed text-ink2">{d}</p>
            </motion.li>
          ))}
        </ol>
        <div className="rounded-[26px] border border-line bg-card p-6 sm:p-7">
          <p className="text-[13.5px] text-mut">O que ter em mãos</p>
          <div role="tablist" aria-label="Serviço" className="mt-3 flex flex-wrap gap-1.5">
            {SERV.map((x, j) => <button key={x.k} type="button" role="tab" aria-selected={k === j} onClick={() => setK(j)} className={`h-9 rounded-full border px-3.5 text-[13.5px] transition-colors ${k === j ? 'border-ink bg-ink text-bg' : 'border-line2 text-ink2 hover:text-ink'}`}>{x.t}</button>)}
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={S.k} role="tabpanel" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.25, ease: EASE }} className="mt-6">
              <ul className="grid gap-3">{S.need.map(n => <li key={n} className="flex items-start gap-2.5 text-[15.5px] text-ink"><Check className="mt-1 size-4 shrink-0 text-acc" />{n}</li>)}</ul>
              <div className="mt-6 grid gap-1.5 border-t border-line pt-5 text-[14px] leading-snug text-ink2">
                {S.prazo && <p className="flex items-start gap-2"><Clock className="mt-0.5 size-4 shrink-0 text-mut" />{S.prazo}</p>}
                {S.m && <p className="pl-6">{S.m.replace(/^./, c => c.toUpperCase())}.</p>}
                {!S.prazo && <p className={S.m ? 'pl-6' : ''}>O prazo é combinado no pedido, conforme o material.</p>}
              </div>
              {S.orc && <button type="button" onClick={() => openOrc(S.orc)} className="mt-5 inline-flex items-center gap-1.5 text-[14.5px] font-medium text-ink underline decoration-line2 underline-offset-4 hover:decoration-ink">Não sabe qual site? Calcule o orçamento<ArrowRight className="size-4" /></button>}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  )
}
