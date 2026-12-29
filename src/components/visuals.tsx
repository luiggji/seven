import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'motion/react'
import { Globe, MapPin, MessageCircle, Navigation, Phone, Search } from 'lucide-react'
import { EASE } from '@/components/ui/kit'

/* ───────── 7Box: o vídeo de fundo da própria landing do 7Box ───────── */
export function BoxVideo({ className = '', dim = 0.35 }: { className?: string; dim?: number }) {
  const ref = useRef<HTMLVideoElement>(null)
  const inView = useInView(ref, { margin: '120px' })
  useEffect(() => {
    const v = ref.current; if (!v) return
    const rm = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (inView && !rm) v.play().catch(() => {}); else v.pause()
  }, [inView])
  return (
    <span className={`pointer-events-none absolute inset-0 overflow-hidden bg-[#06040D] ${className}`} aria-hidden="true">
      <video ref={ref} muted loop playsInline preload="metadata" poster="assets/7box/fundo.jpg" className="absolute inset-0 size-full object-cover">
        <source src="assets/7box/fundo.mp4" type="video/mp4" />
      </video>
      <span className="absolute inset-0" style={{ background: `radial-gradient(120% 90% at 50% 8%, rgba(139,108,247,.22), transparent 52%), linear-gradient(180deg, rgba(10,7,16,${dim}) 0%, rgba(10,7,16,${dim * 0.4}) 35%, rgba(10,7,16,${Math.min(0.95, dim + 0.45)}) 100%)` }} />
    </span>
  )
}

