// مجسّماتٌ ثلاثيةُ الأبعاد للأول المتوسط — مطابقةٌ لأشكالِ الكتاب (الروافع ص٦٦، العجلة والمحور ص٦٧، حالات المادة ص٨٧،
// نظائر الهيدروجين ص١١٤، الماء وفوق أكسيد الهيدروجين ص١١٧، بلورة الهاليت ص١٣٨، دورة الصخر ص١٥٠، مقطع التربة ص١٨٣)
// + إعادة تسمية مجسّمات (طبقات الأرض، الصفائح، البركان) بمصطلحات كتاب الأول المتوسط.
import { THREE, mat, glass, mesh, tube, anchor, V, arrowTube, noiseTexture, strataTexture, fbm3, lerp, clamp } from './kit.js';
import { txt } from './models6a.js';
import { layersModel, platesModel, volcanoModel } from './models4.js';

const AR = s => String(s).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]).replace(/\./g, '٫');
const phys = (color, o = {}) => new THREE.MeshPhysicalMaterial(Object.assign({ color, roughness: .35, clearcoat: .55, clearcoatRoughness: .25 }, o));
const ball = (r, m, p) => mesh(new THREE.SphereGeometry(r, 28, 18), m, p);
function stick(a, b, r, m) { const d = b.clone().sub(a), L = d.length(); const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 14), m); c.position.copy(a).add(d.multiplyScalar(.5)); c.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); return c; }
function arrow(from, to, color, r = .07) { return arrowTube([from, to], r, color, .32); }

/* ═════════ الروافع الثلاثة (الشكل ٢١ ص ٦٦) ═════════ */
export function leverModel(api) {
  const root = new THREE.Group();
  const wood = mat('#3d7fb9', { roughness: .45 }), fulM = phys('#8a3aa8'), loadM = mat('#c98a4a', { roughness: .8, map: noiseTexture('#c98a4a', '#a8703a', 1400, 128, 128, 3) });
  const base = mesh(new THREE.BoxGeometry(11, .25, 4), mat('#e9e4da', { roughness: .9 }), [0, -1.4, 0]); root.add(base);
  const pivot = new THREE.Group(); root.add(pivot);
  const bar = mesh(new THREE.BoxGeometry(8.4, .22, 1.1), wood, [0, 0, 0]); pivot.add(bar);
  const ful = mesh(new THREE.ConeGeometry(.55, 1.15, 3), fulM, [0, -.75, 0]); ful.rotation.y = Math.PI / 6; root.add(ful);
  const load = mesh(new THREE.BoxGeometry(1.1, 1, 1), loadM); pivot.add(load);
  const eff = new THREE.Group(); pivot.add(eff); const effA = new THREE.Object3D(); pivot.add(effA); const out = new THREE.Group(); pivot.add(out);
  const lE = txt('القوة المبذولة', .38, '#fff', 'rgba(200,64,44,.92)'), lO = txt('القوة الناتجة', .38, '#fff', 'rgba(30,110,60,.92)'), lF = txt('نقطة الارتكاز', .36, '#fff', 'rgba(120,50,150,.92)');
  root.add(lE, lO, lF);
  const T = [ // [ارتكاز, حمل(ناتجة), مبذولة]
    { f: 0, l: -3.4, e: 3.6, name: 'النوع الأول', ex: 'نقطةُ الارتكازِ بين القوةِ المبذولةِ والقوةِ الناتجة — كالمفكِّ الذي يرفعُ غطاءَ العلبة. يُستعمَلُ عادةً لزيادةِ القوة.' },
    { f: -3.9, l: -1.4, e: 3.7, name: 'النوع الثاني', ex: 'القوةُ الناتجةُ (الحمل) بين القوةِ المبذولةِ ونقطةِ الارتكاز — كعربةِ اليد؛ القوةُ الناتجةُ دائمًا أكبرُ من المبذولة.' },
    { f: -3.9, l: 3.7, e: -.6, name: 'النوع الثالث', ex: 'القوةُ المبذولةُ بين نقطةِ الارتكازِ والقوةِ الناتجة — كالملقط؛ الفائدةُ الآليةُ أقلُّ من واحد، ويزيدُ المسافةَ التي تؤثّرُ خلالَها القوة.' }];
  let k = 0, t = 0;
  function set(i) {
    k = i; const c = T[i]; ful.position.x = c.f; pivot.position.set(c.f, 0, 0); bar.position.x = -c.f; load.position.set(c.l - c.f, .62, 0);
    eff.clear(); out.clear(); effA.position.set(c.e - c.f, i === 1 ? 1 : 1.3, 0);
    eff.add(arrow(V(c.e - c.f, i === 1 ? -.1 : 2.2, 0), V(c.e - c.f, i === 1 ? 2.1 : .3, 0), '#e0402a', .09));
    out.add(arrow(V(c.l - c.f, 1.25, .75), V(c.l - c.f, 2.9, .75), '#1f8a4c', .08));
    lF.position.set(c.f, -1.9, 1.4); api.refreshParts && api.refreshParts();
  }
  set(0);
  const ma = () => { const c = T[k]; return Math.abs(c.e - c.f) / Math.abs(c.l - c.f); };
  const parts = [
    { id: 'ful', name: 'نقطة الارتكاز', info: 'النقطةُ الثابتةُ التي يرتكزُ عليها القضيبُ أو اللوح؛ وموضعُها بالنسبةِ للقوتين يحدّدُ نوعَ الرافعة.', objs: [ful], at: anchor(ful, [0, .3, .6]) },
    { id: 'eff', name: 'القوة المبذولة', info: 'القوةُ التي تؤثّرُ بها أنت في الرافعة.', get objs() { return eff.children; }, at: anchor(effA, [0, 0, 0]) },
    { id: 'load', name: 'القوة الناتجة (الحمل)', info: 'القوةُ التي تؤثّرُ بها الرافعةُ في الجسم. الفائدةُ الآلية = القوةُ الناتجة ÷ القوةُ المبذولة.', objs: [load], at: anchor(load, [0, .7, 0]) },
    { id: 'bar', name: 'القضيب (ذراع الرافعة)', info: 'الرافعةُ قضيبٌ أو لوحٌ يرتكزُ على نقطةٍ ثابتة، وتعملُ على زيادةِ القوةِ أو زيادةِ المسافةِ التي تؤثّرُ خلالَها القوة.', objs: [bar], at: anchor(bar, [0, .3, 0]) }];
  return {
    root, parts,
    update(dt) { t += dt; const a = Math.sin(t * 1.6) * .07; pivot.rotation.z = k === 1 || k === 2 ? Math.abs(a) * .8 : a;
      const c = T[k]; const w = v => v.clone().applyMatrix4(pivot.matrixWorld);
      pivot.updateMatrixWorld(); lE.position.copy(w(V(c.e - c.f, k === 1 ? 2.6 : 2.7, 0))); lO.position.copy(w(V(c.l - c.f, 3.3, .75))); },
    cam: { pos: [0, 3.2, 12.5], target: [0, .4, 0] }, inpage: { pos: [0, 2.6, 12], target: [0, .4, 0] },
    controls: [
      { type: 'seg', label: 'نوع الرافعة', options: T.map(x => x.name), value: 0, on: i => { set(i); api.toast(T[i].ex + ' (ذراعُ المبذولة ÷ ذراعُ الناتجة ≈ ' + AR(ma().toFixed(1)) + ')'); } }],
    quiz: [{ q: 'المسْ نقطةَ الارتكاز.', a: 'ful' }, { q: 'المسِ الحملَ (القوةَ الناتجة).', a: 'load' }, { q: 'المسِ القوةَ التي تؤثّرُ بها أنت.', a: 'eff' }],
  };
}

