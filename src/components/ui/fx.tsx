import { useRef, type ReactNode } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'motion/react'
import { EASE } from '@/components/ui/kit'
import { cn } from '@/components/ui/lib'

// Título que entra palavra por palavra, do desfocado para o nítido (Text Animate, Magic UI)
export function Words({ text, className, delay = 0, step = 0.06, as: Tag = 'span' }: { text: string; className?: string; delay?: number; step?: number; as?: 'span' | 'div' }) {
  const M = Tag === 'div' ? motion.div : motion.span
  return (
    <M className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span className="inline-block" initial={{ y: '70%', opacity: 0, filter: 'blur(10px)' }} animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }} transition={{ duration: 0.9, ease: EASE, delay: delay + i * step }}>{w}</motion.span>
          {'\u00a0'}
        </span>
      ))}
    </M>
  )
}

// Cartão com luz que segue o cursor na borda e por dentro (Magic Card, Magic UI)
export function Spot({ children, className, color = 'var(--acc)', size = 340, style }: { children: ReactNode; className?: string; color?: string; size?: number; style?: React.CSSProperties }) {
  const x = useMotionValue(-999), y = useMotionValue(-999)
  const border = useMotionTemplate`radial-gradient(${size}px circle at ${x}px ${y}px, ${color}, transparent 70%)`
  const glow = useMotionTemplate`radial-gradient(${size}px circle at ${x}px ${y}px, color-mix(in srgb, ${color} 12%, transparent), transparent 70%)`
  return (
    <div className={cn('group/spot relative isolate', className)} style={style}
      onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); x.set(e.clientX - r.left); y.set(e.clientY - r.top) }}
      onPointerLeave={() => { x.set(-999); y.set(-999) }}>
      <motion.span aria-hidden="true" className="pointer-events-none absolute -inset-px -z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100" style={{ background: border, WebkitMask: 'linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)', padding: 1 }} />
      <motion.span aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100" style={{ background: glow }} />
      {children}
    </div>
  )
}

// Feixe de luz correndo pela borda (Border Beam, Magic UI)
export function Beam({ size = 120, duration = 7, from = 'var(--acc)', to = '#F9DB5B', width = 1.5, delay = 0 }: { size?: number; duration?: number; from?: string; to?: string; width?: number; delay?: number }) {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]" style={{ border: `${width}px solid transparent`, WebkitMask: 'linear-gradient(transparent, transparent) padding-box, linear-gradient(#000, #000) border-box', WebkitMaskComposite: 'source-in', maskComposite: 'intersect' }}>
      <motion.span className="absolute aspect-square" style={{ width: size, offsetPath: `rect(0 auto auto 0 round ${size}px)`, background: `linear-gradient(to left, ${from}, ${to}, transparent)` } as React.CSSProperties}
        initial={{ offsetDistance: '0%' }} animate={{ offsetDistance: ['0%', '100%'] }} transition={{ repeat: Infinity, ease: 'linear', duration, delay: -delay }} />
    </span>
  )
}

// Imagem que inclina com o mouse e flutua devagar
export function Tilt({ children, className, max = 10, float = true }: { children: ReactNode; className?: string; max?: number; float?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0), my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [max, -max]), { stiffness: 140, damping: 18 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-max, max]), { stiffness: 140, damping: 18 })
  return (
    <div ref={ref} className={cn('[perspective:1200px]', className)}
      onPointerMove={e => { const r = ref.current!.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5) }}
      onPointerLeave={() => { mx.set(0); my.set(0) }}>
      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }} className="size-full">
        <motion.div className="size-full" animate={float ? { y: [0, -14, 0] } : undefined} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>{children}</motion.div>
      </motion.div>
    </div>
  )
}

// Ondas que saem de um ponto (Ripple, Magic UI)
export function Rings({ className, color = 'rgba(255,255,255,.7)', n = 4 }: { className?: string; color?: string; n?: number }) {
  return (
    <span aria-hidden="true" className={cn('pointer-events-none absolute', className)}>
      {Array.from({ length: n }).map((_, i) => (
        <motion.span key={i} className="absolute left-1/2 top-1/2 rounded-[50%] border" style={{ borderColor: color, width: '100%', height: '34%', x: '-50%', y: '-50%' }}
          initial={{ scale: 0.25, opacity: 0 }} animate={{ scale: [0.25, 1.15], opacity: [0, 0.9, 0] }} transition={{ duration: 4.2, repeat: Infinity, delay: i * 1.05, ease: 'easeOut' }} />
      ))}
    </span>
  )
}
