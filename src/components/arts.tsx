// Ilustrações de produto feitas em código para Tecnologia e Presença (nada de imagem genérica).
// Escalam para qualquer tamanho (SVG) e reagem ao hover do cartão (classe group no pai).

type P = { labels?: boolean; className?: string }

// Tecnologia: três camadas que viram uma — a sua peça-modelo, o seu papel timbrado e a minuta pronta
export function TecArt({ labels = false, className = '' }: P) {
  const plate = (fill: string, stroke: string) => (
    <>
      <rect x="-95" y="-58" width="190" height="124" rx="12" fill="rgba(0,0,0,.35)" transform="translate(0 7)" />
      <rect x="-95" y="-62" width="190" height="124" rx="12" fill={fill} stroke={stroke} strokeWidth="1.2" />
    </>
  )
  const iso = 'matrix(0.82 0.42 -0.82 0.42 0 0)'
  return (
    <svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" className={`tc-art absolute inset-0 size-full ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id="tcbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1C1540" /><stop offset="1" stopColor="#2C2063" /></linearGradient>
        <radialGradient id="tcglow" cx=".5" cy=".55" r=".5"><stop offset="0" stopColor="#7C5CFF" stopOpacity=".45" /><stop offset="1" stopColor="#7C5CFF" stopOpacity="0" /></radialGradient>
        <pattern id="tcdots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1" fill="rgba(255,255,255,.07)" /></pattern>
      </defs>
      <rect width="480" height="300" fill="url(#tcbg)" />
      <rect width="480" height="300" fill="url(#tcdots)" />
      <ellipse cx="240" cy="170" rx="210" ry="120" fill="url(#tcglow)" />
      <g transform={`translate(${labels ? 205 : 240} 162)`}>
        <g className="tcl tcl0"><g transform={iso}>
          {plate('#271D5A', 'rgba(185,163,255,.35)')}
          {[-38, -22, -6, 10, 26].map((y, i) => <rect key={y} x="-72" y={y} width={[120, 140, 96, 132, 80][i]} height="7" rx="3.5" fill="rgba(237,235,250,.18)" />)}
        </g></g>
        <g className="tcl tcl1"><g transform={iso}>
          {plate('#33287A', 'rgba(185,163,255,.45)')}
          <rect x="-95" y="-62" width="190" height="24" rx="12" fill="#7C5CFF" opacity=".85" />
          <rect x="-95" y="-50" width="190" height="12" fill="#7C5CFF" opacity=".85" />
          <circle cx="-74" cy="-50" r="6" fill="#EDEBFA" />
          <rect x="-62" y="-53" width="44" height="6" rx="3" fill="rgba(255,255,255,.75)" />
          <rect x="-95" y="52" width="190" height="2" fill="rgba(185,163,255,.5)" />
        </g></g>
        <g className="tcl tcl2"><g transform={iso}>
          {plate('#F7F5FF', 'rgba(255,255,255,.9)')}
          <rect x="-95" y="-62" width="190" height="20" rx="12" fill="#5B3FE0" />
          <rect x="-95" y="-52" width="190" height="10" fill="#5B3FE0" />
          {[-28, -16, -4, 8, 20, 32].map((y, i) => <rect key={y} x="-74" y={y} width={[128, 140, 112, 136, 98, 60][i]} height="6" rx="3" fill={i === 3 ? '#F9DB5B' : 'rgba(31,20,64,.28)'} />)}
          <circle cx="70" cy="40" r="11" fill="#5B3FE0" />
          <path d="M64.5 40.5l3.6 3.6 7-7.4" stroke="#fff" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g></g>
      </g>
      {labels && (
        <g fontFamily="var(--font-mono, monospace)" fontSize="9.5" letterSpacing="1.4" fill="rgba(237,235,250,.7)">
          {[['MINUTA PRONTA', 158], ['SEU PAPEL TIMBRADO', 158], ['SUA PEÇA-MODELO', 158]].map(([t, y], i) => (
            <g key={t} className={`tcl tcl${2 - i}`}>
              <path d={`M${300} ${Number(y) + 3}h40`} stroke="rgba(237,235,250,.35)" strokeDasharray="2 3" />
              <text x="346" y={Number(y) + 6}>{t}</text>
            </g>
          ))}
        </g>
      )}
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
