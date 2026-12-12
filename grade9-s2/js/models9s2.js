// مجسّمات ثلاثية الأبعاد — علوم الصف الثالث المتوسط (الجزء الثاني): الروابط والتفاعلات والحركة والكهرباء والمغناطيسية
// الأجزاء المأخوذة من أشكال الكتاب مطابقة لها، وما عداها موسوم «إثراء». التسميات تتفرّق تلقائيًا ولا تتراكب.
import { THREE, mat, glass, mesh, tube, anchor, V, lerp, clamp } from './kit.js';
import { txt, setTxt } from './models6a.js';

const COL = { H: '#f2f4f7', C: '#3b3f46', N: '#3d6fe0', O: '#e0453b', Cl: '#44b84a', Na: '#9a6bdc', Mg: '#2fb38a', K: '#c565d6', e: '#2f86ff', p: '#e0483e', n: '#a2adb9', metal: '#9aa6b2' };
const AR = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const G = {}; const geo = (k, f) => G[k] || (G[k] = f());
const SPH = (r, w = 36, h = 26) => geo('s' + r + w, () => new THREE.SphereGeometry(r, w, h));
const ball = (r, c, p, o = {}) => mesh(SPH(r), mat(c, Object.assign({ roughness: .32, clearcoat: .6, clearcoatRoughness: .25 }, o)), p);
const ghost = (r, c, p, op = .18) => mesh(SPH(r, 40, 28), glass(c, op, { roughness: .35, clearcoat: .3 }), p);
const elec = (p, r = .085) => mesh(SPH(r, 18, 12), mat(COL.e, { emissive: '#1b64e0', emissiveIntensity: .55, roughness: .25, bump: false }), p);
const ringM = (R, c, o = .5, t = .028) => { const m = mesh(new THREE.TorusGeometry(R, t, 12, 120), mat(c, { transparent: true, opacity: o, roughness: .4, bump: false, depthWrite: false })); m.rotation.x = Math.PI / 2; return m; };
const cylBetween = (a, b, r, m) => { const d = new THREE.Vector3().subVectors(b, a), L = d.length(); const c = mesh(new THREE.CylinderGeometry(r, r, L, 20, 1), m); c.position.copy(a).addScaledVector(d, .5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return c; };
const pt = (root, id, name, info, objs, pos, extra) => Object.assign({ id, name, info, objs, at: anchor(root, pos) }, extra || {});
const NAMES = ['الهيدروجين', 'الهيليوم', 'الليثيوم', 'البريليوم', 'البورون', 'الكربون', 'النيتروجين', 'الأكسجين', 'الفلور', 'النيون', 'الصوديوم', 'الماغنسيوم', 'الألومنيوم', 'السيليكون', 'الفوسفور', 'الكبريت', 'الكلور', 'الأرجون'];
const MASS = [1, 4, 7, 9, 11, 12, 14, 16, 19, 20, 23, 24, 27, 28, 31, 32, 35, 40];
const SH = z => { const o = []; let r = z; for (const c of [2, 8, 8]) { const k = Math.min(r, c); if (k > 0) o.push(k); r -= k; } return o; };
const Rr = [.55, 1.0, 1.45];

/* ذرة كاملة: نواة (بروتونات ونيوترونات) + حلقات مستويات الطاقة + إلكترونات */
function atomG(z, o = {}) {
  const g = new THREE.Group(), cfg = SH(z), nuc = new THREE.Group(), A = MASS[z - 1], N = A - z, tot = A;
  const sc = o.nr || .1; let acc = 0;
  for (let i = 0; i < tot; i++) {
    const isP = (acc += z / tot) >= 1 ? (acc -= 1, true) : false; const y = tot === 1 ? 0 : 1 - 2 * (i + .5) / tot, rr = Math.sqrt(Math.max(0, 1 - y * y)), ph = i * 2.39996, R = tot === 1 ? 0 : sc * 1.18 * Math.cbrt(tot) * .72;
    const b = ball(sc, isP ? COL.p : COL.n, [Math.cos(ph) * rr * R, y * R, Math.sin(ph) * rr * R], { roughness: .4 }); nuc.add(b);
  }
  g.add(nuc); const rings = [], els = [];
  cfg.forEach((c, k) => { const r = ringM(Rr[k], '#7fb6ff', .5); g.add(r); rings.push(r); const arr = []; for (let i = 0; i < c; i++) { const a = (o.slots ? (o.slots[k] ? o.slots[k][i] : 0) : i * Math.PI * 2 / c) + (o.rot || 0); const e = elec([Math.cos(a) * Rr[k], 0, Math.sin(a) * Rr[k]]); g.add(e); arr.push({ m: e, a, k }); } els.push(arr); });
  return { g, nuc, rings, els, cfg };
}

/* ───── ١) الذرة: مستويات الطاقة (الشكل ٣ ص١٩) ───── */
export function atomModel(api) {
  const root = new THREE.Group(); let z = 3, A = null; const holder = new THREE.Group(); root.add(holder);
  const cloud = mesh(SPH(1.75, 48, 32), glass('#8cc2ff', .1, { roughness: .6 }), [0, 0, 0]); root.add(cloud);
  const P = {};
  const parts = []; const lab = anchor(root, [0, 0, 0]);
  const mk = (id, name, info, pos) => { const o = pt(root, id, name, info, [], pos); P[id] = o; parts.push(o); return o; };
  mk('nuc', '', '', [0, .55, 0]); mk('l1', 'مستوى الطاقة الأول', 'الأقرب إلى النواة؛ يتسع لإلكترونين فقط (٢ن² = ٢).', [.55, 0, 0]); mk('l2', 'مستوى الطاقة الثاني', 'يتسع لـ ٨ إلكترونات (٢ن² = ٨).', [-.7, 0, -.7]); mk('l3', 'مستوى الطاقة الثالث', 'يتسع لـ ١٨ إلكترونًا (٢ن² = ١٨)، وفي عناصر الدورة الثالثة يمتلئ بـ ٨ إلكترونات في المستوى الخارجي.', [.2, 0, 1.45]);
  mk('out', '', '', [1.05, .3, -1.05]); mk('cl', 'السحابة الإلكترونية', 'الفراغ المحيط بالنواة الذي تتحرك فيه الإلكترونات؛ لا يمكن تحديد موقع الإلكترون فيه بدقة.', [0, 1.75, 0]); P.cl.objs = [cloud];
  P.l3.hidden = () => z <= 10;
  function rebuild() {
    holder.clear(); A = atomG(z); holder.add(A.g); const n = MASS[z - 1] - z, out = A.cfg[A.cfg.length - 1];
    P.nuc.name = 'نواة ذرة ' + NAMES[z - 1]; P.nuc.info = 'تحتوي ' + AR(z) + ' بروتونًا (حمراء) و' + AR(n) + ' نيوترونًا (رمادية)؛ وعدد الإلكترونات ' + AR(z) + ' مساوٍ لعدد البروتونات في الذرة المتعادلة.';
    P.nuc.objs = [A.nuc]; P.l1.objs = [A.rings[0]]; P.l2.objs = A.rings[1] ? [A.rings[1]] : []; P.l3.objs = A.rings[2] ? [A.rings[2]] : [];
    P.out.name = 'إلكترونات المستوى الخارجي (' + AR(out) + ')'; P.out.info = 'عددها ' + AR(out) + (z === 2 || z === 10 || z === 18 ? ' فالمستوى الخارجي مكتمل والذرة مستقرة (غاز نبيل).' : ' وهي التي تحدد كيف يتفاعل العنصر. التمثيل النقطي يرسم هذه الإلكترونات فقط.');
    P.out.objs = A.els[A.els.length - 1].map(e => e.m);
    const ex = [P.l1, P.l2, P.l3]; ex.forEach((p, i) => { if (!A.cfg[i]) p.objs = []; });
    api.refreshParts && api.refreshParts();
  }
  rebuild();
  const t0 = { t: 0 };
  return { root, parts, cam: { pos: [0, 3.1, 4.3], target: [0, 0, 0] }, inpage: { pos: [0, 2.9, 4.1], target: [0, 0, 0] }, fit: .95,
    controls: [{ type: 'slider', label: 'العدد الذري (عدد البروتونات)', min: 1, max: 18, step: 1, value: 3, fmt: v => v, on: v => { z = v; rebuild(); } }, { type: 'button', label: 'إظهار السحابة الإلكترونية', toggle: true, on: v => { cloud.visible = v; } }],
    legend: [[COL.p, 'بروتون'], [COL.n, 'نيوترون'], [COL.e, 'إلكترون']],
    update(dt) { t0.t += dt; cloud.visible = cloud.visible; if (A) A.els.forEach((arr, k) => arr.forEach(e => { const a = e.a + t0.t * (.9 - k * .25); e.m.position.set(Math.cos(a) * Rr[k], Math.sin(t0.t * 2 + e.a) * .03, Math.sin(a) * Rr[k]); })); },
    quiz: [{ q: 'المسِ الجسيمات التي توجد في مركز الذرة.', a: 'nuc' }, { q: 'المسِ مستوى الطاقة الأقرب إلى النواة.', a: 'l1' }, { q: 'المسِ الإلكترونات التي تحدد كيف يتفاعل العنصر.', a: 'out' }] };
}

/* ───── ٢) تكوّن الرابطة الأيونية: الصوديوم والكلور (الشكل ١٢ ص٢٧) ───── */
export function ionicModel(api) {
  const root = new THREE.Group(); let step = 0, anim = null; const R3 = Rr[2];
  const ring8 = k0 => Array.from({ length: 8 }, (_, i) => i * Math.PI / 4 + k0);
  const na = atomG(11, { slots: [[0, Math.PI], ring8(Math.PI / 8), [0]] }), cl = atomG(17, { slots: [[0, Math.PI], ring8(Math.PI / 8), ring8(0)] });
  const ne = na.els[2][0].m, gap = cl.els[2][4].m; gap.visible = false;   // فتحة الكلور عند الزاوية π (تواجه الصوديوم)
  na.g.position.x = -2.6; cl.g.position.x = 2.6; root.add(na.g, cl.g);
  const tv = elec([0, 0, 0], .1); root.add(tv); tv.visible = false; const e0 = V(0, 0, 0), e1 = V(0, 0, 0);
  const plus = txt('+', .5, '#fff', 'rgba(214,69,58,.95)'), minus = txt('−', .5, '#fff', 'rgba(47,134,255,.95)'); plus.position.set(0, 1.05, 0); minus.position.set(0, 1.05, 0); plus.visible = minus.visible = false; na.g.add(plus); cl.g.add(minus);
  const bond = new THREE.Group(); bond.add(cylBetween(V(-1.0, 0, 0), V(1.0, 0, 0), .07, mat('#ffd23a', { emissive: '#e0a800', emissiveIntensity: .6, transparent: true, opacity: .85, bump: false }))); bond.visible = false; bond.position.y = -.2; root.add(bond);
  const parts = [pt(root, 'na', 'ذرة الصوديوم', '', [na.nuc, ...na.rings], [-2.6, 1.8, 0]), pt(root, 'cl', 'ذرة الكلور', '', [cl.nuc, ...cl.rings], [2.6, 1.8, 0]),
    pt(root, 'e', 'الإلكترون المنتقل', 'ينتقل الإلكترون الخارجي من الصوديوم إلى الكلور.', [tv, ne], [0, 1.1, 0]), pt(root, 'bond', 'الرابطة الأيونية', 'قوة التجاذب الكهربائي بين الأيون الموجب والأيون السالب.', [bond], [0, -.9, 0])];
  parts[3].hidden = () => step < 3; parts[2].hidden = () => step >= 2;
  const states = [
    { t: 'ذرتان متعادلتان', d: 'ذرة الصوديوم (٢، ٨، ١) وذرة الكلور (٢، ٨، ٧). لا شحنة على أي منهما.' },
    { t: 'انتقال الإلكترون', d: 'ينتقل الإلكترون الوحيد من المستوى الخارجي للصوديوم إلى الكلور ليكمل مستواه الخارجي بثمانية إلكترونات.' },
    { t: 'تكوّن الأيونين', d: 'صار للصوديوم ١١ بروتونًا و١٠ إلكترونات (أيون موجب Na⁺ مستواه الخارجي مكتمل)، وللكلور ١٧ بروتونًا و١٨ إلكترونًا (أيون سالب Cl⁻).' },
    { t: 'الرابطة الأيونية', d: 'ينجذب الأيونان المختلفان في الشحنة أحدهما إلى الآخر فتنشأ الرابطة الأيونية ويتكوّن كلوريد الصوديوم (ملح الطعام).' }];
  const txtOf = () => { const ion = step >= 2; parts[0].name = ion ? 'أيون الصوديوم Na⁺' : 'ذرة الصوديوم'; parts[0].info = ion ? 'فقد إلكترونًا فصار موجب الشحنة، ومستواه الخارجي الثاني مكتمل (٨ إلكترونات).' : 'ثلاثة مستويات: ٢ و٨ وإلكترون واحد خارجي (Na).';
    parts[1].name = ion ? 'أيون الكلوريد Cl⁻' : 'ذرة الكلور'; parts[1].info = ion ? 'اكتسب إلكترونًا فصار سالب الشحنة، ومستواه الخارجي مكتمل (٨ إلكترونات).' : 'ثلاثة مستويات: ٢ و٨ و٧ إلكترونات خارجية؛ تحتاج إلى إلكترون واحد لتكتمل (Cl).'; };
  function apply(i) {
    step = i; const ion = i >= 2; plus.visible = minus.visible = ion; na.rings[2].visible = !ion; ne.visible = i === 0; tv.visible = i >= 1; txtOf();
    const t = i >= 3 ? [-1.55, 1.55] : [-2.6, 2.6]; anim = { t: 0, a: na.g.position.x, b: cl.g.position.x, ta: t[0], tb: t[1], hop: i === 1 }; api.refreshParts && api.refreshParts();
  }
  apply(0);
  return { root, parts, cam: { pos: [0, 5.6, 7.4], target: [0, 0, 0] }, inpage: { pos: [0, 5.8, 7.2], target: [0, 0, 0] }, fit: .9,
    controls: [{ type: 'steps', value: 0, steps: states, on: i => apply(i) }],
    update(dt) {
      if (anim) { anim.t += dt / 1.5; const k = Math.min(1, anim.t), e = k * k * (3 - 2 * k); na.g.position.x = lerp(anim.a, anim.ta, e); cl.g.position.x = lerp(anim.b, anim.tb, e); if (k >= 1) anim = null; }
      if (step === 1) { const k = anim ? Math.min(1, anim.t) : 1, e = k * k * (3 - 2 * k); e0.set(na.g.position.x + R3, 0, 0); e1.set(cl.g.position.x - R3, 0, 0); tv.position.lerpVectors(e0, e1, e); tv.position.y = Math.sin(e * Math.PI) * .8; }
      else if (step >= 2) tv.position.set(cl.g.position.x - R3, 0, 0);
    },
    quiz: [{ q: 'المسِ الإلكترون الذي ينتقل بين الذرتين.', a: 'e' }, { q: 'المسِ ذرة (أو أيون) الصوديوم.', a: 'na' }] };
}

/* ───── ٣) الرابطة الفلزية: بحر من الإلكترونات (الشكل ١٥ ص٢٨) ───── */
export function metallicModel(api) {
  const root = new THREE.Group(); const sp = 1.15, ionR = .46; const ions = [], layers = [new THREE.Group(), new THREE.Group()]; root.add(...layers);
  const im = mat('#c3ccd6', { metalness: .85, roughness: .28, clearcoat: .4 });
  for (let l = 0; l < 2; l++) for (let i = -1; i <= 1; i++) for (let k = -1; k <= 1; k++) { const m = mesh(SPH(ionR), im, [i * sp + (l ? 0 : sp / 2), 0, k * sp]); layers[l].add(m); ions.push(m); }
  layers[0].position.y = -.62; layers[1].position.y = .62;
  const box = { x: 2.4, y: 1.5, z: 1.8 }, els = []; const eg = new THREE.Group(); root.add(eg);
  for (let i = 0; i < 46; i++) { const e = elec([(Math.random() * 2 - 1) * box.x, (Math.random() * 2 - 1) * box.y, (Math.random() * 2 - 1) * box.z], .07); e.userData.v = V(Math.random() - .5, Math.random() - .5, Math.random() - .5).normalize().multiplyScalar(.5 + Math.random() * .5); eg.add(e); els.push(e); }
  const frame = mesh(new THREE.BoxGeometry(box.x * 2 + .3, box.y * 2 + .1, box.z * 2 + .3), glass('#9fd0ff', .06, { roughness: .6 }), [0, 0, 0]); root.add(frame);
  const st = { hammer: false, cur: false, slide: 0, tgt: 0 }; const plus = txt('+', .38, '#fff', 'rgba(214,69,58,.92)'); plus.position.set(0, 1.25, 0); layers[1].children[4].add(plus);
  const parts = [pt(root, 'ion', 'أيونات الفلز الموجبة', 'ذرات فقدت إلكتروناتها الخارجية فصارت أيونات موجبة مرتبة في طبقات.', ions, [1.9, 1.55, 1.2]), pt(root, 'sea', 'بحر الإلكترونات الحرة الحركة', 'إلكترونات المستويات الخارجية غير مرتبطة بذرة معينة، تتحرك بحرية بين الأيونات فتنشأ الرابطة الفلزية وتوصّل التيار الكهربائي.', els, [-1.9, 1.6, -1.2]),
    pt(root, 'layer', 'طبقة من الأيونات', 'عند طرق الفلز تنزلق الطبقات بعضها فوق بعض ولا يتكسر لأن الإلكترونات الحرة تبقي الأيونات متماسكة.', layers[1].children.slice(), [-2.1, .7, 1.6])];
  return { root, parts, cam: { pos: [0, 3.6, 7.6], target: [0, 0, 0] }, inpage: { pos: [0, 3.8, 7.2], target: [0, 0, 0] }, fit: .88,
    controls: [{ type: 'button', label: 'طَرْق الفلز (انزلاق الطبقات)', toggle: true, on: v => { st.tgt = v ? sp * .5 : 0; } }, { type: 'button', label: 'توصيل بطارية (تيار كهربائي)', toggle: true, on: v => { st.cur = v; } }],
    legend: [['#c3ccd6', 'أيونات موجبة'], [COL.e, 'إلكترونات حرة']],
    update(dt) {
      st.slide = lerp(st.slide, st.tgt, Math.min(1, dt * 3)); layers[1].position.x = st.slide;
      for (const e of els) { const v = e.userData.v; e.position.addScaledVector(v, dt * (st.cur ? .8 : 1)); if (st.cur) e.position.x += dt * 1.3;
        if (Math.abs(e.position.x) > box.x) { if (st.cur) e.position.x = -Math.sign(e.position.x) * box.x * .98; else v.x *= -1; } if (Math.abs(e.position.y) > box.y) v.y *= -1; if (Math.abs(e.position.z) > box.z) v.z *= -1; if (Math.random() < dt * .6) v.add(V(Math.random() - .5, Math.random() - .5, Math.random() - .5).multiplyScalar(.4)).setLength(.5 + Math.random() * .6); }
    },
    quiz: [{ q: 'المسِ الجسيمات الحرة الحركة التي تنقل التيار.', a: 'sea' }, { q: 'المسِ الأيونات الموجبة المرتبة في الفلز.', a: 'ion' }] };
}

/* ───── ٤) الرابطة التساهمية: H₂ وCl₂ وCO₂ وN₂ (الشكلان ١٦ و١٧ ص٢٩–٣٠) ───── */
const AT = { H: { r: .26, c: COL.H, cl: .56 }, C: { r: .34, c: COL.C, cl: .82 }, N: { r: .33, c: COL.N, cl: .78 }, O: { r: .33, c: COL.O, cl: .74 }, Cl: { r: .42, c: COL.Cl, cl: .98 } };
const MOLS = [
  { n: 'H₂', k: 'جزيء الهيدروجين', atoms: [['H', -.42], ['H', .42]], bonds: [[0, 1, 1]], lone: [0, 0], bt: 'رابطة تساهمية أحادية: زوج واحد مشترك؛ تصبح لكل ذرة هيدروجين إلكترونان كالهيليوم.' },
  { n: 'Cl₂', k: 'جزيء الكلور', atoms: [['Cl', -.8], ['Cl', .8]], bonds: [[0, 1, 1]], lone: [3, 3], bt: 'رابطة تساهمية أحادية: زوج مشترك؛ يصبح لكل ذرة كلور ثمانية إلكترونات خارجية.' },
  { n: 'CO₂', k: 'ثاني أكسيد الكربون', atoms: [['O', -1.5], ['C', 0], ['O', 1.5]], bonds: [[0, 1, 2], [1, 2, 2]], lone: [2, 0, 2], bt: 'رابطتان ثنائيتان: تتشارك الكربون مع كل أكسجين بزوجين من الإلكترونات.' },
  { n: 'N₂', k: 'جزيء النيتروجين', atoms: [['N', -.62], ['N', .62]], bonds: [[0, 1, 3]], lone: [1, 1], bt: 'رابطة تساهمية ثلاثية: ثلاثة أزواج مشتركة بين ذرتي النيتروجين.' }];
export function covalentModel(api) {
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body); let cur = 0, pairs = [], parts = [], shared = [], lone = [];
  const P = { shared: pt(root, 'shared', 'الأزواج المشتركة (الرابطة)', '', [], [0, 1.45, 0]), lone: pt(root, 'lone', 'أزواج غير رابطة (إثراء)', 'أزواج إلكترونية تبقى على الذرة ولا تشارك في الرابطة.', [], [0, -1.5, 0]) };
  const aPart = [pt(root, 'a0', '', '', [], [0, 0, 0]), pt(root, 'a1', '', '', [], [0, 0, 0]), pt(root, 'a2', '', '', [], [0, 0, 0])];
  function build(i) {
    cur = i; body.clear(); pairs = []; shared = []; lone = []; const M = MOLS[i], at = []; const aObj = [[], [], []];
    M.atoms.forEach(([s, x], k) => { const a = AT[s], core = ball(a.r, a.c, [x, 0, 0], { roughness: .3 }), cloud = ghost(a.cl, a.c, [x, 0, 0], .16); body.add(core, cloud); aObj[k] = [core, cloud]; at.push({ x, a, s });
      const nl = M.lone[k]; for (let q = 0; q < nl; q++) { const dirs = M.atoms.length === 3 ? (k === 1 ? [] : [k === 0 ? Math.PI : 0]) : [k === 0 ? Math.PI : 0]; const base = (dirs[0] || 0) + Math.PI / 2; const ang = (q - (nl - 1) / 2) * (nl === 3 ? 1.0 : nl === 2 ? 1.5 : 1) + (k === 0 ? Math.PI : 0) + (M.atoms.length === 3 ? (k === 0 ? Math.PI : 0) * 0 : 0);
        const th = (k === 0 ? Math.PI : 0) + (q - (nl - 1) / 2) * (nl === 1 ? 0 : nl === 2 ? .95 : .8), rr = a.cl * .62; const cx = x + Math.cos(th) * rr * 1.0, cy = Math.sin(th) * rr; for (const d of [-1, 1]) { const e = elec([cx - Math.sin(th) * .055 * d * 0, cy + Math.cos(th) * .06 * d, 0], .055); body.add(e); lone.push(e); } } });
    M.bonds.forEach(([p, q, ord]) => { const x0 = at[p].x, x1 = at[q].x, mx = (x0 + x1) / 2; for (let j = 0; j < ord; j++) { const off = ord === 1 ? 0 : (j - (ord - 1) / 2) * (ord === 2 ? .46 : .4); const oy = ord === 3 ? [0, .2, -.2][j] : off, oz = ord === 3 ? [.0, -.18, .18][j] * 1 : 0; for (const d of [-1, 1]) { const e = elec([mx + d * .08, oy * (ord === 3 ? 1 : 1) + (ord === 3 ? [.26, -.13, -.13][j] - oy : 0), (ord === 3 ? [0, .24, -.24][j] : 0) + oz * 0], .075); e.userData.b = { x: mx + d * .08, y: e.position.y, z: e.position.z, ph: Math.random() * 6 }; body.add(e); shared.push(e); } } const bar = cylBetween(V(x0, 0, 0), V(x1, 0, 0), .035, mat('#ffffff', { transparent: true, opacity: .12, bump: false })); body.add(bar); });
    P.shared.objs = shared; P.lone.objs = lone; P.shared.info = M.bt; P.lone.hidden = () => !lone.length;
    parts.length = 0; M.atoms.forEach(([s, x], k) => { const ap = aPart[k]; ap.name = 'ذرة ' + ({ H: 'الهيدروجين', C: 'الكربون', N: 'النيتروجين', O: 'الأكسجين', Cl: 'الكلور' })[s] + (M.atoms.length === 3 && k === 0 ? ' (١)' : M.atoms.length === 3 && k === 2 ? ' (٢)' : M.atoms.length === 2 ? (k ? ' (٢)' : ' (١)') : ''); ap.info = 'عدد الإلكترونات الخارجية بعد المشاركة ثمانية' + (s === 'H' ? ' (إلكترونان للهيدروجين)' : '') + '.'; ap.objs = aObj[k]; ap.at.position.set(x, AT[s].cl + .12, 0); parts.push(ap); });
    parts.push(P.shared, P.lone); P.shared.at.position.set(0, 1.45 + (M.atoms.length === 3 ? .35 : 0), 0); P.lone.at.position.set(0, -1.5, 0); api.refreshParts && api.refreshParts();
  }
  build(0);
  return { root, parts, cam: { pos: [0, 1.8, 6.2], target: [0, 0, 0] }, inpage: { pos: [0, 1.6, 6.4], target: [0, 0, 0] }, fit: .95,
    controls: [{ type: 'seg', label: 'اختر الجزيء', options: MOLS.map(m => m.n), value: 0, on: k => { build(k); api.toast && api.toast(MOLS[k].k + ': ' + MOLS[k].bt); } }],
    legend: [[COL.e, 'إلكترونات (المشتركة بين الذرتين في الوسط)']],
    update(dt, t) { for (const e of shared) { const b = e.userData.b; if (b) e.position.set(b.x + Math.sin(t * 3 + b.ph) * .03, b.y + Math.cos(t * 2.4 + b.ph) * .04, b.z); } root.rotation.y = Math.sin(t * .4) * .25; },
    quiz: [{ q: 'المسِ الإلكترونات التي تتشاركها الذرتان.', a: 'shared' }, { q: 'المسِ الذرة الأولى.', a: 'a0' }] };
}

