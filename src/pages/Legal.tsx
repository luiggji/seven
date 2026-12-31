import { useEffect, useState, type ReactNode } from 'react'
import { EMPRESA, SEVEN } from '@/data/catalog'

/* Política de privacidade, termos de uso (V20) e política de cookies (V21). Texto em linguagem simples, com a base legal ao lado.
   Os dados da empresa vêm de EMPRESA (catalog.ts); vazios, aparecem como "a preencher" em destaque.
   Revisão jurídica da Ellen antes do lançamento. */

const ATUALIZADA = '31 de dezembro de 2026'
const F = ({ v, o }: { v: string; o: string }) => v ? <>{v}</> : <mark className="rounded bg-[#F9DB5B]/20 px-1 text-[#F9DB5B]">{o} (a preencher)</mark>
const contato = () => EMPRESA.privacidade || SEVEN.email
const Email = () => contato() ? <a className="text-ink underline decoration-line2 underline-offset-4" href={`mailto:${contato()}`}>{contato()}</a> : <F v="" o="e-mail de privacidade" />
const Quem = () => <><F v={EMPRESA.razao} o="razão social" />, CNPJ <F v={EMPRESA.cnpj} o="CNPJ" />, com sede em <F v={EMPRESA.endereco} o="endereço" /></>

type Sec = { id: string; t: string; c: ReactNode }

