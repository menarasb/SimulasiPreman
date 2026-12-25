// Tata kota. Semua tempat ditulis dalam koordinat "lurus" (jalan sepanjang sumbu x, utara = -z).
// Tiap bentuk kota adalah garis jalan; bangunan dipasang utuh di sepanjang garis itu.
// P(x,z) mengubah koordinat lurus ke dunia, U(x,z) kebalikannya. Simpanan dan data pemain lain selalu memakai koordinat lurus.
export const BENTUK = { kotak: 'Kotak', lingkaran: 'Lingkaran', u: 'Huruf U', siku: 'Siku', lurus: 'Lurus' };
// potongan kota yang tidak boleh melengkung: [x0, x1, z0, z1, pusat]
const POTONG = [[-59, -39.5, 5, 20, -48], [-39.5, -23.2, 5, 20, -31], [-21, -9.5, 5, 20, -15], [9.5, 23.2, 5, 20, 16], [26.3, 40.5, 5, 20, 33], [43.5, 57, 5, 20, 50], [63.3, 77, 5, 19, 70], [79, 93, 5, 19, 86], [95, 109, 5, 19, 102], [117, 131, 5, 19, 124], [133, 147, 5, 19, 140],
  [-45, -17, 28, 50, -31], [31, 53, 29, 50, 42], [-9.5, 8.7, 7.4, 50, 0], [8.7, 27, 20, 50, 0], [58.5, 152, 19, 62, 113],
  [-57, -43.5, -22.5, -7, -50.5], [-41, -25, -22.5, -7, -33], [-19, -3.5, -22.5, -7, -11], [2.5, 24, -22.5, -7, 13], [34, 52, -22.5, -7, 43], [61.5, 75, -22.5, -7, 68], [75.5, 89, -22.5, -7, 82], [90, 102, -22.5, -7, 96], [104, 116.5, -22.5, -7, 110], [117.5, 130.5, -22.5, -7, 124], [133, 145.5, -22.5, -7, 139], [-59, -46.5, 28.3, 50, -53], [24.6, 33.9, -22.5, -7, 29.5], [-17, -9.5, 28.5, 50, -13.2]].map(([x0, x1, z0, z1, c]) => ({ x0, x1, z0, z1, c }));
