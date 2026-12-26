// Server Simulator Preman: halaman game, akun (nama + sandi), simpanan, data bersama, dan pemain yang sedang online.
// Jalankan: npm install && npm start. Ganti sandi pemain yang lupa: npm run sandi NamaPemain
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { promisify } from 'node:util'; import { randomBytes, scrypt, timingSafeEqual, createHash } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite'; import { WebSocketServer } from 'ws'; import { pasangBot, TANDA } from './bot.js';
const DIR = import.meta.dirname, PORT = +process.env.PORT || 3000, DATA = process.env.DATA_DIR || path.join(DIR, 'data'), MAKS = +process.env.MAKS_PEMAIN || 100, PROXY = process.env.DI_BELAKANG_PROXY !== '0', HARI = 864e5;
fs.mkdirSync(DATA, { recursive: true });
const db = new DatabaseSync(path.join(DATA, 'preman.db')); db.exec(`PRAGMA journal_mode=WAL; PRAGMA synchronous=NORMAL; PRAGMA busy_timeout=4000;
CREATE TABLE IF NOT EXISTS akun(id INTEGER PRIMARY KEY, nama TEXT NOT NULL, kunci TEXT NOT NULL UNIQUE, sandi TEXT NOT NULL, dibuat INTEGER NOT NULL, masuk INTEGER);
CREATE TABLE IF NOT EXISTS sesi(token TEXT PRIMARY KEY, akun INTEGER NOT NULL REFERENCES akun(id), habis INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS simpanan(akun INTEGER PRIMARY KEY REFERENCES akun(id), isi TEXT NOT NULL, waktu INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS dok(kol TEXT NOT NULL, id TEXT NOT NULL, milik TEXT NOT NULL, isi TEXT NOT NULL, waktu INTEGER NOT NULL, PRIMARY KEY(kol, id));
CREATE TABLE IF NOT EXISTS teman(dari INTEGER NOT NULL REFERENCES akun(id), ke INTEGER NOT NULL REFERENCES akun(id), sah INTEGER NOT NULL DEFAULT 0, waktu INTEGER NOT NULL, PRIMARY KEY(dari, ke)); CREATE INDEX IF NOT EXISTS temanke ON teman(ke);
CREATE TABLE IF NOT EXISTS pesan(id INTEGER PRIMARY KEY AUTOINCREMENT, ruang TEXT NOT NULL, dari INTEGER NOT NULL REFERENCES akun(id), isi TEXT NOT NULL, waktu INTEGER NOT NULL); CREATE INDEX IF NOT EXISTS pesanruang ON pesan(ruang, id);`);
const siap = {}, q = s => siap[s] ||= db.prepare(s);

// ---------- sandi ----------
const acak = promisify(scrypt), N = { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };
const buatSandi = async s => { const g = randomBytes(16); return g.toString('base64') + ':' + (await acak(s.normalize('NFKC'), g, 32, N)).toString('base64'); };
const cocok = async (s, simpan) => { const [g, h] = simpan.split(':').map(x => Buffer.from(x, 'base64')); return timingSafeEqual(await acak(s.normalize('NFKC'), g, 32, N), h); };
if (process.argv[2] === 'sandi') {
  const a = q('SELECT id,nama FROM akun WHERE kunci=?').get(String(process.argv[3] || '').toLowerCase()); if (!a) { console.log('Akun tidak ditemukan.'); process.exit(1); }
  const s = randomBytes(9).toString('base64url'); q('UPDATE akun SET sandi=? WHERE id=?').run(await buatSandi(s), a.id); q('DELETE FROM sesi WHERE akun=?').run(a.id); console.log(`Sandi baru untuk ${a.nama}: ${s}`); process.exit(0);
}
const PALSU = await buatSandi(randomBytes(12).toString('hex')); // supaya nama yang tidak ada butuh waktu periksa yang sama

