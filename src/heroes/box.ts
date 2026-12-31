// @ts-nocheck
// Hero do 7Box: a Justiça vendada. Clique ou rolagem soltam a venda: ela afrouxa e cai, os olhos começam a abrir com o pano ainda no ar, e o farol acende o texto.
// Sem WebGL, como as outras heroes do Seven: as peças (pedra, seda, olhos, veias, farol) já vêm prontas e aqui só são montadas em canvas 2D.
// Tudo roda numa linha do tempo só (s, em segundos), que anda para a frente e para trás.
import { vida as dono } from './base'
import { LETRAS } from './box-letras'

const usa = (c, extra = '') => LETRAS.map((_, k) => `<use class="${c}" href="#op${k}"/>`).join('') + extra;
const NEON = `<svg viewBox="0 -1447 9501 1932"><defs>${LETRAS.map((d, k) => `<path id="op${k}" d="${d}"/>`).join('')}</defs><g>${usa('con')}</g><g>${usa('che')}</g></svg>`;
const ANTES = `<div class="fundo"></div><div class="fundo luz"></div><div class="contra" aria-hidden="true"></div><canvas class="nevoa" aria-hidden="true"></canvas><canvas class="cena" role="img" aria-label="Busto de mármore rachado da Justiça, no escuro, com uma venda preta. A venda cai, ela abre os olhos e a luz do olhar acende o texto."></canvas><button class="tira" type="button" aria-label="Tirar a venda da Justiça"></button><canvas class="raios" aria-hidden="true"></canvas>`;
const DEPOIS = `<p class="dica"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 9l4.5 11 1.8-4.7L20 13.5z"/><path d="M5 3v2.5M3 5h2.5M9 4L8 6M4 9l2-1"/></svg><span class="md">Clique nela ou role para tirar a venda</span><span class="td">Toque nela para tirar a venda</span><span class="mais">Continue rolando <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg></span></p>`;
const nos = h => { const t = document.createElement('template'); t.innerHTML = h; return [...t.content.childNodes]; }, seguro = t => t.replace(/[&<>]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;'})[c]);
const soltas = t => [...t].map(c => `<span class="lt">${c === ' ' || c === '\u00a0' ? '&nbsp;' : seguro(c)}</span>`).join('');

// Monta a cena em volta do texto da página e devolve a função que desmonta. `tom` avisa o cabeçalho: 'dark' na noite, 'light' no dia, undefined depois da hero.
export function hero(sec, pasta, tom) {
const { addEventListener, setTimeout, requestAnimationFrame, IntersectionObserver, aoSair, fim } = dono(sec), hero = sec.querySelector('.hero');
let morto = false; const ac = new AbortController(), ouve = (alvo, t, f, o) => alvo.addEventListener(t, f, { ...(o || {}), signal: ac.signal });
// o texto é do React. Aqui ele só é repartido em letras e palavras para a luz bater em cada uma; ao sair, volta como estava
const troca = (el, h) => { const antes = [...el.childNodes], cls = el.className, est = el.getAttribute('style'); el.replaceChildren(...nos(h)); aoSair(() => { el.replaceChildren(...antes); el.className = cls; est == null ? el.removeAttribute('style') : el.setAttribute('style', est); }); };
{ const poe = (alvo, h, fim_) => { const n = nos(h); fim_ ? alvo.append(...n) : alvo.prepend(...n); aoSair(() => n.forEach(e => e.remove())); }, dia = hero.querySelector('.manha');
  poe(hero, ANTES); poe(hero, DEPOIS, true); poe(dia, '<canvas class="sol" aria-hidden="true"></canvas>');
  const h = hero.querySelector('.txt :is(h1,h2)'), i = h.querySelector('i'), claro = i.textContent.trim(), escuro = h.textContent.replace(i.textContent, '').trim(), ps = escuro.split(' '), ult = ps.splice(-2).join('\u00a0');
  troca(h, `<span class="l1"><span class="sr">${seguro(escuro)}</span><span aria-hidden="true">${[...ps, ult].map(p => `<span class="pa">${soltas(p)}</span>`).join(' ')}</span></span> <i class="claro"><span class="sr">${seguro(claro)}</span><span class="neon" aria-hidden="true">${NEON}</span></i>`);
  { const b = hero.querySelector('.frases .b'); troca(b, b.textContent.trim().split(' ').map((p, k) => `<span class="w" style="--w:${k}">${seguro(p)}</span>`).join(' ')); }
  { const b = hero.querySelector('.txt .btn'), t = b.innerHTML; troca(b, `<em class="rastro" aria-hidden="true"></em>${t}<em class="enche" aria-hidden="true">${t}</em><em class="volta" aria-hidden="true"></em>`); b.classList.add('ir'); }
}
const estados = [hero, hero.querySelector('.txt'), hero.querySelector('.manha'), ...hero.querySelectorAll('.manha .mt, .manha .mt>*, .manha .mt h2>*, .txt .olho, .frases, .l1')].map(e => [e, e.className, e.getAttribute('style')]);
hero.classList.add('montada');
aoSair(() => { morto = true; corta(null); document.documentElement.classList.remove('vira', 'fora'); hero.style.removeProperty('--sai'); for (const k of ['--corte', '--corte-a', '--corte-b', '--corte-n']) document.documentElement.style.removeProperty(k); ac.abort(); tom?.(undefined); for (const [e, c, st] of estados) { e.className = c; st == null ? e.removeAttribute('style') : e.setAttribute('style', st); } for (const i of [...Object.values(P), ...seda]) i?.close?.(); });

const tira = hero.querySelector('.tira'), dica = hero.querySelector('.dica'), tela = hero.querySelector('.cena'), x = tela.getContext('2d');
const botao = hero.querySelector('.ir'), linhas = [...hero.querySelectorAll('.l1 .pa')], titulo = hero.querySelector('h1,h2'), claro = hero.querySelector('.neon'), reduz = matchMedia('(prefers-reduced-motion:reduce)').matches;
const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, puxa = (dt, k) => 1 - Math.exp(-dt * k);
const suave = (t, a, b) => { t = lim((t - a) / (b - a)); return t * t * (3 - 2 * t); };
const chaves = (t, ks) => { if (t <= ks[0][0]) return ks[0][1]; for (let i = 1; i < ks.length; i++) if (t < ks[i][0]) return mix(ks[i - 1][1], ks[i][1], suave(t, ks[i - 1][0], ks[i][0])); return ks[ks.length - 1][1]; };

// ---- o roteiro da rolagem, em alturas de tela ----
// O primeiro gesto solta a venda e o texto acende. Daí em diante tudo sai de um ponteiro só, r: a rolagem amaciada por uma mola sem balanço. Câmera, farol, frase, leque, sol e cabeçalho são contas em cima dele, então andam sempre juntos, devagar ou num arremesso da roda, na ida e na volta.
const VIRA = { segura: .45, troca: [.74, 1.04], fecha: 1.66, fim: 1.94, camera: 1.25, mola: 9.5, pressa: 2.2, passo: 1.15, le: .3 };   // em alturas de tela: até onde só o texto aceso; o trecho em que a frase troca; onde o leque se fecha atrás dela; onde o sol assenta; onde a câmera chega. Depois, a força da mola, a velocidade máxima (telas por segundo), a mesma no meio da troca da frase, para ela ser vista num arremesso da roda, e o tempo mínimo do texto aceso
const TROCA = { antes: .045, branco: .142, depois: .285 };
const simples = reduz || !('createConicGradient' in CanvasRenderingContext2D.prototype);   // sem o leque, a troca é uma fusão curta
const txt = hero.querySelector('.txt'), manha = hero.querySelector('.manha'), textoDia = manha.querySelector('.mt'), DIA = pasta + 'box/';
let rolo = 0, r = 0, rv = 0, virou = 0, lado = false, ponto = 0, andando = false, topoDia = false, turno = 0;
const reta = (p, ks) => { let i = 0; while (i < ks.length - 2 && p > ks[i + 1][0]) i++; const [a, b] = [ks[i], ks[i + 1]]; return mix(a[1], b[1], lim((p - a[0]) / (b[0] - a[0]))); };
const pertoEm = r => 1 - (1 - lim(r / VIRA.camera)) ** 1.6;   // a câmera anda desde o primeiro movimento da página e chega macia: uma aproximação só, sem etapa
function conduz(dt) {
  const r0 = r, v0 = virou, [a, b] = VIRA.troca; // enquanto a venda cai e o texto acende, a câmera acompanha a cena até onde a rolagem pediu; na volta ela recua junto com a venda, sem chegar antes
  const cena = VIRA.segura * lim(s / T.pronto); let quer = !vai ? Math.min(r, Math.max(Math.min(rolo, VIRA.segura), cena)) : s > T.pronto + VIRA.le && sol.tem() ? Math.min(rolo, VIRA.fim) : Math.min(rolo, cena);
  // se a página parar no meio da troca da frase, o ponteiro completa a troca para o lado em que a pessoa vinha rolando; no resto do caminho ele para onde ela parar
  if (rolo > ponto + .015) { lado = true; ponto = rolo; } else if (rolo < ponto - .015) { lado = false; ponto = rolo; } if (quer > a && quer < b) quer = lado ? b : a;
  const n = Math.max(1, Math.ceil(dt / .008)), h = dt / n, w = VIRA.mola * (document.documentElement.classList.contains('lenis') ? 1.5 : 1);   // no site a rolagem já vem amaciada
   for (let i = 0; i < n; i++) { rv += ((quer - r) * w * w - 2 * w * rv) * h; const top = VIRA.pressa - (VIRA.pressa - VIRA.passo) * suave(r, a - .16, a + .02) * (1 - suave(r, b - .02, b + .16)); rv = lim(rv, -top, top); r += rv * h; } if (Math.abs(quer - r) < .0006 && Math.abs(rv) < .01) { r = quer; rv = 0; } r = Math.max(0, r);
  virou = simples ? lim(virou + dt / .7 * (r > (a + b) / 2 ? 1 : -1)) : reta(r, [[VIRA.segura, 0], [a, TROCA.antes], [mix(a, b, .54), TROCA.branco], [b, TROCA.depois], [VIRA.fecha, .70], [VIRA.fim, 1]]);
  andando = r !== r0 || virou !== v0;
}
// O cabeçalho clareia junto com o leque: a borda da luz corta a barra em x, e cada item (logo, menu, botões) muda de cor quando ela passa por ele
const corta = (x, f = 0) => {
  const html = document.documentElement, itens = [...(cab?.firstElementChild?.querySelectorAll('a,button') || [])];
  if (x === null) { if (vars.corta) { vars.corta = 0; html.classList.remove('corta', 'sem-vidro'); for (const g of itens) g.removeAttribute('data-mode'); } return; }
  if (!vars.corta || vars.larg !== W || vars.centros.length !== itens.length) { vars.corta = 1; vars.larg = W; html.classList.add('corta'); html.classList.toggle('sem-vidro', leve); vars.centros = itens.map(g => { const q = g.getBoundingClientRect(); return (q.left + q.right) / 2; }); }
  const t = leque.eixo + x, sn = Math.sin(t), cs = Math.cos(t), meio = (cab?.offsetHeight ?? 73) / 2, em = sn > -.02 ? (cs < 0 ? -1e4 : 1e4) : lim(vars.olho[0] + (meio - vars.olho[1]) / sn * cs, -1e4, 1e4), A = Math.abs(em) > 9e3 ? Math.PI / 2 : Math.atan2(-sn, -cs), q = suave(x, 1.8, 2.5);
  html.style.setProperty('--corte-a', (A * 180 / Math.PI).toFixed(1) + 'deg'); html.style.setProperty('--corte', ((W * Math.abs(Math.sin(A)) + meio * 2 * Math.abs(Math.cos(A))) / 2 + (em - W / 2) * Math.sin(A)).toFixed(1) + 'px');
  html.style.setProperty('--corte-n', [7, 7, 13].map((c, i) => Math.round(mix(mix(c, [58, 42, 150][i], q), [206, 196, 236][i], f))).join()); html.style.setProperty('--corte-b', [58, 42, 150].map((c, i) => Math.round(mix(c, [214, 206, 240][i], f))).join());
  itens.forEach((g, i) => { const m = f > .45 || em > vars.centros[i] ? 'light' : 'dark'; if (g.dataset.mode !== m) g.dataset.mode = m; });
};
const topoClaro = () => simples ? virou > .5 : topoDia;   // quando a luz já passou por trás do cabeçalho
const dorme = () => virou >= 1 && r >= VIRA.fim && rolo >= VIRA.fim && (leve || reduz) && performance.now() - mexeu > 2600;
// ---- a linha do tempo, em segundos depois do clique ----
// a venda sai da frente dos olhos em 1,0 e chega ao pescoço em 1,5; os olhos abrem de 1,0 a 2,0, a luz sai em 2,15 e em meio segundo já tomou o texto inteiro
const T = { queda: 1.8, pousa: 3.7, acorda: 1.0, abriu: 2.0, dispara: 2.15, bate: 2.45, pronto: 3.5, fim: 4.4 };
// até onde a luz já foi, em alturas da figura, e a hora em que ela chega a cada distância (uma é a outra ao contrário)
const CORRE = { ate: 2.9, dura: 1.7, curva: 1.6 }, alcanceEm = t => CORRE.ate * (1 - (1 - lim(t / CORRE.dura)) ** CORRE.curva), horaDaLuz = d => T.dispara + CORRE.dura * (1 - (1 - lim(d / (CORRE.ate * .93))) ** (1 / CORRE.curva));
// ---- medidas das peças, em alturas da figura (saem do estúdio de render junto com as imagens) ----
const M = {QUEDA:[0.0,0.0333,0.0667,0.1,0.1333,0.1667,0.2,0.2333,0.2667,0.3,0.3333,0.3667,0.4,0.4333,0.4667,0.5,0.5333,0.5667,0.6,0.6333,0.6667,0.7,0.7333,0.7667,0.8,0.8333,0.8667,0.9,0.9333,0.9667,1.0,1.0333,1.0667,1.1,1.1333,1.1667,1.2,1.2333,1.2667,1.3,1.3333,1.3667,1.4,1.4333,1.4667,1.5,1.5333,1.5667,1.6,1.6333,1.6667,1.7,1.7333,1.7667,1.8,1.8333,1.8667,1.9,1.9333,1.9667,2.0,2.0333,2.0667,2.1,2.1333,2.1667,2.2,2.2333,2.33,2.42,2.51,2.6,2.7,2.8,2.92,3.05,3.2,3.35,3.5,3.7,4.0,4.4],CA:[[0.9094,0.1418,0.6573,0.8585],[0.9094,0.1418,0.6573,0.8585],[0.9094,0.1418,0.6573,0.8585],[0.9094,0.1418,0.6573,0.8585],[0.9094,0.1418,0.6573,0.8585],[0.9094,0.143,0.6573,0.8573],[0.9094,0.143,0.6573,0.8573],[0.9094,0.143,0.6573,0.8573],[0.9094,0.143,0.6585,0.8573],[0.9094,0.1443,0.6585,0.8561],[0.9094,0.1443,0.6585,0.8561],[0.9094,0.1455,0.6585,0.8549],[0.9094,0.1467,0.6585,0.8537],[0.9094,0.1491,0.6585,0.8512],[0.9094,0.1504,0.6585,0.85],[0.9094,0.1516,0.6585,0.8488],[0.9094,0.154,0.6585,0.8463],[0.9106,0.1565,0.6573,0.8439],[0.9106,0.1589,0.6573,0.8415],[0.9118,0.1613,0.6561,0.839],[0.9118,0.1638,0.6561,0.8366],[0.913,0.1674,0.6549,0.8329],[0.913,0.1723,0.6549,0.828],[0.913,0.1772,0.6549,0.8232],[0.9143,0.1833,0.6537,0.8171],[0.9167,0.1894,0.6512,0.811],[0.9179,0.1991,0.65,0.8012],[0.9191,0.2065,0.6488,0.7939],[0.9216,0.2187,0.6463,0.7817],[0.9228,0.2296,0.6451,0.7707],[0.9265,0.2406,0.6427,0.7598],[0.9289,0.2528,0.6402,0.7476],[0.9326,0.2613,0.6366,0.739],[0.935,0.2687,0.6341,0.7317],[0.9387,0.2748,0.6305,0.7256],[0.9387,0.2772,0.6305,0.7232],[0.9423,0.2809,0.6268,0.7195],[0.9484,0.2833,0.6207,0.7171],[0.9557,0.2857,0.6134,0.7146],[0.9618,0.2882,0.6073,0.7122],[0.9679,0.2918,0.6012,0.7085],[0.9728,0.2967,0.5963,0.7037],[0.9728,0.3028,0.5976,0.6976],[0.9728,0.3089,0.5976,0.6915],[0.9728,0.3162,0.5976,0.6841],[0.9728,0.3272,0.5976,0.6732],[0.9716,0.3333,0.5988,0.6671],[0.9716,0.343,0.5988,0.6573],[0.9704,0.3516,0.6,0.6488],[0.9691,0.3638,0.6012,0.6366],[0.9691,0.376,0.6012,0.6244],[0.9679,0.3894,0.6024,0.611],[0.9667,0.4028,0.6037,0.5976],[0.9667,0.4187,0.6037,0.5817],[0.9655,0.4296,0.6049,0.5707],[0.9655,0.4357,0.6049,0.5646],[0.9643,0.4394,0.6061,0.561],[0.9643,0.4418,0.6061,0.5585],[0.9643,0.4443,0.6061,0.5561],[0.963,0.4467,0.6073,0.5537],[0.963,0.4479,0.6073,0.5524],[0.963,0.4491,0.6061,0.5512],[0.963,0.4504,0.6061,0.55],[0.963,0.4516,0.6061,0.5488],[0.963,0.4528,0.6061,0.5476],[0.9618,0.454,0.6073,0.5463],[0.9618,0.454,0.6073,0.5463],[0.9618,0.454,0.6073,0.5463],[0.9618,0.4552,0.6073,0.5451],[0.9618,0.4552,0.6085,0.5451],[0.9618,0.4552,0.6085,0.5451],[0.9618,0.4552,0.6085,0.5451],[0.9618,0.4552,0.6085,0.5451],[0.9618,0.4552,0.6085,0.5451],[0.9618,0.4552,0.6098,0.5451],[0.9618,0.4552,0.6098,0.5451],[0.9618,0.4552,0.6098,0.5451],[0.9618,0.4552,0.6098,0.5451],[0.9618,0.4552,0.6098,0.5451],[0.9618,0.4552,0.6098,0.5451],[0.9618,0.4552,0.6098,0.5451],[0.9618,0.4552,0.6085,0.5451]],ABRE:[1.0,1.05,1.1,1.15,1.2,1.25,1.3,1.35,1.4,1.45,1.5,1.55,1.6,1.65,1.7,1.75,1.8,1.85,1.9,1.95,2.0,2.05,2.1],OLHAR:[-0.3,-0.1,0.1,0.3,0.5,0.7],PER:6.6,NB:20,NF:20,PE:{x:0.6,y:0,w:1.12,h:1.0},OL:{x:0.895,y:0.205,w:0.31,h:0.17},SE:{x:0.885,y:0.115,w:0.73,h:0.885},PO:{x:1.289,y:0.325,w:0.326,h:0.675},RO:{x:0.74,y:0.02,w:0.66,h:0.56},PT:[[1.0498,0.4704],[1.2327,0.3271],[1.2035,0.374],[1.137,0.3695],[1.1344,0.3193],[1.068,0.1598],[1.1722,0.2575],[1.2048,0.3486],[1.014,0.264],[1.1351,0.2308],[1.0798,0.195],[0.9801,0.1579],[0.9723,0.1598],[1.0439,0.3962],[1.0433,0.4215],[1.0303,0.3102],[1.1735,0.333],[1.1312,0.4593],[1.2041,0.3617],[1.0869,0.2191],[1.1715,0.4092],[1.0133,0.3421],[1.1364,0.3818],[1.0876,0.4339],[1.0413,0.3584],[1.0902,0.4079]]};
const E = { x: 1.031, y: .289 }, OLHO = [[1.0962, .2816], [.9652, .2962]];                 // o meio dos olhos, e cada olho
const Q = M.QUEDA, NQ = Q.length, NB = M.NB;

let W = 0, H = 0, dpr = 1, teto = 1.5, esc = 1, pos = [0, 0], retrato = false, pronto = false, prontos = false, visivel = true, ult = 0, relogio = 0, pedido = 0, vivo = 0, rola = 0, marca = 0, lentos = 0, contados = 0;
const guia = { x: .3, y: .4 }, ponta = { x: .3, y: .4 };   // último ponto apontado: quando o mouse sai, a luz volta dali, sem correr atrás dele
let lant = 0, sobreT = false, leve = false, tn = 0, pisS = 0, vida = 0, pul = 0, ultClique = -1e9, focos = [], toque = 0, vai = false, s = 0, passoS = 0, solto = 0, bateu = false, noFim = 0, mexeu = 0;
const mouse = { x: .9, y: .3, vx: .9, vy: .3, forca: 0, dentro: false, t: -1e9 }, cab = document.querySelector('header'), vars = {}, giro = { x: 0, y: 0 };
const alvo = { x: .3, y: .6 }, meta = { x: .3, y: .6 }, rumo = { x: -.3, y: .2 }, casa = { x: 0, y: 0 }, bt = { x: 0, y: 0, on: 0, foco: false };

// cada valor vai só para quem usa, e só quando muda: assim o navegador não refaz a página inteira a cada quadro
const dita = {}, manda = (el, k, v) => { const id = k + (el.__n ??= Math.random()); if (dita[id] !== v) { dita[id] = v; k[0] === '-' ? el.style.setProperty(k, v) : el.style[k] = v; } };
const luzF = hero.querySelector('.fundo.luz'), contra = hero.querySelector('.contra'), l1 = titulo.querySelector('.l1'), cl = claro.closest('.claro');
const relX = v => (v - pos[0]) / esc, relY = v => (v - pos[1]) / esc;
const centro = el => { let a = 0, b = 0, e = el; while (e && e !== hero) { a += e.offsetLeft; b += e.offsetTop; e = e.offsetParent; } return { x: relX(a + el.offsetWidth / 2), y: relY(b + el.offsetHeight / 2) }; };
// ---- o texto recebe a luz ----
// Cada letra é uma peça na frente do farol. A luz chega de uma vez no texto inteiro, dos olhos para fora: a letra estoura de claro, dá um tranco leve, joga sombra para longe e assenta acesa.
// O que a luz faz em cada letra depende só do tempo da cena (s), então a volta passa pelos mesmos pontos da ida. Por cima disso, o que é vivo: o mouse, o pulso das veias e o clique.
const letras = (() => {
  const RA = hero.querySelector('.raios'), xr = RA.getContext('2d'), novo = () => document.createElement('canvas').getContext('2d'), ca = novo(), cb = novo(), cq = novo(), cp = novo(), todas = [], svg = hero.querySelector('.neon svg');
  const hex = (a, b, t) => { const v = i => Math.round(mix(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), t)); return `rgb(${v(1)},${v(3)},${v(5)})`; };
  const rampa = (...c) => Array.from({ length: 65 }, (_, i) => { const t = i / 64 * (c.length - 1), k = Math.min(c.length - 2, Math.floor(t)); return hex(c[k], c[k + 1], t - k); });
  // do apagado ao branco quente: título e "Opere no claro."
  const COR = [rampa('#76718F', '#9C94C6', '#CFC8EE', '#FFFFFF', '#FFFFFF'), rampa('#A08CEC', '#AE9AF6', '#BCA8FF', '#CBBBFF', '#FFFFFF')], BRILHO = 1.3;
  const peca = o => { Object.assign(o, { q: 0, ox: 0, oy: 0, vx: 0, vy: 0, dx: 0, dy_: 0, k: 1, c: -1, tr: '', hr: 9, n: Math.random() }); todas.push(o); };
  hero.querySelectorAll('.l1 .lt').forEach(el => peca({ g: 0, el, ch: el.textContent }));
  const con = [...svg.querySelectorAll('.con')], che = [...svg.querySelectorAll('.che')];
  con.forEach((el, i) => { const d = svg.querySelector('#op' + i), b = d.getBBox(); peca({ g: 1, p: new Path2D(d.getAttribute('d')), b, con: el, che: che[i] }); });
  const lugar = el => { let a = 0, b = 0, e = el; while (e && e !== hero) { a += e.offsetLeft; b += e.offsetTop; e = e.offsetParent; } return [a, b]; };
  let kern = false, golpe = null, quadro = 0, reg = null, fonte = [72, ''], ultima = 9;
  // letra solta perde o ajuste fino entre vizinhas ("Pa", "rar"): mede o texto inteiro e devolve a diferença a cada uma
  function ajusta() { if (kern) return; kern = true; const r = document.createRange(); hero.querySelectorAll('.l1 .pa').forEach(el => { const L = [...el.querySelectorAll('.lt')], f = parseFloat(getComputedStyle(el).fontSize), t = document.createElement('span'); t.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;left:0;top:0'; t.textContent = L.map(l => l.textContent).join(''); el.append(t); const n = t.firstChild, x0 = i => { r.setStart(n, i); r.setEnd(n, i + 1); return r.getBoundingClientRect().left; }, base = x0(0), alvoX = L.map((_, i) => x0(i) - base), b0 = L[0].getBoundingClientRect().left, tem = L.map(l => l.getBoundingClientRect().left - b0); t.remove(); let d = 0; L.forEach((l, i) => { const e = alvoX[i] - tem[i] - d; if (Math.abs(e) > .02) l.style.marginLeft = (e / f).toFixed(4) + 'em'; d += e; }); }); }
  function medir() {
    ajusta(); const cs = getComputedStyle(titulo); fonte = [parseFloat(cs.fontSize), cs.fontFamily]; const [nx, ny] = lugar(claro), kn = claro.offsetWidth / 9501, X = pos[0] + E.x * esc, Y = pos[1] + E.y * esc;
    for (const l of todas) { if (l.g === 1) { l.kn = kn; l.nx = nx; l.ny = ny + 1447 * kn; l.x = nx + (l.b.x + l.b.width / 2) * kn; l.y = l.ny + (l.b.y + l.b.height / 2) * kn; l.w = l.b.width * kn; } else { const [a, b] = lugar(l.el); l.w = l.el.offsetWidth; l.x0 = a; l.x = a + l.w / 2; l.y0 = b; l.h = l.el.offsetHeight; l.y = b + l.h * .52; } }
    // a hora em que a luz chega em cada letra: a mesma frente de luz para as três linhas
    for (const l of todas) l.hr = horaDaLuz(Math.hypot(l.x - X, l.y - Y) / esc); if (retrato) { const m = Math.min(...todas.map(l => l.hr)); for (const l of todas) l.hr = m + (l.hr - m) * .4; }   // no celular a luz vem de cima: as linhas acendem quase juntas
    ultima = Math.max(...todas.map(l => l.hr));
    return { a: Math.min(...todas.map(l => l.x - l.w / 2)), b: Math.max(...todas.map(l => l.x + l.w / 2)), f: fonte[0] };
  }
  const caixa = (S, folga) => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const l of todas) { const e = 1.42; for (const [X, Y] of [[l.x, l.y], [S.x + (l.x - S.x) * e, S.y + (l.y - S.y) * e]]) { a = Math.min(a, X); b = Math.min(b, Y); c = Math.max(c, X); d = Math.max(d, Y); } } a = Math.max(-40, a - folga); b = Math.max(0, b - folga); return { x: a, y: b, w: Math.min(W, c + folga) - a, h: Math.min(H, d + folga) - b }; };
  const pinta = (c, l, q, a) => { c.globalAlpha = a; if (l.g === 1) { const k = l.kn * q; c.setTransform(k, 0, 0, k, (l.nx + l.dx - reg.x) * q, (l.ny + l.dy_ - reg.y) * q); c.fill(l.p); } else { c.setTransform(q, 0, 0, q, (l.x0 + l.dx - reg.x) * q, (l.y0 + l.dy_ + fonte[0] * .035 - reg.y) * q); c.fillText(l.ch, 0, l.h * .5); } };
  // estica a máscara para longe da fonte: seis cópias dobradas valem por sessenta e quatro
  function rastro(o, t, cx, cy, ext, dec) { const w = o.canvas.width, h = o.canvas.height, d = (ext - 1) / 63; for (const k of [1, 2, 4, 8, 16, 32]) { t.setTransform(1, 0, 0, 1, 0, 0); t.globalAlpha = 1; t.clearRect(0, 0, w, h); t.drawImage(o.canvas, 0, 0); const e = 1 + d * k; t.setTransform(e, 0, 0, e, cx * (1 - e), cy * (1 - e)); t.globalAlpha = dec ** k; t.drawImage(o.canvas, 0, 0); [o, t] = [t, o]; } o.setTransform(1, 0, 0, 1, 0, 0); o.globalAlpha = 1; return [o, t]; }
  const tinge = (o, c) => { o.globalCompositeOperation = 'source-in'; o.fillStyle = c; o.fillRect(0, 0, o.canvas.width, o.canvas.height); o.globalCompositeOperation = 'source-over'; };
  const limpa = (o, w, h) => { if (o.canvas.width !== w || o.canvas.height !== h) { o.canvas.width = w; o.canvas.height = h; } else { o.setTransform(1, 0, 0, 1, 0, 0); o.globalAlpha = 1; o.globalCompositeOperation = 'source-over'; o.clearRect(0, 0, w, h); } };

  function anda(dt, e) {
    const S = e.S, f0 = fonte[0], n = Math.hypot(e.A.x - S.x, e.A.y - S.y) || 1, ux = (e.A.x - S.x) / n, uy = (e.A.y - S.y) / n, R1 = f0 * 1.18, D = H * .17, luz = e.facho > .01;
    if (golpe) { golpe.t += dt; if (golpe.t > .9) golpe = null; }
    const ondas = []; if (e.pulso[1] > .02) ondas.push([e.pulso[0] * 1.5, e.pulso[1] * .35, 0]); if (golpe) ondas.push([golpe.t / .36 * 1.5, .7 * (1 - lim(golpe.t / .9)), 1]);
    let algo = 0, quente = 0; const passos = Math.max(1, Math.ceil(dt / .017)), h = Math.min(dt, .12) / passos, assenta = mix(.96, .80, e.segue);
    for (const l of todas) {
      const dx = l.x - S.x, dy = l.y - S.y, a = dx * ux + dy * uy, ds = Math.hypot(dx, dy) || 1, t = e.s - l.hr, chega = suave(t, -.04, .12), estoura = chega * Math.exp(-Math.max(0, t - .05) * 3.6);
      // no claro, a letra apontada fica um pouco mais viva. No escuro, o mouse é uma lanterna: a frase escondida aparece por onde ele passa
      let g = 0, esc_ = 0, viva = 0, bate = 0; if (e.segue > .01) { g = Math.exp(-((Math.hypot(l.x - e.F.x, l.y - e.F.y) / R1) ** 2)); viva = g * e.segue * .45; } if (e.lanterna > .01) { esc_ = Math.exp(-((Math.hypot(l.x - e.L.x, l.y - e.L.y) / D) ** 2)) * e.lanterna; viva = Math.max(viva, esc_ * .74); g = Math.max(g, esc_ * .6); }
      if (!reduz) for (const [z, f, forte] of ondas) { viva += Math.exp(-(((a / n - z) / .13) ** 2)) * f * chega; if (forte && !golpe.fez?.has(l) && a / n < z) { (golpe.fez ??= new Set()).add(l); bate = 1; } }
      l.q += (viva - l.q) * puxa(dt, viva > l.q ? 17 : 4.5); const v = chega * assenta + estoura * (BRILHO - assenta) + l.q + chega * e.forte * .3;
      if (!reduz) { if (bate) { const f = 44 * (.75 + .5 * l.n) * f0 / 72; l.vx += dx / ds * f; l.vy += dy / ds * f; }
        // perto do mouse a letra cresce um pouco e abre espaço
        const r = e.segue > .01 ? e.F : e.L, ddx = l.x - r.x, ddy = l.y - r.y, dd = Math.hypot(ddx, ddy) + 1, o = g * (1 - g) * 4 * f0 * .028, tx = ddx / dd * o, ty = ddy / dd * o - g * f0 * .02, tk = 1 + g * .045; for (let i = 0; i < passos; i++) { l.vx += ((tx - l.ox) * 230 - l.vx * 19) * h; l.vy += ((ty - l.oy) * 230 - l.vy * 19) * h; l.ox += l.vx * h; l.oy += l.vy * h; } l.k += (tk - l.k) * puxa(dt, 11); }
      // o tranco da chegada: um empurrão que vai e volta
      const em = !reduz && t > 0 && t < 1 ? Math.exp(-t * 6) * Math.sin(t * 13) * f0 * .062 * (.8 + .4 * l.n) : 0; l.dx = l.ox + dx / ds * em; l.dy_ = l.oy + dy / ds * em;
      const cor = Math.round(lim(v / 1.25) * 64), solta = Math.abs(l.dx) + Math.abs(l.dy_) > .06 || Math.abs(l.k - 1) > .002;
      if (l.g === 1) { const cx = l.b.x + l.b.width / 2, cy = l.b.y + l.b.height / 2, tr = solta ? `translate(${(l.dx / l.kn + cx * (1 - l.k)).toFixed(0)} ${(l.dy_ / l.kn + cy * (1 - l.k)).toFixed(0)}) scale(${l.k.toFixed(3)})` : ''; if (tr !== l.tr) { l.tr = tr; for (const u of [l.con, l.che]) u.setAttribute('transform', tr); }
        manda(l.con, 'strokeOpacity', lim((.42 + e.carga * .40 + esc_ * .58) * (1 - chega)).toFixed(2)); manda(l.che, 'fillOpacity', Math.max(chega, esc_ * .20).toFixed(2)); if (cor !== l.c) { l.c = cor; l.che.style.fill = COR[1][cor]; } }
      else { if (cor !== l.c) { l.c = cor; l.el.style.color = COR[0][cor]; } const tr = solta ? `translate(${l.dx.toFixed(2)}px,${l.dy_.toFixed(2)}px) scale(${l.k.toFixed(3)})` : ''; if (tr !== l.tr) { l.tr = tr; l.el.style.transform = tr; } }
      l.I = lim(chega * e.facho * (1 - e.segue * .35) + (l.g === 1 ? esc_ * .22 : esc_ * .74)); algo = Math.max(algo, l.I); l.hot = lim(Math.max(estoura, e.forte * chega * .8) * e.facho + e.segue * g * .35 + (golpe ? l.q * .9 : 0)); quente = Math.max(quente, l.hot);
    }
    if (algo < .03 && quente < .03) { if (reg) { limpa(xr, RA.width, RA.height); reg = null; } return; }
    if (e.poupa && reg) return;
    if (leve && reg && !golpe && e.segue < .02 && e.s > ultima + 1.6 && !ondas.length && quadro++ % 4) return;   // em repouso, num computador sem folga, a sombra não precisa ser refeita a cada quadro
    // as sombras: a fonte é o meio dos olhos ou, no escuro, o próprio mouse
    const noite = !luz && e.lanterna > .01, So = noite ? e.L : S, q = leve ? .34 : pequeno ? .5 : .60, nr = caixa(noite ? { x: todas[0].x, y: todas[0].y } : S, noite ? 190 : 74), w = Math.ceil(nr.w * q), hh = Math.ceil(nr.h * q); if (!reg || Math.abs(nr.x - reg.x) + Math.abs(nr.y - reg.y) + Math.abs(nr.w - reg.w) + Math.abs(nr.h - reg.h) > 1.5) { reg = nr; Object.assign(RA.style, { left: nr.x + 'px', top: nr.y + 'px', width: nr.w + 'px', height: nr.h + 'px' }); RA.width = w; RA.height = hh; } const rw = RA.width, rh = RA.height, sx = (So.x - reg.x) * q, sy = (So.y - reg.y) * q;
    const prep = c => { limpa(c, rw, rh); c.fillStyle = '#fff'; c.font = `500 ${f0}px ${fonte[1]}`; c.letterSpacing = '0px'; c.textBaseline = 'middle'; };
    limpa(xr, rw, rh); prep(ca); limpa(cb, rw, rh); for (const l of todas) if (l.I > .03) pinta(ca, l, q, l.I);
    let [o] = rastro(ca, cb, sx, sy, noite ? 1.9 : 1.26 + .30 * e.quenteF, .962); tinge(o, noite ? '#04030B' : '#070516'); xr.globalAlpha = noite ? .62 : .66; xr.drawImage(o.canvas, 0, 0);
    const some = () => { xr.globalCompositeOperation = 'destination-out'; xr.globalAlpha = 1; const m = 64 * q; for (const [a, b, c, d, X, Y, A, B] of [[0, 0, m, 0, 0, 0, m, rh], [rw, 0, rw - m, 0, rw - m, 0, m, rh], [0, 0, 0, m, 0, 0, rw, m], [0, rh, 0, rh - m, 0, rh - m, rw, m]]) { const g = xr.createLinearGradient(a, b, c, d); for (const [p, v] of [[0, 1], [.35, .72], [.7, .2], [1, 0]]) g.addColorStop(p, `rgba(0,0,0,${v})`); xr.fillStyle = g; xr.fillRect(X, Y, A, B); } xr.globalCompositeOperation = 'source-over'; };
    // letra quente solta luz: raios curtos para o mesmo lado e um clarão macio em volta
    if (quente > .03) { prep(cq); limpa(cp, rw, rh); for (const l of todas) if (l.hot > .03) pinta(cq, l, q, l.hot); const mw = Math.max(1, rw >> 2), mh = Math.max(1, rh >> 2); let [r, t] = rastro(cq, cp, sx, sy, 1.12 + .10 * e.quenteF, .915); tinge(r, '#A98BFF'); xr.globalCompositeOperation = 'lighter'; xr.globalAlpha = .34; xr.drawImage(r.canvas, 0, 0); limpa(t, rw, rh); t.imageSmoothingQuality = 'high'; t.drawImage(r.canvas, 0, 0, mw, mh); t.globalCompositeOperation = 'copy'; t.drawImage(t.canvas, 0, 0, mw, mh, 0, 0, mw >> 1, mh >> 1); xr.imageSmoothingQuality = 'high'; xr.globalAlpha = .85; xr.drawImage(t.canvas, 0, 0, mw >> 1, mh >> 1, 0, 0, rw, rh); xr.globalCompositeOperation = 'source-over'; }
    some();
  }
  return { medir, anda, bate: () => { if (!golpe || golpe.t > .25) golpe = { t: 0 }; }, golpe: () => golpe };
})();

// ---- o dia ----
// A mesma estátua, no mesmo lugar, em pedra natural. O sol entra entre colunas: as faixas de luz correm pela parede e passam pelo rosto dela, e o mouse inclina o sol de leve.
// Na virada, o facho do farol é a fronteira: dentro dele já é dia, fora ainda é noite, e ele se abre em leque a partir dos olhos.
const sol = (() => {
  const el = manha.querySelector('.sol'), c = el.getContext('2d'), mk = () => document.createElement('canvas').getContext('2d'), a = mk(), b = mk(), pronto_ = mk(), im = {}, NX = Math.sin(61 * Math.PI / 180), NY = -Math.cos(61 * Math.PI / 180), PE = { x: .60, y: 0, w: 1.12, h: 1 };
  let q = 1, pronta = false, ultima = '', vento = 0, mx = 0, guardado = false, trama = null;
  // cada faixa: começo, fim e o quanto a borda é macia de cada lado, em alturas da figura
  const FAIXAS = [[-2.20, -1.74, .08, .08], [-1.42, -1.02, .08, .07], [-.86, -.42, .08, .06], [-.30, .22, .07, .06], [.34, .735, .05, .022], [.80, 1.03, .022, .026], [1.10, 1.21, .026, .03], [1.34, 1.72, .04, .05]], D0 = -3, D1 = 3;
  // o grão da parede, sorteado uma vez
  { const n = mk(), t = 160; n.canvas.width = n.canvas.height = t; const d = n.createImageData(t, t); for (let i = 0; i < t * t; i++) { const v = Math.random() < .5 ? 0 : 255; d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = v; d.data[i * 4 + 3] = Math.random() * 13; } n.putImageData(d, 0, 0); trama = c.createPattern(n.canvas, 'repeat'); }
  const abre = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => (i.decode ? i.decode().catch(() => {}) : Promise.resolve()).then(() => ok(i)); i.onerror = no; i.src = src; });
  const carrega = () => Promise.all(['sol', 'sombra', 'silhueta'].map(async n => { im[n] = await abre(DIA + 'dia-' + n + '.webp'); })).then(() => { pronta = true; ultima = ''; });
  function mede() { q = Math.min(leve ? .62 : 1.4, devicePixelRatio || 1, Math.sqrt((leve ? 9e5 : 2.6e6) / (W * H))); for (const o of [el, a.canvas, b.canvas, pronto_.canvas]) { o.width = Math.round(W * q); o.height = Math.round(H * q); } ultima = ''; guardado = false; }
  const paradas = (g, ks, cor = '0,0,0') => { for (const [p, v] of ks) g.addColorStop(p, `rgba(${cor},${v})`); return g; };
  // a luz entre as colunas, num degradê só, perpendicular às faixas
  function luz(o, px, py, ez, d, cor) { const p = v => lim((v + d - D0) / (D1 - D0)), G = o.createLinearGradient(px + NX * D0 * ez, py + NY * D0 * ez, px + NX * D1 * ez, py + NY * D1 * ez); for (const [i, f, m, n] of FAIXAS) { for (let k = 0; k <= 5; k++) { const t = k / 5, s = t * t * (3 - 2 * t); G.addColorStop(p(i + m * t), `rgba(${cor},${s.toFixed(3)})`); } for (let k = 0; k <= 5; k++) { const t = k / 5, s = 1 - t * t * (3 - 2 * t); G.addColorStop(p(f - n + n * t), `rgba(${cor},${s.toFixed(3)})`); } } return G; }
  // o leque: um facho com a ponta nos olhos. alfa é a metade da abertura (em radianos) em volta do eixo do farol, e frente é até onde a luz já correu
  function abreLuz(X) {
    const { cx, cy, eixo, alfa, macio: m, frente, calor } = X, PI = Math.PI, tinta = (a, b) => a.map((v, i) => Math.round(mix(v, b[i], calor))).join(), tudo = () => c.fillRect(0, 0, W + 2, H + 2);
    // um degradê em volta dos olhos, igual dos dois lados do eixo: recebe [ângulo, cor] do eixo para fora
    const roda = ks => { const g = c.createConicGradient(eixo - PI, cx, cy), P_ = ks.filter(k => k[0] > 0 && k[0] < PI), v0 = ks.filter(k => k[0] <= 0).pop() ?? ks[0], vp = ks.find(k => k[0] >= PI) ?? ks[ks.length - 1]; g.addColorStop(0, vp[1]); for (const [a, v] of [...P_].reverse()) g.addColorStop(lim(.5 - a / (2 * PI)), v); g.addColorStop(.5, v0[1]); for (const [a, v] of P_) g.addColorStop(lim(.5 + a / (2 * PI)), v); g.addColorStop(1, vp[1]); return g; };
    c.globalCompositeOperation = 'destination-in';
    if (alfa - m < PI) { c.fillStyle = roda([[0, 'rgba(0,0,0,1)'], ...[-1, -.6, -.2, .2, .6, 1].map(k => { const u = (1 - k) / 2; return [alfa + k * m, `rgba(0,0,0,${mix(u * u * (3 - 2 * u), 1, X.fundo).toFixed(3)})`]; }), [PI, `rgba(0,0,0,${X.fundo.toFixed(3)})`]]); tudo(); }
    if (frente < X.longe) { const f0 = Math.max(0, frente - X.rampa), g = c.createRadialGradient(cx, cy, 0, cx, cy, frente); for (const [k, v] of [[0, 1], [.25, .90], [.5, .55], [.75, .18], [1, 0]]) g.addColorStop(lim(mix(f0 / frente, 1, k)), `rgba(0,0,0,${v})`); c.fillStyle = g; tudo(); }
    if (X.raiz > .01) { const R = H * .20 * X.raiz, g = c.createRadialGradient(cx, cy, 0, cx, cy, R); for (const [k, v] of [[0, 0], [.3, .10], [.6, .55], [1, 1]]) g.addColorStop(k, `rgba(0,0,0,${v})`); c.fillStyle = g; tudo(); }   // no começo a raiz continua sendo a do próprio farol
    // a força da batida: dentro do facho a cena estoura de claro e depois assenta. Começa no branco lilás do farol e termina no branco quente do sol
    if (X.clarao > .004) { c.globalCompositeOperation = 'source-atop'; const k = (a, cor, v) => [a, `rgba(${cor},${(v * X.clarao).toFixed(3)})`]; c.fillStyle = roda([k(0, tinta([250, 247, 255], [255, 251, 242]), 1), k(alfa * .45, tinta([240, 233, 255], [255, 248, 234]), 1), k(alfa * .85, tinta([206, 186, 255], [252, 238, 222]), .96), k(alfa + m, tinta([168, 138, 255], [246, 226, 214]), .92), k(PI, '246,226,214', .9)]); tudo(); }
    if (X.lume > .01) { c.globalCompositeOperation = 'source-atop'; const R = H * .36, g = c.createRadialGradient(cx, cy, 0, cx, cy, R), z = tinta([246, 241, 255], [255, 251, 243]); for (const [k, v] of [[0, 1], [.42, 1], [.62, .72], [.82, .24], [1, 0]]) g.addColorStop(k, `rgba(${z},${(v * X.lume).toFixed(3)})`); c.fillStyle = g; tudo(); }
    c.globalCompositeOperation = 'source-over';
    if (X.bruma > .004) { const b = X.bruma, f = 1 - X.fundo, z = [0, 1, 2].map(i => Math.round(mix([92, 62, 236][i], [212, 203, 236][i], suave(b, .15, 1)))).join(); c.fillStyle = roda([[0, `rgba(${z},0)`], [alfa - m, `rgba(${z},0)`], [alfa + m * .6, `rgba(${z},${(b * .55 * f).toFixed(3)})`], [alfa + m * 2.5, `rgba(${z},${(b * .97 * f).toFixed(3)})`], [PI, `rgba(${z},${(b * .97 * f).toFixed(3)})`]]); tudo(); }
    // o fio de luz nas duas bordas do leque, com o roxo do farol do lado da noite
    if (X.borda > .004 && alfa - m * 3 < PI) { const o = X.borda * (1 - suave(X.fundo, .1, .9)), claro_ = tinta([240, 232, 255], [255, 249, 238]), r = (k, cor, v) => [alfa + k * m, `rgba(${cor},${(v * o).toFixed(3)})`]; c.fillStyle = roda([[0, `rgba(${claro_},0)`], r(-3.2, claro_, 0), r(-1.7, claro_, .16), r(-.8, claro_, .52), r(-.1, claro_, .95), r(.25, '214,190,255', .92), r(.8, '150,112,255', .62), r(1.8, '112,78,248', .34), r(3.4, '92,62,240', .14), r(6, '84,56,232', 0), [PI, 'rgba(84,56,232,0)']]); tudo(); }
    // o brilho nos olhos, de onde o leque sai: fica do lado da noite, por baixo do dia, para nunca lavar o rosto que já clareou
    c.globalCompositeOperation = 'destination-over';
    if (X.olho > .004) { c.setTransform(q * 1.9, 0, 0, q, q * cx * (1 - 1.9), 0); const R = X.raioOlho, g = c.createRadialGradient(cx, cy, 0, cx, cy, R), o = X.olho; for (const [k, cor, v] of [[0, '255,252,255', .95], [.16, '244,236,255', .72], [.36, tinta([196, 168, 255], [255, 246, 232]), mix(.34, .26, calor)], [.65, tinta([122, 84, 250], [255, 244, 228]), mix(.11, .05, calor)], [1, tinta([84, 56, 232], [255, 244, 228]), 0]]) g.addColorStop(k, `rgba(${cor},${(v * o).toFixed(3)})`); c.fillStyle = g; c.fillRect(cx - R, cy - R, 2 * R, 2 * R); c.setTransform(q, 0, 0, q, 0, 0); }
    c.globalCompositeOperation = 'source-over';
  }
  function pinta(px, py, ez, d, X) {
    const w = el.width, h = el.height, R = (o, i, x, y, z = 1) => o.drawImage(i, px + x * ez, py + y * ez, PE.w * ez * z, PE.h * ez * z), zera = o => { o.setTransform(1, 0, 0, 1, 0, 0); o.globalCompositeOperation = 'source-over'; o.globalAlpha = 1; o.clearRect(0, 0, w, h); o.setTransform(q, 0, 0, q, 0, 0); }, junta = o => { c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(o.canvas, 0, 0); c.setTransform(q, 0, 0, q, 0, 0); };
    if (X.luz && X.v < .20) { zera(c); c.fillStyle = '#F4EFFC'; c.fillRect(0, 0, W + 2, H + 2); return abreLuz(X); }
    // computador sem folga: enquanto a luz se abre, a cena do dia fica parada e é pintada uma vez só
    const parada = leve && X.luz, solta_ = () => { const k = ez / X.ref[2]; zera(c); c.setTransform(k, 0, 0, k, (px - X.ref[0] * k) * q, (py - X.ref[1] * k) * q); c.drawImage(pronto_.canvas, 0, 0); c.setTransform(q, 0, 0, q, 0, 0); abreLuz(X); }; if (parada) { guarda_dia(X); return solta_(); }
    // a parede: sol, menos a sombra dela; atrás do texto a luz é mais fraca
    zera(a); a.fillStyle = luz(a, px, py, ez, d + .115, '255,243,224'); a.fillRect(0, 0, W + 2, H + 2); { const f = 1.107, Y = py + (-.06 + .02) * ez, A = PE.h * ez * 1.12 * 1.04, so = [im.silhueta, px + (PE.x - .0536 * 1.12 + .135 + mx * .02) * ez, Y, PE.w * ez * f * 1.04, A]; a.globalAlpha = .90;
      if (Y + A > H - 2) { a.globalCompositeOperation = 'destination-out'; for (const [x, y] of [[0, 0], [.05, .13], [.10, .27]]) a.drawImage(so[0], so[1] + x * ez, so[2] + y * ez, so[3], so[4]); } else { zera(b); for (const [x, y] of [[0, 0], [.05, .13], [.10, .27]]) b.drawImage(so[0], so[1] + x * ez, so[2] + y * ez, so[3], so[4]); b.globalCompositeOperation = 'destination-out'; b.fillStyle = paradas(b.createLinearGradient(0, Y + A * .55, 0, Y + A * .97), [[0, 0], [.35, .28], [.7, .80], [1, 1]]); b.fillRect(0, Y + A * .55, W + 2, H); a.setTransform(1, 0, 0, 1, 0, 0); a.globalCompositeOperation = 'destination-out'; a.drawImage(b.canvas, 0, 0); a.setTransform(q, 0, 0, q, 0, 0); } }   // quando a sombra termina dentro da tela (celular), ela se desfaz
    a.globalAlpha = 1;
    a.fillStyle = paradas(retrato ? a.createLinearGradient(0, H, 0, H * .42) : a.createLinearGradient(0, 0, W * .62, 0), [[0, .50], [.5, .42], [1, 0]]); a.fillRect(0, 0, W + 2, H + 2);
    zera(c); { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#DDD8EC'); g.addColorStop(.62, '#D3CCE5'); g.addColorStop(1, '#CAC2DF'); c.fillStyle = g; c.fillRect(0, 0, W + 2, H + 2); } junta(a);
    // ela na sombra e, por cima, ela no sol, só onde a faixa passa. A base se desfaz: no celular, antes do texto; na tela larga, só enquanto a câmera não chegou perto
    const some = () => { const k = retrato ? 1 : 1 - suave(X.perto, .45, 1); if (k < .01) return; const y1 = retrato ? textoDia.firstElementChild.offsetTop + 6 : py + .86 * ez, y0 = retrato ? y1 - H * .23 : py + .66 * ez; b.globalCompositeOperation = 'destination-out'; b.fillStyle = paradas(b.createLinearGradient(0, y0, 0, y1), [[0, 0], [.35, .30 * k], [.7, .82 * k], [1, k]]); b.fillRect(0, y0, W + 2, H - y0 + 2); };
    if (retrato || X.perto < .99) { zera(b); R(b, im.sombra, PE.x, PE.y); some(); junta(b); } else R(c, im.sombra, PE.x, PE.y);
    zera(b); R(b, im.sol, PE.x, PE.y); b.globalCompositeOperation = 'destination-in'; b.fillStyle = luz(b, px, py, ez, d + .17, '0,0,0'); b.fillRect(0, 0, W + 2, H + 2); some(); junta(b);
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = .6; c.fillStyle = trama; c.fillRect(0, 0, w, h); c.globalAlpha = 1; c.setTransform(q, 0, 0, q, 0, 0);
    if (X.luz) abreLuz(X);
  }
  const guarda_dia = X => { if (guardado) return; guardado = true; pinta(...X.ref, -.46, { ...X, luz: 0, perto: 1, sol: 0 }); pronto_.setTransform(1, 0, 0, 1, 0, 0); pronto_.globalCompositeOperation = 'copy'; pronto_.drawImage(el, 0, 0); ultima = ''; };
  return { carrega, mede, tem: () => pronta, prepara: X => { if (leve && pronta && !guardado) guarda_dia(X); }, anda(dt, px, py, ez, X) { if (!pronta) return 0; vento += dt; mx += ((mouse.dentro && !reduz && !leve ? lim(mouse.vx - .8, -1, 1) : 0) - mx) * puxa(dt, 1.8); const d = mix(leve ? -.46 : -.74, 0, 1 - (1 - X.sol) ** 2.4) + mx * .045 + (reduz || leve ? 0 : .016 * Math.sin(vento * .16)), id = [px.toFixed(1), py.toFixed(1), ez.toFixed(1), d.toFixed(leve ? 3 : 4), X.luz ? X.v.toFixed(4) : ''].join(); if (id !== ultima) { ultima = id; pinta(px, py, ez, d, X); } return mx; } };
})();

// ---- o desfecho ----
// As rachaduras que no escuro brilhavam em roxo se fecham em ouro, como no kintsugi: o ouro nasce no canto do olho, onde nascia o farol, desce pelo rosto, passa por baixo do lenço e se espalha pelo peito.
// Depois um reflexo de sol atravessa a cena da esquerda para a direita: a frase, o botão e a estátua. É a única parte da virada com tempo próprio, e só começa com o dia assentado; ao subir a página, ela se apaga junto com a rolagem.
const fecho = (() => {
  // o caminho do ouro, nas medidas da imagem (1120 x 1000): cada linha traz a hora em que ele chega e os pontos por onde passa
  const OURO = {"t":921,"l":[[0,556,286,567,288,580,286,589,289,594,289,595,288],[40,595,288,593,279,586,266,579,258,569,251,549,221,518,198,516,194,515,181],[40,595,288,598,291,600,306,608,319,611,328,609,340,603,356,603,360],[53,517,322,524,334],[67,524,334,528,333,534,335],[67,524,334,527,350,539,375,545,385,548,394],[117,603,360,599,362,595,366,588,381,580,393,579,396],[117,603,360,605,360,610,365,613,366],[130,613,366,625,362,629,354,639,344,647,339,651,334,657,331,661,326],[130,613,366,616,383,617,414,623,422,625,428,631,438],[133,548,394,554,396],[133,548,394,546,395,536,408],[139,554,396,568,397,578,396],[139,554,396,554,405,557,418,557,431,562,445,562,459,568,468,569,471,569,476,565,485,563,494,564,498,568,508,568,511,567,514,563,519,561,521,562,524,566,528],[162,579,396,582,403,584,410,590,417,597,438],[179,515,181,518,176],[179,515,181,514,180,514,178,515,177],[184,515,177,517,176],[184,515,177,507,174,500,172,479,174,458,173,457,172],[185,518,176,527,175,531,173],[206,631,438,635,436,639,434,643,426],[206,631,438,624,453,623,457,624,460],[243,457,172,460,159,459,151],[243,457,172,450,174,441,174,429,177,417,183,405,183,397,186,385,186,359,194,355,193,351,192],[423,652,698,654,697,655,698],[423,652,698,654,699,655,698],[423,652,698,645,699,644,700],[432,644,700,642,701],[432,644,700,643,702],[433,456,699,450,702,437,714,431,724,425,731,420,738],[433,529,728,526,730,524,734,524,738,525,742,536,758,541,762,545,763],[434,643,702,639,707,638,711,651,729,652,734,651,738,646,746,645,750],[479,545,763,543,767,540,769,527,771],[479,545,763,551,761,569,751,584,748,594,741,599,739],[487,420,738,418,737,404,737,402,736],[487,420,738,422,741,428,744,443,745,446,743],[490,645,750,645,753,647,755,670,766,673,771,676,780],[490,645,750,638,748,629,744,615,740,604,738,598,739],[501,527,771,523,772,517,776,510,777,509,778],[501,527,771,528,781,533,791,539,796,549,801],[505,402,736,402,734,396,727,384,717,378,714,368,714,366,713],[505,402,736,389,740,377,741,367,744,358,753,348,759,338,767,328,779],[516,446,743,444,739,441,734,440,731,441,729],[516,446,743,447,743,458,754,468,761,469,763],[521,509,778,499,775,484,766,477,764],[521,509,778,509,784],[527,509,784,499,791,490,803,489,807,494,824,496,833,495,847,501,861,501,865,498,873,499,884],[527,509,784,517,798,528,811,537,820,545,824,547,827,555,840,558,852,564,867,566,875],[537,676,780,684,781,701,788,711,794,716,799,734,810,737,813,738,815,737,818,729,827,719,841,715,848],[537,676,780,669,784,652,803,650,808,650,812],[547,469,763,478,764],[547,469,763,467,767,462,770,455,778,444,785,439,787,437,786],[580,650,812,649,812,646,814,638,827,636,832,634,838],[595,328,779,301,776,299,774],[595,328,779,329,788,326,797,326,807],[623,326,807,335,811,344,813,351,816,368,815],[623,326,807,323,809,319,816,313,831,308,837,307,837],[625,299,774,303,762,304,750],[625,299,774,298,775,276,771,267,767],[637,566,875,553,884,551,884],[637,566,875,574,875,580,873,591,867,603,864,608,859],[638,499,884,497,886],[638,499,884,500,886],[640,500,886,498,887],[640,500,886,505,887,508,889,508,890],[641,497,886,495,887,489,887],[649,489,887,488,887,488,888],[649,489,887,489,888,488,888],[650,508,890,521,890,537,894,540,897,546,911,549,914,553,916],[650,508,890,506,892,506,897,507,903,509,905],[650,715,848,713,849,706,849,693,845,689,845],[650,715,848,718,854,726,858,737,870,741,876],[652,488,888,482,888],[652,488,888,487,890,484,890],[656,484,890,482,904,481,905,476,907],[656,484,890,482,889],[657,482,888,476,888],[658,267,767,266,767,259,776,250,789,244,792,234,792],[658,267,767,260,754,257,744,248,733,238,726,235,721,235,715],[663,476,888,474,888,472,886],[663,476,888,476,887,474,885,472,886],[667,368,815,369,818,382,823,386,825,387,828,388,831,386,834,378,839,377,842],[667,368,815,369,812,372,808,381,802,386,799,395,799,403,803,407,803,409,800],[668,472,886,471,885,471,884],[668,472,886,472,884,471,884],[671,471,884,467,882],[676,467,882,464,882,457,879],[676,467,882,467,881,460,874],[677,689,845,686,848,683,854,684,867,683,872,680,874,673,874],[677,689,845,686,843,679,837,678,837],[684,608,859,607,850,604,843,595,833,591,830,587,830],[684,608,859,609,860,624,861],[686,457,879,453,879],[686,457,879,459,873,458,873],[689,741,876,749,875,753,874,755,872],[689,741,876,740,877,740,887,741,892,743,893],[690,453,879,451,878,449,876,449,875],[690,453,879,454,881],[692,454,881,452,881,450,883,448,889,449,894,451,896],[694,458,873,452,875],[697,449,875,452,875],[697,449,875,446,875],[700,446,875,444,874],[700,446,875,445,876,444,875],[700,624,861,628,864,636,877,644,887,648,904,647,905],[700,624,861,625,858,633,850],[702,444,874,438,873],[703,234,792,234,788,231,777],[703,234,792,228,798,228,800],[708,743,893,743,896],[708,743,893,745,892,762,893],[708,553,916,563,917,573,914,580,915,583,916,594,926,601,929,605,927,615,918,619,916],[708,553,916,552,920,549,927,548,936],[708,438,873,437,873,436,871],[708,438,873,438,872,436,871],[711,743,896,741,896,736,899,730,912,727,917,725,917],[711,743,896,750,909,753,912],[712,436,871,434,871,434,870],[712,436,871,435,869,434,870],[713,228,800,222,800],[713,228,800,247,829,249,830,253,832,256,834],[715,633,850,632,847,629,845,626,844,622,845],[715,633,850,640,850,649,847,663,846,667,844,676,836],[715,434,870,430,870,429,869],[715,434,870,432,867],[719,222,800,212,797,197,796,169,801,156,801],[719,222,800,221,810,219,815,206,831,199,838],[720,429,869,431,866,430,866],[720,429,869,418,873,411,875,402,879,391,889,377,890,366,896,347,897],[722,235,715,226,715,212,725,204,729,199,730,184,728,172,718,168,716],[722,235,715,237,715,247,705,247,704],[725,430,866,427,854,427,848],[753,647,905,656,914,661,916,669,917,677,914,681,915,692,918,705,926,713,927],[753,647,905,634,909,623,915,618,916],[787,156,801,153,808,144,819],[787,156,801,153,791,149,782,147,768,143,765,139,764,137,765],[810,347,897,346,896,344,887,343,878,340,871,338,862,336,859,333,858,328,858,301,864,298,863,296,862,295,858,297,849,305,836],[810,347,897,336,914,327,931],[825,913,757,915,759,922,761,925,762,935,774,941,779,941,780],[862,941,780,940,780,940,786,943,798,943,802],[862,941,780,943,779,960,779,976,782],[885,943,802,949,805,956,816,964,825,966,826],[885,943,802,940,805,933,807,932,811]]}, CORRE = 3, FRASE = 2.1, BRILHA = 3, DURA = 1.7, VOLTA = 7.5, CX = [100, 120, 900, 840];
  const el = document.createElement('canvas'), c = el.getContext('2d'), frase = textoDia.querySelector('h2 i'), reflexo = document.createElement('em');
  el.className = 'ouro'; el.setAttribute('aria-hidden', 'true'); manha.querySelector('.sol').after(el); reflexo.className = 'reflexo'; reflexo.setAttribute('aria-hidden', 'true'); reflexo.textContent = frase.textContent; frase.append(reflexo); aoSair(() => { el.remove(); reflexo.remove(); });
  const fios = OURO.l.map(([t, ...p]) => { const P = new Path2D(); let n = 0; for (let i = 0; i < p.length; i += 2) { if (i) { P.lineTo(p[i], p[i + 1]); n += Math.hypot(p[i] - p[i - 2], p[i + 1] - p[i - 1]); } else P.moveTo(p[0], p[1]); } return [t, P, n]; });
  let im = null, tempo = 0, k = 0, feito = '', lugar = '';
  const risca = (P, a, b, w, cor) => { c.setLineDash([b - a, 4000]); c.lineDashOffset = -a; c.lineWidth = w; c.strokeStyle = cor; c.stroke(P); };
  function pinta(f, g, py, ez) {
    const w = Math.round(CX[2] * k), hh = Math.round(CX[3] * k); if (el.width !== w || el.height !== hh) { el.width = w; el.height = hh; }
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, w, hh); if (f <= 0) return; c.setTransform(k, 0, 0, k, -CX[0] * k, -CX[1] * k);
    if (f < OURO.t) { c.lineCap = c.lineJoin = 'round'; for (const [t, P, n] of fios) if (f > t) risca(P, 0, Math.min(n + 1, f - t), 11, '#fff'); c.globalCompositeOperation = 'source-in'; }
    c.drawImage(im, 0, 0, 1120, 1000); c.globalCompositeOperation = 'source-over';
    // a ponta ainda quente, que esfria atrás dela
    if (f < OURO.t + 90) for (const [t, P, n] of fios) { const d = f - t, a = Math.max(0, d - 90), b = Math.min(n, d); if (d <= 0 || b <= a) continue; const q = 1 - lim((d - n) / 90); for (const [e, w_, v] of [[90, 9, .10], [54, 5, .22], [26, 2.4, .85]]) { const i = Math.max(0, d - e); if (b > i) risca(P, i, b, w_, `rgba(255,238,196,${(v * q).toFixed(3)})`); } }
    // o reflexo: uma faixa de sol que só aparece onde há ouro
    if (g > 0 && g < 1) { const x = mix(20, 1230, g), s = Math.sin(Math.PI * g), G = c.createLinearGradient(x - 150, -60, x + 150, 60); for (const [p, v] of [[0, 0], [.34, .35], [.5, 1], [.66, .35], [1, 0]]) G.addColorStop(p, `rgba(255,250,230,${(v * s).toFixed(3)})`); c.globalCompositeOperation = 'source-atop'; c.fillStyle = G; c.fillRect(0, 0, 1120, 1000); }
    // no celular a estátua se desfaz antes do texto, e o ouro vai junto
    if (retrato) { const y1 = (textoDia.firstElementChild.offsetTop + 6 - py) / ez * 1000, y0 = y1 - H * .23 / ez * 1000, G = c.createLinearGradient(0, y0, 0, y1); for (const [p, v] of [[0, 0], [.35, .30], [.7, .82], [1, 1]]) G.addColorStop(p, `rgba(0,0,0,${v})`); c.globalCompositeOperation = 'destination-out'; c.fillStyle = G; c.fillRect(0, y0, 1120, 1400); }
  }
  return {
    carrega: () => { const i = new Image(); i.onload = () => { im = i; }; i.src = DIA + 'dia-ouro.webp'; }, refaz: () => { feito = lugar = ''; },
    anda(dt, v, px, py, ez) {
      const L = simples ? .8 : leve ? .70 : .78, A = im ? suave(v, L + .01, L + .13) : 0; manda(el, 'opacity', A.toFixed(3)); manda(el, 'display', A > 0 ? 'block' : 'none'); if (A <= 0) { tempo = 0; manha.classList.remove('fecho'); return; }
      if (A > .97 || tempo > 0) tempo += dt; if (A < .5) manha.classList.remove('fecho'); else if (tempo > FRASE && !reduz) manha.classList.add('fecho');
      const l = [px + (600 + CX[0]) * ez / 1000, py + CX[1] * ez / 1000, ez].map(n => n.toFixed(2)).join(); if (l !== lugar) { lugar = l; k = ez / 1000 * Math.min(devicePixelRatio || 1, leve ? 1.25 : 1.75); Object.assign(el.style, { width: CX[2] * ez / 1000 + 'px', height: CX[3] * ez / 1000 + 'px', transform: `translate(${(px + (600 + CX[0]) * ez / 1000).toFixed(2)}px,${(py + CX[1] * ez / 1000).toFixed(2)}px)` }); }
      const hora = leve ? Math.floor(tempo * 30) / 30 : tempo;   // no computador sem folga, trinta desenhos por segundo bastam
      const f = reduz ? 1e4 : (1 - (1 - lim(hora / CORRE)) ** 1.4) * (OURO.t + 90), d = hora - BRILHA, g = reduz || d < 0 ? 0 : d % VOLTA / DURA, id = [f.toFixed(1), g > 0 && g < 1 ? g.toFixed(4) : '', ez.toFixed(1), retrato ? py.toFixed(1) : ''].join(); if (id !== feito) { feito = id; pinta(f, g, py, ez); }
    },
  };
})();

