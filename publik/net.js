// Pemain lain yang sedang membuka game ini, lewat kemampuan "room" milik halaman.
// Pukulan antarpemain dikirim sebagai keadaan (nomor urut), bukan perintah, lalu dihitung oleh yang terkena.
const num = (v, lo, hi, d = 0) => Number.isFinite(v) ? Math.max(lo, Math.min(hi, v)) : d;
const str = (v, n) => typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e]/g, '').slice(0, n) : '';
export async function connect(on) {
  let room = null; try { room = await window.claude?.use?.('room'); } catch { }
  if (!room) return null;
  const seen = new Map(); let mine = null, last = 0;
  room.onPeers(ch => {
    for (const p of ch.left) { seen.delete(p.peer); on.leave(p.peer); }
    for (const p of ch.peers) {
      if (p.sameTab) { mine = p.peer; continue; } if (p.kind !== 'viewer') continue;
      const d = p.presence; if (!d || !d.on) continue;
      const s = { id: p.peer, name: str(d.n, 16) || 'Preman', x: num(d.x, -80, 2000), z: num(d.z, -60, 60), ry: num(d.r, -10, 10), tg: num(d.tg, 0, 1e14), sp: num(d.v, 0, 9), w: str(d.w, 8), geng: str(d.gg, 18), uid: str(d.u, 200), gi: str(d.gi, 40), rc: d.rc && typeof d.rc === 'object' ? { id: str(d.rc.id, 12), h: !!d.rc.h, m: !!d.rc.m, s: num(d.rc.s, 0, 3) | 0, f: num(d.rc.f, 0, 1e6) | 0, w: num(d.rc.w, 0, 1e6), q: num(d.rc.q, -1e5, 1e5), b: str(d.rc.b, 10), l: Array.isArray(d.rc.l) ? d.rc.l.slice(0, 8).map(x => str(x, 80)) : [] } : null, act: str(d.a, 6), mb: str(d.mb, 12), area: str(d.ar, 6), lvl: num(d.l, 1, 100, 1) | 0, hp: num(d.h, 0, 1, 1), gaya: str(d.sk, 60), shirt: /^#[0-9a-f]{6}$/i.test(d.s) ? d.s : '#888888', guard: !!d.g, say: str(d.say, 60), sayN: num(d.sn, 0, 1e9) };
      on.peer(s);
      const old = seen.get(p.peer) || { hit: num(d.hit?.n, 0, 1e9), ko: num(d.ko?.n, 0, 1e9), t: 0 };
      if (d.hit && d.hit.to === mine && num(d.hit.n, 0, 1e9) > old.hit && performance.now() - old.t > 200) { old.t = performance.now(); on.hit(s, num(d.hit.d, 1, 25, 1)); }
      if (d.ko && d.ko.to === mine && num(d.ko.n, 0, 1e9) > old.ko) on.ko(s, num(d.ko.c, 0, 50000));
      old.hit = Math.max(old.hit, num(d.hit?.n, 0, 1e9)); old.ko = Math.max(old.ko, num(d.ko?.n, 0, 1e9)); seen.set(p.peer, old);
    }
    { const a = ch.peers.filter(p => p.kind === 'viewer' && (p.sameTab || p.presence?.on)), bot = a.filter(p => p.presence?.bt).length; on.count(a.length - bot, bot); }
  }, () => on.count(0));
  return { get id() { return mine; }, send(o, force) { const t = performance.now(); if (!force && t - last < 90) return; last = t; room.presence(o).catch(() => { }); } };
}
// Simpanan: per orang di database halaman, dengan cadangan di browser.
const KUNCI = 'simpreman1';
export async function openSave() {
  const akun = window.claude?.mandiri ? await window.claude.akun : null, KEY = akun ? KUNCI + ':' + akun.id : KUNCI; // di server sendiri, simpanan dipisah per akun
  let local = null; try { local = JSON.parse(localStorage.getItem(KEY)); } catch { }
  let ref = null, ready = false, busy = false;
  const cloud = (async () => {
    try {
      const [db, user] = await Promise.all([window.claude?.use?.('db'), window.claude?.use?.('user')]); if (!db || !user) return null;
      const id = await user.id(); if (!id) return null; ref = db.doc(`data/users/${id}/simpanan`);
      const s = await ref.get(); if (!s.exists && s.metadata?.fromCache) return null; ready = true; return s.exists ? s.data() : null;
    } catch { return null; }
  })();
  return {
    local, cloud, akun,
    async put(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch { } if (!ref || !ready || busy) return; busy = true; try { await ref.set(d); } catch { } busy = false; }
  };
}

// Data bersama: papan peringkat, geng, wilayah, dan lapak pemain. Semua boleh kosong; tanpa database, game jalan sendiri.
export async function openShared(ubah) {
  const D = { ada: false, uid: null, papan: [], geng: [], wil: {}, lapak: [], lelang: [], buronan: [], nikah: [], forum: [], loker: [], lamar: [], tawur: [], perang: {}, siap: {}, boleh: true };
  let db, user; try { [db, user] = await Promise.all([window.claude?.use?.('db'), window.claude?.use?.('user')]); D.uid = user ? await user.id() : null; } catch { }
  if (!db || !D.uid) return D; D.ada = true;
  const warna = c => /^#[0-9a-f]{6}$/i.test(c) ? c : '#888888', ikut = (q, f) => q.onSnapshot(s => { f(s.docs.map(d => ({ id: d.id, ...d.data() }))); ubah(); }, () => { });
  ikut(db.collection('papan').orderBy('w', 'desc').limit(100), a => D.papan = a.map(d => ({ id: d.id, n: str(d.n, 16) || 'Preman', l: num(d.l, 1, 100, 1) | 0, w: num(d.w, 0, 1e9), k: num(d.k, 0, 1e15), g: str(d.g, 40) })));
  ikut(db.collection('geng').limit(100), a => D.geng = a.map(d => ({ id: d.id, n: str(d.n, 18) || 'Geng', c: warna(d.c) })));
  ikut(db.collection('wilayah'), a => D.wil = Object.fromEntries(a.map(d => [d.id, { g: str(d.g, 40), n: str(d.n, 18), c: warna(d.c), t0: num(d.t0, 0, Date.now()), t: num(d.t, 0, Date.now()) }])));
  ikut(db.collection('lapak').limit(200), a => D.lapak = a.map(d => ({ id: d.id, u: str(d.u, 200), n: str(d.n, 16), k: str(d.k, 12), q: num(d.q, 1, 99, 1) | 0, p: num(d.p, 1, 1e10, 1), b: str(d.b, 200), bn: str(d.bn, 16) })));
  const senarai = (v, n) => Array.isArray(v) ? v.slice(-n).filter(x => x && typeof x === 'object') : [], peta = (v, f) => Object.fromEntries(Object.entries(v && typeof v === 'object' ? v : {}).slice(0, 60).map(([k, x]) => [str(k, 200), f(x)])), kini = t => num(t, 0, Date.now() + 6e4);
  // tiap pemain hanya menulis dokumennya sendiri di lima koleksi ini, jadi tidak ada yang bisa mengubah punya orang lain
  ikut(db.collection('nikah').limit(500), a => { D.siap.nikah = 1; D.nikah = a.map(d => ({ id: d.id, p: str(d.p, 200), n: str(d.n, 16) || 'Preman', t: kini(d.t), k: num(d.k, 0, 1e12) })); });
  ikut(db.collection('forum').limit(200), a => { D.siap.forum = 1; D.forum = a.map(d => ({ id: d.id, n: str(d.n, 16) || 'Preman', tp: senarai(d.tp, 5).map(x => ({ i: str(x.i, 14), j: str(x.j, 60), b: str(x.b, 600), k: str(x.k, 12), t: kini(x.t) })), bl: senarai(d.bl, 40).map(x => ({ a: str(x.a, 14), b: str(x.b, 300), t: kini(x.t) })) })); });
  ikut(db.collection('loker').limit(200), a => { D.siap.loker = 1; D.loker = a.map(d => ({ id: d.id, n: str(d.n, 16) || 'Preman', u: peta(d.u, x => num(x, 1, 10, 1) | 0), g: peta(d.g, x => num(x, 0, 1e5)), t: peta(d.t, x => str(x, 12)) })); });
  ikut(db.collection('lamar').limit(500), a => { D.siap.lamar = 1; D.lamar = a.map(d => ({ id: d.id, n: str(d.n, 16) || 'Preman', l: num(d.l, 1, 100, 1) | 0, b: str(d.b, 200), k: str(d.k, 12) })); });
  ikut(db.collection('tawur').limit(300), a => D.tawur = a.map(d => ({ id: d.id, n: str(d.n, 16), i: num(d.i, 0, 5) | 0, t0: num(d.t0, 0, 1e14), g: str(d.g, 40), p: num(d.p, 0, 400) })));
  ikut(db.collection('perang').limit(12), a => D.perang = Object.fromEntries(a.map(d => [d.id, { g: str(d.g, 40), n: str(d.n, 18) || 'Geng', c: warna(d.c), dg: str(d.dg, 40), dn: str(d.dn, 18) || 'Geng', t: num(d.t, 0, 1e14) }])));
  if (window.claude?.mandiri) { // lelang dan sayembara butuh server sendiri: aturannya dijaga di server.js
    ikut(db.collection('lelang').limit(300), a => { D.lelangSiap = 1; D.lelang = a.map(d => ({ id: d.id, u: str(d.u, 200), n: str(d.n, 16), k: str(d.k, 12), q: num(d.q, 1, 99, 1) | 0, p: num(d.p, 1, 1e12, 1), t: num(d.t, 0, 1e14), b: str(d.b, 200), bn: str(d.bn, 16), l: !!d.l })); });
    ikut(db.collection('sayembara').limit(300), a => D.buronan = a.map(d => ({ id: d.id, u: str(d.u, 200), s: str(d.s, 200), sn: str(d.sn, 16) || 'Preman', p: num(d.p, 1, 1e9, 1), b: str(d.b, 200), bn: str(d.bn, 16) })));
    const minta = async m => { try { await window.claude.sosial.tanya({ t: 'tulis', ...m }); return true; } catch (e) { return e.message; } };
    D.baruLelang = d => minta({ op: 'baru', k: 'lelang', d }); D.tawar = (i, p) => minta({ op: 'tawar', k: 'lelang', i, d: { p } }); D.lunas = i => minta({ op: 'lunas', k: 'lelang', i, d: {} }); D.baruSayembara = d => minta({ op: 'baru', k: 'sayembara', d }); D.batalSayembara = i => minta({ op: 'batal', k: 'sayembara', i, d: {} }); D.tuntas = i => minta({ op: 'tuntas', k: 'sayembara', i, d: {} });
  }
  const aman = async f => { try { await f(); return true; } catch (e) { if (e?.code === 'invalid_argument') D.boleh = false; return false; } };
  D.tulis = (jalur, isi) => aman(() => db.doc(jalur).set(isi)); D.hapus = jalur => aman(() => db.doc(jalur).delete()); D.baru = (kol, isi) => aman(() => db.collection(kol).add(isi));
  D.beli = async (id, nama) => { try { const r = db.doc('lapak/' + id), a = await r.acquire({ holder: D.uid, ttlMs: 5000 }); if (!a.acquired) return false; const s = await r.get(); if (!s.exists || s.data().b) return false; await r.update({ b: D.uid, bn: nama }); return true; } catch { return false; } };
  return D;
}
