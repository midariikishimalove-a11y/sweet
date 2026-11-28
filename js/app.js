(() => {
const S = window.SITE, F = window.FX, { rnd, pick, reduced } = F;
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), smooth = t => t * t * (3 - 2 * t);
const root = document.documentElement, fine = matchMedia('(pointer:fine)').matches;

/* ---------- conteúdo vindo da configuração ---------- */
$('#enter').textContent = S.intro.botao; $('#introPhrase').textContent = S.intro.frase;
let li = 0;
S.intro.titulo.forEach((word, w) => { const g = el('b'); g.style.cssText = 'font-weight:400;display:inline-block;white-space:nowrap';
  [...word].forEach(ch => { const s = el('span', ['p', '', 'g'][w], ch); s.style.setProperty('--i', li++); g.append(s); }); $('#introTitle').append(g, ' '); });
$('#introTitle').setAttribute('aria-label', S.intro.titulo.join(' '));
$('#uSab').src = S.universo.sab; $('#uSweet').src = S.universo.sweet; $('#uText').textContent = S.universo.texto;
for (const k of ['sab', 'sweet']) { const d = S.almas[k], a = $('.soul.' + k); $('img', a).src = d.imagem; $('h3', a).textContent = d.nome; $('em', a).textContent = d.epiteto; $('p', a).textContent = d.texto; }
$('.union img').src = S.almas.juntas.imagem; $('.union figcaption').textContent = S.almas.juntas.texto;
$('#finalFrame img').src = S.final.imagem; $('#quote').textContent = S.final.frase; $('#since').textContent = S.inicioRotulo;

/* gradiente do fio e molduras ornamentais */
$('.thread').insertAdjacentHTML('afterbegin', '<defs><linearGradient id="duo" gradientUnits="userSpaceOnUse" x1="120" y1="150" x2="280" y2="370"><stop stop-color="#8d4fc4"/><stop offset="1" stop-color="#f2c66d"/></linearGradient></defs>');
$('.thread path').setAttribute('pathLength', 1); $('.thread path').setAttribute('stroke', 'url(#duo)');
$$('.gothic').forEach(f => f.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 300 400" preserveAspectRatio="none" aria-hidden="true">
<path pathLength="1" d="M12 392V150C12 70 90 52 150 6C210 52 288 70 288 150V392Z"/>
<path pathLength="1" d="M2 400V148C4 62 96 40 150-8C204 40 296 62 298 148V400Z"/>
<path pathLength="1" d="M150-8c-8-12-26-8-20 4 4 7 14 6 20-4 6 10 16 11 20 4 6-12-12-16-20-4v-18M2 370c26 2 36 14 34 30M298 370c-26 2-36 14-34 30M2 190c-18 8-18 30 0 38M298 190c18 8 18 30 0 38"/></svg>`));

/* galeria */
const deco = {
  bow: '<svg class="bow" viewBox="0 0 48 48" fill="#741a35"><path d="M22 20C10 8 2 10 4 20s12 8 18 3L12 44l8-3 5-17 4 17 8 3-9-21c6 5 16 7 18-3S38 8 26 20q-2-3-4 0Z"/></svg>',
  flower: '<svg class="flower" viewBox="0 0 48 48"><path d="M10 46Q22 36 26 22" stroke="#7a6a45" stroke-width="2" fill="none"/><g fill="#c9758a">' + [0, 72, 144, 216, 288].map(a => `<ellipse cx="28" cy="10" rx="5" ry="9" transform="rotate(${a} 28 19)"/>`).join('') + '</g><circle cx="28" cy="19" r="4" fill="#f2c66d"/></svg>',
  twinkle: '<svg class="twinkle" viewBox="0 0 48 48" fill="#f2c66d" stroke="#741a35"><path d="m24 3 5 16 16 5-16 5-5 16-5-16-16-5 16-5Z"/></svg>'
};
const book = $('#book');
S.memorias.forEach((m, i) => {
  const b = el('button', 'photo'); b.type = 'button'; b.style.setProperty('--r', [-3, 2.4, -1.5, 3][i % 4] + 'deg');
  const im = el('img'); im.loading = 'lazy'; im.decoding = 'async'; im.src = m.img; im.alt = m.legenda; b.append(im, el('span', '', m.legenda));
  b.insertAdjacentHTML('beforeend', deco[['bow', 'flower', 'twinkle'][i % 3]]); b.onclick = () => zoom(i, b); book.append(b);
  if (i === 2 || i === 6) { const t = S.bilhetes[i === 2 ? 0 : 1]; if (t) book.append(el('div', 'note', t)); }
});
const secret = el('button', '', '♥︎'); secret.id = 'secret'; secret.type = 'button'; secret.setAttribute('aria-label', 'Um coração escondido'); $('#c3').append(secret);

/* linha do tempo */
S.historia.forEach(h => { const it = el('li'); it.append(el('time', '', h.data), el('h3', '', h.titulo), el('p', '', h.texto));
  if (h.img) { const im = el('img'); im.loading = 'lazy'; im.src = h.img; im.alt = h.titulo; it.append(im); } $('#time ol').append(it); });
const poem = $('#poem'); poem.append(el('h3', 'words', S.poema.titulo));
S.poema.versos.forEach(v => { const p = el('p'); v.forEach(l => p.append(el('span', '', l))); poem.append(p); });
poem.append(el('div', 'script', S.poema.assinatura));
$$('#time path').forEach(p => p.setAttribute('pathLength', 1));
function timePath() { const h = $('#time').offsetHeight; ['a', 'b'].forEach((c, k) => { let d = 'M30 0'; const n = Math.ceil(h / 120);
  for (let i = 0; i < n; i++) { const x = 30 + ((i + k) % 2 ? 24 : -24), y = i * h / n; d += `C${x} ${y + h / n * .33} ${x} ${y + h / n * .66} 30 ${y + h / n}`; } $('#time .' + c).setAttribute('d', d); }); }
new ResizeObserver(timePath).observe($('#time'));

/* aviso, modal e foco */
let toastT; function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); }
const modal = $('#modal'), box = $('.box', modal); let opener, timers = [];
const later = (fn, ms) => timers.push(setTimeout(fn, reduced ? 0 : ms));
function openModal(node, from) { timers.forEach(clearTimeout); timers = []; if (modal.hidden) opener = from; box.replaceChildren(node); box.scrollTop = 0; modal.hidden = false;
  root.classList.add('lock'); $('#main').inert = true; $('#tools').inert = true; $('.close', modal).focus({ preventScroll: true }); }
function closeModal() { if (modal.hidden) return; timers.forEach(clearTimeout); modal.hidden = true; box.replaceChildren(); root.classList.remove('lock'); $('#main').inert = false; $('#tools').inert = false; opener?.focus({ preventScroll: true }); }
$('.close', modal).onclick = closeModal; $('.veil', modal).onclick = closeModal;
addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

function zoom(i, from) {
  const n = S.memorias.length; i = (i + n) % n; const m = S.memorias[i], w = el('div', 'zoom'), im = el('img'); im.src = m.img; im.alt = m.legenda;
  const nav = el('div', 'nav'); [['anterior', -1], ['próxima', 1]].forEach(([t, d]) => { const b = el('button', 'link', t); b.type = 'button'; b.onclick = () => zoom(i + d); nav.append(b); });
  w.append(im, el('div', 'script', m.legenda), el('p', 'verse', m.nota), nav); openModal(w, from);
}
function paper(title, lines, sign, img) {
  const p = el('article', 'paper'); p.append(el('h3', '', title));
  if (img) { const im = el('img'); im.src = img; im.alt = ''; p.append(im); }
  [...lines, sign].forEach((t, i) => { const q = el('p', '', t); q.style.setProperty('--i', i); if (i === lines.length) q.style.textAlign = 'right'; p.append(q); }); return p;
}
const flapHTML = s => `<span class="peek"></span><span class="pocket"></span><span class="flap"></span><span class="seal half"></span><span class="seal half r"></span>`;
S.cartas.forEach(c => {
  const b = el('button', 'env'); b.type = 'button'; const i = el('i'); i.append(el('span', 'flap'), el('span', 'seal', c.selo)); b.append(i, el('b', '', c.titulo)); $('#envs').append(b);
  b.onclick = () => { const w = el('div', 'bigenv opening'); w.innerHTML = flapHTML(); $$('.seal', w).forEach(s => s.textContent = c.selo); openModal(w, b);
    later(() => { w.classList.add('go'); F.burst(innerWidth / 2, innerHeight / 2, 22, ['star', 'petal']); }, 600);
    later(() => { box.replaceChildren(paper(c.titulo, c.texto, c.assinatura)); F.burst(innerWidth / 2, innerHeight * .4, 34); }, 2900); };
});
secret.onclick = () => { const s = S.segredo; openModal(paper(s.titulo, s.texto, s.assinatura, s.imagem), secret);
  let n = 0; const rain = () => { F.burst(rnd(0, innerWidth), rnd(0, innerHeight * .7), 18, ['heart', 'heart', 'flower']); if (++n < 7) later(rain, 450); }; rain(); };

/* constelação em coração */
const pts = [[50,30],[64,16],[82,18],[90,36],[76,62],[50,86],[24,62],[10,36],[18,18],[36,16]], lit = new Set(), csvg = $('#constel svg'), linked = new Set();
pts.forEach(([x, y], i) => { const b = el('button', 'star'); b.type = 'button'; b.style.cssText = `left:${x}%;top:${y}%;--d:-${i * .37}s`; b.setAttribute('aria-label', 'Estrela ' + (i + 1));
  b.onclick = () => { b.classList.add('lit'); lit.add(i); say($('#starSay'), S.constelacao[i % S.constelacao.length]); const r = b.getBoundingClientRect(); F.burst(r.x + 23, r.y + 23, 10, ['star'], F.bursts, .5);
    [(i + 9) % 10, (i + 1) % 10].forEach(j => { const key = [i, j].sort().join(); if (lit.has(j) && !linked.has(key)) { linked.add(key); const l = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      Object.entries({ x1: x, y1: y, x2: pts[j][0], y2: pts[j][1], pathLength: 1 }).forEach(([k, v]) => l.setAttribute(k, v)); csvg.append(l); } });
    $('#starCount').textContent = lit.size < 10 ? `${lit.size} de 10 estrelas acesas` : 'o coração está completo';
    if (lit.size === 10 && !$('#constel').classList.contains('done')) { $('#constel').classList.add('done'); const c = $('#constel').getBoundingClientRect(); F.burst(c.x + c.width / 2, c.y + c.height / 2, 60); toast('nossas luas se encontraram'); } };
  $('#constel').append(b); });
function say(n, text) { n.textContent = text; n.classList.remove('pop'); void n.offsetWidth; n.classList.add('pop'); }
let lastD = -1; $('#declare').onclick = () => { let i; do i = Math.random() * S.declaracoes.length | 0; while (i === lastD && S.declaracoes.length > 1); lastD = i; say($('#declaration'), S.declaracoes[i]); };

/* beijo, iluminação e easter eggs */
let kisses = 0;
$('#kiss').onclick = () => { toast(S.beijos[kisses++ % S.beijos.length]);
  if (reduced) return; const k = $('#kiss svg').cloneNode(true); k.style.cssText = 'position:fixed;left:0;top:0;width:90px;height:90px;z-index:70;pointer-events:none;fill:#a92850;stroke:#f2c66d;stroke-width:.6'; document.body.append(k);
  const r = $('#kiss').getBoundingClientRect(), cx = innerWidth / 2 - 45, cy = innerHeight / 2 - 45;
  k.animate([{ transform: `translate(${r.x - 20}px,${r.y - 20}px) scale(.3) rotate(0)`, opacity: .4 }, { transform: `translate(${cx - 60}px,${cy - 120}px) scale(1.1) rotate(-25deg)`, opacity: 1, offset: .4 }, { transform: `translate(${cx}px,${cy}px) scale(2.2) rotate(8deg)`, opacity: 1, offset: .75 }, { transform: `translate(${cx}px,${cy - 40}px) scale(3) rotate(0)`, opacity: 0 }], { duration: 1900, easing: 'cubic-bezier(.4,0,.2,1)' }).onfinish = () => k.remove();
  setTimeout(() => F.burst(innerWidth / 2, innerHeight / 2, 36, ['heart', 'petal']), 1300); };
$('#mode').onclick = () => { const on = root.dataset.mode !== 'celestial'; if (on) root.dataset.mode = 'celestial'; else delete root.dataset.mode; $('#mode').setAttribute('aria-pressed', on); $('#mode').classList.toggle('on', on); toast(on ? 'luz celestial' : 'noite encantada'); };
addEventListener('pointerup', e => { if (!e.target.closest('button,input,label,a,#modal,#intro')) F.burst(e.clientX, e.clientY, 7, ['heart', 'flower'], F.bursts, .45); });
let typed = ''; addEventListener('keydown', e => { if (e.key.length !== 1) return; typed = (typed + e.key.toLowerCase()).slice(-5); if (typed === 'sweet' || typed.endsWith('sab')) { typed = ''; toast('chamou? estou aqui ♡'); F.burst(innerWidth / 2, innerHeight / 2, 60); } });
$$('.moon').forEach((m, i) => m.addEventListener('click', () => toast(m.classList.contains('violet') ? 'a lua da Sab piscou pra você' : 'a lua da Sweet acendeu')));
$$('.medal').forEach(m => m.addEventListener('click', () => toast($('figcaption', m).textContent + ' ♡')));

/* ---------- música ---------- */
const audio = new Audio(); audio.preload = 'metadata'; let track = 0, ctx, analyser, bins;
function load(i) { track = (i + S.musicas.length) % S.musicas.length; const m = S.musicas[track]; audio.src = m.arquivo; $('#song').textContent = m.titulo; $('#artist').textContent = m.artista; $('#cover').src = m.capa; $('#seek').value = 0; }
function play() { audio.play().catch(() => toast('não consegui tocar a música. toque no play de novo'));
  if (!ctx && location.protocol.startsWith('http')) try { ctx = new AudioContext(); analyser = ctx.createAnalyser(); analyser.fftSize = 128; bins = new Uint8Array(analyser.frequencyBinCount); const src = ctx.createMediaElementSource(audio); src.connect(analyser); analyser.connect(ctx.destination); } catch { analyser = null; }
  ctx?.resume(); }
const toggle = () => audio.paused ? play() : audio.pause();
const mmss = t => isFinite(t) ? `${t / 60 | 0}:${String(t % 60 | 0).padStart(2, '0')}` : '0:00';
['play', 'pause'].forEach(ev => audio.addEventListener(ev, () => { const on = !audio.paused; $('#player').classList.toggle('playing', on); $('#play').textContent = on ? '❚❚' : '▶︎'; $('#play').setAttribute('aria-label', on ? 'Pausar' : 'Tocar'); $('#quick').classList.toggle('on', on); }));
audio.addEventListener('loadedmetadata', () => $('#dur').textContent = mmss(audio.duration));
audio.addEventListener('timeupdate', () => { $('#cur').textContent = mmss(audio.currentTime); if (!seeking) $('#seek').value = audio.currentTime / audio.duration * 1000 || 0; });
audio.addEventListener('ended', () => { load(track + 1); play(); });
let seeking = false; $('#seek').oninput = e => { seeking = true; if (audio.duration) audio.currentTime = e.target.value / 1000 * audio.duration; }; $('#seek').onchange = () => seeking = false;
$('#vol').oninput = e => audio.volume = e.target.value / 100; audio.volume = .75;
$('#play').onclick = toggle; $('#quick').onclick = () => { toggle(); toast(audio.paused ? 'música pausada' : 'tocando nossa música'); };
const skipTo = d => { const was = !audio.paused; load(track + d); if (was) play(); };
$('#prev').onclick = () => skipTo(-1); $('#next').onclick = () => skipTo(1);
S.musicas.forEach((m, i) => { const l = el('li'), b = el('button', '', `${i + 1}. ${m.titulo}`); b.type = 'button'; b.onclick = () => { load(i); play(); }; l.append(b); $('#list').append(l); });
load(0);

/* a música começa ao entrar; se o navegador bloquear, começa no primeiro toque ou tecla */
audio.play().catch(() => {});
const firstGesture = e => { removeEventListener('click', firstGesture, true); removeEventListener('keydown', firstGesture, true);
  if (!e.target.closest?.('#play,#quick,#list,#prev,#next')) play(); };
addEventListener('click', firstGesture, true); addEventListener('keydown', firstGesture, true);

/* ---------- contador ---------- */
const start = new Date(S.inicio), names = ['anos', 'meses', 'dias', 'horas', 'minutos', 'segundos'];
const units = names.map(n => { const u = el('div', 'unit'), b = el('b'); u.append(b, el('small', '', n)); $('#counter').append(u); return b; });
function addMonths(d, n) { const r = new Date(d); r.setDate(1); r.setMonth(r.getMonth() + n); r.setDate(Math.min(d.getDate(), new Date(r.getFullYear(), r.getMonth() + 1, 0).getDate())); return r; }
function tick() { const now = new Date(Math.max(Date.now(), start)); let m = (now.getFullYear() - start.getFullYear()) * 12 + now.getMonth() - start.getMonth(); if (addMonths(start, m) > now) m--;
  let rest = now - addMonths(start, m); const d = Math.floor(rest / 864e5); rest -= d * 864e5;
  [m / 12 | 0, m % 12, d, rest / 36e5 | 0, rest / 6e4 % 60 | 0, rest / 1e3 % 60 | 0].forEach((v, i) => { const t = String(v).padStart(2, '0'); if (units[i].textContent !== t) units[i].replaceChildren(el('span', 'in', t)); }); }
tick(); setInterval(tick, 1000);

/* ---------- palavras, revelações ---------- */
$$('.words').forEach(n => { const words = n.textContent.trim().split(/\s+/); n.setAttribute('aria-label', words.join(' ')); n.textContent = '';
  words.forEach((w, i) => { const s = el('span', 'w', w); s.style.setProperty('--i', i); s.setAttribute('aria-hidden', 'true'); n.append(s, ' '); }); });
let entered = false;
function observe() { if (reduced) return; const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.remove('wait'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.words,.photo,#time li,#poem p').forEach(n => { n.classList.add('wait'); io.observe(n); }); }

/* ---------- morph SVG: estrela -> coração -> flor ---------- */
const shapes = [
  [50,4, 54,34,66,46,96,50, 66,54,54,66,50,96, 46,66,34,54,4,50, 34,46,46,34,50,4],
  [50,28, 66,0,98,14,94,42, 90,64,66,78,50,92, 34,78,10,64,6,42, 2,14,34,0,50,28],
  [50,22, 90,-8,108,40,78,50, 108,62,88,108,50,78, 12,108,-8,62,22,50, -8,40,10,-8,50,22]];
const morphs = $$('.morph path');
const toD = a => `M${a[0]} ${a[1]}` + [2, 8, 14, 20].map(i => 'C' + a.slice(i, i + 6).map(v => v.toFixed(1)).join(' ')).join('') + 'Z';

/* ---------- ponteiro: cursor, botões magnéticos, inclinação ---------- */
const P = { x: -99, y: -99, cx: -99, cy: -99, vx: 0, vy: 0 }; const trail = [];
addEventListener('pointermove', e => { P.x = e.clientX; P.y = e.clientY; if (fine && !reduced && e.pointerType === 'mouse') { $('#cursor').classList.add('live'); $('#cursor').classList.toggle('hot', !!e.target.closest('button,input'));
  if (trail.length < 40) trail.push({ x: P.x, y: P.y, vx: rnd(-12, 12), vy: rnd(-5, 25), s: rnd(1.5, 3.5), r: 0, vr: 2, k: 'star', c: pick(F.COL), t: 0, life: .8 }); } }, { passive: true });
if (fine && !reduced) $$('.mag').forEach(b => { b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.x - r.width / 2) * .22}px ${(e.clientY - r.y - r.height / 2) * .3}px`; }); b.addEventListener('pointerleave', () => b.style.translate = ''); });
if (!reduced) $$('.gothic,.medal img').forEach(n => { n.addEventListener('pointermove', e => { const r = n.getBoundingClientRect(), x = (e.clientX - r.x) / r.width - .5, y = (e.clientY - r.y) / r.height - .5;
  if (n.matches('.photo')) { n.style.setProperty('--rx', -y * 12 + 'deg'); n.style.setProperty('--ry', x * 12 + 'deg'); } else n.style.transform = `perspective(700px) rotateX(${-y * 9}deg) rotateY(${x * 9}deg)`; });
  n.addEventListener('pointerleave', () => { n.style.removeProperty('--rx'); n.style.removeProperty('--ry'); n.style.transform = ''; }); });