// cada peça do texto da noite e a sua par no dia; na frase em itálico, o que vale é a linha de base da letra
const pares = [['.txt .olho', '.olho'], ['.l1', 'h2>span'], ['.txt .claro', 'h2 i'], ['.txt .t', 'p:not(.olho)'], ['.txt .btn', '.btn']].map(([n, d]) => [hero.querySelector(n), textoDia.querySelector(d)]).filter(p => p[0] && p[1]); const leque = { eixo: Math.PI, a0: .2, texto: .5, topo: 1.6 };
const topoDe = el => { const r = el.getBoundingClientRect(); if (el === cl) { const v = claro.getBoundingClientRect(); return v.top + v.height * 1447 / 1932; } if (el.tagName === 'I') { const m = document.createElement('span'); m.style.cssText = 'display:inline-block;width:0;height:0'; el.append(m); const y = m.getBoundingClientRect().bottom; m.remove(); return y; } return r.top; };
function medir() {
  const trT = txt.style.transform; txt.style.transform = 'none';
  vars.retrato = 0; W = hero.clientWidth; H = hero.clientHeight; retrato = W / H < .9; dpr = Math.min(devicePixelRatio || 1, teto, Math.sqrt(3.2e6 / (W * H)));
  tela.width = Math.round(W * dpr); tela.height = Math.round(H * dpr);
  const topo = (cab?.offsetHeight ?? 73) + (retrato ? 12 : 22);                              // a cabeça começa abaixo do menu
  const col = Math.min(W, 1760), ini = (W - col) / 2, borda = W < 768 ? 20 : lim(W * .036, 40, 72);   // a moldura do site (V18): até 1760, com margem que cresce com a tela
  if (retrato) { esc = Math.min(W * 1.42, H * .66); pos = [W * .63 - 1.13 * esc, topo - .031 * esc]; }
  else { const Hm = Math.min(H, 1040); esc = Hm * .95; const base = Math.max(ini + col * .715 - 1.14 * esc, W - 1.77083 * esc - W * .12); pos = [Math.min(base, Math.max(ini + col - borda + 6 - 1.62 * esc, ini + col * .5 - .945 * esc)), topo - .031 * esc]; }   // os ombros terminam na linha do botão do cabeçalho
  hero.style.setProperty('--hx', ((pos[0] + 1.13 * esc) / W * 100).toFixed(2) + '%');
  { const k = hero.querySelector('.contra'); Object.assign(k.style, { left: `${pos[0] + (1.185 - .98) * esc}px`, top: `${pos[1] + (.345 - .98) * esc}px`, width: `${1.96 * esc}px`, height: `${1.96 * esc}px` }); }
  Object.assign(tira.style, { left: `${pos[0] + .86 * esc}px`, top: `${Math.max(66, pos[1] + .02 * esc)}px`, width: `${.54 * esc}px`, height: `${(retrato ? .56 : .86) * esc}px` });
  // o bloco do título: é nele que o farol trava, com a abertura do tamanho das linhas
  const fx = document.createRange(), q = hero.getBoundingClientRect(), c = titulo.getBoundingClientRect(), dir = Math.max(claro.getBoundingClientRect().right, ...linhas.map(l => { fx.selectNodeContents(l); return fx.getBoundingClientRect().right; }));
  casa.w = (dir - c.left) / esc * .62; casa.h = c.height / esc * .86;
  { const l = linhas[0].getBoundingClientRect(), b = botao.getBoundingClientRect(), topo_ = l.top - q.top, base_ = (b.top + b.bottom) / 2 - q.top; casa.topo = relY(topo_ - 6); casa.base = relY(base_); casa.x = relX((c.left + dir) / 2 - q.left); casa.y = relY(mix((c.top + c.bottom) / 2 - q.top, (topo_ + base_) / 2, .45));
    const n = Math.hypot(casa.x - E.x, casa.y - E.y), uy = Math.abs(casa.y - E.y) / n, ux = Math.abs(casa.x - E.x) / n, alto = base_ - topo_; casa.fio = (retrato ? alto * ux + (dir - c.left) * uy : alto) * .50 / esc / n; }
  nevoa.monta();
  focos = [hero.querySelector('.olho,.sobre'), titulo.querySelector('.l1'), claro.closest('.claro'), hero.querySelector('.frases'), botao].filter(Boolean).map(el => { const b = el.getBoundingClientRect(); return { el, y: relY((b.top + b.bottom) / 2 - q.top), v: -1 }; });
  sol.mede(); fecho.refaz();
  // o texto do dia fica exatamente em cima do texto da noite: só a luz e as palavras mudam
  for (const [n, d] of pares) { const tr = d.style.transform; d.style.translate = d.style.transform = 'none'; const y = topoDe(n) - topoDe(d); d.style.translate = Math.abs(y) < 60 ? `0 ${y.toFixed(2)}px` : 'none'; d.style.transform = tr; }
  { const b = letras.medir(); casa.x0 = relX(b.a + b.f * .3); casa.x1 = relX(b.b - b.f * .3); }
  { const ang = (x, y) => Math.atan2(y - E.y, x - E.x), dif = a => Math.abs(Math.atan2(Math.sin(a - leque.eixo), Math.cos(a - leque.eixo))); leque.eixo = ang(casa.x, casa.y); leque.a0 = Math.atan(casa.fio * .8); leque.topo = dif(ang(relX(W * (retrato ? .12 : .60)), relY(36))); const x0 = relX(0), x1 = Math.max(casa.x1, relX(botao.getBoundingClientRect().right - q.left)), y0 = casa.topo - 40 / esc, y1 = casa.base + 44 / esc; leque.texto = Math.min(2.2, Math.max(...[[x0, y0], [x0, y1], [x1, y0], [x1, y1]].map(([x, y]) => dif(ang(x, y)))) + .10); }
  txt.style.transform = trT; Object.assign(bt, centro(botao)); rolagem();
}
// o cabeçalho acompanha a cena: claro sobre o escuro, escuro sobre o dia; quando a hero sai, volta ao modo do site
let tomAtual; const avisa = () => { const h = hero.getBoundingClientRect(), fora = h.bottom < 60 + H * .12, sai = lim(-h.top / (H * .04)).toFixed(3), t = fora ? undefined : topoClaro() ? 'light' : 'dark'; if (vars.sai !== sai) { vars.sai = sai; hero.style.setProperty('--sai', sai); } if (vars.fora !== fora) { vars.fora = fora; document.documentElement.classList.toggle('fora', fora); } if (t !== tomAtual) { tomAtual = t; tom?.(t); } };
const rolagem = () => { mexeu = performance.now(); rolo = Math.max(0, -sec.getBoundingClientRect().top / H); rola = lim(rolo); if (!dorme()) rodar(); avisa(); };

