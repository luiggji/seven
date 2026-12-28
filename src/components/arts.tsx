// Ilustrações de produto feitas em código para Tecnologia e Presença (nada de imagem genérica).
// Cada uma reage ao hover do cartão (classe group no pai).
// Escalam para qualquer tamanho (SVG) e reagem ao hover do cartão (classe group no pai).

type P = { labels?: boolean; className?: string }

// Tecnologia: a minuta saindo no papel timbrado do escritório, escrita pelo estagiário (no hover, ela se escreve de novo)
const MARK: [number, number][][] = [[[3, 69], [51, 15], [198, 3], [136, 48]], [[56, 124], [136, 50], [131, 124], [53, 198]], [[136, 48], [198, 4], [177, 79], [131, 124]]]
export function TecArt({ className = '' }: P) {
  const lines = [[0, 132], [1, 150], [2, 118], [3, 144], [4, 96], [6, 140], [7, 128], [8, 150], [9, 70]]
  return (
    <svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" className={`tc2 absolute inset-0 size-full ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id="t2bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#15102F" /><stop offset="1" stopColor="#2A1F66" /></linearGradient>
        <radialGradient id="t2glow" cx=".55" cy=".5" r=".5"><stop offset="0" stopColor="#8B6BFF" stopOpacity=".55" /><stop offset="1" stopColor="#8B6BFF" stopOpacity="0" /></radialGradient>
        <pattern id="t2dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="1.2" cy="1.2" r=".9" fill="rgba(255,255,255,.08)" /></pattern>
        <linearGradient id="t2mk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7C5CFF" /><stop offset="1" stopColor="#B9A3FF" /></linearGradient>
        <filter id="t2sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="18" stdDeviation="16" floodColor="#05030F" floodOpacity=".6" /></filter>
      </defs>
      <rect width="480" height="300" fill="url(#t2bg)" />
      <rect width="480" height="300" fill="url(#t2dots)" />
      <ellipse cx="265" cy="160" rx="200" ry="130" fill="url(#t2glow)" />
      {/* o modelo, atrás */}
      <g transform="rotate(7 300 150)" opacity=".55"><rect x="218" y="44" width="168" height="224" rx="6" fill="#3B2F86" stroke="rgba(201,184,255,.3)" />
        {[70, 86, 102, 118, 134].map((y, i) => <rect key={y} x="236" y={y} width={[110, 128, 96, 120, 80][i]} height="5" rx="2.5" fill="rgba(237,235,250,.2)" />)}</g>
      {/* a minuta, na frente */}
      <g className="t2-sheet" transform="rotate(-3.5 250 155)" filter="url(#t2sh)">
        <rect x="160" y="34" width="178" height="238" rx="6" fill="#FBFAFF" />
        <g transform="translate(176 48) scale(.095)">{MARK.map((f, i) => <polygon key={i} points={f.map(p => p.join(',')).join(' ')} fill={['#5B3FE0', '#7C5CFF', '#B9A3FF'][i]} />)}</g>
        <rect x="200" y="53" width="44" height="5" rx="2.5" fill="#15122B" opacity=".75" />
        <rect x="176" y="72" width="146" height="1.2" fill="#5B3FE0" opacity=".55" />
        <rect x="202" y="84" width="94" height="5" rx="2.5" fill="#15122B" opacity=".8" />
        {lines.map(([k, w], i) => <rect key={k} className="ln" style={{ ['--d' as string]: `${0.15 + i * 0.09}s` }} x="176" y={100 + k * 11} width={w} height="4.2" rx="2.1" fill={k === 6 ? '#7C5CFF' : 'rgba(21,18,43,.22)'} />)}
        <path className="sig" d="M232 236c8-10 12-11 13-4 1 4 3 5 7-1 3-5 4-4 5 1 1 4 3 4 6-1 3-5 5-4 6 1" fill="none" stroke="#15122B" strokeWidth="1.4" strokeLinecap="round" />
        <rect x="222" y="244" width="58" height="1" fill="#15122B" opacity=".35" />
        <g className="ok"><circle cx="314" cy="246" r="11" fill="#5B3FE0" /><path d="M308.6 246.4l3.6 3.6 7-7.4" stroke="#fff" strokeWidth="2.3" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
      </g>
      {/* o estagiário trabalhando */}
      <g className="t2-chip" fontFamily="var(--font-sans, sans-serif)">
        <rect x="62" y="118" width="122" height="30" rx="15" fill="#17132B" stroke="rgba(201,184,255,.35)" />
        <circle cx="80" cy="133" r="4" fill="#B9A3FF" className="t2-pulse" />
        <text x="91" y="137" fontSize="10.5" fill="#EDEBFA">Escrevendo a minuta</text>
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
