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
export const WILAYAH = [['Parkiran Rawajaya', 13, -10.6, 'kobra', 3], ['Lorong Pasar', 0, 25, 'macan', 3], ['Kampung Seng', -50, 24, 'macan', 4], ['Gerbang Saudagar', 55, -9.5, 'saudagar', 5], ['Dermaga Karat', 95, 27, 'dermaga', 7], ['Gudang Timur', 140, 25, 'dermaga', 9]];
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
