// Gerak pemain lain. Posisi datang 4-10 kali per detik dengan jeda yang tidak rata, jadi ditampilkan sedikit
// terlambat dan digeser di antara dua posisi menurut jam server (tg), bukan menurut kapan pesannya tiba.
let geser = Infinity; // selisih jam server ke jam browser, diambil dari pesan yang tibanya paling cepat
export const jejak = () => ({ b: [], jeda: 150, tunda: 280, jam: false });
// Mencatat posisi baru. Hasilnya true bila orangnya pindah jauh dan harus langsung diletakkan di sana.
export function catat(j, s, kini) {
  const t = s.tg || kini, a = j.b.at(-1); j.jam = !!s.tg; if (s.tg && (!a || t > a.t)) geser = Math.min(geser + .05, kini - t);
  if (a && (t <= a.t || a.x === s.x && a.z === s.z && a.ry === s.ry && a.sp === s.sp)) return false;
  const p = { t, x: s.x, z: s.z, ry: s.ry, sp: s.sp }, d = a ? t - a.t : 0; if (!a || Math.hypot(s.x - a.x, s.z - a.z) > 12) { j.b = [p]; return true; }
  if (d > 400) j.b.push({ ...a, t: t - 200 }); else j.jeda = Math.max(d, j.jeda * .95 + d * .05); // habis diam: mulai jalan dari tempat semula
  j.b.push(p); if (j.b.length > 12) j.b.shift(); return false;
}
// Posisi, arah, dan kecepatan yang harus tampil sekarang.
export function letakkan(j, kini) {
  j.tunda += (Math.min(480, Math.max(200, j.jeda + 130)) - j.tunda) * .02; const b = j.b, T = kini - (j.jam ? geser : 0) - j.tunda;
  while (b.length > 2 && b[1].t <= T) b.shift(); const a = b[0], c = b[1]; if (!c || T <= a.t) return { x: a.x, z: a.z, ry: a.ry, vx: 0, vz: 0 };
  const d = c.t - a.t, lewat = T - c.t, u = Math.min((T - a.t) / d, c.sp > .1 ? 1 + 150 / d : 1), jalan = lewat < (c.sp > .1 ? 150 : 0) ? 1000 / d : 0; let r = (c.ry - a.ry) % 6.283185; if (r > Math.PI) r -= 6.283185; else if (r < -Math.PI) r += 6.283185;
  return { x: a.x + (c.x - a.x) * u, z: a.z + (c.z - a.z) * u, ry: a.ry + r * Math.min(u, 1), vx: (c.x - a.x) * jalan, vz: (c.z - a.z) * jalan };
}
