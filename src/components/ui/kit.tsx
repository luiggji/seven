import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { cn } from '@/components/ui/lib'

export const EASE = [0.16, 1, 0.3, 1] as const
// Entrada das seções: sobe, aparece e desfoca para nítido (Blur Fade, Magic UI)
export const reveal = (d = 0) => ({ initial: { opacity: 0, y: 22, filter: 'blur(8px)' }, whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' }, viewport: { once: true, margin: '-8%' }, transition: { duration: 0.9, ease: EASE, delay: d } })

export function SH({ k, title, lead, className, id }: { k: string; title: ReactNode; lead?: ReactNode; className?: string; id?: string }) {
  return (
    <div className={cn('grid gap-6 md:grid-cols-[1fr_minmax(0,420px)] md:items-end', className)}>
      <div>
        <motion.p {...reveal()} className="eyebrow">{k}</motion.p>
        <motion.h2 {...reveal(0.05)} id={id} className="mt-4 max-w-[18ch] text-[clamp(34px,4.6vw,64px)] font-medium leading-[1.02] tracking-[-0.04em] text-ink">{title}</motion.h2>
      </div>
      {lead && <motion.p {...reveal(0.12)} className="text-[17px] leading-relaxed text-ink2">{lead}</motion.p>}
    </div>
  )
}

export function Btn({ children, href, onClick, variant = 'ink', className, target, ...rest }: { children: ReactNode; href?: string; onClick?: () => void; variant?: 'ink' | 'ghost' | 'acc'; className?: string; target?: string; 'aria-label'?: string }) {
  const cls = cn('group inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium transition-[transform,background-color,border-color,opacity] duration-300 active:scale-[.97]',
    variant === 'ink' && 'btn-ink hover:opacity-90', variant === 'ghost' && 'border border-line2 text-ink hover:bg-card', variant === 'acc' && 'bg-acc text-onacc hover:opacity-90', className)
  if (href) return <a href={href} target={target} rel={target ? 'noopener' : undefined} className={cls} onClick={onClick} {...rest}>{children}</a>
  return <button type="button" className={cls} onClick={onClick} {...rest}>{children}</button>
}

// tom da seção (V19): o site é sempre escuro; "claro" vira uma ilha lavanda com cantos redondos e "azul" ganha o
// degradê do preto para o azul-marinho. Sem tom, o fundo da página.
export type Tom = 'claro' | 'azul'
export const tomProps = (tone?: Tom) => ({ 'data-mode': tone === 'claro' ? 'light' as const : undefined, 'data-tom': tone })
export const Section = ({ id, children, className, label, tone }: { id?: string; children: ReactNode; className?: string; label?: string; tone?: Tom }) => (
  <section id={id} aria-label={label} {...tomProps(tone)} className={cn('relative px-5 py-20 md:px-10 md:py-28', className)}><div className="mx-auto max-w-[1240px]">{children}</div></section>
)