/* ───── ٥) جزيء الماء القطبي (الشكل ١٩ ص٣١) ───── */
export function waterModel(api) {
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const ang = 104.5 * Math.PI / 180, d = .95, hx = Math.sin(ang / 2) * d, hy = Math.cos(ang / 2) * d;
  const O = ball(.5, COL.O, [0, 0, 0]), H1 = ball(.28, COL.H, [-hx, hy, 0]), H2 = ball(.28, COL.H, [hx, hy, 0]);
  const cO = ghost(.95, '#ff6a5a', [0, -.12, 0], .22), c1 = ghost(.55, '#5aa0ff', [-hx, hy + .1, 0], .2), c2 = ghost(.55, '#5aa0ff', [hx, hy + .1, 0], .2);
  const b1 = cylBetween(V(0, 0, 0), V(-hx, hy, 0), .07, mat('#d9dee5', { bump: false })), b2 = cylBetween(V(0, 0, 0), V(hx, hy, 0), .07, mat('#d9dee5', { bump: false }));
  body.add(O, H1, H2, cO, c1, c2, b1, b2);
  const dip = new THREE.ArrowHelper(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, -.9, 0), 1.7, 0xf0b429, .3, .22); dip.visible = false; body.add(dip);
  const bal = ball(.55, '#e04a6a', [3.0, .2, 0], { transparent: true, opacity: .92 }); const sign = txt('−', .5, '#fff', 'rgba(0,0,0,0)'); sign.position.set(0, 0, .6); bal.add(sign); root.add(bal);
  const st = { eld: false, bx: 3.0 };
  const parts = [pt(root, 'o', 'ذرة الأكسجين (شحنة جزئية سالبة δ−)', 'الأكسجين أقوى جذبًا للإلكترونات المشتركة، فيحمل الجانب القريب منه شحنة جزئية سالبة.', [O, cO], [0, -1.15, 0]),
    pt(root, 'h', 'ذرتا الهيدروجين (شحنة جزئية موجبة δ+)', 'تبتعد عنهما الإلكترونات قليلًا فتحملان شحنة جزئية موجبة.', [H1, H2, c1, c2], [0, hy + 1.1, 0]),
    pt(root, 'bond', 'الرابطتان التساهميتان القطبيتان', 'تشارك الأكسجين مع كل هيدروجين بزوج إلكتروني، لكن المشاركة غير متساوية فالرابطة قطبية. الزاوية بينهما ≈ ١٠٤٫٥° (إثراء).', [b1, b2], [-hx - .9, hy * .5, 0]),
    pt(root, 'bal', 'بالون مشحون بالسالب (إثراء)', 'تجربة الشكل ١٩: يجذب البالون المشحون جانب الماء الموجب فينحني الماء نحوه.', [bal], [3.0, 1.0, 0])];
  return { root, parts, cam: { pos: [0, 1.4, 7], target: [.9, .3, 0] }, inpage: { pos: [0, 1.4, 7.2], target: [.9, .3, 0] }, fit: .9,
    controls: [{ type: 'button', label: 'إظهار سهم القطبية (إثراء)', toggle: true, on: v => { dip.visible = v; } }, { type: 'button', label: 'تقريب البالون المشحون', toggle: true, on: v => { st.eld = v; } }],
    legend: [[COL.O, 'أكسجين δ−'], ['#dfe6ee', 'هيدروجين δ+']],
    update(dt) { st.bx = lerp(st.bx, st.eld ? 1.9 : 3.0, Math.min(1, dt * 2.5)); bal.position.x = st.bx; body.rotation.z = lerp(body.rotation.z, st.eld ? -Math.atan2(1.0, 1) * .55 * (3.0 - st.bx) / 1.1 * -1 : 0, Math.min(1, dt * 3)); },
    quiz: [{ q: 'المسِ الجانب ذا الشحنة الجزئية السالبة.', a: 'o' }, { q: 'المسِ ذرتي الهيدروجين.', a: 'h' }] };
}