/* ═════════ العجلة والمحور (الشكل ٢٢ ص ٦٧) ═════════ */
export function wheelModel(api) {
  const root = new THREE.Group(); const spin = new THREE.Group(); root.add(spin);
  const tireM = mat('#1e1e22', { roughness: .85 }), rimM = phys('#c9d0d8', { metalness: .85, roughness: .25 }), axM = phys('#d9a52a', { metalness: .7, roughness: .3 });
  let Rw = 2.6, Ra = .5;
  let tire, rim, spokes = new THREE.Group(), axle; spin.add(spokes);
  function build() {
    [tire, rim, axle].forEach(o => o && spin.remove(o)); spokes.clear();
    tire = mesh(new THREE.TorusGeometry(Rw, .42, 24, 80), tireM); spin.add(tire);
    rim = mesh(new THREE.TorusGeometry(Rw - .42, .14, 16, 80), rimM); spin.add(rim);
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; spokes.add(stick(V(Math.cos(a) * Ra, Math.sin(a) * Ra, 0), V(Math.cos(a) * (Rw - .45), Math.sin(a) * (Rw - .45), 0), .07, rimM)); }
    axle = mesh(new THREE.CylinderGeometry(Ra, Ra, 1.4, 40), axM); axle.rotation.x = Math.PI / 2; spin.add(axle);
    api.refreshParts && api.refreshParts();
  }
  build();
  const fE = new THREE.Group(), fO = new THREE.Group(); root.add(fE, fO);
  function arrows() { fE.clear(); fO.clear(); fE.add(arrow(V(Rw + .2, 2.2, 1), V(Rw + .2, -.2, 1), '#e0402a', .1)); fO.add(arrow(V(-Ra - .1, 0, 1.1), V(-Ra - .1, -2.6, 1.1), '#1f8a4c', .1)); }
  arrows();
  const lab = txt('', .42, '#0b2a38'); lab.position.set(0, Rw + 1.2, 0); root.add(lab);
  const upd = () => { const ma = Rw / Ra; lab.material.map.dispose(); const n = txt('الفائدة الآلية = ' + AR(Rw.toFixed(1)) + ' ÷ ' + AR(Ra.toFixed(1)) + ' ≈ ' + AR(ma.toFixed(1)), .42, '#0b2a38'); lab.material = n.material; lab.scale.copy(n.scale); };
  upd();
  let on = true;
  const parts = [
    { id: 'wheel', name: 'العجلة', info: 'الجزءُ الأكبرُ في النظام؛ تؤثّرُ عليه القوةُ المبذولة. يتكوّنُ النظامُ من جسمين مثبّتين معًا يدوران حولَ المحورِ نفسِه.', get objs() { return [tire, rim]; }, at: anchor(root, [0, -2.9, .6]) },
    { id: 'axle', name: 'المحور', info: 'الجزءُ الأصغر. الفائدةُ الآليةُ = نصفُ قطرِ العجلة ÷ نصفِ قطرِ المحور، وتكونُ دائمًا أكبرَ من واحد.', get objs() { return [axle]; }, at: anchor(root, [0, 0, 1]) },
    { id: 'eff', name: 'القوة المبذولة', info: 'تؤثّرُ على حافةِ العجلةِ الكبيرة، فتكونُ صغيرةً لكنّها تتحرّكُ مسافةً أطول.', get objs() { return fE.children; }, at: anchor(root, [Rw + .2, 2.3, 1]) },
    { id: 'out', name: 'القوة الناتجة', info: 'تنتجُ عند المحورِ الصغير، وهي أكبرُ من القوةِ المبذولة.', get objs() { return fO.children; }, at: anchor(root, [-Ra - .1, -2.7, 1.1]) }];
  return {
    root, parts,
    update(dt) { if (on) spin.rotation.z -= dt * .8; },
    cam: { pos: [0, 1.2, 11], target: [0, .2, 0] }, inpage: { pos: [0, .8, 10.5], target: [0, .2, 0] },
    controls: [
      { type: 'slider', label: 'نصف قطر العجلة', min: 1.6, max: 3.2, step: .2, value: 2.6, fmt: v => AR((+v).toFixed(1)), on: v => { Rw = +v; build(); arrows(); upd(); } },
      { type: 'slider', label: 'نصف قطر المحور', min: .3, max: 1.2, step: .1, value: .5, fmt: v => AR((+v).toFixed(1)), on: v => { Ra = +v; build(); arrows(); upd(); } },
      { type: 'button', label: '⟲ إيقاف/تشغيل الدوران', on: () => { on = !on; } }],
    quiz: [{ q: 'المسِ الجزءَ الأصغرَ في النظام.', a: 'axle' }, { q: 'المسِ القوةَ الأكبرَ في النظام.', a: 'out' }],
  };
}