const PRIVACIDADE: Sec[] = [
  { id: 'quem', t: 'Quem cuida dos seus dados', c: <>
    <p>Este site é da Seven, aceleradora de negócios jurídicos (<Quem />). Para a Lei Geral de Proteção de Dados (Lei 13.709/2018), a Seven é a controladora dos dados tratados aqui.</p>
    <p>Para falar sobre os seus dados, escreva para <Email />.</p>
  </> },
  { id: 'resumo', t: 'O resumo', c: <>
    <p>O site não pede cadastro, não guarda pedidos num servidor e não recebe pagamentos. O que você escreve nele (a sacola, o Raio-X, o orçamento, o contato) fica no seu próprio navegador e só chega até nós quando você toca em enviar pelo WhatsApp ou por e-mail.</p>
    <p>Não vendemos dados e não mandamos propaganda sem você pedir.</p>
  </> },
  { id: 'dados', t: 'Quais dados tratamos', c: <>
    <ul>
      <li><b>O que você escreve no site.</b> Nome, e-mail, WhatsApp, nome do escritório, as respostas do Raio-X e do orçamento e os itens da sacola. Ficam guardados no seu navegador para você não perder o que fez.</li>
      <li><b>A conversa no WhatsApp.</b> Quando você envia um pedido, um orçamento ou um contato, recebemos a mensagem, o seu número e o nome do seu perfil. A conversa acontece no WhatsApp, serviço da Meta, que tem a própria política de privacidade.</li>
      <li><b>O pagamento.</b> É feito na InfinitePay, pelo link de cobrança. A InfinitePay trata os dados do pagamento; nós recebemos a confirmação, o valor e o nome de quem pagou. Não vemos o número do seu cartão.</li>
      <li><b>Medição de visitas, só com o seu aceite.</b> Se você aceitar os cookies de medição, contamos as visitas e os cliques nos botões de forma agregada, para saber o que funciona no site.</li>
      <li><b>Dados técnicos de acesso.</b> Como todo site, o servidor registra o endereço IP, a data e a hora de cada acesso. Guardamos esses registros por 6 meses, como pede o Marco Civil da Internet (Lei 12.965/2014, art. 15).</li>
    </ul>
  </> },
  { id: 'para-que', t: 'Para que usamos e com que base legal', c: <>
    <ul>
      <li><b>Responder o seu pedido, preparar o orçamento e prestar o serviço contratado.</b> Base legal: execução de contrato e procedimentos antes dele, a seu pedido (LGPD, art. 7º, V).</li>
      <li><b>Emitir cobranças e notas fiscais e cumprir obrigações legais.</b> Base legal: cumprimento de obrigação legal (art. 7º, II).</li>
      <li><b>Medir as visitas ao site.</b> Base legal: o seu consentimento (art. 7º, I), que você pode retirar a qualquer momento.</li>
      <li><b>Manter o site seguro e guardar os registros de acesso.</b> Base legal: obrigação legal e legítimo interesse (art. 7º, II e IX).</li>
    </ul>
  </> },
  { id: 'compartilhamento', t: 'Com quem compartilhamos', c: <>
    <p>Só com quem precisa para o serviço acontecer, sempre na medida do necessário:</p>
    <ul>
      <li>Meta (WhatsApp), onde a conversa acontece.</li>
      <li>InfinitePay, que processa os pagamentos.</li>
      <li>A empresa que hospeda o site e o provedor de e-mail.</li>
      <li>A contabilidade, para as notas fiscais.</li>
      <li>A ferramenta de medição de visitas, se você aceitar os cookies de medição.</li>
      <li>Autoridades, quando a lei ou uma ordem judicial exigir.</li>
    </ul>
    <p>Alguns desses fornecedores guardam dados fora do Brasil. Nesses casos, a transferência segue o que a LGPD pede (art. 33).</p>
  </> },
  { id: 'tempo', t: 'Por quanto tempo guardamos', c: <>
    <ul>
      <li>As conversas e os dados de quem é cliente: enquanto durar a relação e, depois, pelos prazos que a lei pede, como os 5 anos dos documentos fiscais e os prazos do Código de Defesa do Consumidor.</li>
      <li>As conversas de quem pediu orçamento e não contratou: até 12 meses depois do último contato, salvo se você pedir para apagar antes.</li>
      <li>Os registros de acesso: 6 meses.</li>
      <li>O que está no seu navegador: até você limpar os dados do site.</li>
    </ul>
  </> },
  { id: 'direitos', t: 'Os seus direitos', c: <>
    <p>Pela LGPD (art. 18), você pode pedir, a qualquer momento:</p>
    <ul>
      <li>a confirmação de que tratamos os seus dados e o acesso a eles;</li>
      <li>a correção de dados errados ou desatualizados;</li>
      <li>a anonimização, o bloqueio ou a eliminação do que for desnecessário;</li>
      <li>a portabilidade para outro fornecedor;</li>
      <li>a informação de com quem compartilhamos;</li>
      <li>a eliminação dos dados tratados com o seu consentimento, e a retirada desse consentimento.</li>
    </ul>
    <p>Escreva para <Email />. Respondemos em até 15 dias. Se não ficar satisfeito, você também pode reclamar na Autoridade Nacional de Proteção de Dados (ANPD).</p>
  </> },
  { id: 'cookies', t: 'Cookies e o que fica no seu navegador', c: <>
    <p>O site guarda no seu navegador o mínimo para funcionar e, só se você aceitar, mede visitas de forma agregada. A lista completa, com o nome de cada item e por quanto tempo fica, está na <a className="text-ink underline decoration-line2 underline-offset-4" href="#/cookies">política de cookies</a>.</p>
  </> },
  { id: 'seguranca', t: 'Segurança', c: <>
    <p>O site funciona só com conexão segura (HTTPS), e o acesso às conversas fica restrito à equipe que atende. Se acontecer um incidente de segurança que possa trazer risco a você, avisaremos você e a ANPD, como pede a LGPD (art. 48).</p>
  </> },
  { id: 'menores', t: 'Crianças e adolescentes', c: <p>O site é feito para advogados e escritórios. Não tratamos, de propósito, dados de menores de 18 anos.</p> },
  { id: 'encarregado', t: 'Canal de privacidade', c: <p>Encarregado pelo tratamento de dados: <F v={EMPRESA.encarregado} o="nome do encarregado" />, pelo e-mail <Email />.</p> },
  { id: 'mudancas', t: 'Mudanças nesta política', c: <p>Quando esta política mudar, a data no topo da página muda junto. Se a mudança for importante, avisamos de forma clara no site.</p> },
]

