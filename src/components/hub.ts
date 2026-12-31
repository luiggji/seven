// O hub de "Tudo o que a Seven entrega", no molde do #fluxo da landing da Horélia (luiggji/landing_app-horelia,
// initHub em site.js): os produtos dos dois lados, ligados por fios a uma central com tela de pixels. Feixes de luz
// com cauda em degradê correm pelos fios: o pedido sai do nome, entra na central, atravessa a tela e segue pelo cabo
// até o "seu escritório". Sozinha, a central passa por todos os produtos; o mouse ou o toque escolhe um.
// O fundo (o globo com estrelas) é o da Seven e fica no componente; aqui só os fios, a tela e o cartão.
import { gsap as G } from 'gsap'

// cada produto tem a sua cara (V20): a paleta da tela de pixels (do escuro ao claro), a cor da borda do desenho,
// a cor de destaque do cartão e, na Mentoria, a foto da Ellen virando pixels
export type RGB = [number, number, number]
export type HubItem = { t: string; d: string; s: string; c: string; side: 0 | 1; f: string; fk: string; a: string; p: [RGB, RGB, RGB]; e: RGB; img?: string; solid?: boolean }

const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const mulberry = (a: number) => () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
const NS = 'http://www.w3.org/2000/svg'

type Ctx = CanvasRenderingContext2D
const rr = (o: Ctx, x: number, y: number, w: number, h: number, r: number) => { o.beginPath(); o.roundRect(x, y, w, h, r); o.fill() }
const circ = (o: Ctx, x: number, y: number, r: number) => { o.beginPath(); o.arc(x, y, r, 0, Math.PI * 2); o.fill() }
const poly = (o: Ctx, pts: number[]) => { o.beginPath(); o.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) o.lineTo(pts[i], pts[i + 1]); o.closePath(); o.fill() }
const cut = (o: Ctx, fn: () => void) => { o.globalCompositeOperation = 'destination-out'; fn(); o.globalCompositeOperation = 'source-over' }

// os desenhos de cada produto, num quadro pequeno (98 unidades de largura) e lidos em pixels
const SH: Record<string, (o: Ctx) => void> = {
  // o capelo da formatura: a tampa, um respiro, a faixa e a borla
  mentoria: (o) => {
    poly(o, [0, -31, 45, -14, 0, 3, -45, -14])
    o.beginPath(); o.moveTo(-26, 9); o.lineTo(26, 9); o.lineTo(26, 22); o.quadraticCurveTo(0, 32, -26, 22); o.closePath(); o.fill()
    rr(o, 31, -14, 5, 28, 2); rr(o, 27, 12, 13, 12, 3)
  },
  // o cofre
  caixa: (o) => {
    rr(o, -34, -32, 68, 62, 9)
    cut(o, () => { circ(o, -2, -1, 17) })
    circ(o, -2, -1, 10)
    cut(o, () => { circ(o, -2, -1, 3.5); o.fillRect(22, -16, 6, 30) })
    rr(o, -28, 30, 14, 8, 2); rr(o, 14, 30, 14, 8, 2)
  },
  // o 7 do 7Box, com as cores do logo (amarelo e lilás)
  '7box': (o) => {
    o.save(); o.scale(0.052, 0.052); o.translate(-751, -600)
    o.fillStyle = '#F9DB5B'; o.beginPath(); o.moveTo(1412, 123); o.lineTo(1394, 88); o.lineTo(90, 88); o.lineTo(357, 494); o.lineTo(478, 476); o.lineTo(429, 287); o.lineTo(1089, 287); o.lineTo(679, 1026); o.lineTo(777, 1199); o.closePath(); o.fill()
    o.fillStyle = '#C6A1F8'; o.beginPath(); o.moveTo(819, 447); o.lineTo(626, 447); o.lineTo(477, 689); o.lineTo(572, 878); o.closePath(); o.fill()
    o.restore()
  },
  // as barras que sobem
  intel: (o) => {
    rr(o, -36, 10, 14, 24, 3); rr(o, -16, -2, 14, 36, 3); rr(o, 4, -16, 14, 50, 3); rr(o, 24, -30, 14, 64, 3)
  },
  // a peça com a faísca
  estag: (o) => {
    rr(o, -28, -30, 50, 64, 7)
    cut(o, () => { rr(o, -20, -18, 30, 6, 2); rr(o, -20, -4, 34, 6, 2); rr(o, -20, 10, 26, 6, 2) })
    poly(o, [32, -42, 37, -30, 49, -25, 37, -20, 32, -8, 27, -20, 15, -25, 27, -30])
  },
  // a engrenagem
  auto: (o) => {
    circ(o, 0, 0, 25)
    for (let k = 0; k < 8; k += 1) { o.save(); o.rotate((k * Math.PI) / 4); rr(o, -7, -36, 14, 16, 3); o.restore() }
    cut(o, () => circ(o, 0, 0, 10))
  },
  // o alfinete do mapa
  google: (o) => {
    circ(o, 0, -10, 26)
    poly(o, [-22, 2, 22, 2, 0, 38])
    cut(o, () => circ(o, 0, -10, 10))
  },
  // a janela do site
  site: (o) => {
    rr(o, -40, -30, 80, 62, 8)
    cut(o, () => { rr(o, -34, -16, 68, 42, 3); circ(o, -30, -23, 3); circ(o, -21, -23, 3) })
    rr(o, -28, -10, 32, 7, 2); rr(o, -28, 3, 24, 6, 2); rr(o, -28, 14, 18, 6, 2); rr(o, 10, -10, 18, 26, 3)
  },
}

