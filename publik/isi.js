// Isi game: angka, nama, dan daftar. Mengubah keseimbangan game cukup di sini.
export const BARANG = {
  nasi: { n: 'Nasi bungkus', j: 'makan', h: 18e3, d: 'Tenaga +25, darah +30', ef: { tenaga: 25, hp: 30 } },
  permen: { n: 'Permen Jahe Nenek', j: 'makan', h: 12e3, d: 'Mood +40', ef: { mood: 40 } },
  kopi: { n: 'Kopi Tubruk Setan', j: 'makan', h: 25e3, d: 'Nyali +8', ef: { nyali: 8 } },
  perban: { n: 'Perban', j: 'medis', h: 15e3, d: 'Darah +50, rawat inap 20 detik lebih cepat', ef: { hp: 50 }, rs: 20 },
  obat: { n: 'Obat paten', j: 'medis', h: 60e3, d: 'Darah penuh, rawat inap 60 detik lebih cepat', ef: { hp: 9999 }, rs: 60 },
  begadang: { n: 'Jamu Begadang', j: 'jamu', h: 90e3, d: 'Tenaga +70. Risiko tumbang 4%, bikin ketagihan', ef: { tenaga: 70 }, candu: 14, od: .04, jeda: 240 },
  banteng: { n: 'Jamu Banteng', j: 'jamu', h: 140e3, d: 'Pukulan +25% selama 4 menit. Risiko tumbang 5%, bikin ketagihan', fx: 'banteng', candu: 18, od: .05, jeda: 300 },
  pilox: { n: 'Cat semprot', j: 'alat', h: 6e3, d: 'Habis sekali pakai untuk mencoret tembok' },
  linggis: { n: 'Linggis', j: 'alat', h: 120e3, d: 'Wajib untuk membobol. Kadang patah' },
  cincin: { n: 'Cincin kawin', j: 'alat', h: 750e3, d: 'Untuk melamar, lewat aplikasi Jodoh' },
  jam: { n: 'Jam tangan curian', j: 'curian', h: 55e3 }, hape: { n: 'HP curian', j: 'curian', h: 130e3 }, emas: { n: 'Kalung emas', j: 'curian', h: 420e3 },
  ikan: { n: 'Ikan segar', j: 'curian', h: 16e3 }, mutiara: { n: 'Mutiara', j: 'curian', h: 650e3 },
  garam: { n: 'Garam hitam', j: 'oleh', h: 32e3 }, tenun: { n: 'Kain tenun', j: 'oleh', h: 75e3 }, topeng: { n: 'Topeng kabut', j: 'oleh', h: 150e3 }, cengkih: { n: 'Minyak cengkih', j: 'oleh', h: 260e3 }, kerang: { n: 'Lampu kerang', j: 'oleh', h: 520e3 }
};
export const SENJATA = {
  kunci: { n: 'Kunci inggris', h: 150e3, x: 1.15, l: 1 }, pentung: { n: 'Pentungan karet', h: 600e3, x: 1.3, l: 4 }, rantai: { n: 'Rantai motor', h: 2.5e6, x: 1.5, l: 8 }, golok: { n: 'Golok tumpul', h: 9e6, x: 1.75, l: 13 }, dayung: { n: 'Dayung besi Tanjung Kabut', h: 32e6, x: 2.1, l: 18, pulau: 1 }
};
export const ZIRAH = {
  jaket: { n: 'Jaket kulit', h: 200e3, x: .88, l: 1 }, ban: { n: 'Rompi ban bekas', h: 1.4e6, x: .76, l: 5 }, besi: { n: 'Rompi pelat besi', h: 7e6, x: .64, l: 11 }, kapal: { n: 'Zirah lambung kapal', h: 28e6, x: .52, l: 17, pulau: 1 }
};
export const KERJA = {
  kuli: { n: 'Kuli Pasar', gaji: 22e3, s: 'kasar', at: [7.8, 26], tpt: 'Pasar Modern Rawajaya', main: 'Angkat karung!', khusus: 'Tenaga +40', ef: { tenaga: 40 } },
  satpam: { n: 'Satpam Bank', gaji: 24e3, s: 'tahan', at: [11.5, 7.5], tpt: 'Bank Saudagar', main: 'Tetap melek!', khusus: 'Darah penuh dan kebal hansip sekali kejar', ef: { hp: 9999 }, tenang: 1 },
  klinik: { n: 'Pembantu Klinik', gaji: 23e3, s: 'akal', at: [28.5, 7.6], tpt: 'Klinik Rawabesi', main: 'Pasang perban rapi!', khusus: '2 perban gratis', beri: ['perban', 2] },
  kernet: { n: 'Kernet Bus', gaji: 26e3, s: 'tahan', at: [49, -9.8], tpt: 'Terminal Lama', main: 'Kiri, kiri, tarik!', khusus: 'Nyali +8', ef: { nyali: 8 } },
  ketik: { n: 'Juru Ketik', gaji: 28e3, s: 'akal', at: [64, -8], tpt: 'Balai Kerja', main: 'Jangan salah ketik!', khusus: 'Pengalaman +60', xp: 60 }
};
export const PANGKAT = ['Anak baru', 'Pegawai', 'Senior', 'Mandor', 'Kepala'], NAIK = [0, 14, 34, 70, 130];
export const KURSUS = {
  baca: { n: 'Baca Situasi', m: 3, h: 20e3, d: 'Kotak hijau 10% lebih lebar' }, dagang: { n: 'Hitung Dagang', m: 6, h: 60e3, d: 'Harga jual semua barang +10%' },
  bela: { n: 'Bela Diri', m: 10, h: 120e3, d: 'Pukulan +8%' }, medis: { n: 'Pertolongan Pertama', m: 10, h: 100e3, d: 'Barang medis 50% lebih manjur, rawat inap 25% lebih singkat' },
  hukum: { n: 'Hukum Jalanan', m: 15, h: 180e3, d: 'Masa kurungan 30% lebih singkat' }, mesin: { n: 'Ilmu Mesin', m: 15, h: 250e3, d: 'Motor 6% lebih cepat' },
  laut: { n: 'Navigasi Laut', m: 20, h: 300e3, d: 'Kapal 25% lebih cepat, muatan +5' }, usaha: { n: 'Manajemen', m: 25, h: 450e3, d: 'Setoran usaha +20%' }
};
export const HUNIAN = [['Belum punya', 0, 100], ['Kos Petak', 100e3, 150], ['Kontrakan', 1.5e6, 200], ['Ruko', 6e6, 280], ['Rumah Gedong', 25e6, 400], ['Vila Bukit', 90e6, 600], ['Pulau Pribadi', 400e6, 1000]];
export const USAHA = { kopi: ['Warung Kopi', 3e6, 6e3], konter: ['Konter HP', 10e6, 18e3], bengkel: ['Bengkel', 30e6, 50e3], karaoke: ['Karaoke', 80e6, 125e3], ekspedisi: ['Ekspedisi', 250e6, 360e3] };
export const SASANA = [['Sasana Seng', 0, 1, 1], ['Gudang Besi', 400e3, 1.35, 4], ['Padepokan Banteng', 2.5e6, 1.8, 9], ['Arena Baja', 12e6, 2.4, 15], ['Klub Juragan', 60e6, 3.2, 24]];
export const MOTOR = [null, { n: 'Bebek Tua', h: 750e3, v: 9.5, c: '#1667b7' }, { n: 'Dua Tak Berisik', h: 4.5e6, v: 11.5, c: '#0a7a3d' }, { n: 'Sport Rawabesi', h: 22e6, v: 13.5, c: '#d7261e' }];
export const PULAU = [
  { n: 'Pulau Garam', l: 3, h: 25e3, s: 35, jual: ['garam', 'tenun'], ciri: '' }, { n: 'Tanjung Kabut', l: 7, h: 60e3, s: 55, jual: ['tenun', 'topeng'], ciri: 'senjata' },
  { n: 'Pulau Cengkih', l: 11, h: 120e3, s: 75, jual: ['topeng', 'cengkih'], ciri: 'rehab' }, { n: 'Teluk Mutiara', l: 16, h: 250e3, s: 100, jual: ['cengkih', 'kerang'], ciri: 'selam' }
];
export const SAHAM = [
  ['SENG', 'Seng Rawabesi', 1200, .7, 500, 'Rp60.000', { cash: 6e4 }], ['KOPI', 'Kopi Setan Jaya', 3400, .9, 400, '2 Kopi Tubruk Setan', { b: ['kopi', 2] }], ['KRAT', 'Pelabuhan Karat', 8200, 1.1, 300, 'Rp250.000', { cash: 25e4 }],
  ['WATI', 'Klinik Wati Medika', 15500, .8, 250, '2 obat paten', { b: ['obat', 2] }], ['NEON', 'Hiburan Neon', 27000, 1.5, 200, 'Mood dan Nyali penuh', { penuh: 1 }], ['BUMI', 'Tanah Saudagar', 64000, .6, 200, '1 akik', { akik: 1 }]
];
export const NPCGENG = { macan: ['Macan Seng', '#f08a1d'], kobra: ['Kobra Neon', '#7b3f8c'], saudagar: ['Serikat Saudagar', '#1667b7'], dermaga: ['Anak Dermaga', '#0f7f86'] };
export const WILAYAH = [['Parkiran Rawajaya', 7, -10.6, 'kobra', 3], ['Lorong Pasar', 0, 25, 'macan', 3], ['Kampung Seng', -50, 24, 'macan', 4], ['Gerbang Saudagar', 55, -9.5, 'saudagar', 5], ['Dermaga Karat', 95, 27, 'dermaga', 7], ['Gudang Timur', 140, 25, 'dermaga', 9]];
export const PERKGENG = [[50, 'Kotak hijau 5% lebih lebar'], [150, 'Setoran wilayah +25%'], [400, 'Batas Nyali +3'], [1000, 'Pukulan +5%']];
export const AKSI = { truk: { n: 'Cegat truk rokok', l: 6, h: 150e3, m: 5, r: 4, upah: 1.2e6, w: 10 }, toko: { n: 'Kuras toko emas', l: 12, h: 600e3, m: 12, r: 5, upah: 6e6, w: 25 }, kapal: { n: 'Bajak kapal kargo', l: 20, h: 3e6, m: 25, r: 6, upah: 32e6, w: 60 } };
export const PRESTASI = [['mulung', 25, 'Raja Pulung'], ['mulung', 150, 'Dewa Sampah'], ['copet', 15, 'Tangan Kapas'], ['copet', 100, 'Tangan Gaib'], ['parkir', 20, 'Peluit Emas'], ['coret', 15, 'Seniman Tembok'], ['ngutil', 20, 'Saku Dalam'], ['palak', 15, 'Suara Berat'], ['gelas', 10, 'Tiga Gelas'], ['bobol', 10, 'Pintu Belakang'], ['bebas', 8, 'Kunci Cadangan'], ['menang', 20, 'Tukang Pukul'], ['menang', 120, 'Legenda Lapangan'], ['latih', 40, 'Badan Seng'], ['latih', 200, 'Badan Baja'], ['shift', 20, 'Pegawai Teladan'], ['kursus', 4, 'Anak Sekolahan'], ['kursus', 8, 'Sarjana Jalanan'], ['balap', 5, 'Knalpot Panas'], ['oleh', 15, 'Pedagang Laut'], ['mancing', 15, 'Umpan Sabar'], ['wilayah', 5, 'Tuan Tanah'], ['aksi', 3, 'Otak Komplotan'], ['buron', 5, 'Pemburu Hadiah'], ['order', 15, 'Andalan Om Gondrong'], ['codet', 1, 'Pemegang Pasar'], ['raja', 1, 'Penguasa Dermaga'], ['nikah', 1, 'Pengantin Baru'], ['forum', 10, 'Mulut Pasar'], ['rekrut', 5, 'Juragan'], ['perang', 3, 'Panglima Gang'], ['lomba', 10, 'Raja Jalanan'],
  // tambahan untuk sistem merit; selalu tambahkan di ujung, karena simpanan mencatat nomor urutnya
  ['mulung', 500, 'Bapak Daur Ulang'], ['copet', 400, 'Bayangan Pasar'], ['parkir', 100, 'Komandan Parkir'], ['coret', 60, 'Galeri Berjalan'], ['ngutil', 80, 'Kantong Tanpa Dasar'], ['palak', 60, 'Pajak Kedua'], ['gelas', 50, 'Pesulap Trotoar'], ['bobol', 40, 'Tamu Tak Diundang'], ['bebas', 30, 'Sahabat Sel'], ['menang', 400, 'Gempa Berjalan'], ['latih', 600, 'Penghuni Sasana'], ['shift', 80, 'Tulang Punggung'], ['balap', 30, 'Penguasa Aspal'], ['oleh', 60, 'Saudagar Tujuh Laut'], ['mancing', 60, 'Bisik Ikan'], ['wilayah', 20, 'Peta di Kepala'], ['aksi', 12, 'Dalang'], ['buron', 20, 'Mimpi Buruk Buronan'], ['order', 60, 'Anak Emas Om Gondrong'], ['perang', 12, 'Jenderal Gang'], ['lomba', 40, 'Raja Dua Roda'],
  ['lvl', 10, 'Bukan Anak Baru'], ['lvl', 25, 'Nama yang Disebut'], ['lvl', 50, 'Orang Penting'], ['lvl', 75, 'Setengah Legenda'], ['lvl', 100, 'Mitos Rawabesi'], ['kaya', 1e6, 'Sejuta Pertama'], ['kaya', 2e7, 'Dompet Tebal'], ['kaya', 5e8, 'Juragan Besar'], ['kaya', 1e10, 'Brankas Berjalan'], ['badan', 100, 'Mulai Berisi'], ['badan', 250, 'Badan Jawara'], ['badan', 700, 'Tembok Hidup'], ['badan', 2000, 'Monster Sasana'],
  ['rumah', 2, 'Punya Alamat'], ['rumah', 4, 'Tetangga Iri'], ['usaha', 1, 'Buka Warung'], ['usaha', 4, 'Konglomerat Gang'], ['lemari', 5, 'Mulai Gaya'], ['lemari', 20, 'Kolektor Kain'], ['lemari', 45, 'Lemari Jebol'], ['wibawa', 50, 'Disegani'], ['wibawa', 300, 'Ditakuti'], ['wibawa', 1500, 'Tak Tersentuh'], ['alat', 4, 'Gudang Senjata']];
