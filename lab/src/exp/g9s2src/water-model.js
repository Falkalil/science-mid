// ===== استقصاء من واقع الحياة: نموذجٌ للجهدِ والتيّارِ الكهربائيّين — الثالث المتوسط ف٢ · ص ١٥٦–١٥٧ =====
// زمن امتلاء كأس ٥٠٠ مل (بيانات توضيحية)
const RUNS = [{ h: 30, d: 'واسع', t: 20 }, { h: 60, d: 'واسع', t: 14 }, { h: 60, d: 'ضيّق', t: 35 }];
const HS = { 30: 7, 60: 12 };
function funnel() { const g = new THREE.Group(); const pts = [[0.35, 0], [0.35, 1.2], [2.4, 3.6], [2.5, 3.7]].map(([x, y]) => new THREE.Vector2(x, y)); const f = new THREE.Mesh(new THREE.LatheGeometry(pts, 32), new THREE.MeshPhysicalMaterial({ color: 0xffa94d, transparent: true, opacity: 0.85, roughness: 0.3, side: THREE.DoubleSide })); g.add(f); const w = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 0.5, 2.4, 28), new THREE.MeshPhysicalMaterial({ color: 0x4aa3df, transparent: true, opacity: 0.7 })); w.position.y = 2.2; w.visible = false; g.add(w); g.userData.w = w; scene.add(g); return g; }
function hose(top, r) { const pts = [top, top.clone().add(V3(0, -2, 0)), V3(top.x + 3, 6, 2), V3(6.6, 7.6, 2)]; const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, r, 12), new THREE.MeshPhysicalMaterial({ color: 0xd0ece7, transparent: true, opacity: 0.75, roughness: 0.3 })); scene.add(m); return m; }
function stream(r) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.8, r * 0.6, 4.2, 10), new THREE.MeshPhysicalMaterial({ color: 0x4aa3df, transparent: true, opacity: 0.75 })); m.position.set(6.6, 5.4, 2); m.visible = false; scene.add(m); return m; }
const rows = [];
startLab({
  grade: 'الثالث المتوسط', term: 'الثاني', bookPages: [156, 157],
  short: 'نموذج الجهد والتيار', title: 'استقصاء: نموذجٌ للجهدِ والتيّار — كيف يعتمدُ تدفّقُ الماءِ على الارتفاعِ وقطرِ الأنبوب؟', page: 156,
  materials: ['قمع بلاستيكي', 'أنابيب مطاطية بأقطار مختلفة', 'حامل', 'ساعة إيقاف', 'مسطرة', 'كأس زجاجية سعتها ٥٠٠ مل', 'ماء'],
  safety: 'أرتدي النظّارةَ الواقية، وأمسحُ أيَّ ماءٍ يتسرّبُ على الأرض.',
  hyp: {
    lead: 'يشبهُ التيّارُ الكهربائيُّ جريانَ الماءِ في خرطومٍ متّصلٍ بخزّان. أتوقّع:',
    q: 'أتوقّعُ أنّ الماءَ يتدفّقُ أسرعَ عندما يكونُ القمعُ …',
    opts: [{ k: 'a', t: 'أعلى والأنبوبُ أوسع' }, { k: 'b', t: 'أخفضَ والأنبوبُ أضيق' }],
    good: 'a'
  },
  overview: [[0, 13, 32], [2, 7, 0]],
  build() { const post = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 20, 12), steel); post.position.set(-4, 10, 0); const base = new THREE.Mesh(new RoundedBoxGeometry(5, 0.5, 4, 2, 0.2), steel); base.position.set(-4, 0.25, 0); scene.add(post, base); shadowAll(post);
    objs.f = funnel(); objs.arm = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 4, 10), steel); objs.arm.rotation.z = Math.PI / 2; scene.add(objs.arm);
    objs.beaker = new Beaker({ r: 2.6, h: 6.2, max: 500 }); objs.beaker.group.position.set(6.6, 0, 2); scene.add(objs.beaker.group); objs.watch = makeStopwatch([12, 0, 6]);
    objs.ht = makeTag('', { w: 5, h: 1, pos: [-8, 8, 0] }); objs.board = makeBoard(24, 9, [0, 0, -14]); objs.setup = (h, wide) => { const y = HS[h]; objs.f.position.set(0, y, 0); objs.arm.position.set(-2, y + 3, 0); if (objs.hose) scene.remove(objs.hose); objs.r = wide ? 0.4 : 0.15; objs.hose = hose(V3(0, y, 0), objs.r); if (objs.st) scene.remove(objs.st); objs.st = stream(objs.r); objs.beaker.setMl(0); scene.remove(objs.ht); objs.ht = makeTag(`الارتفاع ${AR2(h)} سم · أنبوب ${wide ? 'واسع' : 'ضيّق'}`, { w: 8, h: 1, pos: [-9, y + 2, 0], bg: '#24529e', fg: '#fff' }); }; objs.setup(30, true); },
  steps: RUNS.map((r, k) => ({
    title: ['ارتفاعٌ ٣٠ سم وأنبوبٌ واسع', 'رفعُ القمعِ إلى ٦٠ سم', 'أنبوبٌ ضيّقٌ على الارتفاعِ نفسِه'][k],
    text: k === 0 ? 'أثبّتُ الأنبوبَ المطاطيَّ في أسفلِ القمعِ على الحامل، وأقيسُ الارتفاعَ بين القمعِ وفتحةِ الأنبوب (٣٠ سم)، ثم أصبُّ الماءَ في القمعِ وأسجّلُ زمنَ امتلاءِ الكأس.' : k === 1 ? 'أرفعُ القمعَ إلى ارتفاعِ ٦٠ سم مع الأنبوبِ الواسعِ نفسِه، وأكرّرُ القياس.' : 'أستبدلُ أنبوبًا أضيقَ بالأنبوبِ الواسعِ وأبقي الارتفاعَ ٦٠ سم، وأكرّرُ القياس.',
    hint: 'القمع', cam: [[4, 13, 34], [4, 7, 0]], target: () => objs.f,
    async run() { objs.setup(r.h, r.d === 'واسع'); await wait(300); sfx('pour', 1.2); objs.f.userData.w.visible = true; objs.st.visible = true; FF(true);
      await tween(Math.min(4200, r.t * 160), (t) => { objs.beaker.setMl(500 * t); objs.watch.set(r.t * t, ''); ffSet(t, `${AR2(Math.round(r.t * t))} ث`); objs.st.scale.x = objs.st.scale.z = 1 + Math.sin(t * 60) * 0.05; }, lin); FF(false); objs.st.visible = false; objs.f.userData.w.visible = false; sfx('beep');
      rows.push([AR2(r.h), r.d, AR2(r.t), AR2((500 / r.t).toFixed(1))]); objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'معدّل تدفّق الماء', head: ['الارتفاع (سم)', 'قطر الأنبوب', 'زمن امتلاء ٥٠٠ مل (ث)', 'معدّل التدفّق (مل/ث)'], rows, hl: rows.length - 1 })); },
    q: k === 1 ? [{ p: 'كيف يعتمدُ معدّلُ تدفّقِ الماءِ على ارتفاعِ القمع؟ وماذا يمثّلُ الارتفاعُ في الدائرةِ الكهربائية؟', o: ['يزدادُ التدفّقُ بزيادةِ الارتفاع، والارتفاعُ يمثّلُ الجهد', 'يقلُّ التدفّق، والارتفاعُ يمثّلُ المقاومة', 'لا يتغيّر'], a: 0, ex: 'زيادةُ الارتفاعِ تزيدُ طاقةَ وضعِ الماء، كما تزيدُ زيادةُ الجهدِ التيّارَ في الدائرة.' }] : k === 2 ? [
      { p: 'كيف يعتمدُ التدفّقُ على قطرِ الأنبوب؟ وماذا يمثّلُ الأنبوبُ الضيّق؟', o: ['يقلُّ التدفّقُ في الأنبوبِ الضيّق، ويمثّلُ المقاومةَ الكهربائيةَ الكبيرة', 'يزدادُ التدفّق، ويمثّلُ البطارية', 'لا يؤثّرُ القطر'], a: 0, ex: 'الأنبوبُ الضيّقُ يعيقُ الجريان، كما تقلّلُ المقاومةُ الكبيرةُ التيّارَ عند الجهدِ نفسِه.' },
      { p: 'ماذا يمثّلُ تدفّقُ الماءِ (مل/ث) في الدائرةِ الكهربائية؟', o: ['التيّارُ الكهربائي', 'الجهدُ الكهربائي', 'المقاومة'], a: 0, ex: 'التيّارُ هو معدّلُ تدفّقِ الشحنات، كما أنّ معدّلَ تدفّقِ الماءِ هو كمّيةُ الماءِ المارّةُ في الثانية.' }
    ] : undefined
  })),
  concl: '<p>ازدادَ معدّلُ تدفّقِ الماءِ عند <b>رفعِ القمع</b>، وقلَّ عند استخدامِ <b>أنبوبٍ أضيق</b>. وفي النموذج: يمثّلُ <b>الارتفاعُ الجهدَ الكهربائي</b>، ويمثّلُ <b>الأنبوبُ الضيّقُ المقاومةَ</b>، ويمثّلُ <b>معدّلُ تدفّقِ الماءِ التيّارَ</b>. فالتيّارُ يزدادُ بزيادةِ الجهدِ ويقلُّ بزيادةِ المقاومة (قانون أوم: الجهد = التيّار × المقاومة).</p>',
  more: 'كيف تمثّلُ بنموذجِ الماءِ دائرةً فيها مقاومتان متّصلتان على التوالي؟'
});
