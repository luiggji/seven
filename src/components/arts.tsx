// Ilustrações de produto feitas em código para Tecnologia e Presença (nada de imagem genérica).
// Cada uma reage ao hover do cartão (classe group no pai).
// Escalam para qualquer tamanho (SVG) e reagem ao hover do cartão (classe group no pai).

import { BoxMark } from '@/components/MenuIcons'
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

// Presença: o celular de quem pesquisa, com a ficha do escritório no Google, completa e pronta para chamar.
// Funciona parada: tudo o que importa está na tela do celular, sem nada solto por cima.
export function PresArt({ className = '' }: P) {
  const ruas = ['M-20 70 L500 30', 'M-20 190 L500 140', 'M-20 300 L500 250', 'M60 -10 L130 320', 'M250 -10 L300 320', 'M400 -10 L440 320']
  return (
    <svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" className={`pr4 absolute inset-0 size-full ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id="pr4bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#120E2A" /><stop offset="1" stopColor="#2C1782" /></linearGradient>
        <radialGradient id="pr4glow" cx=".62" cy=".55" r=".5"><stop offset="0" stopColor="#8B6CFF" stopOpacity=".45" /><stop offset="1" stopColor="#8B6CFF" stopOpacity="0" /></radialGradient>
        <linearGradient id="pr4f1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6E58C9" /><stop offset="1" stopColor="#231A4E" /></linearGradient>
        <linearGradient id="pr4f2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#9C88EC" /><stop offset="1" stopColor="#3C2F86" /></linearGradient>
        <clipPath id="pr4scr"><rect x="232" y="34" width="150" height="300" rx="20" /></clipPath>
      </defs>
      <rect width="480" height="300" fill="url(#pr4bg)" />
      <g stroke="rgba(201,184,255,.14)" strokeWidth="10" fill="none" strokeLinecap="round">{ruas.map(d => <path key={d} d={d} />)}</g>
      <g stroke="rgba(201,184,255,.08)" strokeWidth="1" fill="none">{ruas.map(d => <path key={d} d={d} transform="translate(0 0)" />)}</g>
      <ellipse cx="300" cy="170" rx="220" ry="160" fill="url(#pr4glow)" />
      {/* o alfinete no mapa, ao lado do celular */}
      <g className="pr4-pin" transform="translate(150 150)">
        <ellipse cx="0" cy="6" rx="16" ry="5" fill="rgba(5,3,20,.45)" />
        <ellipse className="pr2-ring" cx="0" cy="6" rx="16" ry="5" fill="none" stroke="rgba(230,220,255,.7)" />
        <path d="M0 4c-1.4-9-17-21-17-35a17 17 0 1 1 34 0c0 14-15.6 26-17 35z" fill="#B9A3FF" /><circle cx="0" cy="-31" r="6" fill="#1A1440" />
      </g>
      {/* o celular */}
      <g className="pr4-phone">
        <rect x="224" y="24" width="166" height="320" rx="28" fill="#0B0918" stroke="rgba(255,255,255,.14)" />
        <g clipPath="url(#pr4scr)">
          <rect x="232" y="34" width="150" height="300" fill="#F6F4FC" />
          <rect x="290" y="40" width="34" height="8" rx="4" fill="#0B0918" />
          <rect x="242" y="56" width="130" height="18" rx="9" fill="#FFFFFF" stroke="#E2DEF0" />
          <circle cx="252" cy="65" r="3.2" fill="none" stroke="#5F5D72" strokeWidth="1.3" />
          <text x="260" y="68" fontSize="7.4" fill="#3A3850">advogada de família</text>
          <rect x="242" y="82" width="78" height="50" rx="7" fill="url(#pr4f1)" />
          <rect x="323" y="82" width="49" height="24" rx="6" fill="url(#pr4f2)" />
          <rect x="323" y="108" width="49" height="24" rx="6" fill="url(#pr4f1)" opacity=".85" />
          <text x="242" y="148" fontSize="10" fontWeight="600" fill="#15122B">Seu Escritório Advocacia</text>
          <text x="242" y="159" fontSize="7" fill="#5F5D72">Advogada de família e inventário</text>
          <circle cx="245" cy="168" r="2.2" fill="#12936B" /><text x="250" y="170.5" fontSize="7" fill="#12936B">Aberto agora</text><text x="294" y="170.5" fontSize="7" fill="#5F5D72">fecha às 18h</text>
          {['Ligar', 'Rotas', 'Site', 'WhatsApp'].map((t, k) => (
            <g key={t}>
              <rect x={242 + k * 33} y="179" width="29" height="26" rx="8" fill={k === 3 ? '#5B3FE0' : '#ECE9F8'} />
              <circle cx={256.5 + k * 33} cy="188" r="3.4" fill={k === 3 ? '#FFFFFF' : '#5B3FE0'} />
              <text x={256.5 + k * 33} y="200" fontSize="5.6" textAnchor="middle" fill={k === 3 ? '#FFFFFF' : '#3A3850'}>{t}</text>
            </g>
          ))}
          <rect x="242" y="213" width="130" height="1" fill="#E2DEF0" />
          <text x="242" y="227" fontSize="6.6" fill="#5F5D72">Rua do Escritório, 100, Centro</text>
          <rect x="242" y="234" width="130" height="58" rx="8" fill="#E6E1F7" />
          <g stroke="#FFFFFF" strokeWidth="4" fill="none"><path d="M242 260 L372 248" /><path d="M290 234 L300 292" /></g>
          <path d="M318 262c-.6-4-7-8.6-7-14a7 7 0 1 1 14 0c0 5.4-6.4 10-7 14z" fill="#5B3FE0" />
        </g>
      </g>
    </svg>
  )
}

