// Menghubungkan game ke server sendiri: menu Daftar/Masuk, simpanan akun, data bersama, dan pemain lain.
// Game memanggil window.claude.use('room' | 'db' | 'user'); di sini ketiganya dijawab oleh server kita.
(() => {
  let akunSiap; const akun = new Promise(y => { akunSiap = y; }), $ = i => document.getElementById(i);
  const kirim = async (jalur, isi, o = {}) => { let r; try { r = await fetch('/api/' + jalur, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(isi), ...o }); } catch { throw new Error('Server tidak terjangkau. Periksa internetmu.'); } const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.salah || 'Server sedang bermasalah.'); return j; };
  // ---------- sambungan langsung ----------
  let ws = null, idku = null, jeda = 500, no = 0, mati = false; const tunggu = new Map(), antre = [], kol = new Map(), P = new Map(), dengarP = [], putus = []; let hadir = {};
  const sapa = m => { const s = JSON.stringify(m); if (ws?.readyState === 1) ws.send(s); else if (m.t !== 'gerak') antre.push(s); };
  const tanya = m => new Promise((y, t) => { m.n = ++no; tunggu.set(m.n, [y, t]); setTimeout(() => { if (tunggu.delete(m.n)) t(new Error('Server lama menjawab')); }, 9000); sapa(m); });
  const orang = (peer, presence, isMe) => ({ peer, presence, isMe, sameTab: isMe, kind: 'viewer', by: null, guest: false });
  const kabarP = left => { if (!idku) return; const peers = [orang(idku, hadir, true), ...[...P].map(([k, v]) => orang(k, v, false))]; for (const f of dengarP) f({ peers, joined: [], left: left || [], updated: [] }); };
  const kabarD = k => { const c = kol.get(k); if (c?.siap) for (const f of c.f) f(); };
  function sambung() {
    if (mati) return; ws = new WebSocket(location.origin.replace(/^http/, 'ws') + '/langsung');
    ws.onopen = () => { jeda = 500; for (const k of kol.keys()) ws.send(JSON.stringify({ t: 'ikut', k })); for (const s of antre.splice(0)) ws.send(s); if (hadir.on) sapa({ t: 'gerak', o: hadir }); };
    ws.onmessage = e => { const m = JSON.parse(e.data);
      if (m.t === 'gerak') { for (const [i, o] of m.p) P.set(i, { ...P.get(i), ...o }); kabarP(); } else if (m.t === 'halo') { idku = m.id; P.clear(); for (const [i, o] of m.p) P.set(i, o); kabarP(); } else if (m.t === 'pergi') { const p = P.get(m.id); P.delete(m.id); kabarP([orang(m.id, p || {}, false)]); }
      else if (m.t === 'semua') { const c = kol.get(m.k); if (c) { c.d = new Map(m.d); c.siap = true; kabarD(m.k); } } else if (m.t === 'dok') { const c = kol.get(m.k); if (c) { m.d ? c.d.set(m.i, m.d) : c.d.delete(m.i); kabarD(m.k); } }
      else if (m.t === 'balas') { const f = tunggu.get(m.n); tunggu.delete(m.n); f?.[m.salah ? 1 : 0](m.salah ? new Error(m.salah) : m); } };
    ws.onclose = e => { const l = [...P].map(([k, v]) => orang(k, v, false)); P.clear(); if (l.length) kabarP(l); if (e.code === 4001) return tutup('Akunmu dibuka di tempat lain. Permainan di sini dihentikan supaya simpananmu aman.'); if (e.code === 4002) return tutup('Server sedang penuh. Coba lagi beberapa menit lagi.'); if (e.code === 4003) return location.reload(); setTimeout(async () => { if (jeda > 2000) { const a = await fetch('/api/saya').then(r => r.json()).catch(() => null); if (a && !a.id) return location.reload(); } sambung(); }, jeda); jeda = Math.min(15000, jeda * 2); };
  }
  function tutup(t) { mati = true; const d = document.createElement('div'); d.className = 'pintu'; d.innerHTML = '<div class="kain"><h2>Sambungan berhenti</h2><p></p><button type="button">Muat ulang</button></div>'; d.querySelector('p').textContent = t; d.querySelector('button').onclick = () => location.reload(); document.body.append(d); d.querySelector('button').focus(); }
  // ---------- bentuk yang dikenal game ----------
  const potret = (id, d) => ({ id, exists: d != null, metadata: { fromCache: false }, data: () => d });
  const dok = jalur => { const [k, i] = jalur.split('/'); if (k === 'data') return { get: async () => { for (let i = 0; i < 4; i++) { try { const r = await fetch('/api/simpan'); if (r.ok) return potret('simpanan', (await r.json()).isi); } catch { } await new Promise(y => setTimeout(y, 700 * (i + 1))); } tutup('Simpananmu gagal dibaca dari server. Permainan belum dimulai supaya simpanan lama tidak tertimpa.'); return new Promise(() => { }); }, set: async d => { if (mati) return; const s = JSON.stringify(d); await kirim('simpan', d, { keepalive: s.length < 60000 }); } };
    return { get: async () => potret(i, (await tanya({ t: 'baca', k, i })).d), set: d => tanya({ t: 'tulis', op: 'set', k, i, d }), update: d => tanya({ t: 'tulis', op: 'ubah', k, i, d }), delete: () => tanya({ t: 'tulis', op: 'hapus', k, i }), acquire: async () => ({ acquired: (await tanya({ t: 'kunci', i })).ya }) }; };
  const koleksi = k => { let urut = null, maks = 1e9; const q = { orderBy: (f, a) => { urut = [f, a === 'desc' ? -1 : 1]; return q; }, limit: n => { maks = n; return q; }, add: d => tanya({ t: 'tulis', op: 'baru', k, d }), onSnapshot: f => { let c = kol.get(k); const g = () => { let a = [...kol.get(k).d]; if (urut) a.sort((x, y) => ((x[1][urut[0]] ?? 0) - (y[1][urut[0]] ?? 0)) * urut[1]); f({ docs: a.slice(0, maks).map(([i, d]) => potret(i, d)) }); }; if (c) { c.f.push(g); if (c.siap) g(); } else { kol.set(k, { d: new Map(), f: [g], siap: false }); if (ws?.readyState === 1) ws.send(JSON.stringify({ t: 'ikut', k })); } return () => { }; } }; return q; };
  window.claude = { mandiri: true, akun, use: async n => { const a = await akun; return n === 'user' ? { id: async () => a.id } : n === 'db' ? { doc: dok, collection: koleksi } : n === 'room' ? { onPeers: f => { dengarP.push(f); setTimeout(kabarP, 0); }, presence: async o => { hadir = { ...hadir, ...o }; sapa({ t: 'gerak', o }); } } : null; }, keluar: async () => { mati = true; await kirim('keluar', {}).catch(() => { }); location.reload(); } };
  // ---------- menu Daftar dan Masuk ----------
  function menu() {
    const d = document.createElement('div'); d.className = 'pintu'; d.innerHTML = `<form class="kain" novalidate><h2>Simulator Preman</h2><div class="tabm" role="group" aria-label="Pilih"><button type="button" data-m="daftar">Daftar</button><button type="button" data-m="masuk">Masuk</button></div>
      <label for="am">Username</label><input id="am" name="username" autocomplete="username" maxlength="16" autocapitalize="none" spellcheck="false" required><small id="amk">3 sampai 16 karakter: huruf, angka, atau garis bawah. Ini jadi nama jalananmu.</small>
      <label for="as">Password</label><div class="lihat"><input id="as" name="password" type="password" maxlength="128" required><button type="button" aria-pressed="false">Lihat</button></div><small id="ask">Minimal 8 karakter. Jangan pakai password dari akun lain.</small>
      <p id="ax" role="alert" hidden></p><button id="ag"></button></form>`;
    document.body.append(d); const f = d.querySelector('form'), [bl] = d.querySelectorAll('.lihat button'); let m = localStorage.getItem('premanPernah') ? 'masuk' : 'daftar';
    const salah = t => { $('ax').hidden = !t; $('ax').textContent = t || ''; }, pilih = v => { m = v; for (const b of d.querySelectorAll('[data-m]')) b.setAttribute('aria-pressed', b.dataset.m === m); $('ag').textContent = m === 'daftar' ? 'Buat akun' : 'Masuk'; $('as').autocomplete = m === 'daftar' ? 'new-password' : 'current-password'; $('amk').hidden = $('ask').hidden = m !== 'daftar'; salah(); };
    for (const b of d.querySelectorAll('[data-m]')) b.onclick = () => { pilih(b.dataset.m); $('am').focus(); }; bl.onclick = () => { const v = $('as').type === 'password'; $('as').type = v ? 'text' : 'password'; bl.setAttribute('aria-pressed', v); bl.textContent = v ? 'Tutup' : 'Lihat'; };
    pilih(m); $('am').focus(); return new Promise(y => { f.onsubmit = async e => {
      e.preventDefault(); const nama = $('am').value.trim(), sandi = $('as').value; if (m === 'daftar') { if (!/^[A-Za-z0-9_]{3,16}$/.test(nama)) { salah('Username 3 sampai 16 karakter: huruf, angka, atau garis bawah.'); return $('am').focus(); } if (sandi.length < 8) { salah('Password minimal 8 karakter.'); return $('as').focus(); } } else if (!nama || !sandi) return salah('Isi username dan password.');
      $('ag').disabled = true; salah(); try { const a = await kirim(m, { nama, sandi }); localStorage.setItem('premanPernah', '1'); d.remove(); y(a); } catch (x) { salah(x.message); $('ag').disabled = false; } }; });
  }
  addEventListener('DOMContentLoaded', async () => {
    let a = null; try { a = await fetch('/api/saya').then(r => r.json()); } catch { } if (!a?.id) a = await menu(); sambung(); akunSiap(a);
    const n = $('name'); n.value = a.nama; n.readOnly = true; const l = document.querySelector('label[for=name]'); l.textContent = 'Masuk sebagai'; const k = document.createElement('button'); k.type = 'button'; k.className = 'kel'; k.textContent = 'Keluar dari akun ini'; k.onclick = () => window.claude.keluar(); $('cols').after(k);
  });
})();