// ---------- pembatas percobaan ----------
const hitung = new Map(), batas = (k, n, ms) => { const t = Date.now(), a = hitung.get(k); if (!a || a.t < t) { hitung.set(k, { n: 1, t: t + ms }); return true; } return ++a.n <= n; };
setInterval(() => { const t = Date.now(); for (const [k, a] of hitung) if (a.t < t) hitung.delete(k); q('DELETE FROM sesi WHERE habis<?').run(t); }, 6e5).unref();
const ipDari = r => (PROXY && (process.env.CLOUDFLARE === '1' && r.headers['cf-connecting-ip'] || r.headers['x-forwarded-for']?.split(',')[0].trim())) || r.socket.remoteAddress || '?';

// ---------- sesi ----------
const sidik = t => createHash('sha256').update(t).digest('hex'), KUKI = 'preman', aman = r => PROXY && /https/.test((r.headers['x-forwarded-proto'] || '') + (r.headers['cf-visitor'] || ''));
const siapa = r => { const t = /(?:^|;\s*)preman=([\w-]{20,80})/.exec(r.headers.cookie || '')?.[1]; if (!t) return null; const a = q('SELECT akun.id,nama,habis,token FROM sesi JOIN akun ON akun.id=sesi.akun WHERE token=?').get(sidik(t)); return a && a.habis > Date.now() ? { id: a.id, uid: 'u' + a.id, nama: a.nama, token: a.token } : null; };
const bukaSesi = (r, w, a) => { const t = randomBytes(32).toString('base64url'); q('INSERT INTO sesi VALUES(?,?,?)').run(sidik(t), a.id, Date.now() + 30 * HARI); q('UPDATE akun SET masuk=? WHERE id=?').run(Date.now(), a.id); w.setHeader('Set-Cookie', `${KUKI}=${t}; Path=/; HttpOnly; SameSite=Lax; Max-Age=2592000${aman(r) ? '; Secure' : ''}`); };
const asal = r => { const o = r.headers.origin; if (!o) return false; try { return new URL(o).host === (PROXY && r.headers['x-forwarded-host'] || r.headers.host); } catch { return false; } };