/* ═════════ حالات المادة وحركة الدقائق (الشكل ٥ ص ٨٧) ═════════ */
export function statesModel(api) {
  const root = new THREE.Group();
  const jarM = glass('#dff3ff', .22), lidM = phys('#c9a227', { metalness: .8, roughness: .3 }), pM = phys('#d6283a'), hM = phys('#ffffff');
  const jars = [], groups = []; let T = .5;
  const names = ['جليد (صلب)', 'ماء (سائل)', 'بخار الماء (غاز)'];
  [-3.3, 0, 3.3].forEach((x, k) => {
    const j = new THREE.Group(); j.position.x = x; root.add(j); jars.push(j);
    j.add(mesh(new THREE.CylinderGeometry(1.25, 1.25, 3, 48, 1, true), jarM, [0, 0, 0]));
    j.add(mesh(new THREE.CylinderGeometry(1.32, 1.32, .4, 48), lidM, [0, 1.7, 0]));
    const l = txt(names[k], .34, '#0b2a38'); l.position.set(0, -2, 0); j.add(l);
    const g = new THREE.Group(); j.add(g); groups.push(g);
  });
  const mol = () => { const m = new THREE.Group(); m.add(ball(.13, pM, [0, 0, 0]), ball(.075, hM, [.12, .08, 0]), ball(.075, hM, [-.12, .08, 0])); return m; };
  const P = [[], [], []];
  for (let x = 0; x < 5; x++) for (let y = 0; y < 5; y++) for (let z = 0; z < 3; z++) { const m = mol(); const home = V((x - 2) * .36, (y - 2) * .36 - .9, (z - 1) * .36); m.position.copy(home); m.userData = { home }; groups[0].add(m); P[0].push(m); }
  for (let i = 0; i < 46; i++) { const m = mol(); m.position.set((Math.random() - .5) * 1.8, -1.35 + Math.random() * 1.1, (Math.random() - .5) * 1.8); m.userData = { v: V(Math.random() - .5, 0, Math.random() - .5) }; groups[1].add(m); P[1].push(m); }
  for (let i = 0; i < 14; i++) { const m = mol(); m.position.set((Math.random() - .5) * 1.8, (Math.random() - .5) * 2.6, (Math.random() - .5) * 1.8); m.userData = { v: V(Math.random() - .5, Math.random() - .5, Math.random() - .5).normalize() }; groups[2].add(m); P[2].push(m); }
  let t = 0;
  const parts = [
    { id: 'solid', name: 'المادة الصلبة', info: 'دقائقُ المادةِ الصلبةِ تهتزُّ في مكانٍ محدّدٍ وتبقى قريبةً بعضُها من بعض؛ لذلك يحتفظُ الجسمُ الصلبُ بشكلٍ وحجمٍ ثابتين.', get objs() { return P[0]; }, at: anchor(jars[0], [0, .9, 1.3]) },
    { id: 'liquid', name: 'المادة السائلة', info: 'تتحرّكُ دقائقُها بسرعةٍ أكبر، ولها طاقةٌ تكفي لينزلقَ بعضُها فوق بعض؛ فيحتفظُ السائلُ بحجمٍ ثابتٍ ويأخذُ شكلَ الوعاء.', get objs() { return P[1]; }, at: anchor(jars[1], [0, .9, 1.3]) },
    { id: 'gas', name: 'المادة الغازية', info: 'تتحرّكُ دقائقُها بسرعةٍ عاليةٍ بحريةٍ بعيدًا عن بعضِها، وتنتشرُ لتملأَ أيَّ وعاءٍ توضعُ فيه.', get objs() { return P[2]; }, at: anchor(jars[2], [0, .9, 1.3]) }];
  return {
    root, parts,
    update(dt) { t += dt; const s = .3 + T * 1.6;
      P[0].forEach((m, i) => { m.position.copy(m.userData.home).add(V(Math.sin(t * 9 * s + i) * .025 * s, Math.cos(t * 11 * s + i * 2) * .025 * s, 0)); });
      P[1].forEach(m => { const v = m.userData.v; m.position.addScaledVector(v, dt * .6 * s); m.rotation.y += dt * s; if (Math.hypot(m.position.x, m.position.z) > 1) { v.x *= -1; v.z *= -1; m.position.multiplyScalar(.98); } m.position.y = clamp(m.position.y + Math.sin(t * 3 + m.id) * .002, -1.35, -.25); });
      P[2].forEach(m => { const v = m.userData.v; m.position.addScaledVector(v, dt * 1.6 * s); m.rotation.x += dt * 2; if (Math.hypot(m.position.x, m.position.z) > 1.05) { v.x *= -1; v.z *= -1; } if (Math.abs(m.position.y) > 1.35) v.y *= -1; }); },
    cam: { pos: [0, 1.4, 11.5], target: [0, -.2, 0] }, inpage: { pos: [0, 1, 11], target: [0, -.2, 0] },
    controls: [{ type: 'slider', label: 'درجة الحرارة', min: 0, max: 1, step: .05, value: .5, fmt: v => v < .34 ? 'منخفضة' : v < .67 ? 'متوسطة' : 'مرتفعة', on: v => { T = +v; if (+v > .9) api.toast('عند ارتفاعِ درجةِ الحرارةِ تتحرّكُ دقائقُ المادةِ بسرعةٍ أكبر.'); } }],
    quiz: [{ q: 'المسِ المادةَ التي تحتفظُ بشكلِها وحجمِها.', a: 'solid' }, { q: 'المسِ المادةَ التي تملأُ الوعاءَ كلَّه.', a: 'gas' }, { q: 'المسِ المادةَ التي تأخذُ شكلَ الوعاءِ ولها حجمٌ ثابت.', a: 'liquid' }],
  };
}

