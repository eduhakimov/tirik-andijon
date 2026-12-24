import { Dvijok, metr } from './dvijok.js';
import { MODEL } from './modellar.js';
const $ = s => document.querySelector(s), tinch = matchMedia('(prefers-reduced-motion: reduce)').matches, KICHIK = matchMedia('(max-width:899px)');
const KORINISH = { hujjat: 'Hujjatli surat asosida, soddalashtirilgan', kontur: 'Joyi va konturi aniq, ko‘rinishi soddalashtirilgan', taxminiy: 'Taxminiy qayta tiklash' };
const ISHONCH = { yuqori: 'Ishonch yuqori', orta: 'Ishonch o‘rta', past: 'Ishonch past' };
const h = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const hx = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16) / 255);
/* Til: o'zbekcha asl matn, tarjima malumot/til-*.json da (kalit = o'zbekcha matn) */
let L10 = {}, til = 'uz';
const T = s => L10[s] || s, TF = (s, v) => T(s).replace(/\{(\w)\}/g, (_, k) => v[k]), ht = s => h(T(s));
async function tilYukla(x) { let y = {}; if (x !== 'uz') try { const r = await fetch(`malumot/til-${x}.json`, { priority: 'high' }); if (r.ok) y = await r.json(); else x = 'uz'; } catch { x = 'uz'; } L10 = y; til = x; document.documentElement.lang = x === 'zh' ? 'zh-Hans' : x; }
function tilQoy() {
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = T(e.dataset.t)); document.querySelectorAll('[data-ta]').forEach(e => e.setAttribute('aria-label', T(e.dataset.ta))); document.title = T('Tirik Andijon'); $('#til select').value = til;
}
/* Har davrning o'z havosi: osmon, yer, bino, yo'l, soy, bog', nur */
const HAVO = [
  ['#131022', '#221c33', '#4c4059', '#6b5b72', '#3f6f9a', '#2c3a3c', '#f0b45f'],
  ['#1c140e', '#33271b', '#66503a', '#80674b', '#5f7a78', '#3f4128', '#e8bd85'],
  ['#1a1512', '#30281f', '#665540', '#7d6a52', '#4f7c80', '#3b4430', '#edb468'],
  ['#15161a', '#292a2b', '#5d564c', '#77705f', '#4a7a86', '#374233', '#edb468'],
  ['#1b1717', '#2d2727', '#5a504e', '#6d605d', '#56666c', '#383832', '#e58a5e'],
  ['#191613', '#2e2923', '#655747', '#7f705a', '#527a7a', '#40472f', '#e9bb7c'],
  ['#0e1620', '#1c2830', '#53616a', '#6c7a80', '#3f86a0', '#2a4638', '#f0bf74'],
  ['#0a1119', '#14202a', '#5b7180', '#64808f', '#2f93a8', '#1f4a41', '#e9b36b']
].map(r => r.map(hx));
const KADR = { 'jome-majmuasi': [330, .42, .38], 'devonaboy-masjidi': [250, .5, .36], 'adu-asosiy-bino': [310, .38, .34], 'andijon-arki': [430, .5, .46], 'rus-qalasi': [380, .6, .5], 'temir-yol-vokzali': [230, -.5, .34], 'tarix-muzeyi': [150, .22, .34], 'viloyat-teatri': [130, -1.25, .32], 'viloyat-kutubxonasi': [135, -1.25, .32], 'bobur-uy-muzeyi': [190, .3, .62], 'navoiy-bogi': [230, .35, .36], 'bobur-bogi': [230, .2, .36], 'bobur-haykali': [52, -2.4, .2, 7], 'navoiy-haykali': [40, .35, .2, 5], 'motamsaro-ona': [52, .3, .22, 6], 'eski-gumbaz': [105, -.1, .56], 'chinor-masjidi': [120, -1.2, .36], 'yorkentli-shayx': [105, 1.3, .4], 'bobur-arena': [430, -1.75, .42], 'hamkorbank': [150, .6, .32], 'aeroport': [190, -2.2, .32], 'xonaqo-masjidi': [150, .5, .4] };
const HALQA = { 'andijon-arki': 190, 'bobur-arena': 170, 'bobur-haykali': 26, 'navoiy-haykali': 18, 'motamsaro-ona': 24, 'yorkentli-shayx': 70, 'chinor-masjidi': 60, 'eski-gumbaz': 70 };
/* Kamera chegarasi: shahar markazi va undan 9 km naridagi Bobur bog'i */
const CHEG = { shahar: [-2500, 2300, -2700, 4600], aeroport: [-4300, -2900, -4500, -3300], 'bobur-bogi': [6250, 7450, -8000, -5650] };
let M, D, t = 7, yil = 2026, tanlangan = null, uchish = null, belgilar = {}, H, oxirgi = 0, silkinish = 0, ochiqMaqsad = 1, bekat = -1, tortilmoqda = false, kun = -1, tolqin = 0;