export function initHub(sec: HTMLElement, items: HubItem[]) {
  const box = sec.querySelector<HTMLElement>('[data-cx]')
  if (!box) return () => {}
  const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = sec) => r.querySelector(s) as T
  const card = $('.cx-card', box), cv = $<HTMLCanvasElement>('.cx-px', card), svg = $<SVGSVGElement>('.cx-wires')
  const g = cv.getContext('2d')!
  const names = Array.from(box.querySelectorAll<HTMLButtonElement>('.cx-n'))
  const tEl = $('.cx-t', card), dEl = $('.cx-d', card), goEl = $<HTMLAnchorElement>('.cx-go', card), bar = $('.cx-bar i', card), dock = $('.cx-dock', box)
  const mqS = matchMedia('(max-width: 760px)')
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const anim = !still
  const canHover = matchMedia('(hover: hover)').matches
  const ITEMS = items
  const off: (() => void)[] = []
  const on = <K extends keyof HTMLElementEventMap>(el: HTMLElement | Window, ev: K, fn: (e: HTMLElementEventMap[K]) => void) => { el.addEventListener(ev, fn as EventListener); off.push(() => el.removeEventListener(ev, fn as EventListener)) }

  /* ----- a tela de pixels ----- */
  const COLS = 20, ROWS = 21, N = COLS * ROWS
  const offc = document.createElement('canvas'); offc.width = COLS * 8; offc.height = ROWS * 8
  const o = offc.getContext('2d', { willReadFrequently: true })!
  const rnd = mulberry(7311)
  const jit = new Float32Array(N), gap = new Uint8Array(N), fade = new Float32Array(N)
  for (let r = 0; r < ROWS; r += 1) for (let c = 0; c < COLS; c += 1) {
    const i = r * COLS + c
    jit[i] = 0.78 + rnd() * 0.22; gap[i] = rnd() < 0.035 ? 1 : 0
    fade[i] = clamp((ROWS - 1 - r) / (ROWS * 0.4), 0, 1)
  }
  const grad3 = (P: [RGB, RGB, RGB], t: number, q: number) => { const a = t < 0.5 ? P[0] : P[1], b = t < 0.5 ? P[1] : P[2], u = t < 0.5 ? t / 0.5 : (t - 0.5) / 0.5; return lerp(a[q], b[q], u) }
  const fields = new Map<HubItem, Float32Array>()
  const fieldOf = (it: HubItem) => {
    let F = fields.get(it)
    if (F) return F
    F = new Float32Array(N * 3)
    for (let i = 0; i < N; i += 1) {
      const c = i % COLS, r = (i / COLS) | 0
      const t = clamp((c / (COLS - 1)) * 0.62 + (1 - r / (ROWS - 1)) * 0.38, 0, 1)
      const k = jit[i] * (0.22 + 0.78 * fade[i]) * (gap[i] ? 0.2 : 0.95)
      for (let q = 0; q < 3; q += 1) F[i * 3 + q] = grad3(it.p, t, q) * k
    }
    fields.set(it, F); return F
  }
  let pal: HubItem = ITEMS[0], FIELD = fieldOf(pal)
  // fotos que viram pixels (Mentoria): carregam uma vez; quando chegam, a tela se refaz se o produto ainda estiver aberto
  const imgs: Record<string, HTMLImageElement> = {}
  ITEMS.forEach(it => { if (!it.img) return; const im = new Image(); im.src = it.img; im.onload = () => { if (pal === it && types) setShape(it.s, it.side, true) }; imgs[it.s] = im })
  const imgCol = new Float32Array(N * 3)
  const mask = (key: string) => {
    o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, offc.width, offc.height)
    const im = imgs[key]
    if (im && im.complete && im.naturalWidth) {
      // a foto em duas cores da paleta: cada quadradinho pega a luz média do pedaço da foto
      const s2 = Math.max(offc.width / im.naturalWidth, (offc.height * 0.86) / im.naturalHeight)
      const w2 = im.naturalWidth * s2, h2 = im.naturalHeight * s2
      o.drawImage(im, (offc.width - w2) / 2, 0, w2, h2)
      const px = o.getImageData(0, 0, offc.width, offc.height).data
      const ty = new Uint8Array(N)
      for (let r = 0; r < ROWS; r += 1) for (let c = 0; c < COLS; c += 1) {
        let L = 0, A = 0
        for (let y = 0; y < 8; y += 1) for (let x = 0; x < 8; x += 1) { const k = ((r * 8 + y) * offc.width + c * 8 + x) * 4; const al = px[k + 3] / 255; A += al; L += ((px[k] * 0.3 + px[k + 1] * 0.55 + px[k + 2] * 0.15) / 255) * al }
        const i = r * COLS + c
        if (A / 64 < 0.5) continue
        const l = clamp(L / A, 0, 1), t = clamp((l - 0.08) * 1.25, 0, 1)
        ty[i] = 3
        for (let q = 0; q < 3; q += 1) imgCol[i * 3 + q] = lerp(grad3(pal.p, t, q) * 0.55, pal.e[q], Math.pow(t, 2.2)) * (0.6 + 0.4 * fade[i] + 0.12)
      }
      return ty
    }
    const u = offc.width / 98
    o.setTransform(u, 0, 0, u, offc.width / 2, offc.height * 0.37)
    o.fillStyle = '#fff'
    ;(SH[key] || SH.site)(o)
    const data = o.getImageData(0, 0, offc.width, offc.height).data
    const m = new Uint8Array(N), cor = new Uint8Array(N)
    for (let r = 0; r < ROWS; r += 1) for (let c = 0; c < COLS; c += 1) {
      let sum = 0, R = 0, Gs = 0, B = 0
      for (let y = 0; y < 8; y += 1) for (let x = 0; x < 8; x += 1) { const k = ((r * 8 + y) * offc.width + c * 8 + x) * 4, a2 = data[k + 3]; sum += a2; R += data[k] * a2; Gs += data[k + 1] * a2; B += data[k + 2] * a2 }
      const i = r * COLS + c
      m[i] = sum / (64 * 255) > 0.42 ? 1 : 0
      if (m[i] && Math.min(R, Gs, B) / sum < 225) {
        // célula colorida (um logo com cores): guarda a cor média
        cor[i] = 1; const k = (0.78 + jit[i] * 0.22) * (0.55 + 0.45 * fade[i])
        imgCol[i * 3] = (R / sum) * k; imgCol[i * 3 + 1] = (Gs / sum) * k; imgCol[i * 3 + 2] = (B / sum) * k
      }
    }
    const ty = new Uint8Array(N)
    for (let i = 0; i < N; i += 1) {
      if (!m[i]) continue
      if (cor[i]) { ty[i] = 3; continue }
      const c = i % COLS, r = (i / COLS) | 0
      const edge = (c > 0 && !m[i - 1]) || (c < COLS - 1 && !m[i + 1]) || (r > 0 && !m[i - COLS]) || (r < ROWS - 1 && !m[i + COLS])
      ty[i] = edge ? 2 : 1
    }
    return ty
  }
  const colOf = (i: number, ty: number, out: Float32Array, at: number) => {
    if (ty === 0) { out[at] = FIELD[i * 3]; out[at + 1] = FIELD[i * 3 + 1]; out[at + 2] = FIELD[i * 3 + 2]; return }
    if (ty === 3) { out[at] = imgCol[i * 3]; out[at + 1] = imgCol[i * 3 + 1]; out[at + 2] = imgCol[i * 3 + 2]; return }
    if (ty === 1 && pal.solid) { const k = 0.62 + jit[i] * 0.2; out[at] = pal.e[0] * k; out[at + 1] = pal.e[1] * k; out[at + 2] = pal.e[2] * k; return }
    if (ty === 1) { const d = pal.p[0]; out[at] = d[0] * 0.18; out[at + 1] = d[1] * 0.18; out[at + 2] = d[2] * 0.18; return }
    const k = (0.72 + jit[i] * 0.28) * (0.35 + 0.65 * fade[i])
    out[at] = pal.e[0] * k; out[at + 1] = pal.e[1] * k; out[at + 2] = pal.e[2] * k
  }
  const cur = new Float32Array(N * 3), from = new Float32Array(N * 3), to = new Float32Array(N * 3)
  const st = new Float32Array(N).fill(-1), tw = new Float32Array(N)
  const spot = { x: -10, y: -10, a: 0 }
  let types: Uint8Array | null = null, waveT = -1e6, waveDir = 0, lastPal: HubItem | null = null
  const FLIP = 320
  const setShape = (key: string, dir: number, instant?: boolean) => {
    const nt = mask(key), now = performance.now()
    for (let i = 0; i < N; i += 1) {
      colOf(i, nt[i], to, i * 3)
      if (instant || !types) { cur[i * 3] = to[i * 3]; cur[i * 3 + 1] = to[i * 3 + 1]; cur[i * 3 + 2] = to[i * 3 + 2]; st[i] = -1; continue }
      if (nt[i] === types[i] && st[i] < 0 && pal === lastPal) continue
      from[i * 3] = cur[i * 3]; from[i * 3 + 1] = cur[i * 3 + 1]; from[i * 3 + 2] = cur[i * 3 + 2]
      const c = i % COLS, r = (i / COLS) | 0, x = dir ? COLS - 1 - c : c
      st[i] = now + 120 + x * 26 + r * 5 + rnd() * 110
    }
    types = nt; lastPal = pal; waveT = now + 60; waveDir = dir
  }
  let W = 0, H = 0, dpr = 1
  const sizeScreen = () => { const r = cv.getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr) }
  const drawScreen = (now: number) => {
    if (!W) return
    g.setTransform(dpr, 0, 0, dpr, 0, 0)
    g.fillStyle = '#0A0918'; g.fillRect(0, 0, W, H)
    const cw = W / COLS, ch = H / ROWS, p = Math.max(1, cw * 0.13)
    const wx = (now - waveT) / 760
    const band = ((now / 5200) % 1) * 1.8 - 0.4
    if (anim && Math.random() < 0.32) { const i = (Math.random() * N) | 0; if (types && types[i] === 0 && !gap[i]) tw[i] = 1 }
    for (let i = 0; i < N; i += 1) {
      const c = i % COLS, r = (i / COLS) | 0
      let R = cur[i * 3], Gc = cur[i * 3 + 1], B = cur[i * 3 + 2]
      if (st[i] >= 0) {
        const t = (now - st[i]) / FLIP
        if (t >= 1) { R = to[i * 3]; Gc = to[i * 3 + 1]; B = to[i * 3 + 2]; st[i] = -1 }
        else if (t <= 0) { R = from[i * 3]; Gc = from[i * 3 + 1]; B = from[i * 3 + 2] }
        else {
          const e = t * t * (3 - 2 * t), f = Math.sin(Math.PI * t)
          R = lerp(from[i * 3], to[i * 3], e) + 120 * f; Gc = lerp(from[i * 3 + 1], to[i * 3 + 1], e) + 120 * f; B = lerp(from[i * 3 + 2], to[i * 3 + 2], e) + 160 * f
        }
        cur[i * 3] = R; cur[i * 3 + 1] = Gc; cur[i * 3 + 2] = B
      }
      let k = 1
      if (wx > -0.2 && wx < 1.3) { const xn = waveDir ? 1 - c / (COLS - 1) : c / (COLS - 1); const d = (xn - wx) * 5; k += Math.exp(-d * d) * 0.55 * fade[i] }
      if (types && types[i] === 0) { const d = ((c / COLS) * 0.6 + (r / ROWS) * 0.4 - band) * 9; k += Math.exp(-d * d) * 0.22 }
      let w = 0
      if (tw[i] > 0.01) { w = tw[i] * 120; tw[i] *= 0.93 }
      if (spot.a > 0.01) { const sx2 = c - spot.x, sy2 = r - spot.y; const q = Math.exp(-(sx2 * sx2 + sy2 * sy2) / 7) * spot.a; k += q * 0.45; w += q * 70 }
      g.fillStyle = `rgb(${Math.min(255, R * k + w * 0.9) | 0},${Math.min(255, Gc * k + w * 0.9) | 0},${Math.min(255, B * k + w) | 0})`
      g.fillRect(c * cw + p / 2, r * ch + p / 2, cw - p, ch - p)
    }
  }

  /* ----- fios, cabos e feixes (SVG por cima da seção) ----- */
  const defs = svg.querySelector('defs') || svg.appendChild(document.createElementNS(NS, 'defs'))
  const mk = (tag: string, attrs: Record<string, string>, parent: Element = svg) => { const el = document.createElementNS(NS, tag); Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v)); parent.appendChild(el); return el as SVGElement & SVGGeometryElement }
  const grad = (id: string, x1: number, y1: number, x2: number, y2: number, stops: [string, string, string][]) => {
    let el = svg.querySelector<SVGElement>(`#${id}`)
    if (!el) { el = mk('linearGradient', { id, gradientUnits: 'userSpaceOnUse' }, defs); stops.forEach(([o2, col, op]) => mk('stop', { offset: o2, 'stop-color': col, 'stop-opacity': op }, el!)) }
    el.setAttribute('x1', String(x1)); el.setAttribute('y1', String(y1)); el.setAttribute('x2', String(x2)); el.setAttribute('y2', String(y2))
  }
  const halos = names.map(() => mk('path', { class: 'cx-wh' }))
  const wires = names.map(() => mk('path', { class: 'cx-w' }))
  const cableG = [mk('path', { class: 'cx-cable-glow', stroke: 'url(#cx-gl)' }), mk('path', { class: 'cx-cable-glow', stroke: 'url(#cx-gr)' })]
  const cable = [mk('path', { class: 'cx-cable', stroke: 'url(#cx-gl)' }), mk('path', { class: 'cx-cable', stroke: 'url(#cx-gr)' })]
  const down = mk('path', { class: 'cx-down' })

  type Run = { t0: number; dur: number; seg: number; power: number; onEnd: (() => void) | null }
  type Slot = { gr: SVGElement; el: SVGElement; gl: SVGElement; run: Run | null }
  type Track = { src: SVGGeometryElement; L: number; slots: Slot[] }
  let bid = 0
  const stops: SVGElement[] = []
  const tracks: Track[] = []
  const track = (src: SVGGeometryElement, slots = 2) => {
    const t: Track = { src, L: 0, slots: [] }
    for (let k = 0; k < slots; k += 1) {
      bid += 1; const id = `cx-b${bid}`
      const gr = mk('linearGradient', { id, gradientUnits: 'userSpaceOnUse' }, defs)
      ;([['0', '#3A28A8', '0'], ['.5', '#7C5CFF', '.5'], ['.88', '#D6CCFF', '1'], ['1', '#FFFFFF', '1']] as const).forEach(([o2, c, op]) => { const st = mk('stop', { offset: o2, 'stop-color': c, 'stop-opacity': op }, gr); if (o2 !== '1') stops.push(st) })
      const gl = mk('path', { class: 'cx-beam cx-beam-g', stroke: `url(#${id})` })
      const el = mk('path', { class: 'cx-beam', stroke: `url(#${id})` })
      t.slots.push({ gr, el, gl, run: null })
    }
    tracks.push(t)
    return t
  }
  const wireT = wires.map(w => track(w)), cableT = cable.map(c => track(c)), downT = track(down)
  const measure = () => tracks.forEach(t => {
    const d = t.src.getAttribute('d') || ''
    try { t.L = d ? t.src.getTotalLength() : 0 } catch { t.L = 0 }
    t.slots.forEach(s => { s.el.setAttribute('d', d); s.gl.setAttribute('d', d) })
  })
  const calls: gsap.core.Tween[] = []
  const later = (s: number, fn: () => void) => { calls.push(G.delayedCall(s, fn)) }
  const beam = (t: Track, { dur = 1.2, seg = 110, power = 1, delay = 0, onEnd = null as (() => void) | null } = {}) => {
    if (!anim || !t.L) { if (onEnd) later(delay + 0.3, onEnd); return }
    const s = t.slots.find(q => !q.run) || t.slots.reduce((a, b) => (a.run!.t0 < b.run!.t0 ? a : b))
    s.run = { t0: performance.now() + delay * 1000, dur, seg: Math.min(seg, t.L * 0.7), power, onEnd }
  }
  const easeB = (x: number) => 0.5 - 0.5 * Math.cos(Math.PI * x)
  const drawBeams = (now: number) => {
    for (const t of tracks) for (const s of t.slots) {
      const r = s.run
      if (!r) continue
      const x = (now - r.t0) / (r.dur * 1000)
      if (x < 0) continue
      if (x >= 1) { s.run = null; s.el.style.opacity = '0'; s.gl.style.opacity = '0'; if (r.onEnd) r.onEnd(); continue }
      const head = easeB(x) * (t.L + r.seg)
      const a = Math.max(0, head - r.seg), b = Math.min(t.L, head)
      if (b - a < 0.5) { s.el.style.opacity = '0'; s.gl.style.opacity = '0'; continue }
      const P1 = t.src.getPointAtLength(a), P2 = t.src.getPointAtLength(b)
      s.gr.setAttribute('x1', P1.x.toFixed(1)); s.gr.setAttribute('y1', P1.y.toFixed(1))
      s.gr.setAttribute('x2', (P2.x + 0.01).toFixed(2)); s.gr.setAttribute('y2', P2.y.toFixed(1))
      const dash = `${(b - a).toFixed(1)} ${(t.L * 2 + 10).toFixed(1)}`, offs = (-a).toFixed(1)
      s.el.style.strokeDasharray = dash; s.el.style.strokeDashoffset = offs
      s.gl.style.strokeDasharray = dash; s.gl.style.strokeDashoffset = offs
      s.el.style.opacity = String(r.power); s.gl.style.opacity = (r.power * 0.5).toFixed(2)
    }
  }

  // a altura do globo da Seven numa ponta da seção (a mesma elipse do .eco-arc: rx = --rx da largura, ry e centro em px)
  const arcY = (x: number, sw: number) => {
    const cs = getComputedStyle(sec), rxp = parseFloat(cs.getPropertyValue('--arc-rx')) || 1.4, ry = parseFloat(cs.getPropertyValue('--arc-ry')) || 1700, cy = parseFloat(cs.getPropertyValue('--arc-cy')) || 1760
    const u = (x - sw / 2) / (sw * rxp)
    return cy - ry * Math.sqrt(Math.max(0, 1 - u * u))
  }
  const layout = () => {
    const sr = sec.getBoundingClientRect(), cr = card.getBoundingClientRect()
    if (!sr.width || !cr.width) return // escondida (outra página aberta): mede de novo quando aparecer
    const sx = (x: number) => x - sr.left, sy = (y: number) => y - sr.top
    const small = mqS.matches
    svg.setAttribute('viewBox', `0 0 ${sr.width.toFixed(0)} ${sr.height.toFixed(0)}`)
    const midY = sy(cr.top + cr.height * 0.5)
    const left = names.filter((_, i) => !ITEMS[i].side), right = names.filter((_, i) => ITEMS[i].side)
    names.forEach((b, i) => {
      const pr = b.querySelector('.cx-port')!.getBoundingClientRect()
      const px = sx(pr.left + pr.width / 2), py = sy(pr.top + pr.height / 2)
      let ex: number, ey: number
      if (small) { ex = sx(cr.left) + 1; ey = midY + (i - (names.length - 1) / 2) * 11 }
      else {
        const list = ITEMS[i].side ? right : left, k = list.indexOf(b), n = list.length
        ex = ITEMS[i].side ? sx(cr.right) - 1 : sx(cr.left) + 1; ey = midY + (k - (n - 1) / 2) * 17
      }
      const dx = (ex - px) * 0.56
      // as entradas correm do nome para a central; as saídas, da central para o nome
      const d = ITEMS[i].side && !small
        ? `M${ex.toFixed(1)} ${ey.toFixed(1)} C${(ex - dx).toFixed(1)} ${ey.toFixed(1)} ${(px + dx).toFixed(1)} ${py.toFixed(1)} ${px.toFixed(1)} ${py.toFixed(1)}`
        : `M${px.toFixed(1)} ${py.toFixed(1)} C${(px + dx).toFixed(1)} ${py.toFixed(1)} ${(ex - dx).toFixed(1)} ${ey.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`
      wires[i].setAttribute('d', d); halos[i].setAttribute('d', d)
    })
    const SW = sr.width
    if (!small) {
      const lx = sx(cr.left) - 17, rx = sx(cr.right) + 17
      // o cabo sai reto do meio da central, passa entre as linhas de nomes e faz uma curva longa até sair da seção:
      // o da esquerda desce até o pé, o da direita sobe até a borda do globo
      const nl = Math.min(...left.map(b => sx(b.getBoundingClientRect().left))) - 40
      const nr = Math.max(...right.map(b => sx(b.getBoundingClientRect().right))) + 40
      const xL = -16, yL = sr.height - 60
      const xR = SW + 16, yR = Math.max(14, arcY(SW, SW) - 10)
      const lD = `M${xL} ${yL.toFixed(1)} C${(xL + (nl - xL) * 0.18).toFixed(1)} ${(yL - (yL - midY) * 0.66).toFixed(1)} ${(nl - (nl - xL) * 0.46).toFixed(1)} ${midY.toFixed(1)} ${nl.toFixed(1)} ${midY.toFixed(1)} L${lx.toFixed(1)} ${midY.toFixed(1)}`
      const rD = `M${rx.toFixed(1)} ${midY.toFixed(1)} L${nr.toFixed(1)} ${midY.toFixed(1)} C${(nr + (xR - nr) * 0.46).toFixed(1)} ${midY.toFixed(1)} ${(xR - (xR - nr) * 0.18).toFixed(1)} ${(yR + (midY - yR) * 0.66).toFixed(1)} ${xR} ${yR.toFixed(1)}`
      grad('cx-gl', xL, 0, lx, 0, [['0', '#3A28A8', '.4'], ['.5', '#6A4CF0', '.62'], ['1', '#C9BCFF', '.95']])
      grad('cx-gr', rx, 0, xR, 0, [['0', '#C9BCFF', '.95'], ['.5', '#6A4CF0', '.62'], ['1', '#3A28A8', '.4']])
      ;[cable[0], cableG[0]].forEach(el => el.setAttribute('d', lD))
      ;[cable[1], cableG[1]].forEach(el => el.setAttribute('d', rD))
      cable.concat(cableG).forEach(el => { el.style.display = '' })
    } else cable.concat(cableG).forEach(el => { el.style.display = 'none'; el.setAttribute('d', '') })
    const dr = dock.getBoundingClientRect()
    const bx = sx(cr.left + cr.width / 2), by = sy(cr.bottom) + 18, tx = sx(dr.left + dr.width / 2), ty = sy(dr.top)
    const dd = Math.abs(tx - bx) < 2 ? `M${bx.toFixed(1)} ${by.toFixed(1)} L${tx.toFixed(1)} ${ty.toFixed(1)}`
      : `M${bx.toFixed(1)} ${by.toFixed(1)} C${bx.toFixed(1)} ${((by + ty) / 2).toFixed(1)} ${tx.toFixed(1)} ${((by + ty) / 2).toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)}`
    down.setAttribute('d', dd)
    measure()
    sizeScreen(); if (types) drawScreen(performance.now())
  }

  /* ----- a etiqueta da tela, o cartão que inclina de leve e os pixels que acendem sob o cursor ----- */
  const chip = $('.cx-chip', card), chipT = $('b', chip), chipN = { n: 0 }
  const sheen = $('.cx-sheen', card)
  const plugs = { l: $('.cx-pl', card), r: $('.cx-pr', card), b: $('.cx-pb', card) }
  const flash = (el: HTMLElement | null) => { if (!el) return; el.classList.remove('is-in'); void el.offsetWidth; el.classList.add('is-in') }
  if (canHover && anim) {
    G.set(card, { transformPerspective: 1000 })
    const rx2 = G.quickTo(card, 'rotationX', { duration: 0.7, ease: 'power3.out' })
    const ry2 = G.quickTo(card, 'rotationY', { duration: 0.7, ease: 'power3.out' })
    on(card, 'pointerenter', () => { G.to(spot, { a: 1, duration: 0.4 }) })
    on(card, 'pointermove', (e) => {
      const r = card.getBoundingClientRect(), u = (e.clientX - r.left) / r.width, v = (e.clientY - r.top) / r.height
      rx2((0.5 - v) * 5); ry2((u - 0.5) * 6)
      sheen.style.setProperty('--sx', `${(u * 100).toFixed(1)}%`); sheen.style.setProperty('--sy', `${(v * 100).toFixed(1)}%`)
      const sr2 = cv.getBoundingClientRect()
      spot.x = ((e.clientX - sr2.left) / sr2.width) * COLS - 0.5; spot.y = ((e.clientY - sr2.top) / sr2.height) * ROWS - 0.5
    })
    on(card, 'pointerleave', () => { rx2(0); ry2(0); G.to(spot, { a: 0, duration: 0.6 }) })
  }

  /* ----- o fluxo: um feixe chega à central, atravessa a tela e segue adiante ----- */
  let curI = -1, live = false, auto = anim, hold = false, lastFlow = 0
  let barTw: gsap.core.Tween | null = null
  const AUTO = 4.2
  const startBar = () => {
    if (barTw) barTw.kill()
    if (!anim) return
    barTw = G.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: AUTO, ease: 'none', paused: !auto || hold || !live, onComplete: () => { if (auto && !hold && live) select((curI + 1) % ITEMS.length) } })
  }
  const cross = (dir: number) => { waveT = performance.now(); waveDir = dir }
  const flow = (i: number, change: boolean) => {
    lastFlow = performance.now()
    const it = ITEMS[i], small = mqS.matches, out = it.side && !small
    const pw = change ? 1 : 0.7
    const arrive = (dir: number) => {
      if (curI !== i) return
      flash(dir ? plugs.r : plugs.l)
      if (change) { card.classList.remove('is-hit'); void card.offsetWidth; card.classList.add('is-hit'); setShape(it.s, dir) } else cross(dir)
    }
    if (out) {
      // a saída: o pedido chega pelo cabo da esquerda, atravessa a central e sai pelo fio até o nome
      beam(cableT[0], { dur: 1.15, seg: 190, power: pw, onEnd: () => {
        arrive(0)
        beam(wireT[i], { dur: 0.95, seg: 100, power: pw, delay: 0.32 })
        beam(cableT[1], { dur: 1.5, seg: 160, power: pw * 0.55, delay: 0.38 })
        flash(plugs.b); beam(downT, { dur: 0.8, seg: 46, power: pw, delay: 0.3 })
      } })
    } else {
      // a entrada: o pedido corre pelo fio do nome até a central e segue pelo cabo da direita e até o seu escritório
      beam(wireT[i], { dur: 0.95, seg: 100, power: pw, onEnd: () => {
        arrive(small ? 0 : it.side)
        if (!small) beam(cableT[1], { dur: 1.4, seg: 190, power: pw, delay: 0.3 })
        later(0.3, () => flash(plugs.b))
        beam(downT, { dur: 0.8, seg: 46, power: pw, delay: 0.3 })
      } })
    }
  }
  const hex = (c: RGB) => `rgb(${c[0]},${c[1]},${c[2]})`
  // a cor do produto no cartão, nos nomes, nos fios e nos feixes
  const paint = (it: HubItem) => {
    box.style.setProperty('--cx-a', it.a)
    card.dataset.f = it.fk
    const fEl = card.querySelector('.cx-f'); if (fEl) fEl.textContent = it.f
    for (let k = 0; k < stops.length; k += 3) { stops[k].setAttribute('stop-color', hex(it.p[0])); stops[k + 1]?.setAttribute('stop-color', it.a); stops[k + 2]?.setAttribute('stop-color', hex(it.e)) }
  }
  const setGo = (i: number) => { const b = names[i]; if (goEl) { goEl.href = b.dataset.href || '#'; goEl.target = b.dataset.ext ? '_blank' : ''; goEl.rel = b.dataset.ext ? 'noopener' : ''; goEl.setAttribute('aria-label', `Conhecer ${ITEMS[i].t}`) } }
  const select = (i: number, instant?: boolean) => {
    if (i === curI) return
    const it = ITEMS[i]; curI = i
    pal = it; FIELD = fieldOf(it); paint(it)
    names.forEach((b, k) => { b.classList.toggle('is-on', k === i); b.setAttribute('aria-pressed', k === i ? 'true' : 'false') })
    wires.forEach((w, k) => w.classList.toggle('is-on', k === i))
    halos.forEach((w, k) => w.classList.toggle('is-on', k === i))
    setGo(i)
    if (!anim || instant) {
      tEl.textContent = it.t; dEl.textContent = it.d
      setShape(it.s, it.side, true)
      chipT.textContent = it.c; chip.classList.add('is-on')
      startBar()
      return
    }
    // o fio do produto escolhido se desenha
    const wl = wireT[i].L
    if (wl) G.fromTo(wires[i], { strokeDasharray: `${wl} ${wl}`, strokeDashoffset: wl }, { strokeDashoffset: 0, duration: 0.55, ease: 'power2.out', overwrite: true, onComplete: () => { wires[i].style.strokeDasharray = '' } })
    // a etiqueta some e volta escrita depois que a tela se refaz
    G.killTweensOf(chipN)
    chip.classList.remove('is-on')
    later(1.45, () => {
      if (curI !== i) return
      chipT.textContent = ''; chip.classList.add('is-on'); chipN.n = 0
      G.to(chipN, { n: it.c.length, duration: Math.min(0.9, it.c.length * 0.028), ease: 'none', delay: 0.1, onUpdate: () => { chipT.textContent = it.c.slice(0, chipN.n | 0) } })
    })
    flow(i, true)
    G.to([tEl, dEl], { opacity: 0, y: -6, duration: 0.2, ease: 'power2.in', overwrite: true, onComplete: () => {
      tEl.textContent = it.t; dEl.textContent = it.d
      G.fromTo([tEl, dEl], { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.55, ease: 'expo.out', stagger: 0.05 })
    } })
    startBar()
  }

  names.forEach((b, i) => {
    on(b, 'click', () => { auto = false; select(i); if (barTw) barTw.pause() })
    on(b, 'focus', () => select(i))
    if (canHover) on(b, 'pointerenter', () => select(i))
  })
  if (canHover) {
    on(box, 'pointerenter', () => { hold = true; if (barTw) barTw.pause() })
    on(box, 'pointerleave', () => { hold = false; if (barTw && auto && live) barTw.resume() })
  }

  // medidas: ao abrir, ao mudar de tamanho e quando as fontes chegam
  const ro = new ResizeObserver(() => layout()); ro.observe(box)
  on(window, 'resize', layout)
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => layout())
  layout()
  select(0, true)
  drawScreen(performance.now())

  const io = new IntersectionObserver(([e]) => {
    live = e.isIntersecting
    sec.classList.toggle('is-live', e.isIntersecting)
    if (barTw) { if (live && auto && !hold) barTw.resume(); else barTw.pause() }
  }, { rootMargin: '0px 0px -15% 0px' })
  io.observe(box)

  // os outros fios também levam luz de vez em quando, bem fraca: a central nunca para de receber
  const nextAmb = names.map((_, k) => performance.now() + 1500 + k * 900 + Math.random() * 3000)
  let sf = 0
  const tick = () => {
    if (!live || document.hidden) return
    const now = performance.now()
    sf += 1
    if (sf % 2 === 0 || now - waveT < 2200 || spot.a > 0.01) drawScreen(now)
    drawBeams(now)
    // parado num nome, o fluxo se repete; os outros fios recebem uma luz fraca de tempos em tempos
    if ((hold || !auto) && curI >= 0 && now - lastFlow > 3600) flow(curI, false)
    for (let k = 0; k < names.length; k += 1) {
      if (now < nextAmb[k]) continue
      nextAmb[k] = now + 5200 + Math.random() * 5200
      if (k !== curI) beam(wireT[k], { dur: 1.5, seg: 80, power: 0.32 })
    }
  }
  if (anim) G.ticker.add(tick)

  return () => {
    G.ticker.remove(tick); ro.disconnect(); io.disconnect(); off.forEach(f => f())
    calls.forEach(c => c.kill()); if (barTw) barTw.kill()
    G.killTweensOf([card, chipN, spot, tEl, dEl, ...wires])
    svg.querySelectorAll('path, linearGradient').forEach(el => el.remove())
  }
}
