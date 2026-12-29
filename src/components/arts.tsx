// Ilustrações de produto feitas em código para Tecnologia e Presença (nada de imagem genérica).
// Cada uma reage ao hover do cartão (classe group no pai).
// Escalam para qualquer tamanho (SVG) e reagem ao hover do cartão (classe group no pai).

type P = { labels?: boolean; className?: string }

// Tecnologia: o chip de vidro roxo do estagiário, com o 7 gravado no núcleo e trilhas de luz saindo dele.
// No hover, o chip sobe e as trilhas acendem.
const MARK: [number, number][][] = [[[3, 69], [51, 15], [198, 3], [136, 48]], [[56, 124], [136, 50], [131, 124], [53, 198]], [[136, 48], [198, 4], [177, 79], [131, 124]]]
const K = 64, CX = 240, CY = 136
const ISO = `matrix(${0.707 * K} ${0.41 * K} ${-0.707 * K} ${0.41 * K} ${CX} ${CY})`
export function TecArt({ className = '' }: P) {
  const pins: number[] = [-0.75, -0.45, -0.15, 0.15, 0.45, 0.75]
  const traces = [
    'M 172 160 L 120 190 L 60 190', 'M 186 168 L 150 189 L 150 250', 'M 294 168 L 330 189 L 330 250', 'M 308 160 L 360 190 L 420 190',
    'M 172 112 L 120 82 L 60 82', 'M 200 96 L 160 72 L 160 30', 'M 280 96 L 320 72 L 320 30', 'M 308 112 L 360 82 L 420 82',
  ]
  return (
    <svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" className={`tc3 absolute inset-0 size-full ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id="t3bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#120E2B" /><stop offset="1" stopColor="#2A1F66" /></linearGradient>
        <radialGradient id="t3glow" cx=".5" cy=".46" r=".46"><stop offset="0" stopColor="#8B6BFF" stopOpacity=".6" /><stop offset="1" stopColor="#8B6BFF" stopOpacity="0" /></radialGradient>
        <linearGradient id="t3top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#B9A3FF" stopOpacity=".95" /><stop offset=".55" stopColor="#7C5CFF" stopOpacity=".85" /><stop offset="1" stopColor="#4A32C8" stopOpacity=".9" /></linearGradient>
        <linearGradient id="t3sideL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5B3FE0" /><stop offset="1" stopColor="#2A1F66" /></linearGradient>
        <linearGradient id="t3sideR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3B2B92" /><stop offset="1" stopColor="#1A1440" /></linearGradient>
        <linearGradient id="t3trace" x1="0" x2="1"><stop offset="0" stopColor="#E6DCFF" stopOpacity="0" /><stop offset=".5" stopColor="#E6DCFF" /><stop offset="1" stopColor="#E6DCFF" stopOpacity="0" /></linearGradient>
        <pattern id="t3dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="1.2" cy="1.2" r=".9" fill="rgba(255,255,255,.07)" /></pattern>
      </defs>
      <rect width="480" height="300" fill="url(#t3bg)" />
      <rect width="480" height="300" fill="url(#t3dots)" />
      <ellipse cx="240" cy="140" rx="210" ry="125" fill="url(#t3glow)" />
      {/* trilhas da placa */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {traces.map((d, i) => <path key={'r' + i} d={d} stroke="rgba(201,184,255,.22)" strokeWidth="1.6" />)}
        {traces.map((d, i) => <path key={'f' + i} className="flow" style={{ ['--d' as string]: `${i * 0.35}s` }} d={d} stroke="#E6DCFF" strokeWidth="2" pathLength={1} strokeDasharray=".14 1" />)}
        {traces.map((d, i) => { const m = d.match(/(-?[\d.]+) (-?[\d.]+)$/)!; return <circle key={'c' + i} cx={m[1]} cy={m[2]} r="3" fill="#1A1440" stroke="rgba(201,184,255,.55)" strokeWidth="1.2" /> })}
      </g>
      {/* o chip */}
      <g className="chip">
        <ellipse cx="240" cy="196" rx="118" ry="26" fill="#05030F" opacity=".45" />
        <polygon points={`${CX - 1.414 * K * 0.92},${CY} ${CX},${CY + 0.82 * K * 0.92} ${CX},${CY + 0.82 * K * 0.92 + 16} ${CX - 1.414 * K * 0.92},${CY + 16}`} fill="url(#t3sideL)" />
        <polygon points={`${CX + 1.414 * K * 0.92},${CY} ${CX},${CY + 0.82 * K * 0.92} ${CX},${CY + 0.82 * K * 0.92 + 16} ${CX + 1.414 * K * 0.92},${CY + 16}`} fill="url(#t3sideR)" />
        <g transform={ISO}>
          {pins.map(p => <g key={p}><rect x={p - 0.05} y={-1.12} width=".1" height=".16" rx=".02" fill="#C9B8FF" opacity=".8" /><rect x={-1.12} y={p - 0.05} width=".16" height=".1" rx=".02" fill="#C9B8FF" opacity=".8" /></g>)}
          <rect x="-.92" y="-.92" width="1.84" height="1.84" rx=".14" fill="url(#t3top)" stroke="rgba(230,220,255,.7)" strokeWidth=".02" />
          <rect x="-.6" y="-.6" width="1.2" height="1.2" rx=".08" fill="#1A1440" opacity=".55" stroke="rgba(230,220,255,.5)" strokeWidth=".015" />
          <g transform="translate(-.42 -.42) scale(.0042)">{MARK.map((f, i) => <polygon key={i} points={f.map(q => q.join(',')).join(' ')} fill={['#C9B8FF', '#E6DCFF', '#FFFFFF'][i]} />)}</g>
          <path d="M-.92 -.92 L.92 -.92 L-.2 .2 Z" fill="#fff" opacity=".1" />
        </g>
      </g>
    </svg>
  )
}

// Projeção isométrica comum às artes: x para a direita-baixo, y para a esquerda-baixo, z para cima
const iso = (cx: number, cy: number, k: number) => (x: number, y: number, z = 0) => `${(cx + (x - y) * 0.866 * k).toFixed(1)},${(cy + (x + y) * 0.5 * k - z * k).toFixed(1)}`
// um bloco (prédio, cartão, caixa): topo, lado esquerdo e lado direito
function Bloco({ P, x, y, w, d, h, z = 0, top, left, right, stroke }: { P: ReturnType<typeof iso>; x: number; y: number; w: number; d: number; h: number; z?: number; top: string; left: string; right: string; stroke?: string }) {
  const t = z + h
  return (
    <g>
      <polygon points={`${P(x, y + d, t)} ${P(x + w, y + d, t)} ${P(x + w, y + d, z)} ${P(x, y + d, z)}`} fill={left} />
      <polygon points={`${P(x + w, y, t)} ${P(x + w, y + d, t)} ${P(x + w, y + d, z)} ${P(x + w, y, z)}`} fill={right} />
      <polygon points={`${P(x, y, t)} ${P(x + w, y, t)} ${P(x + w, y + d, t)} ${P(x, y + d, t)}`} fill={top} stroke={stroke} strokeWidth={stroke ? 1 : 0} />
    </g>
  )
}

// Presença: a cidade vista de cima, como na hero da página. Alguém pesquisa a sua área, o alfinete cai no seu prédio
// e o cartão do escritório aparece ao lado.
const CIDADE: [number, number, number, number, number][] = [
  [-3.4, -2.6, 1, 1, 1.4], [-2.1, -2.8, 1.2, 0.9, 2.3], [-0.6, -3, 1, 1, 1], [0.7, -2.9, 0.9, 1.1, 1.8], [2, -2.6, 1.1, 1, 1.2],
  [-3.6, -1.1, 1.1, 1, 0.8], [-2.2, -1.2, 1, 1.2, 1.6], [1.6, -1.3, 1, 1, 2.6], [2.9, -1.2, 1, 1.1, 1],
  [-3.2, 0.4, 1, 1, 1.9], [-1.9, 0.6, 1.1, 1, 1.1], [1.2, 0.3, 1.1, 1, 1.4], [2.6, 0.4, 1, 1, 0.7],
  [-2.6, 1.9, 1.1, 1, 1], [-1.1, 2, 1, 1, 1.7], [0.3, 1.9, 1, 1.1, 0.9], [1.7, 1.9, 1.1, 1, 1.5],
]
export function PresArt({ className = '' }: P) {
  const P = iso(240, 150, 26)
  const blocos = [...CIDADE.map(b => ({ b, me: false })), { b: [-0.45, -0.9, 1.3, 1.3, 1.25] as [number, number, number, number, number], me: true }]
    .sort((a, c) => a.b[0] + a.b[1] - (c.b[0] + c.b[1]))
  return (
    <svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" className={`pr3 absolute inset-0 size-full ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id="pr3bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0E0B1F" /><stop offset=".55" stopColor="#24136B" /><stop offset="1" stopColor="#4A22C8" /></linearGradient>
        <linearGradient id="pr3pin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E6DCFF" /><stop offset="1" stopColor="#7C5CFF" /></linearGradient>
        <radialGradient id="pr3glow" cx=".5" cy=".55" r=".5"><stop offset="0" stopColor="#8B6CFF" stopOpacity=".55" /><stop offset="1" stopColor="#8B6CFF" stopOpacity="0" /></radialGradient>
        <clipPath id="pr3q"><rect className="pr2-type" x="170" y="22" width="0" height="26" /></clipPath>
      </defs>
      <rect width="480" height="300" fill="url(#pr3bg)" />
      <g stroke="rgba(201,184,255,.12)" strokeWidth="1">{[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map(v => <g key={v}><line x1={P(v, -5).split(',')[0]} y1={P(v, -5).split(',')[1]} x2={P(v, 5).split(',')[0]} y2={P(v, 5).split(',')[1]} /><line x1={P(-5, v).split(',')[0]} y1={P(-5, v).split(',')[1]} x2={P(5, v).split(',')[0]} y2={P(5, v).split(',')[1]} /></g>)}</g>
      <ellipse cx="240" cy="168" rx="200" ry="110" fill="url(#pr3glow)" />
      <g className="pr3-city">
        {blocos.map(({ b: [x, y, w, d, h], me }, j) => me
          ? <g key="me"><Bloco P={P} x={x} y={y} w={w} d={d} h={h} top="#E6DCFF" left="#9C84FF" right="#6A4CF0" />{[0.25, 0.6, 0.95].map(z => <polygon key={z} points={`${P(x + 0.25, y + d, z + 0.18)} ${P(x + 0.55, y + d, z + 0.18)} ${P(x + 0.55, y + d, z)} ${P(x + 0.25, y + d, z)}`} fill="#F9DB5B" opacity=".85" />)}</g>
          : <Bloco key={j} P={P} x={x} y={y} w={w} d={d} h={h} top="#8E74F5" left="#5B3FE0" right="#3B2B92" />)}
      </g>
      {/* o alfinete no seu prédio */}
      <g transform={`translate(${P(0.2, -0.25, 1.25).split(',')[0]} ${P(0.2, -0.25, 1.25).split(',')[1]})`}>
        <ellipse className="pr2-ring" cx="0" cy="0" rx="20" ry="8" fill="none" stroke="rgba(230,220,255,.85)" />
        <g className="pr2-drop"><path d="M0 -2c-1.6-11-20-25-20-42a20 20 0 1 1 40 0c0 17-18.4 31-20 42z" fill="url(#pr3pin)" /><circle cx="0" cy="-44" r="7" fill="#1A1440" /></g>
      </g>
      {/* a busca */}
      <rect x="144" y="16" width="192" height="36" rx="18" fill="#FFFFFF" />
      <circle cx="161" cy="33" r="5.5" fill="none" stroke="#3B2B92" strokeWidth="2" /><path d="M165 37l3.6 3.6" stroke="#3B2B92" strokeWidth="2" strokeLinecap="round" />
      <text x="175" y="38" fontSize="12.5" fill="#15122B" clipPath="url(#pr3q)">advogada de família</text>
      <rect className="pr2-caret" x="175" y="25" width="1.6" height="16" fill="#4A32C8" />
      {/* o cartão do escritório */}
      <g className="pr3-card">
        <rect x="292" y="96" width="132" height="62" rx="12" fill="#FFFFFF" />
        <rect x="302" y="106" width="22" height="22" rx="6" fill="#E6DCFF" /><path d="M306 124 v-9 l7-4 7 4 v9 z" fill="#7C5CFF" />
        <text x="330" y="115" fontSize="10" fontWeight="600" fill="#15122B">Seu escritório</text>
        <text x="330" y="127" fontSize="7.5" fill="#5A5770">Advocacia de família</text>
        <rect x="302" y="136" width="112" height="14" rx="7" fill="#5B3FE0" /><text x="358" y="146" fontSize="7.5" textAnchor="middle" fill="#fff">Conversar no WhatsApp</text>
      </g>
    </svg>
  )
}

// 7Box: a caixa do 7Box em perspectiva, com o 7 da marca na tampa, e os cartões do quadro de casos entrando nela
const BOX7 = 'M1412,123L1394,88L90,88L357,494L478,476L429,287L1089,287L679,1026L777,1199Z', BOXP = 'M819,447L626,447L477,689L572,878Z'
export function BoxIso({ className = '' }: P) {
  const P = iso(240, 150, 50)
  const K = 50, top = `matrix(${0.866 * K} ${0.5 * K} ${-0.866 * K} ${0.5 * K} 240 ${150 - 0.75 * K})`
  const cards: [number, number, number, string][] = [[-2.3, -0.8, 1.1, '#F9DB5B'], [0.9, -2.3, 1.5, '#C6A1F8'], [-2.0, 1.3, 0.3, '#C6A1F8'], [1.4, 1.1, 0.5, '#F9DB5B']]
  const traces = ['M 110 112 C 150 120, 180 130, 206 140', 'M 338 62 C 318 86, 300 108, 276 132', 'M 112 222 C 158 214, 190 196, 214 176', 'M 378 206 C 336 204, 300 190, 270 174']
  return (
    <svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" className={`bx3 absolute inset-0 size-full ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id="bx3bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0F0A2A" /><stop offset="1" stopColor="#2B1E6B" /></linearGradient>
        <radialGradient id="bx3glow" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#F9DB5B" stopOpacity=".22" /><stop offset=".5" stopColor="#7C5CFF" stopOpacity=".25" /><stop offset="1" stopColor="#7C5CFF" stopOpacity="0" /></radialGradient>
        <linearGradient id="bx3L" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4A32C8" /><stop offset="1" stopColor="#1D1450" /></linearGradient>
        <linearGradient id="bx3R" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3B2B92" /><stop offset="1" stopColor="#140E38" /></linearGradient>
        <linearGradient id="bx3T" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2E2178" /><stop offset="1" stopColor="#1A1033" /></linearGradient>
        <pattern id="bx3dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="1.2" cy="1.2" r=".9" fill="rgba(255,255,255,.07)" /></pattern>
      </defs>
      <rect width="480" height="300" fill="url(#bx3bg)" />
      <rect width="480" height="300" fill="url(#bx3dots)" />
      <ellipse cx="240" cy="160" rx="200" ry="120" fill="url(#bx3glow)" />
      <g fill="none" strokeLinecap="round">
        {traces.map((d, i) => <path key={'r' + i} d={d} stroke="rgba(201,184,255,.2)" strokeWidth="1.6" />)}
        {traces.map((d, i) => <path key={'f' + i} className="flow" style={{ ['--d' as string]: `${i * 0.5}s` }} d={d} stroke="#F9DB5B" strokeWidth="2" pathLength={1} strokeDasharray=".14 1" />)}
      </g>
      {/* os cartões do quadro, flutuando em volta */}
      {cards.map(([x, y, z, c], i) => (
        <g key={i} className="bx3-card" style={{ ['--d' as string]: `${-i * 1.3}s` }}>
          <Bloco P={P} x={x} y={y} w={0.62} d={0.42} h={0.05} z={z} top="#241A5C" left="#16103F" right="#100B30" stroke="rgba(201,184,255,.35)" />
          <polygon points={`${P(x + 0.08, y + 0.08, z + 0.05)} ${P(x + 0.18, y + 0.08, z + 0.05)} ${P(x + 0.18, y + 0.34, z + 0.05)} ${P(x + 0.08, y + 0.34, z + 0.05)}`} fill={c} />
          <polygon points={`${P(x + 0.26, y + 0.1, z + 0.05)} ${P(x + 0.54, y + 0.1, z + 0.05)} ${P(x + 0.54, y + 0.15, z + 0.05)} ${P(x + 0.26, y + 0.15, z + 0.05)}`} fill="rgba(230,220,255,.55)" />
          <polygon points={`${P(x + 0.26, y + 0.22, z + 0.05)} ${P(x + 0.46, y + 0.22, z + 0.05)} ${P(x + 0.46, y + 0.27, z + 0.05)} ${P(x + 0.26, y + 0.27, z + 0.05)}`} fill="rgba(230,220,255,.3)" />
        </g>
      ))}
      {/* a caixa */}
      <g className="bx3-box">
        <ellipse cx="240" cy="200" rx="96" ry="22" fill="#05030F" opacity=".5" />
        <Bloco P={P} x={-0.75} y={-0.75} w={1.5} d={1.5} h={1.2} top="url(#bx3T)" left="url(#bx3L)" right="url(#bx3R)" />
        <polyline points={`${P(-0.75, 0.75, 1.2)} ${P(-0.75, -0.75, 1.2)} ${P(0.75, -0.75, 1.2)}`} fill="none" stroke="rgba(249,219,91,.55)" strokeWidth="1.4" />
        <polyline points={`${P(-0.75, 0.75, 1.2)} ${P(0.75, 0.75, 1.2)} ${P(0.75, -0.75, 1.2)}`} fill="none" stroke="rgba(249,219,91,.85)" strokeWidth="1.6" />
        <line x1={P(0.75, 0.75, 1.2).split(',')[0]} y1={P(0.75, 0.75, 1.2).split(',')[1]} x2={P(0.75, 0.75, 0).split(',')[0]} y2={P(0.75, 0.75, 0).split(',')[1]} stroke="rgba(230,220,255,.35)" strokeWidth="1.2" />
        {/* o 7 deitado na tampa */}
        <g transform={`translate(0 ${-1.2 * K + 0.75 * K}) ${top}`}>
          <g transform="translate(-.62 -.6) scale(.00088)"><path d={BOX7} fill="#F9DB5B" /><path d={BOXP} fill="#C6A1F8" /></g>
        </g>
      </g>
    </svg>
  )
}
