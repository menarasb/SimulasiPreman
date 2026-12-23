// Menyalin game ke publik/ dan memasang daring.js. Pakai: node rakit.mjs <folder game>
import fs from 'node:fs'; import path from 'node:path'; const A = process.argv[2] || '../site', B = path.join(import.meta.dirname, 'publik'); fs.rmSync(B, { recursive: true, force: true }); fs.mkdirSync(B);
fs.cpSync(path.join(A, 'bahan'), path.join(B, 'bahan'), { recursive: true });
for (const n of fs.readdirSync(A)) if (/\.(js|json|txt|html)$/.test(n)) fs.copyFileSync(path.join(A, n), path.join(B, n)); fs.copyFileSync(path.join(import.meta.dirname, 'daring.js'), path.join(B, 'daring.js'));
let h = fs.readFileSync(path.join(B, 'index.html'), 'utf8'); h = h.replace(/<meta name="claude:search"[^>]*>\n?/, '').replace(/<claude-(people|share)><\/claude-\1>/g, '').replace('</style>', fs.readFileSync(path.join(import.meta.dirname, 'daring.css'), 'utf8') + '</style>\n<script src="./daring.js"></script>');
if (!h.includes('daring.js')) throw new Error('daring.js tidak terpasang'); fs.writeFileSync(path.join(B, 'index.html'), h); console.log('publik/ siap');
