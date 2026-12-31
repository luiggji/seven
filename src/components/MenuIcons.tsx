import { useId } from 'react'
// Ícones próprios de cada item do menu Soluções, desenhados para cada frente (nada de ícone genérico).
// Cada frente tem o seu azulejo: Educação em vinho e rosado, 7Box no roxo do 7Box, com o lilás e o amarelo da marca,
// Tecnologia em violeta e Presença em tinta com lilás.
import type { ReactNode } from 'react'
import type { Door } from '@/data/quiz'

export const TILE: Record<Door, { bg: string; ink: string; acc: string; hot: string }> = {
  ed: { bg: 'linear-gradient(145deg, #3A2129, #1E1216)', ink: '#F4E4DC', acc: '#E8B9A6', hot: '#F0CDBE' },
  bx: { bg: 'linear-gradient(145deg, #3B2B92, #130C33)', ink: '#E9ECF8', acc: '#C6A1F8', hot: '#F9DB5B' },
  tc: { bg: 'linear-gradient(145deg, #2E2468, #15102F)', ink: '#ECE7FF', acc: '#B9A3FF', hot: '#E6DCFF' },
  pr: { bg: 'linear-gradient(145deg, #231D45, #0F0C1E)', ink: '#E9E6FA', acc: '#9C8CFF', hot: '#C9BEFF' },
}

const G = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" className="size-[20px]" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
)

// o 7 do 7Box em miniatura: a barra amarela e a peça lilás
export const BoxMark = ({ className = 'size-[20px]' }: { className?: string }) => (
  <svg viewBox="48 39 1408 1202" className={className} aria-hidden="true">
    <path fill="#F9DB5B" d="M1412,123L1394,88L90,88L357,494L478,476L429,287L1089,287L679,1026L777,1199Z" />
    <path fill="#C6A1F8" d="M819,447L626,447L477,689L572,878Z" />
  </svg>
)

