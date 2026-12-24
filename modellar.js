/* Obyekt modellari: OSM konturi + oddiy shakllar. Balandligi manbada bo'lganlari (Jome minorasi 32 m, Devonaboy minoralari 35 m, qal'a devori 10 m) aniq, qolgani shartli. */
import { metr, uchburchak } from './dvijok.js';
const G = [.86, .70, .47], OQ = [.93, .88, .78], FIR = [.16, .62, .60], KOK = [.17, .40, .66], QORA = [.12, .11, .13], GISHT = [.62, .33, .25], SARIQ = [.90, .77, .50], OYNA = [.30, .42, .50], YASHIL = [.30, .52, .38];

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

export const MODEL = {
  ark(iz, x, y) { const Q = new Quruvchi(x, y, .06); devorli(Q, 170, 140, 12, G, 7); Q.peshtoq(0, -70, 20, 9, 19, G, FIR); for (const s of [-1, 1]) Q.aylan(s*13, -70, [[5.4, 0], [4.6, 20], [5, 20.3], [.01, 20.3]], G, 14); Q.quti(-20, 18, 52, 30, 0, 9, G).quti(34, 10, 28, 44, 0, 7, G).gumbaz(-20, 18, 9, 9, 9, FIR); return Q.V; },
  qala(iz, x, y) { const Q = new Quruvchi(x, y, .2); devorli(Q, 120, 120, 10.5, GISHT, 7); Q.quti(-26, 14, 14, 60, 0, 6, G).quti(22, 26, 48, 13, 0, 6, G).quti(22, -8, 48, 13, 0, 6, G); return Q.V; },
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
  vokzal(iz) { const Q = new Quruvchi(), P = iz.vokzal, m = orama(P); Q.kontur(P, 0, 9, OQ, [.52, .50, .48]).joy(m.x, m.y, m.b); return Q.quti(0, 0, 34, m.d+5, 0, 15, SARIQ, [.55, .50, .42]).V; },
  muzey(iz) { const Q = new Quruvchi(), P = iz.muzey; Q.kontur(P, 0, 3.4, [.55, .50, .45]).kontur(P, 3.4, 8, OQ, [.60, .56, .50]); return Q.V; },
  teatr(iz) { const Q = new Quruvchi(), P = iz.teatr, m = orama(P); Q.kontur(P, 0, 12, OQ, [.60, .56, .50]).joy(m.x, m.y, m.b); return Q.quti(-4, 0, 18, m.d*.8, 12, 6, SARIQ).V; },
  kutubxona(iz) { return new Quruvchi().kontur(iz.kutubxona, 0, 11, OQ, [.60, .56, .50]).V; },
  boburuy(iz) { const Q = new Quruvchi(), P = iz['bobur-uy'], m = orama(P); Q.kontur(P, 0, 5.5, G, OQ).joy(m.x, m.y, m.b); return Q.gumbaz(0, 0, 6, 5.5, 6, FIR).V; },
  bog(iz, x, y) { const Q = new Quruvchi(x, y, 0); return Q.peshtoq(0, 0, 22, 7, 16, G, FIR).quti(-26, 0, 30, 4, 0, 8, G).quti(26, 0, 30, 4, 0, 8, G).V; }
};