/* ═════════ نظائر الهيدروجين (الشكل ١٠ ص ١١٤) ═════════ */
export function isotopesModel(api) {
  const root = new THREE.Group();
  const pM = phys('#f26a21'), nM = phys('#2f9a3e'), eM = phys('#3aa0e0', { emissive: '#1a60a0', emissiveIntensity: .6 });
  const N = [['بروتيوم', 0], ['ديتيريوم', 1], ['تريتيوم', 2]], atoms = [], ps = [], ns = [], es = [];
  N.forEach(([nm, n], k) => {
    const g = new THREE.Group(); g.position.x = (k - 1) * 4; root.add(g); atoms.push(g);
    const cloud = new THREE.Mesh(new THREE.SphereGeometry(1.5, 32, 20), new THREE.MeshPhysicalMaterial({ color: '#7cc6ff', transparent: true, opacity: .16, roughness: 1, depthWrite: false })); g.add(cloud);
    const cl2 = new THREE.Mesh(new THREE.SphereGeometry(.9, 32, 20), new THREE.MeshPhysicalMaterial({ color: '#7cc6ff', transparent: true, opacity: .18, roughness: 1, depthWrite: false })); g.add(cl2);
    const nuc = new THREE.Group(); g.add(nuc);
    const pos = n === 0 ? [[0, 0, 0]] : n === 1 ? [[-.17, 0, 0], [.17, 0, 0]] : [[0, .17, 0], [-.17, -.1, 0], [.17, -.1, 0]];
    pos.forEach((p, i) => { const b = ball(.22, i === 0 ? pM : nM, p); nuc.add(b); (i === 0 ? ps : ns).push(b); });
    const e = ball(.1, eM, [1.2, 0, 0]); g.add(e); es.push(e);
    const l = txt(nm + ': ١ بروتون + ' + AR(n) + ' نيوترون', .3, '#0b2a38'); l.position.set(0, -2.1, 0); g.add(l);
    g.userData = { nuc, e };
  });
  let t = 0;
  const parts = [
    { id: 'p', name: 'البروتون', info: 'لكلِّ نظائرِ الهيدروجينِ بروتونٌ واحد؛ فعددُ البروتونات (العددُ الذري) يحدّدُ أنّ العنصرَ هيدروجين.', objs: ps, at: anchor(atoms[0], [0, .5, 0]) },
    { id: 'n', name: 'النيوترون', info: 'يختلفُ عددُ النيوتروناتِ بين النظائر: البروتيوم (٠)، الديتيريوم (١)، التريتيوم (٢). العددُ الكتلي = البروتونات + النيوترونات.', objs: ns, at: anchor(atoms[2], [0, .55, 0]) },
    { id: 'e', name: 'الإلكترون', info: 'يوجدُ حولَ النواةِ على شكلِ سحابةٍ إلكترونية، وفي ذرّةِ الهيدروجينِ إلكترونٌ واحد.', objs: es, at: anchor(atoms[1], [1.3, .3, 0]) }];
  return {
    root, parts,
    update(dt) { t += dt; atoms.forEach((g, k) => { g.userData.nuc.rotation.y += dt * .8; const a = t * 2 + k; g.userData.e.position.set(Math.cos(a) * 1.2, Math.sin(a * 1.3) * .5, Math.sin(a) * 1.2); }); },
    cam: { pos: [0, 1, 11], target: [0, -.3, 0] }, inpage: { pos: [0, .8, 10.5], target: [0, -.3, 0] },
    controls: [{ type: 'seg', label: 'النظير', options: N.map(x => x[0]), value: 0, on: k => { atoms.forEach((g, i) => g.scale.setScalar(i === k ? 1.25 : .85)); api.toast(N[k][0] + ': العددُ الكتلي = ١ + ' + AR(N[k][1]) + ' = ' + AR(1 + N[k][1]) + (k === 0 ? ' — وهو أكثرُ النظائرِ شيوعًا.' : '')); } }],
    quiz: [{ q: 'المسِ الجسيمَ الذي يختلفُ عددُه بين النظائر.', a: 'n' }, { q: 'المسِ الجسيمَ الذي يحدّدُ نوعَ العنصر.', a: 'p' }],
  };
}

