/* Tirik Andijon: yengil WebGL2 dvijok. Tashqi kutubxona yo'q.
   Birlik: metr. x sharq, y shimol, z yuqori. Markaz: 40.7745, 72.3560 */
export const LAT0 = 40.7745, LON0 = 72.3560, KX = Math.cos(LAT0 * Math.PI / 180) * 111320, KY = 111132;
export const metr = (lat, lon) => [(lon - LON0) * KX, (lat - LAT0) * KY];

/* ---------- matritsa ---------- */
function kopaytir(a, b) { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c*4+r] = a[r]*b[c*4] + a[4+r]*b[c*4+1] + a[8+r]*b[c*4+2] + a[12+r]*b[c*4+3]; return o; }
function kozMatritsa(k, w, h) {
  const cp = Math.cos(k.egik), sp = Math.sin(k.egik), sy = Math.sin(k.burchak), cy = Math.cos(k.burchak);
  const ex = k.x - sy * cp * k.uzoq, ey = k.y - cy * cp * k.uzoq, ez = sp * k.uzoq + k.z;
  const f = [sy * cp, cy * cp, -sp], s = [cy, -sy, 0], u = [s[1]*f[2] - s[2]*f[1], s[2]*f[0] - s[0]*f[2], s[0]*f[1] - s[1]*f[0]];
  const V = new Float32Array([s[0], u[0], -f[0], 0, s[1], u[1], -f[1], 0, s[2], u[2], -f[2], 0,
    -(s[0]*ex + s[1]*ey), -(u[0]*ex + u[1]*ey + u[2]*ez), f[0]*ex + f[1]*ey + f[2]*ez, 1]);
  const yaqin = Math.max(4, k.uzoq * .04), olis = 14000, F = 1 / Math.tan((w < h ? .92 : .68) / 2), n = yaqin - olis;
  const P = new Float32Array([F * h / w, 0, 0, 0, 0, F, 0, 0, -k.sx, -k.sy, (olis + yaqin) / n, -1, 0, 0, 2 * olis * yaqin / n, 0]);
  return { VP: kopaytir(P, V), koz: [ex, ey, ez] };
}

/* ---------- ko'pburchakni uchburchaklarga bo'lish (quloq kesish) ---------- */
export function uchburchak(p) {
  const n = p.length, T = []; if (n < 3) return T;
  const I = Array.from({ length: n }, (_, i) => i); let him = 0;
  const kr = (a, b, c) => (p[b][0]-p[a][0])*(p[c][1]-p[a][1]) - (p[b][1]-p[a][1])*(p[c][0]-p[a][0]);
  while (I.length > 3 && him++ < 400) {
    let topildi = false;
    for (let i = 0; i < I.length; i++) {
      const a = I[(i + I.length - 1) % I.length], b = I[i], c = I[(i + 1) % I.length];
      if (kr(a, b, c) <= 0) continue;
      let ich = false;
      for (const q of I) if (q !== a && q !== b && q !== c && kr(a, b, q) >= 0 && kr(b, c, q) >= 0 && kr(c, a, q) >= 0) { ich = true; break; }
      if (ich) continue;
      T.push(a, b, c); I.splice(i, 1); topildi = true; break;
    }
    if (!topildi) break;
  }
  for (let i = 1; i < I.length - 1; i++) T.push(I[0], I[i], I[i+1]);
  return T;
}

