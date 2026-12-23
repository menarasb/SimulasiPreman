// Menyalin game ke publik/ dan memasang daring.js. Pakai: node rakit.mjs <folder game>
import fs from 'node:fs'; import path from 'node:path'; const A = process.argv[2] || '../site', B = path.join(import.meta.dirname, 'publik'); fs.rmSync(B, { recursive: true, force: true }); fs.mkdirSync(B);
fs.cpSync(path.join(A, 'bahan'), path.join(B, 'bahan'), { recursive: true });
for (const n of fs.readdirSync(A)) if (/\.(js|json|txt|html)$/.test(n)) fs.copyFileSync(path.join(A, n), path.join(B, n)); fs.copyFileSync(path.join(import.meta.dirname, 'daring.js'), path.join(B, 'daring.js'));
let h = fs.readFileSync(path.join(B, 'index.html'), 'utf8'); h = h.replace(/<meta name="claude:search"[^>]*>\n?/, '').replace(/<claude-(people|share)><\/claude-\1>/g, '').replace('</style>', fs.readFileSync(path.join(import.meta.dirname, 'daring.css'), 'utf8') + '</style>\n<script src="./daring.js"></script>');
if (!h.includes('daring.js')) throw new Error('daring.js tidak terpasang'); fs.writeFileSync(path.join(B, 'index.html'), h); console.log('publik/ siap');
// Semua alamat .js diberi nomor versi yang sama. Cloudflare dan browser menyimpan .js berjam-jam, tanpa ini pemain bisa mendapat campuran berkas lama dan baru.
const { createHash } = await import('node:crypto'), js = fs.readdirSync(B).filter(n => /\.(js|html)$/.test(n)).sort(), s = createHash('sha256'); for (const n of js) s.update(n).update(fs.readFileSync(path.join(B, n))); const V = s.digest('hex').slice(0, 10);
for (const n of js) { const f = path.join(B, n), t = fs.readFileSync(f, 'utf8'), u = t.replace(/((?:from|import\(|import|src=|href=)\s*)(["'])\.\/([\w.-]+\.js)\2/g, `$1$2./$3?v=${V}$2`); if (u !== t) fs.writeFileSync(f, u); } console.log('versi', V);