/* ───── ٦) الميزان وحفظ الكتلة (الشكل ٢٣ ص٥٠) ───── */
export function balanceModel(api) {
  const root = new THREE.Group(); const stand = mesh(new THREE.CylinderGeometry(.12, .2, 2.4, 20), mat('#8a93a0'), [0, -1.2, 0]), base = mesh(new THREE.CylinderGeometry(1.0, 1.1, .2, 28), mat('#6f7884'), [0, -2.4, 0]);
  const beam = new THREE.Group(); beam.position.y = 0; const bar = mesh(new THREE.BoxGeometry(5.6, .14, .3), mat('#b0b9c4')); beam.add(bar);
  const mkPan = x => { const p = new THREE.Group(); p.position.set(x, -1.0, 0); p.add(mesh(new THREE.CylinderGeometry(.85, .85, .08, 28), mat('#c9d0d8'), [0, -.5, 0])); for (const s of [-.6, .6]) p.add(mesh(new THREE.CylinderGeometry(.02, .02, .9, 6), mat('#777'), [s, .45, 0])); beam.add(p); return p; };
  const pl = mkPan(-2.5), pr = mkPan(2.5);
  const fl = new THREE.Group(); fl.add(mesh(new THREE.SphereGeometry(.55, 30, 22), glass('#cfe6ff', .25), [0, .0, 0]), mesh(new THREE.CylinderGeometry(.18, .18, .5, 20), glass('#cfe6ff', .25), [0, .7, 0])); fl.add(ball(.22, '#e0a02a', [0, -.15, 0], { transparent: true, opacity: .85 })); fl.position.y = -.4; pl.add(fl);
  const fr = fl.clone(); pr.add(fr);
  const gas = []; for (let i = 0; i < 8; i++) { const g = ball(.07, '#bfe3ff', [0, 0, 0], { transparent: true, opacity: .8 }); g.visible = false; gas.push(g); pr.add(g); }
  root.add(stand, base, beam); beam.position.y = .8;
  const st = { open: false, tilt: 0 }; const mp = txt('٢٠ جم', .34, '#fff', 'rgba(25,60,110,.9)'), mq = txt('٢٠ جم', .34, '#fff', 'rgba(25,60,110,.9)'); mp.position.set(0, -1.7, 0); mq.position.set(0, -1.7, 0); pl.add(mp); pr.add(mq);
  const parts = [pt(root, 'l', 'الكفة اليسرى: المتفاعلات قبل التفاعل', 'كتلة المتفاعلات قبل التفاعل.', [pl], [-2.5, -.3, 0]), pt(root, 'r', 'الكفة اليمنى: النواتج', 'في وعاء مغلق تبقى الكتلة نفسها، وفي المفتوح قد يتسرب غاز فتنقص الكتلة المقيسة.', [pr], [2.5, -.3, 0]), pt(root, 'b', 'ذراع الميزان', 'يتزن الذراع حين تتساوى الكتلتان: قانون حفظ الكتلة.', [bar], [0, 1.4, 0])];
  return { root, parts, cam: { pos: [0, 1.2, 8.5], target: [0, -.4, 0] }, inpage: { pos: [0, 1.2, 8.6], target: [0, -.4, 0] }, fit: .9,
    controls: [{ type: 'button', label: 'فتح الوعاء وتسرّب الغاز', toggle: true, on: v => { st.open = v; mq.visible = true; } }], legend: [],
    update(dt, t) { const tgt = st.open ? .09 : 0; st.tilt = lerp(st.tilt, tgt, Math.min(1, dt * 2)); beam.rotation.z = st.tilt; pl.rotation.z = -st.tilt; pr.rotation.z = -st.tilt; { const w = st.open ? '١٨ جم' : '٢٠ جم'; if (mq.userData.w !== w) { mq.userData.w = w; setTxt(mq, w, '#fff'); } } gas.forEach((g, i) => { g.visible = st.open; if (st.open) { const k = (t * .5 + i / 8) % 1; g.position.set(Math.sin(i * 2.3) * .3, .8 + k * 2.2, 0); } }); },
    quiz: [{ q: 'المسِ الكفة التي تحوي المتفاعلات.', a: 'l' }] };
}

