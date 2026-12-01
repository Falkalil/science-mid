// مجسّماتٌ جديدةٌ للثاني المتوسط — مطابقةٌ لأشكال الكتاب: ذوبان ملح الطعام في الماء (ص ٤٥)، حالات المادة (ص ٧٢–٧٥)، الجهاز البولي (ص ١٨٣)
import { THREE, mat, mesh, anchor, V, tissue, vessel, organGeo } from './kit.js';
import { txt } from './models6a.js';

const phys = (color, o = {}) => new THREE.MeshPhysicalMaterial(Object.assign({ color, roughness: .3, clearcoat: .7, clearcoatRoughness: .2 }, o));
const rnd = (() => { let s = 11; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();

/* ═════════ جزيءُ الماء: أكسجين أحمر وذرّتا هيدروجين بيضاوان (كما في الشكل ٧ ص ٤٥) ═════════ */
function water(Om, Hm) {
  const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.SphereGeometry(.26, 24, 16), Om));
  const a = 104.5 / 2 * Math.PI / 180;
  for (const s of [-1, 1]) { const h = new THREE.Mesh(new THREE.SphereGeometry(.16, 18, 12), Hm); h.position.set(Math.sin(a) * s * .3, -Math.cos(a) * .3, 0); g.add(h); }
  return g;
}

/* ═════════ ذوبانُ كلوريد الصوديوم في الماء ═════════ */
export function dissolveModel(api) {
  const root = new THREE.Group();
  const NaM = phys('#9a7be0'), ClM = phys('#5cc55a'), OM = phys('#e0453a'), HM = phys('#f4f4f4');
  const ions = [], na = [], cl = [];
  for (let x = 0; x < 3; x++) for (let y = 0; y < 3; y++) for (let z = 0; z < 3; z++) {
    const isNa = (x + y + z) % 2 === 0, m = new THREE.Mesh(new THREE.SphereGeometry(isNa ? .28 : .42, 28, 20), isNa ? NaM : ClM);
    const home = V((x - 1) * .9, (y - 1) * .9 - .6, (z - 1) * .9); m.position.copy(home); root.add(m);
    const it = { m, home, out: V((rnd() - .5) * 6, (rnd() - .2) * 4, (rnd() - .5) * 5), isNa, waters: [] }; ions.push(it); (isNa ? na : cl).push(m);
  }
  const waters = []; for (let i = 0; i < 46; i++) { const w = water(OM, HM); w.position.set((rnd() - .5) * 8, (rnd() - .5) * 5, (rnd() - .5) * 6); w.rotation.set(rnd() * 6, rnd() * 6, rnd() * 6); root.add(w); waters.push({ w, v: V(rnd() - .5, rnd() - .5, rnd() - .5).multiplyScalar(.4) }); }
  // جزيئاتُ ماءٍ ترافقُ الأيوناتِ عند الذوبان (طرفُ الأكسجين نحو Na⁺، وطرفُ الهيدروجين نحو Cl⁻)
  ions.forEach((it, k) => { for (let j = 0; j < 4; j++) { const w = water(OM, HM); w.visible = false; root.add(w); it.waters.push(w); } });
  let f = 0, run = false, spin = true;
  const lbl = [txt('أيون صوديوم Na⁺', .34, '#4a2c9a'), txt('أيون كلوريد Cl⁻', .34, '#1f6b1f'), txt('جزيء ماء H₂O', .34, '#9a2a20')];
  lbl[0].position.set(-1.2, 1.1, 1.4); lbl[1].position.set(1.4, 1.2, 1.2); lbl[2].position.set(0, 2.4, 0); lbl.forEach(l => root.add(l));
  const tmp = V(0, 0, 0);
  return {
    root,
    parts: [
      { id: 'na', name: 'أيون الصوديوم Na⁺', info: 'أيونٌ <b>موجب</b>: فقدت ذرّةُ الصوديوم إلكترونًا. ينجذبُ إليه <b>طرفُ الأكسجين</b> (الشحنة الجزئية السالبة) في جزيء الماء.', objs: na, at: anchor(root, [-.9, -.6, .9]) },
      { id: 'cl', name: 'أيون الكلوريد Cl⁻', info: 'أيونٌ <b>سالب</b>: اكتسبت ذرّةُ الكلور الإلكترونَ المفقود. ينجذبُ إليه <b>طرفا الهيدروجين</b> (الشحنة الجزئية الموجبة) في جزيء الماء.', objs: cl, at: anchor(root, [.9, .3, .9]) },
      { id: 'w', name: 'جزيء الماء (قطبي)', info: 'جزيءٌ <b>قطبي</b>: الأكسجين (أحمر) يحملُ شحنةً جزئيةً سالبة، والهيدروجين (أبيض) شحنةً جزئيةً موجبة؛ لذلك يذيبُ الماءُ المركّباتِ الأيونية.', objs: waters.map(w => w.w.children[0]), at: anchor(root, [0, 2, 0]) },
    ],
    update(dt, t) {
      if (spin) root.rotation.y += dt * .2;
      if (run) f = Math.min(1, f + dt * .12);
      ions.forEach((it, k) => { const d = Math.min(1, Math.max(0, f * 1.6 - (k % 9) / 9 * .6)); tmp.copy(it.home).lerp(it.out, d); it.m.position.copy(tmp).add(V(Math.sin(t * 2 + k) * .05 * d, Math.cos(t * 1.7 + k) * .05 * d, 0));
        it.waters.forEach((w, j) => { w.visible = d > .3; const a = j / 4 * Math.PI * 2 + t * .5, r = it.isNa ? .62 : .78; w.position.set(it.m.position.x + Math.cos(a) * r, it.m.position.y + Math.sin(a) * r, it.m.position.z + (j % 2 ? .3 : -.3)); w.lookAt(it.m.position); if (!it.isNa) w.rotateY(Math.PI); }); });
      waters.forEach(o => { o.w.position.addScaledVector(o.v, dt); ['x', 'y', 'z'].forEach((a, i) => { const L = [4, 2.6, 3][i]; if (Math.abs(o.w.position[a]) > L) o.v[a] *= -1; }); o.w.rotation.x += dt * .3; });
    },
    cam: { pos: [0, 1.5, 10], target: [0, 0, 0] }, inpage: { pos: [0, 1, 9.5], target: [0, 0, 0] },
    controls: [
      { type: 'button', label: '💧 ابدأ الذوبان', toggle: true, on: v => { run = v; if (v) api.toast('جزيئاتُ الماء القطبية تجذبُ الأيونات: طرفُ الأكسجين نحو Na⁺، وطرفُ الهيدروجين نحو Cl⁻، فتنفصلُ الأيوناتُ عن البلّورة.'); } },
      { type: 'button', label: '↺ أعد البلّورة', on: () => { f = 0; run = false; } },
      { type: 'button', label: '⟲ الدوران', on: () => { spin = !spin; } },
    ],
    quiz: [{ q: 'المسِ الأيونَ الذي ينجذبُ إليه طرفُ الأكسجين في جزيء الماء.', a: 'na' }, { q: 'المسِ الأيونَ السالب.', a: 'cl' }],
  };
}

