// Karakter low-poly bersendi dan animasinya. Arah depan = +z.
import * as T from './three.module.min.js?v=003aaff7fd';
import { Kit, box, cyl, ball, NY } from './kit.js?v=003aaff7fd';
const part = f => { const k = new Kit(); f(k); return k.mesh(); };
export const SKIN = ['#8d5a3b', '#a56b45', '#b97d55', '#7a4a30'];
export function makeChar(o = {}) {
  const c = { skin: SKIN[1], shirt: '#d7261e', pants: '#2c3e55', hair: '#17130f', hat: '', ...o };
  if (NY?.orang) return { ...NY.orang(c), ph: Math.random() * 6, act: '', at: 0, speed: 0, guard: false, base: '' };
  const g = new T.Group(), b = new T.Group(); g.add(b);
  const J = (parent, x, y, z, f) => { const m = part(f); m.position.set(x, y, z); parent.add(m); return m; };
  const torso = J(b, 0, .92, 0, k => {
    k.add(cyl(.29, .22, .58, 8), c.shirt, 0, .3, 0, 0, 0, 0, 1, 1, .62);
    k.add(box(.4, .16, .27), c.pants, 0, -.01, 0); k.add(box(.42, .05, .28), '#15110d', 0, .06, 0);
    k.add(cyl(.075, .09, .12, 6), c.skin, 0, .63, 0);
    if (c.stripe) for (const y of [.18, .32, .46]) k.add(cyl(.225 + y * .125, .22 + y * .12, .05, 8), c.stripe, 0, y, 0, 0, 0, 0, 1.03, 1, .64);
    if (c.motif) for (let i = 0; i < 26; i++) { const y = .06 + (i % 6) * .092, a = i * 2.4, r = .215 + y * .125; k.add(box(.055, .055, .02), c.motif[i % c.motif.length], Math.sin(a) * r, y, Math.cos(a) * r * .63, 0, Math.atan2(Math.sin(a) * .62, Math.cos(a)), .78); }
    if (c.jaket) { k.add(cyl(.305, .245, .56, 12), c.jaket, 0, .3, -.018, 0, 0, 0, 1, 1, .64); for (const y of [.1, .24, .38, .5]) k.add(box(.1 + y * .08, .15, .03), c.shirt, 0, y, .148 + y * .062, -.12); for (const s of [-1, 1]) k.add(box(.055, .3, .03), c.jaket, s * (.09), .43, .188, -.12, 0, s * -.28); }
    if (c.kerah || c.jaket) for (const s of [-1, 1]) k.add(box(.11, .055, .05), c.kerah || c.jaket, s * .075, .585, .11, .3, 0, s * -.5);
    if (c.kancing) for (let i = 0; i < 5; i++) k.add(box(.022, .022, .02), c.kancing, 0, .1 + i * .1, .15 + i * .011);
    if (c.dasi) { k.add(box(.055, .3, .02), c.dasi, 0, .37, .192, -.12); k.add(box(.065, .05, .035), c.dasi, 0, .54, .19); }
    if (c.syal) { k.add(cyl(.125, .15, .11, 10), c.syal, 0, .61, .01); k.add(box(.09, .3, .035), c.syal, .08, .46, .2, -.12); }
    if (c.kalung) { for (let i = 0; i < 15; i++) { const a = (i / 14 - .5) * 3.6; k.add(ball(.02, 0), c.kalung, Math.sin(a) * .135, .575 - Math.max(0, Math.cos(a)) * .15, .06 + Math.cos(a) * .125); } if (c.liontin) k.add(cyl(.05, .05, .02, 10), c.kalung, 0, .4, .2, Math.PI / 2); }
    if (c.ransel) { k.add(box(.36, .44, .17), c.ransel, 0, .32, -.25); k.add(box(.27, .19, .07), '#ffd21f', 0, .22, -.35); for (const s of [-1, 1]) k.add(box(.05, .44, .03), c.ransel, s * .16, .36, .175, -.12); }
    if (c.pinggang) { k.add(cyl(.245, .245, .05, 10), '#1d1f24', 0, .09, 0, 0, 0, 0, 1, 1, .68); k.add(box(.22, .13, .09), c.pinggang, .04, .08, .19); }
    if (c.jubah) { k.add(box(.6, .1, .3), c.jubah, 0, .55, -.05); k.add(box(.58, 1.12, .035), c.jubah, 0, -.02, -.25, .1); k.add(box(.6, .07, .045), '#ffd21f', 0, -.55, -.31, .1); }
    if (c.apron) k.add(box(.36, .6, .03), c.apron, 0, .12, .18);
    if (c.belly && !c.apron) k.add(ball(.25), c.shirt, 0, .18, .08);
    if (c.sarung) { k.add(box(.09, .62, .36), c.sarung, 0, .3, 0, 0, 0, .75); }
  });
  const head = J(torso, 0, .69, 0, k => {
    k.add(ball(.19, 2), c.skin, 0, .13, 0, 0, 0, 0, 1, 1.12, 1);
    k.add(box(.05, .06, .06), c.skin, 0, .1, .19);
    for (const s of [-1, 1]) { k.add(box(.045, .05, .02), '#fff', s * .075, .16, .172); k.add(box(.026, .042, .02), '#111', s * .072, .158, .181); k.add(box(.075, .018, .02), c.hair, s * .077, .21, .172, 0, 0, s * (c.mean ? .35 : -.1)); k.add(ball(.045, 0), c.skin, s * .19, .12, 0); }
    k.add(box(.08, .016, .02), '#5b2a22', 0, .03, .175);
    if (c.kumis) k.add(box(.15, .035, .03), c.hair, 0, .058, .18);
    if (c.scar) k.add(box(.014, .15, .015), '#e8a48f', .1, .12, .172, 0, .3, .3);
    if (c.hat !== 'botak') k.add(ball(.205, 2), c.hair, 0, .2, -.035, 0, 0, 0, 1, .82, 1);
    if (c.long) { k.add(box(.34, .36, .12), c.hair, 0, .02, -.14); }
    if (c.bun) k.add(ball(.1), c.hair, 0, .3, -.17);
    if (c.hat === 'topi') { k.add(cyl(.19, .215, .13, 10), c.hatc || '#1667b7', 0, .3, 0); k.add(box(.26, .025, .2), c.hatc || '#1667b7', 0, .25, .24); }
    if (c.hat === 'peci') k.add(cyl(.19, .205, .16, 10), '#15151a', 0, .32, 0);
    if (c.hat === 'ikat') k.add(cyl(.212, .212, .06, 10), c.hatc || '#d7261e', 0, .24, 0);
    if (c.hat === 'caping') k.add(cyl(.02, .42, .22, 12), '#d9b36a', 0, .36, 0);
    if (c.kaca) { const [b, l] = c.kaca; for (const s of [-1, 1]) { if (c.bulat) { k.add(cyl(.062, .062, .015, 12), b, s * .078, .16, .19, Math.PI / 2); k.add(cyl(.048, .048, .02, 12), l, s * .078, .16, .193, Math.PI / 2); } else { k.add(box(.125, .082, .015), b, s * .075, .157, .19); k.add(box(.102, .06, .02), l, s * .075, .157, .192); } k.add(box(.015, .018, .2), b, s * .185, .17, .09, 0, s * .12); } k.add(box(.05, .016, .02), b, 0, .17, .195); }
    if (c.masker) { k.add(cyl(.186, .165, .13, 12), c.masker, 0, .055, .025); if (c.bandana) k.add(cyl(.15, .01, .15, 4), c.masker, 0, -.07, .09, 0, 0, 0, 1, 1, .7); }
    if (c.hat === 'balik') { k.add(cyl(.17, .22, .15, 12), c.hatc, 0, .3, -.01); k.add(box(.26, .025, .2), c.hatc, 0, .25, -.26); }
    if (c.hat === 'kupluk') { k.add(ball(.225, 2), c.hatc, 0, .24, -.02, 0, 0, 0, 1, .95, 1); k.add(cyl(.228, .228, .08, 12), '#fff3dd', 0, .235, -.01); k.add(ball(.065, 1), '#fff3dd', 0, .48, -.02); }
    if (c.hat === 'bundar') { k.add(cyl(.36, .38, .03, 16), c.hatc, 0, .27, 0); k.add(cyl(.17, .215, .17, 14), c.hatc, 0, .35, 0); k.add(cyl(.21, .22, .05, 14), '#d7261e', 0, .3, 0); }
    if (c.hat === 'blangkon') { k.add(ball(.22, 2), c.hatc, 0, .23, -.02, 0, 0, 0, 1, .85, 1); k.add(cyl(.222, .222, .06, 12), '#e0a94e', 0, .24, -.01); k.add(ball(.07, 1), c.hatc, 0, .2, -.24); }
    if (c.hat === 'koboi') { k.add(cyl(.38, .36, .03, 16), c.hatc, 0, .28, 0, 0, 0, 0, 1, 1, .86); for (const s of [-1, 1]) k.add(box(.1, .03, .44), c.hatc, s * .37, .315, 0, 0, 0, s * .55); k.add(cyl(.15, .215, .22, 12), c.hatc, 0, .39, 0); k.add(cyl(.213, .218, .04, 12), '#1d1f24', 0, .31, 0); }
    if (c.hat === 'helm') { k.add(ball(.265, 2), c.hatc, 0, .15, -.03, 0, 0, 0, 1, 1.08, 1); k.add(box(.33, .14, .1), '#14181d', 0, .165, .2); k.add(box(.09, .07, .02), '#8fd8ff', -.09, .19, .255); k.add(box(.07, .06, .5), '#fff', 0, .41, -.03, 0, 0, 0, 1, .5, .8); }
    if (c.hat === 'mahkota') { k.add(cyl(.215, .2, .1, 12), c.hatc, 0, .31, 0); for (let i = 0; i < 6; i++) { const a = i * 1.047; k.add(cyl(0, .055, .13, 4), c.hatc, Math.sin(a) * .19, .42, Math.cos(a) * .19); k.add(ball(.026, 0), ['#d7261e', '#1667b7', '#0a7a3d'][i % 3], Math.sin(a) * .215, .31, Math.cos(a) * .215); } }
    if (c.hat === 'hijab') { k.add(ball(.235, 2), c.hatc || '#0a7a3d', 0, .15, -.045, 0, 0, 0, 1, 1.12, .96); k.add(cyl(.18, .31, .26, 10), c.hatc || '#0a7a3d', 0, -.08, 0, 0, 0, 0, 1, 1, .75); }
  });
  const arm = s => {
    const u = J(torso, s * .33, .52, 0, k => { const kain = c.jaket || c.shirt; k.add(cyl(c.jaket ? .092 : .085, .07, .2, 6), kain, 0, -.07, 0); k.add(cyl(.055, .05, .16, 6), c.sleeve || c.jaket ? kain : c.skin, 0, -.22, 0); if (c.tato && s > 0) k.add(cyl(.058, .056, .05, 6), '#26433f', 0, -.21, 0); });
    const f = J(u, 0, -.29, 0, k => { k.add(cyl(.052, .042, .26, 6), c.sleeve || c.jaket ? c.jaket || c.shirt : c.skin, 0, -.12, 0); k.add(ball(c.glove && !c.gkecil ? .095 : c.glove ? .07 : .062), c.glove || c.skin, 0, -.28, 0); if (c.jam && s > 0) { k.add(cyl(.053, .053, .035, 8), '#1d1f24', 0, -.2, 0); k.add(cyl(.032, .032, .03, 8), c.jam, .052, -.2, 0, 0, 0, Math.PI / 2); } });
    return [u, f];
  };
  const leg = s => {
    const u = J(b, s * .115, .92, 0, k => { k.add(cyl(.105, .08, .44, 6), c.pants, 0, -.21, 0); if (c.lis) k.add(box(.02, .42, .05), c.lis, s * .092, -.21, 0, 0, 0, s * -.055); if (c.belang) for (let i = 0; i < 7; i++) k.add(box(.08, .07, .02), c.belang[i % 2], Math.sin(i * 2.2) * .088, -.06 - i * .05, Math.cos(i * 2.2) * .088, 0, i * 2.2, i); if (c.sobek) k.add(box(.08, .045, .02), c.skin, 0, -.36, .082); });
    const f = J(u, 0, -.43, 0, k => { k.add(cyl(.078, .06, .4, 6), c.shorts ? c.skin : c.pants, 0, -.19, 0); if (c.lis && !c.shorts) k.add(box(.018, .38, .045), c.lis, s * .07, -.19, 0, 0, 0, s * -.045); if (c.belang) for (let i = 0; i < 6; i++) k.add(box(.07, .06, .02), c.belang[i % 2], Math.sin(i * 2.2 + 1) * .066, -.05 - i * .055, Math.cos(i * 2.2 + 1) * .066, 0, i * 2.2 + 1, i);
      if (c.jepit) { k.add(box(.105, .05, .24), c.skin, 0, -.425, .05); k.add(box(.125, .025, .28), c.jepit, 0, -.46, .05); for (const q of [-1, 1]) k.add(box(.015, .015, .12), c.jepit, q * .028, -.395, .1, 0, q * -.4); } else k.add(box(.12, c.sol ? .065 : .08, .27), c.shoe || '#2b1d14', 0, c.sol ? -.42 : -.43, .05); if (c.sol && !c.jepit) k.add(box(.13, .03, .285), c.sol, 0, -.46, .05); if (c.bot) k.add(cyl(.078, .075, .17, 8), c.shoe, 0, -.32, 0); });
    return [u, f];
  };
  const [al, fl] = arm(1), [ar, fr] = arm(-1), [ll, sl] = leg(1), [lr, sr] = leg(-1);
  g.scale.setScalar(c.scale || 1);
  return { g, b, torso, head, al, fl, ar, fr, ll, sl, lr, sr, ph: Math.random() * 6, act: '', at: 0, speed: 0, guard: false, base: '' };
}
export const pegang = (c, m) => { if (c.genggam) m.position.copy(c.genggam).y += .28; c.fr.add(m); }; // senjata di genggaman tangan kanan
export function play(c, act) { c.act = act; c.at = 0; }
// ---- animasi: klip Quaternius yang sudah dipindahkan ke sendi kita, ditambah beberapa pose buatan ----
// Paha dan betis hanya boleh mengayun, tanpa puntiran. Puntiran dari klip asli kadang melompat setengah putaran, lalu betis ikut terlempar ke atas.
const TURUN = new T.Vector3(0, -1, 0), arah = new T.Vector3(), s1 = new T.Quaternion(), s2 = new T.Quaternion(), s3 = new T.Quaternion();
function luruskan(f, n) { for (let i = 0; i < n; i++) for (const m of [7, 9]) { const o = i * 47 + 3 + m * 4; s1.fromArray(f, o).normalize(); s2.fromArray(f, o + 4).normalize().premultiply(s1); s3.setFromUnitVectors(TURUN, arah.copy(TURUN).applyQuaternion(s1)); arah.copy(TURUN).applyQuaternion(s2).applyQuaternion(s1.copy(s3).invert()); s1.setFromUnitVectors(TURUN, arah); s3.toArray(f, o); s1.toArray(f, o + 4); } }
let A = null; export const setAnim = a => { A = a; for (const k in A) { A[k].f = Float32Array.from(A[k].f); luruskan(A[k].f, A[k].n); } };
const Q = Array.from({ length: 11 }, () => new T.Quaternion()), U = Array.from({ length: 11 }, () => new T.Quaternion()), q1 = new T.Quaternion(), P = new T.Vector3(), eu = new T.Euler();
const JOINT = ['b', 'torso', 'head', 'al', 'fl', 'ar', 'fr', 'll', 'sl', 'lr', 'sr'], ARMS = [1, 3, 4, 5, 6];
function sample(name, t, loop, q = Q, p = P) {
  const a = A[name], n = a.n, u = t * 20, i = loop ? Math.floor(u) % n : Math.min(n - 1, Math.floor(u)), j = loop ? (i + 1) % n : Math.min(n - 1, i + 1), k = loop || i < n - 1 ? u % 1 : 0, f = a.f, I = i * 47, K = j * 47;
  if (p) p.set(f[I] + (f[K] - f[I]) * k, f[I + 1] + (f[K + 1] - f[I + 1]) * k, f[I + 2] + (f[K + 2] - f[I + 2]) * k);
  for (let m = 0; m < 11; m++) { const o = 3 + m * 4; q[m].set(f[I + o], f[I + o + 1], f[I + o + 2], f[I + o + 3]).slerp(q1.set(f[K + o], f[K + o + 1], f[K + o + 2], f[K + o + 3]), k); }
}
const bend = (i, x, y = 0, z = 0) => Q[i].setFromEuler(eu.set(x, y, z));
const rapat = (q, k) => { arah.copy(TURUN).applyQuaternion(q); arah.x *= k; q.setFromUnitVectors(TURUN, arah.normalize()); };
export function animate(c, dt) {
  c.at += dt; const sp = c.speed, a = c.act; let k = 14;
  const [clip, pace] = sp <= .1 ? [c.guard ? 'siap' : c.base || 'diam', 1] : sp < 2.2 ? ['jalan', sp / 1.35] : sp < 4 ? ['lari', sp / 3.2] : ['kencang', sp / 5.6];
  c.ph += dt * pace; if (clip === 'siap') { sample('siap', 9, false); Q[1].multiply(q1.setFromEuler(eu.set(Math.sin(c.ph * 5) * .03, 0, 0))); } else sample(clip, c.ph, true);
  if (c.guard && sp > .1) { sample('siap', 9, false, U, null); for (const i of ARMS) Q[i].copy(U[i]); }
  const upper = (n, t) => { sample(n, t, false, U, sp > .1 ? null : P); for (let i = 0; i < 11; i++) if (sp <= .1 || ARMS.includes(i)) Q[i].copy(U[i]); k = 32; };
  if (a === 'p1') { upper('cross', .08 + c.at * 2.5); if (c.at > .36) c.act = ''; } else if (a === 'p2') { upper('jab', .06 + c.at * 2.3); if (c.at > .33) c.act = ''; }
  else if (a === 'hit') { upper('kena', c.at); if (c.at > .32) c.act = ''; }
  else if (a === 'ko') { sample('jatuh', c.at * 1.5, false); k = 20; }
  else if (a === 'dodge') { sample('guling', c.at * 3.1, false); k = 30; if (c.at > .46) c.act = ''; }
  else if (a === 'pick') sample('pungut', c.at * 1.3, true); else if (a === 'sit') sample('duduk', c.at, true);
  else if (a === 'block') { bend(3, -1.5, 0, -.35); bend(4, -2); bend(5, -1.5, 0, .35); bend(6, -2); bend(1, .2); k = 22; }
  else if (a === 'wind') { bend(5, .75); bend(6, -1.8); bend(1, .05, -.55); k = 12; }
  else if (a === 'grab') { bend(5, -1.3); bend(6, -.25); bend(1, .25); }
  else if (a === 'ride') { sample('diam', 0, true); P.set(0, -.06, -.28); bend(1, .28); bend(2, -.2); bend(3, -.95, 0, .12); bend(4, -.35); bend(5, -.95, 0, -.12); bend(6, -.35); bend(7, -1.25, 0, .16); bend(8, 1.35); bend(9, -1.25, 0, -.16); bend(10, 1.35); k = 20; }
  else if (a === 'wave') { bend(5, -2.7, 0, .2 + Math.sin(c.at * 9) * .3); bend(6, -.4); }
  else if (a === 'push') { const d = .5 + .5 * Math.sin(c.at * 6); for (let i = 1; i < 11; i++) Q[i].identity(); bend(0, 1.42); P.set(0, .1 + d * .16, -.8); bend(3, -1.5 + (1 - d) * .9); bend(4, -(1 - d) * 1.5); bend(5, -1.5 + (1 - d) * .9); bend(6, -(1 - d) * 1.5); bend(2, -.6); }
  if (c.kulit && a !== 'ko' && a !== 'dodge' && a !== 'push') for (const i of [7, 8, 9, 10]) rapat(Q[i], a === 'ride' ? 1 : .45); // tubuh realistis berdiri lebih rapat
  const t = Math.min(1, k * dt); c.b.position.lerp(P, t); for (let i = 0; i < 11; i++) c[JOINT[i]].quaternion.slerp(Q[i], t);
}