/* ---------- shaderlar ---------- */
const BOSH = `#version 300 es
precision highp float;
uniform vec3 u_osmon, u_koz; uniform float u_tuman;
/* shahar markazi, Bobur bog'i, Bobur Arena yoki aeroportgacha masofa: chetlar shunga qarab so'nadi */
float chet(vec2 p){ return min(min(length(p-vec2(-300.,300.)),length(p-vec2(6850.,-6700.))+1150.),min(length(p-vec2(-2150.,3800.)),length(p-vec2(-3614.,-3927.)))+1150.); }
vec3 tumanla(vec3 c, vec3 p){ float d=length(p-u_koz); return mix(c,u_osmon,1.-exp(-pow(d*u_tuman,1.7))); }
`;
const SH = {
  shahar: [`#version 300 es
precision highp float;
layout(location=0) in vec2 a_xy; layout(location=1) in vec2 a_zu;
uniform mat4 u_vp; uniform vec2 u_bosh; uniform float u_ochiq, u_vaqt, u_silkin;
out vec3 v_p; out float v_osish, v_urug, v_tepa;
void main(){ vec2 xy=a_xy*.25+u_bosh; float urug=a_zu.y/255.;
  float d=min(distance(xy,vec2(-1000.,1550.))/4600.,1.);
  float t=clamp((u_ochiq*1.9-d-urug*.18)/.34,0.,1.); t=t*t*(3.-2.*t);
  float z=a_zu.x*.5*t; v_tepa=a_zu.x>0.?1.:0.;
  xy+=u_silkin*vec2(sin(u_vaqt*31.+xy.y*.021+urug*9.),cos(u_vaqt*27.+xy.x*.019))*(.35+z*.12);
  v_p=vec3(xy,z+.15); v_osish=t; v_urug=urug; gl_Position=u_vp*vec4(v_p,1.); }`,
  BOSH + `in vec3 v_p; in float v_osish,v_urug,v_tepa; uniform vec3 u_bino,u_yer,u_nur; out vec4 o;
void main(){ vec3 n=normalize(cross(dFdx(v_p),dFdy(v_p))); if(n.z<-.01) n=-n;
  float tom=smoothstep(.7,.9,n.z), yor=.42+.5*max(dot(n,normalize(vec3(-.55,-.62,.56))),0.);
  vec3 c=u_bino*(.82+v_urug*.36)*mix(yor*(.5+.5*v_tepa),1.02,tom);
  c+=u_nur*.16*exp(-distance(v_p.xy,vec2(-1050.,1500.))/520.);
  vec3 x=mix(u_yer,u_bino,.2+v_urug*.06);
  o=vec4(tumanla(mix(x,c,v_osish),v_p),1.); }`],
  yer: [`#version 300 es
precision highp float;
layout(location=0) in vec2 a_xy; uniform mat4 u_vp; out vec3 v_p; void main(){ v_p=vec3(a_xy,0.); gl_Position=u_vp*vec4(v_p,1.); }`,
  BOSH + `in vec3 v_p; uniform vec3 u_yer,u_nur; out vec4 o;
void main(){ float r=chet(v_p.xy); vec3 c=mix(u_yer,u_osmon,smoothstep(1500.,4600.,r));
  c+=u_nur*.05*exp(-distance(v_p.xy,vec2(-1050.,1500.))/900.);
  o=vec4(tumanla(c,v_p),1.); }`],
  chiziq: [`#version 300 es
precision highp float;
layout(location=0) in vec2 a_xy; uniform mat4 u_vp; out vec3 v_p; void main(){ v_p=vec3(a_xy,.05); gl_Position=u_vp*vec4(v_p,1.); }`,
  BOSH + `in vec3 v_p; uniform vec4 u_rang; out vec4 o;
void main(){ float r=chet(v_p.xy); o=vec4(tumanla(u_rang.rgb,v_p),u_rang.a*(1.-smoothstep(2300.,3900.,r))); }`],
  obyekt: [`#version 300 es
precision highp float;
layout(location=0) in vec3 a_p; layout(location=1) in vec3 a_n; layout(location=2) in vec3 a_c;
uniform mat4 u_vp; uniform float u_osish,u_vaqt,u_silkin; out vec3 v_p,v_n,v_c; out float v_z;
void main(){ vec3 p=a_p; v_z=p.z; p.z*=u_osish; p.xy+=u_silkin*vec2(sin(u_vaqt*29.+p.z*.2),cos(u_vaqt*25.))*(.3+p.z*.05);
  v_p=p; v_n=a_n; v_c=a_c; gl_Position=u_vp*vec4(p,1.); }`,
  BOSH + `in vec3 v_p,v_n,v_c; in float v_z; uniform float u_taxmin,u_tanla,u_vaqt,u_osish; uniform vec3 u_nur; out vec4 o;
void main(){ vec3 n=normalize(v_n); float yor=.5+.62*max(dot(n,normalize(vec3(-.45,-.66,.6))),0.);
  vec3 c=v_c*yor; c+=u_nur*(.05+.16*u_tanla)*(1.-exp(-v_z*.05));
  if(u_taxmin>.5){ float s=fract(v_z*.42-u_vaqt*.12); float e=smoothstep(.0,.12,s)*smoothstep(.62,.5,s);
    c=mix(c,u_nur,.62)*(.55+.6*e); o=vec4(tumanla(c,v_p),(.16+.5*e)*min(1.,u_osish*1.4)); }
  else o=vec4(tumanla(c,v_p),1.); }`],
  halqa: [`#version 300 es
precision highp float;
layout(location=0) in vec2 a_xy; uniform mat4 u_vp; uniform vec3 u_joy; out vec2 v_u; void main(){ v_u=a_xy; gl_Position=u_vp*vec4(u_joy.xy+a_xy*u_joy.z,.3,1.); }`,
  BOSH + `in vec2 v_u; uniform vec3 u_nur; uniform float u_kuch,u_vaqt; out vec4 o;
void main(){ float r=length(v_u); if(r>1.) discard; float h=exp(-pow((r-.86)*38.,2.)); float t=fract(u_vaqt*.22); float q=exp(-pow((r-t)*26.,2.))*(1.-t);
  o=vec4(u_nur,(h*.8+q*.35*u_kuch+(1.-r)*.2)*u_kuch); }`]
};

