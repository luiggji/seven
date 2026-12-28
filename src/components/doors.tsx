import type { CSSProperties, ReactNode } from 'react'
import type { Door } from '@/data/quiz'

// Cada porta tem a identidade da própria marca (não é cor de enfeite: é a casa de cada comunidade)
export const DOORS: Record<Door, { label: string; name: string; bg: string; ink: string; btn: string; btnInk: string; titleStyle?: CSSProperties; art: ReactNode; href: string }> = {
  ed: {
    label: 'Educação · Ellen Conrado', name: 'Ellen Conrado', href: 'https://ellenconrado.com',
    bg: '#F6ECE2', ink: '#3A1422', btn: '#3A1422', btnInk: '#FAF5EE',
    titleStyle: { fontFamily: 'var(--font-ellen)', fontStyle: 'italic', fontWeight: 500 },
    art: <img src="assets/ellen-door.webp" alt="" className="pointer-events-none absolute -bottom-2 right-0 w-[44%] max-w-[220px] select-none" loading="lazy" />,
  },
  bx: {
    label: 'Software jurídico · 7Box', name: '7Box', href: 'https://www.7bx.com.br',
    bg: '#120B33', ink: '#FFFFFF', btn: '#F9DB5B', btnInk: '#120B33',
    art: <img src="assets/7box-logo.svg" alt="" className="pointer-events-none absolute bottom-6 right-6 h-6 w-auto select-none" />,
  },
  tc: {
    label: 'Tecnologia · Luiggi', name: 'Tecnologia', href: '#tecnologia',
    bg: '#0E1838', ink: '#E9EDFF', btn: '#E9EDFF', btnInk: '#0E1838',
    art: <span className="pointer-events-none absolute right-6 top-6 flex items-center gap-2 font-mono text-[11px] opacity-70"><img src="assets/luiggi.webp" alt="" className="size-7 rounded-full" />github.com/LUIGGJI</span>,
  },
  pr: {
    label: 'Presença digital', name: 'Presença digital', href: '#presenca',
    bg: '#FBE6EC', ink: '#4A1028', btn: '#4A1028', btnInk: '#FFFFFF',
    art: <span className="pointer-events-none absolute right-6 top-6 rounded-full border border-[#4A102822] bg-white px-3 py-1.5 font-[Arial,sans-serif] text-[12px] text-[#3C4043]">advogado de família perto de mim</span>,
  },
}
