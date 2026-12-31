import { useEffect, useRef, useState } from 'react'
import { useDark } from '@/lib/mode'
import { AnimatePresence, LayoutGroup, motion, useInView, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BarChart3, CalendarDays, Check, CheckCheck, FileSpreadsheet, FileText, Globe, Mail, MessageCircle, Plus, Smartphone, Stamp, UserRound, Wallet, Workflow } from 'lucide-react'
import { EASE, Section, SH, reveal } from '@/components/ui/kit'
import { Spot } from '@/components/ui/fx'
import { AnimatedBeam } from '@/components/ui/beams'
import { Chip, type Pin, type Side } from '@/components/ui/chip'
import { Iphone } from '@/components/ui/magic'
import { OrcChamada, openOrc } from '@/components/Orcamento'
import { Logo } from '@/components/Logo'
import { Faq } from '@/components/Faq'
import { OtherFronts } from '@/components/fronts'
import { AREAS, IA, PK, brl, iaFull, iaMo, lancOn, lp } from '@/data/catalog'
import { Briefcase, Building2, Gavel, Home, Landmark, Receipt, Scale, ShoppingBag, Umbrella, Users, type LucideIcon } from 'lucide-react'
const AREA_I: Record<string, LucideIcon> = { 'Família e Sucessões': Users, Cível: Scale, Trabalhista: Briefcase, Previdenciário: Umbrella, Imobiliário: Home, Empresarial: Building2, Tributário: Receipt, Consumidor: ShoppingBag, Criminal: Gavel, Bancário: Landmark }
import { cart, useCart } from '@/data/cart'
import { href } from '@/lib/router'
import { HeroEstagiario, Seta } from '@/heroes/Heroes'

/* ───────── Herói: o Seven escreve a peça e deixa a caneta na folha (a animação mora em src/heroes) ───────── */
function Hero() {
  return (
    <HeroEstagiario titulo="h-tc">
      <p className="olho">Tecnologia, Estagiário de IA</p>
      <h1 id="h-tc">O estagiário de IA que escreve <i>no seu padrão.</i></h1>
      <p className="t">Petições, contestações e contratos a partir das suas peças, no seu papel timbrado. Você revisa e assina.</p>
      <div className="acoes"><a className="btn" href="#/tecnologia/montar">Montar o meu estagiário<Seta /></a></div>
    </HeroEstagiario>
  )
}

/* ───────── A sua semana, sem e com o estagiário ───────── */
type Bloco = { k: string; t: string; w: number; c: string }
const DIAS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex']
const SEM: Bloco[][] = [
  [{ k: 'r1', t: 'Redigir peça', w: 46, c: 'r' }, { k: 'a1', t: 'Atender', w: 26, c: 'a' }, { k: 'e1', t: 'E-mails', w: 14, c: 'e' }],
  [{ k: 'r2', t: 'Redigir peça', w: 52, c: 'r' }, { k: 'h2', t: 'Audiência', w: 30, c: 'h' }],
  [{ k: 'r3', t: 'Redigir peça', w: 40, c: 'r' }, { k: 'a3', t: 'Atender', w: 22, c: 'a' }, { k: 'r3b', t: 'Redigir peça', w: 22, c: 'r' }],
  [{ k: 'h4', t: 'Audiência', w: 30, c: 'h' }, { k: 'r4', t: 'Redigir peça', w: 48, c: 'r' }],
  [{ k: 'r5', t: 'Redigir peça', w: 44, c: 'r' }, { k: 'a5', t: 'Atender', w: 30, c: 'a' }],
]
const COR: Record<string, string> = { r: 'bg-[#E4DFFF] text-[#3B2B92]', v: 'bg-[#7C5CFF] text-white', a: 'bg-card text-ink border border-line', h: 'bg-[#15122B] text-white', e: 'bg-bg2 text-ink2', l: 'bg-[#DDF5E7] text-[#11643B]' }
const STATUS = ['Lendo a semana', 'Rascunhando a peça de segunda', 'Rascunhando a peça de terça', 'Rascunhando as peças de quarta', 'Rascunhando a peça de quinta', 'Rascunhando a peça de sexta']
function Semana() {
  // o estagiário passa pela semana sozinho, dia por dia: "Redigir peça" vira "Revisar" e o resto vira tempo livre.
  // Clicar em "Hoje" ou "Com o estagiário" assume o controle e para a animação.
  const [conv, setConv] = useState(0), [auto, setAuto] = useState(true)
  const view = useRef<HTMLDivElement>(null)
  const inView = useInView(view, { margin: '-15%' })
  useEffect(() => {
    if (!auto || !inView) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setConv(5); return }
    const T: number[] = []
    const loop = () => {
      setConv(0)
      for (let d = 1; d <= 5; d++) T.push(window.setTimeout(() => setConv(d), 1700 + d * 620))
      T.push(window.setTimeout(loop, 1700 + 5 * 620 + 3400))
    }
    loop()
    return () => T.forEach(clearTimeout)
  }, [auto, inView])
  const com = conv > 0
  const rows = SEM.map((d, i) => {
    if (i >= conv) return d
    const out: Bloco[] = []
    d.forEach(b => { if (b.c === 'r') { out.push({ ...b, t: 'Revisar', w: Math.round(b.w * 0.28), c: 'v' }); out.push({ k: b.k + 'l', t: 'Tempo livre', w: Math.round(b.w * 0.72), c: 'l' }) } else out.push(b) })
    return out
  })
  const status = conv >= 5 ? 'Pronto: as peças da semana estão esperando a sua revisão' : STATUS[conv]
  return (
    <Section id="semana" label="A sua semana">
      <div ref={view} className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
        <div>
          <SH className="md:grid-cols-1" k="O que muda" title={<>A redação vira <span className="serif text-acc">revisão.</span></>} lead="O estagiário faz o primeiro rascunho. O tempo que ia para escrever volta para atender, captar e advogar." />
          <div role="tablist" aria-label="Comparar a semana" className="mt-8 inline-flex rounded-full border border-line bg-card p-1">
            {[[false, 'Hoje'], [true, 'Com o estagiário']].map(([v, t]) => (
              <button key={t as string} role="tab" aria-selected={com === v} type="button" onClick={() => { setAuto(false); setConv(v ? 5 : 0) }} className="relative h-10 rounded-full px-5 text-[14px] font-medium">
                {com === v && <motion.span layoutId="sem-pill" className="absolute inset-0 rounded-full bg-acc" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
                <span className={`relative ${com === v ? 'text-onacc' : 'text-ink2'}`}>{t as string}</span>
              </button>
            ))}
          </div>
          {!auto && <button type="button" onClick={() => setAuto(true)} className="ml-3 text-[13.5px] font-medium text-ink2 underline decoration-line2 underline-offset-4 hover:text-ink">Ver de novo</button>}
        </div>
        <motion.div {...reveal(0.08)} className="rounded-[28px] border border-line bg-card p-5 md:p-7" style={{ boxShadow: 'var(--shadow)' }}>
          <div className="mb-4 flex items-center gap-2.5 text-[13px] text-ink2" aria-live="polite">
            <span className={`grid size-7 shrink-0 place-items-center rounded-full bg-[#15122B] transition-shadow duration-500 ${com && conv < 5 ? 'shadow-[0_0_0_4px_color-mix(in_srgb,var(--acc)_22%,transparent)]' : ''}`}><img src="assets/seven-symbol.png" alt="" className="w-[52%]" /></span>
            <span className="font-medium text-ink">Estagiário de IA</span>
            <AnimatePresence mode="wait" initial={false}><motion.span key={status} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.25 }} className="truncate text-mut">{status}</motion.span></AnimatePresence>
          </div>
          <LayoutGroup>
            <div className="grid gap-2.5">
              {rows.map((d, i) => (
                <div key={DIAS[i]} className="grid grid-cols-[38px_1fr] items-center gap-3">
                  <span className={`tag transition-colors duration-300 ${conv === i + 1 && conv < 5 ? 'text-acc' : 'text-mut'}`}>{DIAS[i]}</span>
                  <div className="relative flex h-11 gap-1.5 overflow-hidden rounded-xl">
                    {d.map(b => (
                      <motion.span layout key={b.k} transition={{ type: 'spring', stiffness: 220, damping: 30 }} className={`flex min-w-0 items-center overflow-hidden whitespace-nowrap rounded-xl px-3 text-[12.5px] font-medium ${COR[b.c]}`} style={{ flexGrow: b.w, flexBasis: 0 }}>
                        <span className="truncate">{b.t}</span>
                      </motion.span>
                    ))}
                    {/* a passada do estagiário pela linha */}
                    {i < conv && auto && <motion.span key={'sw' + i + conv} aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-24" initial={{ left: '-25%', opacity: 0.9 }} animate={{ left: '110%', opacity: 0 }} transition={{ duration: 0.7, ease: 'easeOut' }} style={{ background: 'linear-gradient(90deg, transparent, color-mix(in srgb, var(--acc) 35%, transparent), transparent)' }} />}
                  </div>
                </div>
              ))}
            </div>
          </LayoutGroup>
          <p className="mt-4 text-[12.5px] text-mut">Ilustração de uma semana típica. O tempo que sobra depende de quantas peças parecidas o escritório faz.</p>
        </motion.div>
      </div>
    </Section>
  )
}

