import { useSyncExternalStore } from 'react'
import { CUPONS, PK, iaFull, iaMo, lp } from '@/data/catalog'

export type Item = { id: string; areas?: string[] }
type State = { items: Item[]; open: boolean; cup: string }
let st: State = { items: [], open: false, cup: '' }
if (typeof window !== 'undefined') {
  try { const s = JSON.parse(localStorage.getItem('seven-pedido') || 'null'); if (s && Array.isArray(s.items)) st.items = s.items.filter((x: Item) => x && PK[x.id]) } catch { /* sem armazenamento */ }
}
const subs = new Set<() => void>()
const emit = () => { try { localStorage.setItem('seven-pedido', JSON.stringify({ items: st.items })) } catch { /* sem armazenamento */ } subs.forEach(f => f()) }
const set = (p: Partial<State>) => { st = { ...st, ...p }; emit() }
const track = (event: string, p: Record<string, unknown> = {}) => { const w = window as unknown as { dataLayer?: unknown[] }; (w.dataLayer = w.dataLayer || []).push({ event, ...p }) }

export const cart = {
  add(id: string, areas?: string[]) { const p = PK[id]; if (!p) return; const items = p.ia ? [...st.items.filter(x => x.id !== 'ia'), { id, areas: areas || [] }] : st.items.some(x => x.id === id) ? st.items : [...st.items, { id }]; set({ items }); track('add_to_cart', { item: id }); if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('seven:added', { detail: id })) },
  del(id: string) { set({ items: st.items.filter(x => x.id !== id) }); track('remove_from_cart', { item: id }) },
  open(v = true) { set({ open: v }) },
  coupon(c: string) { set({ cup: c.trim().toUpperCase() }) },
  clear() { set({ items: [], cup: '' }) },
  has: (id: string) => st.items.some(x => x.id === id),
}
const EMPTY: State = { items: [], open: false, cup: '' }
export const useCart = () => useSyncExternalStore(f => { subs.add(f); return () => subs.delete(f) }, () => st, () => EMPTY)

const iaN = (x: Item) => Math.max(1, (x.areas || []).length)
export const itP = (x: Item) => (PK[x.id].ia ? iaFull(iaN(x)) : PK[x.id].p)
export const itM = (x: Item) => (PK[x.id].ia ? iaMo(iaN(x)) : PK[x.id].m || 0)
export const itT = (x: Item) => (PK[x.id].nol ? itP(x) : lp(itP(x)))
export const itName = (x: Item) => (PK[x.id].ia ? `${PK[x.id].n} · ${iaN(x)} ${iaN(x) > 1 ? 'áreas' : 'área'}` : PK[x.id].bn || PK[x.id].n)
export function totals(items: Item[], cup: string) {
  const full = items.reduce((a, x) => a + itP(x), 0), lan = items.reduce((a, x) => a + itT(x), 0), m = items.reduce((a, x) => a + itM(x), 0)
  let pay = lan, by: '' | 'lanc' | 'cup' = lan < full ? 'lanc' : ''
  const c = CUPONS[cup]
  if (c && (!c.ate || Date.now() <= new Date(c.ate).getTime())) { const cv = items.reduce((a, x) => a + (PK[x.id].nol ? itP(x) : Math.floor((itP(x) * (100 - c.pct)) / 100)), 0); if (cv < pay) { pay = cv; by = 'cup' } }
  return { full, lan, pay, m, by, n: items.length, cupOk: !!c }
}
export { track }