// 7Box: o próprio sistema, como ele é na tela: o menu com o 7, o resumo do mês e o quadro de casos por fase.
export function BoxIso({ className = '' }: P) {
  const cols: [string, string[]][] = [['Entrada', ['Divórcio consensual', 'Pensão alimentícia']], ['Em andamento', ['Inventário', 'Guarda compartilhada', 'Partilha']], ['Concluído', ['União estável']]]
  return (
    <svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" className={`bx4 absolute inset-0 size-full ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id="bx4bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#130C33" /><stop offset="1" stopColor="#3B2B92" /></linearGradient>
        <radialGradient id="bx4glow" cx=".55" cy=".6" r=".55"><stop offset="0" stopColor="#F9DB5B" stopOpacity=".16" /><stop offset=".55" stopColor="#7C5CFF" stopOpacity=".22" /><stop offset="1" stopColor="#7C5CFF" stopOpacity="0" /></radialGradient>
        <linearGradient id="bx4fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1B1248" stopOpacity="0" /><stop offset=".75" stopColor="#1B1248" stopOpacity=".92" /></linearGradient>
        <clipPath id="bx4win"><rect x="70" y="44" width="380" height="300" rx="12" /></clipPath>
      </defs>
      <rect width="480" height="300" fill="url(#bx4bg)" />
      <ellipse cx="270" cy="190" rx="240" ry="170" fill="url(#bx4glow)" />
      <g className="bx4-win"><g transform="translate(110 -12) scale(.8)">
        <rect x="70" y="44" width="380" height="300" rx="12" fill="#05030F" opacity=".35" transform="translate(0 10)" />
        <g clipPath="url(#bx4win)">
          <rect x="70" y="44" width="380" height="300" fill="#F7F6FC" />
          {/* barra do navegador */}
          <rect x="70" y="44" width="380" height="18" fill="#ECEAF6" />
          {[80, 89, 98].map(x => <circle key={x} cx={x} cy="53" r="2.6" fill="#C9C4DE" />)}
          <rect x="196" y="48" width="130" height="10" rx="5" fill="#FFFFFF" /><text x="261" y="55.6" fontSize="5.6" textAnchor="middle" fill="#7A7690">app.7bx.com.br</text>
          {/* menu lateral */}
          <rect x="70" y="62" width="70" height="282" fill="#1A1033" />
          <g transform="translate(80 72) scale(.0105)"><path d="M1412,123L1394,88L90,88L357,494L478,476L429,287L1089,287L679,1026L777,1199Z" fill="#F9DB5B" /><path d="M819,447L626,447L477,689L572,878Z" fill="#C6A1F8" /></g>
          <text x="98" y="82" fontSize="7.5" fontWeight="700" fill="#FFFFFF" letterSpacing=".6">7BOX</text>
          {['Meu painel', 'Casos', 'Prazos', 'Financeiro', 'Inteligência'].map((t, k) => (
            <g key={t}>
              {k === 1 && <rect x="76" y={97 + k * 16} width="58" height="13" rx="4" fill="rgba(249,219,91,.16)" />}
              <rect x="81" y={101 + k * 16} width="5" height="5" rx="1.4" fill={k === 1 ? '#F9DB5B' : 'rgba(255,255,255,.35)'} />
              <text x="91" y={106 + k * 16} fontSize="5.8" fill={k === 1 ? '#FFFFFF' : 'rgba(255,255,255,.6)'}>{t}</text>
            </g>
          ))}
          {/* resumo do mês */}
          <text x="152" y="80" fontSize="9" fontWeight="600" fill="#15122B">Casos do escritório</text>
          <text x="152" y="90" fontSize="5.8" fill="#7A7690">Família e Sucessões, por fase</text>
          {['Recebido no mês', 'A receber', 'Dinheiro que escapou'].map((t, k) => (
            <g key={t}>
              <rect x={152 + k * 98} y="98" width="90" height="34" rx="7" fill="#FFFFFF" stroke="#E6E3F2" />
              <text x={160 + k * 98} y="110" fontSize="5.4" fill="#7A7690">{t}</text>
              <rect x={160 + k * 98} y="116" width={k === 2 ? 34 : 48} height="7" rx="3.5" fill={k === 2 ? '#F9DB5B' : '#3B2B92'} opacity={k === 1 ? 0.55 : 1} />
            </g>
          ))}
          {/* quadro de casos */}
          {cols.map(([t, cards], c) => (
            <g key={t}>
              <rect x={152 + c * 98} y="142" width="90" height="200" rx="8" fill="#EFEDF8" />
              <text x={159 + c * 98} y="154" fontSize="6" fontWeight="600" fill="#3A3850">{t}</text>
              <text x={234 + c * 98} y="154" fontSize="5.6" textAnchor="end" fill="#9A96B0">{cards.length}</text>
              {cards.map((n, k) => (
                <g key={n} className={c === 1 && k === 0 ? 'bx4-hot' : undefined}>
                  <rect x={157 + c * 98} y={160 + k * 34} width="80" height="29" rx="6" fill="#FFFFFF" stroke={c === 1 && k === 0 ? '#F9DB5B' : '#E6E3F2'} />
                  <rect x={162 + c * 98} y={165 + k * 34} width="16" height="4" rx="2" fill={k % 2 ? '#C6A1F8' : '#F9DB5B'} />
                  <text x={162 + c * 98} y={177 + k * 34} fontSize="5.8" fontWeight="600" fill="#15122B">{n}</text>
                  <rect x={162 + c * 98} y={181 + k * 34} width="34" height="3" rx="1.5" fill="#DAD6EA" />
                  <circle cx={230 + c * 98} cy={182 + k * 34} r="3" fill="#3B2B92" />
                </g>
              ))}
            </g>
          ))}
        </g>
      </g></g>
      <rect y="120" width="480" height="180" fill="url(#bx4fade)" />
    </svg>
  )
}

