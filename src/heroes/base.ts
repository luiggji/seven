// @ts-nocheck
// Base das três heroes (início, Tecnologia e Presença). Cada hero é um módulo sem React: recebe a <section> e devolve a função que desmonta tudo.
// vida() entrega as versões "com dono" de addEventListener, setTimeout, requestAnimationFrame e IntersectionObserver:
// ao sair da página tudo para sozinho (eventos, laços de animação, observadores, vídeo) e o que a hero criou é removido.

// os quadros prontos chegam em pacotes (.js em public/assets/heroes/pac); cada pacote e cada imagem só carregam uma vez por visita
const pacotes = {}, imagens = {};
export const pacote = s => pacotes[s] ??= new Promise((ok, no) => { const e = document.createElement('script'); e.src = s; e.onload = ok; e.onerror = () => { delete pacotes[s]; no(Error('não carregou ' + s)); }; document.head.append(e); });
export const quadro = k => imagens[k] ??= new Promise((ok, no) => { const i = new Image(); i.onload = () => { delete window.QUADROS[k]; (i.decode ? i.decode().catch(() => {}) : Promise.resolve()).then(() => ok(i)); }; i.onerror = no; i.src = window.QUADROS[k]; });

export function vida(sec) {
  let morto = false; const ac = new AbortController(), obs = [], fins = [], meus = [], ilhas = [], cls = sec.className, est = sec.getAttribute('style');
  const ouve = alvo => (t, f, o) => alvo.addEventListener(t, f, {...(typeof o === 'object' ? o : {capture: !!o}), signal: ac.signal});
  const addEventListener = ouve(window), noDoc = ouve(document), noSec = ouve(sec);
  const setTimeout = (f, ms, ...a) => window.setTimeout(() => { if (!morto) f(...a); }, ms);
  const requestAnimationFrame = f => window.requestAnimationFrame(t => { if (!morto) f(t); });
  const IntersectionObserver = class extends window.IntersectionObserver { constructor(...a) { super(...a); obs.push(this); } };
  // avisa quando a pessoa realmente chegou na seção (quase toda na tela e a rolagem parou) e quando ela saiu por completo
  function naTela(alvo, {entra, sai, min = .72, calma = 170}) {
    let dentro = false, espera = 0;
    const quanto = () => { const r = alvo.getBoundingClientRect(); return (Math.min(innerHeight, r.bottom) - Math.max(0, r.top)) / Math.min(innerHeight, r.height || 1); };
    const checa = () => { clearTimeout(espera); const q = quanto(); if (q <= .01) { if (dentro) { dentro = false; sai?.(); } return; } if (!dentro && q >= min && !document.hidden) espera = setTimeout(() => { if (quanto() >= min) { dentro = true; entra(); } }, calma); };
    addEventListener('scroll', checa, {passive: true}); addEventListener('resize', checa); noDoc('visibilitychange', checa); checa();
  }
  // Fundo da família Seven: malha fina de uma cor só. A casa sob o mouse acende e apaga devagar; feixes correm pelas linhas.
  // Inspirado no "interactive grid pattern" do Magic UI, refeito em canvas para pesar pouco: parado, não desenha nada.
  const Malha = (el, {iso = null, passo = 76, feixes = 5} = {}) => {
    const cv = document.createElement('canvas'), base = document.createElement('canvas'); cv.className = base.className = 'malha'; el.prepend(base, cv); meus.push(base, cv); const ctx = cv.getContext('2d'), calmo = matchMedia('(prefers-reduced-motion:reduce)').matches, vivas = new Map(); let W = 0, H = 0, sujo = [], corre = false, antes = 0, visivel = false, ax, ay, o, fx = [];
    // eixos da malha: quadrada, ou os das ruas da cidade
    const conf = () => { if (iso) ({o, ax, ay} = iso()); else { ax = [passo, 0]; ay = [0, passo]; o = [W / 2 % passo, H / 2 % passo]; } };
    const inv = (x, y) => { const d = ax[0] * ay[1] - ax[1] * ay[0], X = x - o[0], Y = y - o[1]; return [(ay[1] * X - ay[0] * Y) / d, (-ax[1] * X + ax[0] * Y) / d]; }, dir = (u, v) => [o[0] + ax[0] * u + ay[0] * v, o[1] + ax[1] * u + ay[1] * v];
    let lim; const some = y => Math.min(1, Math.max(0, (y / H - .10) / .5)), emPe = () => W / H < .9, forca = x => emPe() ? .7 : .34 + .66 * Math.min(1, Math.max(0, (x / W - .38) / .2)); // atrás do texto a malha fica mais fraca
    function monta() { W = el.clientWidth; H = el.clientHeight; const k = Math.min(2, devicePixelRatio || 1); base.width = W * k; base.height = H * k; cv.width = W; cv.height = H; sujo = []; conf(); const cs = [[0, 0], [W, 0], [0, H], [W, H]].map(p => inv(...p)); lim = [Math.floor(Math.min(...cs.map(c => c[0]))), Math.ceil(Math.max(...cs.map(c => c[0]))), Math.floor(Math.min(...cs.map(c => c[1]))), Math.ceil(Math.max(...cs.map(c => c[1])))];
      const b = base.getContext('2d'); b.setTransform(k, 0, 0, k, 0, 0); b.clearRect(0, 0, W, H); const g = b.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(214,200,255,.02)'); g.addColorStop(.35, 'rgba(214,200,255,.085)'); g.addColorStop(1, 'rgba(224,212,255,.17)'); b.strokeStyle = g; b.lineWidth = 1; b.beginPath(); for (let u = lim[0]; u <= lim[1]; u++) { b.moveTo(...dir(u, lim[2])); b.lineTo(...dir(u, lim[3])); } for (let v = lim[2]; v <= lim[3]; v++) { b.moveTo(...dir(lim[0], v)); b.lineTo(...dir(lim[1], v)); } b.stroke(); const m = b.createLinearGradient(0, 0, W, 0); for (const q of [0, .38, .43, .48, .53, .58, 1]) m.addColorStop(q, `rgba(0,0,0,${forca(q * W)})`); b.globalCompositeOperation = 'destination-in'; b.fillStyle = m; b.fillRect(0, 0, W, H); b.globalCompositeOperation = 'source-over';
      fx = Array.from({length: calmo ? 0 : feixes}, (_, i) => novo(i / feixes)); pinta(); }
    const novo = (t = 0) => { const h = Math.random() < .5; return {h, l: h ? lim[2] + Math.floor(Math.random() * (lim[3] - lim[2])) : lim[0] + Math.floor(Math.random() * (lim[1] - lim[0])), t: t * 1.2 - .1, v: .10 + Math.random() * .08}; };
    function pinta() { for (const q of sujo) ctx.clearRect(...q); sujo = []; const mancha = ps => { const x = ps.map(p => p[0]), y = ps.map(p => p[1]), X = Math.floor(Math.min(...x)) - 2, Y = Math.floor(Math.min(...y)) - 2; sujo.push([X, Y, Math.ceil(Math.max(...x)) + 2 - X, Math.ceil(Math.max(...y)) + 2 - Y]); }; for (const [q, a] of vivas) { const [u, v] = q.split(',').map(Number), c = dir(u + .5, v + .5), qs = [dir(u, v), dir(u + 1, v), dir(u + 1, v + 1), dir(u, v + 1)]; if (c[0] < -90 || c[1] < -90 || c[0] > W + 90 || c[1] > H + 90) continue; mancha(qs); ctx.fillStyle = `rgba(206,190,255,${(a * a * .30 * (.35 + .65 * some(c[1])) * forca(c[0])).toFixed(3)})`; ctx.beginPath(); qs.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p)); ctx.fill(); }
      for (const f of fx) { const [a, b] = f.h ? [lim[0], lim[1]] : [lim[2], lim[3]], c = a + (b - a) * f.t, d = 2.2, p = f.h ? dir(c, f.l) : dir(f.l, c), q = f.h ? dir(c - d, f.l) : dir(f.l, c - d), s = some(p[1]) * forca(p[0]); if (s <= .02 || Math.max(p[0], q[0]) < 0 || Math.min(p[0], q[0]) > W || Math.max(p[1], q[1]) < 0 || Math.min(p[1], q[1]) > H) continue; mancha([p, q]); const g = ctx.createLinearGradient(q[0], q[1], p[0], p[1]); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, `rgba(240,232,255,${(.85 * s).toFixed(2)})`); ctx.strokeStyle = g; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(...q); ctx.lineTo(...p); ctx.stroke(); } }
    let pula = 0; function passoM(ms) { const dt = Math.min(.1, (ms - antes) / 1000 || .016); if (!vivas.size && dt < .03 && (pula = !pula)) return void requestAnimationFrame(passoM); antes = ms; for (const [q, a] of vivas) { const n = a - dt / 1.15; n <= 0 ? vivas.delete(q) : vivas.set(q, n); } fx = fx.map(f => { f.t += f.v * dt; return f.t > 1.1 ? novo() : f; }); pinta(); if (visivel && (vivas.size || fx.length)) requestAnimationFrame(passoM); else corre = false; }
    const liga = () => { if (!corre && visivel) { corre = true; requestAnimationFrame(ms => { antes = ms - 16; passoM(ms); }); } };
    const acende = (x, y, r = 0, f = 1) => { const [u, v] = inv(x, y).map(Math.floor); for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) { const q = `${u + i},${v + j}`, a = f * (1 - Math.hypot(i, j) / (r + 1)); if (a > (vivas.get(q) || 0)) vivas.set(q, a); } liga(); };
    if (!calmo) el.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = el.getBoundingClientRect(); acende(e.clientX - r.left, e.clientY - r.top); }, {passive: true});
    // onda que parte de um ponto (o alfinete batendo no chão, o 7 trocando de frente)
    const onda = (x, y, raio = 7) => { if (calmo) return; const c = inv(x, y).map(Math.floor); for (let r = 0; r <= raio; r++) setTimeout(() => { for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) if (Math.round(Math.hypot(i, j)) === r) vivas.set(`${c[0] + i},${c[1] + j}`, Math.max(vivas.get(`${c[0] + i},${c[1] + j}`) || 0, 1 - r / (raio + 1.5))); liga(); }, r * 62); };
    monta(); addEventListener('resize', monta); new IntersectionObserver(es => { visivel = es[es.length - 1].isIntersecting; if (visivel) liga(); }).observe(el); return {acende, onda, monta};
  };
  // põe na seção a parte que é só da animação: antes e depois da coluna de texto (que é do React), e dentro das "ilhas" [data-h7]
  function poe(B, antes, depois, dentro = {}) {
    const nos = h => { const t = document.createElement('template'); t.innerHTML = h.replaceAll('{B}', B); return [...t.content.childNodes]; };
    const a = nos(antes), d = nos(depois); sec.prepend(...a); sec.append(...d); meus.push(...a, ...d);
    for (const [nome, h] of Object.entries(dentro)) { const el = sec.querySelector(`[data-h7="${nome}"]`); if (el) { el.replaceChildren(...nos(h)); ilhas.push(el); } }
  }
  function fim() {
    if (morto) return; morto = true; ac.abort(); obs.forEach(o => o.disconnect()); fins.forEach(f => { try { f(); } catch (e) { console.warn(e); } });
    sec.querySelectorAll('video').forEach(v => { const u = v.src; v.pause(); v.removeAttribute('src'); v.load(); if (u.startsWith('blob:')) URL.revokeObjectURL(u); });
    meus.forEach(n => n.remove()); ilhas.forEach(el => el.replaceChildren()); sec.className = cls; if (est == null) sec.removeAttribute('style'); else sec.setAttribute('style', est);
  }
  return {addEventListener, noSec, setTimeout, requestAnimationFrame, IntersectionObserver, naTela, Malha, poe, aoSair: f => fins.push(f), fim};
}
