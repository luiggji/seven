import type { DoorInfo } from '@/components/doors'
import { Heatmap } from '@/components/Heatmap'

// Fundo de cada porta: foto real com o tom da marca, ou o gráfico real do GitHub na porta de Tecnologia
export function DoorArt({ d, zoom = false }: { d: DoorInfo; zoom?: boolean }) {
  return (
    <span className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {d.img ? (
        <img src={d.img} alt="" loading="lazy" className={`absolute inset-0 size-full object-cover transition-transform duration-[1400ms] ease-out-expo ${zoom ? 'scale-[1.06]' : 'scale-100'}`} style={{ objectPosition: d.k === 'pr' ? '62% 40%' : d.k === 'bx' ? '58% 35%' : '70% 50%' }} />
      ) : (
        <Heatmap className="absolute right-0 top-[16%] h-[30%] w-full opacity-90" fit="xMaxYMid slice" animate={false} />
      )}
      <span className="absolute inset-0" style={{ background: d.tint }} />
      {d.k === 'bx' && <img src="assets/7box-logo.svg" alt="" className="absolute right-6 top-6 h-6 w-auto" />}
    </span>
  )
}