export class Dvijok {
  constructor(tuval) {
    const gl = this.gl = tuval.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' });
    if (!gl) throw new Error('webgl2');
    this.tuval = tuval; this.P = {}; this.bolaklar = []; this.obyekt = {}; this.chiziqlar = {};
    for (const k in SH) this.P[k] = this.dastur(...SH[k]);
    this.kvadrat = this.vao2(new Float32Array([-13000,-13000, 13000,-13000, -13000,13000, 13000,13000]));
    this.disk = this.vao2(new Float32Array([-1,-1, 1,-1, -1,1, 1,1]));
    this.koz = { x: -950, y: 1550, z: 0, uzoq: 900, burchak: .35, egik: .62, sx: 0, sy: 0 };
    this.masshtab = Math.min(devicePixelRatio || 1, innerWidth < 760 ? 1.75 : 2);
    this.olcham();
  }
  dastur(v, f) {
    const gl = this.gl, p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); gl.attachShader(p, x); }
    gl.linkProgram(p); const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i); u[a.name] = gl.getUniformLocation(p, a.name); }
    return { p, u };
  }
  bufer(d, t) { const b = this.gl.createBuffer(); this.gl.bindBuffer(t, b); this.gl.bufferData(t, d, this.gl.STATIC_DRAW); return b; }
  vao2(d) { const gl = this.gl, v = gl.createVertexArray(); gl.bindVertexArray(v); this.bufer(d, gl.ARRAY_BUFFER); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.bindVertexArray(null); return v; }
  olcham() {
    const w = this.tuval.clientWidth, h = this.tuval.clientHeight; this.w = w; this.h = h;
    this.tuval.width = Math.round(w * this.masshtab); this.tuval.height = Math.round(h * this.masshtab); this.kerak = true;
  }

  /* Binolar: har 500 m bo'lak alohida, kattasi oldin. Sahifa qotmasligi uchun bo'laklab yuklanadi */
  async shahar(buf, bildir) {
    const d = new DataView(buf), gl = this.gl; let o = 6, bino = 0; const K = d.getUint16(4, true); let vaqt = performance.now();
    for (let k = 0; k < K; k++) {
      const ci = d.getInt16(o, true), cj = d.getInt16(o+2, true), n = d.getUint16(o+4, true); o += 6;
      const V = [], I = [], kes = []; let zmax = 0;
      for (let b = 0; b < n; b++) {
        const m = d.getUint8(o), z = d.getUint8(o+1); o += 2; zmax = Math.max(zmax, z);
        const p = []; let X = d.getInt16(o, true), Y = d.getInt16(o+2, true); o += 4; p.push([X, Y]);
        for (let i = 1; i < m; i++) {
          const a = d.getInt8(o++);
          if (a === -128) { X = d.getInt16(o, true); Y = d.getInt16(o+2, true); o += 4; } else { X += a; Y += d.getInt8(o++); }
          p.push([X, Y]);
        }
        const s = V.length / 3, urug = (b * 97 + k * 31) & 255;
        for (const q of p) V.push(q[0], q[1], z | urug << 8);
        for (const q of p) V.push(q[0], q[1], urug << 8);
        for (let i = 0; i < m; i++) { const j = (i+1) % m; I.push(s+m+i, s+m+j, s+j, s+m+i, s+j, s+i); }
        for (const t of uchburchak(p)) I.push(s + t);
        if (b === (n * .22 | 0) || b === (n * .55 | 0)) kes.push(I.length);
        bino++;
      }
      const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
      this.bufer(new Int16Array(V), gl.ARRAY_BUFFER);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.SHORT, false, 6, 0);
      gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.UNSIGNED_BYTE, false, 6, 4);
      this.bufer(V.length / 3 > 65535 ? new Uint32Array(I) : new Uint16Array(I), gl.ELEMENT_ARRAY_BUFFER); gl.bindVertexArray(null);
      this.bolaklar.push({ vao, n: I.length, kes: [kes[0] || I.length, kes[1] || I.length], x: ci * 500, y: cj * 500, z: zmax * .5, t: V.length / 3 > 65535 ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT });
      if (performance.now() - vaqt > 12) { bildir && bildir((k + 1) / K); this.kerak = true; await new Promise(r => setTimeout(r)); vaqt = performance.now(); }
    }
    this.kerak = true; return bino;
  }
  /* Yo'l va soy: kenglikdagi lenta */
  lenta(nom, yollar, en) {
    const V = [];
    for (const p of yollar) for (let i = 1; i < p.length; i++) {
      const [ax, ay] = p[i-1], [bx, by] = p[i], L = Math.hypot(bx-ax, by-ay) || 1, dx = (bx-ax)/L*en/2, dy = (by-ay)/L*en/2;
      const a = [ax-dx*.8-dy, ay-dy*.8+dx], b = [ax-dx*.8+dy, ay-dy*.8-dx], c = [bx+dx*.8-dy, by+dy*.8+dx], e = [bx+dx*.8+dy, by+dy*.8-dx];
      V.push(...a, ...b, ...c, ...c, ...b, ...e);
    }
    this.chiziqlar[nom] = { vao: this.vao2(new Float32Array(V)), n: V.length / 2 };
  }
  maydon(nom, L) { const V = []; for (const p of L) { let y = 0; p.forEach((q, i) => { const r = p[(i+1) % p.length]; y += q[0]*r[1] - r[0]*q[1]; }); const q = y < 0 ? [...p].reverse() : p; for (const t of uchburchak(q)) V.push(...q[t]); } this.chiziqlar[nom] = { vao: this.vao2(new Float32Array(V)), n: V.length / 2 }; }
  vaoModel(V) {
    const gl = this.gl, vao = gl.createVertexArray(); gl.bindVertexArray(vao); this.bufer(new Float32Array(V), gl.ARRAY_BUFFER);
    for (let i = 0; i < 3; i++) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 36, i * 12); }
    gl.bindVertexArray(null); return { vao, n: V.length / 9 };
  }
  ekran(x, y, z) { const m = this.VP, w = m[3]*x + m[7]*y + m[11]*z + m[15]; if (w <= 0) return null; return [((m[0]*x + m[4]*y + m[8]*z + m[12]) / w * .5 + .5) * this.w, (.5 - (m[1]*x + m[5]*y + m[9]*z + m[13]) / w * .5) * this.h, w]; }
  yerga(px, py) { /* ekrandagi nuqta -> yer tekisligi */
    const k = this.koz, a = this.ekran(k.x, k.y, 0); if (!a) return [k.x, k.y];
    const e = Math.min(20, k.uzoq * .02), bx = this.ekran(k.x + e, k.y, 0), by = this.ekran(k.x, k.y + e, 0);
    const a11 = (bx[0]-a[0])/e, a21 = (bx[1]-a[1])/e, a12 = (by[0]-a[0])/e, a22 = (by[1]-a[1])/e, D = a11*a22 - a12*a21 || 1e-6;
    return [(a22*px - a12*py) / D, (-a21*px + a11*py) / D]; /* px,py: siljish pikselda */
  }
  kesim() { /* ko'rinish piramidasining 5 tekisligi */
    const m = this.VP, r = i => [m[i], m[4+i], m[8+i], m[12+i]], w = r(3), T = [];
    for (const i of [0, 1]) { const a = r(i); T.push(w.map((v, j) => v + a[j]), w.map((v, j) => v - a[j])); } return T;
  }
  chiz(H) {
    const gl = this.gl, { VP, koz } = kozMatritsa(this.koz, this.w, this.h); this.VP = VP;
    const R = H.rang, on = (k) => { const p = this.P[k]; gl.useProgram(p.p); const u = p.u; gl.uniformMatrix4fv(u.u_vp, false, VP);
      u.u_osmon && gl.uniform3fv(u.u_osmon, R.osmon); u.u_koz && gl.uniform3fv(u.u_koz, koz); u.u_tuman && gl.uniform1f(u.u_tuman, (H.tuman || 1) / (2300 + this.koz.uzoq * 1.5)); u.u_nur && gl.uniform3fv(u.u_nur, R.nur); u.u_yer && gl.uniform3fv(u.u_yer, R.yer);
      u.u_vaqt && gl.uniform1f(u.u_vaqt, H.vaqt); u.u_silkin && gl.uniform1f(u.u_silkin, H.silkin); return u; };
    gl.viewport(0, 0, this.tuval.width, this.tuval.height); gl.clearColor(...R.osmon, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.disable(gl.BLEND);
    on('yer'); gl.bindVertexArray(this.kvadrat); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    let u = on('chiziq'), chaqiriq = 2, uch = 2;
    for (const [k, rang, a] of [['bog', R.bog, .55], ['kocha', R.yol, .3 * H.yol], ['yol', R.yol, .75 * H.yol], ['temir', R.yol, H.temir], ['soy', R.soy, .95]]) {
      const c = this.chiziqlar[k]; if (!c || a < .01) continue; gl.uniform4f(u.u_rang, ...rang, a); gl.bindVertexArray(c.vao); gl.drawArrays(gl.TRIANGLES, 0, c.n); chaqiriq++; uch += c.n / 3;
    }
    gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE);
    u = on('shahar'); gl.uniform1f(u.u_ochiq, H.ochiq); gl.uniform3fv(u.u_bino, R.bino); const T = this.kesim();
    for (const b of this.bolaklar) {
      const x0 = b.x - 60, x1 = b.x + 560, y0 = b.y - 60, y1 = b.y + 560; let tash = false;
      for (const t of T) if (t[0]*(t[0] > 0 ? x1 : x0) + t[1]*(t[1] > 0 ? y1 : y0) + t[2]*(t[2] > 0 ? b.z : 0) + t[3] < 0) { tash = true; break; }
      if (tash) continue;
      const m = Math.hypot(b.x + 250 - koz[0], b.y + 250 - koz[1], koz[2]), n = m > 4200 ? b.kes[0] : m > 2500 ? b.kes[1] : b.n;
      gl.uniform2f(u.u_bosh, b.x, b.y); gl.bindVertexArray(b.vao); gl.drawElements(gl.TRIANGLES, n, b.t, 0); chaqiriq++; uch += n / 3;
    }
    gl.disable(gl.CULL_FACE); gl.enable(gl.BLEND);
    u = on('halqa'); gl.depthMask(false); gl.bindVertexArray(this.disk);
    for (const h of H.halqalar) { gl.uniform3f(u.u_joy, h[0], h[1], h[2]); gl.uniform1f(u.u_kuch, h[3]); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); chaqiriq++; }
    gl.depthMask(true); gl.disable(gl.BLEND);
    u = on('obyekt'); const xira = [];
    const bir = (id, x) => { gl.uniform1f(u.u_osish, x.osish); gl.uniform1f(u.u_taxmin, x.taxmin ? 1 : 0); gl.uniform1f(u.u_tanla, id === H.tanlangan ? 1 : 0); gl.bindVertexArray(x.vao); gl.drawArrays(gl.TRIANGLES, 0, x.n); chaqiriq++; uch += x.n / 3; };
    for (const id in this.obyekt) { const x = this.obyekt[id]; if (x.osish < .004 || !x.n) continue; if (x.taxmin) xira.push([id, x]); else bir(id, x); }
    if (xira.length) { gl.enable(gl.BLEND); gl.depthMask(false); for (const q of xira) bir(...q); gl.depthMask(true); gl.disable(gl.BLEND); }
    gl.bindVertexArray(null); this.hisob = { chaqiriq, uchburchak: Math.round(uch) };
  }
}