/* ───── ٧) المحوّل الحفّاز (الشكل ٢٠ ص٦٢) ───── */
export function converterModel(api) {
  const root = new THREE.Group(); const shell = mesh(new THREE.CylinderGeometry(1.0, 1.0, 5, 40, 1, true), glass('#9fb0c0', .3, { side: THREE.DoubleSide })); shell.rotation.z = Math.PI / 2; root.add(shell);
  const beads = []; for (let i = 0; i < 40; i++) { const b = ball(.13, '#e5c254', [-1.0 + (i % 8) * .29 - .0, Math.sin(i * 1.7) * .62, Math.cos(i * 2.1) * .62], { metalness: .8, roughness: .25 }); b.position.x = -1.2 + (i % 9) * .3; root.add(b); beads.push(b); }
  const mol = [], N = 14; for (let i = 0; i < N; i++) { const g = new THREE.Group(); g.add(ball(.16, COL.C, [0, 0, 0]), ball(.16, COL.O, [.26, 0, 0])); const o2 = ball(.16, COL.O, [.26, 0, 0]); o2.visible = false; g.add(o2); g.userData = { k: i / N, o2, y: (Math.random() * 2 - 1) * .5, z: (Math.random() * 2 - 1) * .5 }; root.add(g); mol.push(g); }
  const lbl1 = txt('CO سام', .3, '#fff', 'rgba(180,40,40,.9)'); lbl1.position.set(-2.7, 1.0, 0); const lbl2 = txt('CO₂ أقل ضررًا', .3, '#fff', 'rgba(40,130,70,.9)'); lbl2.position.set(2.7, 1.0, 0); root.add(lbl1, lbl2);
  const parts = [pt(root, 'cat', 'خرزات العامل المحفز (البلاتين)', 'مغطاة بفلز البلاتين؛ تسرّع تحويل CO إلى CO₂ دون أن تُستهلك.', beads, [0, 1.3, 0]), pt(root, 'sh', 'الغلاف الخارجي', 'يحيط بالخرزات ويمرّر عادم السيارة خلالها.', [shell], [0, -1.35, 0]), pt(root, 'gas', 'جزيئات العادم', 'يدخل أول أكسيد الكربون CO ويخرج ثاني أكسيد الكربون CO₂.', mol, [-2.3, -.7, 0])];
  return { root, parts, cam: { pos: [0, 2.2, 7], target: [0, 0, 0] }, inpage: { pos: [0, 2, 7.2], target: [0, 0, 0] }, fit: .88, controls: [], legend: [[COL.C, 'كربون'], [COL.O, 'أكسجين'], ['#e5c254', 'بلاتين']],
    update(dt, t) { mol.forEach(g => { const u = g.userData; u.k = (u.k + dt * .12) % 1; g.position.set(-2.4 + u.k * 4.8, u.y + Math.sin(t * 3 + u.k * 9) * .05, u.z); u.o2.visible = u.k > .5; }); },
    quiz: [{ q: 'المسِ المادة التي تسرّع التفاعل دون أن تُستهلك.', a: 'cat' }] };
}