// ---- as peças ----
// chegam em dois pacotes: o primeiro (leve) já mostra a estátua vendada; o segundo traz a cena inteira. A venda só cai quando tudo chegou.
const pequeno = Math.min(screen.width, screen.height) < 600, P = {}, seda = [];
const pacote = u => new Promise((ok, no) => { const e = document.createElement('script'); e.src = u; e.onload = () => { e.remove(); ok(); }; e.onerror = () => { e.remove(); no(Error('não carregou ' + u)); }; document.head.append(e); });
const cru = k => { const d = atob(window.QUADROS[k].split(',')[1]), b = new Uint8Array(d.length); for (let i = 0; i < d.length; i++) b[i] = d.charCodeAt(i); delete window.QUADROS[k]; return new Blob([b], { type: 'image/webp' }); };
const abre = async b => { if (self.createImageBitmap) try { const i = await createImageBitmap(b); if (!pequeno) return i; const j = await createImageBitmap(i, { resizeWidth: Math.round(i.width * .62), resizeHeight: Math.round(i.height * .62), resizeQuality: 'high' }); i.close(); return j; } catch { } const i = new Image(); i.src = URL.createObjectURL(b); await i.decode(); return i; };
async function desfaz() { const ks = Object.keys(window.QUADROS).filter(k => k.startsWith('jus/')); await Promise.all(ks.map(async k => { const n = k.slice(4), b = cru(k); const i = await abre(b); if (n.startsWith('seda-')) seda[+n.slice(5)] = i; else P[n] = i; })); }
const pano = k => seda[k];

