// Chatroom dan daftar teman. Datanya dipegang server (window.claude.sosial dari daring.js), jadi hanya ada di versi server sendiri.
export function pasangObrol(K) {
  const { S, me, peers, el, baris, kata, gambar, app, toast, sfx, save } = K, N = window.claude?.sosial, SEMUA = [['umum', 'Umum'], ['dagang', 'Jual Beli']], RAMAI = new Set(['umum', 'dagang']);
  let teman = [], ruang = 'umum', pilih = null, cari = '', atas = null, muat = '', galat = ''; const isi = new Map(), draf = {};
  const layar = () => K.P && !document.hidden ? K.P.tabs[K.P.i]?.[0] : null, tilik = () => layar() === 'Chatroom', kawan = i => teman.find(t => t.i === i), sah = i => kawan(i)?.s === 'teman';
  const jam = t => { const d = new Date(t), j = d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }).replace('.', ':'); return d.toDateString() === new Date().toDateString() ? j : d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }) + ' ' + j; };
  const minta = async (o, ok) => { try { const j = await N.tanya(o); if (ok) toast(ok, 'ok'); return j; } catch (e) { toast(e.message, 'no'); return null; } };
  const segar = () => { if (K.P && !(document.activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName))) gambar(); };
  const dibaca = () => { const t = kawan(ruang), a = isi.get(ruang)?.at(-1)?.i; if (t && a && (S.baca[ruang] || 0) < a) { S.baca[ruang] = a; save(); } };
  const baru = t => t.s === 'teman' && t.p > (S.baca[t.i] || 0);
  // ---------- chatroom: satu susunan elemen yang dipakai terus, supaya ketikan dan gulirannya tidak hilang ----------
  const kotak = el('div', 'obr'), tab = el('div', 'obt'), log = el('div', 'obl'), form = el('form', 'obf'), tulis = el('input', 'isian'), kirim = el('button', '', 'Kirim');
  tulis.maxLength = 300; tulis.autocomplete = 'off'; tulis.enterKeyHint = 'send'; tulis.setAttribute('aria-label', 'Tulis pesan'); log.setAttribute('role', 'log'); log.tabIndex = 0; log.setAttribute('aria-label', 'Isi obrolan'); form.append(tulis, kirim); kotak.append(tab, log, form);
  log.onscroll = () => { if (log.isConnected && log.clientHeight) atas = log.scrollHeight - log.scrollTop - log.clientHeight < 40 ? null : log.scrollTop; }; tulis.oninput = () => { draf[ruang] = tulis.value; };
  const gulir = () => { log.scrollTop = atas ?? log.scrollHeight; }, bisu = i => !!S.bisu[i];
  const satu = p => {
    const ku = p.u === N.id(), e = el('div', 'pos' + (ku ? ' ku' : '')), n = el(ku ? 'b' : 'button', 'nm', ku ? 'Kamu' : p.n), w = el('small', '', jam(p.w)); if (!ku) { n.type = 'button'; n.setAttribute('aria-expanded', pilih === p.i); n.onclick = () => { pilih = pilih === p.i ? null : p.i; isiLog(); }; }
    e.append(n, w, el('p', '', bisu(p.u) ? 'Pesan disembunyikan.' : p.x)); if (pilih === p.i && !ku) { const a = el('div', 'aks'), t = kawan(p.u); for (const [l, f] of [t ? t.s === 'teman' ? ['Pesan pribadi', () => buka(p.u)] : t.s === 'masuk' ? ['Terima pertemanan', () => terima(t)] : null : ['Tambah teman', () => tambah({ i: p.u }, p.n)], [bisu(p.u) ? 'Tampilkan lagi' : 'Sembunyikan pesannya', () => { if (bisu(p.u)) delete S.bisu[p.u]; else S.bisu[p.u] = 1; save(); }]].filter(Boolean)) { const b = el('button', '', l); b.type = 'button'; b.onclick = () => { sfx.tick(); pilih = null; f(); isiLog(); }; a.append(b); } e.append(a); }
    return e;
  };
  function isiLog() {
    const a = isi.get(ruang); log.replaceChildren(...(galat ? [kata(galat)] : !a ? [kata('Memuat obrolan…')] : a.length ? a.map(satu) : [kata(RAMAI.has(ruang) ? 'Belum ada yang bicara. Kamu yang pertama.' : 'Belum ada pesan. Sapa duluan.')])); gulir();
  }
  async function ambil(r) { if (muat === r) return; muat = r; galat = ''; try { const j = await N.tanya({ t: 'obrol', op: 'baca', r }); isi.set(r, j.d); } catch (e) { if (r === ruang) galat = e.message; } muat = ''; if (r === ruang) { if (tilik()) dibaca(); susun(); } else if (!isi.has(ruang)) ambil(ruang); }
  function pindahR(r) { ruang = r; atas = pilih = null; galat = ''; tulis.value = draf[r] || ''; if (!isi.has(r)) ambil(r); if (tilik()) { dibaca(); susun(); } }
  function susun() {
    if (!RAMAI.has(ruang) && !sah(ruang)) { ruang = 'umum'; tulis.value = draf.umum || ''; atas = null; if (!isi.has('umum')) ambil('umum'); }
    const dm = teman.filter(t => t.s === 'teman' && (t.p || t.i === ruang)).sort((a, b) => baru(b) - baru(a) || b.p - a.p).slice(0, 12); tab.replaceChildren(...[...SEMUA, ...dm.map(t => [t.i, t.n, baru(t)])].map(([r, n, b]) => { const k = el('button', '', n); k.type = 'button'; if (b) k.append(el('em', '', 'baru')); k.setAttribute('aria-pressed', r === ruang); k.onclick = () => { sfx.tick(); pindahR(r); }; return k; }));
    const t = kawan(ruang); tulis.placeholder = t ? `Pesan untuk ${t.n}` : ruang === 'dagang' ? 'Tawarkan atau cari barang' : 'Tulis ke semua pemain'; isiLog();
  }
  form.onsubmit = async e => { e.preventDefault(); const x = tulis.value.trim(), r = ruang; if (!x || kirim.disabled) return; kirim.disabled = true; try { await N.tanya({ t: 'obrol', op: 'kirim', r, x }); draf[r] = ''; if (r === ruang) { tulis.value = ''; atas = null; gulir(); } } catch (g) { toast(g.message, 'no'); } kirim.disabled = false; };
  const buka = r => { pindahR(r); app('Chatroom'); }, tiada = apa => [kata(`${apa} hanya ada di versi online, yang pemainnya punya akun sendiri.`)];
  const obrolUI = () => { if (!N) return tiada('Chatroom'); if (!isi.has(ruang) && !galat) ambil(ruang); dibaca(); susun(); queueMicrotask(gulir); return [kotak]; };
  // ---------- teman ----------
  const tambah = (o, n) => minta({ t: 'teman', op: 'minta', ...o }, `Permintaan teman ke ${n} terkirim.`), terima = t => minta({ t: 'teman', op: 'terima', i: t.i }, `Kamu dan ${t.n} sekarang berteman.`), lepas = (t, k) => minta({ t: 'teman', op: 'hapus', i: t.i }, k);
  let yakin = null;
  const temanUI = () => {
    if (!N) return tiada('Daftar teman'); const o = [], f = el('form', 'obf'), c = el('input', 'isian'), b = el('button', '', 'Tambah'); c.maxLength = 16; c.value = cari; c.placeholder = 'Username pemain'; c.setAttribute('aria-label', 'Username pemain'); c.autocapitalize = 'none'; c.autocomplete = 'off'; c.spellcheck = false; c.oninput = () => { cari = c.value; };
    f.append(c, b); f.onsubmit = async e => { e.preventDefault(); const n = cari.trim(); if (!n) return; b.disabled = true; if (await tambah({ nama: n }, n)) { cari = ''; c.value = ''; c.blur(); } b.disabled = false; segar(); }; o.push(f);
    const masuk = teman.filter(t => t.s === 'masuk'), keluar = teman.filter(t => t.s === 'keluar'), sdh = teman.filter(t => t.s === 'teman').sort((a, b) => b.on - a.on || a.n.localeCompare(b.n)), judul = t => el('h3', '', t);
    if (masuk.length) o.push(judul('Ingin berteman denganmu'), ...masuk.map(t => baris(t.n, `Level ${t.l}`, [['Terima', () => terima(t)], ['Tolak', () => lepas(t), 0, 'abu']], { k: 'on' })));
    o.push(judul(sdh.length ? `Teman (${sdh.filter(t => t.on).length} online dari ${sdh.length})` : 'Teman')); if (!sdh.length) o.push(kata('Belum ada teman. Tulis username di atas, atau pilih pemain yang sedang online di bawah.'));
    o.push(...sdh.map(t => baris(t.n, `Level ${t.l}. ${t.on ? 'Sedang online' : 'Sedang tidak online'}${baru(t) ? '. Ada pesan baru' : ''}`, yakin === t.i ? [['Ya, hapus', () => { yakin = null; lepas(t, `${t.n} dihapus dari daftar teman.`); }, 0, 'mrh'], ['Batal', () => { yakin = null; segar(); }, 0, 'abu']] : [['Kirim pesan', () => buka(t.i)], ['Hapus', () => { yakin = t.i; segar(); }, 0, 'abu']], { k: t.on ? 'on' : '' })));
    const lain = [...new Map([...peers.values()].filter(p => p.uid && p.uid !== N.id() && !kawan(p.uid)).map(p => [p.uid, p])).values()].sort((a, b) => Math.hypot(a.x - me.x, a.z - me.z) - Math.hypot(b.x - me.x, b.z - me.z)).slice(0, 12); if (lain.length) o.push(judul('Pemain yang sedang online'), ...lain.map(p => baris(p.name, `Level ${p.lvl}`, [['Tambah teman', () => tambah({ i: p.uid }, p.name)]])));
    if (keluar.length) o.push(judul('Menunggu jawaban'), ...keluar.map(t => baris(t.n, 'Belum menjawab permintaanmu.', [['Batalkan', () => lepas(t), 0, 'abu']])));
    return o;
  };
  // ---------- kabar dari server ----------
  if (N) N.dengar(m => {
    if (m.t === 'halo') { isi.clear(); galat = ''; if (tilik()) ambil(ruang); return; }
    if (m.t === 'teman') { const lama = new Map(teman.map(t => [t.i, t])), awal = m.awal; teman = m.d; if (K.mulai() && !awal) for (const t of teman) { const l = lama.get(t.i); if (t.s === 'masuk' && !l) toast(`${t.n} ingin berteman. Buka HP, lalu Teman.`); else if (t.s === 'teman' && l?.s === 'keluar') toast(`${t.n} menerima pertemananmu.`, 'ok'); else if (t.s === 'teman' && l?.s === 'teman' && t.on && !l.on) toast(`${t.n} sedang online.`); } if (tilik()) { susun(); } else if (K.P) segar(); return; }
    if (m.t === 'pesan') { const a = isi.get(m.r), t = kawan(m.r), ku = m.p.u === N.id(); if (a && !a.some(p => p.i === m.p.i)) { a.push(m.p); if (a.length > 200) a.splice(0, a.length - 200); } if (t) t.p = m.p.i; if (t && ku) S.baca[m.r] = m.p.i; if (tilik()) { if (m.r === ruang) { dibaca(); if (a) isiLog(); } else if (t) susun(); } else if (t && !ku && K.mulai() && !bisu(m.p.u)) { toast(`Pesan dari ${m.p.n}: ${m.p.x.slice(0, 60)}`); if (K.P) segar(); } }
  });
  const aksi = (i, n) => { if (!N || !i) return []; const t = kawan(i); return [t ? t.s === 'teman' ? ['Kirim pesan pribadi', () => buka(i)] : t.s === 'masuk' ? ['Terima pertemanan', () => terima(t)] : ['Menunggu jawaban pertemanan', () => { }, true] : ['Tambah teman', () => tambah({ i }, n)]]; };
  return { aksi, obrolUI, temanUI, buka, lencana: n => { const v = n === 'Teman' ? teman.filter(t => t.s === 'masuk').length : n === 'Chatroom' ? teman.filter(baru).length : 0; return v ? String(v) : ''; }, jumlah: () => teman.filter(t => t.s === 'masuk' || baru(t)).length };
}