/* ───── ٨) مساحة السطح (الشكل ١٧ ص٦٠) ───── */
export function surfaceModel(api) {
  const root = new THREE.Group(), g = new THREE.Group(); root.add(g); let n = 1;
  const info = txt('', .3, '#fff', 'rgba(25,60,110,.92)'); info.position.set(0, 2.4, 0); root.add(info);
  const part = pt(root, 'cubes', 'مكعبات المادة', '', [], [2.2, 1.2, 0]);
  const rebuild = () => { g.clear(); const s = 2.0 / n, gap = n > 1 ? .08 : 0, cm = mat('#4f8fe0', { roughness: .35 }); const o = -(n - 1) * (s + gap) / 2; const arr = []; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) { const c = mesh(new THREE.BoxGeometry(s, s, s), cm, [o + i * (s + gap), o + j * (s + gap), o + k * (s + gap)]); g.add(c); arr.push(c); } part.objs = arr; const cnt = n * n * n, area = 6 * cnt * (2 / n) * (2 / n); part.info = 'عدد المكعبات ' + AR(cnt) + '، ومجموع مساحة السطح المعرّض ' + AR(area) + ' وحدة مربعة؛ كلما قُطّعت المادة زادت مساحة سطحها فزادت سرعة التفاعل.'; setTxt(info, 'المكعبات: ' + AR(cnt) + ' — مساحة السطح: ' + AR(area)); api.refreshParts && api.refreshParts(); };
  rebuild();
  return { root, parts: [part], cam: { pos: [0, 2.2, 7], target: [0, 0, 0] }, inpage: { pos: [0, 2, 7.2], target: [0, 0, 0] }, fit: .9,
    controls: [{ type: 'slider', label: 'تقطيع المكعب إلى (ن × ن × ن) قطعة', min: 1, max: 4, step: 1, value: 1, fmt: v => AR(v), on: v => { n = v; rebuild(); } }], legend: [],
    update(dt, t) { g.rotation.y = t * .35; g.rotation.x = .35; }, quiz: [{ q: 'المسِ المكعبات.', a: 'cubes' }] };
}

/* ═════════ الوحدة الخامسة والسادسة ═════════ */
const lab = (t, s = .32, c = '#fff', b = 'rgba(25,60,110,.92)') => txt(t, s, c, b);
const setL = (sp, w, c = '#fff') => { if (sp.userData.w !== w) { sp.userData.w = w; setTxt(sp, w, c); } };
const floor = (root, w = 9, d = 5, y = 0, c = '#cfd8e3') => { const f = mesh(new THREE.BoxGeometry(w, .1, d), mat(c, { roughness: .85, bump: false }), [0, y - .05, 0]); root.add(f); return f; };
const arrowObj = (c) => { const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ color: c, roughness: .4, emissive: c, emissiveIntensity: .25 }); const sh = new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, 1, 12), m), hd = new THREE.Mesh(new THREE.ConeGeometry(.24, .4, 16), m); g.add(sh, hd); g.userData = { sh, hd }; return g; };
const setArrow = (a, o, d, len) => { a.visible = len > .05; if (!a.visible) return; a.position.copy(o); a.quaternion.setFromUnitVectors(V(0, 1, 0), d.clone().normalize()); const hl = Math.min(.4, len * .45), { sh, hd } = a.userData; sh.scale.set(1, Math.max(.01, len - hl), 1); sh.position.y = (len - hl) / 2; hd.scale.set(1, hl / .4, 1); hd.position.y = len - hl / 2; };

/* ───── ٩) المسافة والإزاحة (الشكل ٣ ص٨١) ───── */
export function pathModel(api) {
  const root = new THREE.Group(); floor(root, 8, 6, 0, '#b8d8b0');
  const W = [V(-3, 0, 2), V(1, 0, 2), V(1, 0, -1.2), V(-1, 0, -1.2)]; const Ls = [4, 3.2, 2]; const tot = 9.2;
  const trail = tube(W, .05, mat('#ffcf4a', { bump: false }), 60, 6); root.add(trail);
  const man = new THREE.Group(); man.add(ball(.2, '#3d6fe0', [0, .55, 0]), mesh(new THREE.CylinderGeometry(.16, .2, .55, 16), mat('#3d6fe0'), [0, .25, 0])); root.add(man);
  const start = ball(.14, '#e0453b', [-3, .15, 2]); root.add(start);
  const disp = arrowObj(0x2ee6a8); root.add(disp); const dst = lab('', .34), dsp = lab('', .34, '#073', 'rgba(210,255,235,.95)'); dst.position.set(1.2, 2.6, -2.6); dsp.position.set(1.2, 3.3, -2.6); root.add(dst, dsp);
  const st = { s: 9.2 };
  const at = s => { let r = s; for (let i = 0; i < 3; i++) { if (r <= Ls[i]) return W[i].clone().lerp(W[i + 1], r / Ls[i]); r -= Ls[i]; } return W[3].clone(); };
  const upd = () => { const p = at(st.s); man.position.copy(p); const d = p.clone().sub(W[0]); setArrow(disp, W[0].clone().setY(.15), d, d.length()); const L = d.length(); setL(dst, 'المسافة = ' + AR(st.s.toFixed(1).replace('.', '٫')) + ' م'); setL(dsp, 'الإزاحة = ' + AR(L.toFixed(1).replace('.', '٫')) + ' م', '#073'); };
  const parts = [pt(root, 'start', 'نقطة البداية (النقطة المرجعية)', 'تُقاس منها الإزاحة، وتبدأ منها المسافة.', [start], [-3, .8, 2]), pt(root, 'route', 'المسار الفعلي (المسافة)', 'طول المسار الذي سلكه المتحرك بالكامل: ٤ م + ٣٫٢ م + ٢ م = ٩٫٢ م.', [trail], [1.2, .6, 0.4]), pt(root, 'disp', 'سهم الإزاحة', 'الخط المستقيم من البداية إلى الموضع الحالي مع الاتجاه، وطوله لا يزيد على المسافة.', [disp], [-1.5, .9, 1.0]), pt(root, 'man', 'المتحرك', 'يتغير موضعه بالنسبة إلى نقطة البداية فهو في حالة حركة.', [man], [0, 1.2, 0])];
  parts[3].at.position.set(0, 1.2, 0);
  const upd2 = () => { upd(); parts[3].at.position.copy(man.position).add(V(0, 1.2, 0)); };
  upd2();
  return { root, parts, cam: { pos: [0, 6.5, 7.5], target: [-.5, 0, .4] }, inpage: { pos: [0, 6.5, 7.5], target: [-.5, 0, .4] }, fit: .92,
    controls: [{ type: 'slider', label: 'موضع المتحرك على المسار (م)', min: 0, max: 9.2, step: .2, value: 9.2, fmt: v => AR(v.toFixed(1).replace('.', '٫')), on: v => { st.s = v; upd2(); } }], legend: [['#ffcf4a', 'المسافة (المسار)'], ['#2ee6a8', 'الإزاحة']], update() { }, quiz: [{ q: 'المسِ السهم الذي يمثل الإزاحة.', a: 'disp' }, { q: 'المسِ المسار الذي تُقاس به المسافة.', a: 'route' }] };
}

/* ───── ١٠) تصادم كرتين وحفظ الزخم (الشكل ١٦ ص٩٦) ───── */
export function marblesModel(api) {
  const root = new THREE.Group(); const track = mesh(new THREE.BoxGeometry(9, .1, 1.6), mat('#8a93a0', { bump: false }), [0, -.05, 0]); root.add(track);
  let m1 = 4, m2 = 4, v = 3, mode = 0, t0 = 0, run = false; const A1 = ball(.45, '#ff8a5c', [-3, .45, 0]), B1 = ball(.45, '#59a8ff', [1, .45, 0]); root.add(A1, B1);
  const info = lab('', .34), res = lab('', .34, '#073', 'rgba(210,255,235,.95)'); info.position.set(0, 2.6, 0); res.position.set(0, 2.05, 0); root.add(info, res);
  const parts = [pt(root, 'a', 'الكرة الأولى المتحركة', '', [A1], [-3, 1.2, 0]), pt(root, 'b', 'الكرة الثانية الساكنة', '', [B1], [1, 1.2, 0])];
  const calc = () => { let va, vb; if (mode === 0) { va = (m1 - m2) / (m1 + m2) * v; vb = 2 * m1 / (m1 + m2) * v; } else { va = vb = m1 * v / (m1 + m2); } return [va, vb]; };
  const N1 = x => AR((Math.round(x * 100) / 100).toString().replace('.', '٫'));
  const text = () => { const [va, vb] = calc(); parts[0].info = 'كتلتها ' + N1(m1) + ' كجم وسرعتها قبل التصادم ' + N1(v) + ' م/ث؛ زخمها ' + N1(m1 * v) + ' كجم.م/ث.'; parts[1].info = 'كتلتها ' + N1(m2) + ' كجم وهي ساكنة قبل التصادم؛ زخمها صفر.'; setL(info, 'الزخم الكلي قبل = ' + N1(m1 * v) + ' كجم.م/ث'); setL(res, 'الزخم الكلي بعد = ' + N1(m1 * va + m2 * vb) + ' كجم.م/ث', '#073'); };
  const reset = () => { t0 = 0; run = false; A1.position.x = -3; B1.position.x = 1; A1.scale.setScalar(Math.cbrt(m1 / 4)); B1.scale.setScalar(Math.cbrt(m2 / 4)); A1.position.y = .45 * A1.scale.x; B1.position.y = .45 * B1.scale.x; text(); };
  reset();
  return { root, parts, cam: { pos: [0, 3.2, 8.2], target: [0, .6, 0] }, inpage: { pos: [0, 3.2, 8.2], target: [0, .6, 0] }, fit: .9,
    controls: [{ type: 'slider', label: 'كتلة الكرة الأولى (كجم)', min: 1, max: 10, step: 1, value: 4, fmt: AR, on: x => { m1 = x; reset(); } }, { type: 'slider', label: 'كتلة الكرة الثانية (كجم)', min: 1, max: 10, step: 1, value: 4, fmt: AR, on: x => { m2 = x; reset(); } }, { type: 'seg', label: 'نوع التصادم', options: ['مرن (ترتدان)', 'غير مرن (تلتحمان)'], value: 0, on: k => { mode = k; reset(); } }, { type: 'button', label: 'تشغيل التصادم', toggle: false, on: () => { reset(); run = true; } }], legend: [],
    update(dt) { if (!run) return; t0 += dt; const [va, vb] = calc(); const tc = (1 - (-3)) / v - .0; const hit = (1 - A1.position.x) <= (.45 * (A1.scale.x + B1.scale.x)) && !A1.userData.hit; if (hit) A1.userData.hit = true; if (!A1.userData.hit) A1.position.x += v * dt * .6; else { A1.position.x += va * dt * .6; B1.position.x += vb * dt * .6; } if (A1.position.x > 5 || B1.position.x > 5 || A1.position.x < -5) { run = false; A1.userData.hit = false; } if (!run) A1.userData.hit = false; },
    quiz: [{ q: 'المسِ الكرة الساكنة قبل التصادم.', a: 'b' }] };
}