/* ═════════ حالاتُ المادة: ترتيبُ الجسيمات وحركتُها (الصلبة، السائلة، الغازية) ═════════ */
export function statesModel(api, variant = 0) {
  const root = new THREE.Group(); const N = 64, P = [], M = phys('#3d8ee0', { roughness: .25 }); let st = variant, temp = 0;
  const box = new THREE.Mesh(new THREE.BoxGeometry(5.2, 5.2, 5.2), new THREE.MeshPhysicalMaterial({ color: '#cfe8ff', transmission: .9, transparent: true, opacity: .18, roughness: .05, side: THREE.BackSide })); root.add(box);
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(5.2, 5.2, 5.2)), new THREE.LineBasicMaterial({ color: '#7fb4d8' })); root.add(edges);
  for (let i = 0; i < N; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(.28, 22, 16), M); root.add(m); const g = V((i % 4 - 1.5) * .62, (Math.floor(i / 16) - 1.5) * .62 - 1.2, (Math.floor(i / 4) % 4 - 1.5) * .62); P.push({ m, g, v: V(rnd() - .5, rnd() - .5, rnd() - .5).normalize(), p: g.clone() }); }
  const names = ['الحالة الصلبة', 'الحالة السائلة', 'الحالة الغازية'];
  const LB = names.map((n, i) => { const l = txt(n, .5, '#0b2a38'); l.position.set(0, 3.4, 0); l.visible = i === st; root.add(l); return l; });
  const setSt = s => { st = s; LB.forEach((l, i) => l.visible = i === s); };
  return {
    root,
    parts: [{ id: 'p', name: 'جسيمات المادة', info: '<b>الصلبة</b>: جسيماتٌ متراصّةٌ تهتزُّ في أماكنها، فلها شكلٌ وحجمٌ ثابتان. <b>السائلة</b>: جسيماتٌ متقاربةٌ تنزلقُ بعضُها فوق بعض، فلها حجمٌ ثابتٌ وتأخذُ شكلَ الإناء. <b>الغازية</b>: جسيماتٌ متباعدةٌ تتحرّكُ بسرعةٍ في كلِّ الاتجاهات وتملأُ الإناءَ كلَّه.', objs: P.map(p => p.m), at: anchor(root, [0, 0, 2.6]) }],
    update(dt, t) {
      root.rotation.y += dt * .12; const sp = [0, 1.1, 3.2][st];
      P.forEach((o, i) => {
        if (st === 0) { o.p.lerp(o.g, Math.min(1, dt * 3)); o.m.position.copy(o.p).add(V(Math.sin(t * 25 + i) * .05, Math.cos(t * 23 + i * 2) * .05, Math.sin(t * 27 + i * 3) * .05)); return; }
        if (st === 1) { o.v.y -= dt * 2; } o.p.addScaledVector(o.v, dt * sp);
        const lim = 2.3; ['x', 'y', 'z'].forEach(a => { if (o.p[a] > lim) { o.p[a] = lim; o.v[a] = -Math.abs(o.v[a]); } if (o.p[a] < -lim) { o.p[a] = -lim; o.v[a] = Math.abs(o.v[a]); } });
        if (st === 1) { if (o.p.y > -.2) o.v.y -= dt * 4; o.v.multiplyScalar(.985); o.v.add(V(rnd() - .5, rnd() - .5, rnd() - .5).multiplyScalar(.25)); if (o.v.length() < .6) o.v.setLength(.6); }
        else o.v.setLength(1);
        o.m.position.copy(o.p);
      });
    },
    cam: { pos: [0, 2.5, 11], target: [0, 0, 0] }, inpage: { pos: [0, 2, 10.5], target: [0, 0, 0] },
    controls: [
      { type: 'button', label: '🧊 صلبة', on: () => { setSt(0); api.toast('صلبة: الجسيماتُ متراصّةٌ تهتزُّ في أماكنها.'); } },
      { type: 'button', label: '💧 سائلة', on: () => { setSt(1); P.forEach(o => o.v.set(rnd() - .5, -rnd(), rnd() - .5)); api.toast('سائلة: الجسيماتُ تنزلقُ بعضُها فوق بعض وتأخذُ شكلَ الإناء.'); } },
      { type: 'button', label: '💨 غازية', on: () => { setSt(2); P.forEach(o => o.v.set(rnd() - .5, rnd() - .5, rnd() - .5).normalize()); api.toast('غازية: الجسيماتُ متباعدةٌ وسريعةٌ وتملأُ الإناءَ كلَّه.'); } },
    ],
    quiz: [],
  };
}


