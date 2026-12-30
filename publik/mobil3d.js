// Satu model mobil untuk semua mobil di kota, beda warna saja. Bentuk dan bahannya diambil dari model Blender milik Maswid.
// Bahan disimpan per titik (nomor bahan + gelap terangnya celah), jadi satu mobil cukup dua kali gambar: badan dan kaca.
import * as T from './three.module.min.js?v=ec8b3cf604';
const VER = new URL(import.meta.url).search, biner = (s, K) => new K(Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer), sambung = (a, b) => { const c = new a.constructor(a.length + b.length); c.set(a); c.set(b, a.length); return c; };
let D = null, DEKAT = null, G = null, dekatSiap = false; const uMalamM = { value: 0 }, uEnv = { value: 1 };
const BENING = { Kaca: .77, Kaca_Belakang: .148, Lensa_Bening: .943 }, HITAM = [.047, .047, .045];
const susun = (a, b, i) => { const g = new T.BufferGeometry(), d = k => b ? sambung(a[k], b[k]) : a[k]; g.setAttribute('position', new T.BufferAttribute(d('P'), 3)); g.setAttribute('normal', new T.BufferAttribute(d('N'), 3, true)); g.setAttribute('bh', new T.BufferAttribute(d('B'), 1)); g.setAttribute('celah', new T.BufferAttribute(d('O'), 1, true)); g.setIndex(new T.BufferAttribute(i, 1)); return g; };
const buka = (q, s) => ({ P: Float32Array.from(biner(q.p, Int16Array), v => v / 32767 * s), N: biner(q.n, Int16Array), B: biner(q.b, Uint8Array), O: biner(q.o, Uint8Array) });
// gabung badan, kaca, dan (kalau diam) empat roda jadi satu bentuk dengan dua bagian
function gabung(t, roda) {
  const l = [[t.badan, 0, 0, 0, 1], ...(roda ? D.roda4.map(([x, z]) => [t.roda, x, D.r, z, x < 0 ? -1 : 1]) : []), [t.kaca, 0, 0, 0, 1]], nv = l.reduce((a, q) => a + q[0].attributes.position.count, 0), P = new Float32Array(nv * 3), N = new Int16Array(nv * 3), B = new Uint8Array(nv), O = new Uint8Array(nv), I = []; let o = 0, op = 0;
  for (const [g, x, y, z, f] of l) { const a = g.attributes, n = a.position.count, p = a.position.array, m = a.normal.array; for (let i = 0; i < n; i++) { const j = (o + i) * 3, k = i * 3; P[j] = p[k] * f + x; P[j + 1] = p[k + 1] + y; P[j + 2] = p[k + 2] * f + z; N[j] = m[k] * f; N[j + 1] = m[k + 1]; N[j + 2] = m[k + 2] * f; } B.set(a.bh.array, o); O.set(a.celah.array, o); if (g === t.kaca) op = I.length; for (const i of g.index.array) I.push(i + o); o += n; }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 3, true)); g.setAttribute('bh', new T.BufferAttribute(B, 1)); g.setAttribute('celah', new T.BufferAttribute(O, 1, true)); g.setIndex(I); g.addGroup(0, op, 0); g.addGroup(op, I.length - op, 1); return g;
}
const LIN = h => { const c = new T.Color(h); return new T.Vector3(c.r, c.g, c.b); };
// warna di layar mengikuti tampilan 'Standard' Blender (tanpa kurva film), hanya bagian yang terlalu terang yang dilembutkan
const NADA = `vec3 nadaMobil(vec3 c) { c *= uEnv; float m = max(c.r, max(c.g, c.b)); if (m > .8) { float b = .8 + .2 * (1. - exp(-(m - .8) / .2)); c = mix(c * b / m, vec3(b), smoothstep(1., 5., m) * .7); } return c; }`;
const KABUT = a => `vec3 cM = nadaMobil(gl_FragColor.rgb);
#ifdef USE_FOG
 float kb = smoothstep(fogNear, fogFar, vFogDepth); ${a}
#endif
 gl_FragColor.rgb = cM;`;
