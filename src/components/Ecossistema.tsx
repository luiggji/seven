import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'motion/react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { AnimatedBeam } from '@/components/ui/beams'
import { EASE } from '@/components/ui/kit'
import { useDark } from '@/lib/mode'
import type { Door } from '@/data/quiz'

// O que sai da Seven, produto por produto. No meio, uma tela de pedrinhas (pixels) que desenha cada produto
// como uma pequena cena animada: a turma da mentoria conversando, o cofre girando, o cartão andando no quadro
// do 7Box, a minuta sendo escrita. Ao trocar de produto, o desenho novo entra pela ponta do cabo que acendeu,
// como se viesse por ele. Passar o mouse na tela levanta as pedrinhas perto do cursor e inclina o cartão.
type Item = { id: string; n: string; f: Door; fn: string; d: string; href: string; ext?: boolean }
const EC = 'https://ellenconrado.com'
export const ITENS: Item[] = [
  { id: 'mentoria', n: 'Mentoria', f: 'ed', fn: 'Educação', d: 'Turma pequena com a Ellen, do primeiro contato ao contrato.', href: `${EC}/mentoria/`, ext: true },
  { id: 'caixa', n: 'Caixa Forte', f: 'ed', fn: 'Educação', d: 'Um tema de gestão por mês, com encontro ao vivo.', href: `${EC}/caixa-forte/`, ext: true },
  { id: '7box', n: '7Box', f: 'bx', fn: 'Software', d: 'Processos, prazos, clientes e financeiro num painel só.', href: 'https://www.7bx.com.br', ext: true },
  { id: 'intel', n: 'Inteligência', f: 'bx', fn: 'Software', d: 'Onde o dinheiro escapa e o que fazer agora, dentro do 7Box.', href: 'https://www.7bx.com.br', ext: true },
  { id: 'estag', n: 'Estagiário de IA', f: 'tc', fn: 'Tecnologia', d: 'Minutas no padrão do seu escritório, para revisar e assinar.', href: '#/tecnologia/montar' },
  { id: 'auto', n: 'Automações', f: 'tc', fn: 'Tecnologia', d: 'A tarefa que se repete toda semana passa a acontecer sozinha.', href: '#/tecnologia/sob-medida' },
  { id: 'google', n: 'Perfil no Google', f: 'pr', fn: 'Presença', d: 'Quem pesquisa a sua área na cidade encontra você.', href: '#/presenca/pacotes' },
  { id: 'site', n: 'Site institucional', f: 'pr', fn: 'Presença', d: 'Uma página para cada área de atuação, ligada ao WhatsApp.', href: '#/presenca/pacotes' },
]

/* ── a grade e o "pincel" das cenas ── */
const C = 22
const BG = 0, INK = 1, ACC = 2, HOLE = 3, DIM = 4
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const ease = (x: number) => 1 - Math.pow(1 - clamp(x), 3)
class Pen {
  b: Uint8Array; oy = 1
  constructor(public rows: number, public cols = C) { this.b = new Uint8Array(cols * rows) }
  set(x: number, y: number, v: number) { x = Math.round(x); y = Math.round(y) + this.oy; if (x >= 0 && x < this.cols && y >= 0 && y < this.rows) this.b[y * this.cols + x] = v }
  get(x: number, y: number) { y += this.oy; return x >= 0 && x < this.cols && y >= 0 && y < this.rows ? this.b[y * this.cols + x] : BG }
  rect(x: number, y: number, w: number, h: number, v: number) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, v) }
  disc(cx: number, cy: number, r: number, v: number) { for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r) this.set(x, y, v) }
  ring(cx: number, cy: number, r: number, v: number) { for (let y = Math.floor(cy - r - 1); y <= Math.ceil(cy + r + 1); y++) for (let x = Math.floor(cx - r - 1); x <= Math.ceil(cx + r + 1); x++) if (Math.abs(Math.hypot(x - cx, y - cy) - r) < 0.55) this.set(x, y, v) }
  line(x0: number, y0: number, x1: number, y1: number, v: number) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) | 0; for (let k = 0; k <= n; k++) this.set(x0 + ((x1 - x0) * k) / (n || 1), y0 + ((y1 - y0) * k) / (n || 1), v) }
  // o contorno: toda casa vazada que encosta em algo que não é vazado vira traço
  outline() { const W = this.cols, s = this.b.slice(); for (let y = 0; y < this.rows; y++) for (let x = 0; x < W; x++) { if (s[y * W + x] !== HOLE) continue; const n = (i: number, j: number) => (i < 0 || i >= W || j < 0 || j >= this.rows ? BG : s[j * W + i]); if ([n(x - 1, y), n(x + 1, y), n(x, y - 1), n(x, y + 1)].some(q => q !== HOLE)) this.b[y * W + x] = INK } }
  // o 7 do 7Box, em 5 por 6 casas
  seven(x: number, y: number, v: number) { this.rect(x, y, 5, 1, v); [[3, 1], [2, 2], [2, 3], [1, 4], [1, 5]].forEach(([i, j]) => this.set(x + i, y + j, v)) }
  // uma engrenagem: anel e dentes que giram
  gear(cx: number, cy: number, r: number, rot: number, v: number, tooth: number) { this.ring(cx, cy, r, v); for (let k = 0; k < 6; k++) { const q = rot + (k * Math.PI) / 3; this.set(cx + Math.cos(q) * (r + 1.2), cy + Math.sin(q) * (r + 1.2), tooth) } }
  star(x: number, y: number, v: number) { this.set(x, y, v); this.set(x - 1, y, v); this.set(x + 1, y, v); this.set(x, y - 1, v); this.set(x, y + 1, v) }
}
// trajeto em casas, para o pulso das automações
const path = (pts: [number, number][]) => { const out: [number, number][] = []; for (let k = 0; k < pts.length - 1; k++) { const [a, b] = pts[k], [c, d] = pts[k + 1], n = Math.max(Math.abs(c - a), Math.abs(d - b)); for (let s = 0; s < n; s++) out.push([a + ((c - a) * s) / n, b + ((d - b) * s) / n]) } out.push(pts[pts.length - 1]); return out }
const AUTO_A = path([[4, 6], [4, 9], [11, 9], [11, 12]]), AUTO_B = path([[17, 6], [17, 9], [11, 9], [11, 12]])