/* ═════════ جزيئات: الماء وفوق أكسيد الهيدروجين وثاني أكسيد الكربون (الشكل ١٥ ص ١١٧) ═════════ */
export function moleculesModel(api) {
  const root = new THREE.Group(); const mol = new THREE.Group(); root.add(mol);
  const oM = phys('#e5312f'), hM = phys('#f4f4f4'), cM = phys('#2b2b2b'), bM = phys('#9aa3ad', { roughness: .5 });
  const O = [], H = [], C = [];
  const lab = txt('', .5, '#0b2a38'); lab.position.set(0, -2.4, 0); root.add(lab);
  function setLab(s) { const n = txt(s, .5, '#0b2a38'); lab.material.map.dispose(); lab.material = n.material; lab.scale.copy(n.scale); }
  const DEF = [
    { f: 'H₂O — ماء', a: [['O', 0, 0, 0], ['H', -.95, -.7, 0], ['H', .95, -.7, 0]], b: [[0, 1], [0, 2]], t: 'الماء H₂O: ذرّتا هيدروجين وذرّةُ أكسجين واحدة.' },
    { f: 'H₂O₂ — فوق أكسيد الهيدروجين', a: [['O', -.7, 0, 0], ['O', .7, 0, 0], ['H', -1.25, .85, .3], ['H', 1.25, -.85, .3]], b: [[0, 1], [0, 2], [1, 3]], t: 'فوق أكسيد الهيدروجين H₂O₂: ذرّتا هيدروجين وذرّتا أكسجين — من العنصرين نفسَيهما لكنّ خواصَّه تختلفُ عن الماء.' },
    { f: 'CO₂ — ثاني أكسيد الكربون', a: [['C', 0, 0, 0], ['O', -1.3, 0, 0], ['O', 1.3, 0, 0]], b: [[0, 1], [0, 2]], t: 'ثاني أكسيد الكربون CO₂: ذرّةُ كربونٍ واحدةٌ وذرّتا أكسجين.' }];
  let k = 0;
  function build(i) {
    k = i; mol.clear(); O.length = H.length = C.length = 0; const D = DEF[i], P = [];
    D.a.forEach(([e, x, y, z]) => { const r = e === 'H' ? .36 : .62; const b = ball(r, e === 'O' ? oM : e === 'H' ? hM : cM, [x, y, z]); mol.add(b); P.push(V(x, y, z)); (e === 'O' ? O : e === 'H' ? H : C).push(b); });
    D.b.forEach(([a, b]) => mol.add(stick(P[a], P[b], .1, bM)));
    setLab(D.f); api.refreshParts && api.refreshParts();
  }
  build(0);
  let spin = true;
  const parts = [
    { id: 'O', name: 'ذرّة الأكسجين', info: 'الأكسجينُ عنصرٌ؛ وعددُ ذرّاتِه في الصيغةِ يكتبُ أسفلَ يمينِ رمزِه (O).', get objs() { return O; }, at: anchor(root, [0, 1.3, 0]) },
    { id: 'H', name: 'ذرّة الهيدروجين', info: 'الهيدروجينُ عنصر؛ في الماءِ وفي فوقِ أكسيدِ الهيدروجين ذرّتا هيدروجين.', get objs() { return H; }, at: anchor(root, [-1.3, -1.2, 0]) },
    { id: 'C', name: 'ذرّة الكربون', info: 'في CO₂ ذرّةُ كربونٍ واحدة؛ ولا يُكتَبُ الرقمُ ١ في الصيغة.', get objs() { return C; }, hidden: () => k !== 2, at: anchor(root, [0, .9, 0]) }];
  return {
    root, parts,
    update(dt) { if (spin) mol.rotation.y += dt * .6; },
    cam: { pos: [0, .6, 8], target: [0, -.4, 0] }, inpage: { pos: [0, .4, 7.5], target: [0, -.4, 0] },
    controls: [{ type: 'seg', label: 'المركّب', options: ['الماء H₂O', 'فوق أكسيد الهيدروجين H₂O₂', 'ثاني أكسيد الكربون CO₂'], value: 0, on: i => { build(i); api.toast(DEF[i].t); } },
      { type: 'button', label: '⟲ إيقاف/تشغيل الدوران', on: () => { spin = !spin; } }],
    quiz: [{ q: 'المسْ ذرّةَ أكسجين.', a: 'O' }, { q: 'المسْ ذرّةَ هيدروجين.', a: 'H' }],
  };
}

/* ═════════ بلورة الهاليت والانفصام (الشكل ٤-ب ص ١٣٨) ═════════ */
export function crystalModel(api) {
  const root = new THREE.Group(); const cr = new THREE.Group(); root.add(cr);
  const naM = phys('#8a5ad6'), clM = phys('#3fbf6a'), faceM = glass('#ffffff', .18, { side: 2 });
  const Na = [], Cl = [], blocks = []; const n = 4, d = .6;
  for (let bx = 0; bx < 2; bx++) for (let by = 0; by < 2; by++) for (let bz = 0; bz < 2; bz++) {
    const b = new THREE.Group(); b.userData.dir = V(bx - .5, by - .5, bz - .5); cr.add(b); blocks.push(b);
    for (let x = 0; x < n / 2; x++) for (let y = 0; y < n / 2; y++) for (let z = 0; z < n / 2; z++) {
      const X = bx * 2 + x, Y = by * 2 + y, Z = bz * 2 + z, isNa = (X + Y + Z) % 2 === 0;
      const s = ball(isNa ? .16 : .25, isNa ? naM : clM, [(X - 1.5) * d, (Y - 1.5) * d, (Z - 1.5) * d]); b.add(s); (isNa ? Na : Cl).push(s);
    }
    const f = mesh(new THREE.BoxGeometry(2 * d, 2 * d, 2 * d), faceM, [(bx * 2 + .5 - 1.5) * d, (by * 2 + .5 - 1.5) * d, (bz * 2 + .5 - 1.5) * d]); b.add(f);
  }
  let split = 0, tgt = 0, spin = true;
  const parts = [
    { id: 'na', name: 'أيون الصوديوم', info: 'الهاليت (الملح الصخري) معدنٌ تتركّبُ بلورتُه من ذرّاتٍ مرتّبةٍ بشكلٍ منتظمٍ ومتكرّر. (أسماءُ الأيونات إثراء)', objs: Na, at: anchor(cr, [-1.2, 1.3, 1.2]) },
    { id: 'cl', name: 'أيون الكلور', info: 'يتكرّرُ الترتيبُ نفسُه في الاتجاهاتِ الثلاثة، فتظهرُ البلورةُ مكعّبة. (أسماءُ الأيونات إثراء)', objs: Cl, at: anchor(cr, [1.2, -1.3, 1.2]) },
    { id: 'plane', name: 'مستويات الانفصام', info: 'للهاليت ثلاثةُ اتجاهاتِ انفصامٍ متعامدة؛ فينفصلُ إلى قطعٍ مكعّبةٍ ذاتِ سطوحٍ ناعمةٍ منتظمة، لذلك تظهرُ حبيباتُ الملحِ على شكلِ مكعّباتٍ صغيرة.', objs: blocks.map(b => b.children[b.children.length - 1]), at: anchor(cr, [0, 1.6, 0]) }];
  return {
    root, parts,
    update(dt) { split += (tgt - split) * Math.min(1, dt * 3); blocks.forEach(b => b.position.copy(b.userData.dir).multiplyScalar(split * 1.2)); if (spin) cr.rotation.y += dt * .35; cr.rotation.x = .45; },
    cam: { pos: [0, 1.2, 9], target: [0, 0, 0] }, inpage: { pos: [0, 1, 8.5], target: [0, 0, 0] },
    controls: [{ type: 'button', label: '🔨 اكسرِ البلورة (انفصام)', toggle: true, on: v => { tgt = v ? 1 : 0; if (v) api.toast('انفصلتِ البلورةُ على طولِ ثلاثةِ مستوياتٍ متعامدةٍ إلى مكعّباتٍ أصغر — هذا هو الانفصام.'); } },
      { type: 'button', label: '⟲ إيقاف/تشغيل الدوران', on: () => { spin = !spin; } }],
    quiz: [{ q: 'المسْ مستوياتِ الانفصام.', a: 'plane' }],
  };
}

