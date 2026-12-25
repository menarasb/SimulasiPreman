// Tampilan realistis: bahan bersama (susunan tekstur), aset buatan Blender, langit, dan cahaya. Tampilan ringan tidak memuat berkas ini.
import * as T from './three.module.min.js?v=9df0aa4c36';
import { muatOrang } from './orang.js?v=9df0aa4c36';
import { buatDalam } from './dalam.js?v=9df0aa4c36';
const LAP = ['polos', 'tembok', 'semen', 'kayu', 'genteng', 'seng', 'aspal', 'paving', 'tanah', 'rumput', 'kain', 'logam', 'air', 'kaca', 'cat', 'krom', 'rambut'];
const LIN = Uint16Array.from({ length: 256 }, (_, i) => { const v = i / 255; return Math.round((v < .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4) * 65535); });
const VER = new URL(import.meta.url).search; // nomor versi dari rakit.mjs, supaya tekstur lama di simpanan browser tidak terpakai
const biner = (s, K) => new K(Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer);
export async function muatNyata(ren, scene, kecil, lapor = () => { }) {
  const n = kecil ? 512 : 1024; let sudah = 0; const jumlah = LAP.length * 2 + 9, maju = v => { lapor(++sudah / jumlah); return v; };
  const susun = async q => {
    const d = new Uint8Array(n * n * 4 * LAP.length);
    await Promise.all(LAP.map(async (l, i) => { const j = await fetch(`./bahan/${l}-${q}.webp${VER}`); if (!j.ok) throw j.status; const im = await createImageBitmap(await j.blob(), { colorSpaceConversion: 'none' }); const c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, n, n); im.close(); d.set(x.getImageData(0, 0, n, n).data, i * n * n * 4); maju(); }));
    const t = new T.DataArrayTexture(d, n, n, LAP.length); t.wrapS = t.wrapT = T.RepeatWrapping; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.generateMipmaps = true; t.anisotropy = kecil ? 2 : 8; if (q === 'w') t.colorSpace = T.SRGBColorSpace; t.needsUpdate = true; return t;
  };
  // langit dan benda jalan dari Poly Haven (CC0)
  const gambar = async (n, warna, ulang) => { const j = await fetch(`./bahan/${n}.webp${VER}`); if (!j.ok) throw j.status; const t = new T.Texture(await createImageBitmap(await j.blob(), { colorSpaceConversion: 'none', imageOrientation: ulang ? 'flipY' : 'none' })); t.flipY = false; if (warna) t.colorSpace = T.SRGBColorSpace; if (ulang) { t.wrapS = T.RepeatWrapping; t.minFilter = T.LinearFilter; t.generateMipmaps = false; } else t.anisotropy = kecil ? 2 : 8; t.needsUpdate = true; return maju(t); };
  const berkas = f => fetch(f).then(r => { if (!r.ok) throw r.status; return r.json(); }).then(maju);
  const tambahan = Promise.all([berkas('./benda3d.json' + VER), gambar('benda-w', true), gambar('benda-n'), ...['pagi', 'siang', 'senja', 'malam'].map(n => gambar('langit-' + n, false, true))]);
  const [tW, tN, data] = await Promise.all([susun('w'), susun('n'), fetch('./kota3d.json').then(r => { if (!r.ok) throw r.status; return r.json(); }).then(maju)]);
  const U = { tW: { value: tW }, tN: { value: tN }, uMalam: { value: 0 } }, bahan = new T.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0 });
  bahan.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 luv; attribute float lap; varying vec2 vLuv; varying float vLap; varying vec3 vWp;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvLuv = luv; vLap = lap; vWp = (modelMatrix * vec4(transformed, 1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform mediump sampler2DArray tW, tN; uniform float uMalam; varying vec2 vLuv; varying float vLap; varying vec3 vWp;')
      .replace('#include <map_fragment>', 'float L = floor(vLap + .5); bool rata = vLuv == vec2(0.); vec4 bN = texture(tN, vec3(vLuv, L)); if (!rata) { vec3 bW = texture(tW, vec3(vLuv, L)).rgb; if (L >= 8. && L <= 9. || L == 6. || L == 2.) bW = mix(bW, texture(tW, vec3(mat2(.31, .22, -.22, .31) * vLuv, L)).rgb, .5); diffuseColor.rgb *= bW / .45; float kotor = texture(tW, vec3(vWp.xz * .021 + vWp.y * .013, 2.)).g / .45; diffuseColor.rgb *= mix(1., kotor, L >= 6. && L <= 9. ? .5 : .3); }')
      .replace('#include <color_fragment>', '#include <color_fragment>\nbool kaca = L == 13.; bool nyala = kaca && vColor.r > vColor.b * 1.5; if (kaca) diffuseColor.rgb *= nyala ? .22 : .3;')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = rata ? .8 : clamp(bN.b, .06, 1.);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = L == 15. ? .85 : L == 11. || L == 5. ? .3 : 0.;')
      .replace('#include <normal_fragment_maps>', `if (!rata) { vec3 p1 = dFdx(-vViewPosition), p2 = dFdy(-vViewPosition); vec2 u1 = dFdx(vLuv), u2 = dFdy(vLuv); vec3 q1 = cross(p2, normal), q0 = cross(normal, p1); vec3 tt = q1 * u1.x + q0 * u2.x, bb = q1 * u1.y + q0 * u2.y; float dd = max(dot(tt, tt), dot(bb, bb)); if (dd > 0.) { dd = faceDirection / sqrt(dd); vec2 nn = bN.xy * 2. - 1.; nn.y = -nn.y; float nz = sqrt(max(.05, 1. - dot(nn, nn))); normal = normalize(tt * dd * nn.x + bb * dd * nn.y + normal * nz); } }`)
      .replace('#include <emissivemap_fragment>', 'if (nyala) totalEmissiveRadiance += vColor.rgb * (.06 + uMalam * 1.1);');
  };
  // kabut dihitung sebelum tone mapping supaya menyatu dengan langit
  const kabut = m => { const f = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { f?.call(m, s, r); s.fragmentShader = s.fragmentShader.replace('#include <fog_fragment>', '').replace('#include <tonemapping_fragment>', '#ifdef USE_FOG\nfloat kb = smoothstep(fogNear, fogFar, vFogDepth); gl_FragColor.rgb = mix(gl_FragColor.rgb, pow(fogColor, vec3(2.2)), kb);\n#endif\n#include <tonemapping_fragment>'); }; return m; };
  kabut(bahan); const jadi = {}, geo = nama => {
    if (jadi[nama]) return jadi[nama]; const a = data[nama], g = new T.BufferGeometry(), p = biner(a.p, Int16Array), c = biner(a.c, Uint8Array), w = new Uint16Array(c.length); for (let i = 0; i < c.length; i++) w[i] = LIN[c[i]];
    const pos = new Float32Array(p.length); for (let i = 0; i < p.length; i++) pos[i] = p[i] / 32767 * a.s; const uv = biner(a.u, Uint16Array), luv = new Float32Array(uv.length); for (let i = 0; i < uv.length; i++) luv[i] = uv[i] / 1024 + .0001;
    g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('normal', new T.BufferAttribute(biner(a.n, Int8Array), 3, true)); g.setAttribute('color', new T.BufferAttribute(w, 3, true)); g.setAttribute('luv', new T.BufferAttribute(luv, 2)); g.setAttribute('lap', new T.BufferAttribute(biner(a.b, Uint8Array), 1)); g.setIndex(new T.BufferAttribute(a.v > 65535 ? biner(a.i, Uint32Array) : biner(a.i, Uint16Array), 1)); delete data[nama]; return jadi[nama] = g;
  };
  // kendaraan: bahan 'cat' (lapis 14) dibuat putih di Blender lalu diwarnai di sini
  const cat = {}, tint = new T.Color(), warnai = (nama, warna) => {
    if (!warna) return geo(nama); const k = nama + warna; if (cat[k]) return cat[k]; const g = geo(nama), h = new T.BufferGeometry(), c = g.attributes.color.array.slice(), b = g.attributes.lap.array; tint.set(warna);
    for (let i = 0; i < b.length; i++) if (b[i] === 14) { c[i * 3] *= tint.r; c[i * 3 + 1] *= tint.g; c[i * 3 + 2] *= tint.b; } for (const q of ['position', 'normal', 'luv', 'lap']) h.setAttribute(q, g.attributes[q]); h.setAttribute('color', new T.BufferAttribute(c, 3, true)); h.setIndex(g.index); return cat[k] = h;
  };
  const satukan = l => { // beberapa bentuk [geometri, x, y, z, skala, balik] jadi satu supaya hemat gambar
    const nv = l.reduce((a, q) => a + q[0].attributes.position.count, 0), g = new T.BufferGeometry(), P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), C = new Uint16Array(nv * 3), U2 = new Float32Array(nv * 2), B = new Uint8Array(nv), I = []; let o = 0;
    for (const [q, x, y, z, s, b] of l) { const a = q.attributes, n = a.position.count, f = b ? -1 : 1; for (let i = 0; i < n; i++) { const j = (o + i) * 3; P[j] = a.position.getX(i) * s * f + x; P[j + 1] = a.position.getY(i) * s + y; P[j + 2] = a.position.getZ(i) * s * f + z; N[j] = a.normal.getX(i) * f; N[j + 1] = a.normal.getY(i); N[j + 2] = a.normal.getZ(i) * f; } C.set(a.color.array, o * 3); U2.set(a.luv.array, o * 2); B.set(a.lap.array, o); for (const i of q.index.array) I.push(i + o); o += n; }
    g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 3)); g.setAttribute('color', new T.BufferAttribute(C, 3, true)); g.setAttribute('luv', new T.BufferAttribute(U2, 2)); g.setAttribute('lap', new T.BufferAttribute(B, 1)); g.setIndex(I); return g;
  };
  const RD = Object.fromEntries(Object.entries(data).filter(([, a]) => a.r || a.m).map(([n, a]) => [n, a.m ? [[0, -.62], [0, .62]] : a.r])), JR = Object.fromEntries(Object.entries(data).map(([n, a]) => [n, a.rr || .303])), utuh = {};
  const kendaraan = (nama, warna, jalan = false) => { // jalan: roda terpisah supaya bisa berputar
    const motor = nama === 'bebek' || nama === 'duatak' || nama === 'sport', r = JR[nama], g = warnai(nama, warna), m = new T.Mesh(g, bahan), rg = geo(motor ? 'rodam' : 'roda'), s = motor ? 1 : r / .3; m.castShadow = m.receiveShadow = true;
    if (jalan) { const roda = RD[nama].map(([x, z]) => { const w = new T.Mesh(rg, bahan); w.position.set(x, r, z); w.scale.setScalar(s); w.rotation.y = x < 0 ? Math.PI : 0; w.castShadow = true; m.add(w); return w; }), dulu = new T.Vector3(NaN), kini = new T.Vector3(), maju = new T.Vector3();
      m.onBeforeRender = () => { kini.setFromMatrixPosition(m.matrixWorld); maju.setFromMatrixColumn(m.matrixWorld, 2); const l = dulu.sub(kini).negate().dot(maju); dulu.copy(kini); if (Math.abs(l) < 2) for (const w of roda) w.rotation.x += (w.rotation.y ? -l : l) / r; }; } // roda berputar sejauh kendaraan bergerak
    else m.geometry = utuh[nama + warna] ||= satukan([[g, 0, 0, 0, 1, false], ...RD[nama].map(([x, z]) => [rg, x, r, z, s, x < 0])]); return m;
  };
  const aset = (nama, warna) => { if (warna) { const m = new T.Mesh(warnai(nama, warna), bahan); m.castShadow = m.receiveShadow = true; return m; } const m = new T.Mesh(geo(nama), bahan); m.castShadow = m.receiveShadow = true; return m; };
  // benda jalan: satu bahan dan satu lembar tekstur untuk semua. daftar = [nama, x, y, z, putar, skala, rebah]
  const [bd, bdW, bdN, ...LG] = await tambahan, bahanBenda = new T.MeshStandardMaterial({ map: bdW, normalMap: bdN, roughness: 1, metalness: 0 });
  bahanBenda.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <roughnessmap_fragment>', 'vec3 bN = texture2D(normalMap, vNormalMapUv).xyz; float roughnessFactor = clamp(bN.b, .12, 1.);').replace('#include <normal_fragment_maps>', T.ShaderChunk.normal_fragment_maps.replace('vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;', 'vec3 mapN = vec3(bN.x * 2. - 1., 1. - bN.y * 2., 0.); mapN.z = sqrt(max(.05, 1. - dot(mapN.xy, mapN.xy)));')); }; kabut(bahanBenda);
  for (const n in bd) { const a = bd[n]; bd[n] = { p: biner(a.p, Int16Array), n: biner(a.n, Int8Array), u: biner(a.u, Uint16Array), i: biner(a.i, Uint16Array), s: a.s / 32767 }; }
  const benda = daftar => {
    const nv = daftar.reduce((q, l) => q + bd[l[0]].p.length / 3, 0), P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), V = new Uint16Array(nv * 2), I = [], m = new T.Matrix4(), v = new T.Vector3(), e = new T.Euler(); let o = 0;
    for (const [n, x, y, z, ry = 0, s = 1, rx = 0] of daftar) { const a = bd[n], c = a.p.length / 3; m.makeRotationFromEuler(e.set(rx, ry, 0, 'YXZ')); for (let i = 0; i < c; i++) { v.fromArray(a.p, i * 3).multiplyScalar(a.s * s).applyMatrix4(m); v.x += x; v.y += y; v.z += z; v.toArray(P, (o + i) * 3); v.fromArray(a.n, i * 3).applyMatrix4(m).normalize().toArray(N, (o + i) * 3); } V.set(a.u, o * 2); for (const i of a.i) I.push(i + o); o += c; }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 3)); g.setAttribute('uv', new T.BufferAttribute(V, 2, true)); g.setIndex(I); const k = new T.Mesh(g, bahanBenda); k.castShadow = k.receiveShadow = true; return k;
  };
  // langit: foto HDRI yang berganti mengikuti jam (warna disimpan sebagai akar(L/4), matahari di tengah gambar dan diputar mengikuti arah cahaya)
  const uL = { tA: { value: LG[1] }, tB: { value: LG[1] }, campur: { value: 0 }, kuat: { value: new T.Vector2(1, 1) }, kaki: { value: new T.Color() }, putar: { value: 0 }, malam: { value: 0 } };
  const CAKRA = ['#d9c3ad', '#c3d0de', '#b98f7d', '#1c2436'].map(c => new T.Color(c)), KUAT = [1.15, 1.2, 1.25, .055], JAM = [[0, 0], [.1, 0], [.26, 1], [.5, 1], [.61, 2], [.67, 2], [.75, 3], [.92, 3], [1, 0]];
  const kubah = new T.Mesh(new T.SphereGeometry(150, 32, 20), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: uL, vertexShader: 'varying vec3 a; void main() { a = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `varying vec3 a; uniform sampler2D tA, tB; uniform vec2 kuat; uniform vec3 kaki; uniform float campur, putar, malam;
    float h(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
    void main() { vec3 d = normalize(a); float y = max(d.y, 0.); vec2 u = vec2((atan(d.x, d.z) - putar) / 6.2831853 + .5, asin(y) / 1.5707963); vec3 p = texture2D(tA, u).rgb, q = texture2D(tB, u).rgb, c = mix(p * p * 4. * kuat.x, q * q * 4. * kuat.y, campur); vec2 g = floor(d.xz / (d.y + .3) * 230.); c += step(.9975, h(g)) * malam * step(.05, d.y) * .5; c = mix(c, kaki, smoothstep(.17, .015, d.y)); gl_FragColor = vec4(c, 1.); \n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n }` }));
  kubah.frustumCulled = false; kubah.renderOrder = -1;
  { const s = new T.Scene(), g = new T.Mesh(new T.SphereGeometry(10, 24, 16), new T.ShaderMaterial({ side: T.BackSide, vertexShader: 'varying vec3 a; void main() { a = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec3 a; void main() { float y = normalize(a).y; vec3 c = y > 0. ? mix(vec3(.95, .93, .86), vec3(.34, .52, .82), pow(y, .5)) : mix(vec3(.5, .43, .34), vec3(.2, .16, .12), min(1., -y * 2.)); gl_FragColor = vec4(c, 1.); }' })); s.add(g); const p = new T.PMREMGenerator(ren); scene.environment = p.fromScene(s, .02).texture; p.dispose(); g.geometry.dispose(); g.material.dispose(); }
  ren.toneMapping = T.ACESFilmicToneMapping; ren.toneMappingExposure = 1.12; ren.shadowMap.type = T.PCFSoftShadowMap; scene.add(kubah);
  // dipanggil sesudah sky(): N = kadar malam, dalam = pemain di dalam ruangan, h = jam 0..1
  const langit = (N, dalam, cam, sun, hemi, h) => {
    U.uMalam.value = dalam ? .6 : N; kubah.visible = !dalam; kubah.position.copy(cam.position); uL.malam.value = N;
    const i = Math.max(1, JAM.findIndex(q => q[0] >= h)), [t0, a] = JAM[i - 1], [t1, b] = JAM[i], c = (h - t0) / (t1 - t0), x = sun.position.x - sun.target.position.x, z = sun.position.z - sun.target.position.z;
    uL.tA.value = LG[a]; uL.tB.value = LG[b]; uL.campur.value = c; uL.kuat.value.set(KUAT[a], KUAT[b]); uL.putar.value = Math.atan2(x, z); uL.kaki.value.copy(CAKRA[a]).lerp(CAKRA[b], c); scene.fog.color.copy(uL.kaki.value);
    scene.environmentIntensity = dalam ? .3 : .62 - N * .5; hemi.intensity *= dalam ? .62 : .42; sun.intensity *= dalam ? 1 : 1.55 - N * .5;
  };
  const orang = await muatOrang({ kabut, bahan }); maju();
  return { kabut, bahan, aset, benda, kendaraan, orang, langit, LAP, isi: buatDalam(scene, kecil) };
}