const SCENES: Record<string, (t: number, p: Pen) => void> = {
  // três pessoas, a do meio é a Ellen; um balão em que a conversa vai sendo escrita
  mentoria: (t, p) => {
    p.disc(3.5, 9.2, 2.1, HOLE); p.rect(0, 12, 7, 7, HOLE); p.disc(2.5, 13.2, 2.4, HOLE)
    p.disc(18.5, 9.2, 2.1, HOLE); p.rect(15, 12, 7, 7, HOLE); p.disc(19.5, 13.2, 2.4, HOLE)
    p.disc(11, 6.6, 3, HOLE); p.disc(8.4, 13.6, 2.6, HOLE); p.disc(13.6, 13.6, 2.6, HOLE); p.rect(6, 13, 11, 6, HOLE)
    p.rect(13, -1, 9, 5, HOLE); p.set(13, 4, HOLE)
    p.outline()
    const k = (t % 5) / 5, l1 = Math.floor(clamp(k * 3) * 6), l2 = Math.floor(clamp(k * 3 - 1) * 4)
    for (let i = 0; i < l1; i++) p.set(15 + i, 0, ACC)
    for (let i = 0; i < l2; i++) p.set(15 + i, 2, ACC)
    p.line(10, 13, 11, 15, ACC); p.line(12, 13, 11, 15, ACC)
  },
  // o cofre: porta, anel e o segredo girando; quando o segredo acerta, a trava acende
  caixa: (t, p) => {
    p.rect(3, 0, 16, 18, HOLE); p.outline()
    p.ring(11, 9, 5.2, DIM)
    const a = t * 1.1
    for (let k = 0; k < 3; k++) { const q = a + (k * Math.PI * 2) / 3; for (let r = 2; r <= 4; r++) p.set(11 + Math.cos(q) * r, 9 + Math.sin(q) * r, ACC) }
    p.disc(11, 9, 1.1, ACC)
    const lock = Math.sin(t * 1.1) > 0.92
    p.rect(4, 3, 1, 3, lock ? ACC : DIM); p.rect(4, 12, 1, 3, lock ? ACC : DIM)
    p.rect(5, 18, 3, 1, INK); p.rect(14, 18, 3, 1, INK)
  },
  // o quadro do 7Box: três colunas, e um cartão amarelo atravessando de uma para a outra
  '7box': (t, p) => {
    p.rect(0, 0, 7, 18, HOLE); p.rect(8, 0, 6, 18, HOLE); p.rect(15, 0, 7, 18, HOLE); p.outline()
    p.rect(1, 1, 5, 1, DIM); p.rect(9, 1, 4, 1, DIM); p.rect(16, 1, 5, 1, DIM)
    p.rect(1, 3, 5, 2, DIM); p.rect(1, 6, 5, 2, DIM); p.rect(9, 3, 4, 2, DIM); p.rect(16, 3, 5, 2, DIM); p.rect(16, 6, 5, 2, DIM); p.rect(16, 9, 5, 2, DIM)
    const k = (t % 6) / 6, s = k < 0.45 ? ease(k / 0.35) : k < 0.9 ? 1 + ease((k - 0.45) / 0.35) : 2
    const xs = [1, 9, 16], ys = [9, 6, 12], i = Math.min(1, Math.floor(s)), f = s - i
    const x = xs[i] + (xs[i + 1] - xs[i]) * f, y = ys[i] + (ys[i + 1] - ys[i]) * f
    p.rect(x, y - Math.sin(f * Math.PI) * 2, i === 0 ? 5 : f > 0.5 ? 5 : 4, 2, ACC)
  },
  // o painel de inteligência: barras que sobem, a linha da tendência e o ponto onde o dinheiro escapa
  intel: (t, p) => {
    p.rect(1, 0, 20, 18, HOLE); p.outline()
    const k = (t % 6) / 6, H = [5, 8, 6, 11, 13]
    const tops: [number, number][] = []
    H.forEach((h, j) => { const g = Math.round(h * ease((k - j * 0.07) / 0.35)), x = 4 + j * 3.2; p.rect(x, 16 - g, 2, g, INK); tops.push([x + 1, 15 - g]) })
    if (k > 0.45) for (let j = 0; j < tops.length - 1; j++) p.line(tops[j][0], tops[j][1] - 1, tops[j + 1][0], tops[j + 1][1] - 1, ACC)
    if (k > 0.55 && Math.sin(t * 7) > 0) p.disc(tops[2][0], tops[2][1] - 1, 1, ACC)
    p.rect(3, 16, 16, 1, DIM)
  },
  // a minuta: o logo do escritório no topo, as linhas sendo escritas e a assinatura no fim
  estag: (t, p) => {
    p.rect(5, 0, 12, 19, HOLE); p.set(16, 0, BG); p.set(16, 1, BG); p.set(15, 0, BG); p.outline(); p.set(15, 1, INK)
    const k = (t % 6.5) / 5
    p.rect(7, 2, 2, 2, k > 0.02 ? ACC : DIM)
    const L = [8, 6, 8, 7, 5, 8, 4], tot = L.reduce((a, b) => a + b, 0)
    let n = Math.floor(clamp((k - 0.08) / 0.75) * tot)
    L.forEach((len, j) => { const w = Math.min(len, n); n -= w; p.rect(7, 6 + j * 1.6, len, 1, DIM); p.rect(7, 6 + j * 1.6, w, 1, INK) })
    if (k > 0.86) { const m = Math.floor(clamp((k - 0.86) / 0.12) * 6); [[9, 17], [10, 16], [11, 17], [12, 16], [13, 17], [14, 16]].slice(0, m).forEach(([x, y]) => p.set(x, y, ACC)) }
    const tw = Math.sin(t * 3) > 0.3; p.set(19, 2, tw ? ACC : DIM); p.set(18, 2, tw ? DIM : BG); p.set(20, 2, tw ? DIM : BG); p.set(19, 1, tw ? DIM : BG); p.set(19, 3, tw ? DIM : BG)
  },
  // a automação: duas ferramentas mandam um sinal que chega sozinho na terceira
  auto: (t, p) => {
    p.rect(1, 1, 7, 5, HOLE); p.rect(14, 1, 7, 5, HOLE); p.rect(8, 12, 7, 6, HOLE); p.outline()
    AUTO_A.forEach(([x, y]) => p.set(x, y, DIM)); AUTO_B.forEach(([x, y]) => p.set(x, y, DIM))
    const k = (t % 3.2) / 3.2, ia = Math.floor(k * 1.25 * AUTO_A.length), ib = Math.floor((k * 1.25 - 0.12) * AUTO_B.length)
    for (let d = 0; d < 2; d++) { const a = AUTO_A[ia - d], b = AUTO_B[ib - d]; if (a) p.set(a[0], a[1], ACC); if (b) p.set(b[0], b[1], ACC) }
    p.rect(3, 3, 3, 1, DIM); p.rect(16, 3, 3, 1, DIM)
    const hit = k > 0.78
    p.rect(10, 14, 3, 2, hit ? ACC : DIM)
    if (k < 0.18) { p.rect(3, 3, 3, 1, ACC) } else if (k < 0.3) p.rect(16, 3, 3, 1, ACC)
  },
  // o mapa: o alfinete cai na rua do escritório, quica, e as avaliações aparecem
  google: (t, p) => {
    p.line(0, 4, 21, 4, DIM); p.line(0, 11, 21, 11, DIM); p.line(6, -1, 6, 18, DIM); p.line(15, -1, 15, 18, DIM); p.line(0, 17, 21, 6, DIM)
    const k = (t % 5) / 5, f = clamp(k / 0.3), b = f < 1 ? f * f : 1, bo = k > 0.3 && k < 0.42 ? Math.sin(((k - 0.3) / 0.12) * Math.PI) * 1.2 : 0
    const cy = -6 + b * 12.5 - bo
    p.disc(11, cy, 3.4, HOLE); for (let j = 0; j < 4; j++) p.rect(11 - (3 - j) * 0.9, cy + 2 + j, Math.max(1, (3 - j) * 1.8 + 1), 1, HOLE)
    p.outline(); p.disc(11, cy, 1.1, ACC)
    if (k > 0.4) { const m = Math.min(5, Math.floor((k - 0.4) / 0.06) + 1); for (let j = 0; j < m; j++) p.set(7 + j * 2, 16, ACC) }
    if (k > 0.3 && k < 0.5) p.ring(11, 6.6 + 4, 1 + (k - 0.3) * 18, DIM)
  },
  // prazos: o calendário do mês, o dia do vencimento piscando e o sino avisando antes
  prazos: (t, p) => {
    p.rect(1, 0, 20, 18, HOLE); p.outline(); p.rect(2, 1, 18, 2, INK)
    for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) p.rect(2.5 + c * 3, 5 + r * 3, 2, 2, DIM)
    const k = (t % 4) / 4, hot = k > 0.3
    p.rect(14.5, 11, 2, 2, hot && Math.sin(t * 8) > -0.3 ? ACC : INK)
    if (k > 0.5) { const b = Math.sin((k - 0.5) * 30) * 0.6; p.disc(18 + b, 3.6, 1.6, ACC); p.set(18 + b, 5.6, ACC) }
  },
  // intimações: o envelope abre e a intimação sobe com o prazo marcado
  intim: (t, p) => {
    const k = (t % 4.5) / 4.5, up = Math.round(ease(clamp((k - 0.2) / 0.4)) * 7)
    p.rect(6, 4 - up, 10, 10, HOLE); p.outline(); p.rect(8, 6 - up, 6, 1, INK); p.rect(8, 8 - up, 5, 1, DIM); p.rect(8, 10 - up, 6, 1, DIM)
    if (k > 0.6) p.rect(12, 12 - up, 3, 1, ACC)
    p.rect(3, 9, 16, 9, HOLE); p.outline()
    p.line(3, 9, 11, 14, INK); p.line(18, 9, 11, 14, INK)
  },
  // financeiro: os recebimentos entram e a pilha cresce
  fin: (t, p) => {
    const k = (t % 5) / 5, n = Math.min(5, Math.floor(k * 7))
    for (let j = 0; j < n; j++) { p.rect(3, 15 - j * 2.2, 7, 2, HOLE) }
    for (let j = 0; j < Math.min(3, Math.max(0, n - 2)); j++) p.rect(12, 15 - j * 2.2, 7, 2, HOLE)
    p.outline()
    const drop = clamp((k * 7) % 1), yy = -2 + drop * (15 - n * 2.2)
    if (n < 5) { p.rect(4, yy, 5, 1, ACC) }
    p.line(13, 6, 16, 3, ACC); p.line(16, 3, 19, 5, ACC); p.set(19, 4, ACC); p.set(18, 5, ACC)
    p.rect(1, 17, 20, 1, DIM)
  },
  // clientes e negócios: o funil, com os contatos descendo até virar contrato
  crm: (t, p) => {
    for (let r = 0; r < 14; r++) { const w = 18 - r * 1.05; p.rect(11 - w / 2, 1 + r, w, 1, HOLE) }
    p.rect(9, 15, 4, 3, HOLE); p.outline()
    for (let j = 0; j < 4; j++) { const k = ((t * 0.35 + j * 0.25) % 1), y = 1 + k * 15, w = 18 - (y - 1) * 1.05, x = 11 + Math.sin(j * 2.3 + t) * Math.max(0, w / 2 - 2); p.set(x, y, k > 0.85 ? ACC : INK) }
    p.rect(3, 4, 16, 1, DIM); p.rect(5, 9, 12, 1, DIM)
  },
  // o site: a janela do navegador, as seções aparecendo e o clique no botão do WhatsApp
  site: (t, p) => {
    p.rect(0, 0, 22, 18, HOLE); p.outline()
    p.rect(1, 2, 20, 1, INK); p.rect(2, 1, 1, 1, DIM); p.rect(4, 1, 1, 1, DIM); p.rect(7, 1, 10, 1, DIM)
    const k = (t % 6) / 6
    p.rect(2, 4, 9, 5, k > 0.05 ? ACC : DIM); p.rect(12, 4, 8, 1, INK); p.rect(12, 6, 6, 1, DIM)
    const btn = k > 0.62 && k < 0.72
    p.rect(12, 8, 5, 1, btn ? ACC : INK)
    ;[2, 9, 16].forEach((x, j) => { if (k > 0.12 + j * 0.1) { p.rect(x, 11, 5, 5, DIM); p.rect(x + 1, 12, 3, 1, INK) } })
    const c = clamp((k - 0.35) / 0.27), cx = 20 - c * 5, cy = 16 - c * 8
    if (k > 0.3 && k < 0.85) { p.set(cx, cy, ACC); p.set(cx, cy + 1, ACC); p.set(cx + 1, cy + 1, ACC) }
  },
}