/* ───────── Banners das frentes (V19): pensados para a faixa em pé (estreita) e para o cartão aberto (largo).
   O desenho principal fica no meio, no alto (a base do cartão tem o texto). Quando o cartão abre, o que estava
   empilhado se espalha para os lados: a largura do cartão decide (container query em index.css, .fb). ───────── */
export function BoxBanner() {
  return (
    <div className="fb fb-bx absolute inset-0" aria-hidden="true">
      <span className="absolute inset-0" style={{ background: 'radial-gradient(60% 45% at 50% 30%, rgba(124,92,255,.42), transparent 70%), radial-gradient(40% 30% at 50% 28%, rgba(249,219,91,.16), transparent 70%), #0F0A2A' }} />
      <span className="fb-dots absolute inset-0" />
      <span className="fb-ring absolute left-1/2 top-[30%] size-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full" />
      <span className="fb-ring fb-ring2 absolute left-1/2 top-[30%] size-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full" />
      {/* o ícone do 7Box */}
      <span className="fb-icon absolute left-1/2 top-[30%] grid size-[clamp(84px,30cqw,112px)] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[28%]" style={{ background: 'linear-gradient(150deg,#4A39B4,#1B1250 70%)', boxShadow: '0 0 0 1px rgba(214,204,255,.3), inset 0 1px 0 rgba(255,255,255,.25), 0 30px 60px -20px rgba(0,0,0,.8), 0 0 80px -10px rgba(124,92,255,.7)' }}>
        <BoxMark className="w-[58%]" />
      </span>
      {/* o que o 7Box mostra, em cartões que saem de trás do ícone */}
      <span className="fb-card fb-c1"><i className="fb-dot" style={{ background: '#F9DB5B' }} /><b>Prazo amanhã</b><small>Contestação, Família</small></span>
      <span className="fb-card fb-c2"><b>Inventário</b><small>Fase 3 de 5</small><i className="fb-bar"><i style={{ width: '60%' }} /></i></span>
      <span className="fb-card fb-c3"><b>Recebido no mês</b><span className="fb-bars">{[38, 52, 44, 70, 62, 86].map((h, j) => <i key={j} style={{ height: `${h}%` }} />)}</span></span>
      <span className="fb-card fb-c4"><i className="fb-dot" style={{ background: '#C6A1F8' }} /><b>Honorário a cobrar</b><small>Avisado no painel</small></span>
    </div>
  )
}

