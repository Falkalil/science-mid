// ===== استقصاء من واقع الحياة (اصنع نموذجًا): مأوى للحيواناتِ المهدّدةِ بالانقراض — الأول المتوسط ف٢ · ص ١٤٦–١٤٧ =====
const ANIM = [{ n: 'الوعل النوبي', needs: 'مرتفعات صخرية، نباتات جبلية، ماء', home: 'جبال وصخور' }, { n: 'المها العربي', needs: 'سهول رملية، أعشاب صحراوية، ظلّ', home: 'صحراء رملية' }, { n: 'النمر العربي', needs: 'جبال وعرة، كهوف، فرائس', home: 'كهوف جبلية' }];
function rock(x, z, s) { const m = new THREE.Mesh(rockGeo(x + z, 0.3, 3), std({ color: 0xa08a70, roughness: 0.95 })); m.scale.set(s, s * 0.8, s); m.position.set(x, s * 0.6, z); m.castShadow = m.receiveShadow = true; m.visible = false; scene.add(m); return m; }
function bush(x, z) { const m = new THREE.Mesh(rockGeo(x * z, 0.4, 2), std({ color: 0x6a8a3a, roughness: 0.9 })); m.scale.set(0.9, 0.7, 0.9); m.position.set(x, 0.9, z); m.castShadow = true; m.visible = false; scene.add(m); return m; }
function ibex() { const g = new THREE.Group(); const m = std({ color: 0xb08a5a, roughness: 0.8 }); const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.55, 1.4, 6, 12), m); body.rotation.z = Math.PI / 2; body.position.y = 1.5; const head = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 10), m); head.position.set(1.15, 2.1, 0); [-0.25, 0.25].forEach((z) => { const horn = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.07, 6, 16, Math.PI * 1.1), std({ color: 0x4a3a2a })); horn.position.set(0.85, 2.5, z); horn.rotation.y = Math.PI / 2; g.add(horn); }); [[-0.6, -0.25], [-0.6, 0.25], [0.6, -0.25], [0.6, 0.25]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.07, 1.1, 8), m); l.position.set(x, 0.55, z); g.add(l); }); g.add(body, head); g.position.set(3, 2.4, -2); shadowAll(g); g.visible = false; scene.add(g); return g; }
startLab({
  grade: 'الأول المتوسط', term: 'الثاني', bookPages: [146, 147],
  short: 'مأوى للحيوانات المهدّدة', title: 'استقصاء: مأوى للحيواناتِ المهدّدةِ بالانقراض — صمّمْ موطنًا مناسبًا', page: 146,
  materials: ['لوح', 'أقلام ملوّنة', 'مواد من البيئة: حجارة، رمل، أغصان، أوراق نباتات', 'خيوط معدنية', 'نماذج بلاستيكية للحيوانات'],
  safety: 'أغسلُ يديّ بعد استخدامِ الموادِّ الطبيعية، وأحذرُ من الأطرافِ الحادّةِ للخيوطِ المعدنية.',
  hyp: {
    lead: 'المحميّاتُ وحدائقُ الحيوانِ تحاولُ توفيرَ بيئاتٍ تشبهُ المواطنَ الطبيعية. أتوقّع:',
    q: 'لكي يعيشَ الحيوانُ المهدّدُ بنجاحٍ في الأسر، يجبُ أن يوفّرَ النموذجُ …',
    opts: [{ k: 'a', t: 'الغذاءَ والماءَ والمأوى والمساحةَ التي تشبهُ موطنَه الطبيعيّ' }, { k: 'b', t: 'قفصًا صغيرًا فيه طعامٌ فقط' }],
    good: 'a'
  },
  overview: [[0, 20, 28], [0, 2, 0]],
  build() {
    objs.base = new THREE.Mesh(new RoundedBoxGeometry(22, 0.6, 16, 2, 0.2), std({ color: 0xd9c49a, roughness: 1, map: canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#d9c49a'; c.fillRect(0, 0, w, h); noise(c, w, h, 5000, '#a88a5a', 0.1, 0.35, 1, 2); }) })); objs.base.position.y = 0.3; objs.base.receiveShadow = true; scene.add(objs.base);
    objs.rocks = [[2, -3, 2.6], [5, -2, 2], [0, -5, 1.8], [6, -5, 3], [-2, -4, 1.4]].map(([x, z, s]) => rock(x, z, s));
    objs.bushes = [[-6, 3], [-3, 5], [-7, -2], [7, 4]].map(([x, z]) => bush(x, z));
    objs.water = new THREE.Mesh(new THREE.CircleGeometry(2.2, 32), std({ color: 0x5aa8d8, roughness: 0.05 })); objs.water.rotation.x = -Math.PI / 2; objs.water.position.set(-5, 0.62, -3); objs.water.visible = false; scene.add(objs.water);
    objs.fence = new THREE.Group(); for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2; const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2, 6), steel); p.position.set(Math.cos(a) * 10.5, 1.6, Math.sin(a) * 7.5); objs.fence.add(p); } objs.fence.visible = false; scene.add(objs.fence);
    objs.ibex = ibex(); objs.board = makeBoard(26, 11, [0, 0, -18]);
  },
  steps: [
    { title: 'اختيارُ حيوانٍ مهدّدٍ بالانقراض', text: 'أختارُ حيوانًا مهدّدًا بالانقراض، وأبحثُ في مكانِ وجودِه في الطبيعة: ماذا يأكل؟ وكيف يعيش؟ ولماذا يُعدُّ مهدّدًا؟', hint: 'زر نفّذ', cam: [[0, 16, 18], [0, 10, -18]], target: () => objs.base,
      async run() { const k = await choose('أيُّ حيوانٍ مهدّدٍ ستصمّمُ له مأوى؟', ANIM.map((a) => a.n)); objs.pick = k; objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'حاجات الحيوانات المهدّدة', head: ['الحيوان', 'حاجاته', 'موطنه'], rows: ANIM.map((a) => [a.n, a.needs, a.home]), hl: k })); addNote('١. الحيوان', ANIM[k].n + ': ' + ANIM[k].needs); },
      q: [{ p: 'لماذا تُعدُّ بعضُ الحيواناتِ مهدّدةً بالانقراض؟', o: ['بسببِ تدميرِ مواطنِها والصيدِ الجائرِ وقلّةِ الغذاء', 'لأنّها تعيشُ طويلًا', 'لأنّها كبيرةُ الحجم فقط'], a: 0, ex: 'حمايةُ المواطنِ الطبيعيةِ والمحميّاتُ من أهمِّ طرقِ إنقاذِها.' }] },
    { title: 'تصميمُ نموذجِ الموطن', text: 'أصمّمُ نموذجًا خاصًّا بالموطنِ المقترحِ يوفّرُ للحيوانِ الغذاءَ والماءَ والمأوى والمساحة، باستخدامِ موادَّ من البيئة.', hint: 'اللوح', cam: [[0, 18, 24], [0, 1, 0]], target: () => objs.base,
      async run() { for (const r of objs.rocks) { r.visible = true; sfx('tap'); await wait(200); } for (const b of objs.bushes) { b.visible = true; sfx('foil', 0.2); await wait(160); } objs.water.visible = true; sfx('drip'); await wait(300); objs.fence.visible = true; sfx('click'); objs.ibex.visible = true; await tween(1200, (t) => { objs.ibex.position.y = 2.4 + Math.sin(t * Math.PI) * 0.6; });
        addNote('٢. الموطن', 'صخور ومرتفعات للمأوى، نباتات للغذاء، بركة ماء، وسياج واسع يوفّر المساحة.'); } },
    { title: 'تقويمُ النموذج', text: 'أحدّدُ كم تبلغُ مساحةُ النموذج، وأيُّ الحيواناتِ تحتاجُ إلى موطنٍ كبير، ثم أقارنُ نموذجي بنماذجِ زملائي.', hint: 'الحيوان', cam: [[6, 10, 14], [3, 2, -2]], target: () => objs.ibex,
      async run() { await tween(1600, (t) => (objs.ibex.rotation.y = t * Math.PI * 2)); },
      q: [{ p: 'لماذا يجبُ أن يشبهَ المأوى الموطنَ الطبيعيَّ للحيوان؟', o: ['لأنّ الحيوانَ متكيّفٌ مع ظروفِ موطنِه، فيعيشُ ويتكاثرُ بصحّةٍ فيه', 'ليبدوَ جميلًا للزوّار فقط', 'لا حاجةَ لذلك'], a: 0, ex: 'الوعلُ النوبيُّ مثلًا متكيّفٌ مع تسلّقِ الصخورِ والجبال، فيحتاجُ إلى مرتفعاتٍ صخرية.' }] }
  ],
  concl: '<p>صمّمنا <b>مأوًى</b> لحيوانٍ مهدّدٍ بالانقراض يوفّرُ حاجاتِه الأساسية: <b>الغذاءَ والماءَ والمأوى والمساحة</b>، ويشبهُ <b>موطنَه الطبيعيّ</b>. فالمحميّاتُ وحدائقُ الحيوانِ الحديثةُ تساعدُ على حمايةِ الأنواعِ المهدّدةِ وإكثارِها ثم إعادتِها إلى البرّية.</p>',
  more: 'قدّمْ عرضًا شفهيًّا عن الحيواناتِ المهدّدةِ بالانقراضِ في المملكة، والمحميّاتِ التي تحميها.'
});
