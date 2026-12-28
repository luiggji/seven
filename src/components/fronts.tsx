import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Check } from 'lucide-react'
import { EASE } from '@/components/ui/kit'
import { Spot } from '@/components/ui/fx'
import { href, type Route } from '@/lib/router'
import type { Door } from '@/data/quiz'
import { PresArt, TecArt } from '@/components/arts'
import { MenuIcon } from '@/components/MenuIcons'

export type Front = { k: Door; r: Route; n: string; tag: string; line: string; cta: string; pts: string[] }
export const FRONTS: Front[] = [
  { k: 'ed', r: 'educacao', n: 'Educação', tag: 'Com Ellen Conrado', line: 'Mentoria, Caixa Forte e cursos de gestão para advogados.', cta: 'Conhecer a educação', pts: ['Mentoria Virada Estratégica', 'Caixa Forte', 'Diagnóstico gratuito'] },
  { k: 'bx', r: '7box', n: '7Box', tag: 'Software jurídico', line: 'Processos, prazos, clientes e financeiro num só painel.', cta: 'Conhecer o 7Box', pts: ['15 dias grátis, sem cartão', 'Feito para quem advoga por famílias', 'Centro de Inteligência'] },
  { k: 'tc', r: 'tecnologia', n: 'Tecnologia', tag: 'Estagiários de IA', line: 'Minutas no padrão do seu escritório, automações e aplicativos.', cta: 'Conhecer a tecnologia', pts: ['Estagiário de IA por área', 'Automações sob medida', 'Aplicativos'] },
  { k: 'pr', r: 'presenca', n: 'Presença digital', tag: 'Google, sites e marca', line: 'Para quem procura advogado encontrar você.', cta: 'Conhecer a presença digital', pts: ['Perfil da Empresa no Google', 'Landing pages e sites', 'Identidade visual e campanhas'] },
]
export const FR_BY = Object.fromEntries(FRONTS.map(f => [f.k, f])) as Record<Door, Front>
export const ART_BG: Record<Door, string> = { ed: '#2A1A1E', bx: '#0A1022', tc: '#1C1540', pr: '#0F0C1E' }