/* ───────── Moldura de navegador para as telas reais do 7Box ───────── */
export function BrowserFrame({ src, alt, url = 'app.7bx.com.br', className = '' }: { src: string; alt: string; url?: string; className?: string }) {
  return (
    <figure className={`overflow-hidden rounded-[18px] border border-white/12 bg-[#0D1421] shadow-[0_40px_120px_-30px_rgba(0,0,0,.7)] ${className}`}>
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-[#FF5F57]" /><span className="size-2.5 rounded-full bg-[#FEBC2E]" /><span className="size-2.5 rounded-full bg-[#28C840]" />
        <span className="ml-3 flex-1 truncate rounded-md bg-white/[.06] px-3 py-1 text-center font-mono text-[11px] text-white/45">{url}</span>
      </div>
      <img src={src} alt={alt} loading="lazy" className="block w-full" />
    </figure>
  )
}

/* ───────── Tecnologia: uma minuta sendo escrita no padrão do escritório ───────── */
const MIN: { t: string; b?: number; c?: number; i?: number; big?: number; l?: number; x?: number }[] = [
  { t: 'EXCELENTÍSSIMO(A) SENHOR(A) JUIZ(A) DE DIREITO DA ___ VARA DE FAMÍLIA E SUCESSÕES', b: 1, c: 1 },
  { t: 'MARIA EXEMPLO, já qualificada nos autos, vem, por seu advogado, propor', i: 1 },
  { t: 'AÇÃO DE ALIMENTOS', b: 1, c: 1, big: 1 },
  { t: 'em face de JOÃO EXEMPLO, pelos fatos e fundamentos a seguir.' },
  { t: 'I. DOS FATOS', b: 1 },
  { t: '', l: 0.96 }, { t: '', l: 0.88 }, { t: '', l: 0.92 }, { t: '', l: 0.6 },
  { t: 'II. DO DIREITO', b: 1 },
  { t: '', l: 0.94 }, { t: '', l: 0.82 }, { t: '', l: 0.9 },
  { t: 'III. DOS PEDIDOS', b: 1, x: 1 },
  { t: '', l: 0.92, x: 1 }, { t: '', l: 0.7, x: 1 }, { t: '', l: 0.86, x: 1 },
  { t: 'Termos em que pede deferimento.', x: 1 },
]
export function Minuta({ className = '', compact = false }: { className?: string; compact?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '80px' })
  const [k, setK] = useState(0)
  useEffect(() => { if (!inView || matchMedia('(prefers-reduced-motion: reduce)').matches) return; const t = setInterval(() => setK(x => x + 1), compact ? 9000 : 12000); return () => clearInterval(t) }, [inView])
  const rm = typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
  return (
    <div ref={ref} className={`relative ${className}`} aria-label="Exemplo de minuta escrita pelo Estagiário de IA" role="img">
      <div key={k} className="relative h-full overflow-hidden rounded-[10px] bg-[#FCFBF8] text-[#1C1A26] shadow-[0_30px_80px_-24px_rgba(0,0,0,.55)]" style={{ padding: compact ? '14px 16px' : '26px 30px' }}>
        <div className="flex items-center justify-between border-b border-[#1C1A26]/10 pb-2" style={{ marginBottom: compact ? 8 : 14 }}>
          <span className="flex items-center gap-2"><span className="grid place-items-center rounded-[4px] bg-[#1C1A26] font-serif text-[#FCFBF8]" style={{ width: compact ? 14 : 20, height: compact ? 14 : 20, fontSize: compact ? 8 : 11 }}>A</span><span className="font-mono uppercase tracking-[0.14em] text-[#1C1A26]/55" style={{ fontSize: compact ? 6.5 : 9 }}>Seu escritório, papel timbrado</span></span>
          {!compact && <span className="font-mono text-[9px] text-[#1C1A26]/40">minuta 01</span>}
        </div>
        {MIN.filter(m => !compact || !m.x).map((m, j) => (
          <motion.div key={j} initial={rm ? false : { clipPath: 'inset(0 100% 0 0)' }} animate={inView || rm ? { clipPath: 'inset(0 0% 0 0)' } : undefined}
            transition={{ duration: m.t ? Math.min(0.9, 0.18 + m.t.length * 0.012) : 0.45, ease: 'linear', delay: 0.3 + j * 0.42 }}
            className={`${m.c ? 'text-center' : ''} ${m.i ? 'indent-6' : ''}`} style={{ marginTop: m.b && j ? (compact ? 6 : 12) : compact ? 2 : 5 }}>
            {m.t ? (
              <p className={`${m.b ? 'font-semibold' : ''} leading-snug`} style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontSize: compact ? (m.big ? 8.5 : 6.5) : m.big ? 13 : 10.5, letterSpacing: m.big ? '0.08em' : 0 }}>{m.t}</p>
            ) : <span className="block rounded-full bg-[#1C1A26]/12" style={{ height: compact ? 3 : 5, width: `${(m.l || 1) * 100}%`, marginTop: compact ? 3 : 6 }} />}
          </motion.div>
        ))}
        <motion.span className="absolute bottom-3 right-3 rounded-full bg-[#12936B] px-2.5 py-1 font-mono text-white" style={{ fontSize: compact ? 7 : 10 }}
          initial={rm ? false : { opacity: 0, y: 8 }} animate={inView || rm ? { opacity: 1, y: 0 } : undefined} transition={{ delay: 0.4 + (compact ? 12 : MIN.length) * 0.42, duration: 0.5, ease: EASE }}>
          pronta para a sua revisão
        </motion.span>
      </div>
    </div>
  )
}