const TERMOS: Sec[] = [
  { id: 'quem', t: 'Quem somos', c: <>
    <p>Estes termos valem para o uso do site e para a contratação dos serviços da Seven, aceleradora de negócios jurídicos (<Quem />). Ao usar o site ou fazer um pedido, você concorda com eles.</p>
  </> },
  { id: 'o-que', t: 'O que a Seven faz', c: <>
    <p>A Seven reúne quatro frentes para advogados e escritórios:</p>
    <ul>
      <li><b>Educação</b>, com Ellen Conrado: a mentoria, a Caixa Forte e os cursos ficam em ellenconrado.com, com regras próprias.</li>
      <li><b>O software 7Box</b>, em 7bx.com.br, com termos próprios.</li>
      <li><b>Tecnologia</b>: o Estagiário de IA, as automações e os aplicativos sob medida.</li>
      <li><b>Presença digital</b>: o Perfil da Empresa no Google, os sites, a identidade visual e as campanhas.</li>
    </ul>
    <p>A Seven não presta serviço de advocacia nem consultoria jurídica. O conteúdo do site é informativo.</p>
  </> },
  { id: 'precos', t: 'Preços, ofertas e orçamentos', c: <>
    <ul>
      <li>Os preços estão em reais e aparecem na tela antes de qualquer pedido.</li>
      <li>"A partir de" mostra o menor valor de um serviço. O valor final depende do tamanho do projeto e vem escrito na proposta.</li>
      <li>O desconto de lançamento vale até a data que aparece no site. O preço cheio fica sempre à vista, riscado.</li>
      <li>O Raio-X de orçamento é uma estimativa para você se planejar, não uma proposta. Vale o preço confirmado na proposta ou na cobrança enviada pela equipe.</li>
      <li>Se aparecer um erro evidente de preço, avisamos e corrigimos antes de qualquer cobrança.</li>
    </ul>
  </> },
  { id: 'contratacao', t: 'Como a contratação acontece', c: <>
    <ol>
      <li>Você monta a sacola ou faz o Raio-X e envia o pedido pelo WhatsApp. A mensagem vai com um código.</li>
      <li>A equipe confere e responde com o link de cobrança da InfinitePay: Pix ou cartão em até 12x.</li>
      <li>O serviço começa depois da confirmação do pagamento, com o cronograma combinado na conversa.</li>
      <li>Nos projetos sob medida, antes da cobrança vem uma proposta por escrito, com o que será feito, o prazo e o preço fechado.</li>
    </ol>
  </> },
  { id: 'arrependimento', t: 'Direito de arrependimento', c: <>
    <p>Quem contrata pela internet ou pelo WhatsApp pode desistir em até 7 dias a contar da contratação, como garante o Código de Defesa do Consumidor (art. 49). O valor pago é devolvido pelo mesmo meio de pagamento. Para desistir, basta avisar na mesma conversa do WhatsApp ou por e-mail.</p>
  </> },
  { id: 'mensalidades', t: 'Mensalidades', c: <>
    <p>Alguns serviços têm mensalidade (hospedagem, manutenção, gestão do Google, ajustes). O valor e o mês em que ela começa aparecem no site e na proposta. A mensalidade pode ser cancelada a qualquer momento, com aviso; o mês já pago segue valendo até o fim.</p>
  </> },
  { id: 'cliente', t: 'O que cabe a você', c: <>
    <ul>
      <li>Passar informações verdadeiras e enviar os materiais combinados (logo, fotos, textos, modelos de peça).</li>
      <li>Ter o direito de usar o que enviar, como fotos e textos.</li>
      <li>Aprovar o que for publicado em nome do escritório. A Seven segue e orienta sobre o Código de Ética e Disciplina da OAB e o Provimento 205/2021, mas a aprovação final e a responsabilidade pelo conteúdo profissional são do advogado.</li>
      <li>Revisar tudo o que o Estagiário de IA escrever. As minutas são rascunhos: quem revisa, assina e protocola é o advogado.</li>
    </ul>
  </> },
  { id: 'propriedade', t: 'Propriedade intelectual', c: <>
    <p>A marca Seven, o site, os textos, as ilustrações e as animações pertencem à Seven. Depois do pagamento integral, o cliente pode usar os entregáveis do projeto (o site, a identidade visual, os modelos) no próprio escritório. A Seven só mostra um trabalho no portfólio com a autorização do cliente e sem dados de terceiros.</p>
  </> },
  { id: 'terceiros', t: 'Serviços de terceiros', c: <>
    <p>Parte do serviço usa ferramentas de outras empresas, como o WhatsApp, a InfinitePay, o Google e o Claude, cada uma com os próprios termos. A Seven não responde por falhas ou mudanças nesses serviços, mas ajuda a resolver o que estiver ao alcance dela.</p>
  </> },
  { id: 'resultados', t: 'Sem promessa de resultado', c: <>
    <p>A Seven entrega o que está na proposta. Posição no Google, número de contatos ou de contratos dependem de muitos fatores fora do controle de qualquer fornecedor e não são garantidos.</p>
  </> },
  { id: 'privacidade', t: 'Privacidade', c: <p>O tratamento de dados pessoais está explicado na <a className="text-ink underline decoration-line2 underline-offset-4" href="#/privacidade">política de privacidade</a>.</p> },
  { id: 'mudancas', t: 'Mudanças nestes termos', c: <p>Os termos podem mudar; a data no topo da página mostra a versão em vigor. Vale a versão da data da sua contratação.</p> },
  { id: 'foro', t: 'Lei e foro', c: <p>Estes termos seguem a lei brasileira. Nas relações de consumo, vale o foro do domicílio do consumidor. Nos demais casos, o foro da comarca de <F v={EMPRESA.foro} o="cidade e estado" />.</p> },
]