const orasi = (a, b, x) => a + (b - a) * x, yumshoq = x => x < .5 ? 4*x*x*x : 1 - Math.pow(-2*x + 2, 3) / 2;
const davri = (o, y) => o.davrlar.find(d => y >= d.yildan && y <= (d.yilgacha ?? 9999));
const topOb = id => M.obyektlar.find(o => o.id === id);

function yilga(x) { const i = Math.min(6, Math.floor(x)), V = M.vaqtlar; return Math.round(orasi(V[i].yil, V[i+1].yil, x - i)); }
function vaqtga(y) { const V = M.vaqtlar; for (let i = 0; i < 7; i++) if (y <= V[i+1].yil) return i + Math.max(0, (y - V[i].yil) / (V[i+1].yil - V[i].yil)); return 7; }

function vaqtQoy(x, { obyekt, uch = true } = {}) {
  const oldin = yil; t = Math.min(7, Math.max(0, x)); yil = yilga(t); $('#surgich').value = t; $('#surgich').setAttribute('aria-valuetext', yil + '-yil');
  $('#toldi').style.width = t / 7 * 100 + '%'; $('#yil').textContent = yil;
  const i = Math.floor(t), f = t - i, A = HAVO[i], B = HAVO[Math.min(7, i + 1)], R = A.map((a, k) => a.map((v, j) => orasi(v, B[k][j], f)));
  H.rang = { osmon: R[0], yer: R[1], bino: R[2], yol: R[3], soy: R[4], bog: R[5], nur: R[6] };
  const css = R[0].map(v => Math.round(v * 255)).join(' '); document.documentElement.style.setProperty('--osmon', css);
  $('meta[name=theme-color]').content = 'rgb(' + css.replace(/ /g, ',') + ')';
  ochiqMaqsad = Math.min(1, Math.max(0, (t - 6.1) / .8)); H.yol = orasi(.45, 1, ochiqMaqsad); H.temir = yil >= 1899 ? .9 : 0;
  $('#osm i').hidden = yil > 2020;
  if (oldin !== 1902 && yil === 1902 && !tinch) silkinish = 2.6;
  $('#kun-och').hidden = yil !== 1902;
  const nb = M.vaqtlar.reduce((n, v, k) => yil >= v.yil ? k : n, 0);
  if (nb !== bekat) {
    bekat = nb; const v = M.vaqtlar[nb];
    document.querySelectorAll('#bekatlar button').forEach((b, k) => k === nb ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'));
    if (!obyekt) obyekt = v.obyekt;
  }
  { const v = M.vaqtlar[nb], ayni = yil === v.yil; $('#voqea').textContent = T(ayni ? v.nom : 'Ikki bekat orasi'); $('#voqea-matn').textContent = ayni ? T(v.matn) : TF('{a}-yil, “{b}” dan keyin.', { a: v.yil, b: T(v.nom) }); }
  for (const o of M.obyektlar) { const d = davri(o, yil), x = D.obyekt[o.id]; if (x) { x.maqsad = d ? 1 : 0; if (d) { x.taxmin = d.korinish === 'taxminiy'; const m = d.model || o.model, qoy = () => { const T = x.yasa(m); x.vao = T.vao; x.n = T.n; belgilar[o.id].nuqta[2] = T.z + (o.id === 'andijon-arki' ? 26 : 3); D.kerak = true; }; if (x.hozir !== m) { x.hozir = m; if (o.id === 'bobur-bogi' && obyekt !== o.id) { x.n = 0; setTimeout(() => x.hozir === m && qoy(), 1200); } else qoy(); } } } if (belgilar[o.id]) belgilar[o.id].hidden = !d; }
  const N = M.obyektlar.filter(o => o.joy.lat == null && o.davrlar.some(d => d.rasm) && davri(o, yil)); $('#nomalum').hidden = !N.length;
  $('#nomalum div').replaceChildren(...N.map(o => { const b = document.createElement('button'); b.type = 'button'; b.dataset.id = o.id; b.innerHTML = `<img src="${h(davri(o, yil).rasm.fayl)}" alt="">${ht(o.nom.uz)}`; b.onclick = () => tanla(o.id); return b; }));
  if (obyekt && davri(topOb(obyekt), yil)) tanla(obyekt, { uch }); else if (tanlangan && !davri(topOb(tanlangan), yil)) tanla(M.vaqtlar[nb].obyekt, { uch }); else if (tanlangan) oynaChiz();
  manzil(); D.kerak = true;
}
let mt; function manzil() { clearTimeout(mt); mt = setTimeout(() => { try { history.replaceState(null, '', `#yil=${yil}${kun >= 0 ? '&kun=' + (kun + 1) : tanlangan ? '&obyekt=' + tanlangan : ''}`); } catch {} }, 250); }

let oynaKalit = '';
function tanla(id, { uch = true, ochiq = false } = {}) {
  const o = topOb(id); if (!o) return; tanlangan = id; H.tanlangan = id; oynaChiz(ochiq);
  for (const k in belgilar) belgilar[k].classList.toggle('tanlangan', k === id);
  document.querySelectorAll('#nomalum button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === id));
  if (uch) { if (o.joy.lat == null) zMaq = 0, uchir(-900, 1420, 1500, .3, .5); else { const [x, y] = metr(o.joy.lat, o.joy.lon), k = KADR[id] || [300, .45, .42]; zMaq = k[3] || 0; uchir(x, y, k[0], k[1], k[2]); } }
  manzil(); D.kerak = true;
}
function oynaChiz(ochiq) {
  const o = topOb(tanlangan), d = o && davri(o, yil), E = $('#oyna'); if (!d) { E.hidden = true; oynaKalit = ''; return; }
  const kalit = o.id + d.yildan; if (kalit === oynaKalit && !ochiq) return; oynaKalit = kalit; E.hidden = false; E.scrollTop = 0; E.classList.toggle('ochiq', !!ochiq); document.body.classList.toggle('varaq', !!ochiq);
  const r = d.rasm, eski = r && d.yildan < 1950;
  E.innerHTML = `${r ? `<figure><button class="surat${eski ? ' eski' : ''}" type="button" aria-label="${T('Rasmni kattalashtirish')}"><img src="${h(r.fayl)}" alt="${ht(r.izoh)}" decoding="async">${d.yana.length ? `<b class="soni">${TF('{n} surat', { n: d.yana.length + 1 })}</b>` : ''}</button><figcaption>${ht(r.izoh)}. ${ht(r.muallif)}, ${r.havola ? `<a href="${h(r.havola)}" target="_blank" rel="noopener">${ht(r.litsenziya)}</a>` : ht(r.litsenziya)}</figcaption></figure>` : ''}
  <button class="kengay" type="button" aria-label="${T('Batafsil')}"><svg viewBox="0 0 24 24"><path d="m6 15 6-6 6 6"/></svg></button>
  <h3>${ht(o.nom.uz)}</h3><p class="holat">${d.yilgacha === d.yildan ? TF('{a}-yil', { a: d.yildan }) : d.yilgacha ? d.yildan + '–' + d.yilgacha : TF(d.nomalum ? 'Yili aniqlanmagan, {a}-yilda bor edi' : '{a}-yildan beri', { a: d.yildan })}. ${ht(d.holat)}</p><p class="matn">${ht(d.matn)}</p>
  <p class="korinish"><i class="belgi ${o.joy.lat == null ? 'yoq' : d.korinish}"></i>${T(o.joy.lat == null ? 'Xaritada yo‘q: joyi aniqlanmagan' : KORINISH[d.korinish])}</p>${r ? '' : `<p class="suratsiz">${T('Erkin foydalanish mumkin bo‘lgan surat topilmadi')}</p>`}
  ${o.bahs ? `<details><summary>${T('Nima aniq emas')}</summary><div>${ht(o.bahs)}</div></details>` : ''}
  <details><summary>${T('Manbalar')}</summary><div>${T(ISHONCH[d.ishonch])}${d.manba.map(k => { const m = M.manbalar[k]; return m.havola ? `<a href="${h(m.havola)}" target="_blank" rel="noopener">${h(m.nom)}</a>` : `<a>${h(m.nom)}</a>`; }).join('')}</div></details>`;
  E.querySelector('.kengay').onclick = () => { const a = E.classList.toggle('ochiq'); E.scrollTop = 0; document.body.classList.toggle('varaq', a); siljit(); };
  const s = E.querySelector('.surat'); if (s) s.onclick = () => { if (KICHIK.matches && !E.classList.contains('ochiq')) return E.querySelector('.kengay').click(); kattaRasm([r, ...d.yana]); };
  siljit();
}
function kattaRasm(L) {
  const K = $('#katta-rasm'); let i = 0; const ok = '<svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg>';
  K.innerHTML = `<button class="yop" type="button" aria-label="${T('Yopish')}"><svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button><img alt=""><div class="tag">${L.length > 1 ? `<button type="button" data-q="-1" aria-label="${T('Oldingi')}">${ok}</button>` : ''}<p></p>${L.length > 1 ? `<button type="button" data-q="1" aria-label="${T('Keyingi')}">${ok}</button>` : ''}</div>`;
  const chiz = () => { const r = L[i]; K.querySelector('img').src = r.fayl; K.querySelector('img').alt = T(r.izoh); K.querySelector('p').innerHTML = `${L.length > 1 ? `${i + 1}/${L.length}. ` : ''}${ht(r.izoh)}. ${ht(r.muallif)}, ${r.havola ? `<a href="${h(r.havola)}" target="_blank" rel="noopener">${ht(r.litsenziya)}</a>` : ht(r.litsenziya)}`; }, sur = q => { i = (i + q + L.length) % L.length; chiz(); };
  K.onclick = e => { const b = e.target.closest('[data-q]'); if (b) sur(+b.dataset.q); else if (!e.target.closest('.tag')) K.close(); };
  K.onkeydown = e => { if (L.length > 1 && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) sur(e.key === 'ArrowLeft' ? -1 : 1); };
  chiz(); K.showModal();
}
/* Obyekt oyna ostida qolmasin: ko'rish markazini suramiz */
let sMaq = [0, 0], zMaq = 0; /* zMaq: baland haykalda ko'rish nuqtasi yerdan ko'tariladi */
function siljit() { const E = $('#oyna'), bor = !E.hidden; sMaq = kun >= 0 ? (KICHIK.matches ? [0, M.zilzila.sahnalar[kun].rasm ? -.02 : -.2] : [M.zilzila.sahnalar[kun].rasm ? -.02 : .2, 0]) : KICHIK.matches ? [0, bor ? (E.classList.contains('ochiq') ? .42 : -.02) : 0] : [bor ? -.5 * 400 / innerWidth : 0, .12]; D.kerak = true; }

function uchir(x, y, uzoq, burchak, egik, ms = 1900) {
  if (KICHIK.matches) uzoq *= 1.35; const k = D.koz, a = { ...k }; let db = burchak - a.burchak; db -= Math.round(db / 6.28318) * 6.28318;
  if (tinch) { Object.assign(k, { x, y, uzoq, burchak, egik }); D.kerak = true; return; }
  const L = Math.hypot(x - a.x, y - a.y); uchish = { b: performance.now(), ms: ms + Math.min(1300, L * .35), a, x, y, uzoq, db, egik, tepa: Math.min(1500, L * .45) };
}

/* ---------- 1902-yil 16-dekabr: o'sha kun, sahnama-sahna ---------- */
function kunQoy(i) {
  const S = M.zilzila.sahnalar, B = document.body, E = $('#davr'), I = $('#kun-izoh'), F = $('#kun-rasm');
  if (i < 0) { if (kun < 0) return; kun = -1; tolqin = 0; H.tuman = 1; $('#yil').style.fontSize = ''; B.classList.remove('kun'); E.classList.remove('qisqa'); $('#kun').hidden = I.hidden = F.hidden = true; bekat = -1; oynaKalit = ''; return; }
  if (yil !== 1902) vaqtQoy(4, { uch: false });
  kun = i = Math.min(S.length - 1, i); const s = S[i]; B.classList.add('kun'); B.classList.remove('varaq'); $('#kun').hidden = false; $('#kun-och').hidden = true;
  const Y = $('#yil'), kt = T(s.katta); Y.textContent = kt; E.classList.toggle('qisqa', kt.length < 7); $('#voqea').textContent = T(s.nom); $('#voqea-matn').textContent = T(s.matn);
  Y.style.fontSize = ''; Y.style.width = 'max-content'; { const joy = KICHIK.matches ? innerWidth - 34 : 520, en = Y.offsetWidth; if (en > joy) Y.style.fontSize = parseFloat(getComputedStyle(Y).fontSize) * joy / en + 'px'; } Y.style.width = '';
  I.hidden = false; I.innerHTML = (s.raqam ? `<dl>${s.raqam.map(([a, b]) => `<div><dt>${h(a)}</dt><dd>${ht(b)}</dd></div>`).join('')}</dl>` : '') + `<details><summary>${T('Manba va aniq emas joylari')}</summary><div>${s.manba.map(k => `<a href="${h(M.manbalar[k].havola)}" target="_blank" rel="noopener">${h(M.manbalar[k].nom)}</a>`).join('')}<p>${ht(M.zilzila.bahs)}</p></div></details>`;
  F.hidden = !s.rasm; if (s.rasm) { F.innerHTML = `<button type="button" aria-label="${T('Rasmni kattalashtirish')}"><img src="${h(s.rasm.fayl)}" alt="${ht(s.rasm.izoh)}"></button><figcaption>${ht(s.rasm.izoh)}. ${ht(s.rasm.muallif)}</figcaption>`; F.firstChild.onclick = () => kattaRasm([s.rasm]); }
  $('#kun-yol').innerHTML = S.map((_, k) => `<i${k <= i ? ' class="bor"' : ''}></i>`).join(''); $('#kun-orqa').disabled = !i; $('#kun-oldin span').textContent = T(i === S.length - 1 ? '1913-yilga' : 'Keyingi');
  H.tanlangan = s.obyekt || null; for (const k in belgilar) belgilar[k].classList.toggle('tanlangan', k === s.obyekt);
  H.tuman = s.tuman || 1; if (!tinch) { silkinish = s.silkin || 0; tolqin = s.tolqin ? performance.now() + 500 : 0; }
  siljit(); zMaq = 0; uchir(...s.kamera); manzil();
}
function kunBoshqaruv() {
  const chiq = x => { kunQoy(-1); vaqtQoy(x); }, oldin = () => kun === M.zilzila.sahnalar.length - 1 ? chiq(5) : kunQoy(kun + 1);
  $('#kun-och').onclick = () => { kunQoy(0); $('#kun-oldin').focus({ preventScroll: true }); }; $('#kun-yop').onclick = () => chiq(4); $('#kun-orqa').onclick = () => kunQoy(Math.max(0, kun - 1)); $('#kun-oldin').onclick = oldin;
  addEventListener('keydown', e => { if (kun < 0 || e.target === $('#tuval') || $('#katta-rasm').open || $('#royxat').open) return; if (e.key === 'ArrowRight') oldin(); else if (e.key === 'ArrowLeft') kunQoy(Math.max(0, kun - 1)); else if (e.key === 'Escape') chiq(4); });
}

function belgiChiz() {
  const joy = [], L = [];
  for (const id in belgilar) { const e = belgilar[id]; if (e.hidden) continue; const p = D.ekran(...e.nuqta); if (!p || p[0] < -80 || p[0] > D.w + 80 || p[1] < (KICHIK.matches ? 215 : 50) || p[1] > D.h) { e.style.visibility = 'hidden'; continue; } L.push([id === tanlangan ? 0 : p[2], e, p]); }
  L.sort((a, b) => a[0] - b[0]);
  for (const [m, e, p] of L) {
    const w = e.en, q = [p[0] - w/2, p[1] - 52, p[0] + w/2, p[1]], urdi = m > 3800 || joy.some(j => q[0] < j[2] && q[2] > j[0] && q[1] < j[3] && q[3] > j[1]);
    e.classList.toggle('nuqta', urdi); if (!urdi) joy.push(q); e.style.visibility = 'visible'; e.style.transform = `translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px) translate(-50%,-100%)`;
  }
}

/* ---------- kadr sikli: faqat kerak bo'lganda chizadi ---------- */
const kadrlar = [];
function kadr(z) {
  requestAnimationFrame(kadr); if (document.hidden) return;
  const dt = Math.min(.15, (z - oxirgi) / 1000 || .016), k = D.koz; let jonli = D.kerak || uchish || tortilmoqda;
  if (uchish) { const u = uchish, p = Math.min(1, (z - u.b) / u.ms), e = yumshoq(p); k.x = orasi(u.a.x, u.x, e); k.y = orasi(u.a.y, u.y, e); k.uzoq = orasi(u.a.uzoq, u.uzoq, e) + Math.sin(e * Math.PI) * u.tepa; k.burchak = u.a.burchak + u.db * e; k.egik = orasi(u.a.egik, u.egik, e) + Math.sin(e * Math.PI) * .12; if (p >= 1) uchish = null; }
  for (const [n, m] of [['sx', sMaq[0]], ['sy', sMaq[1]], ['z', zMaq]]) if (Math.abs(k[n] - m) > .001) { k[n] += (m - k[n]) * Math.min(1, dt * (tinch ? 99 : 6)); jonli = true; }
  if (Math.abs(H.ochiq - ochiqMaqsad) > .001) { const q = dt / (tinch ? .01 : 2.4); H.ochiq += Math.sign(ochiqMaqsad - H.ochiq) * Math.min(q, Math.abs(ochiqMaqsad - H.ochiq)); jonli = true; }
  for (const id in D.obyekt) { const x = D.obyekt[id]; if (Math.abs(x.osish - x.maqsad) > .002) { x.osish += (x.maqsad - x.osish) * Math.min(1, dt * (tinch ? 99 : 3.4)); jonli = true; } else x.osish = x.maqsad; }
  if (silkinish > 0) { silkinish -= dt; H.silkin = Math.max(0, silkinish / 2.6) * 2.2; jonli = true; } else H.silkin = 0;
  if (!jonli && (tinch || z - oxirgi < 33)) return;           /* tinch turganda 30 kadr, batareya uchun */
  const tez = jonli && z - oxirgi < 90; if (tez) { kadrlar.push(z - oxirgi); if (kadrlar.length > 45) { const m = [...kadrlar].sort((a, b) => a - b)[22]; kadrlar.length = 0; if (m > 27 && D.masshtab > .8) { D.masshtab = Math.max(.8, D.masshtab * .8); D.olcham(); } } }
  oxirgi = z; D.kerak = false; if (!tinch) H.vaqt = z / 1000;
  H.halqalar = []; for (const o of M.obyektlar) { const x = D.obyekt[o.id]; if (x && x.osish > .02) { const [a, b] = metr(o.joy.lat, o.joy.lon); H.halqalar.push([a, b, HALQA[o.id] || 115, x.osish * (o.id === tanlangan ? .75 : .22)]); } }
  if (tolqin && z > tolqin) { const p = (z - tolqin) / 3400; if (p < 1) { H.halqalar.push([-300, -4200, 700 + p * 8200, (1 - p) * 1.3]); D.kerak = true; } else tolqin = 0; } /* janubdan shimolga */
  D.chiz(H); belgiChiz();
}

/* ---------- boshqaruv ---------- */
function boshqaruv() {
  const T = $('#tuval'), B = new Map(); let bosh = null;
  const cheg = () => { const k = D.koz; k.uzoq = Math.min(5200, Math.max(110, k.uzoq)); k.egik = Math.min(1.45, Math.max(.16, k.egik)); const c = CHEG[tanlangan] || CHEG.shahar; k.x = Math.min(c[1], Math.max(c[0], k.x)); k.y = Math.min(c[3], Math.max(c[2], k.y)); D.kerak = true; };
  const sur = (dx, dy) => { const [a, b] = D.yerga(dx, dy), l = Math.hypot(a, b), m = Math.min(1, D.koz.uzoq * .25 / (l || 1)); D.koz.x -= a * m; D.koz.y -= b * m; };
  T.addEventListener('pointerdown', e => { T.setPointerCapture(e.pointerId); B.set(e.pointerId, [e.clientX, e.clientY]); uchish = null; tortilmoqda = true; T.classList.add('ushla'); bosh = [e.clientX, e.clientY]; });
  T.addEventListener('pointermove', e => {
    const p = B.get(e.pointerId); if (!p) return; const k = D.koz, dx = e.clientX - p[0], dy = e.clientY - p[1];
    if (B.size === 1) { if (e.buttons & 2 || e.shiftKey || e.ctrlKey) { k.burchak += dx * .005; k.egik += dy * .004; } else sur(dx, dy); }
    else if (B.size === 2) {
      const q = [...B.entries()].find(x => x[0] !== e.pointerId)[1], l0 = Math.hypot(p[0]-q[0], p[1]-q[1]), l1 = Math.hypot(e.clientX-q[0], e.clientY-q[1]);
      let a = Math.atan2(e.clientY-q[1], e.clientX-q[0]) - Math.atan2(p[1]-q[1], p[0]-q[0]); a -= Math.round(a / 6.28318) * 6.28318;
      k.uzoq *= l0 / Math.max(1, l1); k.burchak -= a; if (Math.abs(l1 - l0) < 2.5) k.egik += dy * .003; else sur(dx / 2, dy / 2);
    }
    B.set(e.pointerId, [e.clientX, e.clientY]); cheg();
  });
  const tugat = e => { if (!B.delete(e.pointerId)) return; if (!B.size) { tortilmoqda = false; T.classList.remove('ushla'); }
    if (e.type === 'pointerup' && bosh && Math.hypot(e.clientX - bosh[0], e.clientY - bosh[1]) < 6) { let y = null, m = 70; for (const id in belgilar) { const b = belgilar[id]; if (b.hidden) continue; const p = D.ekran(b.nuqta[0], b.nuqta[1], b.nuqta[2] * .4); if (!p) continue; const l = Math.hypot(p[0]-e.clientX, p[1]-e.clientY); if (l < m) { m = l; y = id; } } if (y && kun < 0) tanla(y); } bosh = null; };
  T.addEventListener('pointerup', tugat); T.addEventListener('pointercancel', tugat); T.addEventListener('contextmenu', e => e.preventDefault());
  T.addEventListener('wheel', e => { e.preventDefault(); uchish = null; D.koz.uzoq *= Math.exp(Math.max(-60, Math.min(60, e.deltaY)) * .003); cheg(); }, { passive: false });
  T.addEventListener('keydown', e => { const q = 40, f = { ArrowLeft: () => sur(q, 0), ArrowRight: () => sur(-q, 0), ArrowUp: () => sur(0, q), ArrowDown: () => sur(0, -q), q: () => D.koz.burchak -= .12, e: () => D.koz.burchak += .12, '+': () => D.koz.uzoq *= .85, '=': () => D.koz.uzoq *= .85, '-': () => D.koz.uzoq *= 1.18 }[e.key]; if (f) { e.preventDefault(); uchish = null; f(); cheg(); } });
  document.querySelectorAll('#burish button').forEach(b => b.onclick = () => { const k = D.koz; uchish = { b: performance.now(), ms: 700, a: { ...k }, x: k.x, y: k.y, uzoq: k.uzoq, db: b.dataset.b * .7854, egik: k.egik, tepa: 0 }; if (tinch) uchish.ms = 1; });
  $('#surgich').oninput = e => vaqtQoy(+e.target.value);
  addEventListener('resize', () => { D.olcham(); siljit(); }); addEventListener('hashchange', manzildan);
}
function manzildan() {
  const q = new URLSearchParams(location.hash.slice(1)), o = topOb(q.get('obyekt')), y = +q.get('yil'); if (!o && !y) return false;
  const yy = y || o.davrlar.at(-1).yildan, k = +q.get('kun'); kunQoy(-1); bekat = -1; vaqtQoy(vaqtga(Math.min(2026, Math.max(1494, yy))), { obyekt: o && o.id }); if (k > 0 && yil === 1902) kunQoy(k - 1); return true;
}
function royxat() {
  const R = $('#royxat'); R.innerHTML = `<div class="bosh">${T('Obyektlar')}<button class="yop" type="button" aria-label="${T('Yopish')}"><svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div>` + [...M.obyektlar].sort((a, b) => a.davrlar[0].yildan - b.davrlar[0].yildan).map(o => `<button class="qator" type="button" data-id="${o.id}"><b>${o.davrlar[0].nomalum ? '?' : o.davrlar[0].yildan}</b><span>${ht(o.nom.uz)}</span><small>${ht(o.tur)}</small></button>`).join('');
  R.onclick = e => { const b = e.target.closest('[data-id]'); if (e.target.closest('.yop') || e.target === R) R.close(); if (b) { R.close(); kunQoy(-1); const o = topOb(b.dataset.id); if (!davri(o, yil)) { const d = o.davrlar.find(d => d.rasm) || o.davrlar[0]; vaqtQoy(vaqtga(Math.max(1494, d.yildan)), { obyekt: o.id }); } else tanla(o.id); } };
  $('#royxat-och').onclick = () => R.showModal();
}
async function ochib(u) { /* .gz brauzerda ochiladi, eski brauzerga oddiy fayl */
  if ('DecompressionStream' in window) { const r = await fetch(u + '.gz', { priority: 'low' }); if (r.ok) { const b = await r.arrayBuffer(), a = new Uint8Array(b, 0, 2); return a[0] === 31 && a[1] === 139 ? new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() : b; } }
  const r = await fetch(u); if (!r.ok) throw new Error('yuklanmadi'); return r.arrayBuffer();
}

/* Til almashganda qayta yoziladigan hamma narsa */
function yozuvlar() {
  tilQoy(); for (const id in belgilar) { const b = belgilar[id], n = T(b.nom); b.innerHTML = `<span>${h(n)}</span>`; b.setAttribute('aria-label', n); b.en = n.length * (til === 'zh' ? 15 : 8.6) + 14; }
  document.querySelectorAll('#bekatlar button').forEach((b, i) => { const v = M.vaqtlar[i], n = T(v.nom); b.innerHTML = `<b>${v.yil}</b><small>${h(n)}</small>`; b.setAttribute('aria-label', `${v.yil}: ${n}`); }); royxat();
}
function tilBoshqaruv() {
  if (!window.I18N) return; $('#til').hidden = false; $('#til select').onchange = e => I18N.set(e.target.value);
  I18N.on(async x => { await tilYukla(x); yozuvlar(); oynaKalit = ''; const k = kun; if (k >= 0) { kunQoy(k); } else { vaqtQoy(t, { obyekt: tanlangan, uch: false }); oynaChiz(); } });
}
const tilTayyor = window.I18N ? tilYukla(I18N.lang()) : Promise.resolve();

(async () => {
  const jsn = u => fetch(u).then(r => { if (!r.ok) throw new Error(u); return r.json(); });
  try {
    const bin = ochib('malumot/shahar.bin'); bin.catch(() => {});
    const [m, ch, iz] = await Promise.all([jsn('malumot/obyektlar.json'), jsn('malumot/chiziq.json'), jsn('malumot/izlar.json')]); M = m; await tilTayyor;
    D = new Dvijok($('#tuval')); H = { rang: null, ochiq: 0, yol: 1, temir: 1, vaqt: 0, silkin: 0, halqalar: [], tanlangan: null };
    D.maydon('bog', ch.bog); D.lenta('kocha', ch.kocha, 5); D.lenta('yol', ch.yol, 13); D.lenta('soy', ch.soy, 22); D.lenta('temir', ch.temir, 3);
    for (const o of M.obyektlar) {
      if (o.joy.lat == null) continue; const [x, y] = metr(o.joy.lat, o.joy.lon), turi = {}, yasa = k => { if (!turi[k]) { const V = MODEL[k](iz, x, y); let z = 0; for (let i = 2; i < V.length; i += 9) z = Math.max(z, V[i]); turi[k] = { ...D.vaoModel(V), z }; } return turi[k]; };
      D.obyekt[o.id] = { osish: 0, maqsad: 0, taxmin: false, n: 0, yasa }; /* model birinchi kerak bo'lganda yasaladi */
      const b = document.createElement('button'); b.type = 'button'; b.nom = o.nom.uz; b.onclick = () => tanla(o.id); b.nuqta = [x, y, 20]; b.hidden = true; $('#belgilar').append(b); belgilar[o.id] = b;
    }
    $('#bekatlar').append(...M.vaqtlar.map((v, i) => { const b = document.createElement('button'); b.type = 'button'; b.onclick = () => { bekat = -1; vaqtQoy(i); }; return b; }));
    yozuvlar(); boshqaruv(); kunBoshqaruv(); tilBoshqaruv(); if (!manzildan()) { vaqtQoy(7, { obyekt: 'jome-majmuasi', uch: false }); Object.assign(D.koz, { x: -1050, y: 1500, uzoq: KICHIK.matches ? 1150 : 900, burchak: .42, egik: .5 }); }
    D.koz.sx = sMaq[0]; D.koz.sy = sMaq[1]; requestAnimationFrame(kadr); performance.mark('ta-xarita');
    const n = await D.shahar(await bin); performance.mark('ta-shahar'); D.bino = n; document.body.dataset.tayyor = n; if (!H.ochiq) D.kerak = true;
  } catch (e) {
    console.error(e); const X = $('#xato'); X.hidden = false; for (const k of ['#vaqt', '#burish', '#royxat-och', '#oyna', '#nomalum', '#davr', '#kun']) $(k).hidden = true;
    X.textContent = T(e.message === 'webgl2' ? 'Brauzeringiz 3D xaritani ko‘rsata olmaydi. Chrome, Edge yoki Safari’ning yangi versiyasida oching.' : 'Xarita yuklanmadi. Internetni tekshirib, sahifani yangilang.');
  }
})();
window.TA = { holat: () => ({ yil, t, tanlangan, ...D.hisob, masshtab: D.masshtab, koz: { ...D.koz } }), D: () => D, uchir: (...a) => uchir(...a) };