// ---------- halaman ----------
const PUB = path.join(DIR, 'publik'), JENIS = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', json: 'application/json', txt: 'text/plain; charset=utf-8', webp: 'image/webp' }, berkas = new Map();
for (const n of fs.readdirSync(PUB, { recursive: true }).map(n => n.split(path.sep).join('/')).filter(n => fs.statSync(path.join(PUB, n)).isFile())) { const isi = fs.readFileSync(path.join(PUB, n)), j = JENIS[n.split('.').pop()]; if (j) berkas.set('/' + n, { isi, gz: zlib.gzipSync(isi, { level: 9 }), j, tag: '"' + createHash('sha1').update(isi).digest('base64url') + '"' }); }
berkas.set('/', berkas.get('/index.html'));
const jawab = (w, k, o) => { w.writeHead(k, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }); w.end(JSON.stringify(o)); };
const badan = (r, maks) => new Promise((ya, tidak) => { let n = 0; const b = []; r.on('data', d => { if ((n += d.length) > maks) { tidak(Object.assign(new Error('Terlalu besar'), { k: 413 })); r.destroy(); } else b.push(d); }); r.on('end', () => { try { ya(JSON.parse(Buffer.concat(b).toString() || '{}')); } catch { tidak(Object.assign(new Error('Data tidak terbaca'), { k: 400 })); } }); r.on('error', tidak); });
const API = {
  async daftar(r, w) {
    const { nama, sandi } = await badan(r, 4096), ip = ipDari(r);
    if (typeof nama !== 'string' || !/^[A-Za-z0-9_]{3,16}$/.test(nama)) return jawab(w, 400, { salah: 'Username 3 sampai 16 karakter: huruf, angka, atau garis bawah.' });
    if (typeof sandi !== 'string' || sandi.length < 8 || sandi.length > 128) return jawab(w, 400, { salah: 'Password minimal 8 karakter.' }); if (sandi.toLowerCase() === nama.toLowerCase()) return jawab(w, 400, { salah: 'Password jangan sama dengan username.' });
    if (TANDA && nama.toLowerCase().endsWith(TANDA.toLowerCase())) return jawab(w, 400, { salah: `Akhiran ${TANDA} khusus untuk bot.` });
    if (q('SELECT 1 FROM akun WHERE kunci=?').get(nama.toLowerCase())) return jawab(w, 409, { salah: 'Username itu sudah dipakai. Coba yang lain.' });
    if (!batas('d' + ip, 10, 36e5)) return jawab(w, 429, { salah: 'Terlalu banyak akun baru dari jaringan ini. Coba lagi satu jam lagi.' });
    const h = await buatSandi(sandi); let id; try { id = Number(q('INSERT INTO akun(nama,kunci,sandi,dibuat) VALUES(?,?,?,?)').run(nama, nama.toLowerCase(), h, Date.now()).lastInsertRowid); } catch { return jawab(w, 409, { salah: 'Username itu sudah dipakai. Coba yang lain.' }); }
    bukaSesi(r, w, { id }); jawab(w, 200, { id: 'u' + id, nama });
  },
  async masuk(r, w) {
    const { nama, sandi } = await badan(r, 4096), ip = ipDari(r); if (typeof nama !== 'string' || typeof sandi !== 'string' || nama.length > 40 || sandi.length > 128) return jawab(w, 400, { salah: 'Isi username dan password.' });
    const k = nama.trim().toLowerCase(); if (!batas('m' + ip, 40, 6e5) || !batas('m' + ip + '|' + k, 8, 6e5) || !batas('a' + k, 60, 6e5)) return jawab(w, 429, { salah: 'Terlalu banyak percobaan. Tunggu 10 menit.' });
    const a = q('SELECT * FROM akun WHERE kunci=?').get(k), ok = await cocok(sandi, a?.sandi || PALSU); if (!a || !ok) return jawab(w, 401, { salah: 'Username atau password salah.' });
    hitung.delete('m' + ip + '|' + k); bukaSesi(r, w, a); jawab(w, 200, { id: 'u' + a.id, nama: a.nama });
  },
  async keluar(r, w) { const a = siapa(r); if (a) { q('DELETE FROM sesi WHERE token=?').run(a.token); for (const c of kawan.values()) if (c.token === a.token) c.ws.close(4003); } w.setHeader('Set-Cookie', `${KUKI}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`); jawab(w, 200, {}); },
  async simpan(r, w) { const a = siapa(r); if (!a) return jawab(w, 401, { salah: 'Belum masuk.' }); const d = await badan(r, 262144); if (!d || typeof d !== 'object' || d.v !== 1) return jawab(w, 400, { salah: 'Simpanan tidak sah.' }); d.name = a.nama; q('INSERT INTO simpanan VALUES(?,?,?) ON CONFLICT(akun) DO UPDATE SET isi=excluded.isi, waktu=excluded.waktu').run(a.id, JSON.stringify(d), Date.now()); jawab(w, 200, {}); }
};
const server = http.createServer(async (r, w) => {
  w.setHeader('X-Content-Type-Options', 'nosniff'); w.setHeader('X-Frame-Options', 'DENY'); w.setHeader('Referrer-Policy', 'same-origin');
  w.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self' ws: wss:; frame-ancestors 'none'; base-uri 'none'; form-action 'self'");
  try {
    const u = r.url.split('?')[0];
    if (u === '/sehat') return jawab(w, 200, { ok: true, online: orangAsli(), bot: kawan.size - orangAsli() });
    if (u === '/api/saya' && r.method === 'GET') { const a = siapa(r); return a ? jawab(w, 200, { id: a.uid, nama: a.nama }) : jawab(w, 200, {}); }
    if (u === '/api/simpan' && r.method === 'GET') { const a = siapa(r); if (!a) return jawab(w, 401, {}); const s = q('SELECT isi FROM simpanan WHERE akun=?').get(a.id); return jawab(w, 200, { isi: s ? JSON.parse(s.isi) : null }); }
    const f = Object.hasOwn(API, u.slice(5)) && u.startsWith('/api/') && API[u.slice(5)]; if (f) { if (r.method !== 'POST') return jawab(w, 405, {}); if (!asal(r) || !/^application\/json/.test(r.headers['content-type'] || '')) return jawab(w, 403, { salah: 'Permintaan ditolak.' }); return await f(r, w); }
    const b = berkas.get(u); if (!b || !['GET', 'HEAD'].includes(r.method)) return jawab(w, 404, { salah: 'Tidak ada.' });
    w.setHeader('ETag', b.tag); w.setHeader('Cache-Control', 'no-cache'); w.setHeader('Vary', 'Accept-Encoding'); if (r.headers['if-none-match']?.includes(b.tag.slice(1, -1))) { w.writeHead(304); return w.end(); }
    const gz = /\bgzip\b/.test(r.headers['accept-encoding'] || ''); w.writeHead(200, { 'Content-Type': b.j, 'Content-Length': (gz ? b.gz : b.isi).length, ...(gz && { 'Content-Encoding': 'gzip' }) }); w.end(r.method === 'HEAD' ? undefined : gz ? b.gz : b.isi);
  } catch (e) { if (!e.k) console.error(e); if (!w.headersSent) jawab(w, e.k || 500, { salah: e.k ? e.message : 'Server sedang bermasalah.' }); }
});

