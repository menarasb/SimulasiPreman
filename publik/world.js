// Pasar Modern Rawajaya: bangunan, lapak, jalan, tabrakan, dan ruang dalam (sel, bangsal).
import * as T from './three.module.min.js?v=ec8b3cf604';
import { mobilSiap } from './mobil3d.js?v=ec8b3cf604';
import { Kit as Kit0, box, cyl, ball, solid, glow, NY, papan } from './kit.js?v=ec8b3cf604';
import { hias, hiasRuang } from './hiasan.js?v=ec8b3cf604';
import { RUANG, batasRuang, bangunRuang } from './ruang.js?v=ec8b3cf604';
import { P, T0, jalur, dekat, keS, kurung, diLaut } from './tata.js?v=ec8b3cf604';
// Kit yang memasang bentuk lewat tata kota; raw() memakai koordinat dunia apa adanya.
class Kit extends Kit0 { at(x = 0, z = 0, ry = 0, y = 0) { const p = P(x, z); return super.at(p.x, p.z, ry + p.a, y); } raw() { return super.at(); } model(m, x, z, ry = 0, s = 1, y = 0) { const p = P(x, z); return super.model(m, p.x, p.z, ry + p.a, s, y); } polos(m, x, z, ry, s) { return super.model(m, x, z, ry, s); } }
export const rects = [], lamps = [], places = [];
export const AREA = { ...batasRuang, sel: [596, 606, -4, 5], rs: [634, 650, -5, 6], kapal: [1596, 1612, -3.6, 3.6], ...Object.fromEntries([0, 1, 2, 3, 4, 5].map(i => ['pulau' + i, [1002, 1034, -13, 13]])) };
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const pick = a => a[rnd() * a.length | 0];
const wall = (x, z, w, d, h = 4, col) => { const p = P(x, z); rects.push({ x: p.x, z: p.z, w, d, h, col, a: p.a, c: Math.cos(p.a), s: Math.sin(p.a), r: Math.hypot(w, d) / 2 }); };
export const didalam = (b, x, z, m = 0) => { const dx = x - b.x, dz = z - b.z; return Math.abs(dx * b.c - dz * b.s) < b.w / 2 + m && Math.abs(dx * b.s + dz * b.c) < b.d / 2 + m; };
const bisa = (x, z) => Object.values(RUANG).some(r => r.x === x && Math.abs(r.z - z) < 1);
export function sign(text, sub, w, h, bg = '#fff', fg = '#d7261e', fg2 = '#0a7a3d') {
  const c = document.createElement('canvas'); c.width = 512; c.height = Math.round(512 * h / w); const x = c.getContext('2d'), H = c.height;
  x.fillStyle = bg; x.fillRect(0, 0, 512, H); x.fillStyle = fg; x.fillRect(0, 0, 512, H * .06); x.fillRect(0, H * .94, 512, H * .06);
  x.textAlign = 'center'; x.textBaseline = 'middle'; let s = H * (sub ? .46 : .62);
  do { x.font = `${s}px "Lilita One", Impact, sans-serif`; s -= 2; } while (x.measureText(text).width > 480);
  x.lineJoin = 'round'; x.lineWidth = s * .16; x.strokeStyle = bg === '#fff' ? '#ffd21f' : '#111'; const y = H * (sub ? .4 : .52); x.strokeText(text, 256, y); x.fillText(text, 256, y);
  if (sub) { let q = H * .22; do { x.font = `700 ${q}px "Nunito Sans", sans-serif`; q -= 1; } while (x.measureText(sub).width > 480); x.fillStyle = fg2; x.fillText(sub, 256, H * .78); }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
  return new T.Mesh(new T.PlaneGeometry(w, h), papan(t));
}
export function buildWorld(akar, M, motorM, mobilM, jauhi = []) { // jauhi: titik tokoh, tidak ditanami
  seed = 7; rects.length = lamps.length = places.length = 0; const scene = new T.Group(); akar.add(scene); let wadah = scene; const grup = {}, ke = id => wadah = id ? grup[id] ||= scene.add(new T.Group()).children.at(-1) : scene; const LURUS = T0.id === 'lurus', lampu = (x, y, z) => { const p = P(x, z); lamps.push([p.x, y, p.z]); };
  Kit0.auto = !!NY; let k = new Kit(), gl = new Kit(), noToko = 0;
  const put = (m, x, y, z, ry = 0, rx = 0) => { const p = P(x, z); m.position.set(p.x, y, p.z); m.rotation.set(rx, ry + p.a, 0, 'YXZ'); wadah.add(m); return m; };
  const LISTRIK = { sedan: '#e4bcb2', van: '#d9d7cf', suv: '#a3221c', taxi: '#f3ab0d' }, listrik = n => mobilSiap() && LISTRIK[n], kend = (n, x, z, ry, c) => put(NY.kendaraan(n, c), x, 0, z, ry), CATMOB = { sedan: '#7c8a94', van: '#cfcabd', suv: '#5b2a28', taxi: '#c99a1e', 'truck-flat': '#39607a', 'garbage-truck': '#3f6a48' }, redup = c => ({ '#d7261e': '#a3221c', '#1667b7': '#235f94', '#222': '#26282b', '#0a7a3d': '#23633f', '#f08a1d': '#c4701c', '#555': '#6a6e72', '#e8559a': '#b04a72' })[c] || c;
  const aset = (n, x, z, ry = 0, s = 1, y = 0, c) => { const m = put(NY.aset(n, c), x, y, z, ry); m.scale.setScalar(s); return m; }; // benda buatan Blender
  // benda jalan (Poly Haven): dikumpulkan per petak 40 m supaya sedikit panggilan gambar
  const petakB = new Map(), ben = (n, x, z, ry = 0, s = 1, y = 0, rx = 0, padat = 0, toko = null) => { if (!NY) return; const p = P(...(toko || [x, z])); if (toko) { const dx = x - toko[0], dz = z - toko[1], c = Math.cos(p.a), q = Math.sin(p.a); p.x += dx * c + dz * q; p.z += dz * c - dx * q; } const q = wadah.id + ':' + (p.x / 40 | 0) + ':' + (p.z / 40 | 0); if (!petakB.has(q)) petakB.set(q, [wadah, []]); petakB.get(q)[1].push([n, p.x, y, p.z, ry + p.a, s, rx]); if (padat) wall(x, z, padat, padat, .9); };
  const tutup = () => { for (const [w, l] of petakB.values()) w.add(NY.benda(l)); petakB.clear(); if (k.p.length) wadah.add(k.mesh()); if (gl.p.length) { const m = gl.mesh(glow); wadah.add(m); } k = new Kit(); gl = new Kit(); };
  // tanah, jalan, trotoar
  k.raw().add(box(620, .2, 560), '#a98a5f', 45, -.12, 0);
  const pita = (s0, s1, o0, o1, y, col) => { const n = Math.ceil((s1 - s0) / 2.5), v = [], uv = []; for (let i = 0; i < n; i++) { const a = s0 + (s1 - s0) * i / n, b = s0 + (s1 - s0) * (i + 1) / n, p = [jalur(a, o0), jalur(b, o0), jalur(b, o1), jalur(a, o1)]; for (const q of [0, 2, 1, 0, 3, 2]) { v.push(p[q].x, y, p[q].z); uv.push(q === 1 || q === 2 ? b : a, q > 1 ? o1 : o0); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.userData.luv = uv; k.raw().add(g, col); }, L = T0.L, e0 = T0.tutup ? 0 : -75, e1 = T0.tutup ? L : L + 75;
  pita(e0, e1, -5, 5, .035, '#55575a'); for (const s of [-1, 1]) { pita(e0, e1, s > 0 ? 4.9 : -7.4, s > 0 ? 7.4 : -4.9, .1, '#b9b3a4'); for (let q = 0; q < L; q += 1) { const p = jalur(q, s * 5.05); k.raw().add(box(1.03, .17, .3), NY ? (q % 2 ? '#d2cec4' : '#3a3a3a') : q % 2 ? '#fff' : '#d7261e', p.x, .025, p.z, 0, p.a); } }
  for (let q = 3; q < L - 1; q += 5) { const p = jalur(q); k.raw().add(box(2.4, .02, .18), '#f3e7b0', p.x, .04, p.z, 0, p.a); }
  pita(keS(-57), keS(55), 22, 28, .024, '#978b78'); k.at(0, 28.5).add(box(7.4, .05, 42), '#8d8577', 0, .02, 0);
  k.at(-31, 38.5).add(box(26, .05, 19), '#7d9a45', 0, .01, 0); k.at(13, -16).add(box(19, .05, 11), '#6b6a66', 0, .01, 0);
  if (!NY) for (let i = 0; i < 120; i++) k.at(-58 + rnd() * 116, 8 + rnd() * 40).add(box(.3 + rnd() * .6, .02, .2 + rnd() * .5), pick(['#95794f', '#bb9c6f', '#8a7048']), 0, .0, 0, 0, rnd() * 3);
  // tembok keliling
  const tembok = (x, z, w, d) => { k.at(x, z).add(box(w, 2.6, d), '#d8cbb0', 0, 1.3, 0); k.add(box(w + .15, .18, d + .15), '#9c4a32', 0, 2.65, 0); wall(x, z, w, d, 2.7); };
  if (LURUS) { tembok(0, 50, 122, .6); tembok(0, -30, 122, .6); for (const s of [-1, 1]) { tembok(s * 60, 28.5, .6, 43); tembok(s * 60, -18.5, .6, 23); } } else tembok(60, 34.7, .6, 30.6);
  // bangunan
  const pintuDepan = [], shop = (x, z, w, d, h, o) => { pintuDepan.push(P(x, z + (z > 0 ? -1 : 1) * (d / 2 + .7)));
    const ry = z > 0 ? Math.PI : 0; k.at(x, z, ry); gl.at(x, z, ry); wall(x, z, w, d, h); places.push({ ...P(x, z), w, d, sisi: z > 0 ? 1 : -1, col: o.wall, name: o.name.toLowerCase().replace(/(^|\s)\S/g, c => c.toUpperCase()) });
    if (NY) { aset('t' + noToko++, x, z, ry); const y = h * .5 + 1.9, l = Math.min(w - .6, 7); k.add(box(l + .16, 1.66, .1), '#444', 0, y, d / 2 + .1); if (bisa(x, z)) gl.add(box(.7, .05, .16), '#ffe2b0', 0, 2.36, d / 2 - .8); const f = ry ? -1 : 1; put(sign(o.name, o.sub, l, 1.5, o.bg, o.fg, o.fg2), x, y, z + f * (d / 2 + .16), ry); return; }
    if (o.name === 'SHOWROOM RODA EMAS') { // tampilan ringan: etalase terbuka, sama seperti aset Blender
      k.add(box(w, h, d - 4.6), o.wall, 0, h / 2, -2.3); k.add(box(w, h - 2.95, 4.6), '#2b2e33', 0, (h + 2.95) / 2, d / 2 - 2.3); k.add(box(w, .08, 4.6), '#d8d6cf', 0, .04, d / 2 - 2.3); k.add(box(w + .3, .3, d + .3), '#cfc6b4', 0, h + .1, 0); k.add(box(w + .04, .16, .06), '#d7261e', 0, 3.05, d / 2 + .02);
      for (const s of [-1, 1]) { k.add(box(.3, 3, .3), '#2b2e33', s * (w / 2 - .15), 1.5, d / 2 - .15); k.add(box(.18, 3, 4.6), o.wall, s * (w / 2 - .09), 1.5, d / 2 - 2.3); k.add(box(.12, 3, 4.6), '#a8d4dd', s * 1.05, 1.5, d / 2 - 2.3); gl.add(box(3.6, .05, .3), '#fff3c4', s * 3.45, 2.92, d / 2 - 2); }
    } else k.add(box(w, h, d), o.wall, 0, h / 2, 0); if (o.name !== 'SHOWROOM RODA EMAS') k.add(box(w + .06, .7, d + .06), o.trim || '#6d4b35', 0, .35, 0);
    if (o.name === 'SHOWROOM RODA EMAS'); else if (o.flat) { k.add(box(w + .5, .35, d + .5), '#cfc6b4', 0, h + .1, 0); k.add(cyl(.7, .7, 1.2, 10), '#e07b28', w / 4, h + .95, -d / 5); }
    else { for (const s of [-1, 1]) k.add(box(w + 1, .16, d / 2 + 1.1), o.roof || '#a8452d', 0, h + d * .13, s * (d / 4 + .1), s * .5); k.add(box(w - .1, d * .24, .3), o.wall, 0, h + d * .08, d / 2 - .2); }
    if (bisa(x, z)) { gl.add(box(1.7, 2.4, .12), '#ffd98a', 0, 1.2, d / 2 + .02); k.add(box(.09, 2.3, 1.1), '#6b4326', -.8, 1.15, d / 2 + .55, 0, -.35); k.add(box(2, .05, 1), '#0a7a3d', 0, .03, d / 2 + .75); k.add(box(1.7, .055, .7), '#ffd21f', 0, .03, d / 2 + .75); } else k.add(box(1.7, 2.4, .12), '#3b2a1e', 0, 1.2, d / 2 + .02); k.add(box(1.9, .14, .2), '#e9dcc0', 0, 2.45, d / 2 + .04);
    for (const s of [-1, 1]) if (w > 7 && o.name !== 'SHOWROOM RODA EMAS') { k.add(box(1.7, 1.4, .1), '#e9dcc0', s * w * .32, 1.75, d / 2 + .02); gl.add(box(1.45, 1.15, .1), '#ffdf94', s * w * .32, 1.75, d / 2 + .05); for (const i of [-.4, 0, .4]) k.add(box(.05, 1.2, .12), '#4a3a2c', s * w * .32 + i, 1.75, d / 2 + .08); }
    if (o.awn) for (let i = 0; i < 8; i++) k.add(box(w / 8, .07, 1.3), i % 2 ? o.awn : '#fff', -w / 2 + w / 16 + i * w / 8, 2.85, d / 2 + .6, .22);
    const f = ry ? -1 : 1; put(sign(o.name, o.sub, Math.min(w - .6, 7), 1.5, o.bg, o.fg, o.fg2), x, h * .5 + 1.9, z + f * (d / 2 + (o.awn ? .35 : o.flat ? .12 : 1.15)), ry);
  };
  shop(-15, 13, 9, 9, 4, { wall: '#4f9a86', awn: '#1667b7', name: 'WARUNG BU MISSRAN', sub: 'nasi rames · kopi · gorengan' });
  shop(-31, 14, 13, 11, 4.6, { wall: '#9aa3a4', roof: '#7f8f96', name: 'SASANA SENG', sub: 'tinju · beban · nyali', bg: '#ffd21f', fg: '#151515', fg2: '#b01b14' });
  shop(-48, 13.5, 11, 10, 6, { wall: '#e2a9a0', flat: 1, name: 'KOS PETAK', sub: 'terima putra · bebas tikus' });
  shop(16, 13.5, 11, 10, 5.4, { wall: '#e8edf0', flat: 1, trim: '#1667b7', name: 'BANK SAUDAGAR', bg: '#1667b7', fg: '#fff' });
  shop(33, 13.5, 12, 10, 5, { wall: '#f4f6f2', trim: '#0a7a3d', roof: '#3d7a5a', name: 'KLINIK RAWABESI', sub: 'buka 24 jam', fg: '#0a7a3d', fg2: '#d7261e' });
  shop(50, 13.5, 11, 10, 4.6, { wall: '#c9b591', trim: '#5a4b33', roof: '#6b4a34', name: 'POS POLISI', bg: '#5a4b33', fg: '#ffd21f' });
  shop(-33, -14, 12, 9, 3.8, { wall: '#8c7a68', roof: '#8a6a50', name: 'RONGSOK JAYA', sub: 'beli barang tanpa tanya', bg: '#fff', fg: '#1667b7' });
  shop(-50.5, -14, 11, 9, 5, { wall: '#1f8f8a', flat: 1, trim: '#151515', name: 'DISTRO NECIS', sub: 'baju · topi · kacamata', bg: '#151515', fg: '#ffd21f', fg2: '#fff' });
  shop(-11, -14, 12, 9, 4.8, { wall: '#7b3f8c', flat: 1, name: 'KARAOKE NEON', sub: 'Om Gondrong & kawan', bg: '#ffd21f', fg: '#7b1fa2', fg2: '#d7261e' });
  shop(43, -15.5, 14, 8, 4, { wall: '#d9c48f', roof: '#4a6d8c', name: 'TERMINAL LAMA', sub: 'bus malam · antarkota', bg: '#1667b7', fg: '#ffd21f', fg2: '#fff' });
  // rumah pemain: bentuknya mengikuti hunian yang dimiliki, dipasang lewat rumahku()
  { const x = -12.9, z = 43.6; wall(x, z + .3, 8.6, 9, 5); places.push({ ...P(x, z), w: 8.6, d: 9.4, sisi: 1, col: '#e0a94e', name: 'Rumahmu' }); k.at(x, 33.4).add(box(1.9, .05, 9.6), '#b9b3a4', 0, .02, 0); k.at(x, 38.2).add(box(2, .05, 1), '#0a7a3d', 0, .04, 0); k.add(box(1.7, .055, .7), '#ffd21f', 0, .04, 0); lampu(x + 1.6, 2.6, 37.6); }
  let huniM = null; const rumahku = (t, nama) => { // t: tingkat hunian
    if (huniM) { scene.remove(huniM); huniM.traverse(o => { if (o.isMesh && !o.userData.pinjam) { o.geometry.dispose(); o.material.map?.dispose?.(); } }); } const h = huniM = new T.Group(), p = P(-12.9, 43.6); h.position.set(p.x, 0, p.z); h.rotation.y = Math.PI + p.a; scene.add(h);
    if (NY) { const [n, s] = [['rumah3', .92], ['rumah3', .92], ['rumah3', .92], ['ruko0', 1], ['rumah0', .95], ['rumah2', .98], ['rumah1', 1.05], ['ruko1', 1.05]][t], m = NY.aset(n); m.scale.setScalar(s); m.traverse(o => { o.userData.pinjam = 1; }); h.add(m); }
    else { const q = new Kit0(), [n, s] = [['rumah-a', 5.8], ['rumah-a', 5.8], ['rumah-a', 5.8], ['ruko-a', 6.4], ['rumah-e', 6.2], ['rumah-h', 6.4], ['rumah-k', 6.6], ['ruko-g', 7]][t]; q.at(0, 0, 0).model(M[n], 0, 0, 0, s); h.add(q.mesh()); }
    const pg = new Kit0(); pg.add(box(.09, 2.5, .09), '#33383c', 2.5, 1.25, 6.7); pg.add(box(.09, 2.5, .09), '#33383c', 4.3, 1.25, 6.7); h.add(pg.mesh()); const s = t > 1 ? sign(nama.toUpperCase(), ['', '', 'kontrakan', 'ruko', 'rumah gedong', 'vila', 'kediaman', 'istana'][t], 2.4, 1, '#26352c', '#ffd21f', '#fff') : sign('DIKONTRAKKAN', 'hubungi Makelar Mulyono', 2.4, 1, '#fff', '#d7261e', '#1667b7'); s.position.set(3.4, 2, 6.76); h.add(s);
  };
  // lapak pasar
  const terpal = [['#1667b7', '#fff'], ['#f08a1d', '#ffd21f'], ['#0a7a3d', '#fff'], ['#d7261e', '#fff'], ['#e8559a', '#fff']], dag = [['#d7261e', '#f08a1d'], ['#4c9a2a', '#8bc34a'], ['#ffd21f', '#f0b41d'], ['#7a4b2a', '#c98b4a'], ['#d06a8a', '#f2c4b0']];
  const stalls = [];
  const lapak = (x, z, ry) => {
    const [a, b] = pick(terpal), d = pick(dag); k.at(x, z, ry); wall(x, z, ry % Math.PI ? 2.2 : 3.6, ry % Math.PI ? 3.6 : 2.2, 1);
    if (NY) put(NY.lapak(rnd() * 4 | 0), x, 0, z, ry); else {
    for (const i of [-1.7, 1.7]) for (const j of [-1, 1]) k.add(cyl(.05, .05, 2.6, 5), '#8b6a42', i, 1.3, j);
    for (let i = 0; i < 6; i++) k.add(box(.68, .05, 3.3), i % 2 ? b : a, -1.7 + i * .68, 2.62 + Math.sin(i * 2) * .04, .1, .16);
    k.add(box(3.5, .85, 1.3), '#a87b4c', 0, .43, .25); k.add(box(3.6, .06, 1.5), '#c79a63', 0, .88, .25);
    for (let i = 0; i < 4; i++) { k.add(box(.74, .2, .95), '#6f4d2e', -1.28 + i * .85, 1.0, .25, .12); for (let j = 0; j < 7; j++) k.add(ball(.12 + rnd() * .05, 0), d[(i + j) % 2], -1.5 + i * .85 + (j % 3) * .21, 1.15, -.02 + (j / 3 | 0) * .24); }
    }
    { const p = P(x, z), a = ry + p.a; stalls.push({ x: p.x - Math.sin(a) * .85, z: p.z - Math.cos(a) * .85, ry: a }); }
  };
  for (let z = 11; z < 47; z += 5.5) if (Math.abs(z - 27.5) > 3) { lapak(-5, z, Math.PI / 2); lapak(5, z, -Math.PI / 2); }
  for (const x of [13, 19]) { lapak(x, 32, Math.PI); lapak(x, 40, 0); }
  // umbul-umbul di atas lorong pasar
  for (let z = 10; z < 48; z += 6) { for (let i = 0; i < 12; i++) k.at(-5 + i * .9, z).add(cyl(0, .2, .38, 3), pick(['#d7261e', '#fff', '#ffd21f', '#0a7a3d', '#1667b7']), 0, 3.75 - Math.sin(i / 11 * Math.PI) * .6, 0, Math.PI, 0, 0, 1, 1, .2); }
  put(sign('PASAR MODERN RAWAJAYA', 'murah · ramai · awas copet', 8.4, 1.9), 0, 5, 7.9, Math.PI); if (NY) aset('gapura', 0, 8.12, Math.PI); else for (const s of [-1, 1]) k.at(s * 4.2, 8).add(cyl(.14, .18, 6, 6), '#d7261e', 0, 3, 0);
  // tiang listrik kusut dan lampu jalan
  const kabel = (x0, x1, y, o) => { const A = P(x0, 7.1), B = P(x1, 7.1), l = Math.hypot(B.x - A.x, B.z - A.z), t = Math.atan2(-(B.z - A.z), B.x - A.x); if (l > 45) return; for (let i = 0; i < 8; i++) { const f = t => y - Math.sin(t * Math.PI) * .7, a = i / 8, b = (i + 1) / 8, dx = l / 8, dy = f(b) - f(a), m = (a + b) / 2; k.raw().add(box(Math.hypot(dx, dy), .035, .035), '#17181a', A.x + (B.x - A.x) * m + Math.sin(t) * o, (f(a) + f(b)) / 2, A.z + (B.z - A.z) * m + Math.cos(t) * o, 0, t, Math.atan2(dy, dx)); } };
  for (let x = -45; x <= 45; x += 18) {
    if (NY) aset('tiang', x, 7.1); else k.at(x, 7.1).add(cyl(.12, .17, 7.4, 6), '#8f9292', 0, 3.7, 0), k.add(box(1.8, .1, .12), '#6b4b2e', 0, 6.8, 0), k.add(box(.1, .1, 2), '#8f9292', 0, 5.6, -1), k.add(box(.55, .7, .4), '#5e6d63', .3, 5.9, .2);
    gl.at(x, 7.1).add(box(.4, .12, .6), '#ffe9a8', 0, 5.5, -1.9); lampu(x, 5.2, 5); wall(x, 7.1, .35, .35, 7);
    if (x < 45) for (const o of [-.7, 0, .7]) kabel(x, x + 18, 6.85 - Math.abs(o) * .15, o * .5);
  }
  // kendaraan
  const roda = (x, y, z, r) => { k.add(cyl(r, r, .16, 10), '#1a1a1a', x, y, z, 0, 0, Math.PI / 2); k.add(cyl(r * .5, r * .5, .18, 8), '#b8bcc0', x, y, z, 0, 0, Math.PI / 2); };
  const angkot = (x, z, ry, c) => { k.at(x, z, ry); wall(x, z, ry % Math.PI ? 4.2 : 2, ry % Math.PI ? 2 : 4.2, 2.2); if (NY) return kend('angkot', x, z, ry, { '#2a8fbf': '#2b7ea6', '#0a7a3d': '#2a6a44', '#d7261e': '#a32a22' }[c]); k.add(box(1.8, .75, 4), c, 0, .85, 0); k.add(box(1.7, .85, 3.2), c, 0, 1.6, -.3); k.add(box(1.74, .5, 2.7), '#223039', 0, 1.65, -.3); k.add(box(1.5, .5, .06), '#223039', 0, 1.62, 1.31); k.add(box(1.84, .16, 4.04), '#ffd21f', 0, .8, 0); k.add(box(1.2, .28, .1), '#fff', 0, 2.15, 1.2); for (const s of [-1, 1]) { gl.at(x, z, ry).add(box(.3, .2, .06), '#fff3c4', s * .6, .95, 2.02); for (const j of [-1.2, 1.2]) roda(s * .85, .36, j, .36); } };
  angkot(-24, -3.7, Math.PI / 2, '#2a8fbf'); angkot(29.5, 3.7, -Math.PI / 2, '#0a7a3d'); angkot(-46, 3.7, -Math.PI / 2, '#d7261e');
  k.at(42, -8.7, Math.PI / 2); wall(42, -8.7, 9.4, 2.6, 3); if (NY) kend('bus', 42, -8.7, Math.PI / 2); else { k.add(box(2.4, 2.4, 9), '#f0f0ea', 0, 1.75, 0); k.add(box(2.44, .8, 8.2), '#20303c', 0, 2.2, 0); k.add(box(2.46, .4, 9.04), '#d7261e', 0, 1.2, 0); for (const s of [-1, 1]) for (const j of [-3, 3]) roda(s * 1.1, .5, j, .5); }
  const motors = [], motor = (x, z, ry, c) => { if (NY) { kend(['bebek', 'duatak', 'bebek', 'sport'][motors.length % 4], x, z, ry, redup(c)); const p = P(x, z); motors.push({ x: p.x, z: p.z }); return; } k.at(x, z, ry); for (const j of [-.62, .62]) { k.add(cyl(.3, .3, .1, 10), '#191919', 0, .3, j, 0, 0, Math.PI / 2); k.add(cyl(.14, .14, .12, 8), '#c9ccd0', 0, .3, j, 0, 0, Math.PI / 2); } k.add(box(.2, .3, .85), c, 0, .6, -.15); k.add(box(.24, .1, .8), '#141414', 0, .8, -.25); k.add(box(.24, .55, .12), c, 0, .7, .45, -.3); k.add(box(.6, .05, .05), '#222', 0, 1.02, .4); gl.at(x, z, ry).add(box(.14, .12, .05), '#fff3c4', 0, .9, .55); { const p = P(x, z); motors.push({ x: p.x, z: p.z }); } };
  for (let i = 0; i < 8; i++) { motor(3.4 + i * 1.02, -17.5, .1, pick(['#d7261e', '#1667b7', '#222', '#0a7a3d', '#f08a1d'])); if (i % 3) motor(3.4 + i * 1.02, -13, 3.2, pick(['#d7261e', '#1667b7', '#555', '#e8559a'])); }
  wall(7, -17.5, 7.8, 1.3, .9); put(sign('PARKIR', 'motor 2.000', 2.4, 1.2, '#1667b7', '#fff', '#ffd21f'), 4, 2.4, -11.4); k.at(4, -11.5).add(cyl(.06, .06, 2.6, 5), '#777', 0, 1.3, 0);
  // gerobak bakso dan becak
  const gerobak = (x, z, ry, c, t) => { k.at(x, z, ry); wall(x, z, 2, 2, 2); if (NY) aset('gerobak' + { '#2a8fbf': 0, '#0a7a3d': 1, '#f08a1d': 2, '#d7261e': 3 }[c], x, z, ry); else { k.add(box(1.9, .8, .9), c, 0, .8, 0); k.add(box(1.8, .7, .8), '#a8d4dd', 0, 1.55, 0); k.add(box(2.3, .1, 1.4), '#d7261e', 0, 2.1, 0); for (const s of [-1, 1]) roda(s * .98, .4, .1, .4); k.add(cyl(.26, .26, .3, 10), '#c9ccd0', .4, 1.35, .1); } const m = sign(t, '', 1.7, .5); { const p = P(x, z), a = ry + p.a; m.position.set(p.x + Math.sin(a) * .47, .85, p.z + Math.cos(a) * .47); m.rotation.y = a; } scene.add(m); };
  gerobak(-22, 7.6, Math.PI, '#2a8fbf', 'BAKSO URAT'); gerobak(8.5, -7.6, 0, '#0a7a3d', 'ES DAWET'); gerobak(24.5, 7.8, Math.PI, '#f08a1d', 'PECEL LELE');
  // lapangan dan markas Codet
  for (const x of [-42.5, -19.5]) { k.at(x, 38.5).add(box(.12, 2.4, .12), '#fff', 0, 1.2, -2); k.add(box(.12, 2.4, .12), '#fff', 0, 1.2, 2); k.add(box(.12, .12, 4.1), '#fff', 0, 2.4, 0); }
  shop(42, 44, 14, 7, 3.8, { wall: '#6e6a62', roof: '#5a3a2c', name: 'MARKAS CODET', sub: 'yang tidak berkepentingan minggat', bg: '#151515', fg: '#d7261e', fg2: '#fff' });
  for (const [x, z] of [[33, 34], [34, 33.2], [51, 35], [50, 34.2]]) { if (NY) aset('tong' + (rnd() * 3 | 0), x, z, x); else k.at(x, z).add(cyl(.42, .42, 1.1, 10), pick(['#d7261e', '#1667b7', '#d08a1f']), 0, .55, 0); wall(x, z, .8, .8, 1.1); }
  gl.at(42, 33).add(cyl(.05, .32, .8, 6), '#ff8a1f', 0, .7, 0); k.at(42, 33).add(cyl(.45, .38, .6, 9), '#3b3b3b', 0, .3, 0); lampu(42, 2.2, 33); wall(42, 33, .9, .9, .7);
  const dus = (x, z, a, s) => NY ? (ben('dus', x, z, a, 1.9), ben('dus', x + .05, z, a + .4, 1.4, .63)) : k.model(M.box, x, z, a, s);
  // pohon
  const tanaman = [], tumbuh = (n, x, z, b, s) => { if (x > 500) return put(NY.hijau.tunggal(n, b, s), x, 0, z); const p = P(x, z); tanaman.push([n, p.x, p.z, b, s]); }; // pulau punya wadah sendiri
  const lega = (x, z, r = .8) => { const p = P(x, z); return !rects.some(b => didalam(b, p.x, p.z, r)) && dekat(p.x, p.z).d > 8; };
  const pisang = (x, z) => { if (x < 500 && !lega(x, z)) return; if (NY) { tumbuh('pisang', x, z, x * 17 + z * 3, 1 + rnd() * .3); wall(x, z, .4, .4, 2.4); return; } k.at(x, z).add(cyl(.13, .2, 2.3, 7), '#93a65a', 0, 1.15, 0); for (let i = 0; i < 7; i++) { const a = i * .9; k.add(box(.5, .05, 1.7), i % 2 ? '#4f9a3a' : '#6cb545', Math.sin(a) * .75, 2.55 - (i % 3) * .1, Math.cos(a) * .75, .35, a); } wall(x, z, .4, .4, 2.4); };
  const kelapa = (x, z) => { if (x < 500 && !lega(x, z)) return; if (NY) { tumbuh('kelapa', x, z, x * 13 + z * 5, .95 + rnd() * .2); wall(x, z, .5, .5, 6); return; } for (let i = 0; i < 6; i++) k.at(x, z).add(cyl(.13, .17, 1.15, 6), i % 2 ? '#8a6f4d' : '#9c8059', i * i * .035, .55 + i * 1.08, 0, 0, 0, -.06 * i); for (let i = 0; i < 9; i++) { const a = i * .7; k.add(box(.42, .05, 1.5), '#4c8f35', .9 + Math.sin(a) * .8, 6.6, Math.cos(a) * .8, -.12, a); k.add(box(.32, .05, 1.4), '#3f7d2d', .9 + Math.sin(a) * 2, 6.2, Math.cos(a) * 2, .65, a); } for (const a of [0, 2, 4]) k.add(ball(.2), '#8b9a3a', .9 + Math.sin(a) * .25, 6.3, Math.cos(a) * .25); wall(x, z, .5, .5, 6); };
  for (const p of [[-46, 30], [-57, 24], [-19.6, 47.4], [-16, 31], [24, 46], [56, 24], [-55, -10], [-22, -24], [30, -24]]) pisang(...p);
  for (const p of [[-45, 46.5], [-17, 24], [27, 22.5], [57, 46], [-57, -26], [2, -24], [57, -24], [-23, 47]]) kelapa(...p);
  // sampah untuk dipulung
  const trash = [[-38, 21.5], [-8.7, 21.5], [9, 22], [24, 28.5], [-52, 30], [-20, -21], [-41, -8], [25, -10], [52, 22], [-11.6, 30.4], [9, 46], [26, 40]].map(([x, z]) => {
    const t = new Kit0(); t.add(ball(.5), '#22252a', 0, .32, 0, 0, 1, 0, 1, .8, 1); t.add(ball(.38), '#3b4148', .55, .25, .15, 0, 0, 0, 1, .8, 1); t.add(box(.5, .35, .4), '#b98a52', -.5, .2, .25, 0, .5, 0); t.add(cyl(.08, .08, .3, 6), '#4fb0a0', .1, .1, .6, 1.5, .5, 0); t.add(cyl(.07, .07, .25, 6), '#d7261e', -.2, .08, .65, 1.5, 1.5, 0);
    const m = NY ? NY.benda([['sampah', 0, 0, 0, x, 1.35], ['sampah', .62, 0, .15, x + 2, 1.1], ['dus', -.55, 0, .3, .5, 1.1]]) : t.mesh(), p = P(x, z); m.position.set(p.x, 0, p.z); m.rotation.y = p.a; scene.add(m); return { x: p.x, z: p.z, m, back: 0 };
  });
  // samsak di depan sasana
  for (const x of [-37, -34.4]) { k.at(x, 7.9); k.add(box(.12, 2.7, .12), '#444', -.8, 1.35, 0); k.add(box(1.0, .12, .12), '#444', -.35, 2.65, 0); k.add(cyl(.2, .2, 1.1, 8), '#b01b14', 0, 1.55, 0); k.add(box(.03, .6, .03), '#999', 0, 2.35, 0); wall(x, 7.9, .5, .5, 2); }
  // coretan di tembok
  if (LURUS) { put(sign('CODET ISING', '', 7, 1.6, '#d8cbb0', '#151515'), 20, 1.35, 49.6, Math.PI); put(sign('MACAN SENG', '', 6, 1.5, '#d8cbb0', '#b01b14'), -30, 1.35, 49.6, Math.PI); put(sign('RAWABESI KERAS', '', 7, 1.5, '#d8cbb0', '#1667b7'), 20, 1.35, -29.6); }
  // latar rumah di luar tembok
  const LB = { rumah: 5, ruko: 3, gedung: 3 }, bentuk = (n, x, z, a) => { const j = n.match(/^[a-z]+/)[0], m = NY.aset(j + (Math.abs(Math.round(x * 7 + z * 3)) % LB[j])); m.position.set(x, 0, z); m.rotation.y = a; wadah.add(m); };
  const latarP = (n, x, z, a, s) => NY ? bentuk(n, x, z, a) : k.polos(M[n], x, z, a, s), latar = (n, x, z, a, s) => { if (x > 58 && z > 50) return; if (!NY) return k.model(M[n], x, z, a, s); const p = P(x, z); bentuk(n, p.x, p.z, a + p.a); };
  const nm = p => Object.keys(M).filter(n => n.startsWith(p)), rumah = nm('rumah'), ruko = nm('ruko'), gedung = nm('gedung');
  if (LURUS) {
  for (let i = 0; i < 15; i++) { const x = -70 + i * 10; latar(i % 4 === 3 ? pick(ruko) : pick(rumah), x + rnd() * 2, 57 + rnd() * 2, Math.PI, 5.6 + rnd()); latar(i % 4 === 1 ? pick(ruko) : pick(rumah), x + rnd() * 2, -37 - rnd() * 2, 0, 5.6 + rnd()); }
  for (const s of [-1]) for (const [x, z] of [[72, 15], [72, 27], [72, 39], [72, -15], [84, 14], [84, -14], [97, 5], [97, -5]]) latar(pick(ruko), s * x, z, x > 90 ? -s * Math.PI / 2 : z > 0 ? Math.PI : 0, 7);
  for (let i = 0; i < 16; i++) latar(pick(gedung), -90 + i * 12 + rnd() * 5, i % 2 ? 76 + rnd() * 8 : -56 - rnd() * 8, 0, 9 + rnd() * 5);
  } else {
    const jauh = (x, z, m) => dekat(x, z).d > m && !diLaut(x, z, 9); // rumah latar dan tembok mengikuti bentuk kota
    for (const o of T0.tutup ? [51] : [51, -30]) for (let s = T0.tutup ? 0 : -1; s < L; s += 4 * (o > 0 ? 1 : 1)) { const p = jalur(s + 2, o); if (dekat(p.x, p.z).d < Math.abs(o) - .4 || diLaut(p.x, p.z)) continue; const lebar = 4.3 * (1 + (T0.id === 'lingkaran' ? 1.05 : o / 12) * 0), q = jalur(s, o), q2 = jalur(s + 4, o), l = Math.hypot(q2.x - q.x, q2.z - q.z) + .5; k.raw().add(box(l, 2.6, .6), '#d8cbb0', p.x, 1.3, p.z, 0, p.a); k.add(box(l + .1, .18, .75), '#9c4a32', p.x, 2.65, p.z, 0, p.a); }
    if (!T0.tutup) for (const s of [-1.2, L + 1.2]) for (const [a, b] of [[-30, -7.6], [7.6, 51]]) { const p = jalur(s, (a + b) / 2); if (!diLaut(p.x, p.z)) k.raw().add(box(.6, 2.6, b - a), '#d8cbb0', p.x, 1.3, p.z, 0, p.a); }
    const pos = [], muat = (x, z, r) => pos.every(q => Math.hypot(q[0] - x, q[1] - z) > r + q[2]) && pos.push([x, z, r]);
    for (const o of T0.tutup ? [58] : [58, -37]) for (let s = T0.tutup ? 0 : -8, i = 0; s < L + (T0.tutup ? 0 : 8); s += 2.2) { const p = jalur(s, o + (o > 0 ? 1 : -1) * rnd() * 2); if (jauh(p.x, p.z, Math.abs(o) - .5) && muat(p.x, p.z, 4.6)) latarP(i++ % 5 === 3 ? pick(ruko) : pick(rumah), p.x, p.z, p.a + (o > 0 ? Math.PI : 0), 5.6 + rnd()); }
    for (let s = T0.tutup ? 0 : -20; s < L; s += 6) for (const o of T0.tutup ? [78] : [78, -56]) { const p = jalur(s, o + rnd() * 6); if (jauh(p.x, p.z, Math.abs(o) - 2) && muat(p.x, p.z, 7)) latarP(pick(gedung), p.x, p.z, p.a, 9 + rnd() * 5); }
    if (!T0.tutup) for (const [s, d] of [[-14, 0], [L + 14, 0], [-28, 1], [L + 28, 1]]) for (const o of [-14, 15]) { const p = jalur(s, o); if (!diLaut(p.x, p.z, 6)) latarP(pick(ruko), p.x, p.z, p.a + (o > 0 ? Math.PI : 0), 7); }
    if (T0.tutup) alunalun();
  }
  function alunalun() { // taman di tengah kota yang melingkar
    const c = new Kit0(), R0 = T0.id === 'lingkaran' ? 17 : 19, batu = (x, z, w, d, h) => rects.push({ x, z, w, d, h, a: 0, c: 1, s: 0, r: Math.hypot(w, d) / 2 }); c.at().add(cyl(R0, R0, .06, 30), '#c9bd9f', 0, .0, 0); c.add(cyl(R0 - 2.5, R0 - 2.5, .06, 30), '#7d9a45', 0, .03, 0); for (const a of [0, 1]) c.add(box(R0 * 2, .06, 2.6), '#c9bd9f', 0, .05, 0, 0, a * Math.PI / 2);
    c.add(cyl(3.4, 3.7, .7, 14), '#b9b3a4', 0, .35, 0); batu(0, 0, 6, 6, .8); if (NY) { const m = NY.aset('beringin'); scene.add(m); } else { c.add(cyl(.7, 1.3, 4.4, 9), '#6d5138', 0, 2.6, 0); for (let i = 0; i < 7; i++) c.add(cyl(.05, .07, 3.4, 5), '#7c6247', Math.sin(i * .9) * 1.9, 2.6, Math.cos(i * .9) * 1.9); for (const [x, y, z, r] of [[0, 6.6, 0, 3], [2.2, 5.8, 1, 2.2], [-2.1, 5.9, .8, 2.3], [.4, 5.7, -2.3, 2.2], [0, 8.2, .3, 2]]) c.add(ball(r, 1), y > 6 ? '#4f8a3a' : '#5f9a42', x, y, z, 0, 0, 0, 1, .72, 1); }
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + Math.PI / 8, x = Math.sin(a) * (R0 - 4), z = Math.cos(a) * (R0 - 4); c.at(x, z, a); c.add(box(2, .12, .55), '#a87b4c', 0, .5, 0); c.add(box(2, .5, .1), '#a87b4c', 0, .85, .26); for (const s of [-.8, .8]) c.add(box(.1, .5, .5), '#444', s, .25, 0); rects.push({ x, z, w: 2, d: .7, h: .9, a, c: Math.cos(a), s: Math.sin(a), r: 1.2 }); }
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4, x = Math.sin(a) * 9, z = Math.cos(a) * 9; c.at(x, z).add(cyl(.08, .12, 3.6, 6), '#33383c', 0, 1.8, 0); gl.raw().add(ball(.28), '#ffe9a8', x, 3.75, z); lamps.push([x, 3.7, z]); batu(x, z, .3, .3, 3); }
    scene.add(c.mesh()); places.push({ x: 0, z: 0, a: 0, w: 0, d: 0, col: '#7d9a45', name: 'Alun-alun' });
  }
  for (const [n, x, z, d] of [['police', 50, 3.7, -1], ['ambulance', 36, 3.7, -1], ['garbage-truck', -38, -3.7, 1], ['van', 8, -3.7, 1]]) { if (listrik(n)) { put(mobilM(n, LISTRIK[n], false), x, 0, z, d * Math.PI / 2); wall(x, z, 3.1, 1.6, 1.7); continue; } if (NY) kend(n, x, z, d * Math.PI / 2, CATMOB[n]); else k.model(M[n], x, z, d * Math.PI / 2, 1.3); wall(x, z, NY ? 4.3 : 3.9, 2.1, 2); }
  for (const [x, z] of [[10.6, -10.4], [10.5, -19.6], [3.4, -19.6]]) NY ? aset('kerucut', x, z, x) : k.model(M.cone, x, z, 0, 1.4); for (const [x, z, a] of [[8.4, 14, .3], [8.6, 15.2, 1], [-8.4, 33, .7], [25, 34, 0], [25.2, 35.2, .4]]) { dus(x, z, a, 1.5); wall(x, z, .8, .8, .8); }
  // ruang dalam: sel dan bangsal
  const room = (a, wallc, floor) => { const [x0, x1, z0, z1] = a, w = x1 - x0 + 1, d = z1 - z0 + 1, x = (x0 + x1) / 2, z = (z0 + z1) / 2; k.at(x, z).add(box(w, .2, d), floor, 0, -.1, 0); for (const s of [-1, 1]) for (const [y, h, c] of [[2.15, 2.5, wallc], [.45, .9, '#7c8a80']]) { k.add(new T.PlaneGeometry(w, h), c, 0, y, s * (d / 2 - .15), 0, s > 0 ? Math.PI : 0); k.add(new T.PlaneGeometry(d, h), c, s * (w / 2 - .15), y, 0, 0, -s * Math.PI / 2); } };
  tutup(); ke('sel'); room(AREA.sel, '#a8a89a', '#6d6d68'); for (let i = 0; i < 12; i++) k.at(596.4 + i * .85, 2.6).add(cyl(.05, .05, 3, 6), '#33383c', 0, 1.5, 0); wall(601, 2.6, 10, .2, 1.3);
  for (const x of [597, 605]) { k.at(x, -2.6).add(box(1.3, .4, 2.4), '#7a5b3c', 0, .25, 0); k.add(box(1.2, .12, 2.3), '#9fb0b8', 0, .5, 0); wall(x, -2.6, 1.3, 2.4, .6); }
  put(sign('SEL RAWABESI', 'dilarang ribut', 4, 1.1, '#5a4b33', '#ffd21f', '#fff'), 601, 2.6, -4.2);
  tutup(); ke('rs'); room(AREA.rs, '#dcebe4', '#c5d4cd'); for (let i = 0; i < 5; i++) { k.at(635.6 + i * 3.1, -3.4).add(box(1.3, .5, 2.4), '#cfd6d8', 0, .35, 0); k.add(box(1.25, .16, 2.3), '#fff', 0, .66, 0); k.add(box(1.26, .06, 1.3), '#7fc4b0', 0, .76, .5); k.add(box(.9, .14, .4), '#eef', 0, .8, -.85); wall(635.6 + i * 3.1, -3.4, 1.3, 2.4, .8); }
  put(sign('BANGSAL MELATI', 'jam besuk 10.00-12.00', 5, 1.2, '#fff', '#0a7a3d', '#d7261e'), 642, 2.6, -5.3); lampu(601, 3, 0); lampu(642, 3, 0);
  tutup(); ke();
  // ---------- timur: Jalan Saudagar dan Pelabuhan Karat ----------
  const laut = (x0, x1, z0, z1) => { const p = P(113, 30), dx = (x0 + x1) / 2 - 113, dz = (z0 + z1) / 2 - 30, c = Math.cos(p.a), s = Math.sin(p.a), w = x1 - x0, d = z1 - z0; rects.push({ x: p.x + dx * c + dz * s, z: p.z - dx * s + dz * c, w, d, h: .3, col: '#3f93b8', a: p.a, c, s, r: Math.hypot(w, d) / 2 }); };
  k.at(113, 30).add(box(171, .1, 100), '#3f93b8', 32.5, -.03, 54.2); k.add(box(90, .06, 15.4), '#8f8c84', -8, .01, -3.4); k.add(box(90, .5, .7), '#c9c3b4', -8, .1, 4.2); for (let x = -51; x < 37; x += 4) k.add(box(1.6, .52, .72), '#ffd21f', x, .1, 4.2);
  laut(60, 109.8, 34.2, 62); laut(116.2, 231, 34.2, 134); laut(109, 117, 49.4, 62); k.add(box(6.4, .3, 16), '#8a6a45', 0, .0, 12); for (let z = 5; z < 20; z += 1) k.add(box(6.4, .04, .08), '#6d5132', 0, .16, z); for (let z = 6; z < 21; z += 4) for (const s of [-3.2, 3.2]) k.add(cyl(.16, .2, 1.6, 6), '#5d4630', s, .4, z);
  if (LURUS) { tembok(105.3, -30, 90, .6); tembok(150, -18.5, .6, 23); tembok(150, 21, .6, 27); } else tembok(150, 27.5, .6, 13);
  for (const s of [-1, 1]) { k.at(60, s * 7.6).add(cyl(.22, .28, 6.6, 8), '#1667b7', 0, 3.3, 0); wall(60, s * 7.6, .6, .6, 6.6); } put(sign('JALAN SAUDAGAR', 'kerja · kursus · bursa · pelabuhan', 11, 1.9, '#1667b7', '#ffd21f', '#fff'), 59.9, 5.9, 0, -Math.PI / 2); put(sign('PASAR MODERN RAWAJAYA', 'hati-hati di jalan', 11, 1.9), 60.1, 5.9, 0, Math.PI / 2);
  shop(68, -14, 11, 10, 5, { wall: '#d8dcc8', trim: '#4b4230', roof: '#7a4a35', name: 'BALAI KERJA', sub: 'lowongan tiap hari', bg: '#fff', fg: '#0a7a3d', fg2: '#1667b7' });
  shop(82, -14, 11, 10, 5.6, { wall: '#f2e2b8', flat: 1, name: 'KURSUS PINTAR', sub: 'lulus atau ngulang', bg: '#0a7a3d', fg: '#fff', fg2: '#ffd21f' });
  shop(96, -14, 10, 9, 4, { wall: '#e58f6b', awn: '#d7261e', name: 'KELONTONG MBAK ANTI', sub: 'jamu · rokok · obat' });
  shop(110, -14, 11, 10, 4.6, { wall: '#777c80', roof: '#4a4e52', name: 'BESI TUA KARTA', sub: 'alat pertukangan, katanya', bg: '#151515', fg: '#ffd21f', fg2: '#fff' });
  shop(124, -14, 12, 10, 7, { wall: '#dfe6ec', flat: 1, trim: '#0a7a3d', name: 'BURSA RAWABESI', sub: 'naik turun tanggung sendiri', bg: '#0a7a3d', fg: '#ffd21f', fg2: '#fff' });
  shop(139, -14, 11, 10, 5.2, { wall: '#cfb7d6', roof: '#6d3f56', name: 'MAKELAR MULYONO', sub: 'rumah · ruko · usaha', bg: '#fff', fg: '#7b1fa2', fg2: '#d7261e' });
  shop(70, 13.5, 11, 10, 5.2, { wall: '#5a2f3a', flat: 1, name: 'KLUB DOMINO', sub: 'uang mainan, gengsi asli', bg: '#d7261e', fg: '#ffd21f', fg2: '#fff' });
  shop(86, 13.5, 11, 10, 5, { wall: '#b8a06e', roof: '#3f3a36', name: 'BALAI GENG', sub: 'masuk baik-baik', bg: '#151515', fg: '#fff', fg2: '#ffd21f' });
  shop(102, 13.5, 11, 10, 4.4, { wall: '#5f7f95', roof: '#8a4a35', name: 'BENGKEL KNALPOT', sub: 'motor · servis · balap', bg: '#ffd21f', fg: '#151515', fg2: '#d7261e' });
  shop(124, 13.5, 11, 10, 4.6, { wall: '#dfe9e6', trim: '#1667b7', roof: '#2f6d8c', name: 'LOKET KAPAL', sub: 'enam pulau, satu kapal', bg: '#1667b7', fg: '#fff', fg2: '#ffd21f' });
  shop(140, 13.5, 12, 10, 5.4, { wall: '#94694f', roof: '#6c7074', name: 'GUDANG KARAT', sub: 'dilarang masuk', bg: '#d8cbb0', fg: '#8a3b22', fg2: '#151515' });
  shop(-53, 38, 10, 9, 5.6, { wall: '#e6dcc0', trim: '#7a3b1e', roof: '#7a3b2a', name: 'MUSEUM RAWABESI', sub: 'koleksi · purbakala · lelang', bg: '#7a3b1e', fg: '#ffe9a8', fg2: '#fff' });
  shop(29.5, -15, 8, 9, 4.6, { wall: '#3f5f8a', flat: 1, trim: '#151515', name: 'WARNET RAWABESI', sub: 'internet 24 jam', bg: '#151515', fg: '#5fe0ff', fg2: '#ffd21f' });
  shop(17.3, -14.5, 12, 10, 5.4, { wall: '#e8e6e0', flat: 1, trim: '#2b2e33', name: 'SHOWROOM RODA EMAS', sub: 'jual mobil · bengkel · balapan', bg: '#17191d', fg: '#ffd21f', fg2: '#fff' });
  put(mobilM('kilat', '#f3ab0d', false), 13.9, .1, -12.15, .66); put(mobilM('cakar', '#a3221c', false), 20.7, .1, -11.9, -.62);
  for (const [x, z, a, c] of [[68, 30.4, 0, '#c1502e'], [84.5, 30.6, 0, '#1f6d8c'], [84.5, 30.6, 1, '#d08a1f'], [88, 21.4, 0, '#3d7a4a'], [104, 30.6, 0, '#8c3a30'], [122, 30.6, 0, '#33698f'], [122, 30.6, 1, '#b0592e'], [134, 30.4, 0, '#527a3a'], [146, 28, 0, '#a5452c']]) { if (NY) aset('peti', x, z, 0, 1, a * 2.45, redup(c)); else { k.at(x, z, 0, a * 2.5); k.add(box(6, 2.45, 2.4), c, 0, 1.25, 0); for (let i = -2.6; i < 2.8; i += .65) k.add(box(.12, 2.3, 2.5), c, i, 1.25, 0, 0, 0, 0, 1.02); k.add(box(.05, 2.1, 1), '#e9e4d8', 3.02, 1.2, .5); } if (!a) wall(x, z, 6, 2.5, 2.6); }
  k.at(130, 27.5); for (const s of [-1.6, 1.6]) for (const q of [-1.6, 1.6]) { if (!NY) k.add(box(.28, 10, .28), '#d9a51f', s, 5, q); wall(130 + s, 27.5 + q, .4, .4, 5); } if (NY) aset('derek', 130, 27.5); else { k.add(box(3.8, .5, 16), '#d9a51f', 0, 10, 4); k.add(box(.06, 4, .06), '#222', 0, 8, 10); k.add(box(2.2, 1.6, 2), '#e9e4d8', 0, 8.6, 0); }
  const perahu = (x, z, ry, c, s = 1) => { if (NY) return aset('perahu', x, z, ry, s, 0, redup(c)); k.at(x, z, ry); k.add(box(2.4 * s, .9 * s, 7 * s), c, 0, .4 * s, 0); k.add(cyl(0, 1.7 * s, 2.4 * s, 4), c, 0, .4 * s, 4.6 * s, Math.PI / 2, 0, 0, 1, 1, .38); k.add(box(2.5 * s, .14 * s, 7.1 * s), '#fff', 0, .86 * s, 0); k.add(box(1.8 * s, 1.6 * s, 2.4 * s), '#f0f0ea', 0, 1.7 * s, -1.6 * s); k.add(box(1.84 * s, .6 * s, 2 * s), '#20303c', 0, 1.95 * s, -1.6 * s); k.add(cyl(.05 * s, .07 * s, 4 * s, 5), '#7a5b3c', 0, 2.8 * s, 1.2 * s); };
  perahu(120.5, 44, 0, '#d7261e', 1.7); perahu(100, 42, 1.2, '#0a7a3d'); perahu(86, 47, -.8, '#1667b7'); perahu(140, 44, 1.6, '#f08a1d'); perahu(72, 52, .4, '#7b3f8c', 1.4);
  for (const x of [62, 78, 94, 113, 132, 147]) { if (NY) aset('tiang', x, 7.1); else k.at(x, 7.1).add(cyl(.12, .17, 7.4, 6), '#8f9292', 0, 3.7, 0), k.add(box(1.8, .1, .12), '#6b4b2e', 0, 6.8, 0), k.add(box(.1, .1, 2), '#8f9292', 0, 5.6, -1); gl.at(x, 7.1).add(box(.4, .12, .6), '#ffe9a8', 0, 5.5, -1.9); lampu(x, 5.2, 5); wall(x, 7.1, .35, .35, 7); } lampu(100, 5, 26); lampu(128, 5, 27);
  for (const p of [[75.5, -25], [103, -24], [131, -25], [147, -23]]) kelapa(...p); for (const p of [[63.5, 22], [89, -24], [117, -23]]) pisang(...p); for (const [x, z] of [[92.5, 20], [93.4, 21], [116, 20.6], [135, 21], [76, 21]]) { dus(x, z, x, 1.6); wall(x, z, .9, .9, .9); } gerobak(116, 8, Math.PI, '#d7261e', 'SATE KERE');
  for (const [n, x, z, d] of [['truck-flat', 92, 3.7, -1], ['garbage-truck', 128, 3.7, -1], ['van', 76, -3.7, 1], ['suv', 118, -3.7, 1]]) { if (listrik(n)) { put(mobilM(n, LISTRIK[n], false), x, 0, z, d * Math.PI / 2); wall(x, z, 3.1, 1.6, 1.7); continue; } if (NY) kend(n, x, z, d * Math.PI / 2, CATMOB[n]); else k.model(M[n], x, z, d * Math.PI / 2, 1.3); wall(x, z, NY ? 4.3 : 3.9, 2.1, 2); }
  if (LURUS) { for (let i = 0; i < 8; i++) latar(i % 3 === 1 ? pick(ruko) : pick(rumah), 80 + i * 10 + rnd() * 2, -37 - rnd() * 2, 0, 5.6 + rnd()); for (let i = 0; i < 6; i++) latar(pick(gedung), 102 + i * 13, -56 - rnd() * 8, 0, 9 + rnd() * 5); for (const [x, z] of [[162, 15], [162, 27], [162, -15], [174, 14], [174, -14], [187, 5], [187, -5]]) latar(pick(ruko), x, z, x > 180 ? -Math.PI / 2 : z > 0 ? Math.PI : 0, 7); }
  trash.push(...[[75, 26.5], [109, 22], [137, -24], [89, -22], [146, 21.5]].map(([x, z]) => { const m = trash[0].m.clone(), p = P(x, z); m.position.set(p.x, 0, p.z); scene.add(m); return { x: p.x, z: p.z, m, back: 0 }; })); tutup();
  if (NY) hias(ben);
  tutup();
  if (NY) NY.hijau.tanam({ tanaman, scene, P, dekat, jalur, L: T0.L, rects, didalam, wall, jauhi: [...trash, ...stalls.map(s => ({ x: s.x, z: s.z })), ...Object.values(RUANG).map(r => P(...r.luar)), P(-12.9, 33), ...jauhi.map(p => P(...p)), ...pintuDepan] });
  // kapal dan pulau
  ke('kapal');   k.at(1604, 0); k.add(box(330, .1, 330), '#2f7fa0', 0, -1.6, 0); if (NY) aset('kapal', 1604, 0); else { k.add(box(19, 1.8, 9), '#d7261e', 0, -1, 0); k.add(cyl(0, 4.5, 6, 4), '#d7261e', 12.4, -1, 0, 0, 0, -Math.PI / 2, .28, 1, 1); k.add(box(19, .14, 9), '#a87b4c', 0, -.07, 0); for (let i = -9; i < 9.5; i += 1) k.add(box(.05, .02, 9), '#7f5a35', i, .01, 0); for (const s of [-1, 1]) { k.add(box(19, .08, .1), '#fff', 0, 1, s * 4.4); k.add(box(19, .08, .1), '#fff', 0, .55, s * 4.4); for (let i = -9; i <= 9; i += 1.5) k.add(box(.08, 1, .08), '#fff', i, .5, s * 4.4); } k.add(box(5, 2.8, 5), '#f0f0ea', -5, 1.4, 0); k.add(box(5.1, .8, 4.4), '#20303c', -5, 1.9, 0); k.add(box(5.6, .2, 5.6), '#1667b7', -5, 2.9, 0); k.add(cyl(.5, .6, 2.6, 10), '#ffd21f', -5.6, 4.2, 0); } wall(1599, 0, 5, 5, 3); for (const [x, z] of [[4, -2.6], [5.1, -2.4], [6.6, 2.7]]) { dus(1604 + x, z, x, 1.6); wall(1604 + x, z, .9, .9, .9); } lampu(1604, 4, 0); tutup(); ke('pulau');
  k.at(1018, 0); k.add(box(330, .1, 330), '#3f9fbf', 0, -.35, 0); k.add(cyl(22, 25, .5, 26), '#e8cf93', 0, -.25, 0, 0, 0, 0, 1, 1, .78); k.add(cyl(12, 14, .3, 18), '#8fae52', -3, -.08, -3, 0, 0, 0, 1, 1, .7); k.add(box(3.4, .2, 16), '#8a6a45', 10, .02, 16); for (const [x, z] of [[1006, -9], [1012, -11], [1026, -9], [1031, -4], [1005, 5], [1022, -11.5]]) kelapa(x, z); for (const [x, z] of [[1016, -10], [1029, 3]]) pisang(x, z);
  k.at(1012, -5); k.add(box(6, .2, 4.4), '#8a6a45', 0, .1, 0); for (const s of [-2.7, 2.7]) for (const q of [-1.9, 1.9]) k.add(cyl(.12, .14, 3, 6), '#6d5132', s, 1.5, q); for (const s of [-1, 1]) k.add(box(7, .16, 3.1), '#c79a4e', 0, 3.5, s * 1.25, s * .5); k.add(box(5, .9, .8), '#a87b4c', 0, .65, 1.2); wall(1012, -4.6, 6, 3.6, 3); perahu(1032.5, 19, 0, '#d7261e', 1.4); lampu(1018, 4, 0); tutup(); ke();
  bangunRuang({ Kit: Kit0, solid, glow, wall, lampu, motor: motorM, mobil: mobilM, grup: id => { const g = ke(id); ke(); return g; } });
  if (NY) { hiasRuang(RUANG, (id, l) => ke(id).add(NY.benda(l))); ke(); }
  const cars = [['sedan', 30, 1], ['truck-flat', 90, 1], ['suv', 70, -1], ['taxi', 10, -1], ['van', 135, -1], ['sedan', 170, 1], ['truck-flat', 200, -1]].map(([n, s, d], i) => { let m; if (listrik(n)) { m = new T.Group(); m.badan = mobilM(n, i === 5 ? '#235f94' : LISTRIK[n], true); m.badan.rotation.y = d * Math.PI / 2; m.add(m.badan); } else if (NY) { m = new T.Group(); m.badan = NY.kendaraan(n, i > 4 ? ['#a8a59a', '#7a4a2a'][i - 5] : CATMOB[n], true); m.badan.rotation.y = d * Math.PI / 2; m.add(m.badan); } else { const c = new Kit0(); c.model(M[n], 0, 0, d * Math.PI / 2, 1.3); m = c.mesh(); } scene.add(m); return { m, s: s / 210 * T0.L, d, v: 6, honk: 0, x: 0, z: 0, a: 0 }; });
  // pelaminan di belakang bank
  { const c = new Kit(); c.at(17, 21.3); c.add(box(6, .35, 2.6), '#b01b14', 0, .17, 0); c.add(box(6, 3, .14), '#fff6cf', 0, 1.8, -1.15); for (let i = -2; i < 3; i++) c.add(box(.5, 2.8, .16), i % 2 ? '#e8559a' : '#ffd21f', i * 1.25, 1.8, -1.12); for (const s of [-.65, .65]) { c.add(box(.95, .5, .8), '#d9a51f', s, .6, -.4); c.add(box(.95, .9, .14), '#d9a51f', s, 1.1, -.75); } for (const s of [-2.8, 2.8]) { c.add(cyl(.08, .1, 3.4, 6), '#d9a51f', s, 1.7, 1.1); for (let i = 0; i < 6; i++) c.add(ball(.2, 0), ['#fff', '#e8559a', '#d7261e'][i % 3], s + (i % 2) * .16, .9 + i * .42, 1.1); } wall(17, 20.9, 6, 1.9, .9); scene.add(c.mesh()); put(sign('PELAMINAN', 'Pak RT siap jadi saksi', 4.4, 1), 17, 3.75, 22.3, 0); lampu(17, 3, 24); }
  Kit0.auto = false; return { stalls, motors, trash, cars, akar: scene, grup, rumahku };
}
// tabrakan lingkaran lawan kotak (kotak boleh miring)
export function collide(p, r, area) {
  for (const b of rects) { const dx = p.x - b.x, dz = p.z - b.z; if (Math.abs(dx) > b.r + r || Math.abs(dz) > b.r + r) continue; let x = dx * b.c - dz * b.s, z = dx * b.s + dz * b.c; const w = b.w / 2, d = b.d / 2, cx = Math.max(-w, Math.min(x, w)), cz = Math.max(-d, Math.min(z, d)), ex = x - cx, ez = z - cz; let q = ex * ex + ez * ez; if (q >= r * r) continue; if (q > 1e-6) { q = Math.sqrt(q); x = cx + ex / q * r; z = cz + ez / q * r; } else { const l = x + w, k = w - x, n = z + d, f = d - z, m = Math.min(l, k, n, f); if (m === l) x = -w - r; else if (m === k) x = w + r; else if (m === n) z = -d - r; else z = d + r; } p.x = b.x + x * b.c + z * b.s; p.z = b.z - x * b.s + z * b.c; }
  if (area === 'kota') return kurung(p); const a = AREA[area]; if (a) { p.x = Math.max(a[0], Math.min(a[1], p.x)); p.z = Math.max(a[2], Math.min(a[3], p.z)); }
}
export function clear(ax, az, bx, bz, pad = .4, y = 0) {
  for (const b of rects) { if (b.h < y) continue; const p = ax - b.x, q = az - b.z, u = bx - b.x, v = bz - b.z, x0 = p * b.c - q * b.s, z0 = p * b.s + q * b.c, dx = u * b.c - v * b.s - x0, dz = u * b.s + v * b.c - z0; let t0 = 0, t1 = 1, ok = true; for (const [o, d, h] of [[x0, dx, b.w / 2 + pad], [z0, dz, b.d / 2 + pad]]) { if (Math.abs(d) < 1e-6) { if (Math.abs(o) > h) ok = false; } else { let a = (-h - o) / d, c = (h - o) / d; if (a > c) [a, c] = [c, a]; t0 = Math.max(t0, a); t1 = Math.min(t1, c); if (t0 > t1) ok = false; } } if (ok) return false; }
  return true;
}
