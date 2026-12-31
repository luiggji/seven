# Arquitetura de pedidos e pagamento da Seven

Versão de 29/12/2026. Vale para a Fase 1, a do lançamento: sem servidor e sem banco de dados.

## A ideia em uma frase

O site monta a mensagem. O WhatsApp é onde a venda acontece. A InfinitePay cobra.

O site não guarda pedido em servidor, não pede cartão e não processa pagamento. Ele calcula o preço, escreve a mensagem com um código e abre o WhatsApp no mesmo clique. A conversa, a cobrança e a entrega ficam com a equipe.

## Os dois caminhos

| | Preço fixo | Sob medida |
|---|---|---|
| Para quê | Tudo que tem preço na tabela: Google, landing page, sites, marca, Estagiário de IA, gestão do Google, tráfego e o primeiro passo dos projetos sob medida (diagnóstico de automação e protótipo de aplicativo) | Aplicativo, automações e site fora do pacote |
| Onde começa | Botão "+" ou "Contratar" em qualquer card de preço, que põe o item na sacola | Raio-X de orçamento (botões "Calcular o orçamento" e "Fazer o Raio-X de orçamento") |
| O que vai para o WhatsApp | Pedido com código `S7-ddmm-XXXX`, itens, total de hoje, desconto, mensalidades e dados da pessoa | Orçamento com código `ORC-ddmm-XXXX`, serviço, porte, valor de entrada, mensalidade, prazo, as respostas e os dados da pessoa |
| Quando cobra | Logo depois de conferir o pedido | Só depois da proposta aprovada (ou no primeiro passo: diagnóstico R$ 297 ou protótipo R$ 2.997, abatidos do projeto) |

```mermaid
sequenceDiagram
  autonumber
  participant P as Pessoa (site)
  participant S as Site da Seven
  participant W as WhatsApp (Ellen Conrado)
  participant E as Equipe
  participant I as InfinitePay

  P->>S: põe itens na sacola, preenche nome, e-mail e WhatsApp
  S->>S: gera o código S7, monta a mensagem, guarda uma cópia no navegador
  S->>W: abre wa.me com a mensagem pronta
  P->>W: toca em enviar
  E->>W: etiqueta "Seven, pedido" e confere os itens
  E->>I: cria a cobrança (valor de hoje, descrição com o código)
  E->>W: resposta rápida /pedido com o link
  P->>I: paga por Pix ou cartão em até 12x
  I-->>E: aviso de pagamento no app
  E->>W: resposta rápida /pago, lista de materiais e dia do início
  E->>P: entrega no prazo; mensalidade a partir do 2º mês
```

```mermaid
sequenceDiagram
  autonumber
  participant P as Pessoa (site)
  participant S as Raio-X de orçamento
  participant W as WhatsApp (Ellen Conrado)
  participant E as Equipe
  participant I as InfinitePay

  P->>S: responde as perguntas
  S->>P: mostra o valor de entrada, a mensalidade e o prazo médio
  P->>S: nome e WhatsApp, "Enviar pelo WhatsApp"
  S->>W: abre wa.me com o resumo e o código ORC
  E->>W: etiqueta "Seven, orçamento", resposta rápida /orcamento
  E->>P: conversa de 20 minutos
  E->>W: resposta rápida /proposta com o PDF de preço fechado
  P->>W: aprova
  E->>I: cobrança do primeiro passo ou do projeto
  E->>W: link de pagamento; depois, construção por etapas
```

## Configuração (um lugar só)

Arquivo `src/data/catalog.ts`, objeto `SEVEN`. Cada valor pode vir da Vercel, em Settings, Environment Variables, sem mexer no código:

