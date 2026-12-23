// Tampilan realistis: bahan bersama (susunan tekstur), aset buatan Blender, langit, dan cahaya. Tampilan ringan tidak memuat berkas ini.
import * as T from './three.module.min.js?v=003aaff7fd';
import { muatOrang } from './orang.js?v=003aaff7fd';
const LAP = ['polos', 'tembok', 'semen', 'kayu', 'genteng', 'seng', 'aspal', 'paving', 'tanah', 'rumput', 'kain', 'logam', 'air', 'kaca', 'cat', 'krom', 'rambut'];
const LIN = Uint16Array.from({ length: 256 }, (_, i) => { const v = i / 255; return Math.round((v < .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4) * 65535); });
const biner = (s, K) => new K(Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer);
export async function muatNyata(ren, scene, kecil, lapor = () => { }) {
  const n = kecil ? 512 : 1024; let sudah = 0; const jumlah = LAP.length * 2 + 2, maju = v => { lapor(++sudah / jumlah); return v; };
  const susun = async q => {
    const d = new Uint8Array(n * n * 4 * LAP.length);
    await Promise.all(LAP.map(async (l, i) => { const j = await fetch(`./bahan/${l}-${q}.webp`); if (!j.ok) throw j.status; const im = await createImageBitmap(await j.blob(), { colorSpaceConversion: 'none' }); const c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, n, n); im.close(); d.set(x.getImageData(0, 0, n, n).data, i * n * n * 4); maju(); }));
    const t = new T.DataArrayTexture(d, n, n, LAP.length); t.wrapS = t.wrapT = T.RepeatWrapping; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.generateMipmaps = true; t.anisotropy = kecil ? 2 : 8; if (q === 'w') t.colorSpace = T.SRGBColorSpace; t.needsUpdate = true; return t;
  };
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
  // langit: gradasi mengikuti jam, awan bergerak, bintang di malam hari
  const uL = { bawah: { value: new T.Color() }, atas: { value: new T.Color() }, awan: { value: new T.Color() }, arah: { value: new T.Vector3(0, 1, 0) }, malam: { value: 0 }, w: { value: 0 } };
  const kubah = new T.Mesh(new T.SphereGeometry(150, 32, 20), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: uL, vertexShader: 'varying vec3 a; void main() { a = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `varying vec3 a; uniform vec3 bawah, atas, awan, arah; uniform float malam, w;
    float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.), f.x), f.y); } float b(vec2 p) { float s = 0., k = .5; for (int i = 0; i < 5; i++) { s += n(p) * k; p = p * 2.03 + 7.; k *= .5; } return s; }
    void main() { vec3 d = normalize(a); float y = max(d.y, 0.); vec3 c = mix(bawah, atas, smoothstep(.03, .75, y)); float m = max(dot(d, normalize(arah)), 0.); c += awan * (pow(m, 900.) * 5. + pow(m, 12.) * .16) * (1. - malam * .85); vec2 q = d.xz / (d.y + .22) * 1.5 + w * .006; float t = smoothstep(.47, .78, b(q)) * smoothstep(.06, .32, d.y); c = mix(c, mix(awan * .72, awan, smoothstep(.4, .75, b(q + .12))) * (1. - malam * .8), t * .8); vec2 g = floor(d.xz / (d.y + .3) * 230.); c += step(.9975, h(g)) * malam * step(.05, d.y) * (1. - t) * .7; gl_FragColor = vec4(c, 1.); \n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n }` }));
  kubah.frustumCulled = false; kubah.renderOrder = -1;
  { const s = new T.Scene(), g = new T.Mesh(new T.SphereGeometry(10, 24, 16), new T.ShaderMaterial({ side: T.BackSide, vertexShader: 'varying vec3 a; void main() { a = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec3 a; void main() { float y = normalize(a).y; vec3 c = y > 0. ? mix(vec3(.95, .93, .86), vec3(.34, .52, .82), pow(y, .5)) : mix(vec3(.5, .43, .34), vec3(.2, .16, .12), min(1., -y * 2.)); gl_FragColor = vec4(c, 1.); }' })); s.add(g); const p = new T.PMREMGenerator(ren); scene.environment = p.fromScene(s, .02).texture; p.dispose(); g.geometry.dispose(); g.material.dispose(); }
  ren.toneMapping = T.ACESFilmicToneMapping; ren.toneMappingExposure = 1.12; ren.shadowMap.type = T.PCFSoftShadowMap; scene.add(kubah);
  const putih = new T.Color('#fff'), tua = new T.Color('#3f7fc4'), gelap = new T.Color('#070c1c');
  // dipanggil sesudah sky(): N = kadar malam, dalam = pemain di dalam ruangan
  const langit = (N, dalam, cam, sun, hemi) => {
    U.uMalam.value = dalam ? .6 : N; kubah.visible = !dalam; kubah.position.copy(cam.position); uL.malam.value = N; uL.w.value = performance.now() / 1000; uL.arah.value.copy(sun.position).sub(sun.target.position);
    uL.bawah.value.copy(scene.background).lerp(putih, .55 * (1 - N)); uL.atas.value.copy(scene.background).lerp(tua, .75).lerp(gelap, N); uL.awan.value.copy(sun.color).lerp(putih, .45); scene.fog.color.copy(uL.bawah.value);
    scene.environmentIntensity = dalam ? .3 : .62 - N * .5; hemi.intensity *= dalam ? .62 : .42; sun.intensity *= dalam ? 1 : 1.55 - N * .5;
  };
  const orang = await muatOrang({ kabut, bahan }); maju();
  return { kabut, bahan, aset, kendaraan, orang, langit, LAP };
}