const Pref = () => <button type="button" className="text-ink underline decoration-line2 underline-offset-4" onClick={() => dispatchEvent(new CustomEvent('seven:cookies'))}>Preferências de cookies</button>
const Item = ({ n, o, t }: { n: string; o: string; t: string }) => <p><b>{o}</b><span>{t}<code className="mt-1.5 block text-[12px] text-mut">{n}</code></span></p>

const COOKIES: Sec[] = [
  { id: 'resumo', t: 'O resumo', c: <>
    <p>O site guarda no seu navegador só o que precisa para lembrar o que você fez: a sua escolha sobre cookies, as respostas do Raio-X, a sacola e os pedidos que você enviou. Nada disso sai do seu aparelho.</p>
    <p>Medição de visitas é opcional e só funciona depois que você clica em Aceitar. Você muda a escolha quando quiser em <Pref />, no rodapé de todas as páginas.</p>
  </> },
  { id: 'o-que-sao', t: 'O que são cookies e armazenamento local', c: <>
    <p>Cookies e armazenamento local são pequenos arquivos que um site guarda no seu navegador para lembrar informações entre uma página e outra, ou entre uma visita e outra. O site da Seven usa principalmente o armazenamento local (localStorage e sessionStorage), que fica no seu aparelho e não é enviado a cada visita, como acontece com os cookies.</p>
  </> },
  { id: 'essenciais', t: 'Essenciais: sempre ativos', c: <>
    <p>Sem estes itens o site esquece o que você fez a cada clique. Eles não identificam você para ninguém e não são compartilhados.</p>
    <div className="lg-tab">
      <Item n="seven-cookies" o="Sua escolha" t="Guarda se você aceitou a medição ou ficou só com os essenciais, para não perguntar de novo. Fica até você mudar a escolha ou limpar o navegador." />
      <Item n="seven-raiox" o="Raio-X" t="Guarda as respostas do Raio-X para mostrar o resultado e não pedir tudo outra vez. Fica até você refazer o Raio-X ou limpar o navegador." />
      <Item n="seven-rx-txt" o="Anotação do resultado" t="Guarda o texto que você escreve no resultado do Raio-X, se escrever. Fica até você apagar." />
      <Item n="seven-pedido" o="Sacola" t="Guarda os itens que você colocou na sacola, para eles continuarem lá se você trocar de página. Fica até você esvaziar a sacola." />
      <Item n="seven-pedidos e seven-orc-leads" o="Pedidos enviados" t="Guardam os últimos pedidos e orçamentos que você mandou pelo WhatsApp, com o código de cada um, para você consultar depois. No máximo os últimos 10 pedidos e 20 orçamentos." />
      <Item n="seven-orc" o="Orçamento em andamento" t="Leva o resumo do orçamento para a página de contato. Some quando você fecha a aba." />
    </div>
  </> },
  { id: 'medicao', t: 'Medição: só com o seu aceite', c: <>
    <p>Se você clicar em Aceitar, o site pode contar visitas e cliques nos botões de forma agregada, para saber quais páginas ajudam e quais confundem. Se você escolher Só os essenciais, nada é medido.</p>
    <p>Hoje o site não tem nenhuma ferramenta de medição instalada. Quando uma for ligada, ela entra nesta lista com o nome, a empresa responsável e o tempo de guarda, e só funciona para quem aceitou.</p>
  </> },
  { id: 'terceiros', t: 'Sites de terceiros', c: <>
    <p>Quando você clica para enviar um pedido pelo WhatsApp, abrir o 7Box ou pagar pela InfinitePay, sai do site da Seven. A partir daí valem as regras de cookies e privacidade de cada um desses serviços.</p>
  </> },
  { id: 'escolha', t: 'Como mudar ou apagar', c: <>
    <p>Para mudar a sua escolha, use <Pref />. Para apagar tudo o que o site guardou, limpe os dados do site nas configurações do seu navegador. A sacola, o Raio-X e os pedidos salvos somem junto.</p>
  </> },
  { id: 'contato', t: 'Dúvidas', c: <p>Escreva para <Email />. O tratamento de dados pessoais está explicado na <a className="text-ink underline decoration-line2 underline-offset-4" href="#/privacidade">política de privacidade</a>.</p> },
]

