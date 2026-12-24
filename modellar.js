/* Obyekt modellari: OSM konturi + oddiy shakllar. Balandligi manbada bo'lganlari (Jome minorasi 32 m, Devonaboy minoralari 35 m, qal'a devori 10 m) aniq, qolgani shartli. */
import { metr, uchburchak } from './dvijok.js';
const G = [.86, .70, .47], OQ = [.93, .88, .78], FIR = [.16, .62, .60], KOK = [.17, .40, .66], QORA = [.12, .11, .13], GISHT = [.62, .33, .25], SARIQ = [.90, .77, .50], OYNA = [.30, .42, .50], YASHIL = [.30, .52, .38], OQ2 = [.95, .94, .91], KOKOYNA = [.10, .36, .62], TOQ = [.20, .22, .27], FERUZA = [.10, .62, .60], EMAN = [.52, .30, .16], BRONZA = [.34, .29, .25], GRANIT = [.46, .25, .22], OLTIN = [.86, .66, .26], ZANGOR = [.05, .55, .56];

class Quruvchi {
  constructor(cx = 0, cy = 0, b = 0) { this.V = []; this.joy(cx, cy, b); }
  joy(cx, cy, b) { this.cx = cx; this.cy = cy; this.c = Math.cos(b); this.s = Math.sin(b); return this; }
  n(x, y, z) { return [this.cx + x*this.c - y*this.s, this.cy + x*this.s + y*this.c, z]; }
  uch(a, b, c, r) {
    const u = [b[0]-a[0], b[1]-a[1], b[2]-a[2]], v = [c[0]-a[0], c[1]-a[1], c[2]-a[2]], n = [u[1]*v[2]-u[2]*v[1], u[2]*v[0]-u[0]*v[2], u[0]*v[1]-u[1]*v[0]], L = Math.hypot(...n) || 1;
    for (const p of [a, b, c]) this.V.push(...p, n[0]/L, n[1]/L, n[2]/L, ...r);
  }
  tort(a, b, c, d, r) { this.uch(a, b, c, r); this.uch(a, c, d, r); }
  quti(x, y, w, d, z, h, r, rt = r) {
    const [a, b, c, e] = [[x-w/2, y-d/2], [x+w/2, y-d/2], [x+w/2, y+d/2], [x-w/2, y+d/2]], L = [a, b, c, e];
    for (let i = 0; i < 4; i++) { const p = L[i], q = L[(i+1)%4]; this.tort(this.n(...p, z), this.n(...q, z), this.n(...q, z+h), this.n(...p, z+h), r); }
    this.tort(...L.map(p => this.n(...p, z+h)), rt); return this;
  }
  kontur(P, z, h, r, rt = r) { /* mutlaq koordinatali kontur */
    P.forEach((p, i) => { const q = P[(i+1)%P.length]; this.tort([...p, z], [...q, z], [...q, z+h], [...p, z+h], r); });
    const T = uchburchak(P); for (let i = 0; i < T.length; i += 3) this.uch([...P[T[i]], z+h], [...P[T[i+1]], z+h], [...P[T[i+2]], z+h], rt); return this;
  }
  aylan(x, y, prof, r, seg = 20) { /* prof: [[radius, z], ...] */
    for (let i = 0; i < seg; i++) { const a = i/seg*6.28318, b = (i+1)/seg*6.28318;
      for (let j = 1; j < prof.length; j++) { const [r0, z0] = prof[j-1], [r1, z1] = prof[j], R = Array.isArray(r[0]) ? r[j-1] : r;
        this.tort(this.n(x+r0*Math.cos(a), y+r0*Math.sin(a), z0), this.n(x+r0*Math.cos(b), y+r0*Math.sin(b), z0), this.n(x+r1*Math.cos(b), y+r1*Math.sin(b), z1), this.n(x+r1*Math.cos(a), y+r1*Math.sin(a), z1), R); } }
    return this;
  }
  gumbaz(x, y, r, z, h, rang) { const p = [[r*.97, z]]; for (let i = 1; i <= 9; i++) { const t = i/9*1.5708; p.push([r*1.03*Math.pow(Math.cos(t), .82), z + h*Math.sin(t)]); } p[p.length-1][0] = .01; this.aylan(x, y, p, rang, 26); return this.aylan(x, y, [[.5, z+h], [.28, z+h+1.2], [.6, z+h+1.7], [.01, z+h+3.4]], SARIQ, 8); }
  /* Peshtoq: o'rtasida ravoqli chuqurlik. Old tomoni -y ga qaraydi */
  peshtoq(x, y, w, d, h, r, naqsh) {
    const o = w*.27, ho = h*.78, bel = h*.46, S = 12, f = y-d/2, K = p => this.n(p[0], f, p[1]);
    const ravoq = i => { const t = -1 + 2*i/S; return [x + t*o, bel + (ho-bel)*Math.pow(1-Math.pow(Math.abs(t), 1.75), .62)]; };
    this.quti(x-(w/2+o)/2, y, w/2-o, d, 0, h, r).quti(x+(w/2+o)/2, y, w/2-o, d, 0, h, r).quti(x, y+d*.32, o*2, d*.36, 0, h, [r[0]*.5, r[1]*.45, r[2]*.42]);
    for (let i = 0; i < S; i++) { const a = ravoq(i), b = ravoq(i+1); this.tort(K(a), K(b), K([b[0], h]), K([a[0], h]), naqsh); this.tort(K(a), this.n(a[0], y+d*.14, a[1]), this.n(b[0], y+d*.14, b[1]), K(b), OQ); }
    this.tort(this.n(x-o, f, h), this.n(x+o, f, h), this.n(x+o, y+d/2, h), this.n(x-o, y+d/2, h), r);
    return this.quti(x, y, w+.8, d+.8, h, .8, OQ);
  }
  /* Ravoqli oyna yoki eshik: -y ga qaragan tekis shakl */
  ravoq(x, y, w, z, h, r, o = .5) { const S = 10, q = w*o; for (let i = 0; i < S; i++) { const a = -1+2*i/S, b = a+2/S, H = t => z+h-q+q*Math.sqrt(Math.max(0, 1-t*t)); this.tort(this.n(x+a*w/2, y, z), this.n(x+b*w/2, y, z), this.n(x+b*w/2, y, H(b)), this.n(x+a*w/2, y, H(a)), r); } return this; }
  /* Qovurg'ali gumbaz (Bobur bog'i, Navoiy bog'i) */
  qovurga(x, y, r, z, h, rang, n = 20) {
    const S = n*4, P = (i, j) => { const t = j/9*1.5708, a = i/S*6.28318, q = (r*(j ? 1.04 : .96)*Math.pow(Math.cos(t), .78)+.01)*(1-.05*Math.abs(Math.cos(a*n/2))); return this.n(x+q*Math.cos(a), y+q*Math.sin(a), z+h*Math.sin(t)); };
    for (let i = 0; i < S; i++) for (let j = 0; j < 9; j++) this.tort(P(i, j), P(i+1, j), P(i+1, j+1), P(i, j+1), rang);
    return this.aylan(x, y, [[.5, z+h-.2], [.25, z+h+1.4], [.6, z+h+2], [.01, z+h+4]], SARIQ, 8);
  }
  /* Chegara ichida daraxtlar; o'rni shartli, har safar bir xil */
  daraxt(P, soni, uzoq) {
    let u = 11; const r = () => (u = u*16807 % 2147483647) / 2147483647, X = P.map(p => p[0]), Y = P.map(p => p[1]), x0 = Math.min(...X), x1 = Math.max(...X), y0 = Math.min(...Y), y1 = Math.max(...Y); this.joy(0, 0, 0);
    for (let k = 0, m = 0; k < soni && m < soni*6; m++) { const x = x0+r()*(x1-x0), y = y0+r()*(y1-y0); let ich = false; P.forEach((a, i) => { const b = P[(i+1)%P.length]; if ((a[1] > y) !== (b[1] > y) && x < (b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0]) ich = !ich; });
      if (!ich || uzoq.some(q => Math.hypot(q[0]-x, q[1]-y) < q[2])) continue; k++; const h = 6+r()*7, e = 2+r()*2.4, t = .8+r()*.35; this.aylan(x, y, [[e, 1.2], [e*.8, h*.55], [.01, h]], [.20*t, .42*t, .30*t], 5); }
    return this;
  }
  /* Haykal uchun: ellipsoid va ikki nuqta orasidagi konus */
  shar(x, y, z, a, b, c, r, S = 14) { const H = 8, P = (i, j) => { const t = i/S*6.28318, u = -1.5708+j/H*3.14159; return this.n(x+a*Math.cos(u)*Math.cos(t), y+b*Math.cos(u)*Math.sin(t), z+c*Math.sin(u)); }; for (let i = 0; i < S; i++) for (let j = 0; j < H; j++) this.tort(P(i, j), P(i+1, j), P(i+1, j+1), P(i, j+1), r); return this; }
  nay(p, q, r0, r1, r, S = 9) { const d = [q[0]-p[0], q[1]-p[1], q[2]-p[2]], L = Math.hypot(...d), w = d.map(v => v/L), t = Math.abs(w[2]) < .9 ? [0, 0, 1] : [1, 0, 0], X = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]], m = X(t, w), l = Math.hypot(...m), u = m.map(v => v/l), v = X(w, u);
    const N = (o, k, i) => { const a = i/S*6.28318; return this.n(...[0, 1, 2].map(j => o[j]+k*(u[j]*Math.cos(a)+v[j]*Math.sin(a)))); }; for (let i = 0; i < S; i++) { this.tort(N(p, r0, i), N(p, r0, i+1), N(q, r1, i+1), N(q, r1, i), r); this.uch(N(q, r1, i), N(q, r1, i+1), this.n(...q), r); } return this; }
  ravoqlar(x0, x1, y, n, h, r) { const q = (x1-x0)/n; for (let i = 0; i < n; i++) this.quti(x0+q*(i+.5), y-.12, q*.56, .25, .3, h, r); return this; }
}
/* konturning eng uzun devori bo'yicha yo'nalgan to'rtburchak */
function orama(P) {
  let m = 0, b = 0; P.forEach((p, i) => { const q = P[(i+1)%P.length], l = Math.hypot(q[0]-p[0], q[1]-p[1]); if (l > m) { m = l; b = Math.atan2(q[1]-p[1], q[0]-p[0]); } });
  if (b > 1.5708) b -= Math.PI; if (b <= -1.5708) b += Math.PI; const c = Math.cos(b), s = Math.sin(b); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  for (const [x, y] of P) { const u = x*c + y*s, v = -x*s + y*c; x0 = Math.min(x0, u); x1 = Math.max(x1, u); y0 = Math.min(y0, v); y1 = Math.max(y1, v); }
  const u = (x0+x1)/2, v = (y0+y1)/2; return { x: u*c - v*s, y: u*s + v*c, b, w: x1-x0, d: y1-y0 };
}
const devorli = (Q, W, D, H, r, burj) => { /* kungurali qo'rg'on */
  for (const [x, y, w, d] of [[0, -D/2, W, 4], [0, D/2, W, 4], [-W/2, 0, 4, D], [W/2, 0, 4, D]]) Q.quti(x, y, w, d, 0, H, r);
  for (let i = -W/2+3; i < W/2; i += 5) for (const y of [-D/2, D/2]) Q.quti(i, y, 2.4, 3, H, 1.8, r);
  for (let i = -D/2+3; i < D/2; i += 5) for (const x of [-W/2, W/2]) Q.quti(x, i, 3, 2.4, H, 1.8, r);
  for (const x of [-W/2, W/2]) for (const y of [-D/2, D/2]) Q.aylan(x, y, [[burj*1.15, 0], [burj, H+3], [burj*1.1, H+3.2], [.01, H+3.2]], r, 14);
};