| Variável | O que é | Valor para o lançamento |
|---|---|---|
| `VITE_SEVEN_WA` | WhatsApp que recebe pedidos, só números, com DDI e DDD | O número da Ellen Conrado (educação), por exemplo `5543999999999` |
| `VITE_SEVEN_WA_NOME` | Nome que aparece no topo da conversa | `Ellen Conrado` (padrão) |
| `VITE_SEVEN_WA_PAPEL` | Como o site apresenta quem atende | `fundadora da Seven` (padrão) |
| `VITE_SEVEN_EMAIL` | E-mail de contato; vazio, o botão some | A definir |

Sem `VITE_SEVEN_WA`, o site funciona em modo prévia: mostra a mensagem, mas avisa que nada foi enviado.

**Regra fixa:** nunca usar os números do escritório de advocacia. A Seven não divulga a advocacia (Estatuto da OAB, art. 1º, § 3º).

**Troca de número no futuro:** mudar `VITE_SEVEN_WA`, `VITE_SEVEN_WA_NOME`, `VITE_SEVEN_WA_PAPEL` e a foto (`waFoto`), publicar de novo e deixar uma mensagem automática no número antigo apontando para o novo.

## Mapa do código

| Arquivo | Papel |
|---|---|
| `src/lib/whats.ts` | Código do pedido (`codigo('S7')`, `codigo('ORC')`), link `wa.me`, abertura no mesmo clique, cópia local, formatação do telefone, "quem atende" |
| `src/components/Shop.tsx` | Sacola em quatro passos (sacola, dados, enviar, enviado), `texto()` do pedido, `resposta()` da equipe, prévia da conversa e "O que acontece agora" |
| `src/data/orcamento.ts` | `summary()`, o texto do orçamento no mesmo molde do pedido |
| `src/components/Orcamento.tsx` | Resultado do Raio-X: formulário, envio pelo WhatsApp, prévia da mensagem e PDF |
| `src/pages/Contato.tsx` | Contato guiado, com envio pelo WhatsApp e e-mail opcional |
| `src/pages/Precos.tsx` | Seção "Como comprar", com os dois caminhos explicados para a pessoa |
| `src/data/catalog.ts` | Preços, lançamento de 40% até 28/02/2027, cupons, `metodos()` e `SEVEN` |

**Detalhes de engenharia**

- O WhatsApp abre com `window.open` dentro do próprio clique, para o navegador não bloquear a aba. Se não abrir, a tela final tem "Abrir o WhatsApp de novo" e "Copiar o pedido".
- No celular, `wa.me` abre o aplicativo; no computador, o WhatsApp Web ou o aplicativo de mesa.
- O código tem 4 letras sem O, 0, I e 1, para ninguém confundir ao ditar. A equipe acha a conversa buscando o código.
- A cópia local (`seven-pedidos`, `seven-orc-leads`) fica só no navegador da pessoa: serve para ela reabrir. A equipe não vê.
- Eventos de medição: `add_to_cart`, `add_shipping_info`, `generate_lead` (pedido enviado, com valor e código), `orcamento_calculado`, `orcamento_enviado`, `contato_enviado`.

## Na equipe: WhatsApp Business

**Etiquetas**

- Seven, pedido
- Seven, orçamento
- Seven, pago
- Seven, em produção
- Mentoria (já existente, para não misturar)

**Respostas rápidas** (Ferramentas comerciais, Respostas rápidas; chamadas com "/" no campo de mensagem). Os trechos entre colchetes são trocados na hora.

`/pedido`
```
Oi, [nome]! Aqui é da equipe da Seven. Recebemos o seu pedido *[código]*.

Para pagar, é só abrir o link:
[link da cobrança]

Pix ou cartão em até 12x. Assim que o pagamento cair, a gente te chama para combinar a entrega e o que vamos precisar de você.
```

`/pago`
```
Pagamento do pedido *[código]* confirmado. Parabéns pela decisão, [nome]!

Para começar, vamos precisar de:
- [materiais da lista do pedido]

Qual dia fica melhor para a conversa de início: [dia] ou [dia]?
```