/* ───── ١١) صندوق وقوى (الشكل ٧ ص١١٤) ───── */
export function forcesModel(api) {
  const root = new THREE.Group(); floor(root, 8, 3); let F = 20, m = 5, x = -2.0, vv = 0; const FK = 12, FS = 15;
  const box = mesh(new THREE.BoxGeometry(1.2, 1, 1.2), mat('#d99a4e', { bump: false }), [x, .5, 0]); root.add(box); const sc = () => { const s = Math.cbrt(m / 5); box.scale.setScalar(s); box.position.y = .5 * s; };
  const aF = arrowObj(0x2ee6a8), aFr = arrowObj(0xe0453b), aW = arrowObj(0x3d6fe0), aN = arrowObj(0xf0b429); root.add(aF, aFr, aW, aN);
  const out = lab('', .34); out.position.set(0, 2.5, 0); root.add(out);
  const parts = [pt(root, 'box', 'الصندوق', '', [box], [x, 1.6, 0]), pt(root, 'push', 'قوة الدفع المطبقة', 'القوة التي يؤثر بها الشخص في الصندوق نحو اليمين.', [aF], [x + 1.4, .5, 0]), pt(root, 'fr', 'قوة الاحتكاك', 'تعاكس الحركة؛ سكوني حتى ١٥ نيوتن ثم انزلاقي ١٢ نيوتن (قيم توضيحية — إثراء).', [aFr], [x - 1.2, .5, 0]), pt(root, 'w', 'الوزن والقوة العمودية', 'الوزن = الكتلة × ٩٫٨ إلى أسفل، وتتزن معه القوة العمودية من الأرض إلى أعلى فلا تغيّر الحركة الرأسية.', [aW, aN], [x, -.5, 0])];
  const N1 = z => AR((Math.round(z * 100) / 100).toString().replace('.', '٫'));
  const upd = (dt) => { const moving = Math.abs(vv) > 1e-3; const fr = moving || F > FS ? FK : F; const net = F - (F > FS || moving ? FK : F); const a = net / m; if (dt) { if (F > FS || moving) { vv = Math.max(0, vv + a * dt); x += vv * dt * .8; if (x > 3.0) { x = -3.0; } } } if (F <= FS && !moving) vv = 0; const s = Math.cbrt(m / 5); box.position.x = x; const y = .5 * s;
    const o = V(x, y, 0.9); setArrow(aF, V(x - .6 * s - F / 9, y, .9), V(1, 0, 0), F / 9); setArrow(aFr, V(x + .6 * s, y, .9), V(-1, 0, 0), (F > FS || moving ? FK : F) / 9);
    setArrow(aW, V(x, y, -.9), V(0, -1, 0), m * 9.8 / 45); setArrow(aN, V(x, y - m * 9.8 / 45, -.9), V(0, 1, 0), m * 9.8 / 45);
    const netF = F > FS || moving ? F - FK : 0; setL(out, 'ق = ' + N1(netF) + ' ن ← ت = ' + N1(netF / m) + ' م/ث²'); parts[0].at.position.set(x, 1.6 * s, 0); parts[1].at.position.set(x - 1.4, .6, 0.9); parts[2].at.position.set(x + .9, .6, .9); parts[3].at.position.set(x, -.2, 0); };
  sc(); upd(0);
  return { root, parts, cam: { pos: [0, 2.6, 6.4], target: [0, .3, 0] }, inpage: { pos: [0, 2.6, 6.4], target: [0, .3, 0] }, fit: .95,
    controls: [{ type: 'slider', label: 'قوة الدفع (نيوتن)', min: 0, max: 40, step: 1, value: 20, fmt: AR, on: v => { F = v; vv = 0; } }, { type: 'slider', label: 'كتلة الصندوق (كجم)', min: 1, max: 20, step: 1, value: 5, fmt: AR, on: v => { m = v; sc(); vv = 0; } }, { type: 'button', label: 'إعادة الصندوق', toggle: false, on: () => { x = -2.5; vv = 0; } }],
    legend: [['#2ee6a8', 'قوة الدفع'], ['#e0453b', 'الاحتكاك'], ['#3d6fe0', 'الوزن'], ['#f0b429', 'القوة العمودية']], update(dt) { upd(dt); }, quiz: [{ q: 'المسِ القوة التي تعاكس الحركة.', a: 'fr' }, { q: 'المسِ قوة الدفع.', a: 'push' }] };
}

/* ───── ١٢) الصاروخ: الفعل ورد الفعل (الشكل ١٧ ص١٢٥) ───── */
export function rocketModel(api) {
  const root = new THREE.Group(); floor(root, 8, 4);
  const body = new THREE.Group(); const cyl = mesh(new THREE.CylinderGeometry(.5, .5, 2.4, 28), mat('#e8edf3', { metalness: .2 }), [0, 1.4, 0]), nose = mesh(new THREE.ConeGeometry(.5, 1, 28), mat('#e0453b'), [0, 3.1, 0]), nz = mesh(new THREE.CylinderGeometry(.3, .5, .4, 20), mat('#555'), [0, .0, 0]);
  const fin1 = mesh(new THREE.BoxGeometry(.9, .8, .08), mat('#e0453b'), [0, .3, 0]); const fin2 = fin1.clone(); fin2.rotation.y = Math.PI / 2; body.add(cyl, nose, nz, fin1, fin2); body.position.y = .5; root.add(body);
  const gas = []; for (let i = 0; i < 26; i++) { const g = ball(.1, '#ffb347', [0, 0, 0], { emissive: '#ff7a00', emissiveIntensity: .8, transparent: true, opacity: .9 }); g.visible = false; root.add(g); gas.push(g); }
  const aF = arrowObj(0x2ee6a8), aR = arrowObj(0xe0453b); root.add(aF, aR); aF.visible = aR.visible = false;
  const st = { go: false, y: 0, v: 0, t: 0 };
  const parts = [pt(root, 'rk', 'الصاروخ (يتأثر برد الفعل)', 'تدفعه الغازات إلى أعلى بقوة رد الفعل، فيتسارع إلى أعلى.', [cyl, nose, fin1, fin2], [1.0, 3.0, 0]), pt(root, 'gas', 'غازات العادم (قوة الفعل)', 'يدفع الصاروخ الغازات إلى أسفل بقوة الفعل (القانون الثالث لنيوتن).', gas, [1.0, .2, 0]), pt(root, 'aR', 'قوة رد الفعل على الصاروخ', 'تتساوى مع قوة الفعل مقدارًا وتعاكسها اتجاهًا.', [aR], [-1.2, 1.5, 0]), pt(root, 'aF', 'قوة الفعل على الغازات', 'قوة دفع الصاروخ للغاز إلى أسفل.', [aF], [-1.2, -.6, 0])];
  return { root, parts, cam: { pos: [0, 4, 9], target: [0, 1.6, 0] }, inpage: { pos: [0, 4, 9], target: [0, 1.6, 0] }, fit: .95,
    controls: [{ type: 'button', label: 'إطلاق الصاروخ', toggle: false, on: () => { st.go = true; st.t = 0; st.v = 0; st.y = 0; } }, { type: 'button', label: 'إعادة', toggle: false, on: () => { st.go = false; st.y = 0; st.v = 0; body.position.y = .5; } }], legend: [['#2ee6a8', 'قوة الفعل (على الغاز)'], ['#e0453b', 'قوة رد الفعل (على الصاروخ)']],
    update(dt, t) { if (st.go) { st.v += 2.2 * dt; st.y += st.v * dt; if (st.y > 4) { st.go = false; } } body.position.y = .5 + st.y; const on = st.go;
      gas.forEach((g, i) => { g.visible = on; if (on) { const k = ((t * 2.2 + i / gas.length) % 1); g.position.set(Math.sin(i * 3.1) * .25 * k, body.position.y - .3 - k * 2.4, Math.cos(i * 2.7) * .25 * k); g.scale.setScalar(1 - .6 * k); } });
      setArrow(aF, V(-1.1, body.position.y - .4, 0), V(0, -1, 0), on ? 1.1 : 0); setArrow(aR, V(-1.1, body.position.y + .4, 0), V(0, 1, 0), on ? 1.1 : 0); },
    quiz: [{ q: 'المسِ غازات العادم التي تؤثر بقوة الفعل.', a: 'gas' }, { q: 'المسِ الجسم الذي يتأثر برد الفعل.', a: 'rk' }] };
}

