import { motion } from 'motion/react'
import { ArrowUpRight, Check } from 'lucide-react'
import { EASE } from '@/components/ui/kit'
import { Spot } from '@/components/ui/fx'
import { href, type Route } from '@/lib/router'
import type { Door } from '@/data/quiz'

export type Front = { k: Door; r: Route; n: string; tag: string; line: string; cta: string; pts: string[] }
export const FRONTS: Front[] = [
  { k: 'ed', r: 'educacao', n: 'Educação', tag: 'Com Ellen Conrado', line: 'Mentoria, Caixa Forte e cursos de gestão para advogados.', cta: 'Conhecer a educação', pts: ['Mentoria Virada Estratégica', 'Caixa Forte', 'Diagnóstico gratuito'] },
  { k: 'bx', r: '7box', n: '7Box', tag: 'Software jurídico', line: 'Processos, prazos, clientes e financeiro num só painel.', cta: 'Conhecer o 7Box', pts: ['15 dias grátis, sem cartão', 'Feito para quem advoga por famílias', 'Centro de Inteligência'] },
  { k: 'tc', r: 'tecnologia', n: 'Tecnologia', tag: 'Estagiários de IA', line: 'Minutas no padrão do seu escritório, automações e aplicativos.', cta: 'Conhecer a tecnologia', pts: ['Estagiário de IA por área', 'Automações sob medida', 'Aplicativos'] },
  { k: 'pr', r: 'presenca', n: 'Presença digital', tag: 'Google, sites e marca', line: 'Para quem procura advogado encontrar você.', cta: 'Conhecer a presença digital', pts: ['Perfil da Empresa no Google', 'Landing pages e sites', 'Identidade visual e campanhas'] },
]
export const FR_BY = Object.fromEntries(FRONTS.map(f => [f.k, f])) as Record<Door, Front>
export const ART_BG: Record<Door, string> = { ed: '#2A1A1E', bx: '#1B0E4A', tc: '#E9D9FC', pr: '#FBC7BF' }

// 7Box: só o logo, num fundo vivo (violeta, lilás e o amarelo da marca)
export function BoxArt({ className = '', logo = 'w-[46%] max-w-[260px]' }: { className?: string; logo?: string }) {
  return (
    <span className={`absolute inset-0 overflow-hidden ${className}`} style={{ background: '#1B0E4A' }} aria-hidden="true">
      <span className="bx-glow absolute -inset-[20%]" style={{ background: 'radial-gradient(40% 45% at 28% 22%, rgba(124,77,255,.95), transparent 70%), radial-gradient(38% 40% at 82% 80%, rgba(198,161,248,.75), transparent 70%), radial-gradient(22% 24% at 78% 26%, rgba(249,219,91,.55), transparent 70%), radial-gradient(50% 60% at 50% 120%, rgba(59,43,146,1), transparent 70%)' }} />
      <span className="absolute inset-0 opacity-[.18]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)', backgroundSize: '36px 36px', maskImage: 'radial-gradient(circle at 50% 50%, #000 10%, transparent 65%)' }} />
      <img src="assets/7box-logo.svg" alt="" className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_10px_40px_rgba(10,4,40,.55)] ${logo}`} />
    </span>
  )
}

// A arte de cada frente: foto da Ellen só na Educação; 7Box com o logo; Tecnologia e Presença com objetos de vidro
export function FrontArt({ k, zoom = false, small = false }: { k: Door; zoom?: boolean; small?: boolean }) {
  const z = `transition-transform duration-[1200ms] ease-out-expo ${zoom ? 'scale-[1.06]' : 'scale-100'}`
  if (k === 'ed') return (
    <span className="pointer-events-none absolute inset-0 overflow-hidden" style={{ background: ART_BG.ed }} aria-hidden="true">
      <img src={small ? 'assets/img/ed-desk-m.webp' : 'assets/img/ed-desk.webp'} srcSet={small ? undefined : 'assets/img/ed-desk-m.webp 1000w, assets/img/ed-desk.webp 2000w'} sizes="(min-width: 1024px) 40vw, 100vw" alt="" loading="lazy" className={`absolute inset-0 size-full object-cover ${z}`} style={{ objectPosition: '46% 30%' }} />
    </span>
  )
  if (k === 'bx') return <span className={`pointer-events-none absolute inset-0 ${z}`}><BoxArt logo={small ? 'w-[70%]' : 'w-[46%] max-w-[260px]'} /></span>
  const img = k === 'tc' ? 'tec' : 'pres'
  return (
    <span className="pointer-events-none absolute inset-0 overflow-hidden" style={{ background: ART_BG[k] }} aria-hidden="true">
      <img src={`assets/front/${img}${small ? '-m' : ''}.webp`} srcSet={small ? undefined : `assets/front/${img}-m.webp 700w, assets/front/${img}.webp 1254w`} sizes="(min-width: 1024px) 40vw, 100vw" alt="" loading="lazy" className={`absolute left-1/2 top-1/2 h-[112%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2 ${z}`} />
    </span>
  )
}

// Cartão grande de uma frente, na seção Soluções da início
export function SolutionCard({ f, i, rec }: { f: Front; i: number; rec?: boolean }) {
  return (
    <motion.div initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: true, margin: '-8%' }} transition={{ duration: 0.9, ease: EASE, delay: (i % 2) * 0.08 }}>
      <Spot className="rounded-[30px]" color={f.k === 'bx' ? '#F9DB5B' : f.k === 'pr' ? '#F08A9B' : 'var(--acc)'}>
        <a href={href(f.r)} className="group flex h-full flex-col overflow-hidden rounded-[30px] border border-line bg-card">
          <span className="relative block aspect-[16/10] overflow-hidden">
            <FrontArt k={f.k} />
            <span className="absolute inset-0 transition-colors duration-500 group-hover:bg-black/[.04]" />
            {rec && <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1.5 text-[12.5px] font-medium text-[#15122B] backdrop-blur">Indicada pelo seu Raio-X</span>}
          </span>
          <span className="flex flex-1 flex-col p-7 md:p-8">
            <span className="flex items-start justify-between gap-4">
              <span>
                <span className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-mut">0{i + 1} · {f.tag}</span>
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