function Doc({ r, k, title, lead, secs }: { r: string; k: string; title: string; lead: string; secs: Sec[] }) {
  const [on, setOn] = useState(secs[0].id)
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setOn(e.target.id) }), { rootMargin: '-30% 0px -60% 0px' })
    secs.forEach(s => { const el = document.getElementById(s.id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [secs])
  return (
    <div className="bg-bg px-5 pb-28 pt-36 text-ink md:px-10 md:pt-44">
      <div className="mx-auto max-w-[1080px]">
        <p className="eyebrow">{k}</p>
        <h1 className="mt-4 max-w-[18ch] text-[clamp(38px,5vw,64px)] font-medium leading-[1.02] tracking-[-0.045em]">{title}</h1>
        <p className="mt-5 max-w-[60ch] text-[17px] leading-relaxed text-ink2">{lead}</p>
        <p className="mt-3 text-[13.5px] text-mut">Atualizada em {ATUALIZADA}</p>
        <div className="mt-14 grid gap-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
          <nav aria-label="Nesta página" className="hidden lg:block">
            <ol className="sticky top-28 grid gap-0.5 border-l border-line">
              {secs.map(s => <li key={s.id}><a href={`#/${r}/${s.id}`} className={`-ml-px block border-l py-1.5 pl-4 text-[13.5px] transition-colors ${on === s.id ? 'border-acc text-ink' : 'border-transparent text-mut hover:text-ink2'}`}>{s.t}</a></li>)}
            </ol>
          </nav>
          <div className="lg-doc max-w-[68ch]">
            {secs.map(s => <section key={s.id} id={s.id} aria-labelledby={`h-${s.id}`}><h2 id={`h-${s.id}`}>{s.t}</h2>{s.c}</section>)}
          </div>
        </div>
      </div>
    </div>
  )
}

export function PrivacidadePage() {
  return <Doc r="privacidade" k="Política de privacidade" title="Os seus dados, com clareza." lead="Quais dados a Seven trata, para quê, com quem compartilha, por quanto tempo guarda e como você exerce os seus direitos." secs={PRIVACIDADE} />
}
export function TermosPage() {
  return <Doc r="termos" k="Termos de uso" title="Como a Seven funciona, por escrito." lead="Preços, pedidos pelo WhatsApp, pagamentos, arrependimento e o que cabe a cada lado, sem letra miúda." secs={TERMOS} />
}
export function CookiesPage() {
  return <Doc r="cookies" k="Política de cookies" title="O que fica no seu navegador." lead="Cada item que o site guarda no seu aparelho, para que serve e por quanto tempo fica. A medição de visitas só acontece com o seu aceite." secs={COOKIES} />
}