type Paint = { ink: string; acc: string; hot: string }
export const GLYPH: Record<string, (p: Paint) => ReactNode> = {
  // Educação
  mentoria: ({ ink, acc }) => <G><circle cx="8.5" cy="8" r="2.6" stroke={ink} /><path d="M3.8 18.5c.6-3 2.5-4.6 4.7-4.6s4.1 1.6 4.7 4.6" stroke={ink} /><circle cx="16.6" cy="9.4" r="2.1" stroke={acc} /><path d="M14.6 14.4c.6-.3 1.3-.4 2-.4 1.9 0 3.4 1.4 3.8 4.2" stroke={acc} /></G>,
  caixaforte: ({ ink, acc }) => <G><rect x="3.5" y="4.5" width="17" height="14" rx="2.4" stroke={ink} /><circle cx="12" cy="11.5" r="3.4" stroke={acc} /><path d="M12 9.6v1.9l1.3 1" stroke={acc} /><path d="M6 18.5v1.5M18 18.5v1.5" stroke={ink} /></G>,
  consulta: ({ ink, acc }) => <G><path d="M4 6.8C4 5.3 5.2 4 6.8 4h10.4C18.8 4 20 5.3 20 6.8v6.4c0 1.5-1.2 2.8-2.8 2.8H11l-4.2 3.6V16h0C5.2 16 4 14.7 4 13.2z" stroke={ink} /><path d="M8.6 10.2l2.2 2.2 4.6-4.6" stroke={acc} /></G>,
  google: ({ ink, acc }) => <G><rect x="3" y="4" width="18" height="6.5" rx="3.25" stroke={ink} /><circle cx="7" cy="7.25" r="1.4" stroke={acc} /><path d="M10 7.25h7" stroke={ink} /><path d="M12 20.5s-4-3.4-4-6.3a4 4 0 0 1 8 0c0 2.9-4 6.3-4 6.3z" stroke={acc} /><circle cx="12" cy="14.2" r="1.2" fill={acc} /></G>,
  gratis: ({ ink, acc }) => <G><rect x="3.5" y="5" width="17" height="12" rx="2.4" stroke={ink} /><path d="M10.4 8.6v4.8l4-2.4z" fill={acc} stroke={acc} strokeWidth="1.2" /><path d="M8 20h8" stroke={ink} /></G>,
  // 7Box
  box7: () => <BoxMark />,
  planos: ({ ink, acc, hot }) => <G><rect x="4" y="13" width="3.6" height="7" rx="1" stroke={ink} /><rect x="10.2" y="9" width="3.6" height="11" rx="1" stroke={ink} /><rect x="16.4" y="4.5" width="3.6" height="15.5" rx="1" stroke={acc} /><path d="M16.4 8.5h3.6" stroke={hot} /></G>,
  teste: ({ ink, acc, hot }) => <G><rect x="3.5" y="5" width="17" height="15" rx="2.6" stroke={ink} /><path d="M3.5 9.5h17M8 3v3.5M16 3v3.5" stroke={ink} /><path d="M9 13h1.5v4.5M13.2 13h2.8l-1.6 4.5" stroke={acc} /><circle cx="18.6" cy="5" r="1.3" fill={hot} stroke="none" /></G>,
  cliente: ({ ink, acc }) => <G><path d="M14 4h3.6A2.4 2.4 0 0 1 20 6.4v11.2a2.4 2.4 0 0 1-2.4 2.4H14" stroke={ink} /><path d="M4 12h10.5M11 8.5l3.5 3.5-3.5 3.5" stroke={acc} /></G>,
  // Tecnologia
  estagiario: ({ ink, acc, hot }) => <G><path d="M6.5 3.5h7.8l3.7 3.7v13.3h-11.5z" stroke={ink} /><path d="M14.2 3.5v3.8h3.8" stroke={ink} /><path d="M9 11.5h6M9 14.5h4.5" stroke={acc} /><path d="M8.6 6.6l1.1-1.2 2.6-.2-.8.9z" fill={hot} stroke="none" /><path d="M16.8 15.6l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6z" fill={acc} stroke="none" /></G>,
  automacao: ({ ink, acc }) => <G><rect x="3" y="4" width="6" height="5" rx="1.6" stroke={ink} /><rect x="15" y="4" width="6" height="5" rx="1.6" stroke={ink} /><rect x="9" y="15" width="6" height="5" rx="1.6" stroke={acc} /><path d="M6 9v2.5c0 1 .8 1.8 1.8 1.8h8.4c1 0 1.8-.8 1.8-1.8V9M12 13.3V15" stroke={acc} /></G>,
  app: ({ ink, acc }) => <G><rect x="6.5" y="2.8" width="11" height="18.4" rx="2.8" stroke={ink} /><path d="M10.6 5.4h2.8" stroke={ink} /><path d="M9.2 12.2l1.9 1.9 3.8-3.9" stroke={acc} /><path d="M9.5 17.2h5" stroke={acc} /></G>,
  como: ({ ink, acc }) => <G><rect x="3" y="6" width="6.5" height="9" rx="1.4" stroke={ink} /><rect x="14.5" y="9" width="6.5" height="9" rx="1.4" stroke={acc} /><path d="M9.5 10.5h2.2c1 0 1.8.8 1.8 1.8v1.2h1" stroke={acc} /><path d="M12.8 12l1.6 1.5-1.6 1.5" stroke={acc} /></G>,
  // Presença
  perfil: ({ ink, acc }) => <G><path d="M4 9.2l1.4-4.7h13.2L20 9.2" stroke={ink} /><path d="M4 9.2c0 1.3 1 2.3 2.3 2.3s2.3-1 2.3-2.3c0 1.3 1 2.3 2.3 2.3h.2c1.3 0 2.3-1 2.3-2.3 0 1.3 1 2.3 2.3 2.3S20 10.5 20 9.2" stroke={ink} /><path d="M5.5 11.5v8h13v-8" stroke={ink} /><path d="M12 18.6s-2.4-2-2.4-3.8a2.4 2.4 0 0 1 4.8 0c0 1.8-2.4 3.8-2.4 3.8z" fill={acc} stroke="none" /></G>,
  landing: ({ ink, acc }) => <G><rect x="3" y="4.5" width="18" height="15" rx="2.4" stroke={ink} /><path d="M3 8.5h18" stroke={ink} /><circle cx="5.6" cy="6.5" r=".6" fill={ink} stroke="none" /><path d="M6.5 12h6M6.5 15h4" stroke={acc} /><rect x="14.5" y="11.5" width="4" height="4.5" rx="1" stroke={acc} /></G>,
  site: ({ ink, acc }) => <G><rect x="3" y="4.5" width="18" height="15" rx="2.4" stroke={ink} /><path d="M3 8.5h18M9 8.5v11" stroke={ink} /><path d="M11.5 11.5h6.5M11.5 14.5h4.5M5 11.5h2M5 14h2" stroke={acc} /></G>,
  marca: ({ ink, acc }) => <G><path d="M12 3.5l6.2 6.2-6.2 10.8L5.8 9.7z" stroke={ink} /><circle cx="12" cy="10.6" r="1.6" stroke={acc} /><path d="M12 12.2v8.3" stroke={acc} /></G>,
  caminho: ({ ink, acc }) => <G><circle cx="9.5" cy="9.5" r="5" stroke={ink} /><path d="M13.2 13.2l3.8 3.8" stroke={ink} /><path d="M17 17c1.6 0 3 .9 3 2.5h-5.5" stroke={acc} /><path d="M7.6 9.5h3.8M9.5 7.6v3.8" stroke={acc} /></G>,
  // frentes (coluna da esquerda)
  ed: ({ ink, acc }) => <G><path d="M2.8 9.2L12 4.8l9.2 4.4L12 13.6z" stroke={ink} /><path d="M6.5 11v4.6c1.4 1.3 3.4 2 5.5 2s4.1-.7 5.5-2V11" stroke={acc} /><path d="M21.2 9.2v5" stroke={acc} /></G>,
  tc: ({ ink, acc }) => <G><rect x="6" y="6" width="12" height="12" rx="2.2" stroke={ink} /><rect x="9.3" y="9.3" width="5.4" height="5.4" rx="1" stroke={acc} /><path d="M9.5 3v3M14.5 3v3M9.5 18v3M14.5 18v3M3 9.5h3M3 14.5h3M18 9.5h3M18 14.5h3" stroke={ink} /></G>,
  pr: ({ ink, acc }) => <G><path d="M12 21s-6.5-5.4-6.5-10.4a6.5 6.5 0 0 1 13 0C18.5 15.6 12 21 12 21z" stroke={ink} /><circle cx="12" cy="10.4" r="2.4" fill={acc} stroke="none" /></G>,
}