// ---------- data bersama ----------
const SENDIRI = new Set(['papan', 'nikah', 'forum', 'loker', 'lamar', 'tawur']), BERSAMA = new Set(['geng', 'wilayah', 'lapak', 'perang', 'lelang', 'sayembara']), kunciDok = new Map();
const pakai = (kol, id, isi) => { const s = JSON.stringify({ t: 'dok', k: kol, i: id, d: isi }); for (const c of kawan.values()) if (c.ikut.has(kol)) c.ws.send(s); };
const ambil = (kol, id) => { const d = q('SELECT milik,isi FROM dok WHERE kol=? AND id=?').get(kol, id); return d && { milik: d.milik, isi: JSON.parse(d.isi) }; };
const milikku = (kol, a) => q('SELECT count(*) n FROM dok WHERE kol=? AND milik=?').get(kol, a.uid).n, simpanDok = (kol, id, milik, isi) => { q('INSERT INTO dok VALUES(?,?,?,?,?) ON CONFLICT(kol,id) DO UPDATE SET isi=excluded.isi, waktu=excluded.waktu').run(kol, id, milik, JSON.stringify(isi), Date.now()); pakai(kol, id, isi); };
// Lelang: penjual menitip barang, server mencatat tawaran tertinggi. Uang baru berpindah saat pemenang menandai lunas.
function lelang(a, op, id, d) {
  const w = Date.now(), ada = ambil('lelang', id), l = ada?.isi;
  if (op === 'baru') { if (ada) throw new Error('Sudah ada'); if (milikku('lelang', a) >= 5) throw new Error('Paling banyak lima lelang sekaligus.'); if (!d || typeof d.k !== 'string' || !/^\w{1,12}$/.test(d.k) || !Number.isInteger(d.q) || d.q < 1 || d.q > 99 || !(d.p >= 1e3 && d.p <= 1e11) || ![1, 6, 24].includes(d.j)) throw new Error('Isi tidak sah'); return simpanDok('lelang', id, a.uid, { u: a.uid, n: a.nama, k: d.k, q: d.q, p: Math.round(d.p), t: w + d.j * 36e5 }); }
  if (!l) throw new Error('Lelang itu sudah tidak ada.');
  if (op === 'tawar') { if (ada.milik === a.uid) throw new Error('Ini lelangmu sendiri.'); if (w >= l.t) throw new Error('Lelangnya sudah ditutup.'); if (l.b === a.uid) throw new Error('Tawaranmu sudah tertinggi.'); if (!(Number.isFinite(d?.p) && d.p >= (l.b ? l.p * 1.05 : l.p) && d.p <= 1e12)) throw new Error('Tawaranmu keduluan. Lihat harga terbarunya.'); return simpanDok('lelang', id, ada.milik, { ...l, p: Math.round(d.p), b: a.uid, bn: a.nama, t: Math.max(l.t, w + 6e4) }); }
  if (op === 'lunas') { if (l.b !== a.uid || w < l.t || l.l) throw new Error('Belum bisa dibayar.'); return simpanDok('lelang', id, ada.milik, { ...l, l: 1 }); }
  if (op === 'hapus') { if (ada.milik !== a.uid) throw new Error('Bukan milikmu'); if (l.b && !l.l && w < l.t + 864e5) throw new Error('Masih menunggu penawar.'); q('DELETE FROM dok WHERE kol=? AND id=?').run('lelang', id); return pakai('lelang', id, null); }
  throw new Error('Perintah tidak dikenal');
}
// Sayembara: hadiah hanya bisa diambil pemain yang barusan menumbangkan sasarannya, menurut kabar dari sasaran itu sendiri.
function sayembara(a, op, id, d) {
  const ada = ambil('sayembara', id), s = ada?.isi;
  if (op === 'baru') { if (ada) throw new Error('Sudah ada'); if (milikku('sayembara', a) >= 5) throw new Error('Paling banyak lima sayembara sekaligus.'); const t = nomorAkun(d?.s), o = t && q('SELECT nama FROM akun WHERE id=?').get(t); if (!o || t === a.id) throw new Error('Sasarannya tidak sah.'); if (!(d.p >= 5e4 && d.p <= 1e9)) throw new Error('Isi tidak sah'); return simpanDok('sayembara', id, a.uid, { u: a.uid, s: d.s, sn: o.nama, p: Math.round(d.p) }); }
  if (!s) throw new Error('Sayembara itu sudah tidak ada.');
  if (op === 'tuntas') { const k = sambungan(nomorAkun(s.s)), aku = sambungan(a.id); if (s.b || ada.milik === a.uid || s.s === a.uid || !aku || !k || k.kini.ko?.to !== aku.id || Date.now() - (k.koT || 0) > 6e4) throw new Error('Sasarannya belum kamu tumbangkan.'); return simpanDok('sayembara', id, ada.milik, { ...s, b: a.uid, bn: a.nama }); }
  if (op === 'hapus' || op === 'batal') { if (ada.milik !== a.uid) throw new Error('Bukan milikmu'); if (op === 'batal' ? s.b : !s.b) throw new Error(s.b ? 'Sudah ada yang menuntaskan.' : 'Sayembaranya masih terbuka.'); q('DELETE FROM dok WHERE kol=? AND id=?').run('sayembara', id); return pakai('sayembara', id, null); }
  throw new Error('Perintah tidak dikenal');
}
function tulis(a, op, kol, id, isi) {
  if (!SENDIRI.has(kol) && !BERSAMA.has(kol) || typeof id !== 'string' || !/^[\w-]{1,60}$/.test(id)) throw new Error('Tempat tidak sah'); if (kol === 'lelang' || kol === 'sayembara') return (kol === 'lelang' ? lelang : sayembara)(a, op, id, isi); const ada = ambil(kol, id);
  if (SENDIRI.has(kol) && id !== a.uid) throw new Error('Bukan milikmu'); if ((kol === 'wilayah' || kol === 'perang') && !/^w[0-5]$/.test(id)) throw new Error('Wilayah tidak ada'); if ((kol === 'geng' || kol === 'lapak') && ada && op !== 'ubah' && ada.milik !== a.uid) throw new Error('Bukan milikmu');
  if (op === 'hapus') { if (BERSAMA.has(kol) && kol !== 'lapak') throw new Error('Tidak boleh dihapus'); q('DELETE FROM dok WHERE kol=? AND id=?').run(kol, id); return pakai(kol, id, null); }
  if (!isi || typeof isi !== 'object' || Array.isArray(isi)) throw new Error('Isi tidak sah');
  if (op === 'ubah') { if (kol !== 'lapak' || !ada || ada.isi.b || ada.milik === a.uid || kunciDok.get(id)?.u !== a.uid) throw new Error('Tidak boleh diubah'); isi = { ...ada.isi, b: a.uid, bn: a.nama }; kunciDok.delete(id); } // di lapak, orang lain hanya bisa menjadi pembeli
  else if (kol === 'lapak') { if (ada) throw new Error('Sudah ada'); if (q("SELECT count(*) n FROM dok WHERE kol='lapak' AND milik=?").get(a.uid).n >= 20) throw new Error('Lapakmu penuh'); isi = { ...isi, u: a.uid, n: a.nama }; delete isi.b; delete isi.bn; } else if (SENDIRI.has(kol)) isi = { ...isi, n: a.nama };
  const s = JSON.stringify(isi); if (s.length > 65536) throw new Error('Terlalu besar'); q('INSERT INTO dok VALUES(?,?,?,?,?) ON CONFLICT(kol,id) DO UPDATE SET isi=excluded.isi, waktu=excluded.waktu').run(kol, id, ada ? ada.milik : a.uid, s, Date.now()); pakai(kol, id, isi);
}

