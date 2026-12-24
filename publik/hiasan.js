// Penempatan benda jalan (hanya tampilan realistis). Koordinat "lurus" seperti di world.js.
// [x toko, z toko, dalamnya, [benda, geser samping, jarak dari muka, putar, skala, tinggi, rebah]...]; geser samping positif = kanan bila dilihat dari jalan.
const TOKO = [
  [-15, 13, 9, ['gas', 3.9, .45], ['gas', 3.45, .4, 2], ['kursi', -3.5, .7, .3], ['krat', 2.7, .45, .1]],
  [-31, 14, 11, ['ban', 5.4, .5, .2], ['kursi', -5.2, .7, .4]],
  [-48, 13.5, 10, ['kursi', -4.2, .7, .2], ['gas', 4.6, .4]],
  [-33, -14, 9, ['sampah', -4.7, .7, .4], ['sampah', -5.3, .9, 2, .9], ['krat', 2.6, .5, .1], ['krat', 2.62, .5, .3, 1, .25], ['gas', 4.9, .5], ['tv', -3.7, .5, .3], ['jeriken', -3, .45, .8]],
  [-11, -14, 9, ['krat', -4.8, .45, .1], ['krat', -4.8, .45, .25, 1, .25], ['tongsampah', 4.9, .6, 0, .95]],
  [16, 13.5, 10, ['tongsampah', 4.7, .6, 0, .9]],
  [33, 13.5, 10, ['kursi', -4.2, .7, .1], ['kursi', -3.5, .7, -.1]],
  [50, 13.5, 10, ['ban', -4.8, .45, .1], ['kursi', 4.2, .7, -.2]],
  [43, -15.5, 8, ['dus', -5.6, .5, .3, 1.3], ['dus', -5, .5, 1, 1.1], ['kursi', 5.4, .7, -.2]],
  [68, -14, 10, ['kursi', -4.4, .7, .2], ['kursi', -3.6, .7, 0]],
  [96, -14, 9, ['krat', -4.1, .45, 0], ['krat', -4.1, .45, .2, 1, .25], ['krat', -4.12, .45, -.1, 1, .5], ['gas', 4.1, .45], ['gas', 3.65, .4, 1.5], ['bakul', 2.9, .5, .3, 1.5]],
  [110, -14, 10, ['ban', -4.6, .45, .1, 1.1], ['semen', 4.3, .55, .1], ['semen', 4.32, .55, .2, 1, .17], ['semen', 4.28, .55, 0, 1, .34], ['troli', 3.3, .5, .3], ['jeriken', -3.8, .45, 1]],
  [102, 13.5, 10, ['ban', -4.7, .45, .1, 1.05], ['ban', -4.05, .4, -.2, 1.05], ['jeriken', 3.8, .45, .5], ['jeriken', 4.2, .5, 1.6]],
  [124, 13.5, 10, ['kursi', -4.4, .7, .2], ['dus', 4.4, .5, .4, 1.4]],
  [140, 13.5, 10, ['krat', -4.8, .45, .1], ['krat', -4.8, .45, .3, 1, .25], ['troli', 4.6, .5, -.3], ['semen', 3.7, .55, .1], ['semen', 3.72, .55, .3, 1, .17]],
  [-53, 38, 9, ['tongsampah', 4.3, .6, 0, .9]],
  [29.5, -15, 9, ['kursi', -3.2, .7, .3], ['sampah', 3.4, .7, 1]]
];
// AC luar di tembok samping: [x toko, z toko, lebar, sisi, z, tinggi]
const AC = [[16, 13.5, 11, 1, 12, 2.7], [-48, 13.5, 11, 1, 12.6, 3.2], [-11, -14, 12, -1, -12.4, 2.4], [82, -14, 11, 1, -12.6, 2.8], [124, -14, 12, -1, -12.4, 3.4], [124, -14, 12, -1, -14.4, 3.4], [70, 13.5, 11, 1, 12.2, 2.6]];
export function hias(ben) {
  for (const [x, z, d, ...isi] of TOKO) { const f = z > 0 ? -1 : 1, ry = z > 0 ? Math.PI : 0; for (const [n, a, b, r = 0, s = 1, y = 0, rx = 0] of isi) ben(n, x + f * a, z + f * (d / 2 + b), ry + r, s, y, rx, 0, [x, z]); }
  for (const [x, z0, w, s, z, y] of AC) ben('ac', x + s * (w / 2 + .22), z, s * Math.PI / 2, 1, y, 0, 0, [x, z0]);
  // panel listrik di trotoar
  for (const [x, z] of [[-40, 7.9], [3.4, -7.9], [40.5, 7.9], [89, -7.9], [131, 7.9]]) ben('panel', x, z, z > 0 ? Math.PI : 0, 1.1, 0, 0, .6);
  // pasar: krat, bakul, dan kursi di sela lapak
  for (const [i, z] of [13.8, 19.3, 35.8, 41.3].entries()) for (const s of [-1, 1]) { const x = s * 6.6; ben('krat', x, z, i * .4); ben('krat', x, z, i * .4 + .2, 1, .25); if ((i + s) % 2) ben('krat', x + .02, z, -.1, 1, .5); ben('kursi', s * 7.2, z - 1.1, -s * 1.3); ben('bakul', x, z + .75, i, 1.5); if (i % 2) ben('sampah', s * 7.4, z + .8, i, 1.1); }
  for (const [x, z] of [[8.7, 24.2], [-8.7, 25], [27, 21]]) ben('tongsampah', x, z, x, .95, 0, 0, .7);
  // markas Codet
  for (const [n, x, z, r, s, y] of [['ban', 36.5, 40.2, .1, 1.1], ['krat', 47.4, 40.1, .2], ['krat', 47.4, 40.1, .5, 1, .25], ['tv', 48.3, 40, .2], ['kursi', 39.6, 32.4, 1.2], ['kursi', 44.2, 34, -2]]) ben(n, x, z, r, s, y);
  // pelabuhan: peti dagang, semen, troli, dan ban penahan di bibir dermaga
  for (const x of [72, 98.5, 112.5, 126]) { ben('krat', x, 28.8, .1); ben('krat', x + .02, 28.8, .3, 1, .25); ben('krat', x + .7, 28.9, -.2); ben('dus', x - .7, 28.8, .3, 1.5); }
  for (const x of [79, 116.5]) { for (let i = 0; i < 4; i++) ben('semen', x, 23.4, i % 2 * 1.57, 1.1, i * .185); ben('troli', x + 1.1, 23.5, -.6); }
  for (const x of [94.8, 109, 137.6]) { ben('jeriken', x, 29, x); ben('jeriken', x + .45, 29.2, x + 1); }
}
// Isi ruangan: koordinat dari tengah ruangan (lihat ruang.js).
export function hiasRuang(R, pasang) {
  const isi = {
    sarti: (w, p) => [['gas', -w + .5, 0, -p + 1.4], ['gas', -w + .5, 0, -p + 1.9, 2], ['krat', w - .55, 0, -p + 1.3], ['krat', w - .55, .25, -p + 1.3, .2], ['kasir', 2, 1.09, -p + 2, Math.PI, .75]],
    warsi: (w, p) => [['kasir', 1.4, 1.09, -p + 2, Math.PI, .75], ['dus', w - .6, 0, p - .8, .3, 1.3], ['dus', w - .6, .45, p - .8, .8, 1.1], ['krat', -w + .6, 0, p - .8, .1], ['krat', -w + .6, .25, p - .8, .3]],
    skin: (w, p) => [['kasir', 1.5, 1.09, -p + 2, Math.PI, .75], ['dus', w - .6, 0, -p + .8, .4, 1.3]],
    karta: (w, p) => [['kasir', 1.4, 1.09, -p + 2, Math.PI, .75], ['semen', w - .7, 0, -p + .7, 0], ['semen', w - .7, .18, -p + .7, .2], ['semen', w - .7, .36, -p + .7, 0], ['jeriken', w - .5, 0, p - 1.6, 1], ['troli', -w + .6, 0, p - .8, .8]],
    rongso: (w, p) => [['tv', -2.1, 0, -p + .8, .3], ['ban', 2.1, 0, -p + .6, .1], ['krat', -w + 1.4, 0, .6, .3], ['krat', -w + 1.42, .25, .6, .6], ['tv', w - 1.5, 0, .9, -.6], ['troli', w - .7, 0, -.4, -1.4], ['tv', w - .7, 0, p - .8, -2.4], ['tv', w - .7, .46, p - .8, -2.2, .9], ['ban', -w + .5, 0, p - 1.2, 1.4], ['jeriken', w - .6, 0, p - 1.6, .4], ['krat', -w + .6, 0, p - .6, .2]],
    kos: (w, p) => [['gas', w - .4, 0, p - .5], ['kursi', w - .7, 0, p - 1.4, -1.5]],
    motor: (w, p) => [['ban', -w + .45, 0, p - .9, 1.45], ['ban', -w + .75, 0, p - 1, 1.35], ['jeriken', -w + .5, 0, p - 1.8, .5]],
    karao: (w, p) => [['krat', w - .6, 0, p - .6, .1], ['krat', w - .6, .25, p - .6, .3]]
  };
  for (const id in isi) { const r = R[id]; pasang(id, isi[id](r.w, r.p).map(([n, x, y, z, a = 0, s = 1]) => [n, r.X + x, y, z, a, s])); }
}
