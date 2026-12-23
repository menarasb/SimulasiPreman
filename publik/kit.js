// Alat bantu bentuk low-poly: banyak bentuk kecil digabung jadi satu mesh berwarna.
import * as T from './three.module.min.js';
export const solid = new T.MeshLambertMaterial({ vertexColors: true });
export const glow = new T.MeshBasicMaterial({ vertexColors: true });
const LIN = Array.from({ length: 256 }, (_, i) => { const v = i / 255; return v < .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; });
const col = new T.Color(), e = new T.Euler(), q = new T.Quaternion();
export const box = (w, h, d) => new T.BoxGeometry(w, h, d);
export const cyl = (a, b, h, n = 8) => new T.CylinderGeometry(a, b, h, n);
export const ball = (r, d = 1) => new T.IcosahedronGeometry(r, d);
export class Kit {
  constructor() { this.p = []; this.c = []; this.n = []; this.base = new T.Matrix4(); }
  at(x = 0, z = 0, ry = 0, y = 0) { this.base.makeRotationY(ry).setPosition(x, y, z); return this; }
  add(geo, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    const m = new T.Matrix4().compose(new T.Vector3(x, y, z), q.setFromEuler(e.set(rx, ry, rz)), new T.Vector3(sx, sy, sz));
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
    for (const q of m.k) this.c.push(q); return this;
  }
  mesh(mat = solid) {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3));
    const m = new T.Mesh(g, mat); m.castShadow = m.receiveShadow = mat === solid; return m;
  }
}