export function PresBanner() {
  return (
    <div className="fb fb-pr absolute inset-0" aria-hidden="true">
      <span className="absolute inset-0" style={{ background: 'radial-gradient(55% 40% at 50% 34%, rgba(124,92,255,.32), transparent 70%), #0E0B1F' }} />
      {/* o mapa da cidade */}
      <svg className="absolute inset-0 size-full" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
        <g fill="rgba(156,132,255,.06)">{[[40, 60, 150, 90], [230, 40, 120, 120], [600, 70, 160, 100], [70, 250, 120, 140], [560, 260, 170, 110], [250, 420, 140, 120], [480, 430, 160, 120]].map(([x, y, w, h], j) => <rect key={j} x={x} y={y} width={w} height={h} rx="10" />)}</g>
        <g fill="none" stroke="rgba(156,132,255,.2)" strokeLinecap="round"><path d="M-20 200 C 200 190, 300 230, 820 210" strokeWidth="14" /><path d="M380 -20 C 395 200, 360 380, 410 620" strokeWidth="12" /></g>
        <g fill="none" stroke="rgba(156,132,255,.12)" strokeWidth="5"><path d="M-20 380 L 820 400" /><path d="M180 -20 L 210 620" /><path d="M620 -20 L 590 620" /><path d="M-20 520 L 820 500" /></g>
        {/* o caminho de quem vem até o escritório */}
        <path className="fb-rota" d="M120 560 C 160 470, 240 420, 300 380 S 380 250, 400 186" fill="none" stroke="#B4A7FF" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
        <circle cx="120" cy="560" r="7" fill="#B4A7FF" /><circle cx="120" cy="560" r="16" fill="rgba(180,167,255,.2)" />
      </svg>
      {/* outros escritórios no mapa, apagados */}
      <span className="fb-pin fb-pin-s" style={{ left: '22%', top: '24%' }} /><span className="fb-pin fb-pin-s" style={{ left: '79%', top: '20%' }} /><span className="fb-pin fb-pin-s fb-far" style={{ left: '10%', top: '42%' }} /><span className="fb-pin fb-pin-s fb-far" style={{ left: '90%', top: '44%' }} />
      {/* o seu escritório */}
      <span className="fb-glow absolute left-1/2 top-[31%] h-6 w-24 -translate-x-1/2 rounded-[50%]" />
      <svg className="fb-mainpin absolute left-1/2 top-[31%] w-[clamp(48px,16cqw,64px)] -translate-x-1/2 -translate-y-full" viewBox="0 0 48 62"><defs><linearGradient id="fbpin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B9A8FF" /><stop offset="1" stopColor="#5B3DF0" /></linearGradient></defs><path d="M24 61C24 61 46 37 46 22.5A22 22 0 0 0 2 22.5C2 37 24 61 24 61Z" fill="url(#fbpin)" stroke="rgba(255,255,255,.55)" strokeWidth="1.2" /><circle cx="24" cy="22" r="8.5" fill="#0E0B1F" /></svg>
      <span className="fb-tag"><b>Seu Escritório</b><small>Aberto agora</small></span>
      {/* aberto: a ficha do escritório ao lado do alfinete */}
      <span className="fb-ficha">
        <span className="fb-fotos"><i /><i /><i /></span>
        <b>Seu Escritório Advocacia</b>
        <small>Advogada de família e inventário</small>
        <small className="fb-ok">Aberto agora, fecha às 18h</small>
        <span className="fb-btns">{['Ligar', 'Rotas', 'Site', 'WhatsApp'].map((t, j) => <i key={t} className={j === 3 ? 'on' : ''}>{t}</i>)}</span>
      </span>
    </div>
  )
}