// ---- a névoa atrás dela ----
// um ar de verdade, bem pequeno: a conta é feita em uns 8 mil pontos e o navegador estica até o tamanho da tela. O mouse empurra e acende a névoa; a luz dos olhos sopra ela para longe.
const nevoa = (() => {
  const el = hero.querySelector('.nevoa'), tl = el.getContext('2d'), c = document.createElement('canvas').getContext('2d'); let w = 0, h = 0, z = 4, N = 0, img, u, v, a, b, f, l, g, m, p, q, d, base, base2, masc, tt = Math.random() * 40, ant = null, sobra = 0;
  const nova = () => new Float32Array(N), ang = (x, y) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return (n - Math.floor(n)) * 6.2832; };
  const canto = (i, j, x, y) => { const a = ang(i, j); return Math.cos(a) * (x - i) + Math.sin(a) * (y - j); };
  const ruido = (x, y) => { const i = Math.floor(x), j = Math.floor(y), s = x - i, t = y - j, e = s * s * s * (s * (s * 6 - 15) + 10), k = t * t * t * (t * (t * 6 - 15) + 10); return mix(mix(canto(i, j, x, y), canto(i + 1, j, x, y), e), mix(canto(i, j + 1, x, y), canto(i + 1, j + 1, x, y), e), k); };
  const nuvem = (x, y) => { const e = x + .9 * ruido(x * .8 + 4, y * .8), o = y + .9 * ruido(x * .8, y * .8 + 8); return suave(ruido(e, o) * .95 + ruido(e * 2.1 + 9, o * 2.1) * .42 + ruido(e * 4.3, o * 4.3 + 5) * .20, -.42, .62); };   // bancos de névoa, sem cantos
  function monta() {
    const r = W / H, k = leve || pequeno ? 3600 : 8200, nh = Math.round(Math.sqrt(k / r)), nw = Math.round(nh * r); if (nw === w && nh === h) return;
    w = nw; h = nh; N = w * h; c.canvas.width = w; c.canvas.height = h; z = leve ? 2 : 4; el.width = w * z; el.height = h * z; tl.imageSmoothingEnabled = true; tl.imageSmoothingQuality = 'high'; img = c.createImageData(w, h); [u, v, a, b, f, l, g, m, p, q, d, base, base2, masc] = Array.from({ length: 14 }, nova); ant = null;
    for (let j = 0, i = 0; j < h; j++) for (let k = 0; k < w; k++, i++) { const X = k / h, Y = j / h; base[i] = nuvem(X * 1.7, Y * 2.7); base2[i] = nuvem(X * 1.5 + 31, Y * 2.4 + 17); f[i] = base[i]; masc[i] = suave(Y, .02, .30) * (1 - .55 * suave(Y, .86, 1)) * (retrato ? 1 : mix(.62, 1, suave(k / w, .30, .55))); }
  }
  // empurra e acende em volta de um ponto (em alturas da tela)
  function toca(x, y, vx, vy, R, forca, luz) {
    const cx = x * h, cy = y * h, r = R * h, i0 = Math.max(1, Math.floor(cx - r * 2)), i1 = Math.min(w - 2, Math.ceil(cx + r * 2)), j0 = Math.max(1, Math.floor(cy - r * 2)), j1 = Math.min(h - 2, Math.ceil(cy + r * 2));
    for (let j = j0; j <= j1; j++) for (let k = i0; k <= i1; k++) { const e = Math.exp(-((k - cx) ** 2 + (j - cy) ** 2) / (r * r)), i = j * w + k; u[i] += (vx - u[i]) * e * forca; v[i] += (vy - v[i]) * e * forca; l[i] += luz * e; }
  }
  function sopro(x, y, raio, forca) { const cx = x * h, cy = y * h, L = .11; for (let j = 0, i; j < h; j++) for (let k = 0; k < w; k++) { i = j * w + k; const dx = k - cx, dy = j - cy, n = Math.hypot(dx, dy) + .01, e = Math.exp(-(((n / h - raio) / L) ** 2)) * forca; if (e < .01) continue; l[i] += e * .10; if (j && k && j < h - 1 && k < w - 1) { u[i] += dx / n * e; v[i] += dy / n * e; } } }
  function passo(dt) {
    tt += dt; const A = .034 * Math.sin(tt * .11), B = .026 * Math.sin(tt * .083 + 2), k = dt * h;
    for (let j = 0, i = 0; j < h; j++) { const Y = j / h, U0 = .030 + A * Math.sin(5 * Y + tt * .10) + .016 * Math.sin(11 * Y - tt * .16);      // o vento lento que nunca para
      for (let n = 0; n < w; n++, i++) { let x = n - (u[i] + U0) * k, y = j - (v[i] + B * Math.sin(4.1 * n / h + tt * .12)) * k; x = x < 0 ? 0 : x > w - 1.01 ? w - 1.01 : x; y = y < 0 ? 0 : y > h - 1.01 ? h - 1.01 : y;
        const X = x | 0, Q = y | 0, s = x - X, t = y - Q, o = Q * w + X, e0 = (1 - s) * (1 - t), e1 = s * (1 - t), e2 = (1 - s) * t, e3 = s * t;
        a[i] = u[o] * e0 + u[o + 1] * e1 + u[o + w] * e2 + u[o + w + 1] * e3; b[i] = v[o] * e0 + v[o + 1] * e1 + v[o + w] * e2 + v[o + w + 1] * e3; g[i] = f[o] * e0 + f[o + 1] * e1 + f[o + w] * e2 + f[o + w + 1] * e3; m[i] = l[o] * e0 + l[o + 1] * e1 + l[o + w] * e2 + l[o + w + 1] * e3; } }
    const du = Math.exp(-dt * 1.0), dl = Math.exp(-dt * 1.25), vf = 1 - Math.exp(-dt * .20), qual = .5 + .5 * Math.sin(tt * .13);
    for (let i = 0; i < N; i++) { a[i] *= du; b[i] *= du; g[i] += (mix(base[i], base2[i], qual) - g[i]) * vf; m[i] *= dl; }
    // o ar não some nem aparece: tira o que sobra e nascem os redemoinhos
    for (let j = 1; j < h - 1; j++) for (let n = 1, i = j * w + 1; n < w - 1; n++, i++) d[i] = (a[i + 1] - a[i - 1] + b[i + w] - b[i - w]) * .5;
    for (let r = 0; r < (leve ? 6 : 10); r++) { for (let j = 1; j < h - 1; j++) for (let n = 1, i = j * w + 1; n < w - 1; n++, i++) q[i] = (p[i - 1] + p[i + 1] + p[i - w] + p[i + w] - d[i]) * .25; [p, q] = [q, p]; }
    for (let j = 1; j < h - 1; j++) for (let n = 1, i = j * w + 1; n < w - 1; n++, i++) { a[i] -= (p[i + 1] - p[i - 1]) * .5; b[i] -= (p[i + w] - p[i - w]) * .5; }
    [u, a] = [a, u]; [v, b] = [b, v]; [f, g] = [g, f]; [l, m] = [m, l];
  }
  function pinta(ar, brilho) {
    const D = img.data; for (let i = 0, o = 0; i < N; i++, o += 4) { const F = f[i], L = l[i], amb = F * F * ar, luz = (1 - Math.exp(-L * (.40 + 1.0 * F))) * brilho, t = (amb + luz) * masc[i], k = luz / (amb + luz + .001); D[o] = 74 + 86 * k; D[o + 1] = 50 + 78 * k; D[o + 2] = 224 + 31 * k; D[o + 3] = t > .62 ? 158 : t * 255; }
    c.putImageData(img, 0, 0); tl.clearRect(0, 0, w * z, h * z); tl.drawImage(c.canvas, 0, 0, w * z, h * z);
  }
  return { monta, sopro, vel: (x, y) => { const k = lim(Math.round(x * h), 0, w - 1), j = lim(Math.round(y * h), 0, h - 1), i = j * w + k; return [u[i], v[i], l[i]]; },
    anda(dt, o) { if (!N) return; sobra += dt; if (leve && sobra < .045) return; const t = Math.min(.05, sobra); sobra = 0;
      if (o.mouse) { const { x, y } = o.mouse; if (ant) { const vx = lim((x - ant.x) / t, -2.4, 2.4), vy = lim((y - ant.y) / t, -2.4, 2.4), n = Math.min(6, 1 + Math.ceil(Math.hypot(x - ant.x, y - ant.y) / .05)); for (let i = 1; i <= n; i++) toca(mix(ant.x, x, i / n), mix(ant.y, y, i / n), vx * .42, vy * .42, .085, .55 / n, (.9 * t + Math.min(.11, Math.hypot(vx, vy) * .055)) * o.forca / n * 1.6); } ant = { x, y }; } else ant = null;
      if (o.ronda) toca(o.ronda.x, o.ronda.y, o.ronda.vx, o.ronda.vy, .15, .10, .55 * t * o.ronda.f);
      passo(t); pinta(o.ar, o.brilho); } };
})();

