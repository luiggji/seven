import { OtherFronts } from '@/components/fronts'
import { HeroBox, Seta } from '@/heroes/Heroes'

// O 7Box tem site próprio (planos, teste grátis e Stripe). Aqui a página é a porta de entrada: a hero da Justiça,
// que tira a venda, acende o texto e, com mais um gesto de rolagem, passa do escuro para o claro. O botão leva ao site oficial.
const SITE = 'https://www.7bx.com.br'

export function SeteBoxPage() {
  return (
    <div>
      <HeroBox titulo="h-bx" final={<>
        <p className="olho">Software jurídico</p>
        <h2><span>Agora o seu<br /> escritório</span> <i>opera no claro.</i></h2>
        <p>Teste o 7Box por 15 dias, sem cartão.</p>
        <a className="btn" href={SITE} target="_blank" rel="noopener">Conhecer o 7Box<Seta /></a>
      </>}>
        <p className="olho">Software jurídico</p>
        <h1 id="h-bx">Pare de operar no escuro. <i>Opere no claro.</i></h1>
        <p className="t frases"><span className="a">A Justiça é cega. O seu escritório não precisa ser.</span> <span className="b">Processos, prazos, clientes e financeiro num só painel.</span></p>
        <div className="acoes"><a className="btn" href={SITE} target="_blank" rel="noopener">Conhecer o 7Box<Seta /></a></div>
      </HeroBox>
      {/* a página já chegou ao claro: a faixa seguinte continua clara nos dois temas */}
      <div data-mode="light" className="bg-bg pt-10 text-ink md:pt-16"><OtherFronts current="bx" /></div>
    </div>
  )
}
