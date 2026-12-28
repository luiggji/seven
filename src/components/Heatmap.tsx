import { motion } from 'motion/react'
import { GH_LEVELS } from '@/data/github'

// Gráfico real de contribuições do GitHub do Luiggi (dados lidos do perfil público)
const C = ['rgba(233,237,255,.07)', '#2B3F8F', '#3E5BD0', '#6D8BFF', '#B7C6FF']
export function Heatmap({ className = '', cell = 9, gap = 3, animate = true, fit }: { className?: string; cell?: number; gap?: number; animate?: boolean; fit?: string }) {
  const lv = GH_LEVELS.split('').map(Number)
  const cols = Math.ceil(lv.length / 7)
  return (
    <svg viewBox={`0 0 ${cols * (cell + gap)} ${7 * (cell + gap)}`} preserveAspectRatio={fit} className={className} role="img" aria-label="Contribuições do Luiggi no GitHub nos últimos 12 meses">
      {lv.map((l, i) => (
        <motion.rect key={i} x={Math.floor(i / 7) * (cell + gap)} y={(i % 7) * (cell + gap)} width={cell} height={cell} rx={2} fill={C[l] || C[0]}
          initial={animate ? { opacity: 0 } : false} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: Math.floor(i / 7) * 0.012 }} />
      ))}
    </svg>
  )
}
