import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { BoxVideo, Minuta, SearchMap } from '@/components/visuals'
import { EASE } from '@/components/ui/kit'
import { href, type Route } from '@/lib/router'
import type { Door } from '@/data/quiz'

export type Front = { k: Door; r: Route; n: string; tag: string; line: string; cta: string }
export const FRONTS: Front[] = [
  { k: 'ed', r: 'educacao', n: 'Educação', tag: 'Com Ellen Conrado', line: 'Mentoria, Caixa Forte e cursos de gestão para advogados.', cta: 'Conhecer a educação' },
  { k: 'bx', r: '7box', n: '7Box', tag: 'Software jurídico', line: 'Processos, prazos, clientes e financeiro num só painel.', cta: 'Conhecer o 7Box' },
  { k: 'tc', r: 'tecnologia', n: 'Tecnologia', tag: 'Estagiários de IA', line: 'Minutas no padrão do seu escritório, agenda e automações.', cta: 'Conhecer a tecnologia' },
  { k: 'pr', r: 'presenca', n: 'Presença digital', tag: 'Google, sites e marca', line: 'Para quem procura advogado encontrar você.', cta: 'Conhecer a presença digital' },
]
export const FR_BY = Object.fromEntries(FRONTS.map(f => [f.k, f])) as Record<Door, Front>

// O fundo de cada frente: foto só na Educação (a parte da Ellen); 7Box com o vídeo da própria landing;
// Tecnologia com uma minuta sendo escrita; Presença com a busca e o mapa
export function FrontArt({ k, compact = false, zoom = false }: { k: Door; compact?: boolean; zoom?: boolean }) {
  const z = `transition-transform duration-[1200ms] ease-out-expo ${zoom ? 'scale-[1.05]' : 'scale-100'}`
  if (k === 'ed') return (
    <span className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <img src="assets/img/ed-reading-m.webp" alt="" loading="lazy" className={`absolute inset-0 size-full object-cover ${z}`} style={{ objectPosition: '50% 24%' }} />
      <span className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(42,14,22,.05) 30%, rgba(42,14,22,.82) 100%)' }} />
    </span>
  )
  if (k === 'bx') return (
    <span className="pointer-events-none absolute inset-0" aria-hidden="true">
      <span className={`absolute inset-0 ${z}`}><BoxVideo dim={0.2} /></span>
      <img src="assets/7box-logo.svg" alt="" className="absolute left-1/2 top-[42%] w-[44%] max-w-[200px] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_8px_30px_rgba(0,0,0,.5)]" />
    </span>
  )
  if (k === 'tc') return (
    <span className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0E1838]" aria-hidden="true">
      <span className="absolute inset-0 opacity-60" style={{ backgroundImage: 'linear-gradient(rgba(143,166,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(143,166,255,.08) 1px, transparent 1px)', backgroundSize: '28px 28px', maskImage: 'radial-gradient(circle at 50% 40%, #000, transparent 75%)' }} />
      <span className={`absolute left-[14%] right-[14%] top-[10%] ${z}`} style={{ height: compact ? '72%' : '70%' }}><Minuta compact className="h-full" /></span>
      <span className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 45%, rgba(14,24,56,.92) 88%)' }} />
    </span>
  )
  return (
    <span className="pointer-events-none absolute inset-0" aria-hidden="true">
      <span className={`absolute inset-0 ${z}`}><SearchMap compact className="size-full" /></span>
      <span className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 45%, rgba(20,18,40,.78) 100%)' }} />
    </span>
  )
}

export function FrontTile({ f, rec, hi, className = '', delay = 0 }: { f: Front; rec?: boolean; hi?: boolean; className?: string; delay?: number }) {
  return (
    <motion.a href={href(f.r)} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '60px' }} transition={{ duration: 0.8, ease: EASE, delay }}
      className={`group relative isolate flex flex-col overflow-hidden rounded-[24px] p-4 text-white transition-[box-shadow] duration-500 md:p-5 ${className}`}
      style={{ boxShadow: hi ? '0 0 0 2px var(--acc), 0 24px 60px -30px rgba(0,0,0,.5)' : '0 24px 60px -30px rgba(0,0,0,.35)' }}>
      <span className="absolute inset-0 -z-10"><FrontArt k={f.k} compact /></span>
      <span className="flex items-start justify-between gap-2">
        <span className={`rounded-full bg-black/25 px-2.5 py-1 text-[11.5px] font-medium backdrop-blur-md ${rec ? '' : 'max-sm:invisible'}`}>{rec ? 'Indicada' : f.tag}</span>
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-[#15122B] transition-transform duration-500 ease-out-expo group-hover:rotate-45"><ArrowUpRight className="size-4" /></span>
      </span>
      <span className="mt-auto">
        <span className="block text-[20px] font-medium leading-tight tracking-[-0.02em] md:text-[24px]" style={f.k === 'ed' ? { fontFamily: 'var(--font-ellen)', fontStyle: 'italic' } : undefined}>{f.n}</span>
        <span className="mt-1 hidden max-w-[30ch] text-[13.5px] leading-snug text-white/80 md:block">{f.line}</span>
      </span>
    </motion.a>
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
          {FRONTS.filter(f => f.k !== current).map((f, j) => <FrontTile key={f.k} f={f} className="h-[300px]" delay={j * 0.05} />)}
        </div>
      </div>
    </section>
  )
}