/* ───────── Banners das frentes, versão 3 (V20): o mesmo estilo do chip da Tecnologia (um objeto só, isométrico,
   de vidro roxo, no meio e no alto), para o cartão em pé e para o aberto. No hover o objeto sobe e acende. ───────── */
// projeção isométrica em px da tela: x e y no chão, z para cima
const iso = (x: number, y: number, z = 0, cx = CX, cy = CY) => [cx + (x - y) * 0.707 * K, cy + (x + y) * 0.41 * K - z] as const
const pts = (...p: (readonly [number, number])[]) => p.map(q => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ')
// um bloco (prédio, caixa) com topo, lado esquerdo e lado direito
function Bloco({ x, y, w, d, h, top, l, r, cx, cy, stroke }: { x: number; y: number; w: number; d: number; h: number; top: string; l: string; r: string; cx?: number; cy?: number; stroke?: string }) {
  const P = (a: number, b: number, z: number) => iso(a, b, z, cx, cy)
  return (
    <g>
      <polygon points={pts(P(x, y + d, 0), P(x + w, y + d, 0), P(x + w, y + d, h), P(x, y + d, h))} fill={l} />
      <polygon points={pts(P(x + w, y, 0), P(x + w, y + d, 0), P(x + w, y + d, h), P(x + w, y, h))} fill={r} />
      <polygon points={pts(P(x, y, h), P(x + w, y, h), P(x + w, y + d, h), P(x, y + d, h))} fill={top} stroke={stroke} strokeWidth={stroke ? 1 : 0} />
    </g>
  )
}

// 7Box: a caixa de vidro com o 7 do 7Box na tampa; a tampa se abre um pouco e a luz amarela escapa
export function BoxArt3({ className = '' }: P) {
  const S = 0.78, H = 44
  const cards = [[-0.5, -0.1, 112], [-0.05, -0.45, 140], [0.38, 0.05, 124]] as const
  return (
    <svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" className={`tc3 bx3d absolute inset-0 size-full ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id="b3bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#120E2B" /><stop offset="1" stopColor="#2A1F66" /></linearGradient>
        <radialGradient id="b3glow" cx=".5" cy=".44" r=".46"><stop offset="0" stopColor="#8B6BFF" stopOpacity=".55" /><stop offset="1" stopColor="#8B6BFF" stopOpacity="0" /></radialGradient>
        <radialGradient id="b3sun" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#FFE58A" stopOpacity=".85" /><stop offset="1" stopColor="#FFE58A" stopOpacity="0" /></radialGradient>
        <linearGradient id="b3beam" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#F9DB5B" stopOpacity=".5" /><stop offset="1" stopColor="#F9DB5B" stopOpacity="0" /></linearGradient>
        <linearGradient id="b3top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#B9A3FF" stopOpacity=".95" /><stop offset=".55" stopColor="#7C5CFF" stopOpacity=".88" /><stop offset="1" stopColor="#4A32C8" stopOpacity=".92" /></linearGradient>
        <linearGradient id="b3L" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5B3FE0" /><stop offset="1" stopColor="#24195A" /></linearGradient>
        <linearGradient id="b3R" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3B2B92" /><stop offset="1" stopColor="#160F3A" /></linearGradient>
        <pattern id="b3dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="1.2" cy="1.2" r=".9" fill="rgba(255,255,255,.07)" /></pattern>
      </defs>
      <rect width="480" height="300" fill="url(#b3bg)" />
      <rect width="480" height="300" fill="url(#b3dots)" />
      <ellipse cx="240" cy="132" rx="210" ry="125" fill="url(#b3glow)" />
      {/* o chão quadriculado */}
      <g stroke="rgba(201,184,255,.1)" strokeWidth="1">{[-1.6, -0.8, 0, 0.8, 1.6].map(v => <g key={v}><line x1={iso(v, -1.8)[0]} y1={iso(v, -1.8)[1]} x2={iso(v, 1.8)[0]} y2={iso(v, 1.8)[1]} /><line x1={iso(-1.8, v)[0]} y1={iso(-1.8, v)[1]} x2={iso(1.8, v)[0]} y2={iso(1.8, v)[1]} /></g>)}</g>
      <g transform="translate(240 158) scale(.8) translate(-240 -136)">
      <ellipse cx="240" cy={CY + 14} rx="104" ry="26" fill="#05030F" opacity=".5" />
      <g className="chip">
        {/* a caixa */}
        <Bloco x={-S} y={-S} w={2 * S} d={2 * S} h={H} top="#1A1440" l="url(#b3L)" r="url(#b3R)" />
        {/* a luz que sobe de dentro */}
        <ellipse className="bx-sun" cx={iso(0, 0, H)[0]} cy={iso(0, 0, H)[1]} rx="86" ry="30" fill="url(#b3sun)" />
        <polygon className="bx-beam" points={pts(iso(-S * 0.8, 0, H), iso(0, -S * 0.8, H), iso(0, -S * 0.8, H + 120), iso(-S * 0.8, 0, H + 120))} fill="url(#b3beam)" opacity=".5" />
        <polygon className="bx-beam" points={pts(iso(0, -S * 0.8, H), iso(S * 0.8, 0, H), iso(S * 0.8, 0, H + 120), iso(0, -S * 0.8, H + 120))} fill="url(#b3beam)" opacity=".35" />
        {/* a tampa, um pouco aberta, com o 7 do 7Box */}
        <g className="bx-lid">
          <Bloco x={-S - 0.04} y={-S - 0.04} w={2 * S + 0.08} d={2 * S + 0.08} h={10} top="url(#b3top)" l="#4A32C8" r="#2E2270" cy={CY - H - 12} stroke="rgba(230,220,255,.7)" />
          <g transform={`matrix(${0.707 * K} ${0.41 * K} ${-0.707 * K} ${0.41 * K} ${CX} ${CY - H - 22})`}>
            <g transform="translate(-.5 -.43) scale(.00071) translate(-48 -39)"><path fill="#F9DB5B" d="M1412,123L1394,88L90,88L357,494L478,476L429,287L1089,287L679,1026L777,1199Z" /><path fill="#C6A1F8" d="M819,447L626,447L477,689L572,878Z" /></g>
            <path d="M-.82 -.82 L.82 -.82 L-.2 .2 Z" fill="#fff" opacity=".1" />
          </g>
        </g>
        {/* o que sai da caixa: prazo, processo e recebimento, em plaquinhas de luz */}
        {cards.map(([x, y, z], i) => (
          <g key={i} className="bx-card" style={{ ['--d' as string]: `${i * 0.12}s` }}>
            <polygon points={pts(iso(x - 0.22, y - 0.16, z), iso(x + 0.22, y - 0.16, z), iso(x + 0.22, y + 0.16, z), iso(x - 0.22, y + 0.16, z))} fill="rgba(230,220,255,.9)" stroke="#fff" strokeWidth=".8" />
            <polygon points={pts(iso(x - 0.15, y - 0.08, z + 0.5), iso(x + 0.06, y - 0.08, z + 0.5), iso(x + 0.06, y - 0.03, z + 0.5), iso(x - 0.15, y - 0.03, z + 0.5))} fill={['#F9DB5B', '#7C5CFF', '#34C77B'][i]} />
            <polygon points={pts(iso(x - 0.15, y + 0.02, z + 0.5), iso(x + 0.14, y + 0.02, z + 0.5), iso(x + 0.14, y + 0.06, z + 0.5), iso(x - 0.15, y + 0.06, z + 0.5))} fill="rgba(42,31,102,.35)" />
          </g>
        ))}
      </g>
      </g>
    </svg>
  )
}

// Presença: o alfinete 3D do escritório de pé no mapa da cidade, com o caminho de quem chega até ele
export function PresArt3({ className = '' }: P) {
  const blocos: [number, number, number, number, number][] = [
    [-1.55, -1.5, 0.5, 0.42, 30], [-0.95, -1.55, 0.42, 0.5, 44], [0.55, -1.6, 0.5, 0.46, 52], [1.1, -1.4, 0.44, 0.4, 26],
    [-1.6, 0.5, 0.46, 0.5, 38], [-1.55, 1.1, 0.5, 0.42, 22], [0.7, 0.6, 0.5, 0.5, 34], [1.15, 1.05, 0.42, 0.46, 48], [0.55, 1.2, 0.4, 0.44, 20],
  ]
  return (
    <svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" className={`tc3 pr3d absolute inset-0 size-full ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id="p3bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#100C26" /><stop offset="1" stopColor="#251B5C" /></linearGradient>
        <radialGradient id="p3glow" cx=".5" cy=".44" r=".42"><stop offset="0" stopColor="#8B6BFF" stopOpacity=".5" /><stop offset="1" stopColor="#8B6BFF" stopOpacity="0" /></radialGradient>
        <linearGradient id="p3L" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3E2CA0" /><stop offset="1" stopColor="#1C1448" /></linearGradient>
        <linearGradient id="p3R" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A1F72" /><stop offset="1" stopColor="#130E33" /></linearGradient>
        <pattern id="p3dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="1.2" cy="1.2" r=".9" fill="rgba(255,255,255,.06)" /></pattern>
      </defs>
      <rect width="480" height="300" fill="url(#p3bg)" />
      <rect width="480" height="300" fill="url(#p3dots)" />
      <ellipse cx="240" cy="140" rx="220" ry="130" fill="url(#p3glow)" />
      {/* o chão da cidade, com as duas avenidas */}
      <polygon points={pts(iso(-2, -2), iso(2, -2), iso(2, 2), iso(-2, 2))} fill="rgba(124,92,255,.07)" stroke="rgba(201,184,255,.12)" />
      <polygon points={pts(iso(-2, -0.14), iso(2, -0.14), iso(2, 0.14), iso(-2, 0.14))} fill="rgba(201,184,255,.1)" />
      <polygon points={pts(iso(-0.14, -2), iso(0.14, -2), iso(0.14, 2), iso(-0.14, 2))} fill="rgba(201,184,255,.1)" />
      <g stroke="rgba(201,184,255,.07)">{[-1.2, 1.2].map(v => <g key={v}><line x1={iso(v, -2)[0]} y1={iso(v, -2)[1]} x2={iso(v, 2)[0]} y2={iso(v, 2)[1]} /><line x1={iso(-2, v)[0]} y1={iso(-2, v)[1]} x2={iso(2, v)[0]} y2={iso(2, v)[1]} /></g>)}</g>
      {/* o caminho de quem vem até o escritório */}
      <path className="flow" style={{ ['--d' as string]: '0s' }} d={`M${iso(-1.9, 1.2).join(' ')} L${iso(-0.5, 1.2).join(' ')} L${iso(-0.5, 0).join(' ')} L${iso(0, 0).join(' ')}`} fill="none" stroke="#E6DCFF" strokeWidth="2.2" pathLength={1} strokeDasharray=".14 1" strokeLinecap="round" />
      <path d={`M${iso(-1.9, 1.2).join(' ')} L${iso(-0.5, 1.2).join(' ')} L${iso(-0.5, 0).join(' ')} L${iso(0, 0).join(' ')}`} fill="none" stroke="rgba(201,184,255,.3)" strokeWidth="1.4" strokeDasharray="2 5" />
      {blocos.map(([x, y, w, d, h], i) => <Bloco key={i} x={x} y={y} w={w} d={d} h={h} top="rgba(185,163,255,.22)" l="url(#p3L)" r="url(#p3R)" />)}
      {/* o alfinete */}
      <g className="chip">
        <ellipse className="pr-ring" cx={CX} cy={CY} rx="54" ry="22" fill="none" stroke="#B4A7FF" strokeWidth="1.6" />
        <ellipse cx={CX} cy={CY} rx="34" ry="13" fill="rgba(124,92,255,.45)" />
        <ellipse cx={CX} cy={CY} rx="18" ry="7" fill="#05030F" opacity=".55" />
        <image className="pr-pin" href="assets/heroes/pres/pino.webp" x={CX - 38} y={CY - 104} width="76" height="100" />
      </g>
    </svg>
  )
}

/* 7Box, versão 4 (V21): o banner da marca, minimalista. O degradê roxo do 7Box, a luz suave por trás e o logo no
   meio; numa faixa bem estreita fica só o 7. No hover a luz cresce e passa um brilho pelo logo. */
export function BoxBrand({ className = '' }: P) {
  return (
    <div className={`bxb absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <span className="absolute inset-0" style={{ background: 'linear-gradient(150deg, #3B2B92 0%, #241A66 42%, #130C33 100%)' }} />
      <span className="bxb-luz absolute left-1/2 top-[36%] size-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: 'radial-gradient(closest-side, rgba(198,161,248,.42), rgba(124,92,255,.14) 55%, transparent)' }} />
      <span className="bxb-grade absolute inset-0" />
      <img src="assets/7box-logo.svg" alt="" className="bxb-logo absolute left-1/2 top-[36%] w-[min(64%,300px)] -translate-x-1/2 -translate-y-1/2" />
      <span className="bxb-7 absolute left-1/2 top-[36%] w-[46%] max-w-[64px] -translate-x-1/2 -translate-y-1/2"><BoxMark className="w-full" /></span>
      <span className="bxb-brilho absolute inset-0" />
    </div>
  )
}
