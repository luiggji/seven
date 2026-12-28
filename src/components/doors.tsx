import type { CSSProperties } from 'react'
import type { Door } from '@/data/quiz'

// Cada porta com a identidade da própria marca e uma imagem real
export type DoorInfo = { k: Door; n: string; label: string; title: string; d: string; items: string[]; cta: string; href: string; bg: string; ink: string; btn: string; btnInk: string; img?: string; tint: string; titleStyle?: CSSProperties; anchor: string }
export const DOORS: Record<Door, DoorInfo> = {
  ed: { k: 'ed', n: 'Educação', label: 'Educação · Ellen Conrado', title: 'Quero desenvolver meu escritório', d: 'Mentoria, Caixa Forte e cursos com quem viveu a gestão de um escritório por dentro.', items: ['Mentoria Virada Estratégica', 'Caixa Forte', 'Cursos rápidos'], cta: 'Ver educação', href: '#educacao', anchor: '#educacao',
    bg: '#F6ECE2', ink: '#3A1422', btn: '#3A1422', btnInk: '#FAF5EE', img: 'assets/img/ed-book-m.webp', tint: 'linear-gradient(180deg, rgba(58,20,34,.10) 0%, rgba(58,20,34,.86) 100%)', titleStyle: { fontFamily: 'var(--font-ellen)', fontStyle: 'italic', fontWeight: 500 } },
  bx: { k: 'bx', n: '7Box', label: 'Software jurídico · 7Box', title: 'Quero organizar minha advocacia', d: 'Processos, prazos, clientes e financeiro num só painel. Nasceu para quem advoga por famílias.', items: ['Casos e processos', 'Financeiro', 'Centro de Inteligência'], cta: 'Ver o 7Box', href: '#setebox', anchor: '#setebox',
    bg: '#120B33', ink: '#FFFFFF', btn: '#F9DB5B', btnInk: '#120B33', img: 'assets/img/ed-desk-m.webp', tint: 'linear-gradient(180deg, rgba(18,11,51,.35) 0%, rgba(18,11,51,.94) 100%)' },
  tc: { k: 'tc', n: 'Tecnologia', label: 'Tecnologia · Luiggi', title: 'Quero automatizar minha rotina', d: 'Estagiários de IA no padrão do seu escritório, agendamento, automações e aplicativos sob medida.', items: ['Estagiários de IA', 'Agendamento e automações', 'Aplicativos'], cta: 'Ver tecnologia', href: '#tecnologia', anchor: '#tecnologia',
    bg: '#0E1838', ink: '#E9EDFF', btn: '#E9EDFF', btnInk: '#0E1838', tint: 'linear-gradient(180deg, rgba(14,24,56,0) 30%, rgba(14,24,56,.95) 100%)' },
  pr: { k: 'pr', n: 'Presença digital', label: 'Presença digital', title: 'Quero ser encontrado', d: 'Perfil da Empresa no Google, sites, landing pages, identidade visual e campanhas.', items: ['Google', 'Sites e landing pages', 'Tráfego pago'], cta: 'Ver presença digital', href: '#presenca', anchor: '#presenca',
    bg: '#FBE6EC', ink: '#FFFFFF', btn: '#FFFFFF', btnInk: '#4A1028', img: 'assets/img/ed-phone-m.webp', tint: 'linear-gradient(180deg, rgba(74,16,40,.10) 0%, rgba(74,16,40,.88) 100%)' },
}
export const ORDER: Door[] = ['ed', 'bx', 'tc', 'pr']