/* ───── ١٣) سلك فيه تيار والمقاومة (الشكل ٨ ص١٤٧) ───── */
export function wireModel(api) {
  const root = new THREE.Group(); let Lw = 4, thick = 1, V_ = 6; const W0 = new THREE.Group(); root.add(W0);
  const ions = [], els = []; let sh = null;
  const build = () => { W0.clear(); ions.length = 0; els.length = 0; const Lh = Lw * 1.2, R = .55 * thick; sh = mesh(new THREE.CylinderGeometry(R, R, Lh, 32, 1, true), glass('#d99a4e', .28, { side: THREE.DoubleSide }), [0, 0, 0], [0, 0, Math.PI / 2]); W0.add(sh); const nx = Math.round(Lh / .45), ny = Math.max(1, Math.round(R / .28));
    for (let i = 0; i < nx; i++) for (let j = -ny + 1; j < ny; j++) for (const kz of (thick > 1 ? [-1, 0, 1] : [0])) { if (Math.hypot(j * .28, kz * .28) > R * .85) continue; const m = ball(.11, '#aab4c0', [-Lh / 2 + .22 + i * .45, j * .28, kz * .28], { metalness: .8, roughness: .3 }); W0.add(m); ions.push(m); }
    const ne = Math.round(10 + 4 * thick * thick); for (let i = 0; i < ne; i++) { const e = elec([0, 0, 0], .06); e.userData = { x: (Math.random() - .5) * Lh, y: (Math.random() - .5) * R * 1.3, z: (Math.random() - .5) * R * 1.0, Lh, R, ph: Math.random() * 6 }; W0.add(e); els.push(e); } };
  build();
  const bat = mesh(new THREE.BoxGeometry(.8, 1.1, .8), mat('#2a6fb0'), [-4.2, 0, 0]); const cap = mesh(new THREE.BoxGeometry(.5, .2, .5), mat('#c8cfd8'), [-4.2, .65, 0]); root.add(bat, cap);
  const heat = lab('', .32, '#fff', 'rgba(180,60,40,.92)'); heat.position.set(0, 1.9, 0); root.add(heat);
  const parts = [pt(root, 'wire', 'سلك النحاس', '', [], [0, .9, 0]), pt(root, 'ion', 'أيونات الفلز (ذرات النحاس)', 'ثابتة تقريبًا، وتصطدم بها الإلكترونات المتحركة فتنشأ المقاومة.', [], [0, -.9, 0]), pt(root, 'e', 'الإلكترونات الحرة', 'تتحرك خلال السلك من القطب السالب نحو الموجب، وتتصادم مع الأيونات فتتحول طاقتها إلى حرارة.', [], [-2, .7, 0]), pt(root, 'bat', 'البطارية (مصدر الجهد)', 'تدفع الإلكترونات خلال السلك؛ فرق الجهد أكبر يعني سرعة انجراف أكبر.', [bat], [-4.2, 1.3, 0])];
  const sync = () => { parts[0].objs = [sh]; parts[0].info = 'الطول ' + AR(Lw) + '، والمقطع ' + (thick > 1 ? 'سميك' : 'رفيع') + '؛ المقاومة أكبر للأطول والأرفع.'; parts[1].objs = ions; parts[2].objs = els; api.refreshParts && api.refreshParts(); };
  sync();
  return { root, parts, cam: { pos: [0, 2.8, 8.5], target: [-.5, 0, 0] }, inpage: { pos: [0, 2.8, 8.5], target: [-.5, 0, 0] }, fit: .9,
    controls: [{ type: 'slider', label: 'طول السلك', min: 2, max: 6, step: 1, value: 4, fmt: AR, on: v => { Lw = v; build(); sync(); } }, { type: 'seg', label: 'مساحة المقطع', options: ['رفيع', 'سميك'], value: 0, on: k => { thick = k ? 1.8 : 1; build(); sync(); } }, { type: 'slider', label: 'فرق الجهد (فولت)', min: 1, max: 12, step: 1, value: 6, fmt: AR, on: v => { V_ = v; } }], legend: [['#aab4c0', 'أيونات الفلز'], [COL.e, 'إلكترونات']],
    update(dt, t) { const spd = V_ * .12; for (const e of els) { const u = e.userData; u.x += spd * dt; u.ph += dt * 6; if (u.x > u.Lh / 2) u.x -= u.Lh; e.position.set(u.x, u.y + Math.sin(u.ph * (1 + Lw * .1)) * .08, u.z); } const R = Lw * (thick > 1 ? .55 : 1.0) * 1; const q = Math.round(V_ / (Lw * (thick > 1 ? .5 : 1))); setL(heat, 'مقاومة أكبر ← تصادمات وحرارة أكثر', '#fff'); heat.visible = Lw >= 5 && thick === 1; },
    quiz: [{ q: 'المسِ الجسيمات التي تنقل التيار في السلك.', a: 'e' }, { q: 'المسِ الأيونات الثابتة التي تصطدم بها الإلكترونات.', a: 'ion' }] };
}

/* ───── ١٤) دائرة التوالي والتوازي (الشكل ١٢ ص١٥٢) ───── */
export function circ3dModel(api) {
  const root = new THREE.Group(); floor(root, 9, 5, -1.2, '#d6dde6'); let mode = 0, removed = false; const dyn = new THREE.Group(); root.add(dyn); let lamps = [], flow = [], path = null, lit = [];
  const wm = mat('#c9892b', { bump: false, metalness: .6 });
  const parts = [pt(root, 'bat', 'البطارية', 'مصدر الجهد الكهربائي الذي يدفع الشحنات.', [], [-3.4, 1.2, 0]), pt(root, 'lamps', 'المصابيح', '', [], [0, 1.6, 0]), pt(root, 'wire', 'الأسلاك الموصلة', 'تنقل الإلكترونات بين البطارية والمصابيح.', [], [3.4, 0, 0])];
  const build = () => { dyn.clear(); lamps = []; flow = []; const bat = mesh(new THREE.BoxGeometry(.8, 1.3, .8), mat('#2a6fb0'), [-3.4, 0, 0]); dyn.add(bat); const pts = []; const L = [];
    const lampAt = (x, y) => { const b = ball(.38, '#fff3b0', [x, y, 0], { emissive: '#ffd54a', emissiveIntensity: 1, transparent: true, opacity: .95 }); const bs = mesh(new THREE.CylinderGeometry(.18, .22, .3, 16), mat('#666'), [x, y - .45, 0]); dyn.add(b, bs); lamps.push(b); return b; };
    if (mode === 0) { const pts = [V(-3.4, .7, 0), V(-3.4, 1.8, 0), V(3.4, 1.8, 0), V(3.4, -1.0, 0), V(-3.4, -1.0, 0), V(-3.4, -.7, 0)]; dyn.add(tube(pts, .05, wm, 80, 6)); [-1.6, 0, 1.6].forEach(x => lampAt(x, 1.8)); path = pts; }
    else { const pts = [V(-3.4, .7, 0), V(-3.4, 1.8, 0), V(3.4, 1.8, 0), V(3.4, -1.0, 0), V(-3.4, -1.0, 0), V(-3.4, -.7, 0)]; dyn.add(tube(pts, .05, wm, 80, 6)); [-1.6, 0, 1.6].forEach(x => { dyn.add(tube([V(x, 1.8, 0), V(x, .3, 0), V(x, -1.0, 0)], .05, wm, 12, 6)); lampAt(x, .3); }); path = pts; }
    for (let i = 0; i < 20; i++) { const e = elec([0, 0, 0], .07); dyn.add(e); flow.push(e); }
    parts[0].objs = [bat]; parts[1].objs = lamps; parts[1].name = mode ? 'المصابيح الثلاثة (متوازية)' : 'المصابيح الثلاثة (متوالية)'; parts[1].info = mode ? 'لكل مصباح مسار مستقل للتيار؛ فإذا فُصل أحدها استمر الآخران في الإضاءة.' : 'مسار واحد للتيار؛ فإذا فُصل أي مصباح انقطع التيار عن الجميع.'; parts[2].objs = []; api.refreshParts && api.refreshParts(); };
  build();
  const on = () => mode === 1 || !removed;
  return { root, parts, cam: { pos: [0, 2.8, 9], target: [0, .5, 0] }, inpage: { pos: [0, 2.8, 9], target: [0, .5, 0] }, fit: .88,
    controls: [{ type: 'seg', label: 'طريقة التوصيل', options: ['على التوالي', 'على التوازي'], value: 0, on: k => { mode = k; removed = false; build(); } }, { type: 'button', label: 'فصل أحد المصابيح (الأوسط)', toggle: true, on: v => { removed = v; } }], legend: [],
    update(dt, t) { const c = new THREE.Curve(); const total = 1; lamps.forEach((l, i) => { let lit = true; if (removed && i === 1) lit = false; if (mode === 0 && removed) lit = false; l.material.emissiveIntensity = lit ? 1 : 0; l.material.color.set(lit ? '#fff3b0' : '#aab'); }); const cur = on() ? 1 : 0; flow.forEach((e, i) => { e.visible = cur > 0; if (cur) { const k = ((t * .1 + i / flow.length) % 1) * (path.length - 1); const a = Math.floor(k), f = k - a; e.position.copy(path[a]).lerp(path[Math.min(a + 1, path.length - 1)], f); } }); },
    quiz: [{ q: 'المسِ مصدر الجهد.', a: 'bat' }] };
}

