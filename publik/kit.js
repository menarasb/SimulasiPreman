// Alat bantu bentuk low-poly: banyak bentuk kecil digabung jadi satu mesh berwarna.
import * as T from './three.module.min.js?v=a2b1c67391';
export let solid = new T.MeshLambertMaterial({ vertexColors: true }), NY = null;
export const pakaiNyata = n => { NY = n; solid = n.bahan; n.kabut(glow); }; // dipanggil sekali sebelum kota dibangun
export const papan = map => NY ? NY.kabut(new T.MeshStandardMaterial({ map, roughness: .55 })) : new T.MeshLambertMaterial({ map });
// Tampilan realistis: warna benda menentukan bahannya. [nomor lapis, warna pengganti]
const BAHAN = {}, SKALA = [1.5, 4.6, 2.5, 1.2, 2.2, 1, 3, 1.8, 5, 4, 1.5, 1.2, 8, 2, 2.5, 1], daftar = (l, s) => s.split(' ').forEach(q => { const [a, b] = q.split('>'); BAHAN[a] = [l, b || a]; });
daftar(8, '#a98a5f>#8d7a5f #e8cf93>#d8c79c'); daftar(6, '#55575a>#4d4d4e #6b6a66>#5b5a57'); daftar(7, '#b9b3a4>#aaa294 #8d8577>#9c9282 #c9bd9f>#aea48e'); daftar(9, '#7d9a45>#5c6a36 #8fae52>#6b7a3e'); daftar(12, '#3f93b8>#2f6675 #2f7fa0>#255a6c #3f9fbf>#38808c');
daftar(1, '#d8cbb0>#c4baa4 #a8a89a #dcebe4>#cfdad4 #7c8a80'); daftar(2, '#978b78>#9a9184 #8f8c84 #c9c3b4>#b9b3a6 #cfc6b4 #6d6d68 #c5d4cd>#b8c0bb'); daftar(4, '#9c4a32>#97503c'); daftar(11, '#8f9292 #c9ccd0 #777 #b8bcc0 #d9a51f>#b98d2a #444 #33383c');
daftar(3, '#8b6a42 #a87b4c #c79a63 #c79a64 #6f4d2e #6b4b2e #8a6a45 #6d5132 #5d4630 #6b4326 #8a5f3c #7a5b3c #7f5a35 #c79a4e #6d5138 #7c6247 #8a6f4d #9c8059');
const hsl = {}, rupaBahan = c => BAHAN[c] || (BAHAN[c] = (() => { col.set(c).getHSL(hsl, T.SRGBColorSpace); col.setHSL(hsl.h, hsl.s * .62, Math.min(.86, hsl.l * .94), T.SRGBColorSpace); return [0, '#' + col.getHexString()]; })());
export const glow = new T.MeshBasicMaterial({ vertexColors: true });
const LIN = Array.from({ length: 256 }, (_, i) => { const v = i / 255; return v < .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; });
const col = new T.Color(), e = new T.Euler(), q = new T.Quaternion();
export const box = (w, h, d) => new T.BoxGeometry(w, h, d);
export const cyl = (a, b, h, n = 8) => new T.CylinderGeometry(a, b, h, n);
export const ball = (r, d = 1) => new T.IcosahedronGeometry(r, d);
export class Kit {
  constructor() { this.p = []; this.c = []; this.n = []; this.u = []; this.b = []; // u, b: koordinat dan lapis bahan (hanya tampilan realistis)
    this.base = new T.Matrix4(); }
  at(x = 0, z = 0, ry = 0, y = 0) { this.base.makeRotationY(ry).setPosition(x, y, z); return this; }
  petak(l) { const p = this.p, n = this.n, k = 1 / SKALA[l]; for (let i = this.u.length / 2 * 3; i < p.length; i += 3) { const a = Math.abs(n[i]), b = Math.abs(n[i + 1]), c = Math.abs(n[i + 2]); this.u.push((b >= a && b >= c ? p[i] : a > c ? p[i + 2] : p[i]) * k + .0001, (b >= a && b >= c ? p[i + 2] : p[i + 1]) * k); this.b.push(l); } }
  add(geo, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    const m = new T.Matrix4().compose(new T.Vector3(x, y, z), q.setFromEuler(e.set(rx, ry, rz)), new T.Vector3(sx, sy, sz));
    let bhn = null; if (Kit.auto) { bhn = rupaBahan(color); color = bhn[1]; g.applyMatrix4(m); g.computeVertexNormals(); const v = g.attributes.position.array, w = g.attributes.normal.array, l = bhn[0], s = 1 / SKALA[l], j = geo.userData.luv;
      const d = l === 3 ? (() => { g.computeBoundingBox(); const b = g.boundingBox, q = [b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z]; return q.indexOf(Math.max(...q)); })() : -1; // serat kayu searah sisi terpanjang
      for (let i = 0; i < v.length; i += 3) { if (j) { this.u.push(j[i / 3 * 2] * s + .0001, j[i / 3 * 2 + 1] * s); this.b.push(l); continue; } const a = Math.abs(w[i]), b = Math.abs(w[i + 1]), c = Math.abs(w[i + 2]), o = b >= a && b >= c ? [0, 2] : a > c ? [2, 1] : [0, 1]; if (d === o[1]) o.reverse(); this.u.push(v[i + o[0]] * s + .0001, v[i + o[1]] * s); this.b.push(l); } g.applyMatrix4(this.base); } else
    g.applyMatrix4(m.premultiply(this.base)); g.computeVertexNormals();
    const a = g.attributes.position.array, n = g.attributes.normal.array; col.set(color);
    for (let i = 0; i < a.length; i++) { this.p.push(a[i]); this.n.push(n[i]); }
    for (let i = 0; i < a.length / 3; i++) this.c.push(col.r, col.g, col.b);
    return this;
  }
  model(m, x, z, ry = 0, s = 1, y = 0) {
    if (!m.v) { const b = Uint8Array.from(atob(m.p), c => c.charCodeAt(0)), c = Uint8Array.from(atob(m.c), c => c.charCodeAt(0)), v = new Int16Array(b.buffer); m.v = Float32Array.from(v, q => q / 32767 * m.s); m.k = Float32Array.from(c, q => LIN[q]); }
    const c = Math.cos(ry) * s, n = Math.sin(ry) * s, v = m.v, at = this.p.length;
    for (let i = 0; i < v.length; i += 3) this.p.push(x + v[i] * c + v[i + 2] * n, y + v[i + 1] * s, z - v[i] * n + v[i + 2] * c);
    for (let i = at; i < this.p.length; i += 9) { const p = this.p, ax = p[i + 3] - p[i], ay = p[i + 4] - p[i + 1], az = p[i + 5] - p[i + 2], bx = p[i + 6] - p[i], by = p[i + 7] - p[i + 1], bz = p[i + 8] - p[i + 2]; let nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l; this.n.push(nx, ny, nz, nx, ny, nz, nx, ny, nz); }
    for (const q of m.k) this.c.push(q); if (Kit.auto) this.petak(0); return this;
  }
  mesh(mat = solid) {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3));
    if (this.b.length && mat === solid) { g.setAttribute('luv', new T.Float32BufferAttribute(this.u, 2)); g.setAttribute('lap', new T.BufferAttribute(Uint8Array.from(this.b), 1)); }
    const m = new T.Mesh(g, mat); m.castShadow = m.receiveShadow = mat === solid; return m;
  }
}