/* no celular, os atalhos saem do caminho enquanto se rola para baixo */
let prevY = 0; addEventListener('scroll', () => { const d = scrollY - prevY; if (Math.abs(d) < 8) return; $('#tools').classList.toggle('away', d > 0 && innerWidth <= 520 && scrollY + innerHeight < root.scrollHeight - 60); prevY = scrollY; }, { passive: true });

/* ---------- introdução ---------- */
const intro = $('#intro'), ifx = $('#introfx'), parts = [$('#introFrame'), $('#introTitle'), $('#introPhrase'), $('#enter')];
let t0 = 0, introOn = true, exploded = false, shown = 0; const iburst = [], itrail = [], istars = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), s: rnd(.6, 2.4), d: rnd(.2, 2.6) }));
const bez = (a, b, c, d, t) => (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * d;
function reveal(k) { while (shown < k) parts[shown++].classList.add('show'); }
function introFrame(now, dt) {
  const t = (now - t0) / 1000, [g, w, h] = F.fit(ifx); g.clearRect(0, 0, w, h);
  istars.forEach(s => F.shape(g, s.s > 1.7 ? 'star' : 'dot', s.x * w, s.y * h, s.s, 0, '#f7efe8', clamp((t - s.d) / 1.5) * (.35 + .3 * Math.sin(t * 1.6 + s.d * 9)) * (shown ? .6 : 1)));
  const u = smooth(clamp((t - 1.8) / 3));
  if (t > 1.8 && !exploded) [['#a865e0', 0], ['#f2c66d', 1]].forEach(([c, k]) => { const X = v => k ? w - v : v, Y = v => k ? h - v : v;
    const x = X(bez(-.02 * w, w * .75, -w * .05, w / 2, u)), y = Y(bez(h * .38, -h * .05, h * .72, h / 2, u));
    itrail.push({ x, y, vx: rnd(-18, 18), vy: rnd(-18, 18), s: rnd(1.5, 4), r: 0, vr: 1, k: 'dot', c, t: 0, life: 1.1 });
    g.shadowColor = c; g.shadowBlur = 30; F.shape(g, 'dot', x, y, 7, 0, c, 1); g.shadowBlur = 0; });
  if (t > 4.8 && !exploded) { exploded = true; F.burst(w / 2, h / 2, 150, ['star', 'flower', 'heart'], iburst, 1.9); }
  F.step(g, itrail, dt); F.step(g, iburst, dt);
  if (t > 5.4) reveal(1); if (t > 5.4) parts[0].style.setProperty('--draw', smooth(clamp((t - 5.4) / 2.6)));
  if (t > 6.6) reveal(2); if (t > 7.5) reveal(3); if (t > 8.2) reveal(4);
}
function showAll() { exploded = true; t0 = performance.now() - 9000; parts[0].style.setProperty('--draw', 1); reveal(4); }
function leave() { if (entered) return; entered = true; intro.classList.add('out'); root.classList.remove('lock'); $('#main').inert = false; $('#tools').inert = false; scrollTo(0, 0);
  setTimeout(observe, reduced ? 0 : 700); setTimeout(() => { intro.hidden = true; introOn = false; F.burst(innerWidth / 2, innerHeight * .45, 30, ['petal', 'star']); }, reduced ? 0 : 1600); }
$('#enter').onclick = leave; $('#skip').onclick = leave;
$('#again').onclick = () => { closeModal(); entered = false; introOn = true; exploded = false; shown = 0; parts.forEach(p => p.classList.remove('show')); parts[0].style.setProperty('--draw', 0); iburst.length = itrail.length = 0;
  intro.hidden = false; void intro.offsetWidth; intro.classList.remove('out'); root.classList.add('lock'); $('#main').inert = true; $('#tools').inert = true; t0 = performance.now(); if (reduced) showAll(); $('#skip').focus({ preventScroll: true }); };
root.classList.add('lock'); $('#main').inert = true; $('#tools').inert = true; t0 = performance.now();
parts[0].style.setProperty('--draw', 0); if (reduced) showAll();

/* ---------- laço único de animação ---------- */
const sky = $('#sky'), fx = $('#fx'), viz = $('#viz'), ffx = $('#finalfx'), souls = $('#souls'), thread = $('.thread path'), spark = $('.spark'), L = thread.getTotalLength();
const stars = Array.from({ length: Math.round(110 * F.quality) }, () => ({ x: Math.random(), y: Math.random(), s: rnd(.5, 2.2), z: rnd(.05, .4), p: rnd(0, 7) }));
const petals = Array.from({ length: Math.round(26 * F.quality) }, () => ({ x: Math.random(), y: Math.random(), s: rnd(4, 10), v: rnd(14, 34), p: rnd(0, 7), c: pick(['#c9758a', '#c9a3e8', '#f2c66d', '#741a35']), k: Math.random() < .2 ? 'flower' : 'petal' }));
const seen = new Map(); const vis = new IntersectionObserver(es => es.forEach(e => seen.set(e.target, e.isIntersecting)), { rootMargin: '100px' }); [$('#c1'), $('#c2'), $('#c4'), $('#c7'), $('#c10')].forEach(n => vis.observe(n));
let last = performance.now(), sy = scrollY, vel = 0, slow = 0, orbit = 0;
const progress = (n, from = .85, to = .25) => { const r = n.getBoundingClientRect(); return clamp((innerHeight * from - r.top) / (r.height + innerHeight * (from - to))); };
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000); slow = now - last > 34 ? slow + 1 : Math.max(0, slow - 1); last = now;
  if (slow > 90) { F.lower(); stars.length = Math.round(stars.length * .75); petals.length = Math.round(petals.length * .75); slow = 0; }
  requestAnimationFrame(frame);
  if (introOn) { introFrame(now, dt); if (!entered) return; }
  const y = scrollY; vel += ((y - sy) / Math.max(dt, .001) - vel) * .08; sy = y;
  /* mola do cursor */
  P.vx = (P.vx + (P.x - P.cx) * .16) * .7; P.vy = (P.vy + (P.y - P.cy) * .16) * .7; P.cx += P.vx; P.cy += P.vy; $('#cursor').style.transform = `translate(${P.cx}px,${P.cy}px)`;
  const page = clamp(y / Math.max(1, root.scrollHeight - innerHeight)); root.style.setProperty('--mix', (50 - 50 * Math.cos(page * Math.PI * 5)).toFixed(1) + '%');
  const day = root.dataset.mode === 'celestial';
  let [g, w, h] = F.fit(sky); g.clearRect(0, 0, w, h);
  stars.forEach(s => { let x = s.x * w, yy = ((s.y * h - (reduced ? 0 : y * s.z)) % h + h) % h; const dx = x - P.x, dy = yy - P.y, d = Math.hypot(dx, dy); if (d > 0 && d < 110 && !reduced) { x += dx / d * (110 - d) * .25; yy += dy / d * (110 - d) * .25; }
    F.shape(g, s.s > 1.6 ? 'star' : 'dot', x + (reduced ? 0 : Math.sin(now / 4000 + s.p) * 7), yy, s.s, 0, day ? '#8d4fc4' : '#f7efe8', .35 + .3 * Math.sin(now / 900 + s.p)); });
  [g, w, h] = F.fit(fx); g.clearRect(0, 0, w, h);
  if (!reduced && modal.hidden) petals.forEach(p => { p.y += (p.v + vel * .25) * dt / h; p.x += Math.sin(now / 1400 + p.p) * 18 * dt / w; if (p.y > 1.05) { p.y = -.05; p.x = Math.random(); } if (p.y < -.06) p.y = 1.04;
    F.shape(g, p.k, p.x * w, p.y * h, p.s, now / 1800 + p.p + p.y * 5, p.c, .5); });
  F.step(g, F.bursts, dt); F.step(g, trail, dt);
  if (!reduced) $$('.par').forEach(n => { if (!seen.get($('#c1'))) return; const r = n.parentElement.getBoundingClientRect(); n.style.translate = `0 ${((r.top + r.height / 2 - innerHeight / 2) * n.dataset.depth).toFixed(1)}px`; });
  if (seen.get($('#c1'))) { const d = reduced ? 1 : progress($('.universe'), .9, .6); thread.style.setProperty('--draw', d); orbit = (orbit + dt * .18) % 1; const pt = thread.getPointAtLength((reduced ? .5 : orbit) * L * d); spark.setAttribute('cx', pt.x); spark.setAttribute('cy', pt.y); }
  if (seen.get($('#c2')) && !reduced) { const r = souls.getBoundingClientRect(), p = clamp(-r.top / (r.height - innerHeight)); const st = $('.stage');
    st.style.setProperty('--p', smooth(clamp((p - .08) / .55))); st.style.setProperty('--o', 1 - smooth(clamp((p - .55) / .2))); st.style.setProperty('--u', smooth(clamp((p - .62) / .25))); }
  if (seen.get($('#c4'))) { const d = reduced ? 1 : progress($('#time'), .75, .6); $$('#time path').forEach(n => n.style.setProperty('--draw', d)); const lis = $$('#time li'); lis.forEach((n, i) => n.classList.toggle('lit', d > i / lis.length + .03)); }
  morphs.forEach(m => { const r = m.ownerSVGElement.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; const q = reduced ? 1 : clamp(1 - r.top / innerHeight) * 2, i = Math.min(1, q | 0), k = smooth(clamp(q - i));
    m.setAttribute('d', toD(shapes[i].map((v, j) => v + (shapes[i + 1][j] - v) * k))); });
  if (seen.get($('#c7'))) { const [v, vw, vh] = F.fit(viz); v.clearRect(0, 0, vw, vh); const on = !audio.paused; if (on && analyser) analyser.getByteFrequencyData(bins); const real = on && analyser && bins.some(b => b);
    for (let i = 0; i < 40; i++) { const a = real ? bins[i + 1] / 255 : on ? .25 + .5 * Math.abs(Math.sin(now / 230 + i * .7) * Math.cos(now / 610 + i * .21)) : .05, bh = Math.max(3, a * vh);
      v.fillStyle = `hsl(${272 + (i / 39) * 128},70%,66%)`; v.beginPath(); v.roundRect ? v.roundRect(i * vw / 40 + 1, (vh - bh) / 2, vw / 40 - 3, bh, 4) : v.rect(i * vw / 40 + 1, (vh - bh) / 2, vw / 40 - 3, bh); v.fill(); } }
  if (seen.get($('#c10'))) { const d = reduced ? 1 : progress($('.finale'), .95, .7); $('#finalFrame').style.setProperty('--draw', d); const [c, cw, ch] = F.fit(ffx); c.clearRect(0, 0, cw, ch);
    if (!reduced) { const k = smooth(d); [['#a865e0', -1], ['#f2c66d', 1]].forEach(([col, s]) => { for (let j = 0; j < 22; j++) { const q = clamp(k - j * .014), a = q * 5 + (s > 0 ? Math.PI : 0) + now / 2600, rad = (1 - q) * cw * .5;
        F.shape(c, 'dot', cw / 2 + Math.cos(a) * rad + s * 5, 26 + Math.sin(a) * rad * .35, 7 * (1 - j / 24), 0, col, 1 - j / 22); } });
      if (d > .9) { F.shape(c, 'heart', cw / 2, 26, 13 + Math.sin(now / 500) * 2, 0, '#c9758a', 1);
        for (let i = 0; i < 46 * F.quality; i++) { const q = (now / (5200 + i * 130) + i * .137) % 1; F.shape(c, i % 3 ? 'petal' : 'star', (i * 61.8 % 100) / 100 * cw + Math.sin(now / 1100 + i) * 14, q * ch, 3 + i % 5, q * 9 + i, F.COL[i % 4], Math.sin(q * Math.PI)); } } } }
}
requestAnimationFrame(frame);
})();