// ---------- teman dan chatroom ----------
const RUANG = new Set(['umum', 'dagang']), nomorAkun = i => typeof i === 'string' && /^u\d{1,12}$/.test(i) ? +i.slice(1) : 0, berdua = (a, b) => `p:${Math.min(a, b)}:${Math.max(a, b)}`, sambungan = id => { for (const c of kawan.values()) if (c.a.id === id) return c; };
const kirimKe = (id, o) => sambungan(id)?.ws.send(JSON.stringify(o)), hubungan = (a, b) => q('SELECT dari,ke,sah FROM teman WHERE (dari=? AND ke=?) OR (dari=? AND ke=?)').get(a, b, b, a);
const daftarTeman = id => q('SELECT dari,ke,sah,akun.id,nama FROM teman JOIN akun ON akun.id=CASE WHEN dari=? THEN ke ELSE dari END WHERE dari=? OR ke=?').all(id, id, id).map(t => ({ i: 'u' + t.id, n: t.nama, s: t.sah ? 'teman' : t.ke === id ? 'masuk' : 'keluar', on: t.sah && sambungan(t.id) ? 1 : 0, l: Math.max(1, Math.min(100, ambil('papan', 'u' + t.id)?.isi.l | 0)), p: t.sah ? q('SELECT max(id) n FROM pesan WHERE ruang=? AND dari=?').get(berdua(id, t.id), t.id).n || 0 : 0 }));
const segarkan = (id, awal) => { if (sambungan(id)) kirimKe(id, { t: 'teman', awal, d: daftarTeman(id) }); }, kabariTeman = id => { for (const t of q('SELECT dari,ke FROM teman WHERE sah=1 AND (dari=? OR ke=?)').all(id, id)) segarkan(t.dari === id ? t.ke : t.dari); };
function urusTeman(a, m) {
  let ke = nomorAkun(m.i); if (m.op === 'minta') {
    if (!batas('t' + a.id, 20, 6e5)) throw new Error('Terlalu banyak permintaan. Coba lagi nanti.'); if (typeof m.nama === 'string') ke = q('SELECT id FROM akun WHERE kunci=?').get(m.nama.trim().toLowerCase())?.id; else ke = ke && q('SELECT id FROM akun WHERE id=?').get(ke)?.id; if (!ke) throw new Error('Pemain itu tidak ditemukan. Periksa username-nya.'); if (ke === a.id) throw new Error('Itu username kamu sendiri.');
    const h = hubungan(a.id, ke); if (h?.sah) throw new Error('Kalian sudah berteman.'); if (h?.dari === a.id) throw new Error('Permintaanmu masih menunggu jawaban.'); for (const [id, s] of [[a.id, 'Daftar temanmu penuh.'], [ke, 'Daftar teman pemain itu penuh.']]) if (q('SELECT count(*) n FROM teman WHERE dari=? OR ke=?').get(id, id).n >= 100 && !h) throw new Error(s);
    if (h) q('UPDATE teman SET sah=1, waktu=? WHERE dari=? AND ke=?').run(Date.now(), ke, a.id); else q('INSERT INTO teman(dari,ke,sah,waktu) VALUES(?,?,0,?)').run(a.id, ke, Date.now());
  } else if (m.op === 'terima') { if (!q('UPDATE teman SET sah=1, waktu=? WHERE dari=? AND ke=? AND sah=0').run(Date.now(), ke, a.id).changes) throw new Error('Permintaan itu sudah tidak ada.'); }
  else if (m.op === 'hapus') q('DELETE FROM teman WHERE (dari=? AND ke=?) OR (dari=? AND ke=?)').run(a.id, ke, ke, a.id); else throw new Error('Perintah tidak dikenal'); segarkan(a.id); segarkan(ke); return {};
}
function obrol(a, m) {
  const lawan = nomorAkun(m.r); if (!RUANG.has(m.r) && !(lawan && hubungan(a.id, lawan)?.sah)) throw new Error('Pesan pribadi hanya untuk teman.'); const r = lawan ? berdua(a.id, lawan) : m.r;
  if (m.op === 'baca') return { d: q('SELECT pesan.id i, dari, nama n, isi x, waktu w FROM pesan JOIN akun ON akun.id=dari WHERE ruang=? ORDER BY pesan.id DESC LIMIT 80').all(r).reverse().map(({ dari, ...p }) => ({ ...p, u: 'u' + dari })) };
  if (m.op !== 'kirim' || typeof m.x !== 'string') throw new Error('Perintah tidak dikenal'); const x = m.x.replace(/[\p{Cc}\u202a-\u202e\u2066-\u2069]/gu, ' ').trim().slice(0, 300); if (!x) throw new Error('Pesannya kosong.'); if (!batas('o' + a.id, 6, 1e4)) throw new Error('Pelan-pelan. Tunggu beberapa detik.');
  const w = Date.now(), i = Number(q('INSERT INTO pesan(ruang,dari,isi,waktu) VALUES(?,?,?,?)').run(r, a.id, x, w).lastInsertRowid), p = { i, u: a.uid, n: a.nama, x, w }; if (i % 20 === 0) q('DELETE FROM pesan WHERE ruang=? AND id<=(SELECT id FROM pesan WHERE ruang=? ORDER BY id DESC LIMIT 1 OFFSET 500)').run(r, r);
  if (lawan) { kirimKe(a.id, { t: 'pesan', r: m.r, p }); kirimKe(lawan, { t: 'pesan', r: a.uid, p }); } else siarkan({ t: 'pesan', r, p }); return {};
}