// ---- desenho ----
const folha = () => { const c = document.createElement('canvas'); return c.getContext('2d'); }, oV = folha(), oL = folha(), oS = folha(), oF = folha(), oM = folha();
const poeira = Array.from({ length: pequeno ? 34 : 84 }, () => ({ x: Math.random(), y: Math.random(), r: .7 + Math.random() * 1.5, v: .004 + Math.random() * .008, f: Math.random() * 6.3, dx: 0, dy: 0 })), grao = folha();
{ grao.canvas.width = grao.canvas.height = 16; const g = grao.createRadialGradient(8, 8, 0, 8, 8, 8); g.addColorStop(0, 'rgba(226,214,255,1)'); g.addColorStop(.35, 'rgba(190,168,255,.5)'); g.addColorStop(1, 'rgba(150,120,255,0)'); grao.fillStyle = g; grao.fillRect(0, 0, 16, 16); }
const aro = folha(); { aro.canvas.width = aro.canvas.height = 192; const g = aro.createRadialGradient(96, 96, 0, 96, 96, 96); for (const [p, a] of [[0, .01], [.4, .02], [.62, .06], [.78, .08], [.9, .035], [1, 0]]) g.addColorStop(p, `rgba(112,86,245,${a})`); aro.fillStyle = g; aro.fillRect(0, 0, 192, 192); }
// uma máscara de luz: soma manchas claras e depois troca o branco pela peça
function mascara(o, r, q, peca, manchas) {
  const w = Math.round(r.w * q), h = Math.round(r.h * q); if (o.canvas.width !== w || o.canvas.height !== h) { o.canvas.width = w; o.canvas.height = h; } else { o.globalCompositeOperation = 'source-over'; o.clearRect(0, 0, w, h); }
  o.globalCompositeOperation = 'lighter';
  for (const [cx, cy, R, ex, st] of manchas) { o.save(); o.translate((cx - r.x) * q, (cy - r.y) * q); o.scale(ex * R * q, R * q); const g = o.createRadialGradient(0, 0, 0, 0, 0, 1); for (const [p, a] of st) g.addColorStop(lim(p), `rgba(255,255,255,${lim(a).toFixed(3)})`); o.fillStyle = g; o.fillRect(-1, -1, 2, 2); o.restore(); }
  o.globalCompositeOperation = 'source-in'; o.drawImage(peca, 0, 0, w, h);
}
const GAUSS = [0, .12, .25, .38, .5, .63, .76, .88, 1].map(p => [p, Math.exp(-p * p * 4.2) * (1 - p ** 6)]), mancha = a => GAUSS.map(([p, v]) => [p, v * a]);