// as marcas das frentes, para cada uma ser reconhecida de longe: o rosto da Ellen na Educação, o 7 do 7Box,
// um chip com o símbolo da Seven na Tecnologia e o alfinete do mapa na Presença
// o pino da Presença: id do gradiente único por cópia (um id repetido dentro de um menu escondido apagava o ícone)
function PinMark({ big }: { big: boolean }) {
  const id = 'prmk' + useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 24 24" className={big ? 'size-[26px]' : 'size-[21px]'} aria-hidden="true">
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C9BEFF" /><stop offset="1" stopColor="#7C5CFF" /></linearGradient></defs>
      <path d="M12 22s-7-5.8-7-11.2a7 7 0 0 1 14 0C19 16.2 12 22 12 22z" fill={`url(#${id})`} />
      <circle cx="12" cy="10.6" r="2.7" fill="#15102F" />
    </svg>
  )
}
const FRONT_MARK: Record<string, (big: boolean) => ReactNode> = {
  box7: big => <BoxMark className={big ? 'size-[26px]' : 'size-[21px]'} />,
  tc: big => (
    <span className={`relative grid place-items-center ${big ? 'size-[26px]' : 'size-[21px]'}`}>
      <svg viewBox="0 0 24 24" className="absolute inset-0 size-full" fill="none" aria-hidden="true">
        {[8, 12, 16].map(v => <g key={v} stroke="#B9A3FF" strokeWidth="1.4" strokeLinecap="round"><path d={`M${v} 1.5v3M${v} 19.5v3M1.5 ${v}h3M19.5 ${v}h3`} /></g>)}
        <rect x="4.5" y="4.5" width="15" height="15" rx="3" fill="#1A1440" stroke="#B9A3FF" strokeWidth="1.2" />
      </svg>
      <img src="assets/seven-symbol.webp" alt="" className="relative w-[46%]" />
    </span>
  ),
  pr: big => <PinMark big={big} />,
}
export function MenuIcon({ id, k, size = 'md' }: { id: string; k: Door; size?: 'sm' | 'md' }) {
  const t = TILE[k], mark = FRONT_MARK[id], draw = GLYPH[id] ?? GLYPH[k]
  return (
    <span className={`relative grid shrink-0 place-items-center overflow-hidden border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,.08)] ${size === 'sm' ? 'size-8 rounded-[9px]' : 'size-10 rounded-[11px]'}`} style={{ background: t.bg }}>
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1/2" style={{ background: 'linear-gradient(180deg, rgba(255,255,255,.07), transparent)' }} />
      {id === 'ed' ? <img src="assets/ellen-avatar.webp" alt="" className="absolute inset-0 size-full object-cover" /> : <span className="relative grid place-items-center">{mark ? mark(size === 'md') : draw ? draw(t) : null}</span>}
    </span>
  )
}