// 7Box: azul-noite do 7Box, o 7 da marca enorme e vazado ao fundo e o logo pequeno no centro.
// No hover do cartão, a luz vira lilás (a cor da peça do 7 do 7Box).
const BOX_7 = 'M1412,123L1394,88L90,88L357,494L478,476L429,287L1089,287L679,1026L777,1199Z'
export function BoxArt({ className = '', logo = 'w-[30%] max-w-[170px]' }: { className?: string; logo?: string }) {
  return (
    <span className={`absolute inset-0 overflow-hidden ${className}`} style={{ background: 'radial-gradient(80% 90% at 50% 45%, #15214A, #0A1022 72%)' }} aria-hidden="true">
      <span className="absolute inset-0 opacity-0 transition-opacity duration-700 ease-out group-hover:opacity-100" style={{ background: 'radial-gradient(70% 80% at 50% 50%, #2B2170, #17143F 50%, #0A1022 88%)' }} />
      <span className="absolute inset-0 opacity-[.08]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px)', backgroundSize: '30px 30px', maskImage: 'radial-gradient(circle at 50% 50%, #000 10%, transparent 62%)' }} />
      <svg viewBox="48 39 1408 1202" className="absolute -right-[12%] -top-[22%] h-[150%] w-auto rotate-[-8deg] transition-transform duration-[1200ms] ease-out-expo group-hover:-translate-x-[3%] group-hover:rotate-[-4deg]">
        <path d={BOX_7} fill="none" stroke="rgba(255,255,255,.10)" strokeWidth="6" />
        <path d="M819,447L626,447L477,689L572,878Z" fill="none" stroke="rgba(198,161,248,.22)" strokeWidth="6" className="transition-[stroke] duration-700 group-hover:stroke-[rgba(198,161,248,.55)]" />
      </svg>
      <img src="assets/7box-logo.svg" alt="" className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-transform duration-700 ease-out-expo group-hover:-translate-y-[54%] ${logo}`} />
    </span>
  )
}

// A arte de cada frente: foto da Ellen só na Educação; 7Box com o logo; Tecnologia e Presença com ilustração de produto
export function FrontArt({ k, zoom = false, small = false }: { k: Door; zoom?: boolean; small?: boolean }) {
  const z = `transition-transform duration-[1200ms] ease-out-expo ${zoom ? 'scale-[1.06]' : 'scale-100'}`
  if (k === 'ed') return (
    <span className="pointer-events-none absolute inset-0 overflow-hidden" style={{ background: ART_BG.ed }} aria-hidden="true">
      <img src={small ? 'assets/img/ed-desk-m.webp' : 'assets/img/ed-desk.webp'} srcSet={small ? undefined : 'assets/img/ed-desk-m.webp 1000w, assets/img/ed-desk.webp 2000w'} sizes="(min-width: 1024px) 40vw, 100vw" alt="" loading="lazy" className={`absolute inset-0 size-full object-cover ${z}`} style={{ objectPosition: '46% 30%' }} />
    </span>
  )
  if (k === 'bx') return <span className={`pointer-events-none absolute inset-0 ${z}`}><BoxArt logo={small ? 'w-[52%]' : 'w-[30%] max-w-[170px]'} /></span>
  return (
    <span className="pointer-events-none absolute inset-0 overflow-hidden" style={{ background: ART_BG[k] }} aria-hidden="true">
      <span className={`absolute inset-0 ${z}`}>{k === 'tc' ? <TecArt /> : <PresArt />}</span>
    </span>
  )
}

// Cartão grande de uma frente, na seção Soluções da início
export function SolutionCard({ f, i, rec }: { f: Front; i: number; rec?: boolean }) {
  return (
    <motion.div initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: true, margin: '-8%' }} transition={{ duration: 0.9, ease: EASE, delay: (i % 2) * 0.08 }}>
      <Spot className="rounded-[30px]" color={f.k === 'bx' ? '#C6A1F8' : 'var(--acc)'}>
        <a href={href(f.r)} className="group flex h-full flex-col overflow-hidden rounded-[30px] border border-line bg-card">
          <span className="relative block aspect-[16/10] overflow-hidden">
            <FrontArt k={f.k} />
            <span className="absolute inset-0 transition-colors duration-500 group-hover:bg-black/[.04]" />
            {rec && <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1.5 text-[12.5px] font-medium text-[#15122B] backdrop-blur">Indicada pelo seu Raio-X</span>}
          </span>
          <span className="flex flex-1 flex-col p-7 md:p-8">
            <span className="flex items-start justify-between gap-4">
              <span>
                <span className="tag text-mut">{f.tag}</span>
                <span className="mt-2 block text-[30px] font-medium leading-tight tracking-[-0.03em] text-ink" style={f.k === 'ed' ? { fontFamily: 'var(--font-ellen)', fontStyle: 'italic' } : undefined}>{f.n}</span>
              </span>
              <span className="btn-ink grid size-11 shrink-0 place-items-center rounded-full transition-transform duration-500 ease-out-expo group-hover:rotate-45"><ArrowUpRight className="size-4" /></span>
            </span>
            <span className="mt-3 block max-w-[44ch] text-[15.5px] leading-relaxed text-ink2">{f.line}</span>
            <span className="mt-6 grid gap-2 border-t border-line pt-5">
              {f.pts.map(t => <span key={t} className="flex items-center gap-2.5 text-[14.5px] text-ink"><Check className="size-4 shrink-0 text-acc" />{t}</span>)}
            </span>
          </span>
        </a>
      </Spot>
    </motion.div>
  )
}

// As quatro frentes como faixas lado a lado: a escolhida abre, as outras viram tiras.
// A moldura acende, a imagem se afasta e o título entra deslizando ao lado do ícone.
export function FrontSelector({ rec }: { rec?: Door | null }) {
  // sem nenhuma aberta, as quatro ficam do mesmo tamanho (nenhuma frente parece "a principal"); o mouse abre uma
  const [a, setA] = useState(-1)
  const ED = { fontFamily: 'var(--font-ellen)', fontStyle: 'italic' as const }
  return (
    <div className="mt-14 flex flex-col gap-2.5 lg:h-[580px] lg:flex-row lg:gap-3" role="list" onPointerLeave={e => { if (e.pointerType === 'mouse') setA(-1) }}>
      {FRONTS.map((f, j) => {
        const on = a === j, rest = a === -1, ed = f.k === 'ed'
        const shade = ed ? '42,21,32' : '10,8,22'
        return (
          <a key={f.k} role="listitem" href={href(f.r)} onPointerEnter={e => { if (e.pointerType === 'mouse') setA(j) }} onFocus={() => setA(j)} onClick={e => { if (!on && innerWidth < 1024) { e.preventDefault(); setA(j) } }}
            aria-label={`${f.n}: ${f.line}`}
            className={`group relative isolate overflow-hidden rounded-[28px] text-white transition-[flex-grow,height,box-shadow] duration-700 ease-out-expo lg:h-auto lg:min-w-[88px] lg:[flex:var(--g)_1_0%] ${on ? `h-[460px] ${ed ? 'shadow-[0_0_0_1.5px_#C9A288,0_30px_80px_-30px_rgba(138,74,94,.7)]' : 'shadow-[0_0_0_1.5px_var(--acc),0_30px_80px_-30px_color-mix(in_srgb,var(--acc)_70%,transparent)]'}` : 'h-[92px] shadow-[0_0_0_1px_var(--line)]'}`}
            style={{ ['--g' as string]: on ? 5 : rest ? 1.6 : 1 }}>
            <span className={`absolute inset-0 transition-transform duration-[1200ms] ease-out-expo ${on ? 'scale-100' : 'scale-[1.08]'}`}><FrontArt k={f.k} /></span>
            <span className="absolute inset-0 transition-opacity duration-700" style={{ background: on ? `linear-gradient(180deg, rgba(${shade},0) 30%, rgba(${shade},.6) 58%, rgba(${shade},.95))` : `linear-gradient(180deg, rgba(${shade},.15) 35%, rgba(${shade},.9))` }} />
            {/* em repouso: nome e frase na base de cada faixa */}
            <span className={`absolute inset-x-0 bottom-0 hidden p-6 transition-opacity duration-300 lg:block ${rest ? 'opacity-100 delay-150' : 'pointer-events-none opacity-0'}`}>
              <MenuIcon id={f.k === 'bx' ? 'box7' : f.k} k={f.k} />
              <span className="mt-4 block text-[13px] text-white/60">{f.tag}</span>
              <span className="mt-1 block text-[26px] font-medium leading-none tracking-[-0.03em]" style={ed ? ED : undefined}>{f.n}</span>
              <span className="mt-2.5 block max-w-[28ch] text-[14px] leading-snug text-white/70">{f.line}</span>
            </span>
            {/* fechada ao lado de uma aberta: o nome em pé (no celular, deitado) */}
            <span className={`absolute inset-x-0 bottom-0 flex items-center gap-3 p-5 transition-opacity duration-300 lg:inset-y-0 lg:flex-col lg:justify-end lg:p-0 lg:pb-6 ${!on && !rest ? 'opacity-100 delay-200' : 'opacity-0 lg:pointer-events-none'} ${rest ? 'max-lg:opacity-100' : ''}`}>
              <MenuIcon id={f.k === 'bx' ? 'box7' : f.k} k={f.k} />
              <span className="text-[19px] font-medium tracking-[-0.02em] lg:mb-3 lg:[transform:rotate(180deg)] lg:[writing-mode:vertical-rl]" style={ed ? ED : undefined}>{f.n}</span>
            </span>
            {/* aberta: o conteúdo */}
            <AnimatePresence>
              {on && (
                <motion.span key="o" className="absolute inset-x-0 bottom-0 block p-6 md:p-8" initial="h" animate="v" exit="h" variants={{ h: {}, v: { transition: { staggerChildren: 0.06, delayChildren: 0.18 } } }}>
                  <motion.span variants={{ h: { opacity: 0, x: -18 }, v: { opacity: 1, x: 0 } }} transition={{ duration: 0.5, ease: EASE }} className="flex items-center gap-3">
                    <MenuIcon id={f.k === 'bx' ? 'box7' : f.k} k={f.k} />
                    <span><span className="block text-[13px] text-white/60">{f.tag}</span><span className="block text-[clamp(26px,2.6vw,36px)] font-medium leading-none tracking-[-0.035em]" style={ed ? ED : undefined}>{f.n}</span></span>
                  </motion.span>
                  <motion.span variants={{ h: { opacity: 0, y: 10 }, v: { opacity: 1, y: 0 } }} transition={{ duration: 0.5, ease: EASE }} className="mt-4 block max-w-[46ch] text-[15.5px] leading-relaxed text-white/80">{f.line}</motion.span>
                  <motion.span variants={{ h: { opacity: 0, y: 10 }, v: { opacity: 1, y: 0 } }} transition={{ duration: 0.5, ease: EASE }} className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5">
                    {f.pts.map(t => <span key={t} className="flex items-center gap-1.5 text-[13.5px] text-white/85"><Check className="size-3.5" style={{ color: ed ? '#E8C2A8' : '#C4B2FF' }} />{t}</span>)}
                  </motion.span>
                  <motion.span variants={{ h: { opacity: 0, y: 10 }, v: { opacity: 1, y: 0 } }} transition={{ duration: 0.5, ease: EASE }} className="mt-6 flex items-center justify-between gap-4">
                    <span className="inline-flex h-11 items-center gap-2 rounded-full pl-5 pr-1.5 text-[14.5px] font-medium" style={{ background: ed ? '#FAF1EA' : '#FFFFFF', color: ed ? '#2A1A1E' : '#0B0A16' }}>{f.cta}<span className="grid size-8 place-items-center rounded-full text-white transition-transform duration-500 group-hover:rotate-45" style={{ background: ed ? '#5A2A38' : '#0B0A16' }}><ArrowUpRight className="size-4" /></span></span>
                    {rec === f.k && <span className="text-[13px] text-white/70">Indicada pelo seu Raio-X</span>}
                  </motion.span>
                </motion.span>
              )}
            </AnimatePresence>
          </a>
        )
      })}
    </div>
  )
}

// Fim de cada página: as outras frentes, para a pessoa seguir navegando
export function OtherFronts({ current }: { current: Door }) {
  return (
    <section aria-label="Outras frentes" className="px-5 pb-24 md:px-10 md:pb-32">
      <div className="mx-auto max-w-[1240px]">
        <div className="flex flex-wrap items-end justify-between gap-4 border-t border-line pt-10">
          <h2 className="text-[clamp(26px,3vw,40px)] font-medium tracking-[-0.03em] text-ink">Continue pela Seven</h2>
          <a href={href('precos')} className="inline-flex items-center gap-1.5 text-[15px] font-medium text-ink underline decoration-1 underline-offset-4">Ver todos os preços<ArrowUpRight className="size-4" /></a>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {FRONTS.filter(f => f.k !== current).map((f, j) => (
            <motion.a key={f.k} href={href(f.r)} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE, delay: j * 0.06 }}
              className="group relative flex h-[300px] flex-col justify-end overflow-hidden rounded-[24px] p-5 text-white">
              <FrontArt k={f.k} small />
              <span className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 40%, rgba(12,8,24,.72))' }} />
              <span className="relative flex items-end justify-between gap-3">
                <span><span className="block text-[22px] font-medium tracking-[-0.02em]">{f.n}</span><span className="mt-1 block max-w-[28ch] text-[13.5px] text-white/80">{f.line}</span></span>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-[#15122B] transition-transform duration-500 group-hover:rotate-45"><ArrowUpRight className="size-4" /></span>
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