/* ───────── Presença: um mapa desenhado em código, a busca e a ficha que aparece ───────── */
function rnd(seed: number) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647 }
const MAP = (() => {
  const r = rnd(7), streets: string[] = [], avenues: string[] = []
  for (let x = -40; x < 640; x += 46 + Math.round(r() * 30)) streets.push(`M${x} -20 L${x + 60 + r() * 30} 420`)
  for (let y = -10; y < 420; y += 38 + Math.round(r() * 26)) streets.push(`M-20 ${y} L640 ${y - 50 - r() * 30}`)
  avenues.push('M-20 250 C 140 210, 260 300, 400 230 S 600 150, 660 170', 'M210 -20 C 240 120, 200 260, 260 440')
  return { streets, avenues, river: 'M-20 360 C 120 330, 220 400, 360 370 S 560 300, 660 330', park: 'M420 40 h120 a14 14 0 0 1 14 14 v70 a14 14 0 0 1 -14 14 h-120 a14 14 0 0 1 -14 -14 v-70 a14 14 0 0 1 14 -14z' }
})()
export function MapArt({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 620 420" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <rect width="620" height="420" fill="var(--map-bg)" />
      <path d={MAP.park} fill="var(--map-park)" />
      <path d={MAP.river} fill="none" stroke="var(--map-water)" strokeWidth="26" strokeLinecap="round" />
      {MAP.streets.map((d, i) => <path key={i} d={d} fill="none" stroke="var(--map-road)" strokeWidth="5" />)}
      {MAP.avenues.map((d, i) => <g key={i}><path d={d} fill="none" stroke="var(--map-edge)" strokeWidth="15" strokeLinecap="round" /><path d={d} fill="none" stroke="var(--map-ave)" strokeWidth="11" strokeLinecap="round" /></g>)}
    </svg>
  )
}
const QUERY = 'advogado de família perto de mim'
export function SearchMap({ className = '', compact = false }: { className?: string; compact?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '80px' })
  const [n, setN] = useState(0), [cycle, setCycle] = useState(0)
  useEffect(() => {
    if (!inView) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(QUERY.length); return }
    setN(0); let i = 0
    const t = setInterval(() => { i++; setN(i); if (i >= QUERY.length) clearInterval(t) }, 55)
    const loop = setTimeout(() => setCycle(c => c + 1), 9500)
    return () => { clearInterval(t); clearTimeout(loop) }
  }, [inView, cycle])
  const done = n >= QUERY.length
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`} role="img" aria-label="Exemplo: alguém pesquisa advogado de família e encontra a ficha do escritório no Google">
      <MapArt className="absolute inset-0 size-full" />
      {/* pinos */}
      {[[18, 62], [70, 30], [82, 72]].map(([x, y], j) => <span key={j} className="absolute size-2.5 rounded-full border-2 border-white bg-[#9AA3B2]" style={{ left: `${x}%`, top: `${y}%` }} />)}
      <AnimatePresence>
        {done && (
          <motion.span key={'pin' + cycle} className="absolute" style={{ left: '46%', top: compact ? '40%' : '36%' }} initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }} transition={{ type: 'spring', stiffness: 380, damping: 18 }}>
            <MapPin className="drop-shadow-[0_6px_10px_rgba(0,0,0,.25)]" style={{ width: compact ? 26 : 40, height: compact ? 26 : 40 }} fill="#EA4335" stroke="#B31412" strokeWidth={1.2} />
          </motion.span>
        )}
      </AnimatePresence>
      {/* barra de busca */}
      <div className="absolute inset-x-[6%] flex items-center gap-2 rounded-full bg-white text-[#202124] shadow-[0_8px_30px_-8px_rgba(0,0,0,.28)]" style={{ top: compact ? 56 : 22, padding: compact ? '6px 10px' : '11px 18px' }}>
        <Search className="shrink-0 text-[#5F6368]" style={{ width: compact ? 11 : 16, height: compact ? 11 : 16 }} />
        <span className="truncate" style={{ fontSize: compact ? 9.5 : 14 }}>{QUERY.slice(0, n)}<span className="ml-px inline-block w-px animate-pulse bg-[#202124] align-middle" style={{ height: compact ? 10 : 15 }} /></span>
      </div>
      {/* ficha de exemplo */}
      <AnimatePresence>
        {done && !compact && (
          <motion.div key={'card' + cycle} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={{ duration: 0.7, ease: EASE, delay: 0.45 }}
            className="absolute inset-x-[6%] bottom-[6%] rounded-2xl bg-white p-4 text-[#202124] shadow-[0_24px_60px_-20px_rgba(0,0,0,.45)] md:inset-x-auto md:left-[6%] md:w-[330px]">
            <div className="flex items-center justify-between"><span className="rounded-full bg-[#F1F3F4] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#5F6368]">Exemplo</span><span className="text-[11.5px] text-[#5F6368]">Ficha no Google</span></div>
            <p className="mt-2.5 text-[17px] font-medium leading-tight">Seu Nome Advocacia</p>
            <p className="mt-0.5 text-[12.5px] text-[#5F6368]">Advogado de família, sua cidade</p>
            <p className="mt-0.5 text-[12.5px]"><span className="text-[#188038]">Aberto</span><span className="text-[#5F6368]">, no horário que você define</span></p>
            <div className="mt-3 grid grid-cols-4 gap-1.5 text-center text-[10.5px] text-[#1A73E8]">
              {([[Phone, 'Ligar'], [Navigation, 'Rotas'], [Globe, 'Site'], [MessageCircle, 'WhatsApp']] as const).map(([I, t]) => <span key={t} className="flex flex-col items-center gap-1"><span className="grid size-8 place-items-center rounded-full border border-[#DADCE0]"><I className="size-3.5" /></span>{t}</span>)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
