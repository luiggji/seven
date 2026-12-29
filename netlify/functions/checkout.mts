// Cria o checkout da Stripe para a sacola da Seven.
// Os preços são recalculados aqui, a partir do catálogo: o valor que vem do navegador nunca é usado.
// Variáveis no painel da Netlify: STRIPE_SECRET_KEY (obrigatória) e STRIPE_PIX=1 quando a Stripe liberar o Pix na conta.
import { AREAS, PK, itM, itName, itPay, type Item } from '../../src/data/catalog'

const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { 'content-type': 'application/json' } })

export default async (req: Request) => {
  if (req.method !== 'POST') return json({ error: 'Use POST.' }, 405)
  const key = process.env.STRIPE_SECRET_KEY
  if (!key) return json({ error: 'O pagamento ainda não foi configurado.' }, 500)
  let body: { items?: Item[]; cup?: string; cliente?: { nome?: string; email?: string; whats?: string; escritorio?: string } }
  try { body = await req.json() } catch { return json({ error: 'Pedido inválido.' }, 400) }

  // só itens do catálogo, sem repetir, e áreas do Estagiário dentro da lista
  const seen = new Set<string>()
  const items = (body.items || []).filter(x => x && PK[x.id] && !seen.has(x.id) && seen.add(x.id)).slice(0, 12)
    .map(x => ({ id: x.id, areas: PK[x.id].ia ? (x.areas || []).filter(a => AREAS.includes(a)).slice(0, AREAS.length) : undefined }))
  if (!items.length) return json({ error: 'A sacola está vazia.' }, 400)
  const c = body.cliente || {}
  const email = String(c.email || '').trim().slice(0, 200)
  if (!/\S+@\S+\.\S+/.test(email)) return json({ error: 'Confira o e-mail.' }, 400)
  const cup = String(body.cup || '').toUpperCase().slice(0, 40)

  const once = items.map(x => itPay(x, cup)), month = items.map(x => itM(x))
  const subscription = month.some(v => v > 0), hasOnce = once.some(v => v > 0)
  const site = process.env.URL || new URL(req.url).origin

  const f = new URLSearchParams()
  f.set('mode', subscription ? 'subscription' : 'payment')
  f.set('locale', 'pt-BR')
  f.set('customer_email', email)
  f.set('success_url', `${site}/?pedido=ok&sid={CHECKOUT_SESSION_ID}#/`)
  f.set('cancel_url', `${site}/?pedido=cancelado#/`)
  // Pix na Stripe do Brasil: por convite e só em pagamento único, nunca em assinatura
  f.append('payment_method_types[]', 'card')
  if (!subscription && process.env.STRIPE_PIX === '1') f.append('payment_method_types[]', 'pix')
  let n = 0
  items.forEach((x, j) => {
    const name = itName(x) + (x.areas?.length ? ` (${x.areas.join(', ')})` : '')
    if (once[j] > 0) {
      f.set(`line_items[${n}][quantity]`, '1'); f.set(`line_items[${n}][price_data][currency]`, 'brl')
      f.set(`line_items[${n}][price_data][unit_amount]`, String(Math.round(once[j] * 100)))
      f.set(`line_items[${n}][price_data][product_data][name]`, name); n++
    }
    if (month[j] > 0) {
      f.set(`line_items[${n}][quantity]`, '1'); f.set(`line_items[${n}][price_data][currency]`, 'brl')
      f.set(`line_items[${n}][price_data][unit_amount]`, String(Math.round(month[j] * 100)))
      f.set(`line_items[${n}][price_data][recurring][interval]`, 'month')
      f.set(`line_items[${n}][price_data][product_data][name]`, `${name}: mensalidade`); n++
    }
  })
  // com implantação, a implantação é cobrada hoje e a mensalidade começa no 2º mês
  if (subscription && hasOnce) f.set('subscription_data[trial_period_days]', '30')
  const meta = { pedido: items.map(x => x.id + (x.areas?.length ? `:${x.areas.length}` : '')).join(','), nome: String(c.nome || '').slice(0, 120), whats: String(c.whats || '').slice(0, 40), escritorio: String(c.escritorio || '').slice(0, 120), cupom: cup }
  Object.entries(meta).forEach(([k, v]) => { if (v) f.set(`metadata[${k}]`, v) })
  if (subscription) Object.entries(meta).forEach(([k, v]) => { if (v) f.set(`subscription_data[metadata][${k}]`, v) })

  const r = await fetch('https://api.stripe.com/v1/checkout/sessions', { method: 'POST', headers: { authorization: `Bearer ${key}`, 'content-type': 'application/x-www-form-urlencoded' }, body: f })
  const s = await r.json().catch(() => ({}))
  if (!r.ok || !s.url) { console.error('stripe', r.status, s?.error?.message); return json({ error: 'Não foi possível abrir o pagamento agora.' }, 502) }
  return json({ url: s.url })
}

export const config = { path: '/api/checkout' }