// Merit: tingkat ke-n berharga n merit, sampai tingkat 10 (55 merit untuk penuh). [nama, akibat per tingkat, angka per tingkat, satuan]
export const MERIT = {
  'Badan dan tarung': { otot: ['Tangan Batu', 'Kerusakan pukulan', 3, '%'], kebal: ['Kulit Badak', 'Kerusakan yang diterima', -2, '%'], gesit: ['Mata Elang', 'Gesit saat bertarung', 3, '%'], licin: ['Kaki Angin', 'Licin saat bertarung', 3, '%'], darah: ['Nyawa Cadangan', 'Batas Darah', 5, '%'], senjata: ['Ahli Senjata', 'Kerusakan dengan senjata', 2, '%'], telak: ['Pukulan Telak', 'Peluang pukulan dua kali lipat', 1, '%'], latih: ['Otot Ingat', 'Hasil latihan di sasana', 2, '%'] },
  'Jalanan': { tangan: ['Jari Lentik', 'Lebar kotak hijau', 3, '%'], nyali: ['Urat Kawat', 'Batas Nyali', 1, ''], curi: ['Kantong Tebal', 'Uang dari kejahatan', 5, '%'], pulung: ['Mata Pemulung', 'Peluang rongsokan tambahan', 5, '%'], senyap: ['Langkah Senyap', 'Kecepatan lolos dari hansip', 8, '%'], dalam: ['Orang Dalam', 'Lama di sel dan rawat inap', -3, '%'] },
  'Kehidupan': { dagang: ['Mulut Manis', 'Harga jual', 3, '%'], mood: ['Hati Lapang', 'Batas Mood', 15, ''], xp: ['Cepat Paham', 'Pengalaman', 2, '%'], kursus: ['Otak Encer', 'Lama kursus berikutnya', -3, '%'], usaha: ['Tangan Dingin', 'Setoran usaha', 3, '%'], pulih: ['Napas Panjang', 'Kecepatan Tenaga dan Nyali pulih', 4, '%'], candu: ['Perut Baja', 'Candu dari jamu', -6, '%'] }
};
export const BURON = [['Si Kancil', -20, -21, 0], ['Mbah Dukun Palsu', 24, 44, 1], ['Toni Obeng', -52, 40, 2], ['Jaka Rem Blong', 118, 24, 3], ['Bos Kontainer', 72, 24, 5]];