/* ───────── Do modelo à minuta: as fontes entram, a peça sai ───────── */
/* V21: a redação deixou de ser um vídeo preso à rolagem. A pessoa liga e desliga o que o estagiário recebe
   (modelo, timbrado, dados do caso), troca o tipo de peça e vê a folha se reescrever na hora. */
type Seg = [k: '' | 'b' | 'n' | 'd' | 'h', t: string, ph?: string]
type Peca = { id: string; n: string; c: string; vara: string; corpo: Seg[]; generico: string }
const PECAS: Peca[] = [
  { id: 'alimentos', n: 'Ação de alimentos', c: 'Alimentos', vara: 'Vara de Família', generico: 'A parte autora requer a fixação de alimentos em favor da criança, considerando as necessidades dela e as possibilidades do requerido, conforme a legislação aplicável. Pede-se a procedência do pedido.', corpo: [
    ['n', 'MARIANA ALVES', 'nome da cliente'], ['', ', '], ['d', 'brasileira, solteira, professora', 'qualificação'], ['', ', residente nesta comarca, vem, respeitosamente, por sua advogada que esta subscreve, propor a presente '], ['b', 'AÇÃO DE ALIMENTOS'],
    ['', ' em favor de sua filha '], ['d', 'Laura, de 6 anos', 'nome e idade'], ['', ', em face de '], ['n', 'RICARDO ALVES', 'nome do requerido'], ['', ', pelos fatos e fundamentos a seguir expostos.'], ['h', 'I — DOS FATOS'],
    ['', 'A autora é genitora da menor, que reside com ela desde o nascimento. O requerido contribui de forma irregular para as despesas da criança, que incluem '], ['d', 'escola, alimentação e plano de saúde', 'despesas'], ['', '.'], ['h', 'II — DO DIREITO'],
    ['', 'O dever de sustento decorre do poder familiar e deve observar o binômio necessidade e possibilidade, nos termos do art. 1.694 do Código Civil.'],
  ] },
  { id: 'divorcio', n: 'Divórcio consensual', c: 'Divórcio', vara: 'Vara de Família', generico: 'As partes desejam se divorciar de forma consensual. Requerem a decretação do divórcio e a homologação do acordo sobre filhos e bens, nos termos da lei.', corpo: [
    ['n', 'JOÃO PEREIRA', 'nome do cônjuge'], ['', ' e '], ['n', 'ANA PEREIRA', 'nome da cônjuge'], ['', ', '], ['d', 'brasileiros, casados desde 2015', 'qualificação'], ['', ', vêm, respeitosamente, por sua advogada, propor a presente '], ['b', 'AÇÃO DE DIVÓRCIO CONSENSUAL'], ['', ', nos termos a seguir.'],
    ['h', 'I — DO CASAMENTO'], ['', 'As partes se casaram sob o regime da comunhão parcial de bens e decidiram, de comum acordo, pôr fim à sociedade conjugal.'], ['h', 'II — DA GUARDA E DOS BENS'],
    ['', 'A guarda do filho '], ['d', 'Pedro, de 8 anos', 'nome e idade'], ['', ' será compartilhada, com residência na casa da mãe. O imóvel '], ['d', 'da Rua das Flores, 20', 'bem'], ['', ' será partilhado em partes iguais.'],
  ] },
  { id: 'contestacao', n: 'Contestação', c: 'Contestação', vara: 'Vara Cível', generico: 'O réu discorda dos pedidos da autora e requer a improcedência da ação, pelos motivos de fato e de direito que serão demonstrados no processo.', corpo: [
    ['n', 'PAULO SOUZA', 'nome do cliente'], ['', ', já qualificado nos autos da ação de cobrança movida por '], ['n', 'LOJA CENTRO LTDA.', 'parte contrária'], ['', ', vem, respeitosamente, por seu advogado, apresentar '], ['b', 'CONTESTAÇÃO'], ['', ', pelas razões a seguir.'],
    ['h', 'I — SÍNTESE DA INICIAL'], ['', 'A autora cobra '], ['d', 'R$ 4.800,00', 'valor'], ['', ' de parcelas que alega estarem em aberto desde '], ['d', 'março de 2026', 'data'], ['', '.'], ['h', 'II — DO MÉRITO'],
    ['', 'As parcelas foram pagas, conforme os comprovantes anexos. Não há débito a cobrar, o que impõe a improcedência do pedido.'],
  ] },
]
const FONTES: { I: typeof FileText; t: string; d: string; sem: string }[] = [
  { I: FileText, t: 'Sua peça-modelo', d: 'A estrutura e o jeito de escrever do escritório', sem: 'sem o modelo, a estrutura sai genérica' },
  { I: Stamp, t: 'Seu papel timbrado', d: 'Logo, endereço e OAB em todas as páginas', sem: 'sem o timbrado, a peça sai sem a cara do escritório' },
  { I: UserRound, t: 'Dados do caso', d: 'Nomes, qualificação e fatos, só o necessário', sem: 'sem os dados do caso, ficam lacunas para preencher' },
]
const Lacuna = ({ v }: { v: string }) => <mark className="rounded-[2px] bg-[#F9DB5B]/55 px-0.5 font-sans text-[0.86em] font-medium not-italic text-[#4A3B00]">[{v}]</mark>
function Papel({ peca, src, t }: { peca: Peca; src: boolean[]; t: number }) {
  const [modelo, timbre, dados] = src
  const segs: Seg[] = modelo ? peca.corpo : [['', peca.generico]]
  const txt = (g: Seg) => (g[0] === 'n' || g[0] === 'd') && !dados ? `[${g[2]}]` : g[1]
  const total = segs.reduce((a, g) => a + txt(g).length, 0)
  let left = Math.floor(t * total)
  const done = t >= 1, pronta = done && modelo && timbre && dados
  return (
    <div className="relative mx-auto aspect-[1/1.414] w-full max-w-[400px] rounded-[4px] bg-[#FDFCF9] text-[#1B1A24] shadow-[0_2px_0_#e9e6dd,0_4px_0_#f4f2ec,0_40px_80px_-30px_rgba(10,6,30,.6)]" style={{ fontFamily: '"Times New Roman", Georgia, serif' }}>
      <div className={`relative flex h-[13%] items-end justify-between px-[8%] pb-3 text-[#15122B] transition-[border-color] duration-500 ${timbre ? 'border-b border-[#1B1A24]/15' : 'border-b border-transparent'}`}>
        <motion.span className="relative inline-block origin-left" initial={false} animate={timbre ? { scale: 1, opacity: 1, rotate: 0, filter: 'blur(0px)' } : { scale: 1.6, opacity: 0, rotate: -5, filter: 'blur(3px)' }} transition={{ type: 'spring', stiffness: 520, damping: 24, mass: 0.8 }}><Logo h={18} /></motion.span>
        <motion.span initial={false} animate={{ opacity: timbre ? 1 : 0 }} transition={{ duration: 0.4 }} className="text-right font-sans text-[8px] uppercase leading-tight tracking-[0.14em] text-[#15122B]/55">Seu escritório<br />Advocacia</motion.span>
      </div>
      <div className="px-[9%] pt-[6%] text-[10.5px] leading-[1.65] md:text-[11.5px]">
        {modelo && <p className="text-center text-[10px] font-bold uppercase leading-snug tracking-wide md:text-[10.5px]">Excelentíssimo(a) Senhor(a) Juiz(a) de Direito da {peca.vara} da Comarca de ___</p>}
        <div className={modelo ? 'mt-[7%] text-justify indent-8' : 'text-left'}>
          {segs.map((g, i) => {
            if (left <= 0) return null
            const full = txt(g), show = full.slice(0, left); left -= full.length
            if (g[0] === 'h') return <span key={i} className="mt-3 block indent-0 font-bold">{show}</span>
            if ((g[0] === 'n' || g[0] === 'd') && !dados) return show.length === full.length ? <Lacuna key={i} v={g[2] || ''} /> : <span key={i} className="text-[#7A6A1A]">{show}</span>
            return g[0] === 'b' || g[0] === 'n' ? <b key={i}>{show}</b> : <span key={i}>{show}</span>
          })}
          {!done && <span className="ml-0.5 inline-block h-3 w-px translate-y-0.5 animate-pulse bg-[#5B3FE0]" />}
        </div>
      </div>
      <div className="absolute inset-x-[9%] bottom-[11%] text-center text-[10px]">
        <svg viewBox="0 0 160 40" className="mx-auto h-8 w-32" aria-hidden="true"><motion.path d="M6 28c14-18 22-20 24-8 1 7 6 9 12-2 5-9 8-8 9 1 1 7 5 8 10 0 6-10 10-8 12 2 2 8 8 6 14-4 4-6 8-6 10 2 2 6 6 6 12-2 5-6 10-4 13 3" fill="none" stroke="#15122B" strokeWidth="1.6" strokeLinecap="round" initial={false} animate={{ pathLength: pronta ? 1 : 0, opacity: pronta ? 1 : 0 }} transition={{ duration: pronta ? 1.1 : 0.25, ease: 'easeInOut' }} /></svg>
        <div className="mx-auto mt-0.5 w-40 border-t border-[#1B1A24]/40 pt-1">{dados ? 'Advogada, OAB/UF 00.000' : <Lacuna v="advogada e OAB" />}</div>
      </div>
      <motion.div initial={false} animate={{ opacity: timbre ? 1 : 0 }} className="absolute inset-x-[9%] bottom-[4%] flex justify-between border-t border-[#1B1A24]/10 pt-1.5 font-sans text-[7.5px] text-[#1B1A24]/45"><span>Rua do Escritório, 100, Centro</span><span>1/3</span></motion.div>
    </div>
  )
}
function Node({ I, on, r, size = 'md' }: { I: typeof FileText; on: boolean; r?: React.Ref<HTMLSpanElement>; size?: 'md' | 'lg' }) {
  return (
    <span ref={r} className={`relative z-10 grid shrink-0 place-items-center rounded-full border transition-all duration-500 ${size === 'lg' ? 'size-14' : 'size-11'} ${on ? 'border-acc/60 bg-card text-acc shadow-[0_0_0_6px_color-mix(in_srgb,var(--acc)_12%,transparent)]' : 'border-line bg-card text-mut shadow-[0_0_0_6px_color-mix(in_srgb,var(--ink)_4%,transparent)]'}`}>
      <I className="size-[18px]" />
    </span>
  )
}
function Fonte({ f, on, onToggle, r }: { f: typeof FONTES[number]; on: boolean; onToggle: () => void; r: React.Ref<HTMLSpanElement> }) {
  return (
    <button type="button" role="switch" aria-checked={on} onClick={onToggle}
      className={`group flex w-full items-center gap-3.5 rounded-[18px] border p-2.5 pr-3.5 text-left sm:gap-4 sm:p-3.5 sm:pr-4 transition-[border-color,background-color] duration-300 ${on ? 'border-acc/45 bg-acc/[.07]' : 'border-line bg-card/40 hover:border-line2'}`}>
      <Node I={f.I} on={on} />
      <span className="min-w-0 flex-1">
        <span className={`block text-[15px] font-medium leading-tight transition-colors ${on ? 'text-ink' : 'text-ink2'}`}>{f.t}</span>
        <span className="mt-0.5 hidden text-[13px] leading-snug text-mut sm:block">{f.d}</span>
      </span>
      <span ref={r} aria-hidden="true" className={`relative h-6 w-10 shrink-0 rounded-full border transition-colors duration-300 ${on ? 'border-acc bg-acc' : 'border-line2 bg-bg'}`}>
        <span className={`absolute top-1/2 size-[18px] -translate-y-1/2 rounded-full bg-white shadow transition-[left] duration-300 ${on ? 'left-[19px]' : 'left-[2px]'}`} />
      </span>
    </button>
  )
}
const CYC = 3.4
function ModeloMinuta() {
  const ref = useRef<HTMLElement>(null), box = useRef<HTMLDivElement>(null), hub = useRef<HTMLDivElement>(null), paper = useRef<HTMLDivElement>(null)
  const srcR = [useRef<HTMLSpanElement>(null), useRef<HTMLSpanElement>(null), useRef<HTMLSpanElement>(null)]
  const pinIn = [useRef<HTMLSpanElement | null>(null), useRef<HTMLSpanElement | null>(null), useRef<HTMLSpanElement | null>(null)], pinOut = useRef<HTMLSpanElement | null>(null)
  const visto = useInView(ref, { amount: 0.3 }), viu = useInView(ref, { amount: 0.3, once: true })
  const calmo = useReducedMotion()
  const [src, setSrc] = useState([true, true, true])
  const [qual, setQual] = useState(0)
  const [t, setT] = useState(0)
  const peca = PECAS[qual]
  // a folha se reescreve a cada mudança: digita do zero em cerca de 2 segundos
  useEffect(() => {
    if (!viu) return
    if (calmo) { setT(1); return }
    let raf = 0, t0 = 0
    const dur = src[0] ? 2100 : 1100
    const tick = (ms: number) => { if (!t0) t0 = ms; const v = Math.min(1, (ms - t0) / dur); setT(v); if (v < 1) raf = requestAnimationFrame(tick) }
    setT(0); raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [viu, calmo, qual, src])
  const live = visto && !calmo
  useEffect(() => { if (!live) return; const k = requestAnimationFrame(() => hub.current?.querySelectorAll('.mm-sync, .mm-sync *').forEach(el => el.getAnimations().forEach(a => { if (a instanceof CSSAnimation) a.startTime = 0 }))); return () => cancelAnimationFrame(k) }, [live])
  const algum = src.some(Boolean)
  const pins: Pin[] = [
    ...[-0.5, 0, 0.5].map((tt, j) => ({ side: 'l' as const, t: tt, on: live && src[j], sync: { at: j * 0.12 + 1.05, cycle: CYC } })),
    { side: 'r', t: -0.5 }, { side: 'r', t: 0, on: live && algum, sync: { at: 1.8, cycle: CYC } }, { side: 'r', t: 0.5 },
    { side: 't', t: -0.4 }, { side: 't', t: 0.4 }, { side: 'b', t: -0.4 }, { side: 'b', t: 0.4 },
  ]
  const anchors = [...pinIn.map(r => (el: HTMLSpanElement | null) => { r.current = el }), () => {}, (el: HTMLSpanElement | null) => { pinOut.current = el }]
  const faltam = FONTES.filter((_, j) => !src[j]).map(f => f.sem)
  const tudo = faltam.length === 0
  return (
    <section id="como" aria-labelledby="h-como" ref={ref} className="relative overflow-x-clip">
      <div className="mx-auto max-w-[1240px] px-5 py-24 md:px-10 md:py-32">
        <div ref={box} className="relative grid items-center gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,320px)] md:gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,390px)] lg:gap-16">
          <div className="min-w-0">
            <SH className="md:grid-cols-1" k="Como funciona" title={<>As suas fontes entram. <span className="serif text-acc">A sua peça sai.</span></>} lead="Ligue e desligue o que o estagiário recebe e veja a peça mudar na hora. Com as três fontes, sai uma minuta pronta para você revisar e assinar." />
            <div className="mt-10 grid items-center gap-8 xl:grid-cols-[minmax(0,1fr)_156px] xl:gap-10">
              <div className="grid gap-3">
                {FONTES.map((f, j) => <Fonte key={f.t} f={f} on={src[j]} r={srcR[j]} onToggle={() => setSrc(v => v.map((x, k) => k === j ? !x : x))} />)}
                <div role="group" aria-label="Tipo de peça" className="mt-2 flex flex-wrap gap-2 sm:mt-3">
                  {PECAS.map((pc, j) => <button key={pc.id} type="button" aria-pressed={qual === j} onClick={() => setQual(j)} className={`h-9 rounded-full border px-4 text-[13.5px] transition-colors ${qual === j ? 'border-ink bg-ink text-bg' : 'border-line2 text-ink2 hover:border-ink2 hover:text-ink'}`}><span className="sm:hidden">{pc.c}</span><span className="hidden sm:inline">{pc.n}</span></button>)}
                </div>
              </div>
              <div className="hidden justify-center xl:flex">
                <div ref={hub} className="relative z-10 size-[156px] shrink-0">
                  <Chip pins={pins} anchors={anchors} live={live && algum} className="mm-sync size-full" />
                  <span className="tag absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-mut">Estagiário de IA</span>
                </div>
              </div>
            </div>
          </div>
          <div className="relative z-10 min-w-0">
            <div ref={paper}><Papel peca={peca} src={src} t={t} /></div>
            <p aria-live="polite" className={`mx-auto mt-5 flex max-w-[400px] items-start gap-2 text-[14px] leading-snug transition-colors ${tudo ? 'text-ink' : 'text-ink2'}`}>
              {tudo ? <><Check className="mt-0.5 size-4 shrink-0 text-acc" />Minuta pronta para você revisar e assinar.</> : <><span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-[#F9DB5B]" /><span>{faltam.join('; ').replace(/^./, c => c.toUpperCase())}.</span></>}
            </p>
          </div>
          <div className="hidden xl:block">
            {srcR.map((r, j) => <AnimatedBeam key={j} container={box} from={r} to={pinIn[j]} fromSide="right" toSide="center" duration={1.05} delay={j * 0.12} repeatDelay={CYC - 1.05} active={live && src[j]} hot={src[j]} dim={!src[j]} dots={false} />)}
            <AnimatedBeam container={box} from={pinOut} to={paper} fromSide="center" toSide="left" duration={1.15} delay={1.8} repeatDelay={CYC - 1.15} c1="#B9A3FF" c2="#F1ECFF" width={2} active={live && algum} hot={algum} dots={false} tail={44} />
          </div>
        </div>
        <p className="mt-8 text-center text-[12.5px] text-mut lg:text-left">Exemplo com nomes fictícios. O papel timbrado da imagem é o da Seven, só para ilustrar: o seu leva o logo do seu escritório.</p>
      </div>
    </section>
  )
}

/* ───────── Monte o seu: as áreas ligam no núcleo da Seven ───────── */
function Rolling({ v }: { v: string }) {
  return (
    <span className="relative inline-flex overflow-hidden" aria-live="polite">
      <AnimatePresence mode="popLayout" initial={false}><motion.span key={v} initial={{ y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-100%', opacity: 0 }} transition={{ duration: 0.4, ease: EASE }}>{v}</motion.span></AnimatePresence>
    </span>
  )
}
function Montar() {
  const [areas, setAreas] = useState<string[]>(['Família e Sucessões'])
  const n = Math.max(1, areas.length), full = iaFull(n), now = lp(full), mo = iaMo(n)
  const { items } = useCart()
  const inCart = items.some(x => x.id === 'ia')
  const [auto, setAuto] = useState(true)
  const tog = (a: string) => { setAuto(false); setAreas(s => (s.includes(a) ? s.filter(x => x !== a) : [...s, a])) }
  const box = useRef<HTMLDivElement>(null), hub = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const vivo = useInView(stage, { margin: '-20%' })
  // sozinho, o estagiário vai ligando uma área por vez (e o preço sobe junto); com tudo ligado, espera e recomeça.
  // O primeiro clique numa área para a demonstração e deixa a pessoa montar o dela.
  useEffect(() => {
    if (!auto || !vivo || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const cheio = areas.length >= AREAS.length
    const t = setTimeout(() => setAreas(s => (s.length >= AREAS.length ? [AREAS[0]] : [...s, AREAS.find(x => !s.includes(x)) as string])), cheio ? 2800 : 1500)
    return () => clearTimeout(t)
  }, [areas, auto, vivo])
  const dark = useDark()
  const refs = useRef(AREAS.map(() => ({ current: null as HTMLButtonElement | null })))
  // cada área liga num pino do chip, no lado que fica de frente para ela
  const pinRefs = useRef(AREAS.map(() => ({ current: null as HTMLSpanElement | null })))
  const RX = 41, RY = 39, ASP = 16 / 11
  const ang = (i: number) => (-90 + i * (360 / AREAS.length)) * (Math.PI / 180)
  const CYCM = 2.6
  const pins: Pin[] = [
    ...AREAS.map((a, i) => {
      const dx = Math.cos(ang(i)) * ASP, dy = Math.sin(ang(i)), cl = (v: number) => Math.max(-0.7, Math.min(0.7, v))
      const on = areas.includes(a), sync = { at: i * 0.26 + 1.5, cycle: CYCM }
      return Math.abs(dx) >= Math.abs(dy) ? { side: (dx > 0 ? 'r' : 'l') as Side, t: cl(dy / Math.abs(dx)), on, sync } : { side: (dy > 0 ? 'b' : 't') as Side, t: cl(dx / Math.abs(dy)), on, sync }
    }),
    { side: 't', t: -0.5 }, { side: 't', t: 0.5 }, { side: 'b', t: -0.5 }, { side: 'b', t: 0.5 },
  ]
  const anchors = pinRefs.current.map(r => (el: HTMLSpanElement | null) => { r.current = el })
  return (
    <Section id="montar" label="Monte o seu Estagiário de IA">
      <SH k="Monte o seu" title={<>Escolha as áreas. <span className="serif text-acc">Ele liga na hora.</span></>} lead={`Cada área a mais soma ${brl(IA.extra)} na implantação e ${brl(IA.mExtra)} na manutenção.`} />
      <div className="mt-14 grid gap-3 lg:grid-cols-[1.45fr_.55fr]">
        <motion.div ref={stage} {...reveal()} className="stage stage-c relative overflow-hidden rounded-[30px] border border-line">
          {/* fundo vivo: um sol de feixes atrás do núcleo, girando devagar, e estrelas */}
          <span aria-hidden="true" className="eco-stars eco-stars-c absolute inset-0 opacity-70" />
          <svg aria-hidden="true" viewBox="-500 -500 1000 1000" className="mt-sun pointer-events-none absolute left-1/2 top-1/2 h-[160%] w-[160%] -translate-x-1/2 -translate-y-1/2">
            <defs>
              <radialGradient id="mt-ray" cx="0" cy="0" r="500" gradientUnits="userSpaceOnUse"><stop offset=".08" stopColor="#8B6CFF" stopOpacity=".55" /><stop offset=".6" stopColor="#8B6CFF" stopOpacity=".08" /><stop offset="1" stopColor="#8B6CFF" stopOpacity="0" /></radialGradient>
              <radialGradient id="mt-core" cx="0" cy="0" r="230" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#8B6CFF" stopOpacity=".5" /><stop offset="1" stopColor="#8B6CFF" stopOpacity="0" /></radialGradient>
            </defs>
            <g className="mt-sun-rot">
              {Array.from({ length: 14 }, (_, k) => { const a = (k / 14) * Math.PI * 2, w = [0.06, 0.035, 0.05, 0.03][k % 4]; return <path key={k} className="eco-ray" style={{ animationDelay: `${-k * 0.9}s` }} d={`M0,0 L${Math.cos(a - w) * 520},${Math.sin(a - w) * 520} L${Math.cos(a + w) * 520},${Math.sin(a + w) * 520} Z`} fill="url(#mt-ray)" /> })}
            </g>
            <circle r="230" fill="url(#mt-core)" />
          </svg>
          <div ref={box} className="relative hidden aspect-[16/11] md:block">
            {AREAS.map((a, i) => {
              const on = areas.includes(a)
              return (
                <motion.button key={a} ref={el => { refs.current[i].current = el }} type="button" onClick={() => tog(a)} aria-pressed={on} whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }}
                  className={`absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-2.5 text-[13px] font-medium backdrop-blur transition-colors duration-300 ${on ? 'border-acc/60 bg-card text-ink shadow-[0_0_0_4px_rgba(124,92,255,.12),0_10px_34px_-8px_rgba(124,92,255,.55)] dark:bg-[#1A1440]' : 'border-line bg-card/80 text-ink2 hover:border-line2 hover:text-ink dark:bg-[#0E0C1C]/80'}`}
                  style={{ left: `${50 + RX * Math.cos(ang(i))}%`, top: `${50 + RY * Math.sin(ang(i))}%` }}>
                  <span className={`grid size-7 place-items-center rounded-full transition-colors duration-300 ${on ? 'bg-[#7C5CFF] text-white' : 'bg-ink/[.06] text-mut'}`}>{(() => { const Ic = AREA_I[a] || Scale; return <Ic className="size-3.5" /> })()}</span>{a}
                  <span className={`ml-0.5 grid size-4 place-items-center rounded-full transition-all duration-300 ${on ? 'bg-acc/20 text-acc' : 'text-mut/70'}`}>{on ? <Check className="size-3" strokeWidth={3} /> : <Plus className="size-3" />}</span>
                </motion.button>
              )
            })}
            <div ref={hub} className="absolute left-1/2 top-1/2 z-10 w-[25%] -translate-x-1/2 -translate-y-1/2">
              <Chip pins={pins} anchors={anchors} live={areas.length > 0} pulseKey={areas.join('|')} label={<Rolling v={`${areas.length} ${areas.length === 1 ? 'área' : 'áreas'}`} />} />
            </div>
            {AREAS.map((a, i) => <AnimatedBeam key={a} container={box} from={refs.current[i]} to={pinRefs.current[i]} toSide="center" duration={1.5} delay={i * 0.26} repeatDelay={CYCM - 1.5} active={vivo} hot={areas.includes(a)} dots={false} rail={dark ? 0.1 : 0.16} c1="#7C5CFF" c2={dark ? '#F1ECFF' : '#8B6CFF'} width={1.5} />)}
          </div>
          <div className="relative grid grid-cols-2 gap-2 p-5 md:hidden">
            {AREAS.map(a => { const on = areas.includes(a); return <button key={a} type="button" onClick={() => tog(a)} aria-pressed={on} className={`flex h-11 items-center gap-2 rounded-full border px-3 text-left text-[13px] font-medium ${on ? 'border-acc bg-acc/15 text-ink' : 'border-line text-ink2'}`}>{on ? <Check className="size-3.5 shrink-0 text-acc" /> : <Plus className="size-3.5 shrink-0 text-mut" />}<span className="truncate">{a}</span></button> })}
          </div>
          <p className="relative pb-5 text-center text-[12.5px] text-mut md:absolute md:inset-x-0 md:bottom-4 md:pb-0">{auto ? 'Cada área que liga soma no preço ao lado. Clique numa área para montar o seu.' : 'Clique numa área para ligar ou desligar.'}</p>
        </motion.div>
        <motion.aside {...reveal(0.06)} className="flex flex-col rounded-[30px] border border-line bg-card p-7" style={{ boxShadow: 'var(--shadow)' }}>
          <p className="text-[13.5px] text-mut">Implantação, pagamento único</p>
          <p className="mt-3 flex flex-wrap items-baseline gap-x-2 text-[44px] font-medium leading-none tracking-[-0.05em] text-ink"><Rolling v={brl(now)} />{lancOn() && <s className="text-[15px] font-normal tracking-normal text-mut">{brl(full)}</s>}</p>
          <p className="mt-3 text-[14px] text-ink2">+ <Rolling v={brl(mo)} />/mês de manutenção: ajustes, modelos novos e atualizações</p>
          <ul className="mt-6 grid gap-2.5 border-t border-line pt-5">{PK.ia.inc.map(t => <li key={t} className="flex items-start gap-2.5 text-[14px] text-ink"><Check className="mt-0.5 size-4 shrink-0 text-acc" />{t}</li>)}</ul>
          <button type="button" disabled={!areas.length} onClick={() => cart.add('ia', areas)} className="btn-ink mt-auto inline-flex h-12 items-center justify-center gap-2 rounded-full text-[15px] font-medium transition active:scale-[.97] disabled:opacity-40" style={{ marginTop: 28 }}>{inCart ? 'Atualizar na sacola' : 'Adicionar à sacola'}<Plus className="size-4" /></button>
          <button type="button" onClick={() => openOrc('ia')} className="mt-3 text-center text-[13.5px] font-medium text-ink2 underline decoration-line2 underline-offset-4 transition hover:text-ink">Prefere responder umas perguntas? Faça o Raio-X do estagiário</button>
          <p className="mt-3 text-center text-[12.5px] text-mut">Pix ou cartão em até 12x, pelo link da InfinitePay. A gente combina o envio dos modelos pelo WhatsApp.</p>
        </motion.aside>
      </div>
    </Section>
  )
}

/* ───────── Sob medida: a automação acontecendo e um aplicativo de verdade na tela ───────── */
/* automações: as quatro telas da tarefa, na ordem em que ela acontece (chegou, salvou, marcou, respondeu).
   Escolha por onde o contato chega e veja o resto acontecer sozinho. Nomes fictícios. */
type Rota = { k: string; I: typeof Mail; c: string; inApp: string; who: string; txt: string; row: [string, string, string]; dia: number; hora: number; outApp: string; outI: typeof Mail; outC: string; out: string }
const ROTAS: Rota[] = [
  { k: 'WhatsApp', I: MessageCircle, c: '#34C77B', inApp: 'WhatsApp', who: 'Maria Souza', txt: 'Oi! Queria saber sobre a pensão do meu filho.', row: ['Maria Souza', 'Família', 'WhatsApp'], dia: 3, hora: 1, outApp: 'WhatsApp', outI: MessageCircle, outC: '#34C77B', out: 'Maria, sua consulta ficou para quinta, 14h. Traga o RG e a certidão do seu filho.' },
  { k: 'Site', I: Globe, c: '#9C8CFF', inApp: 'Formulário do site', who: 'João Lima', txt: 'Inventário do meu pai. Por onde eu começo?', row: ['João Lima', 'Sucessões', 'Site'], dia: 1, hora: 0, outApp: 'E-mail', outI: Mail, outC: '#4C9BFF', out: 'João, separei terça às 10h. Traga a certidão de óbito, o RG e a matrícula do imóvel.' },
  { k: 'E-mail', I: Mail, c: '#4C9BFF', inApp: 'E-mail', who: 'Ana Reis', txt: 'Divórcio consensual. Gostaria de agendar uma conversa.', row: ['Ana Reis', 'Família', 'E-mail'], dia: 2, hora: 2, outApp: 'WhatsApp', outI: MessageCircle, outC: '#34C77B', out: 'Ana, sua consulta ficou para quarta, 16h. O link da chamada chega 1 hora antes.' },
]
const SEMANA = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex'], HORAS = ['10h', '14h', '16h']
const OCUP: [number, number][] = [[0, 1], [2, 0], [4, 2], [1, 2]]
function Passo({ n, on, I, c, app, verbo, children }: { n: number; on: boolean; I: typeof Mail; c: string; app: string; verbo: string; children: React.ReactNode }) {
  return (
    <div className={`relative flex min-h-0 flex-col overflow-hidden rounded-2xl border bg-card p-3 transition-[border-color,box-shadow,opacity] duration-500 ${on ? 'border-[color-mix(in_srgb,var(--acc)_60%,transparent)] shadow-[0_0_0_4px_color-mix(in_srgb,var(--acc)_13%,transparent)]' : 'border-line opacity-80'}`}>
      <div className="flex items-center gap-2">
        <span className="grid size-6 shrink-0 place-items-center rounded-lg" style={{ background: `${c}24`, color: c }}><I className="size-3.5" /></span>
        <span className="hidden min-w-0 flex-1 truncate text-[11.5px] font-medium text-ink sm:block">{app}</span><span className="flex-1 sm:hidden" />
        <span className={`shrink-0 text-[10.5px] transition-colors ${on ? 'text-acc' : 'text-mut'}`}>{n}. {verbo}</span>
      </div>
      <div className="mt-2.5 min-h-0 flex-1">{children}</div>
    </div>
  )
}
function Fluxo() {
  const [k, setK] = useState(0), [n, setN] = useState(0), [step, setStep] = useState(0), [touched, setTouched] = useState(false)
  const view = useRef<HTMLDivElement>(null)
  const inView = useInView(view, { margin: '-10%' })
  useEffect(() => {
    if (!inView) return
    setStep(0)
    const T = [200, 1100, 2000, 2900].map((ms, j) => setTimeout(() => setStep(j + 1), ms))
    const next = touched ? 0 : setTimeout(() => { setK(x => (x + 1) % ROTAS.length); setN(x => x + 1) }, 7200)
    return () => { T.forEach(clearTimeout); if (next) clearTimeout(next) }
  }, [k, n, inView, touched])
  const r = ROTAS[k]
  const pop = { initial: { opacity: 0, y: 8, scale: 0.97 }, animate: { opacity: 1, y: 0, scale: 1 }, transition: { type: 'spring' as const, stiffness: 380, damping: 30 } }
  const seta = (on: boolean, I: typeof Mail, pos: string) => (
    <span aria-hidden="true" className={`absolute z-10 grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border transition-all duration-500 ${on ? 'scale-100 border-transparent bg-acc text-white' : 'scale-90 border-line bg-bg text-mut'}`} style={{ left: pos.split(' ')[0], top: pos.split(' ')[1] }}><I className="size-3" /></span>
  )
  return (
    <div ref={view} className="flex h-full flex-col">
      <div className="flex items-center gap-2">
        <span className="hidden text-[11.5px] text-mut sm:inline">Chega por</span>
        <div role="group" aria-label="Por onde o contato chega" className="inline-flex gap-1 rounded-full border border-line bg-card p-1">
          {ROTAS.map((x, j) => (
            <button key={x.k} type="button" aria-pressed={k === j} onClick={() => { setTouched(true); setK(j); setN(v => v + 1) }} className={`flex h-7 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-[11.5px] font-medium transition ${k === j ? 'bg-ink text-[var(--btn-ink)]' : 'text-ink2 hover:text-ink'}`}><x.I className="size-3.5" />{x.k}</button>
          ))}
        </div>
      </div>
      <div className="relative mt-3 grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-x-5 gap-y-4">
        <Passo n={1} on={step >= 1} I={r.I} c={r.c} app={r.inApp} verbo="chegou">
          <AnimatePresence mode="wait">{step >= 1 && (
            <motion.div key={`a${n}`} {...pop}>
              <p className="text-[10.5px] text-mut">{r.who}</p>
              <p className={`mt-1 rounded-xl rounded-tl-[4px] px-2.5 py-1.5 text-[11.5px] leading-snug text-ink ${r.inApp === 'WhatsApp' ? 'bg-[#34C77B]/15' : 'bg-bg'}`}>{r.txt}</p>
            </motion.div>
          )}</AnimatePresence>
        </Passo>
        <Passo n={2} on={step >= 2} I={FileSpreadsheet} c="#9C84FF" app="Planilha de contatos" verbo="salvou">
          <div className="grid text-[10px] leading-tight">
            <div className="grid grid-cols-[1.25fr_1fr_1fr] gap-1 border-b border-line pb-1 text-mut"><span>Nome</span><span>Área</span><span>Origem</span></div>
            {[['Carlos Dias', 'Trabalho', 'Google'], ['Lúcia Melo', 'Família', 'Indicação']].map(x => <div key={x[0]} className="grid grid-cols-[1.25fr_1fr_1fr] gap-1 border-b border-line py-1 text-ink2 opacity-60">{x.map(t => <span key={t} className="truncate">{t}</span>)}</div>)}
            <AnimatePresence>{step >= 2 && (
              <motion.div key={`b${n}`} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45, ease: EASE }} className="-mx-1 grid grid-cols-[1.25fr_1fr_1fr] gap-1 rounded-md bg-acc/12 px-1 py-1 font-medium text-ink">{r.row.map(t => <span key={t} className="truncate">{t}</span>)}</motion.div>
            )}</AnimatePresence>
          </div>
        </Passo>
        <Passo n={4} on={step >= 4} I={r.outI} c={r.outC} app={r.outApp} verbo="respondeu">
          <AnimatePresence mode="wait">{step >= 4 && (
            <motion.div key={`d${n}`} {...pop} className="flex justify-end">
              <p className={`max-w-[95%] rounded-xl rounded-tr-[4px] px-2.5 py-1.5 text-[11.5px] leading-snug text-ink ${r.outApp === 'WhatsApp' ? 'bg-[#34C77B]/15' : 'bg-bg'}`}>{r.out}<span className="mt-0.5 flex justify-end"><CheckCheck className="size-3.5 text-[#53BDEB]" /></span></p>
            </motion.div>
          )}</AnimatePresence>
        </Passo>
        <Passo n={3} on={step >= 3} I={CalendarDays} c="#F2B705" app="Agenda do escritório" verbo="marcou">
          <div className="grid grid-cols-[22px_repeat(5,1fr)] gap-[3px] text-[9.5px]">
            <span />{SEMANA.map(d => <span key={d} className="text-center text-mut">{d}</span>)}
            {HORAS.map((h, hi) => [
              <span key={h} className="self-center text-mut">{h}</span>,
              ...SEMANA.map((d, di) => {
                const novo = step >= 3 && di === r.dia && hi === r.hora
                const occ = OCUP.some(([a, b]) => a === di && b === hi)
                return (
                  <span key={d + h} className={`relative h-[19px] rounded-[5px] ${occ ? 'bg-line2' : 'bg-bg'}`}>
                    {novo && <motion.span key={`c${n}`} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 420, damping: 24 }} className="absolute inset-0 grid place-items-center truncate rounded-[5px] bg-[#F2B705] px-0.5 text-[9px] font-medium text-[#2A2000]">{r.who.split(' ')[0]}</motion.span>}
                  </span>
                )
              }),
            ])}
          </div>
        </Passo>
        {seta(step >= 2, ArrowRight, '50% 25%')}
        {seta(step >= 3, ArrowDown, '75% 50%')}
        {seta(step >= 4, ArrowLeft, '50% 75%')}
      </div>
    </div>
  )
}

