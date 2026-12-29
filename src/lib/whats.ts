import { SEVEN } from '@/data/catalog'

// Tudo o que sai do site para o WhatsApp passa por aqui: o código do pedido, o link e o registro local.
// O site não guarda pedido em servidor nem processa pagamento. A conversa e a cobrança (InfinitePay) ficam com a equipe.

// código curto, fácil de ditar e de achar na busca do WhatsApp: prefixo, dia e mês, quatro letras sem O, 0, I e 1
//   S7-2912-K4TP  pedido da sacola (preço fixo)
//   ORC-2912-K4TP orçamento do Raio-X (sob medida)
const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
export type Prefixo = 'S7' | 'ORC'
export function codigo(pre: Prefixo, d = new Date()) {
  let r = ''
  for (let k = 0; k < 4; k++) r += ABC[Math.floor(Math.random() * ABC.length)]
  return `${pre}-${String(d.getDate()).padStart(2, '0')}${String(d.getMonth() + 1).padStart(2, '0')}-${r}`
}

export const temWhats = () => SEVEN.wa.length >= 12
export const waLink = (texto: string) => `https://wa.me/${SEVEN.wa}?text=${encodeURIComponent(texto)}`

// abre o WhatsApp no mesmo gesto do clique, para o navegador não bloquear a aba nova.
// No celular o link abre o aplicativo; no computador, o WhatsApp Web ou o aplicativo de mesa.
export function abreWhats(texto: string) {
  if (!temWhats()) return false
  window.open(waLink(texto), '_blank', 'noopener')
  return true
}

// guarda os últimos envios no próprio navegador da pessoa, para ela reabrir ou copiar depois
export function guarda(chave: 'seven-pedidos' | 'seven-orc-leads', item: object, max = 10) {
  try {
    const h = JSON.parse(localStorage.getItem(chave) || '[]')
    localStorage.setItem(chave, JSON.stringify([{ ...item, at: Date.now() }, ...h].slice(0, max)))
  } catch { /* sem armazenamento */ }
}

// quem atende, com o nome que aparece no topo da conversa
export const quemAtende = () => `${SEVEN.waNome}, ${SEVEN.waPapel}`

// (11) 90000-0000 enquanto a pessoa digita
export const fmtTel = (v: string) => { const d = v.replace(/\D/g, '').slice(0, 11); if (d.length <= 2) return d ? `(${d}` : ''; if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`; if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`; return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}` }
