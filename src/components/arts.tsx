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
  return (
    <svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" className={`pr-art absolute inset-0 size-full ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id="prpin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B9A3FF" /><stop offset="1" stopColor="#5B3FE0" /></linearGradient>
        <radialGradient id="prglow" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#7C5CFF" stopOpacity=".5" /><stop offset="1" stopColor="#7C5CFF" stopOpacity="0" /></radialGradient>
        <linearGradient id="prtop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3B2B92" /><stop offset="1" stopColor="#7C5CFF" /></linearGradient>
      </defs>
      <rect width="480" height="300" fill="#0F0C1E" />
      <g stroke="rgba(255,255,255,.06)" fill="none">
        <path d="M-10 70 H500 M-10 190 H500 M60 -10 V310 M300 -10 V310 M400 -10 V310" strokeWidth="10" />
        <path d="M-10 130 H500 M-10 250 H500 M150 -10 V310 M220 -10 V310" strokeWidth="3" />
      </g>
      <path d="M-20 260 C 90 210, 140 120, 260 110 S 420 40, 500 20" stroke="rgba(124,92,255,.28)" strokeWidth="14" fill="none" />
      <g className="pr-pin">
        <ellipse cx="160" cy="178" rx="70" ry="26" fill="url(#prglow)" />
        <ellipse className="pr-ring" cx="160" cy="178" rx="30" ry="11" fill="none" stroke="rgba(185,163,255,.6)" />
        <ellipse className="pr-ring pr-ring2" cx="160" cy="178" rx="30" ry="11" fill="none" stroke="rgba(185,163,255,.5)" />
        <g className="pr-drop">
          <path d="M160 176c-2-14-28-36-28-60a28 28 0 1 1 56 0c0 24-26 46-28 60z" fill="url(#prpin)" />
          <circle cx="160" cy="116" r="11" fill="#0F0C1E" /><circle cx="160" cy="116" r="4" fill="#EDEBFA" />
        </g>
      </g>
      <g className="pr-card" fontFamily="var(--font-sans, sans-serif)">
        <rect x="262" y="52" width="196" height="196" rx="16" fill="#17132B" stroke="rgba(255,255,255,.1)" />
        <path d="M262 68a16 16 0 0 1 16-16h164a16 16 0 0 1 16 16v34H262z" fill="url(#prtop)" />
        <text x="278" y="128" fontSize="13" fontWeight="600" fill="#EDEBFA">Seu escritório</text>
        <text x="278" y="144" fontSize="9.5" fill="rgba(237,235,250,.55)">Escritório de advocacia</text>
        <rect x="278" y="158" width="164" height="1" fill="rgba(255,255,255,.08)" />
        <rect x="278" y="170" width="120" height="6" rx="3" fill="rgba(237,235,250,.16)" />
        <rect x="278" y="184" width="92" height="6" rx="3" fill="rgba(237,235,250,.12)" />
        {[['Ligar', 278, 0], ['Rotas', 318, 0], ['Site', 358, 0], ['WhatsApp', 392, 1]].map(([t, x, on]) => (
          <g key={String(t)}>
            <rect x={Number(x)} y="208" width={t === 'WhatsApp' ? 54 : 36} height="22" rx="11" fill={on ? '#7C5CFF' : 'rgba(255,255,255,.06)'} stroke={on ? 'none' : 'rgba(255,255,255,.1)'} />
            <text x={Number(x) + (t === 'WhatsApp' ? 27 : 18)} y="222.5" fontSize="8.5" textAnchor="middle" fill={on ? '#fff' : 'rgba(237,235,250,.75)'}>{t}</text>
          </g>
        ))}
      </g>
    </svg>
  )
}
