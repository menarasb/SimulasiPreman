// Pilihan tampilan: 'nyata' (realistis) atau 'ringan' (gaya lama). Disimpan per perangkat, dipakai saat game dimuat.
const K = 'preman-tampilan', baca = () => { try { const v = localStorage.getItem(K); if (v) return v; } catch { } return window.name.startsWith(K) ? window.name.slice(K.length + 1) : null; };
export const realistis = () => { const u = new URLSearchParams(location.search).get('tampilan') || baca(); return u ? u === 'nyata' : !matchMedia('(pointer:coarse)').matches; };
export const pilihTampilan = v => { try { localStorage.setItem(K, v); } catch { } window.name = K + ':' + v; location.reload(); return true; };