// Os desenhos da tela grande (30 por 28 casas), um por produto, mais nítidos e fáceis de reconhecer.
const HDC = 30, HDR = 28
const SCENES_HD: Record<string, (t: number, p: Pen) => void> = {
  // a aula: a Ellen no quadro, o gráfico do caminho do cliente subindo e a turma assistindo
  mentoria: (t, p) => {
    p.rect(10, 2, 18, 13, HOLE)
    p.disc(5, 7, 2.3, HOLE); p.rect(2, 10, 6, 9, HOLE); p.disc(3.4, 11, 1.6, HOLE); p.disc(6.6, 11, 1.6, HOLE)
    ;[8, 15, 22].forEach((x, j) => { const b = Math.round(Math.sin(t * 1.6 + j * 1.3) * 0.45); p.disc(x, 20.5 + b, 2.3, HOLE); p.rect(x - 3.5, 23.5, 8, 5, HOLE); p.disc(x - 2.2, 24, 1.4, HOLE); p.disc(x + 2.2, 24, 1.4, HOLE) })
    p.outline()
    p.line(7, 11, 10, 9, INK)
    p.rect(12, 13, 14, 1, DIM)
    const k = (t % 5) / 5, P: [number, number][] = [[12, 12], [15, 11], [18, 9], [21, 8], [24, 5], [26, 4]]
    const n = clamp(k / 0.6) * (P.length - 1)
    for (let j = 0; j < Math.floor(n); j++) p.line(P[j][0], P[j][1], P[j + 1][0], P[j + 1][1], ACC)
    const j0 = Math.floor(n), f = n - j0; if (j0 < P.length - 1) p.line(P[j0][0], P[j0][1], P[j0][0] + (P[j0 + 1][0] - P[j0][0]) * f, P[j0][1] + (P[j0 + 1][1] - P[j0][1]) * f, ACC)
    if (k > 0.62) p.star(26, 4, ACC)
  },
  // o cofre: a porta, o anel de marcações, o volante girando e as travas que entram e saem
  caixa: (t, p) => {
    p.rect(5, 2, 20, 23, HOLE); p.outline()
    for (let k = 0; k < 24; k++) { const q = (k / 24) * Math.PI * 2; p.set(15 + Math.cos(q) * 8.6, 13.5 + Math.sin(q) * 8.6, k % 6 ? DIM : INK) }
    p.ring(15, 13.5, 6.4, INK)
    const a = t * 1.2
    for (let k = 0; k < 3; k++) { const q = a + (k * Math.PI * 2) / 3; for (let r = 1.8; r <= 5.2; r += 0.6) p.set(15 + Math.cos(q) * r, 13.5 + Math.sin(q) * r, ACC) }
    p.disc(15, 13.5, 1.4, ACC)
    const lock = (t % 6) < 3
    ;[5, 12.5, 20].forEach(y => (lock ? p.rect(25, y, 3, 2, ACC) : p.rect(22, y, 2, 2, DIM)))
    p.rect(3, 5, 2, 3, INK); p.rect(3, 19, 2, 3, INK); p.rect(7, 25, 4, 2, INK); p.rect(19, 25, 4, 2, INK)
  },
  // o 7Box: a janela com o 7 no canto e o quadro de casos, com um cartão mudando de coluna
  '7box': (t, p) => {
    p.rect(1, 1, 28, 26, HOLE); p.outline()
    p.rect(2, 6, 26, 1, INK); p.seven(3, 2, ACC); p.rect(10, 3, 8, 1, DIM); p.rect(21, 3, 6, 1, DIM)
    const xs = [3, 12, 21]
    xs.forEach(x => p.rect(x, 8, 7, 1, INK))
    p.rect(3, 10, 7, 3, DIM); p.rect(3, 14, 7, 3, DIM); p.rect(12, 10, 7, 3, DIM); p.rect(21, 10, 7, 3, DIM); p.rect(21, 14, 7, 3, DIM); p.rect(21, 18, 7, 3, DIM)
    const k = (t % 6) / 6, s = k < 0.45 ? ease(k / 0.35) : k < 0.9 ? 1 + ease((k - 0.45) / 0.35) : 2
    const ys = [18, 14, 22], i = Math.min(1, Math.floor(s)), f = s - i
    const x = xs[i] + (xs[i + 1] - xs[i]) * f, y = ys[i] + (ys[i + 1] - ys[i]) * f - Math.sin(f * Math.PI) * 3
    p.rect(x, y, 7, 3, ACC)
  },
  // a inteligência: o gráfico subindo, a lupa passando e o ponto onde o dinheiro escapa, pingando
  intel: (t, p) => {
    p.rect(1, 1, 28, 26, HOLE); p.outline()
    p.rect(3, 3, 7, 1, INK); p.rect(3, 5, 11, 1, DIM)
    const k = (t % 6) / 6, H = [6, 9, 5, 12, 14, 16], tops: [number, number][] = []
    H.forEach((h, j) => { const g = Math.round(h * ease((k - j * 0.06) / 0.32)), x = 4 + j * 4; p.rect(x, 23 - g, 2, g, j === 2 && k > 0.5 ? ACC : INK); tops.push([x + 1, 22 - g]) })
    p.rect(3, 23, 24, 1, DIM)
    if (k > 0.42) for (let j = 0; j < tops.length - 1; j++) p.line(tops[j][0], tops[j][1] - 1, tops[j + 1][0], tops[j + 1][1] - 1, DIM)
    if (k > 0.5) { const d = ((t * 1.4) % 1) * 4; p.set(13, 24 + d, ACC); p.set(13, 25 + ((d + 2) % 4), ACC) }
    const mx = 5 + clamp((k - 0.35) / 0.25) * 8, my = 12
    if (k > 0.35) { p.ring(mx, my, 2.6, ACC); p.line(mx + 2, my + 2, mx + 4, my + 4, ACC) }
  },
  // o estagiário: a folha com o seu logo, as linhas sendo escritas, a assinatura e o brilho da IA
  estag: (t, p) => {
    p.rect(7, 1, 16, 26, HOLE); [[22, 1], [21, 1], [22, 2]].forEach(([x, y]) => p.set(x, y, BG)); p.outline(); p.set(21, 2, INK)
    const k = (t % 6.5) / 5
    p.rect(9, 3, 3, 3, k > 0.02 ? ACC : DIM); p.rect(15, 4, 5, 1, DIM)
    const L = [12, 10, 12, 11, 8, 12, 9, 11], tot = L.reduce((a, b) => a + b, 0)
    let n = Math.floor(clamp((k - 0.08) / 0.72) * tot), cur: [number, number] | null = null
    L.forEach((len, j) => { const w = Math.min(len, Math.max(0, n)); n -= w; p.rect(9, 8 + j * 2, len, 1, DIM); p.rect(9, 8 + j * 2, w, 1, INK); if (w > 0 && w < len) cur = [9 + w, 8 + j * 2] })
    if (cur && Math.sin(t * 9) > 0) p.set(cur[0], cur[1], ACC)
    if (k > 0.84) { const m = Math.floor(clamp((k - 0.84) / 0.14) * 8); [[11, 25], [12, 24], [13, 25], [14, 24], [15, 25], [16, 24], [17, 25], [18, 24]].slice(0, m).forEach(([x, y]) => p.set(x, y, ACC)) }
    const tw = Math.sin(t * 3) > 0.2; p.star(26, 5, tw ? ACC : DIM); if (tw) { p.set(26, 3, DIM); p.set(26, 7, DIM); p.set(24, 5, DIM); p.set(28, 5, DIM) }
  },
  // a automação: a mensagem e a planilha mandam o sinal, a engrenagem gira e a agenda recebe sozinha
  auto: (t, p) => {
    p.rect(1, 1, 9, 7, HOLE); p.rect(3, 8, 2, 2, HOLE); p.rect(20, 1, 9, 7, HOLE); p.rect(10, 19, 10, 8, HOLE); p.outline()
    p.rect(3, 3, 5, 1, DIM); p.rect(3, 5, 3, 1, DIM)
    for (let y = 3; y <= 6; y += 2) p.rect(21, y, 7, 1, DIM); p.rect(24, 2, 1, 5, DIM)
    p.rect(11, 21, 8, 1, INK)
    const A = path([[6, 9], [6, 14], [15, 14]]), B = path([[24, 9], [24, 14], [15, 14]]), D = path([[15, 14], [15, 18]])
    ;[...A, ...B, ...D].forEach(([x, y]) => p.set(x, y, DIM))
    const k = (t % 3.2) / 3.2, ia = Math.floor(clamp(k / 0.5) * (A.length - 1)), ib = Math.floor(clamp((k - 0.08) / 0.5) * (B.length - 1)), id = Math.floor(clamp((k - 0.62) / 0.2) * (D.length - 1))
    for (let d = 0; d < 2; d++) { const a = A[ia - d], b = B[ib - d]; if (a && k < 0.6) p.set(a[0], a[1], ACC); if (b && k < 0.66) p.set(b[0], b[1], ACC) }
    if (k > 0.62 && k < 0.86) { const c = D[id]; if (c) p.set(c[0], c[1], ACC) }
    p.disc(15, 14, 4, BG); p.gear(15, 14, 2.8, t * 2.4, INK, ACC); p.set(15, 14, k > 0.55 && k < 0.7 ? ACC : DIM)
    const hit = k > 0.84
    for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) p.rect(11 + c * 2, 23 + r * 2, 1, 1, hit && r === 0 && c === 2 ? ACC : DIM)
  },
  // o Google: o mapa da cidade, o alfinete caindo na rua do escritório e as estrelas aparecendo
  google: (t, p) => {
    p.line(0, 6, 29, 6, DIM); p.line(0, 16, 29, 16, DIM); p.line(8, 0, 8, 27, DIM); p.line(22, 0, 22, 27, DIM); p.line(0, 27, 29, 10, DIM)
    p.rect(24, 18, 5, 4, DIM); p.rect(1, 8, 5, 5, DIM)
    const k = (t % 5) / 5, f = clamp(k / 0.3), b = f < 1 ? f * f : 1, bo = k > 0.3 && k < 0.42 ? Math.sin(((k - 0.3) / 0.12) * Math.PI) * 1.5 : 0
    const cy = -8 + b * 17 - bo
    if (k > 0.3 && k < 0.55) p.ring(15, 16, 1 + (k - 0.3) * 22, DIM)
    p.disc(15, cy, 4.4, HOLE); for (let j = 0; j < 6; j++) p.rect(15 - (5 - j) * 0.75, cy + 2.5 + j, Math.max(1, (5 - j) * 1.5 + 1), 1, HOLE)
    p.outline(); p.disc(15, cy, 1.6, ACC)
    if (k > 0.42) { const m = Math.min(5, Math.floor((k - 0.42) / 0.06) + 1); for (let j = 0; j < m; j++) p.star(7 + j * 4, 24, ACC) }
  },
  // o site: a janela, as seções aparecendo e o clique no botão do WhatsApp
  site: (t, p) => {
    p.rect(0, 1, 30, 26, HOLE); p.outline()
    p.rect(1, 5, 28, 1, INK); [2, 4, 6].forEach(x => p.set(x, 3, DIM)); p.rect(9, 3, 14, 1, DIM)
    const k = (t % 6) / 6
    p.rect(2, 8, 11, 7, k > 0.05 ? ACC : DIM); p.rect(15, 8, 12, 1, INK); p.rect(15, 10, 9, 1, DIM)
    const btn = k > 0.62 && k < 0.74
    p.rect(15, 12, 7, 2, btn ? ACC : INK)
    ;[2, 11, 20].forEach((x, j) => { if (k > 0.12 + j * 0.1) { p.rect(x, 17, 8, 8, DIM); p.rect(x + 1, 18, 4, 1, INK); p.rect(x + 1, 20, 6, 1, INK) } })
    const c = clamp((k - 0.32) / 0.3), cx = 27 - c * 9, cy = 25 - c * 12
    if (k > 0.28 && k < 0.86) { p.set(cx, cy, ACC); p.set(cx, cy + 1, ACC); p.set(cx + 1, cy + 1, ACC); p.set(cx, cy + 2, ACC) }
    if (btn) p.ring(18.5, 13, 3 + (k - 0.62) * 30, DIM)
  },
}