/* Vayrona: tasodifiy balandlikdagi devor bo'laklari va uyum. Har safar bir xil chiqadi */
const uyum = (Q, x0, y0, w, d, n, h, r, urug = 7) => { let u = urug; const q = () => (u = u*16807 % 2147483647) / 2147483647; for (let i = 0; i < 6; i++) q();
  for (let i = 0; i < n; i++) { const a = 1+q()*w*.07, b = 1+q()*d*.16, t = .75+q()*.4; Q.quti(x0+(q()-.5)*w, y0+(q()-.5)*d, a+1, b+.6, 0, .4+q()*q()*h, r.map(v => v*t)); } return Q; };
const singan = (Q, x0, x1, y, e, h, r, n) => { const w = (x1-x0)/n; for (let i = 0; i < n; i++) { const t = Math.abs(Math.sin(i*2.7+x0)*Math.cos(i*1.3)); Q.quti(x0+w*(i+.5), y, w+.05, e, 0, .8+h*t*t, r); } return Q; };
export const MODEL = {
  ark(iz, x, y) { const Q = new Quruvchi(x, y, .06); devorli(Q, 170, 140, 12, G, 7); Q.peshtoq(0, -70, 20, 9, 19, G, FIR); for (const s of [-1, 1]) Q.aylan(s*13, -70, [[5.4, 0], [4.6, 20], [5, 20.3], [.01, 20.3]], G, 14); Q.quti(-20, 18, 52, 30, 0, 9, G).quti(34, 10, 28, 44, 0, 7, G).gumbaz(-20, 18, 9, 9, 9, FIR); return Q.V; },
  qala(iz, x, y) { const Q = new Quruvchi(x, y, .2); devorli(Q, 120, 120, 10.5, GISHT, 7); Q.quti(-26, 14, 14, 60, 0, 6, G).quti(22, 26, 48, 13, 0, 6, G).quti(22, -8, 48, 13, 0, 6, G); return Q.V; },
  qalaXaroba(iz, x, y) { const Q = new Quruvchi(x, y, .2), W = 120; Q.quti(0, W/2, W, 4, 0, 10.5, GISHT).quti(-W/2, 0, 4, W, 0, 10.5, GISHT).quti(W/2, 0, 4, W, 0, 10.5, GISHT);
    for (const [a, b] of [[-W/2, W/2], [W/2, W/2]]) Q.aylan(a, b, [[8, 0], [7, 13.5], [.01, 13.6]], GISHT, 14); singan(Q, -W/2, W/2, -W/2, 4, 9, GISHT, 34); uyum(Q, 0, -W/2-3, W, 14, 90, 3, GISHT); uyum(Q, -26, 14, 14, 60, 40, 5, G, 5); uyum(Q, 22, 26, 48, 13, 40, 5, G, 9); uyum(Q, 22, -8, 48, 13, 40, 5, G, 3); return Q.V; },
  jome(iz) {
    const Q = new Quruvchi(), m = orama(iz['jome-madrasa']); Q.kontur(iz['jome-madrasa'], 0, 7.5, G, OQ).joy(m.x, m.y, m.b); const f = -m.d/2;
    Q.ravoqlar(-m.w/2+1, -10, f, 11, 4.6, QORA).ravoqlar(10, m.w/2-1, f, 11, 4.6, QORA).quti(0, f-.3, m.w, .7, 6.4, .9, FIR);
    Q.peshtoq(0, f-1, 19, 10, 19, G, KOK); for (const s of [-1, 1]) { Q.aylan(s*8.7, f-4.6, [[1.35, 0], [1.1, 24], [1.7, 24.3], [1.3, 25], [1.2, 28]], [G, FIR, OQ, KOK], 12).gumbaz(s*8.7, f-4.6, 1.5, 28, 2.2, FIR); }
    for (const s of [-1, 1]) Q.gumbaz(s*(m.w/2-7), 0, 3.4, 7.5, 3.6, G); for (let i = -4; i <= 4; i++) if (Math.abs(i) > 1) Q.gumbaz(i*11.5, .6, 2.5, 7.5, 2.1, G);
    const M = orama(iz['jome-masjid']); Q.kontur(iz['jome-masjid'], 0, 7, [.72, .60, .44], [.50, .45, .38]).joy(M.x, M.y, M.b);
    for (let i = 0; i < 13; i++) Q.quti(-M.w/2+3+i*(M.w-6)/12, -M.d/2-3.4, .8, .8, 0, 6.6, OQ); Q.quti(0, -M.d/2-2, M.w, 5, 6.6, .8, YASHIL);
    for (const k of ['jome-qanot1', 'jome-qanot2']) Q.kontur(iz[k], 0, 5.5, G, OQ);
    const [x, y] = metr(40.78825, 72.34466); Q.joy(x, y, 0).aylan(0, 0, [[4.2, 0], [4, 1.5], [2.8, 20], [2.9, 21.6], [3.4, 22.2], [2.5, 22.4], [2.4, 26.6], [3.5, 27.4], [2.9, 28]], [G, G, KOK, OQ, G, FIR, G, G], 24).gumbaz(0, 0, 2.7, 28, 3.6, KOK); return Q.V;
  },
  devonaboy(iz) {
    const P = iz.devonaboy, Q = new Quruvchi(); Q.kontur(P, 0, 9.5, OQ, [.62, .56, .46]); Q.joy(-1297.5, 1470, 0).peshtoq(0, -2, 22, 9, 21, G, KOK);
    for (const s of [-1, 1]) { Q.aylan(s*17, -1, [[3.3, 0], [2.7, 19], [3.5, 20], [2.4, 20.3], [2.3, 25.5], [3.2, 26.2], [2.2, 26.6], [2.1, 29]], [G, OQ, G, FIR, OQ, G, KOK], 20).gumbaz(s*17, -1, 2.4, 29, 3.6, FIR); }
    Q.aylan(0, 42, [[12.5, 9.5], [12.5, 15.5]], KOK, 28).gumbaz(0, 42, 13, 15.5, 12, FIR); for (const [a, b] of [[-20, 25], [20, 25], [-20, 58], [20, 58]]) Q.gumbaz(a, b, 4.4, 9.5, 4.6, FIR); return Q.V;
  },
  adu(iz) {
    const P = iz.adu, Q = new Quruvchi(), m = orama(P); Q.kontur(P, 0, 4, GISHT).kontur(P, 4, 15.5, SARIQ, [.55, .30, .25]); Q.joy(m.x, m.y, m.b); const f = -m.d/2, X = 30;
    for (let q = 0; q < 5; q++) for (const y of [f-.1, m.d/2+.1]) for (let i = 0; i < 23; i++) { const x = -m.w/2+4+i*(m.w-8)/22; if (y < 0 && Math.abs(x-X) < 14) continue; Q.quti(x, y, 3.9, .25, 1.3+q*3.8, 1.9, OYNA); }
    Q.quti(X, f-1.5, 25, 5, 0, 18, OYNA).quti(X, f-3.5, 28, 9, 17.6, 2, OQ); for (let i = 0; i < 6; i++) Q.aylan(X-12.4+i*4.96, f-7, [[.95, .6], [.8, 17.6]], OQ, 12); Q.quti(X, f-6, 32, 9, 0, .7, OQ);
    const a = f-8.2, b = f+4, z = 19.6, A = [X-14.5, a], B = [X+14.5, a]; Q.uch(Q.n(...A, z), Q.n(...B, z), Q.n(X, a, z+4.6), OQ);
    Q.tort(Q.n(...A, z), Q.n(X, a, z+4.6), Q.n(X, b, z+4.6), Q.n(A[0], b, z), GISHT); Q.tort(Q.n(X, a, z+4.6), Q.n(...B, z), Q.n(B[0], b, z), Q.n(X, b, z+4.6), GISHT); return Q.V;
  },
  cherkov(iz) { const Q = new Quruvchi(), P = iz.cherkov, m = orama(P); Q.kontur(P, 0, 9, GISHT, [.45, .30, .27]).joy(m.x, m.y, m.b); return Q.quti(0, 0, m.w*.42, m.d*.5, 9, 4, GISHT, [.35, .45, .42]).V; },
  vokzal(iz) { /* 2024-yilgi suratdan: ravoqli baland kirish, chapda keng qanot, o'ngda pastrog'i */
    const Q = new Quruvchi(), P = iz.vokzal, m = orama(P); Q.kontur(P, 0, 7, OQ, [.52, .50, .48]).joy(m.x, m.y, m.b); const f = -m.d/2, T = [.90, .82, .72];
    Q.quti(-24, 0, 46, m.d+3, 0, 11.4, T, [.55, .52, .48]).quti(-25, -.6, 50, m.d+6, 11.4, 2.2, T); Q.quti(-25, f-1.6, 43, .4, 7.4, 3.4, KOKOYNA); for (const x of [-39, -28, -17]) Q.ravoq(x, f-1.7, 8, .8, 6, KOKOYNA, .42);
    Q.quti(9, -1.5, 20, m.d+7, 0, 17.5, T, [.55, .52, .48]).quti(9, -1.5, 21, m.d+8, 17.5, 1, OQ2).quti(9, f-5.1, 15, .3, 12.6, 4, KOK).ravoq(9, f-5.35, 13, .6, 13, KOKOYNA, .3);
    Q.quti(33, 0, 27, m.d+2, 0, 8.6, T, [.55, .52, .48]).quti(33.5, -.4, 29, m.d+4, 8.6, 1.6, T).quti(33, f-1.1, 24, .3, 5.8, 2.4, KOKOYNA); for (const x of [25, 33, 41]) Q.ravoq(x, f-1.2, 6, .6, 4.6, KOKOYNA, .42);
    return Q.quti(-4, f-5, 88, 9, 0, .7, GISHT).V;
  },
  vokzalXaroba(iz) { const Q = new Quruvchi(), m = orama(iz.vokzal), T = .698; Q.joy(m.x, m.y, m.b); singan(Q, -31, 31, -6.5, .9, 5, OQ, 26); singan(Q, -31, 31, 6.5, .9, 3.6, OQ, 26); uyum(Q, 0, 0, 62, 13, 130, 2.6, [.74, .66, .55]); uyum(Q, 0, 0, 58, 12, 26, 3.4, EMAN, 5);
    Q.aylan(46, 4, [[3.4, 0], [3, 11]], GISHT, 14); for (let k = 0; k < 14; k++) { const a = k/14*6.28318, b = (k+1)/14*6.28318, P = (t, r, z) => Q.n(46+1.6+r*Math.cos(t)+(z-11)*.34, 4+r*Math.sin(t), z-r*Math.cos(t)*.34); Q.tort(P(a, 4.2, 11.4), P(b, 4.2, 11.4), P(b, 4.2, 16), P(a, 4.2, 16), EMAN); Q.uch(P(a, 4.7, 16), P(b, 4.7, 16), P(0, 0, 18.6), TOQ); }
    [[-545, -1262, .5], [-520, -1240, -.3], [-492, -1262, 1.1], [-455, -1196, .25], [-428, -1204, -.6], [-404, -1160, .9]].forEach(([x, y, b], k) => Q.joy(x, y, T+b).quti(0, 0, 11, 2.9, k%2 ? 0 : .7, k%2 ? 2.4 : 2.9, k%3 ? [.55, .24, .18] : TOQ, k%2 ? TOQ : [.42, .4, .4])); return Q.V; },
  vokzalEski(iz) { const Q = new Quruvchi(), m = orama(iz.vokzal); Q.joy(m.x, m.y, m.b).quti(0, 0, 62, 13, 0, 5.5, OQ).quti(0, 0, 16, 16, 0, 8, OQ); return Q.V; },
  kutubxonaEski(iz) { return new Quruvchi().kontur(iz.kutubxona, 0, 11, OQ, [.60, .56, .50]).V; },
  boburbogEski(iz) { return new Quruvchi().daraxt(iz['bobur-park'], 600, []).V; },
  muzey(iz) { /* gov.uz surati va Commons'dagi panno suratidan: g'isht devor, uch ravoqli kirish, ikki bo'rtma tasvir */
    const Q = new Quruvchi(), P = iz.muzey, m = orama(P), D = [.90, .80, .70], PN = [.52, .56, .58]; Q.kontur(P, 0, 1.4, [.62, .36, .36]).kontur(P, 1.4, 9, D, [.60, .56, .50]).joy(m.x, m.y, m.b); const f = -m.d/2;
    Q.quti(0, f-.15, m.w, .3, 9, .7, KOK).quti(-7, f-.5, 17, 1, 0, 8, OQ2).quti(-7, f-1.05, 15.4, .15, 5.6, 1.7, KOK); for (const x of [-12, -7, -2]) Q.ravoq(x, f-1.2, 4.2, .6, 5.8, TOQ);
    Q.quti(-21.5, f-.3, 8, .5, 2.6, 6.4, PN).quti(11, f-.3, 15, .5, 2.6, 6.2, PN); let u = 5; const r = () => (u = u*16807 % 2147483647) / 2147483647;
    for (const [a, b] of [[-25, -18], [4.2, 18]]) for (let x = a; x < b; x += 1.05) { const z = 2.9+r()*2.4; Q.quti(x, f-.7, .55+r()*.4, .5, z, 1.8+r()*1.6, r() > .5 ? [.68, .60, .50] : [.60, .68, .72]); }
    return Q.quti(24, f-.9, 4.5, 1.8, 4.2, 5.6, OQ2).V;
  },
  teatr(iz) { /* 2023-yilgi suratdan: ikki yon ustunxona, o'rtada to'rt oq ustun, tepasida yozuvli attik. Old tomoni sharqqa, xiyobonga: surat 18:41 da olingan, quyosh bino ortida */
    const Q = new Quruvchi(), P = iz.teatr, S = [.95, .80, .46]; Q.kontur(P, 0, 9.6, S, [.60, .56, .50]).kontur(P, 9.6, .6, OQ2, [.60, .56, .50]).joy(-681.6, 921.25, 1.5708); const f = -30.6;
    Q.quti(0, 12, 20, 18, 9.6, 5.5, S, [.60, .56, .50]);
    for (const k of [-1, 1]) Q.quti(k*9.3, f-.6, 5, 3.6, 0, 8.4, OQ2).quti(k*9.3, f-2.5, 2.7, .3, 1.4, 6, S).quti(k*9.3, f-.6, 6, 4.6, 8.4, 1.7, OQ2);
    for (let i = 0; i < 5; i++) { const x = -5.8+i*2.9; if (i && i < 4) Q.ravoq(x, f-.05, 1.9, .7, 2.8, EMAN, .3); else Q.quti(x, f-.05, 1.5, .1, 1.2, 1.7, TOQ); Q.quti(x, f-.05, 1.7, .1, 4.7, 1.8, TOQ); }
    for (const x of [-4.35, -1.45, 1.45, 4.35]) Q.aylan(x, f-2, [[.62, .5], [.5, 1], [.44, 6.6], [.75, 7.3]], OQ2, 12);
    Q.quti(0, f-1, 15.4, 3, 7.3, 1.1, OQ2).quti(0, f-.8, 16.4, 3.4, 8.4, 3.6, S).quti(0, f-2.6, 13.4, .3, 9, 2, OQ2).quti(0, f-.6, 18.4, 4.6, 12, .9, OQ2);
    return Q.quti(0, f-3, 24.6, 6, 0, .5, GISHT).V;
  },
  kutubxona(iz) { /* president.uz suratidan (2021): oq devor, sakkiz ravoqli deraza, o'rtada baland kirish */
    const Q = new Quruvchi(); Q.kontur(iz.kutubxona, 0, 12.6, OQ2, [.60, .58, .55]).kontur(iz.kutubxona, 12.6, .5, TOQ).joy(-707.3, 1035.6, 1.5708); const f = -14.75, W = 41.4;
    Q.quti(0, f-.1, W, .3, 0, 1.2, TOQ).quti(0, 0, W+1.6, 31, 13.1, 1.1, OQ2, [.60, .58, .55]).quti(0, f-.2, 34, .3, 1.2, 3.2, [.36, .38, .44]).quti(0, f-.2, 34, .3, 11.8, .5, TOQ);
    for (const k of [-1, 1]) { for (let i = 0; i < 4; i++) { const x = k*(5.9+i*3.4); Q.ravoq(x, f-.3, 2.3, 4.7, 6.6, [.30, .20, .17]).quti(x, f-.4, 1.9, .1, 1.9, 1.6, [.42, .27, .18]); } Q.quti(k*18.8, f-.2, 1.9, .3, 2, 9.6, [.62, .64, .68]); }
    Q.quti(0, f-.8, 8.6, 1.8, 0, 15.4, OQ2).quti(0, f-1.75, 6.6, .2, 5.4, 6.8, [.17, .15, .20]).quti(0, f-1.75, 6, .2, 12.9, 1.4, SARIQ).quti(0, f-1.75, 6.6, .2, .3, 3.6, TOQ).quti(0, f-4.6, 13, 7.6, 4.2, .9, OQ2);
    for (const x of [-5, 5]) Q.quti(x, f-7.4, 1, 1, 0, 4.2, OQ2); return Q.V;
  },
  boburuy(iz) { /* hovlili madrasa: faqat xaritadagi tashqi va ichki kontur, bezaksiz */
    const Q = new Quruvchi(), P = iz['bobur-uy'], I = [[-1144, 1365], [-1143.3, 1382], [-1124.9, 1387.9], [-1104.9, 1377.6], [-1113.4, 1353.4], [-1131, 1348.2]], devor = (K, z, h, r) => K.forEach((p, i) => { const q = K[(i+1)%K.length]; Q.tort([...p, z], [...q, z], [...q, z+h], [...p, z+h], r); });
    devor(P, 0, 5.2, G); devor([...I].reverse(), 0, 5.2, [.70, .56, .38]); /* tom: ikki kontur orasidagi halqa */
    const B = p => { const a = Math.atan2(p[1]-1368, p[0]+1125); return a; }, N = 72, kes = (K, a) => { const c = Math.cos(a), s = Math.sin(a); let m = 0; K.forEach((p, i) => { const q = K[(i+1)%K.length], ax = p[0]+1125, ay = p[1]-1368, dx = q[0]-p[0], dy = q[1]-p[1], d = c*dy-s*dx; if (Math.abs(d) < 1e-9) return; const t = (ax*dy-ay*dx)/d, u = (ax*s-ay*c)/d; if (t > 0 && u >= -.001 && u <= 1.001) m = Math.max(m, t); }); return [-1125+m*c, 1368+m*s, 5.2]; };
    const A = [...Array.from({ length: N }, (_, i) => -Math.PI+i/N*6.28318), ...P.map(B), ...I.map(B)].sort((a, b) => a-b);
    A.forEach((a, i) => { const b = i+1 < A.length ? A[i+1] : A[0]+6.28318; Q.tort(kes(I, a), kes(P, a), kes(P, b), kes(I, b), OQ); }); return Q.V;
  },
  bog(iz, x, y) { /* 2023-yilgi suratlardan: oq ustunli gumbazli ayvon va amfiteatr; bog' ichidagi o'rni shartli */
    const Q = new Quruvchi(x, y, 0); Q.quti(0, 0, 25, 25, 0, 1, OQ2); for (const a of [-10, -7.6, 7.6, 10]) for (const b of [-10, -7.6, 7.6, 10]) Q.aylan(a, b, [[.75, 1], [.55, 1.8], [.5, 8.6], [.9, 9.4]], OQ2, 10);
    Q.quti(0, 0, 23, 23, 9.4, 2.4, OQ2).quti(0, 0, 25, 25, 11.8, .7, OQ2).aylan(0, 0, [[8.4, 12.5], [8.4, 14], [7.8, 14.2]], OQ2, 28).qovurga(0, 0, 7.7, 14.2, 8, FERUZA);
    Q.joy(x-60, y+70, .5); for (let i = 0; i < 16; i++) { const a = i/16*Math.PI, b = (i+1)/16*Math.PI, p = (t, r, d) => Q.n(r*Math.cos(t), d, r*.86*Math.sin(t)); Q.tort(p(a, 17, -9), p(b, 17, -9), p(b, 14, 9), p(a, 14, 9), FERUZA); Q.tort(p(a, 17, -9.1), p(b, 17, -9.1), p(b, 15.4, -9.1), p(a, 15.4, -9.1), OQ2); }
    Q.quti(0, -3, 28, 12, 0, 1.2, OQ2).quti(0, 4, 13, .6, 1.2, 8, OYNA); return Q.daraxt(iz['navoiy-park'], 230, [[x, y, 30], [x-60, y+70, 32], [-340, 1067, 24], [-352, 1034, 20]]).V;
  },
  boburbog(iz, x, y) { /* suratdan: moviy qovurg'ali gumbazli muzey; tepada ramziy qabr; osma yo'l chizig'i xaritadan */
    const Q = new Quruvchi(), P = iz['bog-muzey'], m = orama(P), T = [.92, .87, .78]; Q.kontur(P, 0, 9.6, T, FIR).joy(m.x, m.y, m.b);
    for (let k = 0; k < 4; k++) { Q.joy(m.x, m.y, m.b+k*1.5708); const f = -(k%2 ? m.w : m.d)/2; Q.quti(0, f-.5, 7, 1.2, 0, 10.6, T).ravoq(0, f-1.15, 3.6, .8, 7.6, TOQ).quti(0, f-1.15, 5.4, .1, 8.9, 1, KOK); for (const s of [-1, 1]) for (const a of [5, 7.7]) Q.ravoq(s*a, f-.08, 1.7, .8, 6.4, TOQ); }
    Q.aylan(0, 0, [[7, 9.6], [7, 11]], T, 30).qovurga(0, 0, 7, 11, 9.4, FERUZA, 24);
    const [a, b] = metr(40.72083, 72.43847); Q.joy(a, b, m.b).quti(0, 0, 9, 9, 0, 1, OQ2); for (const u of [-3.4, 3.4]) for (const v of [-3.4, 3.4]) Q.quti(u, v, 1.4, 1.4, 1, 5.4, OQ2); Q.quti(0, 0, 8.6, 8.6, 6.4, 1, OQ2).qovurga(0, 0, 3.7, 7.4, 4.2, FERUZA, 14);
    const O = iz['osma-yol'], K = [[.86, .26, .22], [.95, .74, .20], [.22, .48, .80]]; let n = 0;
    for (let i = 0; i < O.length; i++) { const [px, py] = O[i], q = O[i+1]; Q.joy(px, py, 0).aylan(0, 0, [[.8, 0], [.5, 15]], OYNA, 8).quti(0, 0, 8, .6, 14.6, .6, OYNA); if (!q) break;
      const L = Math.hypot(q[0]-px, q[1]-py); Q.joy((px+q[0])/2, (py+q[1])/2, Math.atan2(q[1]-py, q[0]-px)).quti(0, -3, L, .3, 14.6, .3, OYNA).quti(0, 3, L, .3, 14.6, .3, OYNA);
      for (let t = -L/2+12; t < L/2-5; t += 28) for (const s of [-3, 3]) Q.quti(t+(s > 0 ? 14 : 0), s, .2, .2, 12.4, 2.3, OYNA).quti(t+(s > 0 ? 14 : 0), s, 1.7, 1.7, 9.6, 2.8, K[n++%3]); }
    return Q.daraxt(iz['bobur-park'], 600, [[m.x, m.y, 24], [a, b, 14]]).V;
  },
  boburHaykal(iz, x, y) { /* 2023-yilgi suratdan: otliq bronza, baland granit postament. Qaragan tomoni shartli */
    const Q = new Quruvchi(x, y, 2.4), B = BRONZA; Q.quti(0, 0, 30, 24, 0, .3, [.55, .42, .38]).quti(0, 0, 17, 13, .3, .5, GRANIT).quti(0, 0, 14, 10, .8, .5, GRANIT).quti(0, 0, 6.6, 3.8, 1.3, 6.2, GRANIT, [.52, .30, .26]).quti(0, 0, 7.2, 4.4, 7.5, .5, [.40, .21, .19]);
    Q.shar(0, 0, 10.9, 2.1, .85, 1, B).nay([-1.6, 0, 11.3], [-2.9, 0, 13], .72, .42, B).nay([-2.7, 0, 13.2], [-3.8, 0, 12.3], .42, .24, B).nay([1.9, 0, 11.2], [3, 0, 9.4], .34, .1, B);
    for (const [a, b, c, d, e] of [[-1.4, .5, -1.5, 8, 9.4], [1.4, .5, 1.7, 8, 9.3], [1.4, -.5, 1.1, 8, 9.3]]) Q.nay([a, b, 10.6], [(a+c)/2+.2, b, e], .42, .24, B).nay([(a+c)/2+.2, b, e], [c, b, d], .24, .17, B); Q.nay([-1.5, -.5, 10.6], [-2.9, -.5, 10.2], .4, .24, B).nay([-2.9, -.5, 10.2], [-2.7, -.5, 9.1], .24, .17, B);
    Q.nay([.1, 0, 11.5], [-.1, 0, 13.7], .75, .55, B).nay([.4, 0, 13.6], [1.5, 0, 11.4], .5, .95, B).shar(-.15, 0, 14.4, .42, .4, .5, B).nay([-.15, 0, 14.6], [-.1, 0, 15.3], .55, .12, B); for (const s of [-1, 1]) Q.nay([-.1, s*.6, 13.4], [-1.4, s*.35, 12.5], .22, .16, B).nay([0, s*.7, 11.5], [-.5, s*1, 9.7], .36, .2, B); return Q.V;
  },
  navoiyHaykal(iz, x, y) { /* 2023-yilgi suratdan: aso ushlagan tik qomat, yumaloq granit postament */
    const Q = new Quruvchi(x, y, .3), B = BRONZA; Q.aylan(0, 0, [[9, 0], [9, .3], [6, .3], [6, .7], [.01, .7]], [.55, .42, .38], 32).aylan(0, 0, [[2.1, .7], [2, 4.2], [.01, 4.2]], GRANIT, 28).quti(0, 0, 2.4, 1.9, 4.2, .25, B);
    Q.aylan(0, 0, [[1.05, 4.45], [.9, 6], [.78, 7.6], [1.05, 8.9], [.55, 9.4], [.01, 9.5]], B, 16).shar(0, -.05, 9.95, .4, .42, .52, B).aylan(0, 0, [[.5, 10.1], [.58, 10.35], [.4, 10.7], [.01, 10.8]], B, 14).nay([-.95, -.1, 8.8], [-1.25, -.5, 7.6], .28, .2, B).nay([-1.25, -.5, 7.6], [-1.3, -.8, 8.6], .2, .16, B).nay([-1.3, -.8, 4.5], [-1.3, -.8, 9.8], .07, .07, B, 6).nay([.95, -.1, 8.8], [1.25, -.2, 7.5], .28, .2, B).nay([1.25, -.2, 7.5], [.8, -.8, 7], .2, .16, B); return Q.V;
  },
  onaHaykal(iz, x, y) { /* 2023-yilgi suratdan: o'tirgan ona, oldida olov joyi. Ustunlar o'rni shartli */
    const Q = new Quruvchi(x, y, 0), B = [.27, .27, .26]; Q.quti(0, -4, 26, 22, 0, .25, [.62, .40, .36]).quti(0, 0, 9, 7, .25, .35, GRANIT).quti(0, 0, 7.6, 5.6, .6, .35, GRANIT).quti(0, 0, 5.2, 3.6, .95, 2, GRANIT).quti(0, 0, 4.4, 3, 2.95, .3, B);
    Q.shar(0, .1, 3.9, 1.8, 1.35, .95, B).nay([0, .2, 3.8], [0, .1, 6.4], 1.35, .85, B, 14).shar(0, .1, 6.3, 1, .75, .6, B).shar(0, 0, 7.2, .55, .6, .72, B).nay([-.9, -.2, 3.5], [-1, -1, 5.1], .55, .45, B).nay([-1, -1, 5.1], [-1.1, -1.3, 3.4], .45, .35, B).nay([.9, -.2, 6], [1.4, -.8, 4.6], .4, .3, B).nay([1.4, -.8, 4.6], [.9, -1.4, 4.1], .3, .2, B);
    Q.aylan(-2.5, -8, [[1.9, .25], [1.9, .6], [.5, 1.2], [.01, 1.2]], [.36, .30, .27], 10).aylan(-2.5, -8, [[.28, 1.2], [.34, 1.6], [.01, 2.5]], [1, .62, .2], 8); for (const u of [-9, -3.4, 3.4, 9]) Q.quti(u, 9, 1.5, 1.5, 0, 13, OQ2); return Q.quti(0, 9, 21, 2.2, 13, 1.2, OQ2).V;
  },
  gumbaz(iz) { /* 2024-yilgi suratdan: koshinli peshtoq, uch oltinrang gumbaz. Old tomoni janubga: soya va GPS shuni ko'rsatadi */
    const Q = new Quruvchi(), T = [.84, .74, .55]; Q.kontur(iz.gumbaz, 0, 7.6, T, [.60, .54, .44]).kontur(iz.gumbaz, 7.6, .6, OQ).joy(-2005.5, 3070, .09);
    Q.peshtoq(0, -1, 11.5, 6, 13.5, T, KOK).quti(0, -4.15, 9.6, .15, 12, 1.2, KOKOYNA); for (const s of [-1, 1]) for (const z of [4.2, 8.4]) Q.ravoq(s*4.4, -4.1, 1.2, z, 3, KOK); Q.quti(0, 0, 5.6, .6, 0, 4.6, EMAN);
    for (const [a, b, r, h] of [[0, 9, 4.4, 3.4], [-9.4, 7, 3, 2.4], [9.4, 7, 3, 2.4]]) Q.aylan(a, b, [[r, 7.6], [r, 7.6+h]], KOKOYNA, 24).gumbaz(a, b, r*1.03, 7.6+h, r*1.15, OLTIN); return Q.V;
  },
  chinor(iz) { /* 2022-yilgi suratdan: baland peshtoq va ikki guldasta; old tomoni chamalangan */
    const Q = new Quruvchi(), T = [.74, .70, .62]; Q.kontur(iz.chinor, 0, 6.6, T, [.52, .50, .46]).joy(-721.7, 1707.8, 1.513); const f = -22.6; Q.peshtoq(0, f, 12, 6, 17, T, FIR); for (const s of [-1, 1]) Q.aylan(s*5.7, f-1.5, [[1, 0], [.9, 18.6], [1.3, 19], [.85, 19.3], [.8, 21.4], [1.1, 21.8]], [T, OQ, T, FIR, OQ], 12).gumbaz(s*5.7, f-1.5, .95, 21.8, 1.5, FIR);
    for (const s of [-1, 1]) Q.ravoqlar(s < 0 ? -14.5 : 6.5, s < 0 ? -6.5 : 14.5, f, 3, 4.4, TOQ); return Q.aylan(0, -4, [[6.4, 6.6], [6.4, 8.6]], T, 28).gumbaz(0, -4, 6.6, 8.6, 6, [.45, .55, .55]).V;
  },
  xonaqo(iz) { const Q = new Quruvchi(), m = orama(iz.xonaqo); Q.kontur(iz.xonaqo, 0, 5.4, G, OQ).joy(m.x, m.y, m.b); for (let i = 0; i < 7; i++) Q.quti(-m.w/2+1.6+i*(m.w-3.2)/6, -m.d/2-3.6, .5, .5, 0, 5, EMAN); return Q.quti(0, -m.d/2-2, m.w, 5, 5, .5, EMAN).V; },
  yorkentli(iz, x, y) { /* 2024-yilgi suratdan: g'ishtin darvoza, yog'och soyabon. Qabriston chegarasi xaritadan */
    const Q = new Quruvchi(x, y, -1.107), T = [.80, .72, .56]; Q.quti(-4.3, 0, 4.4, 2.4, 0, 6, T).quti(4.3, 0, 4.4, 2.4, 0, 6, T).quti(0, 0, 4.4, 2.4, 3.9, 2.1, T).quti(0, .2, 4, .5, 0, 3.9, EMAN).quti(0, -1.25, 3.6, .1, 4.6, .8, KOKOYNA);
    for (const s of [-1, 1]) Q.aylan(s*3, -1.3, [[.62, 0], [.55, 6]], T, 12).quti(s*12, .6, 11, .6, 0, 3.4, T); Q.quti(0, -1.2, 13.6, 5.4, 6, .7, EMAN, [.45, .40, .36]); return Q.daraxt(iz.yorkent, 130, [[x, y, 13]]).V;
  },
  arena(iz) { /* konturi xaritadan, old tomoni 2022-yilgi suratdan; qaragan tomoni va minora o'rni chamalangan */
    const Q = new Quruvchi(), P = iz.arena, y = P.reduce((s, p, i) => { const q = P[(i+1)%P.length]; return s+p[0]*q[1]-q[0]*p[1]; }, 0), O = y < 0 ? [...P].reverse() : P, X = -2261.8, Y = 4348.7, K = (p, k, z) => [X+(p[0]-X)*k, Y+(p[1]-Y)*k, z], S = [.80, .82, .84], J = [[.16, .44, .72], [.90, .92, .93], [.16, .55, .42]];
    O.forEach((p, i) => { const q = O[(i+1)%O.length], b = (a, u, c, v, r) => Q.tort(K(p, a, u), K(q, a, u), K(q, c, v), K(p, c, v), r); b(1, 0, 1, 3.6, TOQ); b(1, 3.6, 1.015, 9.5, OQ2); b(1.015, 9.5, 1, 13, S); b(1, 13, .96, 14, S); b(.96, 14, .80, 12.6, OQ2); b(.80, 12.6, .80, 11.6, S); for (let k = 0; k < 3; k++) b(.90-k*.1, 11-k*3.2, .80-k*.1, 7.8-k*3.2, J[k]); });
    Q.joy(X, Y, 1.956).quti(0, 0, 122, 76, 0, .35, [.55, .30, .24]).quti(0, 0, 105, 66, .35, .1, [.22, .52, .26]); const f = -73.6, F = (a, b, c, d, r) => Q.tort(Q.n(a, f, 3.4), Q.n(b, f, 3.4), Q.n(d, f-1, 12.4), Q.n(c, f-1, 12.4), r);
    F(-6.5, 6.5, -11, 11, OQ2); for (const [a, b, c, d] of [[-6.6, -5.2, -11.2, -9], [-.7, .7, -1, 1], [5.2, 6.6, 9, 11.2]]) Q.tort(Q.n(a, f-.15, 3.4), Q.n(b, f-.15, 3.4), Q.n(d, f-1.2, 12.4), Q.n(c, f-1.2, 12.4), TOQ);
    Q.quti(0, f-.6, 13, 2.4, 0, 3.4, OQ2).quti(0, f-1.9, 5, .2, 0, 2.8, TOQ); return Q.aylan(0, -56, [[2.6, 0], [2.4, 20], [4.6, 21.5], [4.6, 23.6], [1.7, 23.8], [1.7, 32], [3, 33], [6, 39], [.01, 39]], [OQ2, OQ2, OQ2, S, OLTIN, OQ2, S, S], 22).V;
  },
  hamkor(iz) { /* 2019-yilgi suratdan: feruza ustunlar, oltinrang oynali yumaloq minora. Fasadi janubi-g'arbga, Bobur shohko'chasiga */
    const Q = new Quruvchi(), P = iz.hamkor, m = orama(P), W = [.95, .96, .96], T = [.62, .62, .60]; Q.kontur(P, 0, 9.6, W, T).kontur(P, 9.6, 1.6, ZANGOR, T).kontur(P, 11.2, .7, [.12, .42, .74], T).joy(m.x, m.y, m.b);
    for (const [a, b, n, y] of [[-36.6, -22.8, 4, -3.5], [-6.4, 36.6, 12, -3.12]]) for (let i = 0; i < n; i++) { const w = (b-a)/n, x = a+w*(i+.5); Q.quti(x-w/2, y-.13, .55, .5, 0, 9.6, ZANGOR); Q.ravoq(x, y, w*.62, 6, 3.4, OLTIN).quti(x, y, w*.46, .1, 3.2, 1.8, OLTIN).quti(x, y, w*.46, .1, .7, 1.6, TOQ); }
    Q.quti(-14.6, -1.5, 15.4, 12, 0, 16.6, ZANGOR, T).aylan(-14.6, -7.2, [[5.8, 0], [5.8, 15.4]], OLTIN, 26); for (let k = 0; k < 7; k++) { const a = -3.14159*k/6; Q.quti(-14.6+5.9*Math.cos(a), -7.2+5.9*Math.sin(a), .5, .5, 0, 15.4, ZANGOR); } Q.aylan(-14.6, -7.2, [[6.6, 15.4], [6.9, 19.6], [.01, 19.8]], T, 26).quti(-14.6, -1.5, 13, 9, 16.6, 3.8, T).quti(-14.6, -2, 4, 4, 20.4, 1.8, T).aylan(-14.6, -2, [[.18, 22.2], [.1, 31]], OQ2, 6); for (const z of [24, 26, 28]) Q.shar(-14.6, -2, z, .6, .6, .6, OQ2, 8);
    return Q.quti(16, -7, 9, 7, 4, .5, ZANGOR).quti(12, -10, .4, .4, 0, 4, ZANGOR).quti(20, -10, .4, .4, 0, 4, ZANGOR).V;
  },
  aeroport(iz) { /* 2022-yilgi suratdan: oltinrang panjara belbog', baland ravoqli derazalar, oq ustunli ayvon */
    const Q = new Quruvchi(-3614, -3927, 2.461), T = [.80, .62, .36], f = -14.7; Q.quti(0, 0, 94.4, 29.4, 0, 1.2, OQ).quti(0, 0, 93, 28.4, 1.2, 8.3, [.56, .40, .24]).quti(0, 0, 96, 31, 9.5, .6, FERUZA).quti(0, 0, 96, 31, 10.1, 3, T, [.60, .58, .54]).quti(0, 0, 96.6, 31.6, 13.1, .4, OQ);
    for (let i = 0; i < 48; i++) Q.quti(-47+i*2, f-.9, .3, .3, 10.2, 2.8, [.62, .46, .24]); for (let i = 0; i < 26; i++) { const x = -44.5+i*3.56; Q.ravoq(x, f+.35, 2.5, 1.6, 7.4, OYNA).quti(x+1.78, f+.2, .5, .7, 1.2, 8.3, T); } for (const s of [-1, 1]) for (let i = 0; i < 8; i++) Q.quti(s*46.6, -11.5+i*3.3, .2, 2.4, 1.6, 7, OYNA);
    Q.quti(8.3, f-4.6, 37.6, 9.4, 0, .6, OQ); for (let i = 0; i < 8; i++) for (const y of [f-1.4, f-8.4]) Q.quti(-9.7+i*5.14, y, .8, .8, .6, 6.8, OQ2); Q.quti(8.3, f-4.6, 38.4, 9.8, 7.4, .5, OQ2).quti(8.3, f-9, 38.4, 1, 6.6, 1.4, OQ2); for (let i = 0; i < 8; i++) Q.quti(-9.7+i*5.14, f-4.6, .5, 9.8, 7.9, .7, OQ2);
    return Q.quti(-18, f-.9, 24, .3, 14, 2, [.16, .24, .62]).V;
  }
};
