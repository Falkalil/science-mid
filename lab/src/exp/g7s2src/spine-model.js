// ===== التجربة الاستهلالية: حيواناتٌ ذاتُ عمودٍ فقريّ (نموذج) — الأول المتوسط ف٢ · ص ١٢٥ =====
const NV = 14, SP = 0.95;
let bendK = 0;
function makeSpine() {
  const g = new THREE.Group(); const verts = [];
  const wire = new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(V3(0, 0, 0), V3(0, NV * SP, 0)), 8, 0.08, 8), std({ color: 0xc8a050, metalness: 0.9, roughness: 0.3 })); wire.visible = false; g.add(wire);
  for (let i = 0; i < NV; i++) { const v = new THREE.Group(); const body = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.6, 24), std({ color: 0xf2ead2, roughness: 0.6 })); const spike = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.9, 8), body.material); spike.rotation.x = -Math.PI / 2; spike.position.z = -0.9; const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 0.3, 20), std({ color: 0x5aa8e8, roughness: 0.4 })); disc.position.y = 0.45; v.add(body, spike, disc); v.visible = false; g.add(v); verts.push(v); }
  g.position.set(0, 1, 0); g.rotation.z = Math.PI / 2; g.position.set(NV * SP / 2, 1, 0); shadowAll(g); scene.add(g); g.userData = { verts, wire }; return g;
}
function pose() { const vs = objs.sp.userData.verts; let p = V3(0, 0, 0), a = 0; vs.forEach((v, i) => { v.position.copy(p); v.rotation.set(0, 0, a); p = p.clone().add(V3(-Math.sin(a) * SP, Math.cos(a) * SP, 0)); a += bendK * 0.11 * (i < NV - 1 ? 1 : 0); }); }
startLab({
  grade: 'الأول المتوسط', term: 'الثاني',
  short: 'نموذج العمود الفقري', title: 'حيواناتٌ ذاتُ عمودٍ فقريّ — نموذجٌ للعمودِ الفقريّ', page: 125,
  materials: ['حلقات بلاستيكية مثقوبة', 'سلك مرن', 'قطع إسفنجية رقيقة (تمثّل الأقراص الغضروفية)'],
  safety: 'أحذرُ من طرفي السلك المدبّبين.',
  hyp: {
    lead: 'العمودُ الفقريُّ مكوّنٌ من فقراتٍ كثيرةٍ صغيرة. أتوقّع:',
    q: 'لأنّ العمودَ الفقريَّ مكوّنٌ من فقراتٍ متعدّدة فإنّه …',
    opts: [{ k: 'a', t: 'يدعمُ الجسمَ ويستطيعُ الانحناءَ في الوقتِ نفسِه' }, { k: 'b', t: 'لا يستطيعُ الانحناءَ أبدًا مثل قضيبٍ واحد' }],
    good: 'a'
  },
  overview: [[0, 14, 22], [0, 3, 0]],
  build() { objs.sp = makeSpine(); objs.rod = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, NV * SP, 24), std({ color: 0xbfc5cc, roughness: 0.5 })); objs.rod.rotation.z = Math.PI / 2; objs.rod.position.set(0, 0.75, 7); objs.rod.castShadow = true; scene.add(objs.rod); makeTag('قضيب واحد للمقارنة', { w: 5.4, h: 1.1, pos: [0, 0.3, 9.5], bg: '#7f8c8d', fg: '#fff' }); objs.board = makeBoard(20, 9, [14, 0, -10], { rotY: -0.5 }); },
  steps: [
    { title: 'تثبيتُ الحلقاتِ على السلك', text: 'أستخدمُ حلقاتٍ بلاستيكيةً مثقوبةً وسلكًا مرنًا لصنعِ نموذجٍ للعمودِ الفقري: أثبّتُ الحلقاتِ على السلك مع قطعةٍ إسفنجيةٍ بين كلِّ حلقتين، وأثني طرفي السلكِ لمنعِ انزلاقِ الحلقات.', hint: 'زر نفّذ', cam: [[0, 10, 16], [0, 2, 0]], target: () => objs.rod,
      async run() { objs.sp.userData.wire.visible = true; pose(); for (const v of objs.sp.userData.verts) { v.visible = true; sfx('tap'); await wait(120); } } },
    { title: 'اختبارُ الحركةِ والانحناء', text: 'أختبرُ: هل يتحرّكُ نموذجي بسهولة؟ وإلى أيِّ مدًى يستطيعُ الانحناء؟ وأقارنُه بقضيبٍ واحدٍ له الطولُ نفسُه.', hint: 'النموذج', cam: [[0, 12, 18], [0, 3, 2]], target: () => objs.sp,
      async run() { objs.sp.userData.wire.visible = false; await tween(1400, (t) => { bendK = Math.sin(t * Math.PI) * 1.4; pose(); }); await tween(1400, (t) => { bendK = -Math.sin(t * Math.PI) * 1.4; pose(); }); bendK = 0; pose(); await tween(800, (t) => (objs.rod.rotation.y = Math.sin(t * Math.PI * 2) * 0.05)); sfx('tap');
        objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'المقارنة', head: ['', 'نموذج الفقرات', 'القضيب الواحد'], rows: [['الدعم', 'يدعم', 'يدعم'], ['الانحناء', 'ينحني بسهولة (نحو ٩٠°)', 'لا ينحني'], ['السبب', 'مفاصل بين الفقرات', 'قطعة واحدة صلبة']] })); addNote('٢. الانحناء', 'انحنى نموذج الفقرات بسهولة في الاتجاهين، ولم ينحنِ القضيب الواحد.'); },
      q: [{ p: 'لماذا انحنى النموذجُ ولم ينحنِ القضيب؟', o: ['لأنّ النموذجَ مكوّنٌ من فقراتٍ كثيرةٍ بينها مفاصلُ وأقراصٌ مرنة', 'لأنّ القضيبَ أخفّ', 'لأنّ السلكَ ساخن'], a: 0, ex: 'كلُّ مفصلٍ يسمحُ بحركةٍ صغيرة، ومجموعُ الحركاتِ يعطي انحناءً كبيرًا.' },
        { p: 'ما فائدةُ العمودِ الفقريِّ للحيوان؟', o: ['يدعمُ الجسمَ ويحمي الحبلَ العصبيَّ ويسمحُ بالانثناءِ والحركة', 'يهضمُ الطعام', 'يضخُّ الدم'], a: 0, ex: 'العمودُ الفقريُّ جزءٌ من الهيكلِ الداخليِّ للفقاريات، ويعملُ مع العضلاتِ على الحركة.' }] }
  ],
  concl: '<p>يتكوّنُ <b>العمودُ الفقريُّ</b> من <b>فقراتٍ</b> كثيرةٍ بينها مفاصلُ وأقراصٌ غضروفية، فهو <b>يدعمُ الجسم</b> ويسمحُ له <b>بالانحناءِ والحركة</b> في الوقتِ نفسِه، ويحمي <b>الحبلَ العصبيَّ</b> بداخلِه. أمّا القضيبُ الواحدُ فيدعمُ لكنّه لا ينحني.</p>',
  more: 'قارنْ عددَ فقراتِ رقبةِ الإنسانِ بعددِ فقراتِ رقبةِ الزرافة. ماذا تتوقّع؟ ابحثْ وتحقّق.'
});