/* ── cores por frente, no escuro e no claro ── */
type RGB = [number, number, number]
type Pal = { a: RGB; b: RGB; hole: RGB; ink: RGB; acc: RGB }
const PAL: Record<Door, { dark: Pal; light: Pal }> = {
  ed: { dark: { a: [112, 46, 74], b: [190, 118, 104], hole: [24, 11, 19], ink: [250, 226, 232], acc: [240, 198, 168] },
        light: { a: [236, 210, 218], b: [246, 226, 214], hole: [255, 252, 251], ink: [128, 62, 84], acc: [196, 140, 110] } },
  bx: { dark: { a: [40, 50, 150], b: [118, 80, 224], hole: [10, 12, 36], ink: [222, 216, 255], acc: [249, 219, 91] },
        light: { a: [212, 220, 250], b: [228, 214, 252], hole: [255, 255, 255], ink: [30, 44, 128], acc: [226, 172, 20] } },
  tc: { dark: { a: [74, 50, 210], b: [168, 128, 255], hole: [16, 10, 42], ink: [232, 224, 255], acc: [255, 255, 255] },
        light: { a: [222, 214, 255], b: [240, 232, 255], hole: [255, 255, 255], ink: [72, 46, 196], acc: [124, 92, 255] } },
  pr: { dark: { a: [36, 30, 110], b: [96, 80, 214], hole: [8, 8, 24], ink: [214, 206, 255], acc: [255, 255, 255] },
        light: { a: [220, 218, 248], b: [234, 230, 255], hole: [255, 255, 255], ink: [60, 52, 176], acc: [124, 92, 255] } },
}