function desenha(e) {
  const d = tela.width / W, q = Math.min(pequeno ? 620 : leve ? 700 : 1000, e.ez * d), RX = r => [e.px + (r.x + giro.x) * e.ez, e.py + (r.y + giro.y) * e.ez, r.w * e.ez, r.h * e.ez], poe = (i, r, a, modo) => { if (!i || a < .004) return; x.globalAlpha = Math.min(1, a); x.globalCompositeOperation = modo; x.drawImage(i, ...RX(r)); };
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.clearRect(0, 0, tela.width, tela.height); x.setTransform(d, 0, 0, d, 0, 0);
  // a pedra: cinco luzes prontas, somadas na medida do instante
  { const w = [1, 0, 0, 0, 0], leva = (i, t) => { for (let k = 0; k < 5; k++) w[k] *= 1 - t; w[i] += t; }; leva(1, suave(s, .4, 1.5)); leva(2, e.brasa); leva(4, suave(s, T.dispara, T.dispara + 1.5)); leva(3, e.tiro * .85); w.forEach((a, k) => poe(P['pedra-' + k], M.PE, a, 'lighter')); }
  // a luz que passeia pelo mármore, e as veias
  if (P.luz && mouse.forca > .03 && !(leve && s > 0)) { mascara(oL, M.PE, q * .6, P.luz, [[mouse.x, mouse.y, .62, 1, mancha(mouse.forca)]]); poe(oL.canvas, M.PE, 1, 'lighter'); }
  if (P.veias) {
    const m = [], cx = 1.077, cy = .290, [r0, i0] = e.carga; if (i0 > .01) { const R = 1.15, st = [[Math.max(0, r0 / R - .02), 0]]; for (const z of [.02, .06, .12, .2, .32, .5]) st.push([Math.min(1, (r0 + z) / R), i0 * (Math.exp(-z * 7) * .95 + Math.exp(-z * 2) * .24)]); st.push([1, 0]); m.push([cx, cy, R, 1.25, st]); }
    poe(P.rosto, M.RO, e.veia, 'lighter');
    if (e.energia > .01 && P['energia-00']) { const v = (e.fase % 1) * M.NF, k = Math.floor(v), nn = i => P['energia-' + String(i % M.NF).padStart(2, '0')]; poe(nn(k), M.RO, e.energia * (1 - v + k), 'lighter'); poe(nn(k + 1), M.RO, e.energia * (v - k), 'lighter'); }
    if (e.varre[1] > .01 && P.malha) { const R = e.varre[0] + .16, z = e.varre[0] / R, a = e.varre[1]; mascara(oM, M.RO, leve ? q * .7 : q, P.malha, [[E.x + .02, E.y, R, 1, [[0, 0], [Math.max(0, z - .55), 0], [z * .94, a * .85], [z, a], [1, 0]]]]); poe(oM.canvas, M.RO, 1, 'lighter');
      x.globalCompositeOperation = 'lighter'; for (const [hx, hy] of M.PT) { const d2 = Math.hypot(hx - E.x - .02, hy - E.y), b = a * 1.3 * Math.exp(-(((d2 - e.varre[0]) / .05) ** 2)); if (b < .03) continue; const w = e.ez * .0075; x.globalAlpha = Math.min(1, b); x.drawImage(grao.canvas, e.px + (hx + giro.x) * e.ez - w, e.py + (hy + giro.y) * e.ez - w, w * 2, w * 2); } }
    if (toque > .01) m.push([mouse.x, mouse.y, .36, 1, mancha(toque * mix(.38, .26, e.dia))]);                                          // sob o mouse elas só ganham um pouco de cor, sem saltar
    if (e.onda[1] > .02) { const R = Math.max(.05, e.onda[0] + .16), z = e.onda[0] / R, a = Math.min(.8, e.onda[1] * .8); m.push([E.x, E.y, R, 1, [[0, 0], [z * .35, 0], [z, a], [1, 0]]]); }
    if (m.length) { mascara(oV, M.PE, leve ? q * .7 : q, P.veias, m); poe(oV.canvas, M.PE, 1, 'lighter'); } }
  // os olhos
  if (s > T.acorda && P['olhos-a00']) { const v = lim((s - T.acorda) / .05, 0, M.ABRE.length - 1), k = Math.floor(v); if (e.mira < 1) { poe(P['olhos-a' + String(k).padStart(2, '0')], M.OL, 1, 'source-over'); poe(P['olhos-a' + String(k + 1).padStart(2, '0')], M.OL, v - k, 'source-over'); }
    if (e.mira > 0) { if (retrato) poe(P['olhos-b'], M.OL, e.mira, 'source-over'); else { const g = lim((rumo.y - M.OLHAR[0]) / .2, 0, M.OLHAR.length - 1), n = Math.floor(g); poe(P['olhos-g' + n], M.OL, e.mira, 'source-over'); poe(P['olhos-g' + (n + 1)], M.OL, (g - n) * e.mira, 'source-over'); } }
    poe(P['olhos-t'], M.OL, e.tiro, 'source-over');
    if (e.pis > .01) { const v = e.pis * 4, n = Math.floor(v); if (n > 0) poe(P['olhos-p' + (n - 1)], M.OL, 1, 'source-over'); poe(P['olhos-p' + Math.min(n, 3)], M.OL, n > 3 ? 1 : v - n, 'source-over'); } }
  // a seda: a queda quadro a quadro; parada, só as pontas balançam
  if (P['corpo-n']) {
    const R = M.SE, w = Math.round(R.w * q), h = Math.round(R.h * q); if (oS.canvas.width !== w || oS.canvas.height !== h) { oS.canvas.width = w; oS.canvas.height = h; } else { oS.globalCompositeOperation = 'source-over'; oS.globalAlpha = 1; oS.clearRect(0, 0, w, h); } oS.globalCompositeOperation = 'lighter';
    const cola = (i, a, r) => { if (!i || a < .004) return; oS.globalAlpha = a; r ? oS.drawImage(i, (r.x - R.x) * q, (r.y - R.y) * q, r.w * q, r.h * q) : oS.drawImage(i, 0, 0, w, h); };
    const calmoN = 1 - suave(s, 0, .40), calmoC = P['corpo-c'] ? suave(s, T.fim - .6, T.fim) : 0, balanca = (n, a, t) => { if (a < .004) return; const v = reduz ? 0 : (t % M.PER) / M.PER * NB, k = Math.floor(v), nn = i => P[`ponta-${n}${String(i % NB).padStart(2, '0')}`]; cola(P['corpo-' + n], a); cola(nn(k), a * (1 - v + k), M.PO); cola(nn(k + 1), a * (v - k), M.PO); };
    balanca('n', calmoN, tn); balanca('c', calmoC, T.fim + noFim); const a = 1 - calmoN - calmoC;
    if (a > .004) { let k = 0; while (k < NQ - 2 && Q[k + 1] <= s) k++; const f = lim((s - Q[k]) / (Q[k + 1] - Q[k])); const caixa = i => { const c = M.CA[i]; return { x: c[0], y: c[1], w: c[2], h: c[3] }; }; if (leve && Q[k + 1] - Q[k] < .05) { const i = f < .5 ? k : k + 1; cola(pano(i), a, caixa(i)); } else { cola(pano(k), a * (1 - f), caixa(k)); cola(pano(k + 1), a * f, caixa(k + 1)); } }
    poe(oS.canvas, R, 1, 'source-over'); }
  // brilho que transborda dos olhos
  { const r = { x: .431, y: -.131, w: 1.2, h: .84 }; if (e.extra > .03 && !leve) poe(P.brilho, r, e.extra, 'lighter'); }
  // atrás dela: o azul que sobe com a luz, a onda que sai dos olhos e a poeira
  const ox = e.px + E.x * e.ez, oy = e.py + E.y * e.ez, atras = 'destination-over';
  x.globalCompositeOperation = atras;
  if (e.onda[1] > .02) { const r = e.onda[0] * e.ez, L = .15 * e.ez; x.globalAlpha = Math.min(1, e.onda[1]);
    const R = r + L; x.drawImage(aro.canvas, ox - R, oy - R, R * 2, R * 2); }
  { const ax = e.mira2.x - E.x, ay = e.mira2.y - E.y, n = Math.hypot(ax, ay) || 1; for (const g of poeira) { const X0 = ((g.x + relogio * g.v * .5) % 1) * W, Y0 = (((g.y - relogio * g.v) % 1) + 1) % 1 * H, [vx, vy, lz] = nevoa.vel((X0 + g.dx) / H, (Y0 + g.dy) / H), X = X0 + (g.dx += vx * H * e.dt - g.dx * e.dt * .55), Y = Y0 + (g.dy += vy * H * e.dt - g.dy * e.dt * .55), u = (X - ox) / e.ez, v = (Y - oy) / e.ez, L = Math.hypot(u, v), a = (u * ax + v * ay) / n, b = (u * ay - v * ax) / n, on = Math.exp(-(((L - e.onda[0]) / .16) ** 2)) * e.onda[1];
      const br = (.13 + .10 * Math.sin(relogio * 1.1 + g.f)) + on * .55 + (a > 0 ? Math.exp(-Math.abs(b) / (.05 + a * e.largo * 1.6)) * Math.exp(-a * .9) * e.facho * .62 : 0) + Math.exp(-L * L * 5) * e.acende * .22 + Math.min(.75, lz * 1.5) * e.vivo; x.globalAlpha = lim(br); const z = g.r * (2.2 + Math.min(1.4, lz * 2.2) * e.vivo); x.drawImage(grao.canvas, X - z, Y - z, z * 2, z * 2); } }
  if (retrato) { x.globalAlpha = 1; x.globalCompositeOperation = 'destination-out'; const y0 = H * .40, g = x.createLinearGradient(0, y0, 0, H * .68); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, '#000'); x.fillStyle = g; x.fillRect(0, y0, W, H); }
  // o farol, de cada olho até o texto. Duas versões se alternam devagar e os raios parecem andar
  else { x.globalAlpha = 1; x.globalCompositeOperation = 'destination-out'; const y0 = e.py + .70 * e.ez, y1 = Math.min(H, e.py + .905 * e.ez), g = x.createLinearGradient(0, y0, 0, y1); for (const [k, a] of [[0, 0], [.25, .10], [.5, .42], [.75, .82], [1, 1]]) g.addColorStop(k, `rgba(0,0,0,${a})`); x.fillStyle = g; x.fillRect(0, y0, W, H - y0 + 1); }   // a base da estátua some antes do fim da hero
  // o farol é luz macia: monta em meia resolução e entra de uma vez só
  if (e.facho > .01 && P['feixe-a']) { const c = Math.min(1, e.alcance / 1.85), m = .5 + .5 * Math.sin(relogio * .5), f0 = d * (leve ? .34 : .5), w = Math.ceil(W * f0), h = Math.ceil(H * f0), n = Math.hypot(e.mira2.x - E.x, e.mira2.y - E.y) || 1;
    if (oF.canvas.width !== w || oF.canvas.height !== h) { oF.canvas.width = w; oF.canvas.height = h; } oF.setTransform(1, 0, 0, 1, 0, 0); oF.globalCompositeOperation = 'source-over'; oF.clearRect(0, 0, w, h); oF.globalCompositeOperation = 'lighter';
    { const tx = e.px + e.mira2.x * e.ez, ty = e.py + e.mira2.y * e.ez, rx = e.foco * e.ez * 1.15, ry = Math.max(.05, e.largo * n * 1.5) * e.ez, chegou = lim((e.alcance - n) / .5) * e.facho; if (chegou > .02) { oF.setTransform(rx * f0, 0, 0, ry * f0, tx * f0, ty * f0); const g = oF.createRadialGradient(0, 0, 0, 0, 0, 1); for (const [p, a] of GAUSS) g.addColorStop(p, `rgba(112,84,255,${(a * .26 * chegou).toFixed(3)})`); oF.globalAlpha = 1; oF.fillStyle = g; oF.fillRect(-1, -1, 2, 2); } }   // o foco: onde a luz bate
    for (const [i, [hx, hy]] of OLHO.entries()) { const ex = e.px + (hx + giro.x) * e.ez, ey = e.py + (hy + giro.y) * e.ez, ax = e.px + e.mira2.x * e.ez, ay = e.py + e.mira2.y * e.ez, ni = Math.hypot(ax - ex, ay - ey), f = e.facho * (retrato ? (i ? .54 : .36) : i ? .58 : .80), abriu = lim(e.alcance / n / 1.85), L = 1.95 * ni * abriu, H2 = 1.2 * ni * lim(e.largo / .135, .25, 2.4) * mix(.38, 1, abriu);
      oF.setTransform(f0, 0, 0, f0, ex * f0, ey * f0); oF.rotate(Math.atan2(ay - ey, ax - ex) - Math.PI); const raio = (k, a) => { if (a < .02) return; oF.globalAlpha = Math.min(1, a); oF.drawImage(P[k], -L * .9487, -H2 / 2, L, H2); }, frio = f * (1 - e.quenteF);
      if (!leve || e.quenteF > .06) raio('feixe-t', f * e.quenteF); if (leve || pequeno) { if (e.quenteF < .94) raio('feixe-a', frio); } else { raio('feixe-a', frio * (i ? m : 1 - m)); raio('feixe-b', frio * (i ? 1 - m : m)); }
      if (i && e.pulsoF[1] > .02) { const D = 1.45 * ni, z = e.pulsoF[0], g = oF.createLinearGradient(0, 0, -D, 0), a = e.pulsoF[1] * (1 - suave(z, .45, 1.05)); for (const [p, b] of [[z - .46, 0], [z - .24, .34], [z - .07, .86], [z + .02, 1], [z + .12, .62], [z + .22, .2], [z + .32, 0]]) g.addColorStop(lim(p), `rgba(184,148,255,${(p < 0 || p > 1 ? 0 : a * b).toFixed(3)})`); oF.globalCompositeOperation = 'source-atop'; oF.globalAlpha = 1; oF.fillStyle = g; oF.fillRect(-D, -.7 * e.ez, D, 1.4 * e.ez); oF.globalCompositeOperation = 'lighter'; } }
    x.globalAlpha = 1; x.globalCompositeOperation = 'lighter'; const ate = retrato ? 1 : Math.min(1, (e.px + 1.24 * e.ez) / W); x.drawImage(oF.canvas, 0, 0, w * ate, h, 0, 0, W * ate, H); }
  if (e.flash > .01) { const g = x.createLinearGradient(0, 0, W, 0), m = lim(ox / W, .05, .95); g.addColorStop(0, 'rgba(190,170,255,0)'); g.addColorStop(m, 'rgba(225,215,255,.9)'); g.addColorStop(Math.min(1, m + (retrato ? .12 : .25)), 'rgba(170,140,255,0)'); x.globalCompositeOperation = 'lighter'; x.globalAlpha = Math.min(1, e.flash); x.fillStyle = g; x.fillRect(0, oy - 1.2, W, 2.4); x.globalAlpha *= .22; x.fillRect(0, oy - 7, W, 14); }
  x.globalAlpha = 1;
}