/* ═════════ دورة الصخر (الشكل ١٨ ص ١٥٠) ═════════ */
function rockGeo(r, seed, rough = .28) { const g = new THREE.IcosahedronGeometry(r, 4), P = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); const k = 1 + (fbm3(v.x * 1.6 + seed, v.y * 1.6, v.z * 1.6) - .45) * rough; v.multiplyScalar(k); v.y *= .72; P.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); return g; }
export function rockcycleModel(api) {
  const root = new THREE.Group();
  const ign = mesh(rockGeo(.9, 1), mat('#9a9690', { map: noiseTexture('#b9b3aa', '#2a2a2a', 4000, 256, 256, 3), roughness: .8 }), [-3.2, -.6, 0]);
  const sed = mesh(rockGeo(.9, 7, .18), mat('#c89a62', { map: strataTexture([['#c89a62', 1], ['#a77a48', 1], ['#d8b07a', 1], ['#9a6c40', 1]]), roughness: .95 }), [0, 2.4, 0]);
  const met = mesh(rockGeo(.9, 3), phys('#283a8a', { roughness: .35, map: noiseTexture('#33489a', '#151f55', 3000, 256, 256, 2) }), [3.2, -.6, 0]);
  const mag = mesh(new THREE.SphereGeometry(.95, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), mat('#ff5a10', { emissive: '#ff3a00', emissiveIntensity: .95, roughness: .5 }), [0, -2.9, 0]);
  const sedi = new THREE.Group(); for (let i = 0; i < 40; i++) sedi.add(ball(.06 + Math.random() * .07, mat(['#c8a070', '#9a7a58', '#e0c090'][i % 3]), [-2.2 + Math.random() * 1.1, 1.3 + Math.random() * .4, (Math.random() - .5) * .8]));
  root.add(ign, sed, met, mag, sedi);
  const L = (s, p) => { const l = txt(s, .34, '#0b2a38'); l.position.set(...p); root.add(l); };
  L('صخر ناري', [-3.2, -1.8, 0]); L('صخر رسوبي', [0, 3.5, 0]); L('صخر متحوّل', [3.2, -1.8, 0]); L('صهارة / لابة', [0, -3.5, 0]); L('رسوبيات', [-2.4, 2.1, 0]);
  const A = (pts, c, s) => { const a = arrowTube(pts, .06, c, .3); root.add(a); if (s) { const l = txt(s, .24, '#33495a', 'rgba(255,255,255,.85)'); l.position.copy(a.userData.curve.getPoint(.5)).add(V(0, .3, .3)); root.add(l); } return a; };
  const arrs = [A([[-3, .3, 0], [-2.6, 1.1, 0]], '#2e9b4f', 'تجوية وتعرية'), A([[-1.4, 1.7, 0], [-.9, 2.2, 0]], '#2e9b4f', 'ضغط وتلاحم'), A([[.9, 2, 0], [2.6, .4, 0]], '#e0402a', 'حرارة وضغط'),
    A([[2.6, -1.3, 0], [.9, -2.6, 0]], '#f39a1f', 'انصهار'), A([[-.9, -2.6, 0], [-2.6, -1.3, 0]], '#3aa0e0', 'تبريد'), A([[-2.2, -.6, 0], [2.2, -.6, 0]], '#e0402a', 'حرارة وضغط'), A([[2.4, .2, 0], [.9, 1.6, 0]], '#2e9b4f')];
  let t = 0, rot = true;
  const parts = [
    { id: 'ign', name: 'الصخر الناري', info: 'يتكوّنُ عندما تبردُ اللابةُ أو الصهارةُ وتتصلّب. بالتجويةِ والتعريةِ يتفتّتُ إلى رسوبيات، وبالحرارةِ والضغطِ يصبحُ متحوّلًا.', objs: [ign], at: anchor(ign, [0, .9, 0]) },
    { id: 'sed', name: 'الصخر الرسوبي', info: 'تتراكمُ الرسوبياتُ وتتراصُّ وتتلاحمُ لتصبحَ صخرًا رسوبيًّا ذا طبقات؛ وإذا دُفنَ عميقًا حوّلَه الضغطُ والحرارةُ إلى صخرٍ متحوّل.', objs: [sed], at: anchor(sed, [0, .9, 0]) },
    { id: 'met', name: 'الصخر المتحوّل', info: 'يتكوّنُ بالضغطِ والحرارةِ دونَ انصهار، وإذا انصهرَ في جوفِ الأرضِ أصبحَ صهارةً تبدأُ الدورةَ من جديد.', objs: [met], at: anchor(met, [0, .9, 0]) },
    { id: 'mag', name: 'الصهارة / اللابة', info: 'الصهارةُ مصهورُ الصخورِ تحت السطح، واللابةُ عندما يصلُ إلى السطح؛ وبتبريدِها تتكوّنُ الصخورُ النارية.', objs: [mag], at: anchor(mag, [0, .9, 0]) },
    { id: 'sedi', name: 'الرسوبيات', info: 'فتاتُ الصخورِ الناتجُ عن التجويةِ والتعرية، تنقلُه الرياحُ والمياهُ والجليدياتُ وترسّبُه في طبقات.', objs: sedi.children, at: anchor(root, [-1.7, 1.9, .3]) }];
  return {
    root, parts,
    update(dt) { t += dt; if (rot) [ign, sed, met].forEach((r, i) => r.rotation.y += dt * (.25 + i * .05)); mag.material.emissiveIntensity = .75 + Math.sin(t * 3) * .2; arrs.forEach((a, i) => a.children.forEach(c => c.material.emissiveIntensity = .15 + Math.max(0, Math.sin(t * 2 - i)) * .5)); },
    cam: { pos: [0, .3, 12.5], target: [0, -.2, 0] }, inpage: { pos: [0, .2, 12], target: [0, -.2, 0] },
    controls: [{ type: 'button', label: '⟲ إيقاف/تشغيل دوران الصخور', on: () => { rot = !rot; } }], quiz: [{ q: 'المسِ الصخرَ الذي يتكوّنُ من تبريدِ الصهارة.', a: 'ign' }, { q: 'المسِ الصخرَ الذي يتكوّنُ بالضغطِ والحرارةِ دونَ انصهار.', a: 'met' }, { q: 'المسِ الصخرَ المكوّنَ من رسوبياتٍ متلاحمة.', a: 'sed' }],
  };
}