// a tela de pedrinhas
export function Pixels({ a, dark, rows, entry, items = ITENS, className = '', hd = false }: { a: number; dark: boolean; rows: number; entry: [number, number]; items?: { id: string; f: Door }[]; className?: string; hd?: boolean }) {
  const cv = useRef<HTMLCanvasElement>(null)
  const st = useRef({ a, prev: a, t0: -9, entry, mx: -99, my: -99, hov: 0, vx: 0, vy: 0, lt: 0 })
  const inView = useInView(cv, { margin: '10%' })
  useEffect(() => { const s = st.current; if (s.a !== a) { s.prev = s.a; s.a = a; s.t0 = performance.now() / 1000; s.entry = entry } }, [a, entry])
  useEffect(() => {
    const c = cv.current; if (!c || !inView) return
    const g = c.getContext('2d')!, s = st.current, rm = matchMedia('(prefers-reduced-motion: reduce)').matches
    const W = hd ? HDC : C, N = W * rows, cur = new Float32Array(N * 3), glow = new Float32Array(N), noise = new Float32Array(N).map(() => Math.random())
    // o veludo: cada pedrinha guarda para que lado foi "penteada" (nap, de -1 a 1) e a inclinação (lx, ly).
    // Passar o mouse num sentido clareia, no outro escurece; depois de um tempo ela volta sozinha.
    const nap = new Float32Array(N), lx = new Float32Array(N), ly = new Float32Array(N)
    const pa = new Pen(rows, W), pb = new Pen(rows, W)
    if (hd) { pa.oy = 0; pb.oy = 0 }
    const scene = (id: string) => (hd ? SCENES_HD[id] : undefined) || SCENES[id]
    let first = true, raf = 0, w = 0, h = 0
    const fit = () => { const r = c.getBoundingClientRect(), d = Math.min(devicePixelRatio, 2); w = Math.round(r.width * d); h = Math.round(r.height * d); c.width = w; c.height = h }
    fit(); const ro = new ResizeObserver(fit); ro.observe(c)
    const move = (e: PointerEvent) => {
      const r = c.getBoundingClientRect(), x = ((e.clientX - r.left) / r.width) * W, y = ((e.clientY - r.top) / r.height) * rows, now = performance.now()
      if (s.hov && now - s.lt < 120) { s.vx = s.vx * 0.5 + (x - s.mx) * 0.5; s.vy = s.vy * 0.5 + (y - s.my) * 0.5 } else { s.vx = 0; s.vy = 0 }
      s.mx = x; s.my = y; s.hov = 1; s.lt = now
    }
    const leave = () => { s.hov = 0; s.vx = 0; s.vy = 0 }
    c.addEventListener('pointermove', move); c.addEventListener('pointerleave', leave)
    const draw = () => {
      const now = performance.now() / 1000, t = rm ? 2.2 : now
      const itA = items[s.a], itP = items[s.prev], P = PAL[itA.f][dark ? 'dark' : 'light'], PP = PAL[itP.f][dark ? 'dark' : 'light']
      pa.b.fill(0); pb.b.fill(0); scene(itA.id)(t, pa); if (s.prev !== s.a) scene(itP.id)(t, pb)
      const cw = w / W, ch = h / rows, gap = Math.max(1.5, cw * 0.11), since = now - s.t0
      g.clearRect(0, 0, w, h)
      if (!rm && Math.random() < 0.22) glow[(Math.random() * N) | 0] = 0.5
      // o pente: só age com o mouse em movimento, mais forte quanto mais rápido
      const sp = Math.hypot(s.vx, s.vy), brush = s.hov && sp > 0.02 && !rm ? Math.min(1, sp * 1.6) : 0
      const nx = sp ? s.vx / sp : 0, ny = sp ? s.vy / sp : 0, dir = Math.sign(nx * 0.8 + ny * 0.6) || 1
      if (s.hov && performance.now() - s.lt > 90) { s.vx *= 0.8; s.vy *= 0.8 }
      for (let y = 0; y < rows; y++) for (let x = 0; x < W; x++) {
        const i = y * W + x, dly = Math.hypot(x - s.entry[0], (y - s.entry[1]) * 0.9) * 0.028
        const useNew = rm || since > dly || s.prev === s.a, v = useNew ? pa.b[i] : pb.b[i], pal = useNew ? P : PP
        // ao passar a onda, a pedrinha acende um instante
        if (!rm && since > dly && since < dly + 0.05) glow[i] = 0.6
        if (brush) { const d = Math.hypot(x + 0.5 - s.mx, y + 0.5 - s.my); if (d < 2.6) { const w = (1 - d / 2.6) ** 1.5 * brush; nap[i] += (dir * Math.min(1, w * 1.4) - nap[i]) * Math.min(1, w); lx[i] += (nx - lx[i]) * w; ly[i] += (ny - ly[i]) * w } }
        nap[i] *= 0.988; lx[i] *= 0.988; ly[i] *= 0.988
        const fade = hd ? 1 : clamp((rows - 1.5 - y) / (rows * 0.42)), diag = (x / W) * 0.6 + (y / rows) * 0.4
        let tr: number, tg: number, tb: number
        if (v === BG) {
          const k = (dark ? 0.5 + noise[i] * 0.5 : 0.82 + noise[i] * 0.18) * (0.35 + 0.65 * fade)
          const base = dark ? 0 : 255
          tr = base + ((pal.a[0] + (pal.b[0] - pal.a[0]) * diag) - base) * k; tg = base + ((pal.a[1] + (pal.b[1] - pal.a[1]) * diag) - base) * k; tb = base + ((pal.a[2] + (pal.b[2] - pal.a[2]) * diag) - base) * k
          if (!dark && fade < 1) { const m = 1 - fade; tr += (255 - tr) * m; tg += (255 - tg) * m; tb += (255 - tb) * m }
        } else {
          const col = v === INK ? pal.ink : v === ACC ? pal.acc : v === HOLE ? pal.hole : [0, 1, 2].map(k => pal.hole[k] + (pal.ink[k] - pal.hole[k]) * 0.32) as RGB
          ;[tr, tg, tb] = col
        }
        const ease = first ? 1 : rm ? 1 : 0.2
        cur[i * 3] += (tr - cur[i * 3]) * ease; cur[i * 3 + 1] += (tg - cur[i * 3 + 1]) * ease; cur[i * 3 + 2] += (tb - cur[i * 3 + 2]) * ease
        // um halo bem leve em volta do cursor, para mostrar onde ele está mesmo parado
        const near = s.hov ? Math.max(0, 1 - Math.hypot(x + 0.5 - s.mx, y + 0.5 - s.my) / 2.2) : 0
        glow[i] *= 0.92
        const bright = (glow[i] * 0.42 + near * near * 0.12) * (v === BG ? 1 : 0.45)
        const tgt = dark ? 255 : (v === BG ? 255 : 0)
        let r = cur[i * 3] + (tgt - cur[i * 3]) * bright * (dark ? 1 : 0.5), gg = cur[i * 3 + 1] + (tgt - cur[i * 3 + 1]) * bright * (dark ? 1 : 0.5), b = cur[i * 3 + 2] + (tgt - cur[i * 3 + 2]) * bright * (dark ? 1 : 0.5)
        // veludo: penteado a favor clareia, contra escurece
        const n = nap[i], an = Math.abs(n)
        if (an > 0.01) { const to = n > 0 ? 255 : 0, k = n > 0 ? an * (dark ? 0.3 : 0.18) : an * (dark ? 0.42 : 0.16); r += (to - r) * k; gg += (to - gg) * k; b += (to - b) * k }
        g.fillStyle = `rgb(${r | 0},${gg | 0},${b | 0})`
        const shrink = an * 0.16, ox = lx[i] * cw * 0.1, oy = ly[i] * ch * 0.1
        const pw = (cw - gap) * (1 - shrink), ph = (ch - gap) * (1 - shrink)
        g.beginPath(); g.roundRect(x * cw + (cw - pw) / 2 + ox, y * ch + (ch - ph) / 2 + oy, pw, ph, Math.min(4, cw * 0.18)); g.fill()
      }
      first = false
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); c.removeEventListener('pointermove', move); c.removeEventListener('pointerleave', leave) }
  }, [dark, rows, inView, items, hd])
  return <canvas ref={cv} aria-hidden="true" className={`block size-full ${className}`} />
}