const bahanM = {};
function bahan(warna) {
  if (bahanM[warna]) return bahanM[warna];
  const A = D.mat.map(m => new T.Vector4(m[1], m[2], m[3], m[5])), Q = D.mat.map(m => new T.Vector4(m[6], m[7], 0, 0)), E = D.mat.map(m => new T.Vector3(m[8], m[9], m[10])), n = D.mat.length, cat = LIN(warna), id = k => D.mat.findIndex(m => m[0] === k);
  for (const k of ['Cat_Bodi', 'Cladding']) { const v = A[id(k)]; v.x = cat.x; v.y = cat.y; v.z = cat.z; } if (warna === KUNING) { const v = A[id('Cladding')]; [v.x, v.y, v.z] = HITAM; v.w = .55; Q[id('Cladding')].y = 0; } // versi kuning: rangka bumper abu tua, seperti rendernya
  const m = new T.MeshPhysicalMaterial({ color: '#fff', roughness: .4, metalness: 0, clearcoat: 1, clearcoatRoughness: .02, side: T.DoubleSide }); if (D.env) m.envMap = D.env;
  m.onBeforeCompile = s => { Object.assign(s.uniforms, { uA: { value: A }, uQ: { value: Q }, uE: { value: E }, uMalamM, uEnv });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute float bh, celah; uniform vec4 uA[${n}], uQ[${n}]; uniform vec3 uE[${n}]; varying vec4 vA; varying vec3 vQ; varying vec3 vE;`).replace('#include <begin_vertex>', '#include <begin_vertex>\nint ib = int(bh + .5); vA = uA[ib]; vQ = vec3(uQ[ib].xy, celah); vE = uE[ib];').replace('#include <shadowmap_vertex>', T.ShaderChunk.shadowmap_vertex.replace('directionalLightShadows[ i ].shadowNormalBias', '(directionalLightShadows[ i ].shadowNormalBias + .035)')); // cat halus: tanpa garis-garis bayangan
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vA; varying vec3 vQ; varying vec3 vE; uniform float uMalamM, uEnv;\n' + NADA)
      .replace('#include <map_fragment>', 'diffuseColor.rgb = vA.rgb;').replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vA.w;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vQ.x;')
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.clearcoat = vQ.y;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance = vE * (1. + uMalamM * 9.);')
      .replace('#include <aomap_fragment>', 'vec3 ao3 = vec3(vQ.z) / (1. - vA.rgb * .85 * (1. - vQ.z)); float ao = vQ.z, aoS = clamp(ao * 1.25, 0., 1.); reflectedLight.indirectDiffuse *= ao3; reflectedLight.indirectSpecular *= aoS; reflectedLight.directDiffuse *= mix(.28, 1., smoothstep(0., .55, ao)); reflectedLight.directSpecular *= smoothstep(0., .3, ao);\n#ifdef USE_CLEARCOAT\nclearcoatSpecularIndirect *= aoS; clearcoatSpecularDirect *= smoothstep(0., .3, ao);\n#endif')
      .replace('#include <tonemapping_fragment>', KABUT('gl_FragColor.rgb = pow(fogColor, vec3(2.2)); \n#ifdef TONE_MAPPING\n gl_FragColor.rgb = toneMapping(gl_FragColor.rgb);\n#endif\n cM = mix(cM, gl_FragColor.rgb, kb);')).replace('#include <fog_fragment>', ''); }; m.customProgramCacheKey = () => 'mobilBadan';
  const k = bahanM.kaca ||= (() => { // kaca Blender: tembus pandang bernada + pantulan Fresnel
    const k = new T.MeshPhysicalMaterial({ color: '#000', roughness: 0, metalness: 0, transparent: true, premultipliedAlpha: true, depthWrite: false, side: T.DoubleSide }), W = D.mat.map(m => BENING[m[0]] || 1); if (D.env) k.envMap = D.env;
    k.onBeforeCompile = s => { Object.assign(s.uniforms, { uW: { value: W }, uEnv }); s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute float bh; uniform float uW[${n}]; varying float vW;`).replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = uW[int(bh + .5)];');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vW; uniform float uEnv;\n' + NADA).replace('#include <opaque_fragment>', '#include <opaque_fragment>\nfloat fr = .04 + .96 * pow(1. - abs(dot(normal, normalize(vViewPosition))), 5.); gl_FragColor.a = 1. - (1. - fr) * vW;')
        .replace('#include <tonemapping_fragment>', KABUT('cM *= 1. - kb; gl_FragColor.a *= 1. - kb;')).replace('#include <fog_fragment>', '').replace('#include <premultiplied_alpha_fragment>', ''); }; k.customProgramCacheKey = () => 'mobilKaca'; return k; })();
  return bahanM[warna] = [m, k];
}
export const PINK = '#e4bcb2', KUNING = '#f3ab0d';
export const mobilSiap = () => !!G;
// tampilan ringan tidak punya pantulan langit, jadi mobil membawa langit kecilnya sendiri
function langitKecil(ren) { const s = new T.Scene(), g = new T.Mesh(new T.SphereGeometry(10, 32, 24), new T.ShaderMaterial({ side: T.BackSide, vertexShader: 'varying vec3 a; void main() { a = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec3 a; void main() { vec3 q = normalize(a); float y = q.y, z = atan(q.z, q.x); vec3 c = y > 0. ? mix(vec3(.95, .93, .88), vec3(.42, .58, .82), pow(y, .5)) : mix(vec3(.45, .4, .34), vec3(.2, .17, .14), min(1., -y * 2.)); float g = .07 + .05 * step(.2, sin(z * 7.)) + .06 * step(.5, sin(z * 11. + 2.)); if (y > 0. && y < g) c = vec3(.3, .28, .26); gl_FragColor = vec4(c, 1.); }' })); s.add(g); const p = new T.PMREMGenerator(ren), e = p.fromScene(s, .02).texture; p.dispose(); g.geometry.dispose(); g.material.dispose(); return e; }
export function cahayaMobil(N, dalam) { if (!D) return; uMalamM.value = dalam ? 0 : N; uEnv.value = (D.NY ? 1.4 : .98) * (dalam ? 1 : 1 - N * .35); if (D.env) for (const k in bahanM) for (const m of [bahanM[k]].flat()) m.envMapIntensity = dalam ? .3 : .55 - N * .42; }
export async function muatMobil3d({ hemat = false, env = null, ren = null, NY = null } = {}) {
  const ambil = f => fetch(f + VER).then(r => { if (!r.ok) throw r.status; return r.json(); }), d = await ambil('./mobil3d.json'), BG = ['badan', 'kaca', 'roda']; D = { mat: d.mat, roda4: d.rp, r: d.r, env }; const a = {}; for (const k of BG) a[k] = buka(d[k], d.s);
  const U = k => a[k].B.length > 65535 ? Uint32Array : Uint16Array; G = [null]; for (let l = 0; l < 3; l++) { const t = {}; for (const k of BG) t[k] = susun(a[k], null, biner(d[k].i[l], U(k))); G.push(t); }
  if (hemat) dekatSiap = true; else D.muatDekat = () => { D.muatDekat = null; return ambil('./mobil3d-dekat.json').then(q => { const t = {}; for (const k of BG) t[k] = susun(a[k], buka(q[k], d.s), biner(q[k].i, Uint32Array)); G[0] = t; dekatSiap = true; for (const f of DEKAT || []) f(); DEKAT = null; }).catch(e => console.warn('rincian mobil gagal dimuat', e)); };
  D.hemat = hemat; D.NY = NY; if (!NY && ren) D.env = langitKecil(ren);
}
export const muatDekat = () => D?.muatDekat?.();
const utuh = {}, bentuk = (l, roda) => utuh[l + (roda ? 'r' : '')] ||= gabung(G[l], roda);
// bayangan lembut di bawah mobil, supaya mobil menapak seperti di render
let alas = null; const kolong = () => { alas ||= (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 112; const x = c.getContext('2d'), d = x.createImageData(64, 112); for (let j = 0; j < 112; j++) for (let i = 0; i < 64; i++) { const u = Math.max(0, Math.abs((i + .5) / 64 * 2.4 - 1.2) - .42), v = Math.max(0, Math.abs((j + .5) / 112 * 4.2 - 2.1) - 1.1), k = Math.max(0, 1 - Math.hypot(u / .72, v / .95)); d.data[(j * 64 + i) * 4 + 3] = 205 * k * k * (3 - 2 * k); } x.putImageData(d, 0, 0); const g = new T.PlaneGeometry(2.4, 4.2); g.rotateX(-Math.PI / 2); return [g, new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), color: '#000', transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })]; })(); const m = new T.Mesh(...alas); m.position.y = .012; m.renderOrder = -1; return m; };
// jalan: roda terpisah supaya bisa berputar
let nomor = 0; export function mobil3d(warna, jalan = false) {
  const m = new T.LOD(), M = bahan(warna), jauh = D.hemat ? [0, 0, 7.5, 24] : [0, 6.5, 15, 36], roda = []; m.mobil3d = true;
  const isi = l => { const diam = !jalan || l === 3, b = new T.Mesh(bentuk(l, diam), M); b.castShadow = b.receiveShadow = true; if (l < 3) b.add(kolong()); if (!diam) for (const [x, z] of D.roda4) { const w = new T.Mesh(G[l].roda, M[0]); w.position.set(x, D.r, z); w.rotation.y = x < 0 ? Math.PI : 0; w.castShadow = w.receiveShadow = true; b.add(w); roda.push(w); } return b; };
  for (let l = 1; l < 4; l++) m.addLevel(isi(l), l === 1 ? 0 : jauh[l], .06);
  if (!D.hemat) { const f = () => { m.levels[0].distance = jauh[1]; m.addLevel(isi(0), 0, .06); }; if (G[0]) f(); else (DEKAT ||= []).push(f); }
  if (jalan && D.NY) for (const e of m.levels) if (e.distance < 30) D.NY.supir(e.object, -.31, .7, -.06, .86, nomor++ % 4);
  if (jalan) { const dulu = new T.Vector3(NaN), kini = new T.Vector3(), maju = new T.Vector3(), putar = () => { kini.setFromMatrixPosition(m.matrixWorld); maju.setFromMatrixColumn(m.matrixWorld, 2); const l = dulu.sub(kini).negate().dot(maju); dulu.copy(kini); if (Math.abs(l) < 2 && l) for (const w of roda) w.rotation.x += (w.rotation.y ? -l : l) / D.r; }; const u = m.update; m.update = c => { u.call(m, c); putar(); }; }
  return m;
}
