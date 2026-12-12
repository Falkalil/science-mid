// مجسّمات ثلاثية الأبعاد للجزء الثاني (الصف الثاني المتوسط) — الأجزاء المأخوذة من أشكال الكتاب، وما عداها موسوم «إثراء»
import { THREE, mat, mesh, tube, anchor, V, lerp, tissue } from './kit.js';
const ball = (r, m, p, sc) => { const o = mesh(new THREE.SphereGeometry(r, 32, 22), m, p); if (sc) o.scale.set(...sc); return o; };
const cyl = (r1, r2, h, m, p, rot, seg = 24, open = false, ts = 0, tl = Math.PI * 2) => mesh(new THREE.CylinderGeometry(r1, r2, h, seg, 1, open, ts, tl), m, p, rot);
const wrap = f => (api, v) => { const m = f(api, v); m.controls = m.controls || []; return m; };
const P = (id, name, info, objs, y = 0) => ({ id, name, info, objs, at: anchor(objs[0], [0, y, 0]) });

/* الجلد */
export function skinModel(api) {
  const root = new THREE.Group(); const w = 4, d = 2.6;
  const TR = { transparent: true, opacity: .45, depthWrite: false };
  const epi = mesh(new THREE.BoxGeometry(w, .35, d), mat('#f2c9a0', { roughness: .6, ...TR }), [0, 1.55, 0]);
  const der = mesh(new THREE.BoxGeometry(w, 1.3, d), mat('#e8a58a', { roughness: .7, ...TR }), [0, .72, 0]);
  const fat = mesh(new THREE.BoxGeometry(w, .9, d), mat('#f3dd9b', { roughness: .8, ...TR }), [0, -.38, 0]);
  const hair = cyl(.04, .03, 1.1, mat('#3a2a1c'), [-.8, 2.2, 0]); const fol = cyl(.1, .06, 1.1, mat('#d98a6c'), [-.8, 1.0, 0]);
  const bulb = ball(.17, mat('#c86a50'), [-.8, .38, 0]);
  const pts = []; for (let i = 0; i < 60; i++) { const a = i * .5; pts.push(V(.9 + Math.cos(a) * .22, .95 - i * .012 - Math.abs(Math.sin(a)) * .05, Math.sin(a) * .22)); }
  const sw = tube(pts, .04, mat('#6fb7d9'), 120, 8); const duct = tube([V(.9, 1.0, 0), V(.9, 1.5, 0), V(.9, 1.95, 0)], .03, mat('#6fb7d9'), 8, 8);
  const ves = tube([V(-1.8, .35, .5), V(-.8, .5, .6), V(.4, .3, .6), V(1.8, .45, .5)], .09, mat('#c0392b'), 40, 10);
  const nrv = tube([V(-1.8, .9, -.5), V(-.4, 1.1, -.6), V(.6, 1.2, -.5), V(1.0, 1.5, -.5)], .035, mat('#f6e05e'), 40, 8);
  [epi, der, fat, hair, fol, bulb, sw, duct, ves, nrv].forEach(o => root.add(o));
  const parts = [P('epi', 'البشرة', 'الطبقة الخارجية الرقيقة؛ خلاياها السطحية ميتة تتقشر وتتجدد، وفيها الميلانين الذي يلوّن الجلد.', [epi], .2),
    P('der', 'الأدمة', 'الطبقة السميكة تحت البشرة: فيها الأوعية الدموية والغدد العرقية وجريبات الشعر ونهايات الأعصاب.', [der]),
    P('fat', 'الطبقة الدهنية (إثراء)', 'تحت الأدمة تحفظ الحرارة وتختزن الطاقة.', [fat]),
    P('hair', 'الشعرة وجريبها', 'تنمو من جريب في الأدمة.', [hair, fol, bulb], .6),
    P('sweat', 'الغدة العرقية', 'تفرز العرق عبر مسام الجلد فيتبخر ويبرّد الجسم.', [sw, duct]),
    P('vessel', 'الأوعية الدموية', 'تتسع في الحر وتضيق في البرد لتنظيم حرارة الجسم.', [ves]),
    P('nerve', 'النهاية العصبية', 'تستقبل اللمس والألم والحرارة وتنقلها إلى الدماغ.', [nrv])];
  return { root, parts, update(dt) { root.rotation.y += dt * .05; }, cam: { pos: [4.5, 3.2, 6], target: [0, .8, 0] }, inpage: { pos: [4.5, 3.2, 6], target: [0, .8, 0] },
    quiz: [{ q: 'المسِ الجزء الذي يفرز العرق.', a: 'sweat' }, { q: 'المسِ الطبقة الخارجية الرقيقة.', a: 'epi' }] };
}
/* العظمة */
export function boneModel(api) {
  const root = new THREE.Group(); const L = 4;
  const comp = cyl(.7, .7, L, mat('#efe3c8', { roughness: .55 }), [0, 0, 0], null, 40, true, 0, Math.PI * 1.5);
  const inner = cyl(.5, .5, L - .1, mat('#d9524a', { roughness: .6, side: THREE.BackSide }), [0, 0, 0], null, 32, true, 0, Math.PI * 1.5);
  const marrow = cyl(.42, .42, L - .6, mat('#f3d45e', { roughness: .8 }), [0, 0, 0]);
  const ends = []; for (const s of [1, -1]) { const e = ball(.95, mat('#efe3c8'), [0, s * (L / 2 + .2), 0], [1, .8, 1]); const sp = ball(.7, mat('#e7b8a0', { roughness: 1 }), [0, s * (L / 2 + .15), 0], [1, .75, 1]); const car = ball(1, mat('#9ed8e8', { transparent: true, opacity: .75 }), [0, s * (L / 2 + .55), 0], [1, .25, 1]); ends.push([e, sp, car]); }
  const per = cyl(.74, .74, L, mat('#c97b63', { transparent: true, opacity: .22 }), [0, 0, 0], null, 32, true);
  root.add(comp, marrow, per, ...ends.flat());
  const parts = [P('comp', 'العظم الصلب (الكثيف)', 'طبقة خارجية قوية صلبة تعطي العظمة صلابتها.', [comp], .1), P('spongy', 'العظم الإسفنجي', 'نسيج مليء بالفراغات في طرفي العظمة، أخف وزنًا ويمتص الصدمات.', [ends[0][1], ends[1][1]]),
    P('marrow', 'نخاع العظم', 'نسيج داخل التجويف تتكوّن فيه خلايا الدم.', [marrow]), P('cart', 'الغضروف', 'طبقة ملساء تغطي طرفي العظمة تقلل الاحتكاك في المفصل.', [ends[0][2], ends[1][2]]), P('per', 'غشاء العظم (إثراء)', 'غشاء رقيق يغلف العظمة وفيه أوعية وأعصاب.', [per])];
  return { root, parts, update(dt) { root.rotation.y += dt * .08; }, cam: { pos: [3.5, 1.5, 5.5], target: [0, 0, 0] }, inpage: { pos: [3.5, 1.5, 5.5], target: [0, 0, 0] },
    quiz: [{ q: 'المسِ النسيج الذي تتكون فيه خلايا الدم.', a: 'marrow' }, { q: 'المسِ الطبقة الملساء على طرف العظمة.', a: 'cart' }] };
}
/* العصبون */
export function neuronModel(api) {
  const root = new THREE.Group(); const soma = ball(.55, mat('#8e44ad', { roughness: .45 }), [-3, 0, 0]); const nuc = ball(.2, mat('#4a235a'), [-3, 0, 0]);
  const dend = []; for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28; dend.push(tube([V(-3 + Math.cos(a) * .4, Math.sin(a) * .4, 0), V(-3 + Math.cos(a) * 1.1, Math.sin(a) * 1.1, Math.sin(a * 2) * .4), V(-3 + Math.cos(a) * 1.6, Math.sin(a) * 1.5, Math.cos(a * 3) * .5)], .06, mat('#b77fcf'), 20, 6)); }
  const axon = tube([V(-2.5, 0, 0), V(0, 0, 0), V(3, 0, 0)], .08, mat('#d5a6e6'), 40, 8); const my = []; for (let i = 0; i < 5; i++) my.push(ball(.28, mat('#f6e05e', { roughness: .5 }), [-1.7 + i * .9, 0, 0], [1.6, 1, 1]));
  const term = []; for (let i = 0; i < 4; i++) { const y = (i - 1.5) * .35; term.push(tube([V(3, 0, 0), V(3.4, y, 0), V(3.8, y * 1.3, 0)], .05, mat('#b77fcf'), 12, 6)); term.push(ball(.1, mat('#6fd0ff'), [3.8, y * 1.3, 0])); }
  const pulse = ball(.16, new THREE.MeshStandardMaterial({ color: '#ffd43b', emissive: '#ffd43b', emissiveIntensity: 1.2 }), [-2.5, 0, 0]);
  root.add(soma, nuc, ...dend, axon, ...my, ...term, pulse);
  const parts = [P('soma', 'جسم الخلية العصبية', 'يحوي النواة ويتحكم في نشاط العصبون.', [soma, nuc], .6), P('dend', 'الزوائد الشجرية', 'تستقبل الإشارات من العصبونات الأخرى.', dend), P('axon', 'المحور', 'يوصل الإشارة بعيدًا عن جسم الخلية.', [axon]), P('myelin', 'غمد الميالين (إثراء)', 'يعزل المحور ويسرّع انتقال النبض.', my), P('term', 'النهايات العصبية', 'تطلق النواقل العصبية إلى عصبون أو عضلة مجاورة.', term.slice(0, 2))];
  return { root, parts, update(dt) { const t = (performance.now() / 1500) % 1; pulse.position.x = lerp(-2.5, 3.5, t); }, cam: { pos: [0, 2.5, 8], target: [0, 0, 0] }, inpage: { pos: [0, 2.5, 8], target: [0, 0, 0] },
    quiz: [{ q: 'المسِ الجزء الذي يستقبل الإشارات.', a: 'dend' }, { q: 'المسِ الجزء الذي يحوي النواة.', a: 'soma' }] };
}
/* العين */
export function eyeModel(api) {
  const root = new THREE.Group(); const R = 1.6;
  const sclera = mesh(new THREE.SphereGeometry(R, 48, 32, 0, Math.PI * 2, Math.PI * .2, Math.PI * .8), mat('#f4f0ea', { roughness: .5, side: THREE.DoubleSide }), [0, 0, 0], [Math.PI / 2, 0, 0]);
  const retina = mesh(new THREE.SphereGeometry(R * .96, 48, 32, 0, Math.PI * 2, Math.PI * .45, Math.PI * .55), mat('#c0392b', { roughness: .6, side: THREE.DoubleSide }), [0, 0, 0], [Math.PI / 2, 0, 0]);
  const cornea = mesh(new THREE.SphereGeometry(.95, 32, 22, 0, Math.PI * 2, 0, Math.PI * .4), new THREE.MeshPhysicalMaterial({ color: '#cfe9f7', transparent: true, opacity: .4, roughness: .05, transmission: .6 }), [R - .8, 0, 0], [0, 0, -Math.PI / 2]);
  const iris = mesh(new THREE.TorusGeometry(.5, .2, 16, 40), mat('#3a7ca5'), [R - .35, 0, 0], [0, Math.PI / 2, 0]); const lens = ball(.45, new THREE.MeshPhysicalMaterial({ color: '#e8f4ff', transparent: true, opacity: .6, roughness: .1 }), [R - .85, 0, 0], [.55, 1, 1]);
  const onv = cyl(.14, .14, 1.3, mat('#f6e05e'), [-R - .5, -.4, 0], [0, 0, Math.PI / 2]); const vit = ball(R * .8, new THREE.MeshPhysicalMaterial({ color: '#dff0f5', transparent: true, opacity: .2 }), [-.1, 0, 0]);
  root.add(sclera, retina, vit, cornea, iris, lens, onv); root.rotation.y = -1.1;
  const parts = [P('cornea', 'القرنية', 'طبقة شفافة أمام العين يعبرها الضوء أولًا.', [cornea], .3), P('iris', 'القزحية', 'الحلقة الملونة التي تتحكم في اتساع البؤبؤ (إثراء).', [iris]), P('lens', 'العدسة', 'شفافة مرنة تغير شكلها لتركّز الضوء على الشبكية.', [lens]), P('retina', 'الشبكية', 'تحوي الخلايا العصوية والمخروطية الحساسة للضوء.', [retina]), P('onv', 'العصب البصري', 'ينقل الإشارات العصبية من الشبكية إلى الدماغ.', [onv]), P('sclera', 'الصلبة (إثراء)', 'الغلاف الأبيض الخارجي القوي.', [sclera])];
  return { root, parts, update(dt) { }, cam: { pos: [3, 2, 6], target: [0, 0, 0] }, inpage: { pos: [3, 2, 6], target: [0, 0, 0] },
    quiz: [{ q: 'المسِ الجزء الذي تتكون عليه الصورة.', a: 'retina' }, { q: 'المسِ الجزء الذي ينقل الإشارات إلى الدماغ.', a: 'onv' }] };
}
/* مقطع الورقة */
export function leafModel(api) {
  const root = new THREE.Group(); const w = 5, d = 2.4, y0 = 0;
  const lay = (h, y, c, o = {}) => mesh(new THREE.BoxGeometry(w, h, d), mat(c, { transparent: true, opacity: .5, depthWrite: false, ...o }), [0, y, 0]);
  const cut = lay(.07, 1.55, '#f2f6a8', { roughness: .3 }), ue = lay(.25, 1.37, '#b7e08c'), pal = lay(.9, .78, '#2f8f3a'), spo = lay(.9, -.12, '#5ab34f'), le = lay(.25, -.72, '#b7e08c');
  const pc = []; for (let i = 0; i < 14; i++) pc.push(ball(.14, mat('#1e6f2c'), [-2.2 + i * .34, .8, (i % 3 - 1) * .5], [.7, 2, .7]));
  const stomata = [], gcs = []; for (const x of [-1.4, 0.4, 1.7]) { for (const s of [-1, 1]) { const g = ball(.12, mat('#1e8e3e'), [x + s * .13, -.82, .5], [1, .7, 2]); gcs.push(g); } }
  const vein = tube([V(-2.4, -.05, 0), V(0, -.05, 0), V(2.4, -.05, 0)], .12, mat('#e8f1b0'), 20, 10); const xyl = tube([V(-2.4, .0, 0), V(2.4, .0, 0)], .045, mat('#6fb7d9'), 10, 8); const phl = tube([V(-2.4, -.12, 0), V(2.4, -.12, 0)], .045, mat('#ffd43b'), 10, 8);
  root.add(cut, ue, pal, spo, le, ...pc, ...gcs, vein, xyl, phl);
  const parts = [P('cut', 'الكيوتيكل الشمعي', 'طبقة شمعية تقلل فقد الماء من الورقة.', [cut]), P('ue', 'البشرة العليا', 'طبقة خلايا شفافة تسمح بمرور الضوء.', [ue]), P('pal', 'الطبقة العمادية', 'أكثر الخلايا حاوية على البلاستيدات الخضراء، وفيها يحدث معظم البناء الضوئي.', [pal, ...pc]), P('spo', 'الطبقة الإسفنجية', 'خلايا بينها فراغات هوائية لتبادل الغازات.', [spo]), P('le', 'البشرة السفلى', 'فيها معظم الثغور.', [le]), P('guard', 'الثغور والخلايا الحارسة', 'تنفتح وتنغلق للتحكم في تبادل الغازات وفقد الماء.', gcs), P('xyl', 'الخشب', 'ينقل الماء والأملاح إلى الورقة.', [xyl]), P('phl', 'اللحاء', 'ينقل الغذاء المصنَّع من الورقة.', [phl])];
  return { root, parts, update(dt) { root.rotation.y += dt * .05; }, cam: { pos: [4.5, 2.5, 6.5], target: [0, .3, 0] }, inpage: { pos: [4.5, 2.5, 6.5], target: [0, .3, 0] },
    quiz: [{ q: 'المسِ الطبقة التي يحدث فيها معظم البناء الضوئي.', a: 'pal' }, { q: 'المسِ التراكيب التي تتحكم في فتح الثغور.', a: 'guard' }] };
}
export const BUILD7 = Object.fromEntries(Object.entries({ skin: skinModel, bone: boneModel, neuron: neuronModel, eye: eyeModel, leaf: leafModel }).map(([k, f]) => [k, wrap(f)]));