/* ───── ١٥) المغناطيس القضيبي والمجال (الشكل ٢ ص١٦٧) ───── */
export function barModel(api) {
  const root = new THREE.Group(); let flip = false; const mag = new THREE.Group(); root.add(mag);
  const n = mesh(new THREE.BoxGeometry(1.5, .6, .6), mat('#e0453b'), [-.75, 0, 0]), s = mesh(new THREE.BoxGeometry(1.5, .6, .6), mat('#3d6fe0'), [.75, 0, 0]); const tn = txt('N', .5, '#fff', 'rgba(0,0,0,0)'), ts = txt('S', .5, '#fff', 'rgba(0,0,0,0)'); tn.position.set(-.75, 0, .4); ts.position.set(.75, 0, .4); mag.add(n, s, tn, ts);
  const lines = []; const lm = mat('#ffd166', { bump: false, emissive: '#cc9a00', emissiveIntensity: .4 }); const lg = new THREE.Group(); root.add(lg);
  const mk = () => { lg.clear(); lines.length = 0; for (const k of [1, 2, 3]) for (const ph of [0, 1.05, 2.1, 3.14, 4.19, 5.24]) { const pts = []; const a = 1.6 + k * .9, b = .55 + k * .55; for (let i = 0; i <= 32; i++) { const th = Math.PI * i / 32; const x = -(Math.cos(th) * a), r = Math.sin(th) * b + .15; pts.push(V(x * (flip ? -1 : 1), Math.cos(ph) * r, Math.sin(ph) * r)); } const tb = tube(pts, .018, lm, 40, 5); lg.add(tb); lines.push(tb); } };
  mk();
  const needles = []; for (let i = 0; i < 6; i++) { const g = new THREE.Group(); const a = mesh(new THREE.ConeGeometry(.08, .45, 12), mat('#e0453b'), [0, .22, 0]), b = mesh(new THREE.ConeGeometry(.08, .45, 12), mat('#f4f4f4'), [0, -.22, 0], [Math.PI, 0, 0]); g.add(a, b); const ang = i / 6 * Math.PI * 2 + .3; g.position.set(Math.cos(ang) * 3.4 * .75, Math.sin(ang) * 2.2 * .75, 0); g.userData.p = g.position.clone(); root.add(g); needles.push(g); }
  const parts = [pt(root, 'N', 'القطب الشمالي (N)', 'تخرج منه خطوط المجال المغناطيسي.', [n, tn], [-.75, .9, 0]), pt(root, 'S', 'القطب الجنوبي (S)', 'تدخل إليه خطوط المجال المغناطيسي.', [s, ts], [.75, .9, 0]), pt(root, 'f', 'خطوط المجال المغناطيسي', 'تمثل اتجاه المجال: من N إلى S خارج المغناطيس، وتتقارب عند القطبين حيث القوة أكبر.', lines, [0, 2.3, 0]), pt(root, 'c', 'إبر البوصلة (إثراء)', 'تصطف كل إبرة مع اتجاه المجال عند موضعها؛ طرفها الأحمر يشير إلى القطب الجنوبي للمغناطيس.', needles.flatMap(g => g.children), [2.5, -1.7, 0])];
  const field = (p) => { const dn = p.clone().sub(V(flip ? .75 : -.75, 0, 0)), ds = p.clone().sub(V(flip ? -.75 : .75, 0, 0)); const f = new THREE.Vector3(); f.addScaledVector(dn, 1 / Math.pow(dn.length(), 3)); f.addScaledVector(ds, -1 / Math.pow(ds.length(), 3)); return f; };
  return { root, parts, cam: { pos: [0, 3, 8.5], target: [0, 0, 0] }, inpage: { pos: [0, 3, 8.5], target: [0, 0, 0] }, fit: .9,
    controls: [{ type: 'button', label: 'عكس قطبي المغناطيس', toggle: true, on: v => { flip = v; n.material.color.set(v ? '#3d6fe0' : '#e0453b'); s.material.color.set(v ? '#e0453b' : '#3d6fe0'); setTxt(tn, v ? 'S' : 'N', '#fff'); setTxt(ts, v ? 'N' : 'S', '#fff'); parts[0].name = v ? 'القطب الجنوبي (S)' : 'القطب الشمالي (N)'; parts[1].name = v ? 'القطب الشمالي (N)' : 'القطب الجنوبي (S)'; mk(); parts[2].objs = lines; api.refreshParts && api.refreshParts(); } }, { type: 'button', label: 'إظهار الخطوط', toggle: true, on: v => { lg.visible = !v; } }], legend: [['#e0453b', 'N'], ['#3d6fe0', 'S']],
    update(dt) { needles.forEach(g => { const f = field(g.userData.p); const ang = Math.atan2(f.y, f.x) - Math.PI / 2; g.rotation.z += (ang - g.rotation.z) * Math.min(1, dt * 6) * 0 + Math.atan2(Math.sin(ang - g.rotation.z), Math.cos(ang - g.rotation.z)) * Math.min(1, dt * 6); }); },
    quiz: [{ q: 'المسِ القطب الذي تخرج منه خطوط المجال.', a: 'N' }, { q: 'المسِ خطوط المجال المغناطيسي.', a: 'f' }] };
}

/* ───── ١٦) المغناطيس الكهربائي (الشكل ١٠ ص١٧٤) ───── */
export function emagModel(api) {
  const root = new THREE.Group(); floor(root, 9, 5, -1.1, '#d6dde6'); let N = 12, I = 3, core = true, power = true;
  const nail = mesh(new THREE.CylinderGeometry(.2, .2, 3.6, 20), mat('#9aa6b2', { metalness: .85, roughness: .3 }), [0, 0, 0], [0, 0, Math.PI / 2]); root.add(nail);
  const coilG = new THREE.Group(); root.add(coilG); const clipG = new THREE.Group(); root.add(clipG); const bat = mesh(new THREE.BoxGeometry(.8, 1.2, .8), mat('#2a6fb0'), [-3.6, -.4, 0]); root.add(bat);
  const wm = mat('#c9892b', { bump: false, metalness: .6 }); const clips = []; for (let i = 0; i < 16; i++) { const c = mesh(new THREE.TorusGeometry(.1, .018, 8, 20), mat('#cfd6de', { metalness: .9, roughness: .3, bump: false }), [0, 0, 0]); clipG.add(c); clips.push(c); }
  const cnt = lab('', .34); cnt.position.set(0, 2.3, 0); root.add(cnt); const coilObjs = [];
  const buildCoil = () => { coilG.clear(); coilObjs.length = 0; const turns = Math.max(3, Math.round(N * .55)), pts = []; for (let i = 0; i <= turns * 14; i++) { const a = i / 14 * Math.PI * 2, x = -1.5 + 3.0 * i / (turns * 14); pts.push(V(x, Math.cos(a) * .36, Math.sin(a) * .36)); } const t = tube(pts, .035, wm, turns * 18, 6); coilG.add(t); coilObjs.push(t); const lead = tube([V(-3.6, .2, 0), V(-3.6, 1.2, 0), V(-1.5, 1.2, 0), pts[0]], .035, wm, 30, 6); coilG.add(lead); coilObjs.push(lead); const lead2 = tube([pts[pts.length - 1], V(1.5, -1.0, 0), V(-3.6, -1.0, 0), V(-3.6, -.9, 0)], .035, wm, 30, 6); coilG.add(lead2); coilObjs.push(lead2); parts[0].objs = coilObjs; };
  const parts = [pt(root, 'coil', 'ملف السلك الملفوف', 'كلما زاد عدد اللفات زاد المجال المغناطيسي.', [], [0, .9, 0]), pt(root, 'core', 'القلب الحديدي (مسمار)', 'يقوّي المجال المغناطيسي عدة مرات.', [nail], [-1.9, -.7, 0]), pt(root, 'bat', 'البطارية', 'تمد الملف بتيار كهربائي؛ كلما زاد التيار زاد المجال.', [bat], [-3.6, .5, 0]), pt(root, 'clips', 'مشابك الورق المنجذبة', '', clips, [2.8, -1.0, 0])];
  const N1 = AR; const calc = () => (core && power ? Math.min(16, Math.floor(N * I / 25 * 1.0)) : 0);
  const sync = () => { buildCoil(); parts[3].info = 'عددها يتناسب مع عدد اللفات وشدة التيار (نموذج تقريبي): ' + N1(calc()) + ' مشبكًا.'; nail.material.color.set(core ? '#9aa6b2' : '#9aa6b2'); nail.visible = core; setL(cnt, 'المشابك المنجذبة: ' + N1(calc())); api.refreshParts && api.refreshParts(); };
  sync();
  return { root, parts, cam: { pos: [0, 2.6, 8.5], target: [0, -.2, 0] }, inpage: { pos: [0, 2.6, 8.5], target: [0, -.2, 0] }, fit: .9,
    controls: [{ type: 'slider', label: 'عدد اللفات', min: 5, max: 50, step: 1, value: 12, fmt: AR, on: v => { N = v; sync(); } }, { type: 'slider', label: 'التيار (أمبير)', min: 1, max: 10, step: 1, value: 3, fmt: AR, on: v => { I = v; sync(); } }, { type: 'button', label: 'إزالة القلب الحديدي', toggle: true, on: v => { core = !v; sync(); } }, { type: 'button', label: 'فصل التيار', toggle: true, on: v => { power = !v; sync(); } }], legend: [],
    update(dt, t) { const c = calc(); clips.forEach((cl, i) => { cl.visible = i < c; if (i < c) { const k = i % 4, row = Math.floor(i / 4); cl.position.set(1.95 + row * .06, -.0 - (k - 1.5) * .22, ((i * 7) % 5 - 2) * .1); cl.rotation.set(1.57, 0, i); } }); },
    quiz: [{ q: 'المسِ ما يقوّي المجال المغناطيسي داخل الملف.', a: 'core' }, { q: 'المسِ مشابك الورق المنجذبة.', a: 'clips' }] };
}

const wrap = f => (api, v) => { const m = f(api, v); m.controls = m.controls || []; return m; };
export const BUILD7 = Object.fromEntries(Object.entries({ atom: atomModel, ionic: ionicModel, metallic: metallicModel, covalent: covalentModel, water: waterModel, balance: balanceModel, converter: converterModel, surface: surfaceModel, path: pathModel, marbles: marblesModel, forces: forcesModel, rocket: rocketModel, wire: wireModel, circ3d: circ3dModel, bar: barModel, emag: emagModel }).map(([k, f]) => [k, wrap(f)]));
