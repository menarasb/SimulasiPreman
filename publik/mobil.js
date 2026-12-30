// Mobil: model, garasi, dan jual beli di Showroom Roda Emas. Balapannya memakai sistem balapan di sistem.js.
import { Kit, box, cyl, NY } from './kit.js?v=ec8b3cf604';
import * as I from './isi.js?v=ec8b3cf604';
import { mobil3d, mobilSiap } from './mobil3d.js?v=ec8b3cf604';
let MODEL = null; export const modelMobil = m => { MODEL = m; };
// tampilan ringan: warna cat bawaan model (rona yang paling banyak) diganti warna pilihan
const dasar = {}; function cari(n) {
  if (dasar[n]) return dasar[n]; const k = new Kit().model(MODEL[n], 0, 0), c = k.c, h = new Array(24).fill(0), rona = i => { const r = c[i], g = c[i + 1], b = c[i + 2], x = Math.max(r, g, b), d = x - Math.min(r, g, b); if (d < x * .5 || x < .05) return -1; const u = x === r ? (g - b) / d + 6 : x === g ? (b - r) / d + 2 : (r - g) / d + 4; return Math.floor(u % 6 * 4) % 24; };
  for (let i = 0; i < c.length; i += 3) { const q = rona(i); if (q >= 0) h[q]++; } const top = h.indexOf(Math.max(...h)), cat = []; for (let i = 0; i < c.length; i += 3) { const q = rona(i); if (q >= 0 && Math.min((q - top + 24) % 24, (top - q + 24) % 24) < 3) cat.push(i, Math.max(c[i], c[i + 1], c[i + 2])); }
  let m = 0; for (let i = 1; i < cat.length; i += 2) m = Math.max(m, cat[i]); return dasar[n] = { k, cat, m: m || 1 };
}
const HEX = h => [1, 3, 5].map(i => { const v = parseInt(h.slice(i, i + 2), 16) / 255; return v < .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; });
// model lama tetap ada: buka dengan ?mobil=lama, atau otomatis dipakai kalau model baru gagal dimuat
export function mobilMesh(n, warna, jalan = true) {
  if (mobilSiap()) return mobil3d(warna, jalan);
  if (NY) return NY.kendaraan(n, warna, jalan);
  const { k, cat, m } = cari(n), o = new Kit(), w = HEX(warna); o.p = k.p.map(v => v * 1.3); o.n = k.n; o.c = [...k.c]; for (let i = 0; i < cat.length; i += 2) for (let j = 0; j < 3; j++) o.c[cat[i] + j] = w[j] * cat[i + 1] / m; return o.mesh();
}
export const meshKode = s => { const [k, w] = String(s).split('.'), d = Object.hasOwn(I.MOBIL, k) && I.MOBIL[k]; return d ? mobilMesh(d.m, I.CAT[w | 0]?.[1] || I.CAT[0][1]) : null; };
// pengemudi duduk di dalam: badannya disembunyikan, mobilnya ikut ke mana dia pergi
export function masukMobil(c, mesh) { c.dalam = c.g.children.filter(o => !o.isSprite && o.visible); for (const o of c.dalam) o.visible = false; c.g.add(mesh); }
export function keluarMobil(c, mesh) { c.g.remove(mesh); for (const o of c.dalam || []) o.visible = true; c.dalam = null; if (!NY && !mesh.mobil3d) mesh.geometry.dispose(); }