// o cartão: em cima, a tela de pedrinhas embutida como um visor; embaixo, o produto e a barra de oito partes,
// uma por produto, com a parte do produto da vez enchendo até trocar. Inclina com o mouse e afunda no clique.
function Screen({ it, a, dark, hold, setHold, entry, r }: { it: Item; a: number; dark: boolean; hold: boolean; setHold: (b: boolean) => void; entry: [number, number]; r: React.Ref<HTMLAnchorElement> }) {
  const [tl, setTl] = useState({ rx: 0, ry: 0, gx: 50, gy: 30, on: false })
  return (
    <div style={{ perspective: 1100 }} className="relative z-10">
      <motion.a ref={r} href={it.href} target={it.ext ? '_blank' : undefined} rel={it.ext ? 'noopener' : undefined}
        onPointerEnter={() => setHold(true)} onPointerLeave={() => { setHold(false); setTl(t => ({ ...t, rx: 0, ry: 0, on: false })) }}
        onPointerMove={e => { const b = e.currentTarget.getBoundingClientRect(), px = (e.clientX - b.left) / b.width, py = (e.clientY - b.top) / b.height; setTl({ rx: (0.5 - py) * 5, ry: (px - 0.5) * 6, gx: px * 100, gy: py * 100, on: true }) }}
        whileTap={{ scale: 0.985 }}
        animate={{ rotateX: tl.rx, rotateY: tl.ry, y: tl.on ? -3 : 0 }} transition={{ type: 'spring', stiffness: 140, damping: 22, mass: 0.9 }}
        className="group relative flex h-[480px] flex-col overflow-hidden rounded-[26px] border border-line2 bg-card p-2.5 [transform-style:preserve-3d]"
        style={{ boxShadow: dark ? '0 50px 120px -40px rgba(124,92,255,.55), 0 0 0 1px rgba(255,255,255,.04)' : '0 40px 90px -40px rgba(74,50,200,.45)' }}>
        <span className="relative block h-[306px] shrink-0 overflow-hidden rounded-[19px] border border-line" style={{ background: dark ? '#05050B' : '#F7F6FD' }}>
          <Pixels a={a} dark={dark} rows={HDR} entry={entry} hd />
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[19px] shadow-[inset_0_1px_0_rgba(255,255,255,.08),inset_0_0_30px_rgba(0,0,0,.25)]" />
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 transition-opacity duration-300" style={{ opacity: tl.on ? 1 : 0, background: `radial-gradient(220px circle at ${tl.gx}% ${tl.gy * 1.5}%, ${dark ? 'rgba(235,228,255,.08)' : 'rgba(255,255,255,.3)'}, transparent 62%)` }} />
        </span>
        <span className="relative flex flex-1 flex-col px-2.5 pb-1.5 pt-4" style={{ transform: 'translateZ(24px)' }}>
          <motion.span key={it.id} initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.45, ease: EASE, delay: 0.1 }} className="block">
            <span className="flex items-baseline justify-between gap-3"><span className="text-[20px] font-medium tracking-[-0.02em] text-ink">{it.n}</span><span className="text-[12.5px] text-acc">{it.fn}</span></span>
            <span className="mt-1 block text-[13.5px] leading-snug text-ink2">{it.d}</span>
          </motion.span>
          <span className="mt-auto flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-ink">Conhecer{it.ext ? <ArrowUpRight className="size-3.5" /> : <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />}</span>
            <span aria-hidden="true" className="flex gap-[3px]">
              {ITENS.map((_, j) => (
                <span key={j} className="h-[3px] w-[13px] overflow-hidden rounded-full bg-line2">
                  {j < a && <span className="block h-full bg-acc/45" />}
                  {j === a && <motion.span key={`p${a}${hold}`} className="block h-full origin-left bg-acc" initial={{ scaleX: hold ? 1 : 0 }} animate={{ scaleX: 1 }} transition={{ duration: hold ? 0 : 5, ease: 'linear' }} />}
                </span>
              ))}
            </span>
          </span>
        </span>
      </motion.a>
    </div>
  )
}

