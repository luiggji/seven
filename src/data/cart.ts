import { useSyncExternalStore } from 'react'
import { PK, type Item } from '@/data/catalog'
export type { Item }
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
  add(id: string, areas?: string[]) {
    const p = PK[id]; if (!p) return
    // Google + landing já inclui os dois: entra no lugar deles, e eles não entram de novo por cima do combo
    const has = (k: string) => st.items.some(x => x.id === k)
    let items = st.items
    if (p.ia) items = [...items.filter(x => x.id !== 'ia'), { id, areas: areas || [] }]
    else if ((id === 'google' || id === 'landing') && has('combo')) items = st.items
    else if (id === 'combo') items = [...items.filter(x => x.id !== 'google' && x.id !== 'landing' && x.id !== 'combo'), { id }]
    else if (!has(id)) items = [...items, { id }]
    set({ items }); track('add_to_cart', { item: id }); if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('seven:added', { detail: id })) },
  del(id: string) { set({ items: st.items.filter(x => x.id !== id) }); track('remove_from_cart', { item: id }) },
  open(v = true) { set({ open: v }) },
  coupon(c: string) { set({ cup: c.trim().toUpperCase() }) },
  clear() { set({ items: [], cup: '' }) },
  has: (id: string) => st.items.some(x => x.id === id),
}
const EMPTY: State = { items: [], open: false, cup: '' }
export const useCart = () => useSyncExternalStore(f => { subs.add(f); return () => subs.delete(f) }, () => st, () => EMPTY)

export { itP, itM, itT, itName, totals } from '@/data/catalog'

// Checkout da Stripe. No site no ar, VITE_CHECKOUT_URL aponta para a função que cria a sessão (ex.: /api/checkout);
// sem ela, como nesta prévia, o pedido roda em modo de teste e nada é cobrado.
export const CHECKOUT_URL = (import.meta.env.VITE_CHECKOUT_URL as string | undefined) || ''
export type Cliente = { nome: string; email: string; whats: string; escritorio?: string }
export async function checkout(c: Cliente): Promise<{ url?: string; test?: boolean; error?: string }> {
  // guarda o pedido para a volta do pagamento mostrar o que foi contratado e o que vamos precisar
  try { localStorage.setItem('seven-pedido-pago', JSON.stringify({ items: st.items, c, at: Date.now() })) } catch { /* sem armazenamento */ }
  if (!CHECKOUT_URL) return { test: true }
  try {
    const r = await fetch(CHECKOUT_URL, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ items: st.items, cup: st.cup, cliente: c }) })
    const j = await r.json().catch(() => ({}))
    if (!r.ok || !j.url) return { error: j.error || 'Não foi possível abrir o pagamento agora. Tente de novo em instantes.' }
    return { url: j.url }
  } catch { return { error: 'Sem conexão com o pagamento. Confira a internet e tente de novo.' } }
}
export { track }