export function pasangMobil(K) {
  const { S, baris, kata, judul, bayar, punya, money, rp, sfx, toast, ev } = K, km = v => Math.round(v * 7), SETEL = { m: ['Mesin', 'laju', .02], g: ['Turbo', 'tarikan', .09], b: ['Ban', 'belokan', .06] };
  const milik = k => S.mobil[k], aktif = () => milik(S.mbl) ? S.mbl : '', jumlah = () => Object.keys(S.mobil).length;
  const spek = (k = aktif(), faktor = 1) => { const d = I.MOBIL[k], o = milik(k) || {}; return d && { k, v: d.v * (1 + (o.m || 0) * .02) * faktor, gas: d.g * (1 + (o.g || 0) * .09), bl: d.b * (1 + (o.b || 0) * .06) }; };
  const ringkas = k => { const s = spek(k); return `Laju ${km(s.v)} km/jam, tarikan ${s.gas.toFixed(1).replace('.', ',')}, belokan ${s.bl.toFixed(1).replace('.', ',')}`; };
  const pakai = k => { K.turun(); S.mbl = k; S.naiki = 'mobil'; sfx.tick(); toast(`${I.MOBIL[k].n} siap. Tekan R atau tombol Mobil untuk naik.`, 'ok'); };
  const catUI = k => { const w = document.createElement('div'); w.className = 'aks cat'; const h = Math.round(I.MOBIL[k].h * .01); I.CAT.forEach(([n, c], i) => { const b = document.createElement('button'), on = (milik(k).w || 0) === i; b.style.background = c; b.setAttribute('aria-label', `Cat ${n}`); b.setAttribute('aria-pressed', on); b.title = n; b.disabled = !on && punya() < h; b.onclick = () => { if (on || !bayar(h)) return; K.turun(); milik(k).w = i; sfx.good(); toast(`${I.MOBIL[k].n} dicat ${n.toLowerCase()}.`, 'ok'); K.gambar(); }; w.append(b); }); return w; };
  const beliUI = () => [kata('Mobil lebih kencang dari motor. Semua mobil yang kamu beli tersimpan di garasi, dan bisa diganti kapan saja lewat aplikasi Garasi di HP.'), ...Object.entries(I.MOBIL).map(([k, d]) => baris(d.n, `${d.d} ${ringkas(k)}`, [milik(k) ? ['Milikmu', () => { }, 1] : [rp(d.h), () => { if (!bayar(d.h)) return; S.mobil[k] = { w: d.w, m: 0, g: 0, b: 0 }; pakai(k); sfx.good(); ev('mobil'); }, punya() < d.h]], { k: aktif() === k ? 'on' : '' }))];
  const bengkelUI = () => { const k = aktif(), o = milik(k); if (!o) return [kata('Beli mobil dulu, baru bisa disetel dan dicat.')]; const d = I.MOBIL[k];
    return [baris(d.n, ringkas(k), [], { k: 'on' }), ...Object.entries(SETEL).map(([j, [n, t, p]]) => { const h = Math.round(d.h * .06 * ((o[j] || 0) + 1)); return baris(`${n} ${o[j] || 0} dari 5`, `Tiap tingkat menambah ${t} ${Math.round(p * 100)}%`, [[o[j] >= 5 ? 'Mentok' : rp(h), () => { if (o[j] >= 5 || !bayar(h)) return; K.turun(); o[j] = (o[j] || 0) + 1; sfx.good(); }, o[j] >= 5 || punya() < h]], { maju: (o[j] || 0) / 5 }); }),
      judul('Warna cat'), kata(`Sekali cat ${rp(Math.round(d.h * .01))}.`), catUI(k), judul('Jual kembali'), baris(`Jual ${d.n}`, 'Dibeli 60% dari harga baru. Setelannya ikut terjual.', [[yakin === k ? `Yakin, ${rp(d.h * .6)}` : 'Jual', () => { if (yakin !== k) { yakin = k; return; } yakin = ''; K.turun(); delete S.mobil[k]; S.mbl = Object.keys(S.mobil)[0] || ''; if (!S.mbl) S.naiki = 'motor'; money(d.h * .6); sfx.good(); toast(`${d.n} terjual ${rp(d.h * .6)}.`, 'ok'); }, 0, 'abu']])]; };
  let yakin = '';
  const garasiUI = () => { const o = [kata('Pilih kendaraan yang dipakai saat menekan R atau tombol kendaraan.')], m = S.motor && I.MOTOR[S.motor], pm = S.naiki !== 'mobil' || !aktif(); if (m) o.push(baris(m.n, `Motor, laju ${km(K.lajuMotor())} km/jam`, [[pm ? 'Dipakai' : 'Pakai', () => { K.turun(); S.naiki = 'motor'; sfx.tick(); }, pm]], { k: pm ? 'on' : '' }));
    for (const k of Object.keys(S.mobil)) if (I.MOBIL[k]) { const on = !pm && S.mbl === k; o.push(baris(I.MOBIL[k].n, `Mobil. ${ringkas(k)}`, [[on ? 'Dipakai' : 'Pakai', () => pakai(k), on]], { k: on ? 'on' : '' })); }
    if (!m) o.push(baris('Belum punya motor', 'Cak Knalpot menjualnya di Bengkel Knalpot', [['Tunjukkan', () => K.tandai('motor')]])); if (!jumlah()) o.push(baris('Belum punya mobil', 'Om Gito menjualnya di Showroom Roda Emas, sebelah Parkiran', [['Tunjukkan', () => K.tandai('mobil')]])); return o; };
  return { spek, aktif, jumlah, beliUI, bengkelUI, garasiUI, kode: () => `${aktif()}.${milik(aktif())?.w || 0}` };
}