// o fundo: a seção começa pela curva do horizonte. Acima dela, o fundo da página, sem emenda;
// abaixo, o céu com estrelas e os feixes de luz saindo de trás da tela. A curva e o recorte usam a mesma elipse.
function Fundo({ dark }: { dark: boolean }) {
  const ray = dark ? '#8B6CFF' : '#7C5CFF'
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="eco-arc absolute inset-0">
        <span className="absolute inset-0" style={{ background: dark ? 'radial-gradient(75% 60% at 50% 40%, #1C1446 0%, #0E0C1F 58%, var(--bg) 100%)' : 'radial-gradient(75% 60% at 50% 40%, #F1EEFF 0%, #E9E5FB 58%, var(--bg) 100%)' }} />
        <span className="eco-stars absolute inset-0" style={{ opacity: dark ? 0.85 : 0.45 }} />
        <span className="eco-stars eco-stars2 absolute inset-0" style={{ opacity: dark ? 0.6 : 0.3 }} />
        <svg viewBox="-600 -520 1200 620" className="eco-rays absolute left-1/2 top-[60%] h-[880px] w-[1700px] -translate-x-1/2 -translate-y-[78%]" style={{ opacity: dark ? 0.7 : 0.42 }}>
          <defs>
            <linearGradient id="ecoray" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor={ray} stopOpacity=".5" /><stop offset=".55" stopColor={ray} stopOpacity=".12" /><stop offset="1" stopColor={ray} stopOpacity="0" /></linearGradient>
            <radialGradient id="ecoglow"><stop offset="0" stopColor={ray} stopOpacity={dark ? 0.5 : 0.26} /><stop offset="1" stopColor={ray} stopOpacity="0" /></radialGradient>
          </defs>
          {[-58, -40, -24, -9, 6, 21, 37, 55].map((a, j) => {
            const w = [5, 7, 4, 9, 6, 8, 4, 6][j], r = 640, q1 = ((a - w / 2) * Math.PI) / 180, q2 = ((a + w / 2) * Math.PI) / 180
            return <path key={j} className="eco-ray" style={{ animationDelay: `${-j * 1.3}s` }} d={`M0,60 L${Math.sin(q1) * r},${60 - Math.cos(q1) * r} L${Math.sin(q2) * r},${60 - Math.cos(q2) * r} Z`} fill="url(#ecoray)" />
          })}
          <ellipse cx="0" cy="40" rx="420" ry="230" fill="url(#ecoglow)" />
        </svg>
      </div>
      <span className="eco-rim absolute inset-0" />
      <span className="absolute inset-x-0 bottom-0 h-40" style={{ background: 'linear-gradient(180deg, transparent, var(--bg))' }} />
    </div>
  )
}

