// ===== استقصاء من واقع الحياة: مقارنةُ انعكاسِ الضوءِ وانكسارِه ونفاذِه — الثاني المتوسط ف٢ · ص ١٩٦–١٩٨ =====
const BEAM_Y = 1.2;
function beam(pts, col, w = 0.12, op = 0.9) { const g = new THREE.Group(); for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], d = b.clone().sub(a); const m = new THREE.Mesh(new THREE.CylinderGeometry(w, w, d.length(), 8), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, toneMapped: false })); m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); g.add(m); } scene.add(g); return g; }
const P = (x, z) => V3(x, BEAM_Y, z);
function makeTorch() { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.7, 4, 20), std({ color: 0x24529e, roughness: 0.4 })); b.rotation.z = Math.PI / 2; const h = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.6, 1, 20), std({ color: 0xcfd6dd, metalness: 0.8, roughness: 0.3 })); h.rotation.z = -Math.PI / 2; h.position.x = 2.4; const card = new THREE.Mesh(new THREE.CircleGeometry(1.1, 24), std({ color: 0x222, side: THREE.DoubleSide })); card.rotation.y = Math.PI / 2; card.position.x = 3; g.add(b, h, card); g.position.set(-14, BEAM_Y, 0); shadowAll(g); scene.add(g); return g; }
function makeMirror() { const g = new THREE.Group(); const m = new THREE.Mesh(new RoundedBoxGeometry(4, 3, 0.2, 1, 0.05), std({ color: 0xeef2f6, metalness: 1, roughness: 0.05 })); m.position.y = 1.5; const st = new THREE.Mesh(new RoundedBoxGeometry(4.4, 0.3, 1.2, 1, 0.1), blackPlastic); st.position.y = 0.15; g.add(m, st); g.position.set(0, 0, 0); g.rotation.y = Math.PI / 4; shadowAll(g); g.visible = false; scene.add(g); return g; }
function makeCase() { const m = new THREE.Mesh(new RoundedBoxGeometry(0.6, 3, 4, 1, 0.05), new THREE.MeshPhysicalMaterial({ color: 0xf2f8ff, transparent: true, opacity: 0.3, roughness: 0.05 })); m.position.set(0, 1.5, 0); m.rotation.y = 0.5; m.visible = false; scene.add(m); return m; }
function makeGlass() { const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 4, 32, 1, true), (() => { const m = glassMaterial(0xffffff, 0.05); m.envMapIntensity = 0.9; return m; })()); c.position.y = 2; const w = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.55, 3, 32), new THREE.MeshPhysicalMaterial({ color: 0x8ec9ea, transparent: true, opacity: 0.45, depthWrite: false })); w.position.y = 1.5; g.add(c, w); g.visible = false; scene.add(g); return g; }
function makePrism() { const s = new THREE.Shape(); s.moveTo(0, 1.7); s.lineTo(-1.5, -0.9); s.lineTo(1.5, -0.9); s.closePath(); const geo = new THREE.ExtrudeGeometry(s, { depth: 3, bevelEnabled: false }); geo.rotateX(-Math.PI / 2); geo.translate(0, 0, 0); const m = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color: 0xf4fbff, transparent: true, opacity: 0.35, roughness: 0.02, clearcoat: 1 })); m.position.set(0, 0, 0); m.visible = false; scene.add(m); return m; }
let beams = [];
const clear = () => { beams.forEach((b) => scene.remove(b)); beams = []; };
const rows = [];
function rec(a, b, c) { rows.push([a, b, c]); objs.board.draw((cc, W, H) => drawTable(cc, W, H, { title: 'سلوك شعاع الضوء', head: ['السطح', 'كيف يتأثّر الشعاع؟', 'الألوان المتكوّنة'], rows, hl: rows.length - 1 })); }
startLab({
  grade: 'الثاني المتوسط', term: 'الثاني', bookPages: [196, 197],
  short: 'انعكاس الضوء وانكساره', title: 'استقصاء: مقارنةُ انعكاسِ الضوءِ وانكسارِه ونفاذِه', page: 196,
  materials: ['قطعة ورق مقوّى فيها شقّ', 'شريط لاصق', 'مصباح يدوي صغير', 'مرآة مستوية', 'علبة قرص مدمج شفّافة', 'كأس زجاجية', 'منشور زجاجي', 'ماء'],
  safety: 'لا أوجّهُ شعاعَ الضوءِ إلى عيونِ زملائي.',
  hyp: {
    lead: 'ماذا يحدثُ لموجاتِ الضوءِ عندما تسقطُ على السطحِ الفاصلِ بين مادّتين؟ أتوقّع:',
    q: 'أتوقّعُ أنّ المنشورَ الزجاجيَّ …',
    opts: [{ k: 'a', t: 'يكسرُ الضوءَ الأبيضَ ويحلّلُه إلى ألوانٍ مختلفة' }, { k: 'b', t: 'يعكسُ الضوءَ فقط كالمرآة' }],
    good: 'a'
  },
  overview: [[0, 18, 20], [0, 1, 0]],
  build() { objs.torch = makeTorch(); objs.mirror = makeMirror(); objs.case = makeCase(); objs.glass = makeGlass(); objs.prism = makePrism(); objs.screen = new THREE.Mesh(new THREE.PlaneGeometry(10, 5), std({ color: 0xffffff, roughness: 0.9 })); objs.screen.position.set(9, 2.5, -6); objs.screen.rotation.y = -0.5; scene.add(objs.screen); objs.board = makeBoard(26, 11, [-4, 0, -16]); },
  steps: [
    { title: 'الشعاعُ الضيّقُ والمرآة', text: 'أضعُ القرصَ المقوّى المشقوقَ أمامَ المصباحِ لأحصلَ على شعاعٍ ضيّق، ثم أُسقطُ الشعاعَ على المرآةِ المستوية وألاحظ.', hint: 'المصباح', cam: [[0, 16, 14], [0, 1, 0]], target: () => objs.torch,
      async run() { objs.mirror.visible = true; sfx('click'); beams.push(beam([P(-11, 0), P(-0.3, 0), P(-0.3, -9)], 0xfff4c8)); rec('المرآة المستوية', 'انعكس (زاوية الانعكاس = زاوية السقوط)', 'لا ألوان'); } },
    { title: 'حافظةُ الأقراصِ الشفّافة', text: 'أُسقطُ الشعاعَ على حافظةِ الأقراصِ الشفّافة، وألاحظُ ما يحدث.', hint: 'المصباح', cam: [[0, 16, 14], [0, 1, 0]], target: () => objs.torch,
      async run() { clear(); objs.mirror.visible = false; objs.case.visible = true; beams.push(beam([P(-11, 0), P(-0.15, 0), P(0.3, -0.35), P(12, -0.6)], 0xfff4c8)); beams.push(beam([P(-0.2, 0), P(-6, -5)], 0xfff4c8, 0.05, 0.35)); rec('حافظة الأقراص', 'نفذ معظمه مع انكسار بسيط وانعكاس ضعيف', 'لا ألوان'); } },
    { title: 'الكأسُ المملوءةُ بالماء', text: 'أُسقطُ الشعاعَ على الكأسِ المملوءةِ بالماء، وألاحظُ اتجاهَ الشعاعِ بعد خروجِه.', hint: 'المصباح', cam: [[0, 16, 14], [0, 1, 0]], target: () => objs.torch,
      async run() { clear(); objs.case.visible = false; objs.glass.visible = true; beams.push(beam([P(-11, 0.8), P(-1.4, 0.8), P(1.3, -0.2), P(10, -3.5)], 0xfff4c8)); rec('كأس الماء', 'نفذ وانكسر (تغيّر اتجاهه)', 'ألوان خفيفة عند الحواف'); },
      q: [{ p: 'لماذا تغيّرَ اتجاهُ الشعاعِ عند دخولِه الماءَ وخروجِه منه؟', o: ['لأنّ سرعةَ الضوءِ تتغيّرُ عند انتقالِه من الهواءِ إلى الماءِ فينكسر', 'لأنّ الماءَ يعكسُ كلَّ الضوء', 'لأنّ الكأسَ ملوّنة'], a: 0, ex: 'الانكسارُ تغيّرُ اتجاهِ الموجةِ عند انتقالِها بين وسطينِ تختلفُ فيهما سرعتُها.' }] },
    { title: 'المنشورُ الزجاجي', text: 'أُسقطُ الشعاعَ على أحدِ أوجهِ المنشور، وألاحظُ الشعاعَ الخارجَ على الشاشة، وأرسمُ مخطّطًا يبيّنُ كيف انكسرَ الضوء.', hint: 'المصباح', cam: [[2, 16, 14], [3, 1, -2]], target: () => objs.torch,
      async run() { clear(); objs.glass.visible = false; objs.prism.visible = true; beams.push(beam([P(-11, 0.5), P(-0.8, 0.5), P(0.6, -0.3)], 0xffffff));
        const cols = [0xff2a2a, 0xff8a1a, 0xffe62a, 0x3ad04a, 0x2a7aff, 0x4a2ad0, 0x9a2ad0]; cols.forEach((c, i) => beams.push(beam([P(0.6, -0.3), P(8.2 - i * 0.12, -4.8 - i * 0.35)], c, 0.07))); sfx('clink');
        rec('المنشور الزجاجي', 'انكسر مرّتين وتحلّل', 'ألوان الطيف: أحمر ← بنفسجي'); addNote('٤. المنشور', 'انكسر الضوء الأبيض في المنشور وتحلّل إلى ألوان الطيف السبعة.'); },
      q: [
        { p: 'أيُّ الأجسامِ عكسَ الضوء؟ وأيُّها كسرَه ونفذَ خلالَه؟', o: ['المرآةُ عكست الضوء، والماءُ والمنشورُ وحافظةُ الأقراصِ كسرته ونفذَ خلالَها', 'المنشورُ عكسَ الضوءَ فقط', 'جميعُها عكست الضوء'], a: 0, ex: 'السطوحُ اللامعةُ المعتمةُ تعكس، والموادُّ الشفّافةُ ينفذُ الضوءُ خلالَها وينكسر.' },
        { p: 'لماذا تحلّلَ الضوءُ الأبيضُ إلى ألوانٍ في المنشور؟', o: ['لأنّ كلَّ لونٍ ينكسرُ بزاويةٍ مختلفةٍ قليلًا', 'لأنّ المنشورَ يلوّنُ الضوء', 'لأنّ المصباحَ ملوّن'], a: 0, ex: 'الضوءُ الأبيضُ مزيجٌ من الألوان؛ والبنفسجيُّ ينكسرُ أكثرَ من الأحمر، فتتفرّقُ الألوان.' }
      ] }
  ],
  concl: '<p>عندما يسقطُ الضوءُ على سطحٍ فاصل: <b>ينعكسُ</b> عن المرآة، و<b>ينفذُ</b> في الموادِّ الشفّافةِ مثل الماءِ والمنشورِ و<b>ينكسرُ</b> فيتغيّرُ اتجاهُه. وفي <b>المنشور</b> ينكسرُ كلُّ لونٍ بزاويةٍ مختلفة، فيتحلّلُ الضوءُ الأبيضُ إلى <b>ألوانِ الطيف</b>.</p>',
  more: 'كيف يتكوّنُ قوسُ قزحٍ في السماء؟ اربطْ إجابتَك بما شاهدتَه في المنشور.'
});