function solta() { if (vai) return; vai = true; vars.convida = undefined; marca = rolo; mexeu = performance.now(); dica.classList.remove('on'); tira.setAttribute('aria-label', 'Colocar a venda de volta'); }
function venda() { vai = false; mexeu = performance.now(); marca = rolo; tira.setAttribute('aria-label', 'Tirar a venda da Justiça'); }

function pintar(agora) {
  const dt = lim((agora - ult) / 1000 || 0, 0, .12);   // num computador lento a cena pula quadros, mas não fica mais lenta
  ult = agora; relogio += dt;
  // a primeira volta da roda já solta a venda; subindo de volta, perto do topo, ela se cobre outra vez, sem esperar a página parar
  if (!vai) { marca = Math.min(marca, rolo); if (rolo > marca + .035) solta(); } else { marca = Math.max(marca, rolo); if (rolo < .32 && rolo < marca - .05) venda(); }
  // A volta é a ida de trás para a frente: tudo o que se vê depende só de s, então cada ponto da volta é o mesmo ponto da ida. O trecho em que a cena já está parada passa depressa; o resto vai no ritmo da ida, um pouco mais vivo.
  { const quer = vai ? (prontos ? 1 + 1.3 * suave(rolo - VIRA.segura * lim(s / T.pronto), .12, .8) : 0) : virou > TROCA.antes ? 0 : -chaves(s, [[0, .5], [.5, 1.45], [1.5, 1.9], [1.95, 1], [2.15, .9], [2.55, 1.5], [3.2, 1.8], [T.pronto + .1, 4]]), antes = s; passoS += (quer - passoS) * puxa(dt, 9); s = lim(s + dt * passoS, 0, T.fim); if (s === 0 && passoS < 0 || s === T.fim && passoS > 0) passoS = 0;
    tn = s > .40 ? s : vai || s === 0 ? tn + dt : Math.max(0, tn + s - antes); }   // o balanço da seda chega à venda no mesmo ponto em que a ida começa
  vivo = s >= T.fim - .4 && virou === 0 ? (andando ? 0 : vivo + dt) : 0; noFim = s >= T.fim - .01 ? noFim + dt : s < T.fim - .6 ? 0 : noFim; const calma = suave(s, T.bate + .3, T.fim), dia = suave(s, T.dispara, T.dispara + 1.4);

  // ---- a virada anda com a rolagem ----
  // quem pulou a hero inteira num arremesso e volta de baixo já a encontra no claro
  if (vai && prontos && s < T.fim && rolo > VIRA.fim + 1.1 && sol.tem()) { s = tn = T.fim; passoS = 0; r = VIRA.fim; rv = 0; virou = 1; vars.acende = 1; }
  conduz(dt);
  vars.quieta = s === 0 && !vai ? (vars.quieta || 0) + dt : 0;
  { const m = vai && s >= T.fim - .01 && noFim > 1.2 && virou === 0 && rolo < VIRA.segura + .05 ? 'segue' : prontos && vars.quieta > .7 ? 'toque' : ''; if (vars.convida !== m) { vars.convida = m; if (m) dica.classList.toggle('segue', m === 'segue'); dica.classList.toggle('on', !!m); } }   // o convite certo para cada repouso: tirar a venda, no começo e de volta ao topo; continuar rolando, com o texto aceso
  // 1 o farol bate mais forte e corre até o texto · 2 a frase apaga no branco e a nova assenta, ainda dentro do facho · 3 o leque se abre dos dois lados até se fechar atrás dela · 4 o sol e a câmera assentam
  const v = virou, X = simples ? { v, luz: 0, junta: 0, perto: v > 0 ? 1 : 0, sol: 1 } : { v, luz: v > 0 && v < (leve ? .70 : .78) ? 1 : 0, junta: suave(v, 0, .10) * (1 - suave(v, .36, .56)), perto: pertoEm(r), raiz: 1 - suave(v, .08, .24), sol: suave(v, leve ? .69 : TROCA.depois, 1.02), corre: lim((v - .01) / .17), pega: suave(v, .02, .18), abre: lim((v - TROCA.depois) / .475), clarao: .97 * suave(v, -.012, .015) * (1 - suave(v, .20, .52)), calor: suave(v, .12, .40), borda: suave(v, .14, .28), olho: suave(v, 0, .08) * (1 - suave(v, .34, .58)), soco: !leve && v > 0 && v < .30 ? Math.sin(Math.PI * lim(v / .30)) ** 2 : 0 }, noite = simples ? v <= 0 : v < .775;

  // mouse; sem mouse, a luz passeia devagar pelo mármore
  if (!mouse.dentro) { mouse.vx = 1.0 + .34 * Math.sin(relogio * .40 - 1.2); mouse.vy = .36 + .24 * Math.sin(relogio * .57 + .4); }
  { const k = puxa(dt, mouse.dentro ? 4.2 : 1.6); mouse.x += (mouse.vx - mouse.x) * k; mouse.y += (mouse.vy - mouse.y) * k; } mouse.forca += ((mouse.dentro ? .62 : .42) * (1 - (mouse.dentro ? .6 : 1) * dia) - mouse.forca) * puxa(dt, 3);
  toque += ((mouse.dentro && mouse.vx > .60 ? 1 : 0) - toque) * puxa(dt, mouse.dentro ? 1.8 : 1.3);

  vida = suave(s, T.bate + .5, T.pronto + .3); pul = vida > .02 ? pul + dt : 0;
  let pis = 0; if (vivo > 3.4 && !reduz && solto < .15) { const c = (vivo - 3.4) % 8.2; if (c < .42) pis = suave(c, 0, .09) * (1 - suave(c, .13, .40)); }
  pisS += (pis - pisS) * puxa(dt, pis > pisS ? 45 : 16); if (pisS < .004) pisS = 0; pis = pisS;
  const tiroK = chaves(s, [[T.dispara, 0], [T.dispara + .10, 1], [T.dispara + .85, 0]]), abre = suave(s, T.acorda, T.abriu);

  // a energia sobe pelas rachaduras até os olhos enquanto a venda cai; quando a luz sai, uma onda corre pela pedra e pelo ar. Depois as veias do rosto ficam acesas e pulsam de leve
  const sobe = lim((s - .35) / 1.72), tiro = s - T.dispara, VOLTA = 2.4, fase = reduz ? 0 : pul / VOLTA, bq = ((fase - .72) % 1 + 1) % 1 * VOLTA, ja = !reduz && fase > .72 ? vida : 0, grande = ja && Math.floor(fase - .72) % 3 === 0 ? 1 : 0;
  const carga = sobe <= 0 ? [.9, 0] : sobe < 1 ? [.84 * (1 - sobe) ** .85, suave(sobe, 0, .12)] : tiro < 1.2 ? [0, (tiro < 0 ? 1 : (1 - lim(tiro / 1.2)) ** 2)] : [0, 0];
  const chegou = ja * Math.exp(-bq * 3.4) * (1 - Math.exp(-bq * 26)), noTexto = bq - .42, batida = ja * (noTexto > 0 ? Math.exp(-noTexto * 3) * (1 - Math.exp(-noTexto * 18)) : 0) * (grande ? 1 : .55), veia = suave(s, T.dispara + .05, T.dispara + .9) * (.46 + .22 * chegou);
  const onda = tiro > 0 && tiro < 3 ? [.04 + 2.3 * (1 - Math.exp(-tiro * .95)), 1.1 * Math.exp(-tiro * 1.25) * suave(tiro, 0, .08)] : grande ? [.04 + 1.9 * (1 - Math.exp(-bq * .72)), .16 * Math.exp(-bq * 1.3) * suave(bq, 0, .25) * vida] : [0, 0];
  // a varredura: sai dos olhos quando a luz dispara e depois volta a cada três pulsos, seguindo o relevo do rosto
  const semVirar = 1 - suave(v, 0, .04), v1 = tiro > .05 && tiro < 2 && !reduz ? [.62 * suave(tiro, .05, 1.5) + .02, .62 * suave(tiro, .05, .3) * (1 - suave(tiro, .9, 1.7))] : grande ? [.62 * suave(bq, 0, 1.9) + .02, suave(bq, 0, .3) * (1 - suave(bq, 1.2, 2.2)) * vida * .55 * semVirar] : [0, 0];

  // O farol mora no texto. Enquanto o mouse se mexe ao lado dela, a luz passeia pela altura dele, sempre dentro do bloco do texto; parou ou foi para cima da estátua, ela volta devagar.
  bt.on += ((bt.foco && s > T.bate + .6 ? 1 : 0) - bt.on) * puxa(dt, 4);
  const mexe = mouse.dentro && (sobreT || mouse.vx < .84 && agora - mouse.t < 700) ? 1 : 0; solto += (mexe - solto) * puxa(dt, mexe ? 3.4 : 1.5); const segue = suave(s, T.pronto - .4, T.pronto + .2) * solto * (1 - bt.on) * (1 - suave(v, 0, .10));
  let ax = casa.x, ay = casa.y + (retrato ? 0 : .006 * Math.sin(relogio * .55) * calma);
  if (mexe) { guia.x = lim(mouse.vx, casa.x0, casa.x1); guia.y = lim(mouse.vy, casa.topo, casa.base); } ponta.x += (guia.x - ponta.x) * puxa(dt, 9); ponta.y += (guia.y - ponta.y) * puxa(dt, 9); ax = mix(ax, guia.x, segue * .22); ay = mix(ay, guia.y, segue * .38);
  ax = mix(ax, bt.x, bt.on * .5); ay = mix(ay, bt.y, bt.on * .6);
  if (s < T.dispara) { meta.x = alvo.x = ax; meta.y = alvo.y = ay; } else { const kq = puxa(dt, mix(5.2, 9, segue)); meta.x += (ax - meta.x) * kq; meta.y += (ay - meta.y) * kq; alvo.x += (meta.x - alvo.x) * kq; alvo.y += (meta.y - alvo.y) * kq; }
  { const olha = segue * .75, gy = mix(ay, mouse.vy, olha), ry = lim((gy - E.y) * 1.15, -.30, .70); rumo.y += (ry - rumo.y) * (s < T.acorda ? 1 : puxa(dt, 6.5)); }
  const largo = casa.fio * mix(.34, 1, suave(s, T.dispara, T.dispara + .60)) * (1 - .14 * segue) * (1 - .30 * bt.on) * (1 + .55 * X.junta);
  { const f = mouse.dentro && !reduz ? 1 : 0; giro.x += (lim((mouse.x - 1.05) * .009, -.0045, .0045) * f - giro.x) * puxa(dt, 1.6); giro.y += (lim((mouse.y - .40) * .006, -.0025, .0025) * f - giro.y) * puxa(dt, 1.6); }

  // câmera: uma aproximação só, lenta, do começo ao fim da cena
  const z = 1 + .046 * suave(s, 0, T.fim) + (reduz || leve ? 0 : .003 * Math.sin(relogio * .45)) + (tiro > 0 ? .012 * Math.exp(-tiro * 4.5) * (1 - Math.exp(-tiro * 34)) : 0) + .012 * (X.soco ?? 0); const ez0 = esc * z, px0 = pos[0] - E.x * (ez0 - esc), py0 = pos[1] - E.y * (ez0 - esc);
  // a câmera chega mais perto conforme a página anda, e a noite e o dia andam juntos nela
  const camera = p => { if (retrato || p <= 0) return [px0, py0, ez0]; const alto = py0 + .031 * ez0, e2 = mix(ez0, Math.max(ez0, (H - alto) / .765), p); return [px0 + 1.075 * (ez0 - e2), alto - .031 * e2, e2]; }, [px, py, ez] = camera(X.perto);
  const alcance = alcanceEm(tiro), brasa = suave(s, T.acorda + .15, T.abriu), mira = suave(s, T.dispara, T.dispara + .8), acende = brasa * .66 * (1 - mira) + mira * (1.0 + .16 * chegou + .03 * Math.sin(relogio * 1.3)) + tiroK * .42, facho = suave(s, T.dispara, T.dispara + .12) * mix(1, .97 + .03 * Math.sin(relogio * .9), calma) * (1 - pis * .6);
  const vivoF = mix(1, .36, dia);                                                            // no escuro o fundo responde bem ao mouse; no claro, só um sopro
  if (tiro > 0 && tiro < .8 && vai) nevoa.sopro((pos[0] + E.x * esc) / H, (pos[1] + E.y * esc) / H, .04 + tiro * 1.3, .55 * (1 - tiro / .8) * Math.min(1, dt * 60));
  if (noite && (v === 0 || !leve) && (!reduz || !vars.nev)) { vars.nev = 1; const q = relogio * .23; nevoa.anda(dt, { mouse: mouse.dentro && !reduz ? { x: (pos[0] + mouse.vx * esc) / H, y: (pos[1] + mouse.vy * esc) / H } : null, forca: vivoF, ronda: { x: (pos[0] + (1.16 + .62 * Math.sin(q)) * esc) / H, y: .40 + .17 * Math.sin(q * 1.7 + 1), vx: .09 * Math.cos(q), vy: .06 * Math.cos(q * 1.7 + 1), f: mix(.62, .40, dia) }, ar: mix(.40, .46, dia), brilho: mix(.46, .40, dia) }); }
  const mira2 = { x: (pos[0] + alvo.x * esc - px) / ez, y: (pos[1] + alvo.y * esc - py) / ez }, gp = letras.golpe(), pulsoF = gp && gp.t < .5 ? [gp.t / .36, .95] : ja && bq < 1 ? [bq / .75, vida * (grande ? .42 : .26) * (1 - suave(v, 0, .012))] : [0, 0];
  const chegando = leve && s > T.dispara && s < T.pronto, vezDela = !chegando || ++turno % 2 === 0;
  const desenhaEm = ([px, py, ez], mira2) => desenha({ mira2, foco: casa.w, dt, vivo: vivoF, px, py, ez, pis, facho, largo, alcance, acende: acende * abre * (1 - pis * .8), extra: (gp ? .5 * Math.exp(-gp.t * 7) : 0) + tiroK * .30 + chegou * .34 + X.junta * .7, varre: v1, fase, energia: suave(s, T.dispara + .3, T.dispara + 1.2) * (reduz ? 0 : vida), pulsoF, brasa, tiro: Math.max(tiroK, X.junta), mira, dia, veia, carga, onda, quenteF: Math.max(.58 * (1 - suave(s, T.dispara + .25, T.dispara + 1.5)), X.junta), flash: chaves(s, [[T.dispara, 0], [T.dispara + .09, .6], [T.dispara + .6, 0]]) });
  if (noite) { if (!leve || v <= TROCA.antes + .002) { vars.retrato = 0; if (vezDela) desenhaEm([px, py, ez], mira2); } else { const ref = camera(pertoEm(VIRA.troca[0])); if (!vars.retrato) { vars.retrato = 1; desenhaEm(ref, { x: (pos[0] + alvo.x * esc - ref[0]) / ref[2], y: (pos[1] + alvo.y * esc - ref[1]) / ref[2] }); guarda.width = tela.width; guarda.height = tela.height; guarda.getContext('2d').drawImage(tela, 0, 0); }
    const k = ez / ref[2], e = tela.width / W; x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.clearRect(0, 0, tela.width, tela.height); x.setTransform(k, 0, 0, k, (px - ref[0] * k) * e, (py - ref[1] * k) * e); x.drawImage(guarda, 0, 0, tela.width, tela.height); x.setTransform(1, 0, 0, 1, 0, 0); } }

  // ---- do escuro para o claro: o farol se abre em leque a partir dos olhos ----
  if (v > 0 || vars.manha) { vars.manha = v > 0; const cx = px + (E.x + giro.x) * ez, cy = py + (E.y + giro.y) * ez;
    if (X.luz) { const longe = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) * 1.05, k = X.abre, g = mix(k, k * k * (3 - 2 * k), .6); X.macio = mix(.075, .15, suave(k, 0, 1)); X.alfa = mix(mix(leque.a0, leque.texto, X.pega), Math.PI + X.macio * 1.2, g); X.eixo = leque.eixo; X.fundo = suave(X.alfa, 2.55, 2.98); X.bruma = suave(X.alfa, 1.75, 2.75); X.lume = 1 - suave(X.alfa, .80, 1.24); X.cx = cx; X.cy = cy; X.longe = longe; X.rampa = .42 * H; X.frente = .02 * H + (longe + X.rampa) * (1 - (1 - X.corre) ** 1.5); X.raioOlho = H * mix(.10, .19, X.pega); }
    manda(manha, 'visibility', v > 0 ? 'visible' : 'hidden'); manda(manha, 'opacity', simples ? suave(v, 0, 1).toFixed(3) : '1'); manha.classList.toggle('passa', X.luz > 0); hero.classList.toggle('virando', v > 0); document.documentElement.classList.toggle('vira', v > 0); corta(X.luz && !(rolo > VIRA.fim + .8) ? (vars.olho = [cx, cy], X.alfa) : null, X.fundo); topoDia = v >= .70 || X.luz > 0 && v > TROCA.depois && X.alfa > leque.topo; avisa(); manda(txt, 'visibility', noite && v < .18 ? 'visible' : 'hidden'); manda(txt, 'opacity', (1 - suave(v, .10, .17)).toFixed(3));
    // a frase do dia se firma de cima para baixo, já com a luz inteira em cima dela; a segunda voz é escrita da esquerda para a direita
    pares.forEach(([, d], i) => { const p = simples ? 1 : suave(v, .150 + i * .016, .220 + i * .016); if (d.tagName === 'I') { manda(d, 'opacity', p > 0 ? '1' : '0'); const m = p >= 1 ? 'none' : `linear-gradient(100deg,#000 ${(p * 128 - 28).toFixed(1)}%,transparent ${(p * 128).toFixed(1)}%)`; manda(d, 'webkitMaskImage', m); manda(d, 'maskImage', m); } else { manda(d, 'opacity', p.toFixed(3)); manda(d, 'transform', p >= 1 ? '' : `translateY(${((1 - p) * 14).toFixed(2)}px)`); } });
    X.ref = camera(pertoEm(VIRA.troca[0])); if (v === 0 && !andando && (s === 0 || s === T.fim)) sol.prepara(X); fecho.anda(dt, v, ...(vars.chao = [px + giro.x * ez, py + giro.y * ez, ez])); if (v > 0) { const m = sol.anda(dt, px + giro.x * ez, py + giro.y * ez, ez, X); if (!leve) { manda(textoDia, '--sol', (.12 + .88 * (1 - suave(v, TROCA.depois, 1)) + Math.abs(m) * .05).toFixed(3)); manda(textoDia, '--sx', (1 + m * .8).toFixed(2)); } } }

  // ---- o texto responde à mesma luz ----
  manda(contra, 'opacity', mix(.22 * abre, 1, dia).toFixed(2)); manda(luzF, 'opacity', (CLARO * dia).toFixed(3));
  manda(raios, 'opacity', (1 - suave(v, .03, .19)).toFixed(2));
  if (v === 0 || vars.acende || !leve && v < .22) { vars.acende = 0; const p = v => ({ x: px + v.x * ez, y: py + v.y * ez }), mx = { x: pos[0] + mouse.vx * esc, y: pos[1] + mouse.vy * esc }; lant += ((mouse.dentro && !reduz && s < T.dispara ? 1 : 0) - lant) * puxa(dt, s < T.dispara ? 5 : 12);
    letras.anda(dt, { s, poupa: chegando && vezDela, S: p(E), A: p(mira2), F: { x: pos[0] + ponta.x * esc, y: pos[1] + ponta.y * esc }, L: mx, facho, segue, lanterna: lant, forte: X.junta, pulso: pulsoF, carga: s > T.acorda && s < T.dispara && !reduz ? suave(s, T.acorda + .15, T.dispara) : 0, quenteF: 1 - suave(s, T.dispara + .25, T.dispara + 1.8) }); }
  if (s >= T.bate !== bateu) bateu = !bateu;
  { const m = s > T.dispara && s < T.pronto, k = (a, b) => suave(s, T.dispara + a, T.dispara + b).toFixed(3); if (m || vars.passo !== (s >= T.pronto)) { vars.passo = m ? null : s >= T.pronto; manda(fraseA, '--k', k(.24, .52)); palavras.forEach((el, i) => manda(el, '--k', k(.44 + i * .045, .84 + i * .045))); manda(botao, '--k', k(.55, 1.22)); } hero.classList.toggle('rege', m); }
  { const lig = suave(s, T.bate, T.bate + .6), hw = Math.max(.085, casa.h * .75); for (const o of focos) { const v = +(lig * Math.exp(-(((o.y - alvo.y) / hw) ** 2))).toFixed(2); if (v !== o.v) { o.v = v; o.el.style.setProperty('--foco', v); } }
    const bat = +Math.max(batida, gp ? Math.exp(-Math.abs(gp.t - .36) * 9) : 0).toFixed(2), cg = +(s > T.acorda && s < T.dispara && !reduz ? suave(s, T.acorda + .15, T.dispara) * (.78 + .22 * Math.sin(relogio * 11)) : 0).toFixed(2); for (const el of [l1, cl, botao]) manda(el, '--bat', bat); manda(cl, '--carga', cg); }
  hero.classList.toggle('chegou', s > T.dispara + .25); hero.classList.toggle('aceso', bateu); hero.classList.toggle('comecou', vai || s > 0); manda(botao, '--gz', bt.on.toFixed(2));
}
const guarda = document.createElement('canvas'), fraseA = hero.querySelector('.frases .a'), palavras = [...hero.querySelectorAll('.frases .b .w')], raios = hero.querySelector('.raios'), CLARO = .02;                                                                          // quanto o fundo clareia depois da luz