/* o aplicativo sob medida: o escritório escolhe as partes e o app se monta na tela, uma de cada vez,
   com o nome do escritório no topo. Quando fica pronto, recomeça. Nomes fictícios. */
const MODULOS: { t: string; d: string; I: typeof Mail; c: string }[] = [
  { t: 'Agenda', d: 'Consultas e audiências', I: CalendarDays, c: '#F2B705' },
  { t: 'Clientes', d: 'Ficha de cada caso', I: UserRound, c: '#9C84FF' },
  { t: 'Documentos', d: 'Enviados pela câmera', I: FileText, c: '#4C9BFF' },
  { t: 'Pagamentos', d: 'Parcelas e recibos', I: Wallet, c: '#34C77B' },
  { t: 'Conversa', d: 'Com a equipe', I: MessageCircle, c: '#FF8A65' },
  { t: 'Relatórios', d: 'O mês num painel', I: BarChart3, c: '#C084FC' },
]
function AppMock({ big = false }: { big?: boolean }) {
  const [n, setN] = useState(0)
  const view = useRef<HTMLDivElement>(null)
  const inView = useInView(view, { margin: '-10%' })
  useEffect(() => {
    if (!inView) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(MODULOS.length); return }
    const t = setTimeout(() => setN(x => (x > MODULOS.length ? 0 : x + 1)), n === 0 ? 700 : n >= MODULOS.length ? 3200 : 950)
    return () => clearTimeout(t)
  }, [n, inView])
  const pronto = n >= MODULOS.length
  const lado = (ini: number) => (
    <ul className={`hidden w-[150px] shrink-0 gap-2 self-center ${big ? 'xl:grid' : 'sm:grid'}`}>
      {MODULOS.slice(ini, ini + 3).map((m, k) => {
        const j = ini + k, foi = n > j, agora = n === j + 1
        return (
          <li key={m.t} className={`flex items-center gap-2.5 rounded-xl px-2.5 py-2 transition-all duration-500 ${agora ? 'bg-card shadow-[0_0_0_1px_var(--line2)]' : ''} ${foi ? 'opacity-100' : 'opacity-45'}`}>
            <span className="grid size-7 shrink-0 place-items-center rounded-lg" style={{ background: `${m.c}22`, color: m.c }}><m.I className="size-3.5" /></span>
            <span className="min-w-0"><span className="block text-[12.5px] font-medium text-ink">{m.t}</span><span className="block truncate text-[10.5px] text-mut">{m.d}</span></span>
            {foi && <Check className="ml-auto size-3.5 shrink-0 text-acc" />}
          </li>
        )
      })}
    </ul>
  )
  return (
    <div ref={view} className="relative flex h-full items-start justify-center gap-5">
      {lado(0)}
      <div className={`relative shrink-0 overflow-hidden ${big ? 'h-[400px] w-[236px] sm:h-[452px] sm:w-[252px]' : 'h-[322px] w-[212px] sm:h-[330px]'}`} style={{ maskImage: 'linear-gradient(180deg, #000 82%, transparent)' }}>
        <motion.div initial={{ y: 40 }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 1.2, ease: EASE }}>
          <Iphone>
            <div className="relative size-full overflow-hidden bg-[#0E0C24] text-[#F4F2FF]">
              <div className="flex items-center gap-2 px-4 pb-3 pt-10">
                <span className="grid size-7 place-items-center rounded-[9px] text-[10px] font-semibold" style={{ background: 'linear-gradient(150deg,#7C5CFF,#3A28A8)' }}>SE</span>
                <span className="min-w-0"><span className="block text-[11.5px] font-medium leading-tight">Seu Escritório</span><span className="block text-[9px] text-[#A9A6C9]">{pronto ? 'App pronto' : 'Montando o app…'}</span></span>
                <span className={`ml-auto grid size-5 place-items-center rounded-full transition-colors duration-500 ${pronto ? 'bg-[#34C77B] text-[#05210F]' : 'bg-white/10'}`}>{pronto && <Check className="size-3" strokeWidth={3} />}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 px-3">
                {MODULOS.map((m, j) => (
                  <div key={m.t} className={`relative rounded-[14px] border border-dashed border-white/12 ${big ? 'h-[76px]' : 'h-[66px]'}`}>
                    <AnimatePresence>
                      {n > j && (
                        <motion.div initial={{ opacity: 0, scale: 0.6, x: j % 2 ? 46 : -46, y: 10 }} animate={{ opacity: 1, scale: 1, x: 0, y: 0 }} exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.25 } }} transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                          className="absolute inset-0 flex flex-col justify-between rounded-[14px] p-2.5" style={{ background: `linear-gradient(150deg, ${m.c}33, rgba(255,255,255,.04))`, boxShadow: `inset 0 0 0 1px ${m.c}55` }}>
                          <m.I className="size-4" style={{ color: m.c }} />
                          <span className="text-[10.5px] font-medium leading-none">{m.t}</span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
              <AnimatePresence>{pronto && (
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.45, ease: EASE }} className="mx-3 mt-2.5 flex items-center gap-2 rounded-xl bg-white/[.07] p-2.5 text-[10px]">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full" style={{ background: 'linear-gradient(150deg,#7C5CFF,#3A28A8)' }}><Check className="size-3" strokeWidth={3} /></span>
                  <span><span className="block font-medium">Com a sua marca</span><span className="block text-[#A9A6C9]">Só as partes que o escritório usa</span></span>
                </motion.div>
              )}</AnimatePresence>
            </div>
          </Iphone>
        </motion.div>
      </div>
      {lado(3)}
    </div>
  )
}

