import { motion } from 'motion/react'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Wordmark } from '@/components/Wordmark'

const EASE = [0.16, 1, 0.3, 1] as const
const inV = (d = 0) => ({ initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-8%' }, transition: { duration: 0.7, ease: EASE, delay: d } })

const REFS = [
  { n: 'Legora', u: 'https://legora.com', take: 'Cabeçalho com "Menu" de um lado e a marca no centro. Abre com vídeo de cidade e explica o produto em camadas 3D que se montam ao rolar.', where: 'Cabeçalho e seção do 7Box' },
  { n: 'Harvey', u: 'https://www.harvey.ai', take: 'Tipografia editorial grande, pouca cor e um tom sério que o advogado reconhece como do mercado dele.', where: 'Hero e todos os títulos' },
  { n: 'Attio', u: 'https://attio.com', take: 'Produto mostrado com telas de verdade e detalhes que reagem ao mouse. Nada de tela inventada.', where: '7Box e Tecnologia' },
  { n: 'Tally', u: 'https://tally.so', take: 'Formulário com uma pergunta por vez, teclas de atalho e calma visual. Quem responde não sente que está preenchendo formulário.', where: 'Raio-X' },
  { n: 'Typeform', u: 'https://www.typeform.com', take: 'A passagem de uma pergunta para a outra e as respostas numeradas para responder pelo teclado.', where: 'Raio-X' },
  { n: 'Linear', u: 'https://linear.app', take: 'Grade rígida, escala de tipos bem definida, animações curtas e precisas. Nenhum brilho de enfeite.', where: 'Sistema visual inteiro' },
  { n: 'Oura', u: 'https://ouraring.com', take: 'Nota em anéis coloridos que a pessoa entende num olhar, com uma frase do que fazer em seguida.', where: 'Resultado do Raio-X' },
]

const LIBS = [
  { lib: 'Magic UI', how: 'MCP conectado no seu computador', items: [['Animated Circular Progress Bar', 'anéis das 4 frentes no resultado (no protótipo)'], ['Number Ticker', 'nota geral e notas por frente (no protótipo)'], ['Highlighter', 'traço à mão em "onde trava" (no protótipo)'], ['Safari e iPhone', 'sites e app reais: 7bx.com.br e ellenconrado.com'], ['File Tree', 'a estrutura real de um Estagiário de IA'], ['Marquee', 'módulos do 7Box'], ['Lens', 'zoom nas telas reais do 7Box']] },
  { lib: 'React Bits', how: 'código-fonte do repositório oficial', items: [['Card Nav', 'cabeçalho com as 4 portas a um clique (no protótipo)'], ['Scroll Stack', 'opção B para as portas: cartões que empilham ao rolar'], ['Profile Card', 'fundadores com foto'], ['Stepper', 'como trabalhamos']] },
  { lib: 'Motion Primitives', how: 'código-fonte do repositório oficial', items: [['Sliding Number', 'contador 01/07 do teste (no protótipo)'], ['Text Effect', 'entrada do título do hero (no protótipo)'], ['Magnetic', 'botão "Continuar para o site" (no protótipo)'], ['Morphing Dialog', 'abrir um serviço sem sair da página'], ['Transition Panel', 'abas da tabela de preços']] },
  { lib: 'Motion', how: 'motion.dev', items: [['Layout animation', 'o cartão do teste vira o resultado e depois o selo "Seu Raio-X" (no protótipo)']] },
  { lib: 'GSAP + ScrollTrigger e Lenis', how: 'rolagem', items: [['Pin e scrub', 'seções presas na tela enquanto a história avança (7Box e "como trabalhamos")'], ['Lenis', 'rolagem suave no site inteiro (no protótipo)']] },
  { lib: 'shadcn/ui', how: 'base dos componentes', items: [['Tabs, Accordion, Form', 'preços, perguntas frequentes e checkout']] },
]

const PLAN = [
  ['Raio-X', 'Abre o site. Só o teste, no centro, sem distração.', 'Responder'],
  ['Resultado', 'Nota geral, anéis por frente e a porta indicada com a identidade dela.', 'Porta indicada · Continuar'],
  ['Cabeçalho', 'Card Nav: as quatro portas a um clique, cada cartão com a sua cor.', 'Qualquer porta'],
  ['Hero', 'Promessa curta e a nota do Raio-X de quem acabou de fazer.', 'Ver por onde começar'],
  ['Portas', 'Quatro painéis que se abrem; a indicada já vem aberta.', 'Educação · 7Box · Tecnologia · Presença'],
  ['Ellen · Educação', 'Foto grande, trajetória real, mentoria, Caixa Forte e cursos.', 'ellenconrado.com'],
  ['7Box', 'Telas reais com zoom e módulos. Preciso dos prints ou de um vídeo de tela.', 'Testar o 7Box'],
  ['Tecnologia · Luiggi', 'Gráfico real de contribuições do GitHub, estrutura de um Estagiário de IA e projetos reais.', 'Falar com o Luiggi'],
  ['Presença digital', 'Como o escritório aparece no Google e sites reais feitos pela equipe.', 'Ver serviços'],
  ['Preços', 'Abas por categoria, cartões limpos, pagamento único separado do mensal.', 'Comprar'],
  ['Fundadores', 'Ellen e Luiggi com fotos reais e fatos verificáveis.', 'Conhecer a história'],
  ['Como trabalhamos', 'Linha do tempo presa ao rolar, do Raio-X à entrega.', 'Começar'],
  ['Perguntas frequentes', 'Pagamento, prazo, revisão do advogado e regras da OAB.', 'Falar com a equipe'],
  ['Rodapé', 'SEVEN no desenho do logo, escrito e preenchido.', 'Raio-X · contato'],
]

export function References({ onBack }: { onBack: () => void }) {
  return (
    <div className="mx-auto max-w-[1240px] px-5 pb-32 pt-8 md:px-10">
      <div className="flex items-center justify-between">
        <Wordmark className="h-[15px] w-auto text-ink" />
        <button type="button" onClick={onBack} className="inline-flex h-10 items-center gap-2 rounded-full border border-line2 px-4 text-[14px] font-medium text-ink hover:bg-card"><ArrowLeft className="size-4" />Voltar ao protótipo</button>
      </div>

      <motion.h1 {...inV()} className="mt-20 max-w-[18ch] text-[clamp(40px,6vw,84px)] font-medium leading-[1] tracking-[-0.045em] text-ink">
        Direção da V3, <span className="serif text-acc">para você aprovar.</span>
      </motion.h1>
      <motion.p {...inV(0.1)} className="mt-6 max-w-[60ch] text-[17px] leading-relaxed text-ink2">
        Referências, de onde vem cada componente e o plano de cada seção. O protótipo mostra a abertura já no nível que vou seguir no resto do site.
      </motion.p>

      <h2 className="mt-24 font-mono text-[12px] uppercase tracking-[0.16em] text-mut">Referências</h2>
      <div className="mt-6 grid gap-px overflow-hidden rounded-[24px] border border-line bg-line md:grid-cols-2">
        {REFS.map((r, j) => (
          <motion.a key={r.n} {...inV(j * 0.04)} href={r.u} target="_blank" rel="noopener" className="group flex flex-col gap-3 bg-card p-6 md:p-8">
            <span className="flex items-center justify-between"><span className="text-[22px] font-medium tracking-[-0.02em] text-ink">{r.n}</span><ArrowUpRight className="size-5 text-mut transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" /></span>
            <span className="text-[15px] leading-relaxed text-ink2">{r.take}</span>
            <span className="mt-auto font-mono text-[12px] uppercase tracking-[0.12em] text-acc">{r.where}</span>
          </motion.a>
        ))}
      </div>

      <h2 className="mt-24 font-mono text-[12px] uppercase tracking-[0.16em] text-mut">Bibliotecas e componentes</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {LIBS.map((l, j) => (
          <motion.div key={l.lib} {...inV(j * 0.04)} className="rounded-[24px] border border-line bg-card p-6 md:p-8">
            <p className="text-[20px] font-medium tracking-[-0.02em] text-ink">{l.lib}</p>
            <p className="mt-1 font-mono text-[12px] text-mut">{l.how}</p>
            <ul className="mt-5 divide-y divide-line">
              {l.items.map(([c, w]) => <li key={c} className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:gap-4"><span className="w-56 shrink-0 text-[14.5px] font-medium text-ink">{c}</span><span className="text-[14.5px] text-ink2">{w}</span></li>)}
            </ul>
          </motion.div>
        ))}
      </div>

      <h2 className="mt-24 font-mono text-[12px] uppercase tracking-[0.16em] text-mut">Plano, seção por seção</h2>
      <div className="mt-6 overflow-hidden rounded-[24px] border border-line bg-card">
        {PLAN.map(([s, d, c], j) => (
          <motion.div key={s} {...inV(j * 0.02)} className="grid gap-2 border-t border-line px-6 py-5 first:border-t-0 md:grid-cols-[60px_220px_1fr_260px] md:items-baseline md:gap-6 md:px-8">
            <span className="font-mono text-[12px] text-mut">{String(j + 1).padStart(2, '0')}</span>
            <span className="text-[17px] font-medium tracking-[-0.01em] text-ink">{s}</span>
            <span className="text-[15px] leading-relaxed text-ink2">{d}</span>
            <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-acc">{c}</span>
          </motion.div>
        ))}
      </div>

      <h2 className="mt-24 font-mono text-[12px] uppercase tracking-[0.16em] text-mut">Tipografia e cor</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-[1.3fr_1fr]">
        <motion.div {...inV()} className="rounded-[24px] border border-line bg-card p-6 md:p-8">
          <p className="text-[56px] font-medium leading-none tracking-[-0.045em] text-ink">Geist <span className="serif text-acc">Instrument</span></p>
          <p className="mt-4 text-[15px] leading-relaxed text-ink2">Geist nos títulos e no texto, peso médio e espaçamento apertado nos tamanhos grandes. Instrument Serif em itálico só na palavra que importa. Geist Mono nos rótulos e números. Na porta da Ellen, a Playfair da identidade dela.</p>
          <p className="mt-6 font-mono text-[13px] text-mut">01 / 07 · RAIO-X · R$ 1.497</p>
        </motion.div>
        <motion.div {...inV(0.06)} className="grid grid-cols-4 gap-2 rounded-[24px] border border-line bg-card p-6 md:p-8">
          {[['#ECEAF8', 'Fundo claro'], ['#15122B', 'Tinta'], ['#4A32C8', 'Destaque'], ['#0C0B19', 'Fundo escuro'], ['#5B3FD6', 'Gestão'], ['#2E6BF0', 'Organização'], ['#0F9A86', 'Tecnologia'], ['#E04F7A', 'Presença']].map(([c, n]) => (
            <div key={c}><span className="block aspect-square rounded-xl border border-line" style={{ background: c }} /><span className="mt-1.5 block text-[12px] font-medium text-ink">{n}</span><span className="font-mono text-[11px] text-mut">{c}</span></div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
