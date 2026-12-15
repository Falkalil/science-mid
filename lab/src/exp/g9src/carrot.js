// ===== التجربة الاستهلالية: لماذا يدخلُ الماءُ خلايا النباتِ ويخرجُ منها؟ (الجزر) — الثالث المتوسط · ص ٨٥ =====
function makeCarrot() {
  const pts = []; for (let i = 0; i <= 16; i++) { const t = i / 16; pts.push(new THREE.Vector2(0.75 * Math.pow(Math.sin(Math.min(1, t * 1.15) * Math.PI / 2), 0.6) * (1 - t * 0.85) + 0.02, -t * 9)); }
  const m = new THREE.MeshStandardMaterial({ color: 0xe8741e, roughness: 0.6, map: canvasTex(128, 512, (c, w, h) => { c.fillStyle = '#e8741e'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(150,70,10,.35)'; for (let y = 10; y < h; y += R(18, 34)) { c.lineWidth = R(1, 3); c.beginPath(); c.moveTo(0, y); c.lineTo(w, y + R(-4, 4)); c.stroke(); } }) });
  const g = new THREE.Group(); const body = new THREE.Mesh(new THREE.LatheGeometry(pts, 24), m); body.rotation.z = Math.PI / 2; body.position.x = -4.5; g.add(body);
  const cap = new THREE.Mesh(new THREE.CircleGeometry(0.76, 24), std({ color: 0xf29a4a, roughness: 0.7 })); cap.rotation.y = -Math.PI / 2; cap.position.x = -4.5; g.add(cap);
  shadowAll(g); scene.add(g); g.userData = { body, m, bend: 0 }; return g;
}
function setState(c, s) { // s>0 منتفخ صلب، s<0 ليّن منكمش
  c.userData.body.scale.set(1, 1 + 0.06 * s, 1 + 0.06 * s); c.rotation.z = s < 0 ? -0.18 * -s : 0; c.userData.m.color.setHex(s < 0 ? 0xd2691e : 0xf07a22);
}
function makeContainer(x, label, salty) {
  const g = new THREE.Group(); const walls = glassBox(14, 6, 7, 0.08); walls.position.y = 3.2; g.add(walls);
  const w = new THREE.Mesh(new THREE.BoxGeometry(13.6, 4.6, 6.6), new THREE.MeshPhysicalMaterial({ color: salty ? 0xd6e9f2 : 0x9fd2ec, transparent: true, opacity: 0.4, depthWrite: false })); w.position.y = 2.6; w.renderOrder = 2; g.add(w);
  g.position.set(x, 0, 0); scene.add(g); blob(g, 9, 0.3, false); makeTag(label, { w: 5, h: 1.1, pos: [x, 0.3, 5], bg: salty ? '#7f8c8d' : '#2e86de', fg: '#fff' }); return g;
}
function bend(c, k) { c.userData.body.rotation.y = 0; c.userData.body.scale.y = 1 - 0.08 * k; c.position.y = Math.max(c.userData.y0 || 0.8, c.position.y); }
const rows = [];
startLab({
  grade: 'الثالث المتوسط', term: 'الأول',
  short: 'الخاصية الأسموزية في الجزر', title: 'لماذا يدخلُ الماءُ خلايا النبات، ويخرجُ منها؟', page: 85,
  materials: ['وعاء فيه ٢٥٠ مل ماء + ١٥ غ ملح («ماء مالح»)', 'وعاء فيه ٢٥٠ مل ماء عذب', 'ستّ جزرات رفيعة متماثلة', 'ميزان', 'ساعة إيقاف'],
  safety: 'لا آكلُ الجزرَ المستخدمَ في التجربة، وأمسحُ الماءَ المنسكب.',
  hyp: {
    lead: 'يتحرّكُ الماءُ عبرَ أغشيةِ الخلايا من المكانِ الأعلى تركيزًا للماءِ إلى الأقلّ. أتوقّع:',
    q: 'أتوقّعُ أنّ الجزرَ في الماءِ المالحِ بعد ٣٠ دقيقة …',
    opts: [{ k: 'a', t: 'يفقدُ ماءً فيصبحُ ليّنًا مرنًا' }, { k: 'b', t: 'يمتصُّ ماءً فيصبحُ أكثرَ صلابة' }],
    good: 'a'
  },
  overview: [[0, 18, 32], [0, 2, 1]],
  build() {
    objs.salt = makeContainer(-10, 'ماء مالح', true); objs.fresh = makeContainer(10, 'ماء عذب', false);
    objs.c = [0, 1, 2, 3, 4, 5].map((i) => { const c = makeCarrot(); c.position.set(-6 + (i % 3) * 6 - 0.5 + (i > 2 ? 0 : 0), 0.8, 12 + (i > 2 ? 2 : 0)); c.userData.y0 = 0.8; return c; });
    makeTag('على الطاولة', { w: 4.4, h: 1.1, pos: [0, 0.3, 4], bg: '#e67e22', fg: '#fff' });
    objs.saltPile = new THREE.Mesh(new THREE.ConeGeometry(1.2, 1, 24), std({ color: 0xffffff, roughness: 0.9 })); objs.saltPile.position.set(-18, 0.5, 8); scene.add(objs.saltPile);
    objs.watch = makeStopwatch([18, 0, 10]); objs.board = makeBoard(26, 11, [0, 0, -16]);
  },
  steps: [
    {
      title: 'تحضيرُ الماءِ المالحِ والعذب', text: 'أضيفُ ١٥ غرامًا من الملحِ إلى وعاءٍ فيه ٢٥٠ مل من الماءِ وأحرّكُه، وأكتبُ عليه «ماء مالح». وأحضرُ وعاءً آخرَ فيه ٢٥٠ مل من الماءِ العذب.',
      hint: 'الملح', cam: [[-8, 14, 22], [-10, 2, 2]], target: () => objs.saltPile,
      async run() { await carry(objs.saltPile, [-10, 7, 0], [0, 0, 2.5], { h: 3, ms: 900 }); sfx('sand', 1.2); await tween(800, (t) => objs.saltPile.scale.setScalar(Math.max(0.01, 1 - t))); objs.saltPile.visible = false; }
    },
    {
      title: 'توزيعُ الجزرات', text: 'أضعُ جزرتين في كلِّ وعاء، وأُبقي جزرتين على طاولةِ المختبر.',
      hint: 'الجزر', cam: [[0, 16, 28], [0, 2, 3]], target: () => objs.c[0],
      async run() { const dst = [[-10, 2.2, -1.5], [-10, 2.2, 1.5], [10, 2.2, -1.5], [10, 2.2, 1.5], [-2, 0.8, 7], [3, 0.8, 7]];
        for (let i = 0; i < 6; i++) { await carry(objs.c[i], dst[i].map((v, k) => k === 0 ? v + 2 : v), null, { h: 5, ms: 550 }); sfx(i < 4 ? 'drip' : 'tap'); } }
    },
    {
      title: 'الانتظارُ ٣٠ دقيقةً والفحص', text: 'بعد ٣٠ دقيقة، أُخرجُ كلَّ جزرتينِ وأضعُهما بجانبِ الوعاءِ الذي كانتا فيه، وأفحصُ الجزراتِ الستّ: أحاولُ ثنيَها، وأقيسُ كتلتَها.',
      hint: 'ساعة الإيقاف', cam: [[0, 16, 28], [0, 2, 3]], target: () => objs.watch.group,
      async run() { FF(true); await tween(2600, (t) => { objs.watch.set(t * 1800, ''); ffSet(t, `${AR2(Math.round(t * 30))} د`); setState(objs.c[0], -t); setState(objs.c[1], -t); setState(objs.c[2], t); setState(objs.c[3], t); }, lin); FF(false); sfx('beep');
        for (let i = 0; i < 4; i++) await carry(objs.c[i], [i < 2 ? -10 + (i - 0.5) * 3 : 10 + (i - 2.5) * 3 + 2, 0.8, 7], null, { h: 5, ms: 500 });
        objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'ملاحظات الجزر بعد ٣٠ دقيقة', head: ['المكان', 'الملمس', 'الكتلة (متوسط)', 'التفسير'], rows: [['الماء المالح', 'ليّن ينثني', '٢٨ غ (كانت ٣٠)', 'خرج الماء من الخلايا'], ['الماء العذب', 'صلب منتفخ', '٣١ غ (كانت ٣٠)', 'دخل الماء إلى الخلايا'], ['الطاولة', 'كما هو', '٣٠ غ', 'ضابط']] }));
        addNote('٣. الملاحظات', 'جزر الماء المالح ليّن وفقد كتلة، وجزر الماء العذب صلب وزادت كتلته، وجزر الطاولة كما هو (ضابط).'); },
      q: [
        { p: 'لماذا أصبحَ جزرُ الماءِ المالحِ ليّنًا؟', o: ['لأنّ الماءَ خرجَ من خلاياه بالخاصيّةِ الأسموزيةِ إلى المحلولِ الأعلى تركيزًا للملح', 'لأنّ الملحَ دخلَ وأذابَه', 'لأنّه سخُن'], a: 0, ex: 'ينتقلُ الماءُ عبرَ الغشاءِ من حيثُ تركيزُه أعلى (داخلَ الخلية) إلى حيثُ تركيزُه أقلّ (الماءُ المالح)، فتنكمشُ الخلايا.' },
        { p: 'ما دورُ الجزرتينِ اللتينِ بقيتا على الطاولة؟', o: ['ضابطٌ نقارنُ به التغيّراتِ في الجزرِ الآخر', 'لا دورَ لهما', 'لتجفيفِهما'], a: 0, ex: 'الضابطُ يوضّحُ أنّ التغيّرَ حدثَ بسببِ نوعِ الماءِ لا بسببِ مرورِ الوقتِ فقط.' }
      ]
    },
    {
      title: 'التفكيرُ الناقد: تبديلُ الأماكن', text: 'أتوقّعُ ثم أختبر: أنقلُ جزرتي الماءِ المالحِ إلى الماءِ العذب، وجزرتي الماءِ العذبِ إلى الطاولة، وجزرتي الطاولةِ إلى الماءِ المالح، وأتركُها ٣٠ دقيقة.',
      hint: 'زر نفّذ', cam: [[0, 16, 28], [0, 2, 3]], target: () => objs.board.group,
      async run() { const to = [[10, 2.2, -1.5], [10, 2.2, 1.5], [-2, 0.8, 7], [3, 0.8, 7], [-10, 2.2, -1.5], [-10, 2.2, 1.5]];
        for (let i = 0; i < 6; i++) await carry(objs.c[i], [to[i][0] + 2, to[i][1], to[i][2]], null, { h: 5, ms: 450 });
        FF(true); await tween(2400, (t) => { setState(objs.c[0], -1 + 1.6 * t); setState(objs.c[1], -1 + 1.6 * t); setState(objs.c[2], 1 - 0.3 * t); setState(objs.c[3], 1 - 0.3 * t); setState(objs.c[4], -t); setState(objs.c[5], -t); ffSet(t, `${AR2(Math.round(t * 30))} د`); }, lin); FF(false);
        addNote('٤. بعد التبديل', 'جزر الماء المالح استعاد صلابته في الماء العذب، وجزر الطاولة لان في الماء المالح، وجزر الماء العذب بقي صلبًا تقريبًا.'); },
      q: [{ p: 'ماذا حدثَ للجزرِ الليّنِ عندما نُقلَ إلى الماءِ العذب؟', o: ['امتصَّ الماءَ واستعادَ صلابتَه', 'ازدادَ ليونة', 'لم يتغيّر'], a: 0, ex: 'الماءُ العذبُ تركيزُ الماءِ فيه أعلى من داخلِ الخلايا، فيدخلُها بالخاصيّةِ الأسموزية.' }]
    }
  ],
  concl: '<p>ينتقلُ الماءُ عبرَ أغشيةِ الخلايا بـ<b>الخاصيّةِ الأسموزية</b> من المكانِ الأعلى تركيزًا للماءِ إلى الأقلّ: فـ<b>خرجَ الماءُ</b> من خلايا الجزرِ في الماءِ المالحِ فأصبحَ ليّنًا وفقدَ كتلة، و<b>دخلَ الماءُ</b> خلايا الجزرِ في الماءِ العذبِ فأصبحَ صلبًا. والجزرُ على الطاولةِ كان ضابطًا. وعند تبديلِ الأماكنِ انعكستِ التغيّرات.</p>',
  more: 'لماذا تذبلُ النباتاتُ إذا سُقيت بماءٍ شديدِ الملوحة؟ اربطْ إجابتَك بنتائجِ هذه التجربة.'
});