/* V21: os dois banners do sob medida viraram páginas de venda curtas. Título com o resultado, três ganhos,
   o preço de entrada com o que vem depois, o passo sem risco e os dois botões. A animação ocupa mais espaço. */
type Banner = { id: 'diag' | 'proto'; orc: string; I: typeof Mail; k: string; t: React.ReactNode; lead: string; ganhos: [string, string][]; ent: string; prox: string; seg: string; cta: string; vis: React.ReactNode; cap: string }
function SobMedida() {
  const lista = useCart()
  const B: Banner[] = [
    { id: 'diag', orc: 'auto', I: Workflow, k: 'Automação sob medida', t: <>Nenhum contato fica <span className="serif text-acc">sem resposta.</span></>,
      lead: 'Quem chama pelo WhatsApp, pelo site ou por e-mail recebe resposta com horário marcado. O contato vai para a planilha e a consulta para a agenda, sem ninguém copiar e colar.',
      ganhos: [['Resposta na hora', 'inclusive à noite e no fim de semana, com o horário já proposto'], ['Nada se perde no caminho', 'cada contato salvo com área e origem, e a consulta na agenda'], ['A equipe para de repetir tarefa', 'o que se faz igual toda semana passa a rodar sozinho']],
      ent: 'Diagnóstico', prox: `projetos a partir de ${brl(PK.diag.proj || 0)}`, seg: 'O diagnóstico é abatido do projeto. Você recebe a proposta com preço fechado e decide se segue.', cta: 'Calcular o orçamento',
      vis: <div className="h-[430px] sm:h-[350px] xl:h-[372px] xl:[zoom:1.12]"><Fluxo /></div>, cap: 'Toque em WhatsApp, Site ou E-mail e veja o resto acontecer sozinho. Nomes fictícios.' },
    { id: 'proto', orc: 'app', I: Smartphone, k: 'Aplicativo sob medida', t: <>O aplicativo <span className="serif text-acc">do seu escritório.</span></>,
      lead: 'Com o nome e a marca do escritório e só as partes que vocês usam: agenda, ficha de cada caso, documentos pela câmera, parcelas e o mês num painel.',
      ganhos: [['O cliente acompanha sem ligar', 'documentos, parcelas e próximos passos no celular dele'], ['Feito para o seu jeito de trabalhar', 'para o que o sistema pronto não resolve'], ['Você vê antes de investir', 'o protótipo navegável das telas vem antes do desenvolvimento']],
      ent: 'Protótipo', prox: `projetos a partir de ${brl(PK.proto.proj || 0)}`, seg: 'O protótipo é abatido do desenvolvimento, que tem orçamento fechado antes de começar.', cta: 'Calcular o orçamento',
      vis: <div className="h-[420px] sm:h-[470px]"><AppMock big /></div>, cap: 'O escritório escolhe as partes e o app se monta com a marca dele. Exemplo fictício.' },
  ]
  return (
    <Section id="sob-medida" label="Sob medida">
      <SH k="Sob medida" title={<>O que se repete <span className="serif text-acc">vira ferramenta.</span></>} lead="Automações e aplicativos sob medida para escritórios de advocacia, para o que os sistemas prontos não resolvem. Sempre começa por um diagnóstico ou protótipo com preço na tela, abatido do projeto." />
      <div className="mt-14 grid gap-4">
        {B.map((b, j) => {
          const P = PK[b.id], tem = lista.items.some(x => x.id === b.id)
          return (
            <motion.article key={b.id} {...reveal(0.04)} aria-labelledby={`h-${b.id}`} className="overflow-hidden rounded-[32px] border border-line bg-card">
              <div className={`grid ${j % 2 ? 'lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:[&>*:first-child]:order-2' : 'lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]'}`}>
                <div className="flex flex-col p-7 sm:p-9 xl:p-10 2xl:p-12">
                  <p className="flex items-center gap-2 text-[13.5px] font-medium text-acc"><b.I className="size-4" />{b.k}</p>
                  <h3 id={`h-${b.id}`} className="mt-4 text-[clamp(30px,3.2vw,44px)] font-medium leading-[1.04] tracking-[-0.035em] text-ink">{b.t}</h3>
                  <p className="mt-4 text-[16px] leading-relaxed text-ink2">{b.lead}</p>
                  <ul className="mt-7 grid gap-4">
                    {b.ganhos.map(([g, d]) => <li key={g} className="flex gap-3"><Check className="mt-1 size-4 shrink-0 text-acc" /><span className="text-[15px] leading-snug text-ink2"><b className="font-medium text-ink">{g}</b>, {d}.</span></li>)}
                  </ul>
                  <div className="mt-auto pt-9">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-line pt-6">
                      <span className="text-[13.5px] text-mut">{b.ent}</span>
                      <span className="text-[34px] font-medium leading-none tracking-[-0.035em] text-ink">{brl(P.p)}</span>
                      <span className="text-[13.5px] text-mut">{b.prox}</span>
                    </div>
                    <p className="mt-2.5 text-[13.5px] leading-snug text-ink2">{b.seg}</p>
                    <div className="mt-6 flex flex-wrap gap-2.5">
                      <button type="button" onClick={() => openOrc(b.orc)} className="btn-ink inline-flex h-12 items-center gap-2 rounded-full px-6 text-[15px] font-medium transition active:scale-[.97]">{b.cta}<ArrowRight className="size-4" /></button>
                      <motion.button whileTap={{ scale: 0.95 }} type="button" onClick={() => tem ? cart.del(b.id) : cart.add(b.id)} aria-pressed={tem} className="inline-flex h-12 items-center gap-2 rounded-full border border-line2 px-5 text-[14.5px] font-medium text-ink transition hover:bg-bg">{tem ? <><Check className="size-4 text-acc" />{b.ent} na sacola</> : <><Plus className="size-4" />{b.ent} na sacola</>}</motion.button>
                    </div>
                  </div>
                </div>
                <div className={`stage relative overflow-hidden border-t border-line p-5 sm:p-7 lg:border-t-0 xl:p-9 ${j % 2 ? 'lg:border-r' : 'lg:border-l'}`}>
                  <span aria-hidden="true" className="stage-dots absolute inset-0 opacity-60" style={{ maskImage: 'radial-gradient(ellipse at 50% 40%, #000, transparent 72%)' }} />
                  <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[40%] size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--acc)_16%,transparent),transparent)]" />
                  <div className="relative flex h-full flex-col justify-center">{b.vis}<p className="relative mt-3 text-center text-[12px] text-mut">{b.cap}</p></div>
                </div>
              </div>
            </motion.article>
          )
        })}
      </div>
    </Section>
  )
}