const Q = Math.PI / 2, sudut = r => r * Q;
// ruas: [panjang, radius belok ke utara]; kait: pasangan [x lurus, s]
const RESEP = {
  lurus: () => ({ ruas: [[210, 0]], kait: [[-60, 0], [150, 210]], tutup: false }),
  siku: () => { const a = 119, b = sudut(16); return { ruas: [[a, 0], [b, 16], [96.5, 0]], kait: [[-60, 0], [51, 111], [61.5, a + b + 8], [150, a + b + 96.5]], tutup: false }; },
  u: () => { const c = sudut(12), a = 66, l = 122, d = a + c, e = d + l + c; return { ruas: [[a, 0], [c, 12], [l, 0], [c, 12], [56.5, 0]], kait: [[-60, 0], [-5, 55], [3.5, d + 11.5], [103.5, d + 111.5], [104, e + 10.5], [150, e + 56.5]], tutup: false }; },
  kotak: () => { const S = 72, c = sudut(12), n = S + c, s = [0, 1, 2, 3].map(i => c / 2 + S / 2 + i * n); return { ruas: [[c / 2, 12], [S, 0], [c, 12], [S, 0], [c, 12], [S, 0], [c, 12], [S, 0], [c / 2, 12]], kait: [[-60, 0], [-56, s[0] - 34], [-6, s[0] + 16], [4, s[1] - 22.75], [51, s[1] + 24.25], [61, s[2] - 20.75], [108, s[2] + 26.25], [109, s[3] - 15.75], [147, s[3] + 22.25], [150, 4 * n]], tutup: true }; },
  lingkaran: () => { const L = 100 * Math.PI; return { ruas: [[L, 50]], kait: [[-60, 0], [150, L]], tutup: true }; }
};
export const T0 = { id: 'lurus', L: 210, tutup: false, titik: [], batas: [-61, 153, -31, 51] };
let kait = [[-60, 0], [150, 210]];
export function atur(id) {
  if (!RESEP[id]) id = 'kotak'; const r = RESEP[id](), t = []; let x = 0, z = 0, a = id === 'kotak' ? -Math.PI / 4 : id === 'lurus' ? 0 : id === 'lingkaran' ? 0 : 0, s = 0; kait = r.kait;
  t.push({ s, x, z, a }); for (const [len, rad] of r.ruas) { const n = Math.max(1, Math.round(len / 1.5)), h = len / n; for (let i = 0; i < n; i++) { const m = a + (rad ? h / rad / 2 : 0), c = rad ? 2 * rad * Math.sin(h / rad / 2) : h; x += Math.cos(m) * c; z -= Math.sin(m) * c; if (rad) a += h / rad; s += h; t.push({ s, x, z, a }); } }
  let ox = 60, oz = 0; if (id === 'lurus') ox = -60; else { const X = t.map(p => p.x), Z = t.map(p => p.z); ox = -(Math.min(...X) + Math.max(...X)) / 2; oz = -(Math.min(...Z) + Math.max(...Z)) / 2; } for (const p of t) { p.x += ox; p.z += oz; }
  Object.assign(T0, { id, L: s, tutup: r.tutup, titik: t }); for (const p of POTONG) { const g = jalur(keS(p.c)); Object.assign(p, { px: g.x, pz: g.z, a: g.a, k: Math.cos(g.a), n: Math.sin(g.a) }); }
  if (id === 'lurus') T0.batas = [-61, 153, -31, 51]; else { const b = [1e9, -1e9, 1e9, -1e9], q = (x, z) => { b[0] = Math.min(b[0], x); b[1] = Math.max(b[1], x); b[2] = Math.min(b[2], z); b[3] = Math.max(b[3], z); }; for (const p of t) for (const o of r.tutup ? [52] : [-31, 52]) q(p.x + Math.sin(p.a) * o, p.z + Math.cos(p.a) * o); T0.batas = b; }
}
const lerp = (k, v, i, j) => { for (let n = 1; n < k.length; n++) if (v <= k[n][i] || n === k.length - 1) { const a = k[n - 1], b = k[n]; if (n === 1 && v < a[i]) return a[j] + v - a[i]; if (v > b[i]) return b[j] + v - b[i]; return a[j] + (b[j] - a[j]) * (v - a[i]) / (b[i] - a[i] || 1); } };
export const keS = x => lerp(kait, x, 0, 1), keX = s => lerp(kait, s, 1, 0);
// titik di garis jalan pada jarak s, digeser o meter ke sisi selatan (luar)
export function jalur(s, o = 0) {
  const t = T0.titik, L = T0.L; let e = 0; if (T0.tutup) s = ((s % L) + L) % L; else if (s < 0) { e = s; s = 0; } else if (s > L) { e = s - L; s = L; }
  let i = Math.min(t.length - 2, Math.floor(s / L * (t.length - 1))); while (i > 0 && t[i].s > s) i--; while (i < t.length - 2 && t[i + 1].s < s) i++; const p = t[i], q = t[i + 1], u = (s - p.s) / (q.s - p.s), a = p.a + (q.a - p.a) * u;
  return { x: p.x + (q.x - p.x) * u + Math.cos(a) * e + Math.sin(a) * o, z: p.z + (q.z - p.z) * u - Math.sin(a) * e + Math.cos(a) * o, a };
}
export function P(x, z) {
  if (x > 500) return { x, z, a: 0 }; for (const p of POTONG) if (x >= p.x0 && x <= p.x1 && z >= p.z0 && z <= p.z1) { const d = x - p.c; return { x: p.px + d * p.k + z * p.n, z: p.pz - d * p.n + z * p.k, a: p.a }; }
  return jalur(keS(x), z);
}
export function dekat(x, z) { let b = null, d = 1e9; const t = T0.titik; for (let i = 0; i < t.length; i++) { const p = t[i], q = (p.x - x) ** 2 + (p.z - z) ** 2; if (q < d) { d = q; b = p; } } const dx = x - b.x, dz = z - b.z, k = Math.cos(b.a), n = Math.sin(b.a); return { s: b.s + dx * k - dz * n, o: dx * n + dz * k, d: Math.sqrt(d), p: b, u: b === t[0] ? -1 : b === t[t.length - 1] ? 1 : 0 }; }
export function U(x, z) {
  if (x > 500) return { x, z, a: 0 }; for (const p of POTONG) { const dx = x - p.px, dz = z - p.pz, X = p.c + dx * p.k - dz * p.n, Z = dx * p.n + dz * p.k; if (X >= p.x0 && X <= p.x1 && Z >= p.z0 && Z <= p.z1) return { x: X, z: Z, a: p.a }; }
  const g = dekat(x, z); return { x: keX(T0.tutup ? ((g.s % T0.L) + T0.L) % T0.L : g.s), z: g.o, a: g.p.a };
}
// menahan p di dalam kota (hanya untuk kota yang tidak lurus)
export function kurung(p) { if (T0.id === 'lurus') { p.x = Math.max(-59, Math.min(149, p.x)); p.z = Math.max(-29, Math.min(49, p.z)); return; } const g = dekat(p.x, p.z), m = g.o > 0 ? 50.2 : T0.tutup ? 1e9 : 29.2; if (!T0.tutup && g.u) { const e = (g.s - g.p.s) * g.u; if (e > -.8) { p.x -= Math.cos(g.p.a) * (e + .8) * g.u; p.z += Math.sin(g.p.a) * (e + .8) * g.u; return; } } if (g.d > m) { p.x = g.p.x + (p.x - g.p.x) / g.d * m; p.z = g.p.z + (p.z - g.p.z) / g.d * m; } }
const LAUT = POTONG[15]; export const diLaut = (x, z, m = 0) => { const dx = x - LAUT.px, dz = z - LAUT.pz, X = LAUT.c + dx * LAUT.k - dz * LAUT.n, Z = dx * LAUT.n + dz * LAUT.k; return X > 58 - m && X < 232 + m && Z > 33 - m && Z < 135; };
