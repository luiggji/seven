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

// Presença: o mapa, o seu escritório marcado e a ficha que a pessoa vê no Google
export function PresArt({ className = '' }: P) {
  // Presença: alguém pesquisa a sua área, o alfinete cai no mapa e o cartão do seu escritório sobe para a frente da pilha.
  // Tudo centrado, para funcionar tanto no cartão largo quanto na faixa estreita.
  return (
    <svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" className={`pr2 absolute inset-0 size-full ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id="pr2pin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C9B8FF" /><stop offset="1" stopColor="#6A4CF0" /></linearGradient>
        <radialGradient id="pr2glow" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#7C5CFF" stopOpacity=".5" /><stop offset="1" stopColor="#7C5CFF" stopOpacity="0" /></radialGradient>
        <clipPath id="pr2q"><rect className="pr2-type" x="170" y="30" width="0" height="26" /></clipPath>
        <linearGradient id="pr2fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0E0B1D" stopOpacity="0" /><stop offset="1" stopColor="#0E0B1D" stopOpacity=".85" /></linearGradient>
      </defs>
      <rect width="480" height="300" fill="#100C22" />
      {/* o mapa */}
      <g stroke="rgba(255,255,255,.055)" fill="none"><path d="M-10 92 H490 M-10 214 H490 M70 -10 V310 M176 -10 V310 M318 -10 V310 M420 -10 V310" strokeWidth="11" /><path d="M-10 150 H490 M-10 262 H490 M120 -10 V310 M250 -10 V310 M370 -10 V310" strokeWidth="3" /></g>
      <rect x="186" y="100" width="56" height="44" rx="6" fill="rgba(124,92,255,.08)" /><rect x="326" y="160" width="40" height="46" rx="6" fill="rgba(124,92,255,.06)" />
      <path d="M-20 280 C 90 240, 150 170, 240 150 S 400 90, 500 60" stroke="rgba(124,92,255,.32)" strokeWidth="9" fill="none" strokeLinecap="round" />
      <ellipse cx="240" cy="150" rx="190" ry="120" fill="url(#pr2glow)" />
      <rect width="480" height="300" fill="url(#pr2fade)" />
      {/* o alfinete */}
      <ellipse className="pr2-ring" cx="240" cy="152" rx="20" ry="7" fill="none" stroke="rgba(185,163,255,.75)" />
      <ellipse cx="240" cy="152" rx="11" ry="4" fill="rgba(0,0,0,.4)" />
      <g className="pr2-drop"><path d="M240 151c-1.6-11-22-27-22-46a22 22 0 1 1 44 0c0 19-20.4 35-22 46z" fill="url(#pr2pin)" /><circle cx="240" cy="105" r="8" fill="#100C22" /></g>
      {/* a busca */}
      <rect x="144" y="22" width="192" height="38" rx="19" fill="#1A1533" stroke="rgba(255,255,255,.14)" />
      <circle cx="161" cy="40" r="5.5" fill="none" stroke="rgba(237,235,250,.7)" strokeWidth="2" /><path d="M165 44l3.6 3.6" stroke="rgba(237,235,250,.7)" strokeWidth="2" strokeLinecap="round" />
      <text x="175" y="45" fontSize="12.5" fill="#EDEBFA" clipPath="url(#pr2q)">advogada de família</text>
      <rect className="pr2-caret" x="175" y="32" width="1.6" height="16" fill="#B9A3FF" />
      {/* a pilha de resultados: o seu sobe para a frente */}
      <g className="pr2-back2"><rect x="158" y="214" width="164" height="54" rx="12" fill="#1A1533" stroke="rgba(255,255,255,.06)" /></g>
      <g className="pr2-back1"><rect x="150" y="204" width="180" height="58" rx="13" fill="#1E1840" stroke="rgba(255,255,255,.08)" /><rect x="166" y="220" width="86" height="7" rx="3.5" fill="rgba(237,235,250,.14)" /><rect x="166" y="234" width="120" height="5" rx="2.5" fill="rgba(237,235,250,.08)" /></g>
      <g className="pr2-me">
        <rect x="140" y="192" width="200" height="68" rx="14" fill="#241C4D" stroke="rgba(185,163,255,.55)" />
        <text x="156" y="215" fontSize="12.5" fontWeight="600" fill="#F4F1FF">Seu escritório</text>
        <g fill="#F9DB5B">{[0, 1, 2, 3, 4].map(j => <path key={j} transform={`translate(${157 + j * 10} 224)`} d="M3.5 0l1 2.3 2.5.2-1.9 1.6.6 2.4L3.5 5.2 1.3 6.5l.6-2.4L0 2.5l2.5-.2z" />)}</g>
        <text x="210" y="230.5" fontSize="8.5" fill="rgba(237,235,250,.6)">Aberto agora</text>
        <rect x="156" y="238" width="52" height="14" rx="7" fill="rgba(255,255,255,.07)" /><text x="182" y="248" fontSize="7.5" textAnchor="middle" fill="rgba(237,235,250,.8)">Rotas</text>
        <rect x="212" y="238" width="52" height="14" rx="7" fill="rgba(255,255,255,.07)" /><text x="238" y="248" fontSize="7.5" textAnchor="middle" fill="rgba(237,235,250,.8)">Site</text>
        <rect x="268" y="238" width="58" height="14" rx="7" fill="#7C5CFF" /><text x="297" y="248" fontSize="7.5" textAnchor="middle" fill="#fff">WhatsApp</text>
      </g>
    </svg>
  )
}