/* ───────── Faixa final: fundo vivo, luz que segue o mouse ───────── */
function Chamada() {
  const [m, setM] = useState({ x: 50, y: 30 })
  return (
    <Section label="Comece agora" className="pt-0 md:pt-0">
      <motion.div {...reveal()} onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); setM({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 }) }}
        className="stage relative isolate overflow-hidden rounded-[36px] border border-line p-10 text-center md:p-20">
        <span aria-hidden="true" className="absolute -inset-[40%] -z-10 opacity-70 [animation:spin_22s_linear_infinite]" style={{ background: 'conic-gradient(from 0deg, transparent 0deg, rgba(124,92,255,.45) 60deg, transparent 120deg, rgba(249,219,91,.16) 200deg, transparent 260deg, rgba(185,163,255,.35) 320deg, transparent 360deg)', filter: 'blur(60px)' }} />
        <span aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: `radial-gradient(420px circle at ${m.x}% ${m.y}%, color-mix(in srgb, var(--acc) 18%, transparent), transparent 60%)` }} />
        <span aria-hidden="true" className="absolute inset-0 -z-10 opacity-60" style={{ backgroundImage: 'linear-gradient(color-mix(in srgb, var(--acc) 12%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--acc) 12%, transparent) 1px, transparent 1px)', backgroundSize: '44px 44px', maskImage: 'radial-gradient(ellipse at center, #000 30%, transparent 75%)' }} />
        {[[8, 18, -12], [86, 22, 10], [14, 72, 8], [82, 70, -8]].map(([x, y, r], j) => (
          <motion.span key={j} aria-hidden="true" className="absolute hidden h-24 w-[68px] rounded-md border border-line bg-white p-2 shadow-xl md:block" style={{ left: `${x}%`, top: `${y}%`, rotate: r }} animate={{ y: [0, -10, 0] }} transition={{ duration: 5 + j, repeat: Infinity, ease: 'easeInOut' }}>
            <span className="block h-1.5 w-8 rounded bg-[#5B3FE0]" />{[90, 70, 85, 60].map((w, k) => <span key={k} className="mt-1.5 block h-1 rounded bg-[#15122B]/20" style={{ width: `${w}%` }} />)}
          </motion.span>
        ))}
        <h2 className="mx-auto max-w-[20ch] text-[clamp(30px,4vw,58px)] font-medium leading-[1.04] tracking-[-0.045em]">Quanto da sua semana vai para peças parecidas?</h2>
        <p className="mx-auto mt-4 max-w-[48ch] text-[17px] text-ink2">Conte quais peças você mais faz. A gente diz em quais áreas o estagiário ajuda mais e quanto custa.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href="#/tecnologia/montar" className="btn-ink inline-flex h-[52px] items-center gap-2 rounded-full px-7 text-[15.5px] font-medium">Montar o meu<ArrowRight className="size-4" /></a>
          <a href={href('contato')} className="inline-flex h-[52px] items-center gap-2 rounded-full border border-line2 px-7 text-[15.5px] font-medium text-ink hover:bg-card">Falar com a Seven<ArrowUpRight className="size-4" /></a>
        </div>
      </motion.div>
    </Section>
  )
}

export function TecnologiaPage() {
  return (
    <div>
      <Hero />
      <Semana />
      <ModeloMinuta />
      <Montar />
      <SobMedida />
      <OrcChamada f="tc" id="orcamento" />
      <Chamada />
      <Faq group="tecnologia" k="Tecnologia, perguntas" title={<>O que perguntam <span className="serif text-acc">sobre IA.</span></>} />
      <OtherFronts current="tc" />
    </div>
  )
}