/* ═════════ الجهاز البولي (الشكل ١٦ ص ١٨٣ والشكل ص ١٩٣): الكليتان والغدّتان الكظريّتان والحالبان والمثانة والإحليل ═════════ */
export function urinaryModel(api) {
  const root = new THREE.Group();
  const kidM = tissue('#9a3b32', { kind: 'pore', bumpScale: .5 }), adrM = tissue('#e8b84a', { kind: 'pore' }), artM = tissue('#c8282c', { kind: 'vein' }), veinM = tissue('#2f56b8', { kind: 'vein' }), urM = tissue('#f0d9b0', { kind: 'pore' }), bladM = tissue('#e6a08a', { kind: 'vein', bumpScale: .4 });
  // الشريان الأورطي (أحمر) والوريد الأجوف السفلي (أزرق) في الوسط كما في الكتاب
  const aorta = vessel([[.12, 2.6, -.1], [.12, 1.2, -.1], [.1, -.6, -.1], [.35, -1.6, -.1]], .13, .11, artM, 60, 18, .01);
  const cava = vessel([[-.16, 2.6, -.05], [-.16, 1.2, -.05], [-.14, -.6, -.05], [-.4, -1.6, -.05]], .15, .13, veinM, 60, 18, .01);
  root.add(aorta, cava);
  const kidneys = [], adr = [], ureters = [], rart = [], rvein = [];
  for (const s of [-1, 1]) {
    const cx = s * 1.05, cy = s < 0 ? .95 : 1.1; // الكلية اليمنى أخفض قليلًا
    const k = mesh(organGeo(.42, v => { v.y *= 1.55; v.z *= .62; const hil = Math.exp(-Math.pow(v.y / .25, 2)) * Math.max(0, -v.x * s) * .9; v.x *= (1 - hil * .35); }), kidM, [cx, cy, 0]); k.rotation.z = s * .18; root.add(k); kidneys.push(k);
    const a = mesh(organGeo(.2, v => { v.y *= .7; v.z *= .5; v.x *= 1.1; if (v.y < 0) v.y *= .3; }), adrM, [cx + s * .02, cy + .68, 0]); a.rotation.z = s * .4; root.add(a); adr.push(a);
    const ra = vessel([[.12, cy + .05, -.1], [s * .45, cy + .08, -.05], [cx - s * .25, cy + .05, 0]], .055, .05, artM, 20, 12, .02); root.add(ra); rart.push(ra);
    const rv = vessel([[cx - s * .25, cy - .08, .04], [s * .45, cy - .1, .02], [-.16, cy - .1, -.05]], .065, .06, veinM, 20, 12, .02); root.add(rv); rvein.push(rv);
    const u = vessel([[cx - s * .28, cy - .25, .05], [cx - s * .4, cy - 1.0, .1], [s * .55, -1.2, .2], [s * .28, -2.05, .35]], .045, .04, urM, 50, 12, .03); root.add(u); ureters.push(u);
  }
  const bladder = mesh(organGeo(.55, v => { v.y *= .85; if (v.y < 0) { v.x *= 1 + v.y * .5; v.z *= 1 + v.y * .4; } }), bladM, [0, -2.25, .35]); root.add(bladder);
  const urethra = vessel([[0, -2.75, .35], [0, -3.05, .38], [0, -3.4, .42]], .05, .04, urM, 20, 12, .02); root.add(urethra);
  const urineM = new THREE.MeshPhysicalMaterial({ color: '#f2d24a', emissive: '#f2d24a', emissiveIntensity: .4, roughness: .3 });
  const drops = Array.from({ length: 10 }, (_, i) => { const d = new THREE.Mesh(new THREE.SphereGeometry(.05, 12, 8), urineM); root.add(d); return { d, side: i % 2 ? 1 : -1, t: i / 10 }; });
  let flow = true, spin = true;
  return {
    root,
    parts: [
      { id: 'kid', name: 'الكليتان', info: 'عضوان على شكل حبة الفاصولياء يرشّحان الدم من الفضلات ويوازنان الماء والأملاح. في كل كلية ملايين <b>النفرونات</b> (وحدات الترشيح).', objs: kidneys, at: anchor(root, [1.05, 1.1, .3]) },
      { id: 'ura', name: 'الحالبان', info: '<b>الحالب</b> أنبوب يصل الكلية بالمثانة ويُنقل فيه البول.', objs: ureters, at: anchor(root, [.95, -.4, .2]) },
      { id: 'bla', name: 'المثانة', info: '<b>المثانة</b> عضو عضلي مرن يخزّن البول.', objs: [bladder], at: anchor(root, [0, -2.2, .9]) },
      { id: 'ure', name: 'الإحليل', info: '<b>الإحليل</b> أنبوب يُخرج البول من المثانة إلى خارج الجسم.', objs: [urethra], at: anchor(root, [0, -3.2, .45]) },
      { id: 'ra', name: 'الشريان الكلوي', info: 'يحمل الدم المحمّل بالفضلات من الشريان الأورطي إلى الكلية لترشيحه.', objs: rart, at: anchor(root, [.55, 1.2, 0]) },
      { id: 'rv', name: 'الوريد الكلوي', info: 'يعيد الدم المنقّى من الكلية إلى الوريد الأجوف ثم إلى القلب.', objs: rvein, at: anchor(root, [-.55, .85, .05]) },
      { id: 'adr', name: 'الغدّة الكظرية (إثراء)', info: 'تقع فوق كل كلية كما في شكل الكتاب، وهي من الغدد الصماء (إثراء: تفرز هرمونات منها الأدرينالين).', objs: adr, at: anchor(root, [1.05, 1.85, 0]) },
    ],
    update(dt, t) {
      if (spin) root.rotation.y = Math.sin(t * .3) * .5;
      drops.forEach(o => { if (!flow) { o.d.visible = false; return; } o.d.visible = true; o.t = (o.t + dt * .25) % 1; const c = ureters[o.side < 0 ? 0 : 1].userData.curve; if (c) o.d.position.copy(c.getPointAt(o.t)); });
      bladder.scale.setScalar(1 + (flow ? Math.min(.12, (t % 12) / 100) : 0));
    },
    cam: { pos: [0, -.2, 9.5], target: [0, -.3, 0] }, inpage: { pos: [0, -.2, 9], target: [0, -.3, 0] },
    controls: [
      { type: 'button', label: '💧 إظهار/إخفاء تدفّق البول', on: () => { flow = !flow; } },
      { type: 'button', label: '⟲ الدوران', on: () => { spin = !spin; } },
    ],
    quiz: [{ q: 'المسِ العضو الذي يُجمع فيه البول.', a: 'bla' }, { q: 'المسِ الأنبوب الذي يصل الكلية بالمثانة.', a: 'ura' }, { q: 'المسْ عضو الترشيح.', a: 'kid' }],
  };
}

export const BUILD8 = { dissolve: dissolveModel, states: statesModel, urinary: urinaryModel };
