import { useEffect, useRef, type ReactNode } from 'react'

// O chip da Seven: o "processador" no meio dos diagramas da Tecnologia. Um corpo escuro com o símbolo da Seven,
// pinos nos quatro lados e trilhas gravadas por dentro. Cada pino pode receber um feixe (anchor) e acender quando
// o sinal chega (sync: o mesmo relógio dos feixes, então o pino pisca no instante da chegada).
export type Side = 't' | 'r' | 'b' | 'l'
export type Pin = { side: Side; t: number; on?: boolean; sync?: { at: number; cycle: number } }
const BODY = 30 // metade do corpo, em % do chip

function PinEl({ p, anchor }: { p: Pin; anchor?: (el: HTMLSpanElement | null) => void }) {
  const el = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const e = el.current
    if (!e || !p.sync || !p.on || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const { at, cycle } = p.sync, b = p.side === 't' || p.side === 'b' ? 'translateX(-50%)' : 'translateY(-50%)'
    const a = e.animate([
      { filter: 'brightness(1)', transform: `${b} scale(1)` },
      { filter: 'brightness(2)', transform: `${b} scale(1.3)`, offset: 0.06 },
      { filter: 'brightness(1)', transform: `${b} scale(1)`, offset: 0.3 },
      { filter: 'brightness(1)', transform: `${b} scale(1)` },
    ], { duration: cycle * 1000, iterations: Infinity })
    a.startTime = at * 1000
    return () => a.cancel()
  }, [p.sync?.at, p.sync?.cycle, p.on, p.sync])
  const v = p.side === 't' || p.side === 'b'
  const pos = `${50 + p.t * BODY}%`
  const style: React.CSSProperties = v
    ? { left: pos, [p.side === 't' ? 'top' : 'bottom']: '5%', width: '3.4%', height: `${50 - BODY - 5}%`, transform: 'translateX(-50%)' }
    : { top: pos, [p.side === 'l' ? 'left' : 'right']: '5%', height: '3.4%', width: `${50 - BODY - 5}%`, transform: 'translateY(-50%)' }
  const tip: React.CSSProperties = v ? { left: pos, [p.side === 't' ? 'top' : 'bottom']: '4%' } : { top: pos, [p.side === 'l' ? 'left' : 'right']: '4%' }
  return (
    <>
      <span ref={el} className={`chip-pin absolute rounded-full ${p.on ? 'is-on' : ''}`} style={style} />
      {anchor && <span ref={anchor} aria-hidden="true" className="absolute size-0" style={tip} />}
    </>
  )
}

export function Chip({ pins, anchors, live = false, label, className = '', pulseKey }: { pins: Pin[]; anchors?: ((el: HTMLSpanElement | null) => void)[]; live?: boolean; label?: ReactNode; className?: string; pulseKey?: string | number }) {
  return (
    <div className={`chip relative aspect-square ${live ? 'is-live' : ''} ${className}`}>
      <span aria-hidden="true" className="chip-glow absolute -inset-[16%] rounded-[30%]" />
      {pins.map((p, k) => <PinEl key={`${p.side}${p.t}`} p={p} anchor={anchors?.[k]} />)}
      <div className="chip-body absolute overflow-hidden" style={{ inset: `${50 - BODY}%`, borderRadius: '17%' }}>
        {/* trilhas gravadas no silício */}
        <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 size-full">
          <g className="chip-trace" fill="none" strokeWidth=".7">
            <path d="M0 26 H18 L26 34 H40" /><path d="M0 74 H22 L30 66 H40" /><path d="M100 30 H80 L72 38 H60" /><path d="M100 70 H84 L74 60 H60" />
            <path d="M30 0 V16 L38 24" /><path d="M70 0 V14 L62 22" /><path d="M34 100 V84 L42 76" /><path d="M66 100 V86 L58 78" />
          </g>
          <g className="chip-via">{[[40, 34], [40, 66], [60, 38], [60, 60], [38, 24], [62, 22], [42, 76], [58, 78]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="1.6" />)}</g>
        </svg>
        <span aria-hidden="true" className="chip-sweep absolute inset-y-0 -left-1/2 w-1/2" />
        <span aria-hidden="true" className="absolute left-[11%] top-[11%] size-[6%] rounded-full bg-white/35" />
        <span className="relative grid size-full place-items-center content-center">
          <img src="assets/seven-symbol.webp" alt="" className={`${label ? 'w-[32%]' : 'w-[40%]'} drop-shadow-[0_0_14px_rgba(160,130,255,.55)]`} style={{ filter: 'saturate(1.15) brightness(1.08)' }} />
          {label && <span className="mt-[9%] block text-center text-[12px] font-medium leading-none tracking-[-0.01em] text-white/85">{label}</span>}
        </span>
      </div>
      {pulseKey !== undefined && <span key={String(pulseKey)} aria-hidden="true" className="chip-ripple pointer-events-none absolute" style={{ inset: `${50 - BODY}%`, borderRadius: '17%' }} />}
    </div>
  )
}

// pinos de base: n por lado, espaçados por igual
export const pinsEach = (n: number): Pin[] => (['t', 'r', 'b', 'l'] as Side[]).flatMap(side => Array.from({ length: n }, (_, k) => ({ side, t: n === 1 ? 0 : -0.66 + (k * 1.32) / (n - 1) })))