export const NIKAH = [[0, 'Batas Mood +40'], [1, 'Pengalaman +5%'], [3, 'Batas Nyali +2'], [7, 'Rawat inap 20% lebih singkat'], [14, 'Setoran usaha +10%'], [30, 'Pukulan +5%']]; // [hari, keuntungan]
export const PACAR = { teller: ['Mbak Teller', ['tenun', 'kopi'], 'Tabungan saya rapi. Hati saya, nah, itu cerita lain.'], tito: ['Mas Tito', ['jam', 'kopi'], 'Grafik hidupku datar sebelum kamu masuk bursa.'], lusi: ['Tante Lusi', ['mutiara', 'emas'], 'Aku sudah dengar semua rayuan. Coba yang baru.'], knalpot: ['Cak Knalpot', ['nasi', 'cengkih'], 'Kalau hatimu ngelitik, bisa kusetel.'] };
export const NAMAK = ['Udin', 'Sari', 'Bagong', 'Yanti', 'Kirun', 'Mumun', 'Tarjo', 'Lastri', 'Gareng', 'Wiwik', 'Paijo', 'Ningsih', 'Bejo', 'Ratmi', 'Slamet', 'Tini'];

// Skin: hanya mengubah tampilan. Tiap barang: [nama, harga, bentuk untuk makeChar, level minimal].
export const BAGIAN = [['baju', 'Baju'], ['celana', 'Celana'], ['sepatu', 'Sepatu'], ['topi', 'Topi'], ['wajah', 'Kacamata'], ['aks', 'Aksesori']];
export const SKIN = {
  baju: {
    putih: ['Kaos oblong putih', 25e3, { shirt: '#f4f1e8' }], hitam: ['Kaos hitam polos', 25e3, { shirt: '#1d1f24' }], garis: ['Kaos garis pelaut', 45e3, { shirt: '#f4f1e8', stripe: '#1667b7' }], bola: ['Jersey bola kampung', 60e3, { shirt: '#0a7a3d', stripe: '#ffd21f' }],
    hawai: ['Kemeja pantai', 85e3, { shirt: '#0f9aa8', motif: ['#ffd21f', '#e8559a', '#fff'], kerah: '#0f9aa8' }], batik: ['Batik juragan', 180e3, { shirt: '#7a3b1e', motif: ['#e0a94e', '#2a160c', '#f2d9a0'], kerah: '#5a2a14', sleeve: 1 }], kemeja: ['Kemeja kantoran', 120e3, { shirt: '#dfe9f2', kerah: '#fff', kancing: '#1667b7', sleeve: 1 }],
    jins: ['Jaket jins', 260e3, { shirt: '#f4f1e8', jaket: '#3f6a96' }], kulit: ['Jaket kulit hitam', 650e3, { shirt: '#d7261e', jaket: '#1b1b1f' }, 5], jas: ['Jas bos besar', 25e5, { shirt: '#fff', jaket: '#26282d', dasi: '#d7261e' }, 10], emas: ['Jas emas sultan', 15e6, { shirt: '#1d1f24', jaket: '#e0b02c', dasi: '#1d1f24' }, 20]
  },
  celana: {
    hitam: ['Celana kain hitam', 35e3, { pants: '#1d1f24' }], krem: ['Celana cino krem', 50e3, { pants: '#c9ae7c' }], pendek: ['Celana pendek merah', 30e3, { pants: '#d7261e', shorts: 1 }], kolor: ['Kolor garis hijau', 20e3, { pants: '#0a7a3d', shorts: 1, lis: '#fff' }],
    loreng: ['Celana loreng', 95e3, { pants: '#5a6b3c', belang: ['#3a4526', '#8a7a4e'] }], training: ['Training lis putih', 75e3, { pants: '#1667b7', lis: '#fff' }], sobek: ['Jins sobek', 140e3, { pants: '#4a78a8', sobek: 1 }], putih: ['Celana putih necis', 220e3, { pants: '#f4f1e8' }], emas: ['Celana emas sultan', 8e6, { pants: '#e0b02c' }, 20]
  },
  sepatu: {
    hitam: ['Pantofel hitam', 60e3, { shoe: '#17181c' }], merah: ['Sneaker merah', 90e3, { shoe: '#d7261e', sol: '#fff' }], hijau: ['Sneaker hijau stabilo', 110e3, { shoe: '#7bd13a', sol: '#1d1f24' }], jepit: ['Sandal jepit', 12e3, { jepit: '#1667b7' }], bot: ['Bot lapangan', 170e3, { shoe: '#6b4326', bot: 1, sol: '#1d1f24' }], emas: ['Sepatu emas', 4e6, { shoe: '#ffd21f', sol: '#fff' }, 15]
  },
  topi: {
    biru: ['Topi pet biru', 30e3, { hat: 'topi', hatc: '#1667b7' }], merah: ['Topi pet merah', 30e3, { hat: 'topi', hatc: '#d7261e' }], balik: ['Topi dibalik hitam', 40e3, { hat: 'balik', hatc: '#1d1f24' }], peci: ['Peci hitam', 45e3, { hat: 'peci' }], ikat: ['Ikat kepala merah', 15e3, { hat: 'ikat', hatc: '#d7261e' }], caping: ['Caping petani', 25e3, { hat: 'caping' }],
    kupluk: ['Kupluk oranye', 50e3, { hat: 'kupluk', hatc: '#f08a1d' }], bundar: ['Topi bundar pantai', 65e3, { hat: 'bundar', hatc: '#e8dfc4' }], hijabh: ['Hijab hijau', 55e3, { hat: 'hijab', hatc: '#0a7a3d' }], hijabm: ['Hijab merah muda', 55e3, { hat: 'hijab', hatc: '#e88ab0' }], blangk: ['Blangkon', 160e3, { hat: 'blangkon', hatc: '#5a2a14' }],
    koboi: ['Topi koboi', 240e3, { hat: 'koboi', hatc: '#7a4a24' }], helm: ['Helm balap', 350e3, { hat: 'helm', hatc: '#d7261e' }], mahkot: ['Mahkota raja jalanan', 2e7, { hat: 'mahkota', hatc: '#ffd21f' }, 25]
  },
  wajah: {
    hitam: ['Kacamata hitam', 40e3, { kaca: ['#111', '#111'] }], bulat: ['Kacamata bulat', 45e3, { kaca: ['#6b4326', '#cfe9ff'], bulat: 1 }], pantul: ['Kacamata pantul biru', 90e3, { kaca: ['#f4f1e8', '#1f8fe0'] }], pink: ['Kacamata pesta', 60e3, { kaca: ['#ff5fa8', '#ffd21f'], bulat: 1 }], masker: ['Masker hitam', 20e3, { masker: '#1d1f24' }], bandan: ['Bandana penutup muka', 55e3, { masker: '#d7261e', bandana: 1 }], kumis: ['Kumis tempel', 25e3, { kumis: 1 }], emas: ['Kacamata emas', 3e6, { kaca: ['#ffd21f', '#2a1a08'] }, 15]
  },
  aks: {
    syal: ['Syal kuning', 45e3, { syal: '#ffd21f' }], sarung: ['Sarung selempang', 40e3, { sarung: '#7b3f8c' }], ransel: ['Ransel hijau', 120e3, { ransel: '#0a7a3d' }], pinggang: ['Tas pinggang', 80e3, { pinggang: '#f08a1d' }], jam: ['Jam tangan', 150e3, { jam: '#cfd4d8' }], sarung2: ['Sarung tangan kulit', 70e3, { glove: '#1d1f24', gkecil: 1 }],
    rantai: ['Kalung rantai perak', 450e3, { kalung: '#dfe4e8' }, 5], emas: ['Kalung emas tebal', 5e6, { kalung: '#ffd21f', liontin: 1 }, 12], jubah: ['Jubah penguasa', 12e6, { jubah: '#8f1420' }, 20]
  }
};
export const rupa = (g, shirt) => Object.assign({ shirt, pants: '#2c3e55', hat: '', shoe: '#e9e4d8' }, ...BAGIAN.map(([b]) => Object.hasOwn(SKIN[b], g?.[b] || '') ? SKIN[b][g[b]][2] : {}));
// sandi pendek untuk dikirim ke pemain lain; yang tidak dikenal dibuang
export const sandi = g => BAGIAN.map(([b]) => g?.[b] || '').join(','), bacaSandi = t => { const a = String(t || '').split(','); return Object.fromEntries(BAGIAN.map(([b], i) => [b, Object.hasOwn(SKIN[b], a[i] || '') ? a[i] : ''])); };