const DY = [-140, -46, 46, 140]
export function Ecossistema() {
  const dark = useDark()
  const box = useRef<HTMLDivElement>(null), card = useRef<HTMLAnchorElement>(null)
  const names = useRef(ITENS.map(() => ({ current: null as HTMLSpanElement | null })))
  const [a, setA] = useState(0), [hold, setHold] = useState(false)
  const inView = useInView(box, { margin: '-15%' })
  useEffect(() => {
    if (hold || !inView || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(() => setA(x => (x + 1) % ITENS.length), 5000)
    return () => clearTimeout(t)
  }, [a, hold, inView])
  const it = ITENS[a]
  // a onda do desenho novo nasce no encaixe do cabo: lado esquerdo para os quatro primeiros, direito para os outros
  const entry: [number, number] = [a < 4 ? -1 : HDC, clamp((240 + DY[a % 4] - 10) / 306, 0, 1) * (HDR - 1)]
  const row = (x: Item, j: number, right: boolean) => (
    <a key={x.id} href={x.href} target={x.ext ? '_blank' : undefined} rel={x.ext ? 'noopener' : undefined}
      onMouseEnter={() => { setA(j); setHold(true) }} onMouseLeave={() => setHold(false)} onFocus={() => setA(j)}
      className={`group relative flex h-[92px] flex-col justify-center ${right ? 'items-start text-left' : 'items-end text-right'}`}>
      <span ref={el => { names.current[j].current = el }} className={`block text-[clamp(24px,2.3vw,34px)] font-medium leading-none tracking-[-0.035em] transition-all duration-500 ease-out-expo ${a === j ? 'text-ink' : 'text-ink/30 group-hover:text-ink/60'} ${a === j ? (right ? 'translate-x-2' : '-translate-x-2') : ''}`}>{x.n}</span>
      <span className={`mt-1.5 block text-[13px] transition-colors duration-500 ${a === j ? 'text-acc' : 'text-mut/70'}`}>{x.fn}</span>
    </a>
  )
  return (
    <section id="ecossistema" aria-labelledby="h-eco" className="relative isolate overflow-hidden px-5 pb-24 pt-32 text-ink md:px-10 md:pb-32 md:pt-44">
      <Fundo dark={dark} />
      <div className="mx-auto max-w-[1240px]">
        <div className="mx-auto max-w-[760px] text-center">
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="eyebrow">Tudo o que a Seven entrega</motion.p>
          <motion.h2 id="h-eco" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: EASE }} className="mt-4 text-[clamp(34px,4.6vw,62px)] font-medium leading-[1.02] tracking-[-0.045em]">Oito produtos, <span className="serif text-acc">um caminho só.</span></motion.h2>
          <p className="mx-auto mt-5 max-w-[52ch] text-[17px] leading-relaxed text-ink2">Passe o mouse num produto para ver o que ele faz. Clique para conhecer.</p>
        </div>

        {/* computador */}
        <div ref={box} className="relative mx-auto mt-16 hidden max-w-[1120px] grid-cols-[1fr_340px_1fr] items-center gap-20 text-acc lg:grid">
          <div className="grid justify-items-end">{ITENS.slice(0, 4).map((x, j) => row(x, j, false))}</div>
          <div className="relative">
            <Screen it={it} a={a} dark={dark} hold={hold} setHold={setHold} entry={entry} r={card} />
            {DY.map((dy, j) => (
              <span key={j} aria-hidden="true">
                <span className={`absolute -left-[8px] z-20 h-5 w-[8px] rounded-l-[4px] border border-r-0 transition-all duration-500 ${a === j ? 'border-acc bg-acc shadow-[0_0_14px_2px_var(--acc)]' : 'border-line2 bg-card'}`} style={{ top: `calc(50% + ${dy}px - 10px)` }} />
                <span className={`absolute -right-[8px] z-20 h-5 w-[8px] rounded-r-[4px] border border-l-0 transition-all duration-500 ${a === j + 4 ? 'border-acc bg-acc shadow-[0_0_14px_2px_var(--acc)]' : 'border-line2 bg-card'}`} style={{ top: `calc(50% + ${dy}px - 10px)` }} />
              </span>
            ))}
          </div>
          <div className="grid justify-items-start">{ITENS.slice(4).map((x, j) => row(x, j + 4, true))}</div>
          {ITENS.map((_, j) => (
            <AnimatedBeam key={j} container={box} from={names.current[j]} to={card} fromSide={j < 4 ? 'right' : 'left'} toSide={j < 4 ? 'left' : 'right'} toDy={DY[j % 4]}
              active={a === j} hot={a === j} duration={2.6} repeatDelay={0} count={2} ease="linear" tail={26} reverse={j >= 4} c1={dark ? '#7C5CFF' : '#4A32C8'} c2={dark ? '#EDE6FF' : '#9C84FF'} width={1.2} dots={false} rail={dark ? 0.12 : 0.16} />
          ))}
        </div>

        {/* celular e tablet: a tela em cima, os produtos em duas colunas embaixo */}
        <div className="mt-12 lg:hidden">
          <a href={it.href} target={it.ext ? '_blank' : undefined} rel={it.ext ? 'noopener' : undefined} className="mx-auto block max-w-[420px] overflow-hidden rounded-[24px] border border-line2 bg-card" style={{ boxShadow: dark ? '0 40px 90px -40px rgba(124,92,255,.5)' : '0 30px 70px -36px rgba(74,50,200,.4)' }}>
            <span className="m-2 block aspect-[30/28] overflow-hidden rounded-[17px] border border-line" style={{ background: dark ? '#05050B' : '#F7F6FD' }}><Pixels a={a} dark={dark} rows={HDR} entry={[15, -1]} hd /></span>
            <span className="block px-5 pb-5 pt-3">
              <span className="block text-[13px] text-acc">{it.fn}</span><span className="block text-[20px] font-medium text-ink">{it.n}</span><span className="mt-1 block text-[13.5px] text-ink2">{it.d}</span>
            </span>
          </a>
          <div className="mx-auto mt-5 grid max-w-[420px] grid-cols-2 gap-2">
            {ITENS.map((x, j) => (
              <button key={x.id} type="button" onClick={() => { setA(j); setHold(true) }} className={`rounded-2xl border px-4 py-3 text-left transition-colors ${a === j ? 'border-acc/50 bg-card' : 'border-line bg-card/40'}`}>
                <span className="block text-[15px] font-medium">{x.n}</span><span className="text-[12px] text-mut">{x.fn}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