// ---------- pemain online ----------
const kawan = new Map(), wss = new WebSocketServer({ noServer: true, maxPayload: 131072, perMessageDeflate: false }); let nomor = 0;
const orangAsli = () => { let n = 0; for (const c of kawan.values()) if (!c.bot) n++; return n; };
server.on('upgrade', (r, s, h) => { const tolak = k => { s.write(`HTTP/1.1 ${k} Ditolak\r\nConnection: close\r\n\r\n`); s.destroy(); }; if (r.url.split('?')[0] !== '/langsung') return tolak(404); const a = siapa(r); if (!a) return tolak(401); if (!asal(r)) return tolak(403); wss.handleUpgrade(r, s, h, ws => sambut(ws, a)); });
const gerak = (c, o) => { for (const k of Object.keys(o).slice(0, 40)) { if (k.length > 6 || k === '__proto__') continue; const v = k === 'u' ? c.a.uid : k === 'n' ? c.a.nama : o[k]; if (JSON.stringify(v) === JSON.stringify(c.kini[k])) continue; if (k === 'ko') c.koT = Date.now(); c.kini[k] = v; (c.ubah ||= {})[k] = v; if (k === 'x' || k === 'z' || k === 'r' || k === 'v') c.ubah.tg = c.kini.tg = Date.now(); } }; // tg: jam posisi terakhir, dipakai browser untuk menghaluskan gerak
const kunciLapak = (a, i) => { const k = kunciDok.get(i), w = Date.now(); if (k && k.u !== a.uid && k.h > w || typeof i !== 'string' || !ambil('lapak', i)) return false; kunciDok.set(i, { u: a.uid, h: w + 5000 }); return true; };
function sambut(ws, a) {
  for (const c of kawan.values()) if (c.a.id === a.id) { kawan.delete(c.id); siarkan({ t: 'pergi', id: c.id }); c.ws.close(4001); } if (orangAsli() >= MAKS) return ws.close(4002);
  const c = { ws, a, token: a.token, id: 'p' + (++nomor).toString(36), kini: {}, ubah: null, ikut: new Set(), hidup: true, jatah: 80, t: Date.now() }; kawan.set(c.id, c);
  ws.send(JSON.stringify({ t: 'halo', id: c.id, p: [...kawan.values()].filter(o => o !== c && o.kini.on).map(o => [o.id, o.kini]) }));
  segarkan(a.id, true); kabariTeman(a.id);
  ws.on('pong', () => { c.hidup = true; }); ws.on('error', () => { }); ws.on('close', () => { if (kawan.delete(c.id)) { siarkan({ t: 'pergi', id: c.id }); if (!sambungan(a.id)) kabariTeman(a.id); } });
  ws.on('message', b => {
    const w = Date.now(); c.jatah = Math.min(80, c.jatah + (w - c.t) * .04); c.t = w; if (--c.jatah < 0) return; let m; try { m = JSON.parse(b); } catch { return; } if (!m || typeof m !== 'object') return;
    if (m.t === 'gerak') { if (!m.o || typeof m.o !== 'object' || b.length > 4096) return; delete m.o.bt; delete m.o.tg; return gerak(c, m.o); }
    const balas = o => ws.send(JSON.stringify({ t: 'balas', n: m.n, ...o }));
    if (m.t === 'ikut') { if (!SENDIRI.has(m.k) && !BERSAMA.has(m.k)) return; c.ikut.add(m.k); return ws.send(JSON.stringify({ t: 'semua', k: m.k, d: q('SELECT id,isi FROM dok WHERE kol=? ORDER BY waktu DESC LIMIT 1000').all(m.k).map(d => [d.id, JSON.parse(d.isi)]) })); }
    try {
      if (m.t === 'teman') return balas(urusTeman(a, m)); if (m.t === 'obrol') return balas(obrol(a, m));
      if (m.t === 'baca') { const d = SENDIRI.has(m.k) || BERSAMA.has(m.k) ? ambil(m.k, String(m.i)) : null; return balas({ d: d?.isi ?? null }); }
      if (m.t === 'kunci') return balas({ ya: kunciLapak(a, m.i) });
      if (m.t === 'tulis') { const id = m.op === 'baru' ? randomBytes(9).toString('base64url') : m.i; tulis(a, m.op, m.k, id, m.d); return balas({ i: id }); }
    } catch (e) { balas({ salah: e.message }); }
  });
}
const siarkan = o => { const s = JSON.stringify(o); for (const c of kawan.values()) c.ws.send(s); };
setInterval(() => { const u = [...kawan.values()].filter(c => c.ubah && c.kini.on); if (!u.length) return; const isi = u.map(c => { const s = JSON.stringify([c.id, c.ubah]); c.ubah = null; return [c, s]; }); for (const c of kawan.values()) { if (c.bot) continue; const s = isi.filter(([o]) => o !== c).map(x => x[1]); if (s.length && c.ws.bufferedAmount < 262144) c.ws.send(`{"t":"gerak","p":[${s.join(',')}]}`); } }, 100);
setInterval(() => { for (const c of kawan.values()) { if (c.bot) continue; if (!c.hidup) { c.ws.terminate(); continue; } c.hidup = false; c.ws.ping(); } }, 25000);
const bot = process.env.BOT === '0' ? null : pasangBot({ q, kawan, buatSandi, tulis, ambil, urusTeman, obrol, kirimGerak: Object.assign(gerak, { kunci: kunciLapak }) }); // BOT=0 mematikan semua bot
if (process.env.BOT_CATAT) setInterval(() => fs.writeFileSync(process.env.BOT_CATAT, JSON.stringify(bot?.catat)), 2000).unref(); // untuk uji
server.listen(PORT, () => console.log(`Simulator Preman jalan di port ${PORT}, data di ${DATA}`));
for (const s of ['SIGTERM', 'SIGINT']) process.on(s, () => { for (const c of kawan.values()) c.ws.close(1012); server.close(); setTimeout(() => { bot?.simpanSemua(); db.close(); process.exit(0); }, 400); });
