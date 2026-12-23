// Peta kecil dan peta besar. Koordinat dunia: x ke kanan, z ke bawah (utara di atas).
import { rects, places } from './world.js?v=003aaff7fd';
import { T0, P as PL, jalur, keS } from './tata.js?v=003aaff7fd';
let X0 = -61, Z0 = -31, W = 214, H = 82; const K = 6, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const base = document.createElement('canvas');
export function drawBase() {
  const [a, b, d, e] = T0.batas; X0 = a - 3; Z0 = d - 3; W = b - a + 6; H = e - d + 6; base.width = W * K; base.height = H * K;
  const c = base.getContext('2d'); c.scale(K, K); c.translate(-X0, -Z0); c.fillStyle = '#b89a6c'; c.fillRect(X0, Z0, W, H);
  const O = (col, x, z, w, d, a, garis) => { c.save(); c.translate(x, z); c.rotate(-a); c.fillStyle = col; c.fillRect(-w / 2, -d / 2, w, d); if (garis) { c.strokeStyle = '#16211d'; c.lineWidth = .3; c.strokeRect(-w / 2, -d / 2, w, d); } c.restore(); }, R = (col, x, z, w, d) => { const p = PL(x, z); O(col, p.x, p.z, w, d, p.a); };
  const L = T0.L, tepi = T0.tutup ? 0 : 60, pita = (s0, s1, o, w, col, dash) => { c.beginPath(); for (let s = s0; s <= s1 + .01; s += 1.5) { const p = jalur(Math.min(s, s1), o); s === s0 ? c.moveTo(p.x, p.z) : c.lineTo(p.x, p.z); } c.lineJoin = 'round'; c.lineWidth = w; c.strokeStyle = col; c.setLineDash(dash || []); c.stroke(); c.setLineDash([]); };
  if (T0.tutup) { pita(0, L, 25, 52, '#e3c795'); pita(0, L, -14, 30, '#e3c795'); c.beginPath(); T0.titik.forEach((t, i) => i ? c.lineTo(t.x, t.z) : c.moveTo(t.x, t.z)); c.fillStyle = '#e3c795'; c.fill(); c.beginPath(); c.arc(0, 0, T0.id === 'lingkaran' ? 17 : 19, 0, 7); c.fillStyle = '#9dbb5c'; c.fill(); c.lineWidth = 1.5; c.strokeStyle = '#cdb283'; c.stroke(); c.beginPath(); c.arc(0, 0, 4.5, 0, 7); c.fillStyle = '#4f8a3a'; c.fill(); }
  else { pita(0, L, 25, 52, '#e3c795'); pita(0, L, -15, 30, '#e3c795'); }
  pita(keS(-57), keS(55), 25, 6, '#cdb283'); R('#cdb283', 0, 28.5, 7.4, 42); R('#9dbb5c', -31, 38.5, 26, 19); R('#a5a49c', 13, -16, 19, 11); R('#b9b5aa', 105, 26.6, 90, 15.4);
  for (const r of rects) if (r.col && r.x < 500) O(r.col, r.x, r.z, r.w, r.d, r.a); R('#8a6a45', 113, 42, 6.4, 16);
  pita(-tepi, L + tepi, 0, 15, '#cfcabd'); pita(-tepi, L + tepi, 0, 10, '#66696d'); pita(-tepi, L + tepi, 0, .3, '#f3e7b0', [2.4, 2.6]);
  { const p = PL(-31, 38.5); c.save(); c.translate(p.x, p.z); c.rotate(-p.a); c.strokeStyle = '#fff'; c.lineWidth = .25; c.strokeRect(-12, -8.5, 24, 17); c.beginPath(); c.arc(0, 0, 2.6, 0, 7); c.stroke(); c.restore(); }
  for (const r of rects) if (r.x < 500 && !r.col) { const { w, d } = r; O(w > 60 || d > 12 && w < 1 || w > 12 && d < 1 ? '#8c4a35' : w < .7 && d < .7 ? r.h < 5 && r.h > 2.2 ? '#6a9a3e' : '#8d8a80' : r.h === 1 ? '#d98a2b' : '#7d8a92', r.x, r.z, w, d, r.a); }
  for (const p of places) if (p.w) { O('#0003', p.x + .5, p.z + .6, p.w, p.d, p.a); O(p.col, p.x, p.z, p.w, p.d, p.a, 1); }
}
const COL = { tokoh: '#ffd21f', preman: '#8f0f0a', codet: '#8f0f0a', hansip: '#17a34a', peer: '#2f9bff', warga: '#fff' };
const dot = (c, x, y, r, col, ring = '#16211d') => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = col; c.fill(); if (ring) { c.lineWidth = Math.max(1, r * .28); c.strokeStyle = ring; c.stroke(); } };
const pulse = t => calm ? .5 : t * 1.4 % 1;
export function quest(c, x, y, r, t) { // penanda misi: cincin memancar dan tanda seru yang berkelip
  const p = pulse(t); c.globalAlpha = 1 - p; c.lineWidth = r * .35; c.strokeStyle = '#d7261e'; c.beginPath(); c.arc(x, y, r * (1 + p * 1.5), 0, 7); c.stroke(); c.globalAlpha = 1;
  const on = calm || t * 2.8 % 1 < .62; dot(c, x, y, r, on ? '#d7261e' : '#fff', on ? '#fff' : '#d7261e'); c.fillStyle = on ? '#fff' : '#d7261e'; c.fillRect(x - r * .15, y - r * .6, r * .3, r * .7); c.fillRect(x - r * .15, y + r * .27, r * .3, r * .3);
}
const flag = (c, x, y, s) => { c.fillStyle = '#16211d'; c.fillRect(x - s * .1, y - s * 2, s * .2, s * 2); c.fillStyle = '#1667b7'; c.beginPath(); c.moveTo(x, y - s * 2); c.lineTo(x + s * 1.5, y - s * 1.45); c.lineTo(x, y - s * .9); c.fill(); };
const arrow = (c, x, y, a, s) => { c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(0, -s * 1.3); c.lineTo(s, s); c.lineTo(0, s * .45); c.lineTo(-s, s); c.closePath(); c.fillStyle = '#16211d'; c.strokeStyle = '#fff'; c.lineWidth = s * .35; c.stroke(); c.fill(); c.restore(); };
// st: { x, z, ry, yaw, t, inside, goal:[x,z], mark:[x,z], people:[{kind,x,z,name}] }
export function mini(cv, st) {
  const c = cv.getContext('2d'), N = cv.width, m = N / 2, s = N / 66; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, N, N); c.save(); c.beginPath(); st.kotak ? c.rect(0, 0, N, N) : c.arc(m, m, m - 1, 0, 7); c.clip(); c.fillStyle = '#b89a6c'; c.fillRect(0, 0, N, N);
  const cs = Math.cos(st.yaw), sn = Math.sin(st.yaw), P = (x, z) => { const a = (x - st.x) * s, b = (z - st.z) * s; return [m + a * cs - b * sn, m + a * sn + b * cs]; };
  c.save(); c.translate(m, m); c.rotate(st.yaw); c.scale(s, s); c.translate(-st.x, -st.z); c.drawImage(base, X0, Z0, W, H); c.restore();
  if (!st.inside) for (const p of st.people) { const [x, y] = P(p.x, p.z); dot(c, x, y, N * (p.kind === 'warga' ? .012 : p.kind === 'tokoh' ? .03 : .024), COL[p.kind], p.kind === 'warga' ? null : undefined); }
  const far = (q, col, f) => { if (!q || st.inside) return; let [x, y] = P(...q); const dx = x - m, dy = y - m, d = st.kotak ? Math.max(Math.abs(dx), Math.abs(dy)) : Math.hypot(dx, dy), e = m * .84; if (d > e) { x = m + dx / d * e; y = m + dy / d * e; const a = Math.atan2(dx, -dy); c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(0, -N * .075); c.lineTo(N * .035, 0); c.lineTo(-N * .035, 0); c.fillStyle = col; c.fill(); c.restore(); } f(x, y); };
  far(st.mark, '#1667b7', (x, y) => dot(c, x, y, N * .032, '#1667b7', '#fff')); far(st.goal, '#d7261e', (x, y) => quest(c, x, y, N * .042, st.t));
  if (!st.inside) arrow(c, m, m, st.yaw + Math.PI - st.ry, N * .036); { const f = st.kotak ? 1 / Math.max(Math.abs(sn), Math.abs(cs)) : 1, x = m + sn * m * .86 * f, y = m - cs * m * .86 * f; dot(c, x, y, N * .042, '#fff', null); c.fillStyle = '#d7261e'; c.font = `800 ${N * .07}px "Nunito Sans",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('U', x, y + N * .004); }
  c.restore();
}
// ---------- peta besar ----------
export const big = { z: 1, x: 0, y: 6, open: false };
export function setup(cv, onPick) {
  const ps = new Map(); let moved = 0, gap = 0; const cl = () => { big.z = Math.max(1, Math.min(10, big.z)); const v = fit(cv), hw = cv.clientWidth / v / 2, hh = cv.clientHeight / v / 2; const lim = (q, a, b, h) => b - a <= h * 2 ? (a + b) / 2 : Math.max(a + h, Math.min(b - h, q)); big.x = lim(big.x, X0, X0 + W, hw); big.y = lim(big.y, Z0, Z0 + H, hh); };
  const at = e => { const r = cv.getBoundingClientRect(), v = fit(cv); return [big.x + (e.clientX - r.left - r.width / 2) / v, big.y + (e.clientY - r.top - r.height / 2) / v]; };
  const zoom = (f, e) => { const a = e && at(e); big.z *= f; big.z = Math.max(1, Math.min(10, big.z)); if (a) { const b = at(e); big.x += a[0] - b[0]; big.y += a[1] - b[1]; } cl(); };
  cv.addEventListener('wheel', e => { e.preventDefault(); zoom(Math.exp(-e.deltaY * .0016), e); }, { passive: false });
  cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); ps.set(e.pointerId, e); if (ps.size === 1) moved = 0; gap = 0; });
  cv.addEventListener('pointermove', e => { const o = ps.get(e.pointerId); if (!o) return; const v = fit(cv), dx = e.clientX - o.clientX, dy = e.clientY - o.clientY; moved += Math.abs(dx) + Math.abs(dy); ps.set(e.pointerId, e); if (ps.size === 2) { const [a, b] = [...ps.values()], g = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); if (gap) zoom(g / gap, { clientX: (a.clientX + b.clientX) / 2, clientY: (a.clientY + b.clientY) / 2 }); gap = g; moved = 99; } else if (moved > 6) { big.x -= dx / v; big.y -= dy / v; cl(); } });
  const off = e => { const had = ps.delete(e.pointerId); gap = 0; if (had && e.type === 'pointerup' && moved <= 6 && !ps.size) onPick(...at(e), 14 / fit(cv)); }; cv.addEventListener('pointerup', off); cv.addEventListener('pointercancel', off);
  return { zoom, focus(x, z, s) { big.x = x; big.y = z; if (s) big.z = Math.max(big.z, s); cl(); }, cl };
}
const fit = cv => Math.min(cv.clientWidth / W, cv.clientHeight / H) * big.z;
export function draw(cv, st) {
  const d = Math.min(2, devicePixelRatio || 1), w = cv.clientWidth, h = cv.clientHeight; if (!w) return; if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
  const c = cv.getContext('2d'), v = fit(cv), P = (x, z) => [w / 2 + (x - big.x) * v, h / 2 + (z - big.y) * v]; c.setTransform(d, 0, 0, d, 0, 0); c.fillStyle = '#b89a6c'; c.fillRect(0, 0, w, h); { const [x, y] = P(X0, Z0); c.drawImage(base, x, y, W * v, H * v); }
  const used = [], text = (t, x, y, s, col, o, force) => { c.font = `800 ${s}px "Nunito Sans",sans-serif`; if (!force && (x < 0 || y < 0 || x > w || y > h)) return; const q = c.measureText(t).width / 2 + 3; x = Math.max(q, Math.min(w - q, x)); const b = [x - q, y - s * .62, x + q, y + s * .62]; if (!force && used.some(u => b[0] < u[2] && b[2] > u[0] && b[1] < u[3] && b[3] > u[1])) return; used.push(b); c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = 4; c.strokeStyle = o; c.strokeText(t, x, y); c.fillStyle = col; c.fillText(t, x, y); };
  const z = Math.min(1.6, Math.max(.8, v / 7)), kin = p => st.goal && Math.hypot(p.x - st.goal[0], p.z - st.goal[1]) < .6;
  for (const p of st.people) if (p.kind === 'warga') dot(c, ...P(p.x, p.z), 2.6 * z, COL.warga, '#16211d88');
  for (const p of st.people) if (p.kind !== 'warga' && !kin(p)) dot(c, ...P(p.x, p.z), (p.kind === 'tokoh' ? 6.5 : p.kind === 'codet' ? 7.5 : 5.5) * z, COL[p.kind]);
  for (const q of st.wil || []) { const [x, y] = P(q.x, q.z); c.globalAlpha = .28; dot(c, x, y, 6 * v, q.c, null); c.globalAlpha = 1; c.fillStyle = '#16211d'; c.fillRect(x - 1, y - 16, 2, 16); c.fillStyle = q.c; c.fillRect(x + 1, y - 16, 13, 9); }
  if (st.goal) { const [gx, gy] = P(...st.goal), x = Math.max(18, Math.min(w - 18, gx)), y = Math.max(18, Math.min(h - 38, gy)); quest(c, x, y, 10 * z, st.t); text(st.goalName, x, y + 21 * z, 14, '#fff', '#a81912', true); }
  if (st.mark) { const [x, y] = P(...st.mark); flag(c, x, y, 11); }
  { const [x, y] = P(st.x, st.z); arrow(c, x, y, Math.PI - st.ry, 9 * z); if (x > 0 && y > 0 && x < w && y < h) text('Kamu', x, y - 21 * z, 14, '#16211d', '#ffd21f', true); }
  for (const p of st.people) if (p.name && !kin(p) && (p.kind !== 'preman' || v > 13)) { const [x, y] = P(p.x, p.z); text(p.name, x, y + 14 * z, 13, p.kind === 'peer' ? '#0b4f8f' : p.kind === 'tokoh' ? '#16211d' : '#a81912', '#fff'); }
  for (const p of places) { const o = (p.sisi || 0) * 1.4, [x, y] = P(p.x + Math.sin(p.a) * o, p.z + Math.cos(p.a) * o); text(p.name, x, y, Math.min(17, 10 + v * .35), '#fff', '#16211d'); }
  for (const [n, x, q] of [['Pasar Modern Rawajaya', 0, 19], ['Lapangan preman', -31, 45.4], ['Parkiran', 13, -21.4], ['Pelabuhan Karat', 98, 23.5], ['Dermaga', 113, 47]]) { const p = PL(x, q); text(n, ...P(p.x, p.z), 13, '#5a3a12', '#ffe9b8'); }
}