/* ═════════ مقطع التربة (الشكل ٢٢ ص ١٨٣) ═════════ */
export function soilModel(api) {
  const root = new THREE.Group(); const W = 5, D = 3;
  const top = mesh(new THREE.BoxGeometry(W, 1.1, D), mat('#4a2f1d', { map: noiseTexture('#5a3a22', '#2a1a10', 3000, 256, 256, 3), roughness: 1 }), [0, 1.45, 0]);
  const mid = mesh(new THREE.BoxGeometry(W, 1.6, D), mat('#b98a55', { map: noiseTexture('#c49a64', '#8a6038', 2500, 256, 256, 3), roughness: 1 }), [0, .1, 0]);
  const rock = new THREE.Group(); const rockM = mat('#d9a0a8', { roughness: .85, map: noiseTexture('#e4b0b6', '#b07a84', 1500, 256, 256, 3) });
  for (let x = 0; x < 5; x++) for (let z = 0; z < 3; z++) { const b = mesh(new THREE.BoxGeometry(.92, .8, .92), rockM, [(x - 2) * .98 + (z % 2) * .2, -1.15, (z - 1) * .98]); b.scale.y = .8 + Math.random() * .3; rock.add(b); }
  const grass = new THREE.Group(); const gm = mat('#3f9a3a'); for (let i = 0; i < 140; i++) { const g = mesh(new THREE.ConeGeometry(.03, .35 + Math.random() * .25, 4), gm, [(Math.random() - .5) * W, 2.15, (Math.random() - .5) * D]); g.rotation.z = (Math.random() - .5) * .4; grass.add(g); }
  const rootM = mat('#c9a060', { roughness: .8 }); const roots = new THREE.Group();
  const trunk = tube([[0, 2.6, 0], [0, 2, 0]], .28, mat('#6b4a2a'), 8, 12); roots.add(trunk);
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, r = .8 + Math.random() * 1.2; roots.add(tube([[0, 2, 0], [Math.cos(a) * r * .5, 1.2, Math.sin(a) * r * .4], [Math.cos(a) * r, .2 - Math.random() * .6, Math.sin(a) * r * .6]], .06, rootM, 20, 6)); }
  root.add(top, mid, rock, grass, roots);
  const L = () => {}; // أسماءُ الطبقاتِ تظهرُ عبرَ «أسماء الأجزاء»
  L('الطبقة السطحية الغنية بالدبال', 1.45); L('الطبقة الوسطى', .1); L('طبقة الصخر الأصلي', -1.15);
  let cut = false;
  const parts = [
    { id: 'top', name: 'الطبقة السطحية الغنية بالدبال', info: 'طبقةٌ داكنةٌ غنيةٌ بالدبال، وهو مادةٌ قاتمةٌ تتكوّنُ من تحلّلِ بقايا النباتاتِ والحيواناتِ بالبكتيريا والفطريات؛ يحفظُ التربةَ رطبةً ويوفّرُ الموادَّ المغذّيةَ للنباتات.', objs: [top], at: anchor(top, [0, .6, D / 2]) },
    { id: 'mid', name: 'الطبقة الوسطى', info: 'طبقةٌ أفتحُ لونًا أقلُّ موادَّ عضوية، تتكوّنُ من فتاتِ الصخورِ الناتجِ عن التجوية.', objs: [mid], at: anchor(mid, [0, 0, D / 2]) },
    { id: 'rock', name: 'طبقة الصخر الأصلي', info: 'الصخرُ الأصليُّ الذي تغيّرَ بشكلٍ طفيف؛ يحدّدُ نوعَ التربةِ التي تتكوّنُ فوقَه.', objs: rock.children, at: anchor(rock, [0, -.2, D / 2]) },
    { id: 'roots', name: 'جذور النباتات', info: 'تبدأُ جذورُ النباتاتِ في تفتيتِ الصخرِ الأصلي، وتضيفُ بقاياها الموادَّ العضويةَ إلى التربة.', objs: roots.children, at: anchor(roots, [0, 1.2, 0]) }];
  return {
    root, parts,
    update(dt) { grass.children.forEach((g, i) => g.rotation.x = Math.sin(performance.now() / 700 + i) * .08); },
    cam: { pos: [3.5, 2.6, 9.5], target: [0, .2, 0] }, inpage: { pos: [2.5, 2, 9], target: [0, .2, 0] },
    controls: [{ type: 'button', label: '✂ أظهرِ الجذورَ داخلَ التربة', toggle: true, on: v => { cut = v; [top, mid].forEach(m => { m.material.transparent = v; m.material.opacity = v ? .35 : 1; m.material.depthWrite = !v; }); } }],
    quiz: [{ q: 'المسِ الطبقةَ الغنيةَ بالدبال.', a: 'top' }, { q: 'المسِ الطبقةَ التي تحدّدُ نوعَ التربة.', a: 'rock' }],
  };
}

