// مجسّمات ثلاثية الأبعاد للجزء الثاني — مطابقة لأشكال الكتاب، والإضافات موسومة «إثراء»
import { THREE, mat, mesh, tube, anchor, V, arrowTube, cloud, noiseTexture, lerp } from './kit.js';
import { cellModel } from './models6a.js';
const ball = (r, m, p) => mesh(new THREE.SphereGeometry(r, 36, 24), m, p);
const glowM = (c, k = 1) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: k });

/* طبقات الغلاف الجوي (ص٢٠) */
export function atmoModel(api) {
  const root = new THREE.Group(); const R = 2;
  const earth = ball(R, mat('#2c78c8', { map: noiseTexture('#3b8fd0', '#2f7a3a', 1800, 256, 256, 6) }));
  const L = [['التروبوسفير', 'من سطح الأرض حتى نحو ١٠ كم: فيها الطقس والغيوم، وتنخفض الحرارة فيها نحو ٦٫٥°س لكل كيلومتر.', .45, '#6fb6ff', .5], ['الستراتوسفير', 'من ١٠ إلى ٥٠ كم تقريبًا: تحوي طبقة الأوزون التي تمتص الأشعة فوق البنفسجية.', .45, '#3f86e0', .38], ['الميزوسفير', 'من ٥٠ إلى ٨٥ كم تقريبًا: تحترق فيها معظم الشهب.', .45, '#2d57b5', .3], ['الثيرموسفير', 'من ٨٥ إلى ٥٠٠ كم تقريبًا: شديدة التخلخل وحرارتها تفوق ١٧٠٠°س. (الأسماك والسُمك في المجسم مبالغ فيها لتوضيح الطبقات — إثراء)', .45, '#1a2f6e', .22]];
  const parts = [{ id: 'earth', name: 'سطح الأرض', info: 'يغطي الماء نحو ٧١٪ من سطح الأرض.', objs: [earth], at: anchor(earth, [0, R, 0]) }]; let r = R;
  L.forEach((l, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r + l[2], 48, 32, 0, Math.PI * 1.5), new THREE.MeshPhysicalMaterial({ color: l[3], transparent: true, opacity: l[4], side: THREE.DoubleSide, roughness: .6, depthWrite: false })); root.add(m); r += l[2];
    parts.push({ id: 'l' + i, name: l[0], info: l[1], objs: [m], at: anchor(m, [0, r, 0]) }); });
  const c1 = cloud(.35); c1.position.set(0, R + .18, .4); const c2 = cloud(.28); c2.position.set(.4, R + .16, -.2); root.add(earth, c1, c2);
  const sun = ball(.35, glowM('#ffd43b'), [6, 3, 3]); root.add(sun);
  return { root, parts, update(dt) { earth.rotation.y += dt * .1; }, cam: { pos: [0, 2.5, 9], target: [0, 1.2, 0] }, inpage: { pos: [0, 2.5, 9], target: [0, 1.2, 0] },
    quiz: [{ q: 'المسِ الطبقة التي تحوي الأوزون.', a: 'l1' }, { q: 'المسِ الطبقة التي يحدث فيها الطقس.', a: 'l0' }] };
}
/* الجبهات الهوائية (ص٢٩) */
export function frontModel(api) {
  const root = new THREE.Group(); let warmOn = true;
  const wedge = (pts, color, o) => { const s = new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1]))); const g = new THREE.ExtrudeGeometry(s, { depth: 2, bevelEnabled: false }); g.translate(0, 0, -1); return new THREE.Mesh(g, new THREE.MeshPhysicalMaterial(Object.assign({ color, roughness: .6 }, o))); };
  const cold = wedge([[-4, 0], [-4, 2.4], [-.6, 2.4], [1.2, 0]], '#5b8bd6', { transparent: true, opacity: .85 });
  const warm = wedge([[-4, 2.4], [-.6, 2.4], [1.2, 0], [4, 0], [4, 3.4], [-4, 3.4]], '#ffb066', { transparent: true, opacity: .55, depthWrite: false });
  const ground = mesh(new THREE.BoxGeometry(8.4, .3, 2.4), mat('#4f8f3a'), [0, -.15, 0]); root.add(ground, cold, warm); cold.position.x = -.1; warm.position.x = -.1;
  const cl = cloud(.7); cl.position.set(-.2, 3.0, 0); const cl2 = cloud(.6); cl2.position.set(-1.2, 2.5, .2); root.add(cl, cl2);
  const aC = arrowTube([V(3.6, .6, 1.2), V(1.2, .6, 1.2)], .07, '#2d57b5', .3), aW = arrowTube([V(-3.6, 2.9, 1.2), V(-1.2, 3.1, 1.2)], .07, '#e06a3a', .3); root.add(aC, aW);
  const parts = [{ id: 'cold', name: 'كتلة الهواء الباردة', info: 'أثقل وأكثف: تندفع تحت الهواء الدافئ وتُرغمه على الارتفاع السريع (جبهة باردة).', objs: [cold], at: anchor(cold, [0, 1, 1.1]) },
    { id: 'warm', name: 'كتلة الهواء الدافئة', info: 'أخف: ترتفع فوق الباردة فيبرد بخارها ويتكاثف مكوّنًا الغيوم والأمطار.', objs: [warm], at: anchor(warm, [-2, 3, 1.1]) },
    { id: 'cloud', name: 'الغيوم والمطر', info: 'تتكوّن عند الجبهة حيث يرتفع الهواء الدافئ ويتكثف بخار الماء.', objs: [cl, cl2], at: anchor(cl, [0, 1, 0]) }];
  return { root, parts, update(dt) { aC.position.x = Math.sin(performance.now() / 700) * .25; }, cam: { pos: [0, 3, 10], target: [0, 1.6, 0] }, inpage: { pos: [0, 3, 10], target: [0, 1.6, 0] },
    quiz: [{ q: 'المسِ الكتلة التي ترتفع فوق الأخرى.', a: 'warm' }] };
}
/* القمر والأرض والشمس (ص٤٦) */
export function sunEarthMoonModel(api) {
  const root = new THREE.Group();
  const sun = ball(1.4, glowM('#ffcf3a', 1.2), [-7, 0, 0]); const earth = ball(.8, mat('#2c78c8', { map: noiseTexture('#3b8fd0', '#2f7a3a', 1500, 256, 256, 6) }));
  const moonPivot = new THREE.Group(); const moon = ball(.22, mat('#bdbdb5', { map: noiseTexture('#cfcfc6', '#8d8d86', 1500, 256, 256, 4) }), [2.2, 0, 0]);
  const mark = ball(.07, glowM('#ff4a3a'), [-.19, 0, 0]); moon.add(mark); moonPivot.add(moon); root.add(sun, earth, moonPivot);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.2, .012, 6, 90), new THREE.MeshBasicMaterial({ color: '#8fb0c0' })); ring.rotation.x = Math.PI / 2; root.add(ring);
  const light = new THREE.PointLight('#fff4d0', 90, 40); light.position.copy(sun.position); root.add(light);
  const parts = [{ id: 'sun', name: 'الشمس', info: 'مصدر الضوء والطاقة لكل من الأرض والقمر.', objs: [sun], at: anchor(sun, [0, 1.6, 0]) },
    { id: 'earth', name: 'الأرض', info: 'تدور حول محورها كل ٢٤ ساعة فيتعاقب الليل والنهار.', objs: [earth], at: anchor(earth, [0, 1, 0]) },
    { id: 'moon', name: 'القمر', info: 'يدور حول الأرض ويدور حول نفسه في المدة نفسها (نحو ٢٧٫٣ يومًا) فيواجهنا وجهه نفسه دائمًا؛ العلامة الحمراء إثراء لتوضيح ذلك.', objs: [moon], at: anchor(moon, [0, .5, 0]) }];
  return { root, parts, update(dt) { moonPivot.rotation.y += dt * .5; moon.rotation.y = 0; earth.rotation.y += dt * .6; }, cam: { pos: [-1, 4.5, 8], target: [-2.5, 0, 0] }, inpage: { pos: [-1, 4.5, 8], target: [-2.5, 0, 0] },
    quiz: [{ q: 'المسِ الجرم الذي يضيء بنفسه.', a: 'sun' }, { q: 'المسِ الجرم الذي يواجهنا وجهه نفسه دائمًا.', a: 'moon' }] };
}
/* النظام الشمسي (ص٥١) — الأحجام والمسافات ليست بمقياس رسم (إثراء) */
export function solarModel(api) {
  const root = new THREE.Group(); const sun = ball(.9, glowM('#ffcf3a', 1.1)); root.add(sun); const light = new THREE.PointLight('#fff4d0', 120, 60); root.add(light);
  const P = [['عطارد', 1.7, .12, '#b0a090', 'كوكب داخلي أقرب الكواكب إلى الشمس.'], ['الزهرة', 2.4, .22, '#e8c87a', 'كوكب داخلي، أعلى الكواكب حرارة (٤٧٢°س).'], ['الأرض', 3.1, .24, '#3b8fd0', 'الكوكب الوحيد المعروف بوجود حياة عليه.'], ['المريخ', 3.8, .16, '#d9603b', 'الكوكب الرابع، يُسمى الكوكب الأحمر.'], ['المشتري', 5.2, .6, '#d8b080', 'أكبر الكواكب وكوكب خارجي غازي.'], ['زحل', 6.6, .5, '#e8d29a', 'كوكب خارجي له حلقات ظاهرة.'], ['أورانوس', 7.8, .34, '#8fe3e0', 'كوكب خارجي محوره مائل كثيرًا.'], ['نبتون', 8.9, .33, '#4a6fe0', 'أبعد الكواكب عن الشمس.']];
  const parts = [{ id: 'sun', name: 'الشمس', info: 'نجم في مركز النظام الشمسي.', objs: [sun], at: anchor(sun, [0, 1.1, 0]) }], pl = [];
  P.forEach((p, i) => { const pv = new THREE.Group(); const b = ball(p[2], mat(p[3]), [p[1], 0, 0]); pv.add(b); pv.rotation.y = i * 1.3; root.add(pv); const o = new THREE.Mesh(new THREE.TorusGeometry(p[1], .008, 4, 100), new THREE.MeshBasicMaterial({ color: '#6c8a99' })); o.rotation.x = Math.PI / 2; root.add(o);
    if (p[0] === 'زحل') { const rg = new THREE.Mesh(new THREE.RingGeometry(.65, 1, 48), new THREE.MeshBasicMaterial({ color: '#cdb98a', side: THREE.DoubleSide })); rg.rotation.x = 1.3; b.add(rg); }
    pl.push([pv, 1 / Math.pow(p[1], 1.4)]); parts.push({ id: 'p' + i, name: p[0], info: p[4], objs: [b], at: anchor(b, [0, p[2] + .3, 0]) }); });
  return { root, parts, update(dt) { pl.forEach(([g, s]) => g.rotation.y += dt * s * 1.4); }, cam: { pos: [0, 10, 12], target: [0, 0, 0] }, inpage: { pos: [0, 10, 12], target: [0, 0, 0] },
    quiz: [{ q: 'المسِ أكبر الكواكب.', a: 'p4' }, { q: 'المسِ الكوكب الذي نعيش عليه.', a: 'p2' }, { q: 'المسِ الكوكب الأحمر.', a: 'p3' }] };
}
/* مجرة درب التبانة (ص٦٢) */
export function galaxyModel(api) {
  const root = new THREE.Group(); const arms = []; const am = glowM('#8fb8ff', .5);
  const spiral = (off) => { const pts = []; for (let t = 0; t <= 1; t += .02) { const a = off + t * 6.2, r = .8 + t * 4.4; pts.push(V(Math.cos(a) * r, (Math.sin(t * 20 + off) * .04), Math.sin(a) * r)); } return tube(pts, .07, am, 90, 8); };
  const names = ['ذراع الجبار (أوريون)', 'ذراع الجبار (أوريون)', 'ذراع القوس', 'ذراع قنطورس'];
  const parts = []; for (let i = 0; i < 4; i++) { const a = spiral(i * Math.PI / 2); root.add(a); arms.push(a); }
  const bulge = ball(.9, glowM('#ffe9a8', .8)); bulge.scale.y = .55; root.add(bulge);
  const N = 3000, pos = new Float32Array(N * 3); for (let i = 0; i < N; i++) { const arm = (i % 4) * Math.PI / 2, t = Math.random(), a = arm + t * 6.2 + (Math.random() - .5) * .5, r = (.8 + t * 4.4) + (Math.random() - .5) * .7; pos[i * 3] = Math.cos(a) * r; pos[i * 3 + 1] = (Math.random() - .5) * .25; pos[i * 3 + 2] = Math.sin(a) * r; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); const pts = new THREE.Points(g, new THREE.PointsMaterial({ color: '#dbe8ff', size: .04 })); root.add(pts);
  const sun = ball(.12, glowM('#ffd43b', 1.2), [Math.cos(Math.PI / 2 + .35 * 6.2) * 3.2, .02, Math.sin(Math.PI / 2 + .35 * 6.2) * 3.2]); root.add(sun);
  parts.push({ id: 'bulge', name: 'مركز المجرة', info: 'منطقة مضيئة كثيفة النجوم تدور حولها النجوم جميعها.', objs: [bulge], at: anchor(bulge, [0, .7, 0]) }, { id: 'arm', name: 'الأذرع الحلزونية', info: 'أذرع تخرج من المركز وفيها مئات مليارات النجوم والغازات والغبار.', objs: arms, at: anchor(arms[0], [2, .5, 2]) }, { id: 'sun', name: 'موقع الشمس', info: 'تقع الشمس على حافة المجرة (في ذراع الجبار) وتكمل دورة حول المركز كل ٢٢٥ مليون سنة.', objs: [sun], at: anchor(sun, [0, .4, 0]) });
  return { root, parts, update(dt) { root.rotation.y += dt * .05; }, cam: { pos: [0, 7, 8.5], target: [0, 0, 0] }, inpage: { pos: [0, 7, 8.5], target: [0, 0, 0] },
    quiz: [{ q: 'المسِ موقع الشمس.', a: 'sun' }, { q: 'المسِ المنطقة المضيئة في مركز المجرة.', a: 'bulge' }] };
}
/* اللاسعات: الهيدرا (ص١٠٥) وقنديل البحر — الشكل تقريبي (إثراء) */
export function jellyModel(api) {
  const root = new THREE.Group(); let medusa = false;
  const body = new THREE.Group(); root.add(body);
  const tent = [], parts = [];
  const bellM = new THREE.MeshPhysicalMaterial({ color: '#f0b8d8', transparent: true, opacity: .55, roughness: .3, side: THREE.DoubleSide });
  const tubeM = mat('#e8c9a0');
  const stalk = mesh(new THREE.CylinderGeometry(.2, .3, 2.2, 24), tubeM, [0, 0, 0]);
  const bell = mesh(new THREE.SphereGeometry(1.5, 36, 20, 0, Math.PI * 2, 0, Math.PI / 2), bellM, [0, 0, 0]);
  const mouth = ball(.24, mat('#c0654a'), [0, 1.25, 0]);
  const T = []; for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; const t = mesh(new THREE.CylinderGeometry(.04, .06, 1.6, 8), mat('#d9a679')); t.position.set(Math.cos(a) * .5, 1.7, Math.sin(a) * .5); t.rotation.z = Math.cos(a) * .5; t.rotation.x = -Math.sin(a) * .5; T.push(t); }
  const mT = []; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; const t = mesh(new THREE.CylinderGeometry(.03, .03, 2.4, 6), mat('#f6c9e4')); t.position.set(Math.cos(a) * 1.3, -1.1, Math.sin(a) * 1.3); mT.push(t); }
  const set = () => { stalk.visible = !medusa; mouth.visible = !medusa; T.forEach(t => t.visible = !medusa); bell.visible = medusa; mT.forEach(t => t.visible = medusa); if (medusa) bell.position.set(0, .4, 0); };
  [stalk, mouth, ...T, bell, ...mT].forEach(o => body.add(o)); set();
  parts.push({ id: 'tent', name: 'اللوامس (المجسات)', info: 'تحمل خلايا لاسعة تسمى الحويصلات الخيطية تُمسك بها الفريسة وتشلّها.', objs: [...T], at: anchor(T[0], [0, .8, 0]) },
    { id: 'mouth', name: 'الفم', info: 'فتحة واحدة يدخل منها الغذاء ويخرج منها الفضلات (تجويف هضمي).', objs: [mouth], at: anchor(mouth, [0, .4, 0]) },
    { id: 'body', name: 'الجسم', info: 'كيس مجوّف من طبقتين من الخلايا، متماثل شعاعيًّا.', objs: [stalk, bell], at: anchor(stalk, [.6, 0, 0]) });
  return { root, parts, update(dt) { body.rotation.y += dt * .3; T.forEach((t, i) => t.rotation.z += Math.sin(performance.now() / 500 + i) * .002); },
    cam: { pos: [0, 1.5, 7], target: [0, .3, 0] }, inpage: { pos: [0, 1.5, 7], target: [0, .3, 0] },
    controls: [{ type: 'seg', label: 'الشكل', options: ['هيدرا (بوليب)', 'قنديل بحر (ميدوزا) — إثراء'], value: 0, on: k => { medusa = k === 1; set(); api.toast(medusa ? 'القنديل شكل سابح يشبه الجرس، وللاسعات شكلان: بوليب ثابت وميدوزا سابح.' : 'الهيدرا: جسم أنبوبي ثابت ولوامس حول الفم.'); } }],
    quiz: [{ q: 'المسِ الجزء الذي يحمل الخلايا اللاسعة.', a: 'tent' }, { q: 'المسِ فتحة الجسم الوحيدة.', a: 'mouth' }] };
}
const wrap = f => (api, v) => { const m = f(api, v); m.controls = m.controls || []; return m; };
export const BUILD7 = Object.fromEntries(Object.entries({ atmo: atmoModel, front: frontModel, sunearthmoon: sunEarthMoonModel, solar: solarModel, galaxy: galaxyModel, cell: cellModel, jelly: jellyModel }).map(([k, f]) => [k, wrap(f)]));