// ---------- v10: perluasan ----------
// ef: isi bar, fx: pengaruh sementara (fd detik), stat: naik permanen, buka: paket acak, lempar: dipakai saat tarung (G), bantu: alat kejahatan yang cukup dimiliki
Object.assign(BARANG, {
  setrum: { n: 'Setrum Biru', j: 'makan', h: 55e3, d: 'Minuman tenaga. Tenaga +50', ef: { tenaga: 50 } }, gajah: { n: 'Tenaga Gajah', j: 'makan', h: 160e3, d: 'Minuman tenaga. Tenaga +90', ef: { tenaga: 90 } },
  dodol: { n: 'Dodol lengket', j: 'makan', h: 22e3, d: 'Mood +75', ef: { mood: 75 } }, cokelat: { n: 'Cokelat batang mewah', j: 'makan', h: 48e3, d: 'Mood +150', ef: { mood: 150 } },
  tuak: { n: 'Tuak kendi', j: 'makan', h: 45e3, d: 'Nyali +14, Mood +10', ef: { nyali: 14, mood: 10 } }, kolesom: { n: 'Anggur kolesom', j: 'makan', h: 90e3, d: 'Nyali +25', ef: { nyali: 25 } }, daging: { n: 'Dendeng rusa', j: 'makan', h: 70e3, d: 'Tenaga +35, darah +60', ef: { tenaga: 35, hp: 60 } },
  p3k: { n: 'Kotak P3K', j: 'medis', h: 38e3, d: 'Darah +150, rawat inap 45 detik lebih cepat', ef: { hp: 150 }, rs: 45 }, infus: { n: 'Infus kilat', j: 'medis', h: 150e3, d: 'Darah penuh, rawat inap 3 menit lebih cepat', ef: { hp: 9999 }, rs: 180 },
  elang: { n: 'Jamu Mata Elang', j: 'jamu', h: 150e3, d: 'Gesit dan Licin +25% selama 4 menit. Bikin ketagihan', fx: 'elang', candu: 15, od: .04, jeda: 300 }, kebalj: { n: 'Jamu Kebal', j: 'jamu', h: 170e3, d: 'Kerusakan diterima -20% selama 4 menit. Bikin ketagihan', fx: 'kebalj', candu: 18, od: .05, jeda: 300 },
  b_otot: { n: 'Buku Rahasia Padepokan', j: 'buku', h: 9e5, d: 'Hasil latihan +25% selama 1 jam', fx: 'b_otot', fd: 3600 }, b_curi: { n: 'Buku Seribu Alasan', j: 'buku', h: 9e5, d: 'Kotak hijau 12% lebih lebar selama 1 jam', fx: 'b_curi', fd: 3600 }, b_jual: { n: 'Buku Lidah Pedagang', j: 'buku', h: 7e5, d: 'Harga jual +15% selama 1 jam', fx: 'b_jual', fd: 3600 }, b_xp: { n: 'Buku Harian Jagoan', j: 'buku', h: 12e5, d: 'Pengalaman +25% selama 1 jam', fx: 'b_xp', fd: 3600 },
  k_otot: { n: 'Kapsul Otot', j: 'kapsul', h: 12e6, d: 'Otot naik 2% untuk selamanya, paling sedikit 1', stat: 'otot' }, k_kebal: { n: 'Kapsul Kebal', j: 'kapsul', h: 12e6, d: 'Kebal naik 2% untuk selamanya, paling sedikit 1', stat: 'kebal' }, k_gesit: { n: 'Kapsul Gesit', j: 'kapsul', h: 12e6, d: 'Gesit naik 2% untuk selamanya, paling sedikit 1', stat: 'gesit' }, k_licin: { n: 'Kapsul Licin', j: 'kapsul', h: 12e6, d: 'Licin naik 2% untuk selamanya, paling sedikit 1', stat: 'licin' },
  batu: { n: 'Batu kali', j: 'lempar', h: 4e3, d: 'Lempar dengan G: melukai satu lawan', lempar: 1 }, cabe: { n: 'Bubuk cabe', j: 'lempar', h: 25e3, d: 'Lempar dengan G: lawan perih, tidak bisa memukul 4 detik', lempar: 1 }, petasan: { n: 'Petasan jumbo', j: 'lempar', h: 45e3, d: 'Lempar dengan G: melukai semua lawan di sekitar sasaran', lempar: 1 }, asap: { n: 'Bom asap', j: 'lempar', h: 60e3, d: 'Lempar dengan G: semua lawan dan hansip kehilangan jejakmu', lempar: 1 },
  sarungt: { n: 'Sarung tangan tipis', j: 'bantu', h: 4e5, d: 'Copet dan ngutil lebih mudah selama kamu punya', bantu: ['copet', 'ngutil'] }, senter: { n: 'Senter kepala', j: 'bantu', h: 6e5, d: 'Bobol dan buka sel lebih mudah', bantu: ['bobol', 'bebas'] }, toa: { n: 'Toa bekas', j: 'bantu', h: 5e5, d: 'Parkir, tiga gelas, dan lapak film lebih mudah', bantu: ['parkir', 'gelas', 'film'] }, maskerc: { n: 'Masker cat', j: 'bantu', h: 3e5, d: 'Coret tembok dan surat palsu lebih mudah', bantu: ['coret', 'palsu'] }, headset: { n: 'Headset operator', j: 'bantu', h: 8e5, d: 'Telepon tipu dan retas lebih mudah', bantu: ['tipu', 'retas'] }, tasantar: { n: 'Tas kurir', j: 'bantu', h: 7e5, d: 'Waktu antar paket 20% lebih longgar', bantu: ['antar'] },
  nomor: { n: 'Daftar nomor', j: 'alat', h: 8e3, d: 'Habis sekali pakai untuk telepon tipu di Warnet' }, dvd: { n: 'Kepingan kosong', j: 'alat', h: 3e3, d: 'Bahan film bajakan di Warnet' }, kertas: { n: 'Kertas segel', j: 'alat', h: 20e3, d: 'Bahan surat palsu di Warnet' }, penyalin: { n: 'Alat salin kartu', j: 'alat', h: 180e3, d: 'Pasang di mesin ATM, ambil hasilnya nanti' }, sekop: { n: 'Sekop lipat', j: 'alat', h: 350e3, d: 'Untuk menggali di Karang Naga. Tidak habis' }, jerat: { n: 'Jerat rotan', j: 'alat', h: 18e3, d: 'Habis sekali pakai untuk berburu di Pulau Rimba' },
  film: { n: 'Film bajakan', j: 'curian', h: 12e3, d: 'Jual sendiri di lapak film, atau murah ke Bu Rongsok' }, surat: { n: 'Surat sakti palsu', j: 'curian', h: 95e3, d: 'Jual ke Bu Rongsok, atau pakai di sel untuk bebas', sel: 1 }, laptop: { n: 'Laptop curian', j: 'curian', h: 9e5 }, kamera: { n: 'Kamera curian', j: 'curian', h: 48e4 }, lukisan: { n: 'Lukisan juragan', j: 'curian', h: 24e5 },
  taring: { n: 'Taring celeng', j: 'oleh', h: 24e4 }, kulit: { n: 'Kulit biawak', j: 'oleh', h: 42e4 }, karangn: { n: 'Karang merah', j: 'oleh', h: 7e5 },
  kenanga: { n: 'Kenanga garam', j: 'koleksi', h: 12e3 }, anggrek: { n: 'Anggrek kabut', j: 'koleksi', h: 22e3 }, edel: { n: 'Bunga abadi', j: 'koleksi', h: 40e3 }, teratai: { n: 'Teratai mutiara', j: 'koleksi', h: 70e3 }, raflesi: { n: 'Kembang bangkai mini', j: 'koleksi', h: 11e4 }, cempaka: { n: 'Cempaka api', j: 'koleksi', h: 16e4 },
  gasing: { n: 'Gasing bambu', j: 'koleksi', h: 12e3 }, wayang: { n: 'Wayang kulit mungil', j: 'koleksi', h: 22e3 }, congkl: { n: 'Congklak kayu', j: 'koleksi', h: 40e3 }, ondel: { n: 'Boneka ondel-ondel', j: 'koleksi', h: 70e3 }, barong: { n: 'Boneka barong', j: 'koleksi', h: 11e4 }, cepot: { n: 'Wayang golek Cepot', j: 'koleksi', h: 16e4 },
  koin: { n: 'Koin kerajaan', j: 'purba', h: 15e4 }, arca: { n: 'Arca batu kecil', j: 'purba', h: 32e4 }, bejana: { n: 'Bejana perunggu', j: 'purba', h: 5e5 }, prasas: { n: 'Pecahan prasasti', j: 'purba', h: 8e5 }, topengm: { n: 'Topeng emas tua', j: 'purba', h: 16e5 },
  karungm: { n: 'Karung Misteri', j: 'paket', h: 15e4, d: 'Isinya acak, dari batu kali sampai laptop', buka: 1 }, petip: { n: 'Peti Pelabuhan', j: 'paket', h: 13e5, d: 'Isinya acak dan lebih mewah', buka: 2 }, akikb: { n: 'Kantong akik', j: 'paket', h: 15e5, d: 'Berisi 1 akik. Bisa dititip di Lapak atau Lelang', akik: 1 }
});
export const JENIS = { makan: 'Makanan', medis: 'Obat', jamu: 'Jamu', alat: 'Alat', curian: 'Curian', oleh: 'Oleh-oleh', buku: 'Buku', kapsul: 'Kapsul', lempar: 'Barang lempar', bantu: 'Alat bantu', koleksi: 'Koleksi museum', purba: 'Barang purba', paket: 'Paket' };
// isi paket: [bobot, barang, jumlah]
export const PAKET = { 1: [[20, 'batu', 5], [14, 'nasi', 3], [12, 'setrum', 1], [12, 'petasan', 2], [10, 'jam', 2], [9, 'hape', 1], [7, 'cokelat', 2], [6, 'infus', 1], [4, 'emas', 1], [3, 'koin', 1], [2, 'laptop', 1], [1, 'b_xp', 1]], 2: [[18, 'hape', 4], [16, 'emas', 2], [14, 'kamera', 2], [12, 'laptop', 1], [12, 'gajah', 3], [9, 'arca', 1], [7, 'b_otot', 1], [6, 'lukisan', 1], [4, 'prasas', 1], [2, 'k_otot', 1]] };
Object.assign(SENJATA, { tombak: { n: 'Tombak bambu', h: 14e5, x: 1.4, l: 6 }, celurit: { n: 'Celurit karat', h: 19e6, x: 1.92, l: 16 }, pusaka: { n: 'Pedang pusaka Karang Naga', h: 110e6, x: 2.5, l: 28, pulau: 1 } });
Object.assign(ZIRAH, { rante: { n: 'Rompi rantai kapal', h: 16e6, x: .58, l: 14 }, naga: { n: 'Zirah sisik naga', h: 120e6, x: .43, l: 29, pulau: 1 } });
// modifikasi: paling banyak dua per senjata atau pelindung. h: bagian dari harga barangnya
export const MOD = { asah: { n: 'Asahan tajam', u: 'senjata', d: 'Pukulan +7%', h: .3 }, paku: { n: 'Paku tambahan', u: 'senjata', d: 'Peluang pukulan dua kali lipat +4%', h: .4 }, gagang: { n: 'Gagang karet', u: 'senjata', d: 'Gesit +8%', h: .25 }, busa: { n: 'Lapisan busa', u: 'zirah', d: 'Kerusakan diterima -6%', h: .35 }, sayap: { n: 'Potongan ringan', u: 'zirah', d: 'Licin +8%', h: .25 }, kantong: { n: 'Kantong darurat', u: 'zirah', d: 'Batas Darah +8%', h: .3 } };
Object.assign(KERJA, {
  koki: { n: 'Juru Masak', gaji: 25e3, s: 'kasar', at: [-11.6, 7.2], tpt: 'Warung Bu Missran', main: 'Jangan sampai gosong!', khusus: 'Dua nasi bungkus dan satu dodol', beri: ['nasi', 2], beri2: ['dodol', 1] },
  jagam: { n: 'Penjaga Museum', gaji: 27e3, s: 'tahan', at: [-48.6, 31.6], tpt: 'Museum Rawabesi', main: 'Awasi pengunjung!', khusus: 'Satu koin kerajaan', beri: ['koin', 1] },
  opwar: { n: 'Operator Warnet', gaji: 30e3, s: 'akal', at: [32.6, -9], tpt: 'Warnet Rawabesi', main: 'Usir yang belum bayar!', khusus: 'Lima daftar nomor', beri: ['nomor', 5] }
});
Object.assign(KURSUS, {
  siber: { n: 'Ilmu Komputer', m: 20, h: 280e3, d: 'Kotak hijau di Warnet 20% lebih lebar, retas dapat satu percobaan tambahan' }, gizi: { n: 'Ilmu Gizi', m: 20, h: 220e3, d: 'Makanan dan minuman 30% lebih manjur' }, senjata: { n: 'Silat Senjata', m: 30, h: 600e3, d: 'Pukulan dengan senjata +6%' },
  kantor: { n: 'Akuntansi', m: 30, h: 700e3, d: 'Bunga deposito 25% lebih besar' }, fisik: { n: 'Olahraga Lanjutan', m: 40, h: 900e3, d: 'Tenaga dan Nyali pulih 10% lebih cepat' }, purba: { n: 'Ilmu Purbakala', m: 45, h: 12e5, d: 'Lebih sering menemukan barang purba, dan museum membayar 25% lebih mahal' }, jiwa: { n: 'Psikologi Jalanan', m: 45, h: 14e5, d: 'Uang dari kejahatan +8%' }, pimpin: { n: 'Kepemimpinan', m: 60, h: 25e5, d: 'Hasil aksi besar geng +15%' }
});
HUNIAN.push(['Istana Karang', 12e8, 1500]); SASANA.push(['Pusat Latihan Jenderal', 25e7, 4.2, 36], ['Kuil Tulang Besi', 9e8, 5.5, 50]);
// perabot rumah: [nama, harga, batas Mood, tingkat hunian minimal]
export const PERABOT = { kipas: ['Kipas angin', 15e4, 15, 1], tv: ['Televisi tabung', 6e5, 25, 1], kolam: ['Kolam ikan', 25e5, 40, 3], karok: ['Mesin karaoke', 6e6, 60, 3], taman: ['Taman bonsai', 15e6, 80, 4], renang: ['Kolam renang', 4e7, 120, 5], heli: ['Landasan helikopter', 2e8, 200, 6] };
Object.assign(USAHA, { warnet: ['Warnet', 18e6, 32e3], studio: ['Studio Rekaman', 6e8, 8e5], tambak: ['Tambak Udang', 15e8, 185e4] });
MOTOR.push({ n: 'Trail Gunung', h: 6e7, v: 14.6, c: '#f08a1d' }, { n: 'Motor Gede Rantau', h: 18e7, v: 15.8, c: '#26282d' });
PULAU[0].jual.push('kenanga', 'gasing'); PULAU[1].jual.push('anggrek', 'wayang'); PULAU[2].jual.push('edel', 'congkl'); PULAU[3].jual.push('teratai', 'ondel');
PULAU.push({ n: 'Pulau Rimba', l: 22, h: 5e5, s: 125, jual: ['taring', 'raflesi', 'barong', 'jerat'], ciri: 'buru' }, { n: 'Karang Naga', l: 28, h: 9e5, s: 150, jual: ['karangn', 'cempaka', 'cepot', 'sekop'], ciri: 'gali' });
SAHAM.push(['LAUT', 'Pelayaran Lima Samudra', 41000, 1.2, 220, 'Rp900.000', { cash: 9e5 }], ['PUSK', 'Balai Pusaka', 96000, .9, 160, '2 Karung Misteri', { b: ['karungm', 2] }]);
Object.assign(AKSI, { arca: { n: 'Tukar arca museum', l: 28, h: 8e6, m: 45, r: 6, upah: 75e6, w: 90 }, brankas: { n: 'Kosongkan brankas bank', l: 40, h: 25e6, m: 90, r: 6, upah: 2e8, w: 150 } });
BURON.push(['Mami Gincu', 16, 27, 4], ['Kolonel Gadungan', -52, 23, 6], ['Hantu Dermaga', 140, 31, 8]);
Object.assign(MERIT, { 'Keahlian baru': { siber: ['Jari Digital', 'Uang dari Warnet dan ATM', 5, '%'], lempar: ['Lengan Meriam', 'Kerusakan barang lempar', 8, '%'], temu: ['Mata Kolektor', 'Peluang barang purba', 5, '%'], kurir: ['Kaki Kurir', 'Waktu antar paket', 3, '%'] } });
// museum: [nama, barang, akik, wibawa, pengalaman]
export const KOLEKSI = { flora: ['Taman Tujuh Pulau', ['kenanga', 'anggrek', 'edel', 'teratai', 'raflesi', 'cempaka'], 2, 6, 250], mainan: ['Kotak Mainan Nusantara', ['gasing', 'wayang', 'congkl', 'ondel', 'barong', 'cepot'], 2, 6, 250], purba: ['Harta Kerajaan Rawa', ['koin', 'arca', 'bejana', 'prasas', 'topengm'], 9, 25, 900], pantai: ['Kabinet Pelaut', ['garam', 'tenun', 'topeng', 'cengkih', 'kerang', 'mutiara'], 5, 8, 300] };
// tugas harian: [kejadian, kalimat, jumlah, level minimal]
export const TUGAS = [['mulung', 'Pulung sampah', 8, 1], ['copet', 'Copet warga', 5, 1], ['menang', 'Menangkan tarung', 4, 1], ['latih', 'Latihan di sasana', 5, 1], ['parkir', 'Tarik jatah parkir', 5, 1], ['shift', 'Selesaikan shift kerja', 3, 2], ['temu', 'Temukan barang jatuh', 3, 1], ['coret', 'Coret tembok', 4, 3], ['ngutil', 'Ngutil di pasar', 5, 3], ['tipu', 'Berhasil menelepon tipu', 3, 3], ['antar', 'Antar paket tepat waktu', 2, 4], ['palak', 'Minta uang keamanan', 4, 4], ['retas', 'Retas satu sistem', 2, 6], ['film', 'Jual film bajakan', 3, 5], ['bobol', 'Bobol tempat', 2, 5], ['atm', 'Panen alat salin kartu', 2, 7], ['buron', 'Tangkap buronan', 1, 4], ['balap', 'Juara balapan', 1, 6], ['oleh', 'Jual oleh-oleh', 2, 8]];
// ditukar dengan Cap dari tugas harian: [barang, jumlah, cap]
export const TOKOCAP = [['karungm', 1, 2], ['gajah', 2, 3], ['b_curi', 1, 5], ['b_otot', 1, 5], ['b_jual', 1, 4], ['b_xp', 1, 6], ['petip', 1, 7], ['akikb', 1, 8], ['k_otot', 1, 24], ['k_kebal', 1, 24], ['k_gesit', 1, 24], ['k_licin', 1, 24]];
// tas: [nama, harga, jumlah slot, level minimal]. Satu slot memuat TUMPUK buah barang yang sama
export const TUMPUK = 25, TAS = [['Kantong celana', 0, 15, 1], ['Tas selempang', 15e4, 20, 1], ['Ransel sekolah', 1e6, 30, 4], ['Ransel gunung', 75e5, 45, 8], ['Koper besi', 45e6, 65, 15], ['Kontainer mini', 4e8, 100, 25]];
export const DEPOSITO = [[1, .02], [3, .075], [7, .2]]; // [hari, bunga]
export const ATM = [['ATM Bank Saudagar', 21, 7.4], ['ATM Terminal', 35.2, -10.2], ['ATM Bursa', 118.4, -7.8], ['ATM Loket Kapal', 118.2, 7.6]];
// titik barang jatuh, tiap pemain dapat delapan titik acak per hari
export const JATUH = [[-55, 7], [-40, 26], [-23, 15], [-23, 29], [-9, 24], [9, 27], [23, 24], [27, 30], [9, 45], [29, 24], [56, 30], [55, 42], [-20, 33], [-44, 36], [-58, -8], [-42, -13], [-23, -18], [-3, -21], [3, -9], [24, -20], [54, -14], [64, 24], [79, 26], [94, 15], [110, 26], [116, 11], [132, 15], [147, 24], [103, -20], [131, -14]];
export const TARGET = [
  ['juragan arisan', 'Wah, untungnya berapa persen itu?', 'untung'], ['tukang pamer', 'Kok tahu saya orang penting di komplek?', 'puji'], ['orang kantoran', 'Rapat saya mulai lima menit lagi. Cepat.', 'buru'], ['makelar tanah', 'Modalnya kembali kapan?', 'untung'], ['selebgram pasar', 'Pengikut saya banyak, lho.', 'puji'], ['sopir juragan', 'Aduh, bos saya sudah klakson.', 'buru'],
  ['kolektor akik', 'Ada bonusnya tidak?', 'untung'], ['ketua panitia', 'Suara saya memang berwibawa, ya?', 'puji'], ['calo tiket', 'Penawarannya tutup jam berapa?', 'buru'], ['bandar kerupuk', 'Kalau dua kali lipat, saya ikut.', 'untung'], ['juara karaoke', 'Semua orang bilang saya berbakat.', 'puji'], ['tukang tagih', 'Jangan lama-lama, pulsa saya jalan.', 'buru']
];
PRESTASI.push(['tipu', 10, 'Suara Meyakinkan'], ['tipu', 80, 'Raja Telepon'], ['retas', 5, 'Anak Warnet'], ['retas', 40, 'Hantu Jaringan'], ['film', 10, 'Bioskop Trotoar'], ['atm', 10, 'Kasir Bayangan'], ['palsu', 10, 'Tangan Notaris'], ['antar', 10, 'Kurir Kilat'], ['antar', 60, 'Jasa Titip Jalanan'], ['temu', 20, 'Mata Jeli'], ['temu', 150, 'Penemu Ulung'], ['museum', 1, 'Donatur Museum'], ['museum', 10, 'Kurator Bayangan'], ['museum', 40, 'Penjaga Warisan'], ['harian', 7, 'Rajin Pangkal Kaya'], ['harian', 60, 'Tidak Pernah Libur'], ['buru', 10, 'Pemburu Rimba'], ['gali', 10, 'Tangan Berpasir'], ['lelang', 3, 'Palu Diketuk'], ['sayembara', 3, 'Pemburu Kepala'], ['lempar', 30, 'Lengan Pelempar'], ['rantai', 10, 'Tak Terbendung'], ['rantai', 25, 'Badai Rawabesi'], ['alat', 9, 'Kolektor Besi'], ['rumah', 6, 'Pemilik Pulau'], ['perabot', 5, 'Rumah Idaman']);
// ---------- mobil ----------
// m: model, v: laju dasar, g: tarikan, b: kelincahan belok, w: warna awal (nomor di CAT)
export const CAT = [['Putih', '#d9d7cf'], ['Hitam', '#23262b'], ['Merah', '#a3221c'], ['Biru', '#235f94'], ['Kuning', '#f3ab0d'], ['Hijau', '#23633f'], ['Jingga', '#c4701c'], ['Perak', '#8d969d'], ['Pink', '#e4bcb2']];
export const MOBIL = {
  kutu: { n: 'Kutu Kota', m: 'kutu', h: 25e6, v: 13, g: 7, b: 3, w: 8, d: 'Mobil listrik mungil, irit, dan muat di gang.' }, van: { n: 'Gerobak Kilat', m: 'van', h: 48e6, v: 14, g: 6.5, b: 2.5, w: 0, d: 'Bekas antar sayur, setrumnya masih galak.' },
  angsa: { n: 'Angsa Perak', m: 'sedan', h: 95e6, v: 15.2, g: 7.5, b: 2.7, w: 7, d: 'Kalem dan halus, kesukaan juragan.' }, lumpur: { n: 'Raja Lumpur', m: 'suv', h: 18e7, v: 16.3, g: 8, b: 2.6, w: 5, d: 'Tarikannya berat, disegani di perempatan.' },
  cakar: { n: 'Cakar Aspal', m: 'cakar', h: 45e7, v: 17.8, g: 9.5, b: 2.9, w: 2, d: 'Setelan balap, lahir untuk adu cepat.' }, kilat: { n: 'Kilat Malam', m: 'kilat', h: 12e8, v: 19.4, g: 11, b: 3, w: 4, d: 'Paling kencang di Rawabesi.' }
};
// kelas balapan mobil: [nama, pendaftaran, laju lawan, hadiah]
export const KELAS_MOBIL = [['Kelas jalanan', 3e5, 11.6, 9e5], ['Kelas kota', 1e6, 13.8, 3e6], ['Kelas saudagar', 2e6, 15.6, 58e5], ['Kelas raja jalanan', 35e5, 17.6, 1e7]];
PRESTASI.push(['mobil', 1, 'Roda Empat Pertama'], ['mobil', 6, 'Garasi Penuh'], ['balapm', 5, 'Kuda Besi'], ['balapm', 40, 'Raja Sirkuit Kota']);
// harga saham tiap saat, dihitung dari jam supaya semua pemain (dan bot di server) melihat angka yang sama
export const HARGA = (i, t = Date.now()) => { const m = t / 6e4, h = n => { const v = Math.sin(n * 127.1 + i * 311.7) * 43758.5453; return v - Math.floor(v); }, ns = (x, k) => { const a = Math.floor(x), f = x - a, u = f * f * (3 - 2 * f); return (h(a + k) * (1 - u) + h(a + 1 + k) * u - .5) * 2; }, v = SAHAM[i][3]; return Math.max(1, Math.round(SAHAM[i][2] * Math.exp(v * (.5 * ns(m / 1440, 0) + .28 * ns(m / 170, 5e3) + .07 * ns(m / 8, 9e3))))); };