`/orcamento`
```
Oi, [nome]! Aqui é da equipe da Seven. Recebemos o seu orçamento *[código]* e já lemos as suas respostas.

Para um projeto assim, o primeiro passo é [o protótipo navegável das telas: R$ 2.997 | o diagnóstico das tarefas: R$ 297], abatido do valor do projeto.

Podemos fazer uma conversa de 20 minutos? Fica melhor [dia e hora] ou [dia e hora]?
```

`/proposta`
```
[nome], segue a proposta, com o preço fechado e as etapas:
[PDF da proposta]

Aprovando, eu te mando o link de pagamento: Pix ou cartão em até 12x. Quer começar pelo [primeiro passo] ou já pelo projeto completo?
```

`/retomada` (no máximo uma vez, cerca de 24 horas depois do link)
```
Oi, [nome]! O link do pedido *[código]* continua valendo. Prefere pagar no Pix ou parcelar no cartão?
```

Regras de tom (as mesmas da venda da Ellen): toda mensagem termina numa pergunta que leva ao próximo passo; parabéns pela decisão, em vez de agradecer pela compra; nunca urgência falsa; nada de "ficou alguma dúvida?".

## Na equipe: InfinitePay

1. **Conta da Seven, não da mentoria.** A conversa pode ser no mesmo WhatsApp, o dinheiro não.
2. **Pedido de preço fixo:** criar a cobrança na Gestão de Cobranças, com Pix e cartão, valor igual ao "Total hoje" da mensagem e o código na descrição. O link de pagamento comum só aceita cartão; para ter Pix, usar a cobrança.
3. **Parcelamento:** decidir uma vez quem paga os juros do cartão (a Seven absorve ou repassa) e manter igual para todo mundo. As taxas mudam: conferir no app antes de decidir.
4. **Sob medida:** cobrança do primeiro passo (diagnóstico ou protótipo) ou do valor da proposta aprovada, sempre com o código ORC na descrição.
5. **Mensalidades:** começam no 2º mês. A forma da recorrência (assinatura na InfinitePay ou cobrança mensal) ainda está em aberto: conferir o que a conta oferece e registrar aqui.
6. **Desistência:** compra a distância tem 7 dias para desistir (Código de Defesa do Consumidor, art. 49). Devolução pelo próprio app.

## Fase 2 (depois do lançamento)

- Um painel interno que recebe cada pedido e orçamento (função na Vercel e banco de dados), para a equipe ver tudo num lugar só, com status: novo, link enviado, pago, em produção, entregue.
- Checkout integrado da InfinitePay: o site cria o link com o valor do pedido e confere o pagamento. O aviso da InfinitePay chega sem assinatura, então o status só muda depois de confirmar o pagamento na própria InfinitePay.
- Lembrete automático para link não pago e recibo por e-mail.

## Checklist do lançamento

- [ ] Número do WhatsApp em `VITE_SEVEN_WA` (o da Ellen Conrado, nunca os do escritório)
- [ ] E-mail da Seven em `VITE_SEVEN_EMAIL`
- [ ] WhatsApp Business: etiquetas e as cinco respostas rápidas acima
- [ ] InfinitePay da Seven: Gestão de Cobranças com Pix e cartão, regra dos juros decidida, forma da mensalidade decidida
- [ ] Modelo de contrato ou termo de serviço para mandar junto da cobrança
- [x] Política de privacidade e termos de uso no site (`#/privacidade` e `#/termos`, em `src/pages/Legal.tsx`)
- [ ] Preencher razão social, CNPJ, endereço, e-mail de privacidade, encarregado e foro (`EMPRESA` em `catalog.ts` ou variáveis `VITE_EMPRESA_*` na Vercel) e revisão jurídica da Ellen
- [ ] CNPJ da Seven no rodapé
- [ ] Projeto na Vercel com o domínio
- [ ] Teste de ponta a ponta no celular: sacola, WhatsApp, cobrança de R$ 1 e devolução
- [ ] Merge de `development` em `main` depois da aprovação