const laco = agora => { pedido = 0; const passou = agora - ult, corre = s > 0 && s < T.fim || agora - mexeu < 1400 || andando;
  // se o computador não acompanhar, baixa um pouco a resolução em vez de travar
  if (corre && passou < 250) { contados++; lentos += passou > 25; if (contados === 40) { if (lentos > 18 && dpr > .62) vars.pesou = 1; contados = lentos = 0; } }
  if (vars.pesou && !andando && !(s > 0 && s < T.fim)) { vars.pesou = 0; teto = dpr * .8; medir(); }
  const quieta = dorme(); if (quieta) { if (passou > 15) { ult = agora; fecho.anda(lim(passou / 1000, 0, .1), virou, ...vars.chao); } } else if (corre || s > 0 && !leve || passou > 30) pintar(agora); if (visivel && !(quieta && reduz) && !document.hidden) pedido = requestAnimationFrame(laco); };   // parada, a cena gasta metade
const rodar = () => { if (pronto && !pedido) { ult = performance.now(); pedido = requestAnimationFrame(laco); } };

const aponta = e => { const r = hero.getBoundingClientRect(); mouse.vx = relX(e.clientX - r.left); mouse.vy = relY(e.clientY - r.top); mouse.dentro = true; mouse.t = mexeu = performance.now(); rodar(); };
ouve(hero, 'pointermove', aponta, { passive: true }); ouve(hero, 'pointerdown', aponta);
for (const ev of ['pointerleave', 'pointercancel']) ouve(hero, ev, () => { mouse.dentro = false; });
ouve(tira, 'click', () => { const t = performance.now(); if (t - ultClique < 220) return; ultClique = t; vai ? venda() : solta(); });   // em qualquer ponto da cena o clique inverte o sentido
// o botão se inclina um pouco na direção do mouse
if (!reduz) { const larga = () => { botao.style.setProperty('--mx', '0px'); botao.style.setProperty('--my', '0px'); };
  ouve(hero, 'pointermove', e => { if (e.pointerType !== 'mouse') return; const b = botao.getBoundingClientRect(), u = e.clientX - (b.left + b.width / 2), v = e.clientY - (b.top + b.height / 2); if (Math.abs(u) < b.width / 2 + 46 && Math.abs(v) < b.height / 2 + 40) { botao.style.setProperty('--mx', (u * .07).toFixed(1) + 'px'); botao.style.setProperty('--my', (v * .16).toFixed(1) + 'px'); botao.style.setProperty('--bx', (e.clientX - b.left).toFixed(0) + 'px'); botao.style.setProperty('--by', (e.clientY - b.top).toFixed(0) + 'px'); } else larga(); }, { passive: true }); ouve(hero, 'pointerleave', larga); }
// o título também é da cena: em cima dele, o olhar segue a letra apontada; o clique dispara um pulso que atravessa a frase (no escuro, tira a venda)
ouve(titulo, 'pointerenter', () => { sobreT = true; }); ouve(titulo, 'pointerleave', () => { sobreT = false; });
ouve(titulo, 'click', () => { mexeu = performance.now(); if (!vai) { if (mexeu - ultClique > 220) { ultClique = mexeu; solta(); } } else if (s > T.fim - .6 && !reduz) letras.bate(); });
addEventListener('scroll', rolagem, { passive: true });
for (const [ev, v] of [['pointerenter', true], ['focus', true], ['pointerleave', false], ['blur', false]]) ouve(botao, ev, () => { bt.foco = v; mexeu = performance.now(); });   // o olhar vai para o botão

// mede, num canvas à parte, quanto o computador leva para montar a cena. Se for lento, entra o modo leve: menos pontos, menos poeira, mesma animação
function prova() {
  const volta = () => { const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = 800; const t = performance.now(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 6; i++) g.drawImage(P['pedra-0'], 0, 0, 800, 715); g.getImageData(0, 0, 1, 1); return performance.now() - t; };
  volta(); return volta();
}
async function comecar() {
  await pacote(pasta + 'pac/box-a.js'); await desfaz(); await document.fonts.ready.catch(() => {}); if (morto) return;
  if (prova() > 9) { leve = true; hero.classList.add('leve'); teto = .8; poeira.length = Math.min(poeira.length, 28); }
  const ajusta = () => { if (morto || !hero.clientWidth || !hero.clientHeight) return; medir(); if (!pedido) pintar(performance.now()); }; pronto = true; ajusta(); hero.classList.add('vivo'); { const o = new ResizeObserver(ajusta); o.observe(hero); aoSair(() => o.disconnect()); }
  new IntersectionObserver(es => { visivel = es[es.length - 1].isIntersecting; rodar(); }).observe(sec); ouve(document, 'visibilitychange', () => { if (!document.hidden) rodar(); }); rodar();
  await pacote(pasta + 'pac/box-b.js'); await desfaz(); if (morto) return;
  prontos = true; fecho.carrega(); sol.carrega().then(() => { medir(); rodar(); }).catch(() => {});
}
comecar().catch(e => { if (morto) return; console.warn(e); fim(); hero.classList.add('parada'); tom?.('dark'); });   // a cena não chegou: desmonta tudo e deixa o texto da página, aceso

return fim;
}