/* ═════════ مجسّماتٌ معاد تسميتُها بمصطلحاتِ الأول المتوسط ═════════ */
function retitle(fn, map, drop = []) {
  return (api, v) => {
    const o = fn(api, v); const rep = s => typeof s === 'string' ? Object.entries(map.words || {}).reduce((a, [k, w]) => a.split(k).join(w), s) : s;
    o.parts.forEach(p => { const m = (map.parts || {})[p.id]; if (m) { if (m.name) p.name = m.name; if (m.info) p.info = m.info; } else { p.name = rep(p.name); p.info = rep(p.info); } });
    (o.quiz || []).forEach(q => q.q = rep(q.q)); o.controls = (o.controls || []).filter(c => !drop.includes(c.label)); o.controls.forEach(c => c.label = rep(c.label));
    return o;
  };
}
const EARTH = { words: { 'الغلاف المائع': 'الغلاف اللدن', 'مخزن الصهارة': 'حجرة الصهارة' },
  parts: {
    inner: { name: 'اللب الداخلي', info: 'النطاقُ الواقعُ في مركزِ الأرض، صلبٌ يتميّزُ بكثافةٍ مرتفعةٍ ويتكوّنُ معظمُه من الحديد، وحرارتُه حوالي ٥٠٠٠°س، والضغطُ هناك مرتفعٌ جدًّا.' },
    outer: { name: 'اللب الخارجي', info: 'يقعُ فوق اللبِّ الداخلي، ويُعتقَدُ أنّه يتكوّنُ من عناصرَ منصهرةٍ في الحالةِ السائلة؛ لأنّه تسبّبَ في انقطاعِ نوعٍ من الموجاتِ الزلزاليةِ وانخفاضِ سرعةِ نوعٍ ثانٍ.' },
    lower: { name: 'الستار (الوشاح)', info: 'الطبقةُ التي تعلو اللبَّ الخارجي، وهي النطاقُ الأكبرُ في باطنِ الأرض (٦٧٪ من كتلتِها)، صلبٌ لكنّه يتحرّكُ ببطءٍ شديدٍ كالمعجون.' },
    upper: { name: 'الجزء العلوي من الستار', info: 'الجزءُ العلويُّ المتماسكُ من الستارِ يتحرّكُ كما لو أنّه جزءٌ من القشرة، ويكوّنُ معها الغلافَ الصخري.' },
    crust: { name: 'القشرة', info: 'النطاقُ الخارجيُّ الرقيقُ غيرُ المنتظمِ السُّمك؛ يقلُّ سُمكُها تحت المحيطاتِ ويزدادُ في القارّات.' },
    hydro: { name: 'الغلاف المائي (إثراء)', info: 'المياهُ في المحيطاتِ والأنهارِ والبحيراتِ والجليديات. (معلومةٌ إثرائية خارجَ الدرس)' },
    atm: { name: 'الغلاف الجوي (إثراء)', info: 'غطاءٌ غازيٌّ يحيطُ بالأرض. (معلومةٌ إثرائية خارجَ الدرس)' },
    litho: { name: 'الغلاف الصخري', info: 'القشرةُ مع الجزءِ العلويِّ من الستار، ويتجزّأُ إلى ٣٠ قطعةً أو صفيحةً أرضيةً تتحرّكُ فوق الغلافِ اللدن.' },
    astheno: { name: 'الغلاف اللدن', info: 'جزءٌ من الستارِ يشبهُ المادةَ البلاستيكية، تتحرّكُ فوقَه الصفائحُ ويطفو عليه الغلافُ الصخري.' },
    magma: { name: 'الصهارة المندفعة (حدود متباعدة)', info: 'عند الحدودِ المتباعدةِ تملأُ الصهارةُ المندفعةُ من الستارِ الفجواتِ تدريجيًّا، ومع الزمنِ تبردُ لتكوّنَ قشرةً جديدة.' },
    rift: { name: 'منطقة الانهدام', info: 'عندما تتباعدُ صفيحتان قاريتان تتكوّنُ وديانٌ خسفية، مثل الانهدامِ العظيمِ في شرقِ إفريقيا.' },
    ocean: { name: 'بحر أو محيط جديد', info: 'مع زيادةِ التباعدِ والتوسّعِ يتكوّنُ بحرٌ ضيّقٌ أو بحيرة، وفي النهايةِ يتكوّنُ حوضُ محيطٍ وظهرُ محيط.' },
    mtn: { name: 'جبال (حدود متقاربة)', info: 'عند تصادمِ الصفائحِ المتقاربةِ تنطوي الصخورُ وتتكوّنُ الجبال.' },
    crater: { name: 'الفوهة', info: 'هذا الجزءُ يشبهُ الزبدية ويحيطُ بالفتحة؛ عادةً تتراكمُ اللابةُ هنا قبل أن تتدفّقَ على المنحدر.' },
    vent2: { name: 'فتحة جانبية', info: 'مع صعودِ الصهارةِ إلى أعلى خلالَ الأنبوبِ تصلُ إلى السطحِ خلالَ جزءٍ يُسمّى الفتحة، وقد تتكوّنُ فتحاتٌ جانبيةٌ من الأنبوبِ الرئيس.' },
    chamber: { name: 'حجرة الصهارة', info: 'الصهارةُ التي اندفعتْ إلى أعلى تملأُ تجاويفَ كبيرةً تحت البركان تُسمّى حجرةَ الصهارة، وفي بعضِ الحالاتِ تقومُ حجرةُ صهارةٍ واحدةٌ بتغذيةِ عدّةِ براكين.' },
    cone: { name: 'الجبل البركاني', info: 'مع مرورِ الزمنِ يؤدّي تراكمُ طبقاتِ اللابةِ والرمادِ البركانيِّ إلى تكوّنِ شكلٍ مخروطي يُسمّى الجبلَ البركاني، مثل الجبلِ الأبيضِ في خيبر.' },
    lava: { name: 'الأنبوب واللابة', info: 'تتدفّقُ الصهارةُ بشكلٍ رأسيٍّ خلالَ شقٍّ من الصخورِ يُسمّى الأنبوب، وعندما تصلُ إلى السطحِ تُسمّى لابة.' },
    ash: { name: 'الرماد البركاني', info: 'تتدفّقُ اللابةُ والرمادُ على السطحِ وتتراكمُ لتكوّنَ الجبالَ البركانية.' } } };
export const layers7 = retitle(layersModel, EARTH);
export const plates7 = retitle(platesModel, EARTH);
export const volcano7 = retitle(volcanoModel, EARTH, ['نوع البركان']);

export const BUILD7 = { lever: leverModel, wheel: wheelModel, states: statesModel, isotopes: isotopesModel, molecules: moleculesModel, crystal: crystalModel, rockcycle: rockcycleModel, soil: soilModel, layers: layers7, plates: plates7, volcano: volcano7 };
