// ===== استقصاء من واقع الحياة (صمّم بنفسك): تفاعلات فصيلة الدم — الثاني المتوسط · ص ١٥٤–١٥٥ =====
// محاكاة: «دم زائف» وكواشف تمثّل مولّدات الضدّ (كما في الكتاب) — لا يُستخدَمُ دمٌ حقيقيّ
const TYPES = [{ n: 'A', hasA: true, hasB: false }, { n: 'B', hasA: false, hasB: true }, { n: 'AB', hasA: true, hasB: true }, { n: 'O', hasA: false, hasB: false }];
const CX = (i) => -9 + i * 6;
const res = TYPES.map(() => ({ a: null, b: null }));
function makeCup(x, z) {
  const pts = []; for (let i = 0; i <= 10; i++) { const t = i / 10; pts.push(new THREE.Vector2(1.6 + 0.4 * t, t * 2.2)); } pts.unshift(new THREE.Vector2(0, 0));
  const c = new THREE.Mesh(new THREE.LatheGeometry(pts, 32), glassMaterial(0xffffff, 0.06)); c.position.set(x, 0, z); c.renderOrder = 5; scene.add(c);
  const liq = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.62, 1.1, 32), std({ color: 0xb3191f, roughness: 0.25 })); liq.position.set(x, 0.6, z); scene.add(liq);
  return liq;
}
function makeReagent(col, label, pos) { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 3, 20), new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.1, transparent: true, opacity: 0.85 })); b.position.y = 1.5; const t = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1, 10), std({ color: 0xeeeeee })); t.position.y = 3.5; const cap = new THREE.Mesh(new THREE.SphereGeometry(0.5, 12, 8), std({ color: 0x222 })); cap.position.y = 3.2; g.add(b, cap, t); g.position.set(...pos); shadowAll(g); scene.add(g); makeTag(label, { w: 4.4, h: 1, pos: [pos[0], 0.3, pos[2] + 2], bg: '#fff', fg: '#333' }); return g; }
const clumps = [];
function clump(i, z) { for (let k = 0; k < 40; k++) { const m = new THREE.Mesh(rockGeo(k, 0.5, 1), std({ color: 0x5a0a0e, roughness: 0.7 })); const a = R(0, 6.28), r = R(0, 1.4); m.position.set(CX(i) + Math.cos(a) * r, 1.17, z + Math.sin(a) * r); m.scale.setScalar(0.001); scene.add(m); clumps.push({ m, s: R(0.12, 0.28) }); } }
function draw(hl) { objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'تفاعلات فصيلة الدم', head: ['فصيلة الدم', 'تخثّر مع مولّد الضدّ A؟', 'تخثّر مع مولّد الضدّ B؟'], rows: TYPES.map((t, i) => [t.n, res[i].a === null ? '' : res[i].a ? 'نعم' : 'لا', res[i].b === null ? '' : res[i].b ? 'نعم' : 'لا']), hl })); }
async function test(row, z, dropper, key) {
  const p0 = dropper.position.clone(); const newC = [];
  for (let i = 0; i < 4; i++) {
    await carry(dropper, [CX(i) + 0.3, 5.5, z], [0, 0, 2.6], { h: 2, ms: 380 }); sfx('drip');
    const react = key === 'a' ? TYPES[i].hasA : TYPES[i].hasB; res[i][key] = react; draw(i);
    if (react) { const s0 = clumps.length; clump(i, z); const mine = clumps.slice(s0); await tween(900, (t) => mine.forEach((c) => c.m.scale.setScalar(Math.max(0.001, c.s * t)))); sfx('sand', 0.4); } else await wait(500);
  }
  await carry(dropper, p0, [0, 0, 0], { h: 3, ms: 600 });
}
startLab({
  grade: 'الثاني المتوسط', term: 'الأول', bookPages: [154, 155],
  short: 'تفاعلات فصيلة الدم', title: 'استقصاء: تفاعلات فصيلة الدم — أيُّ الفصائلِ تتخثّرُ مع مولّدِ الضدّ؟', page: 154,
  materials: ['دم زائف (حليب قليل الدسم + ماء + صبغة طعام حمراء)', 'محلول يمثّل مولّد الضدّ A', 'محلول يمثّل مولّد الضدّ B', 'قطّارات', 'كؤوس ورقية صغيرة', 'قلم تخطيط'],
  safety: 'لا أتذوّقُ أو آكلُ أو أشربُ أيًّا من موادِّ المختبر. نستخدمُ دمًا زائفًا للمحاكاةِ فقط.',
  hyp: {
    lead: 'تُحدَّدُ فصائلُ الدمِ (A، B، AB، O) بوجودِ مولّداتِ الضدِّ على سطحِ خلايا الدمِ الحمراء أو غيابِها. أكوّنُ فرضيّة:',
    q: 'عند إضافةِ مولّدِ الضدّ A، يتخثّرُ الدمُ في الفصائلِ …',
    opts: [{ k: 'a', t: 'A و AB فقط' }, { k: 'b', t: 'جميعِ الفصائل' }],
    good: 'a'
  },
  overview: [[0, 20, 28], [0, 1, 1]],
  build() {
    objs.cupsA = TYPES.map((t, i) => makeCup(CX(i), -2)); objs.cupsB = TYPES.map((t, i) => makeCup(CX(i), 4));
    TYPES.forEach((t, i) => makeTag(t.n, { w: 2, h: 1.4, pos: [CX(i), 0.3, -5.6], bg: '#b3191f', fg: '#fff' }));
    makeTag('مع A', { w: 2.4, h: 1, pos: [-14, 0.3, -2], bg: '#fff', fg: '#333' }); makeTag('مع B', { w: 2.4, h: 1, pos: [-14, 0.3, 4], bg: '#fff', fg: '#333' });
    objs.dA = makeReagent(0xf6eeb0, 'مولّد الضدّ A', [-10, 0, 12]); objs.dB = makeReagent(0xd6ecff, 'مولّد الضدّ B', [-4, 0, 12]);
    objs.board = makeBoard(24, 11, [14, 0, -12], { rotY: -0.45 });
  },
  steps: [
    {
      title: 'تجهيزُ العيّنات وجدولُ البيانات', text: 'أضعُ في كؤوسٍ صغيرةٍ عيّناتٍ من الدمِ الزائفِ تمثّلُ الفصائلَ الأربعَ، وأكتبُ اسمَ كلِّ فصيلةٍ على كأسِها، وأرسمُ جدولَ البيانات. وأستعملُ الفصيلةَ O بوصفِها عاملًا ضابطًا.',
      hint: 'لوحة البيانات', cam: [[10, 16, 18], [12, 8, -10]], target: () => objs.board.group,
      async run() { draw(); sfx('tap'); addNote('١. الإعداد', 'أربع فصائل: A، B، AB، O (الضابط).'); }
    },
    {
      title: 'إضافةُ مولّدِ الضدّ A', text: 'أضيفُ قطرةً من محلولِ مولّدِ الضدّ A إلى كلِّ فصيلة، وألاحظُ أين يحدثُ التخثّر (تكتّلُ خلايا الدم)، وأسجّلُ ملاحظاتي.',
      hint: 'قطّارة مولّد الضدّ A', cam: [[0, 16, 22], [0, 1, -1]], target: () => objs.dA,
      async run() { await test(0, -2, objs.dA, 'a'); addNote('٢. مولّد الضدّ A', 'حدث التخثّر في الفصيلتين A و AB فقط.'); },
      q: [
        { p: 'في أيِّ الفصائلِ حدثَ التخثّرُ مع مولّدِ الضدّ A؟', o: ['A و AB', 'B و O', 'جميعُها'], a: 0, ex: 'خلايا الدمِ في الفصيلتين A و AB تحملُ مولّدَ الضدّ A على سطحِها فتتكتّل.' },
        { p: 'ما العاملُ الضابطُ في هذه التجربة؟', o: ['الفصيلةُ O التي لا تحملُ مولّدَ ضدٍّ A ولا B', 'القطّارة', 'لونُ الكأس'], a: 0, ex: 'الفصيلةُ O لا تتخثّرُ مع أيٍّ من المحلولين، فنقارنُ بها التغيّرات.' }
      ]
    },
    {
      title: 'ماذا لو أضفنا مولّدَ الضدّ B؟', text: 'أكرّرُ الاختبارَ على عيّناتٍ جديدةٍ بإضافةِ مولّدِ الضدّ B إلى كلِّ فصيلة، وأسجّلُ ملاحظاتي.',
      hint: 'قطّارة مولّد الضدّ B', cam: [[0, 16, 26], [0, 1, 2]], target: () => objs.dB,
      async run() { await test(1, 4, objs.dB, 'b'); addNote('٣. مولّد الضدّ B', 'حدث التخثّر في الفصيلتين B و AB فقط، ولم تتخثّر O في الحالتين.'); },
      q: [
        { p: 'ماذا يحدثُ عند إضافةِ مولّدِ الضدّ B إلى كلِّ فصائلِ الدم؟', o: ['تتخثّرُ B و AB فقط', 'تتخثّرُ A و O', 'لا يتخثّرُ شيء'], a: 0, ex: 'الفصيلتان B و AB تحملانِ مولّدَ الضدّ B.' },
        { p: 'ماذا يمكنُ أن يحدثَ لشخصٍ إذا نُقلَ إليه دمٌ لا يتوافقُ مع فصيلةِ دمِه؟', o: ['قد يتخثّرُ الدمُ في أوعيتِه فتسدُّها، وهذا خطرٌ على حياتِه', 'لا يحدثُ شيء', 'تتغيّرُ فصيلتُه'], a: 0, ex: 'لذلك تُحدَّدُ فصيلةُ دمِ المتبرّعِ والمستقبِلِ بدقّةٍ قبلَ عمليةِ نقلِ الدم.' }
      ]
    }
  ],
  concl: '<p>تُحدَّدُ <b>فصيلةُ الدم</b> بمولّداتِ الضدِّ على سطحِ خلايا الدمِ الحمراء: الفصيلةُ A تتخثّرُ مع مولّدِ الضدّ A، والفصيلةُ B مع مولّدِ الضدّ B، والفصيلةُ AB مع كليهما، أمّا الفصيلةُ O فلا تتخثّرُ مع أيٍّ منهما (الضابط). ولهذا يجبُ التأكّدُ من <b>توافقِ الفصائل</b> قبلَ نقلِ الدم.</p>',
  more: 'اكتبْ تقريرًا مختصرًا عن كيفيةِ تحديدِ فصائلِ الدم، وأهميةِ معرفتِها قبلَ عمليةِ نقلِ الدم.'
});
