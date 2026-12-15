// ===== استقصاء من واقع الحياة (صمّم بنفسك): نمذجةُ الحركةِ في بُعدين — الثالث المتوسط ف٢ · ص ١٢٨–١٢٩ =====
// مسار مرسوم بشريط لاصق: مستقيم ← منعطف ← مستقيم جانبي
const PATH = new THREE.CurvePath(); PATH.add(new THREE.LineCurve3(V3(-14, 0, 6), V3(0, 0, 6))); PATH.add(new THREE.QuadraticBezierCurve3(V3(0, 0, 6), V3(8, 0, 6), V3(8, 0, -2))); PATH.add(new THREE.LineCurve3(V3(8, 0, -2), V3(8, 0, -10)));
const LEN_M = 3.2; // طول المسار الحقيقي بالمتر
function tapePath() { const pts = PATH.getSpacedPoints(160).map((p) => V3(p.x, 0.04, p.z)); const g = new THREE.Group(); for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], d = b.clone().sub(a); const m = new THREE.Mesh(new THREE.BoxGeometry(d.length() + 0.05, 0.04, 0.6), std({ color: 0x3d7bd9, roughness: 0.6 })); m.position.copy(a).addScaledVector(d, 0.5); m.rotation.y = -Math.atan2(d.z, d.x); g.add(m); } scene.add(g); }
function toyCar() { const g = new THREE.Group(); const body = new THREE.Mesh(new RoundedBoxGeometry(3, 0.9, 1.8, 2, 0.3), std({ color: 0xe67e22, roughness: 0.4 })); body.position.y = 0.9; g.add(body); [[-1, -0.95], [-1, 0.95], [1, -0.95], [1, 0.95]].forEach(([x, z]) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.3, 20), std({ color: 0x222, roughness: 0.7 })); w.rotation.x = Math.PI / 2; w.position.set(x, 0.45, z); g.add(w); }); const dip = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.12, 8, 20), std({ color: 0x555 })); dip.rotation.x = Math.PI / 2; dip.position.y = 1.4; g.add(dip); shadowAll(g); scene.add(g); return g; }
function arrowM(col) { const g = new THREE.Group(); const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 2.4, 8), new THREE.MeshBasicMaterial({ color: col })); sh.rotation.z = -Math.PI / 2; sh.position.x = 1.2; const hd = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.8, 12), new THREE.MeshBasicMaterial({ color: col })); hd.rotation.z = -Math.PI / 2; hd.position.x = 2.7; g.add(sh, hd); g.visible = false; scene.add(g); return g; }
async function drive(ms, stopAbrupt) { const car = objs.car, ball = objs.ball; const up = V3(0, 1, 0);
  await tween(ms, (t) => { const p = PATH.getPointAt(t), tg = PATH.getTangentAt(t); car.position.set(p.x, 0, p.z); car.rotation.y = -Math.atan2(tg.z, tg.x); ball.position.set(p.x, 1.95, p.z); ball.rotation.x += 0.05;
    const curving = t > 0.42 && t < 0.72; objs.fArr.visible = curving; if (curving) { const n = tg.clone().cross(up).negate(); objs.fArr.position.set(p.x, 2.6, p.z); objs.fArr.rotation.y = -Math.atan2(n.z, n.x); } objs.watch.set(t * ms / 1000 * 1.0, ''); }, lin);
  objs.fArr.visible = false;
}
startLab({
  grade: 'الثالث المتوسط', term: 'الثاني', bookPages: [128, 129],
  short: 'الحركة في بُعدين', title: 'استقصاء: نمذجةُ الحركةِ في بُعدين — كيف تغيّرُ القوّةُ اتجاهَ حركةِ المزلاج؟', page: 128,
  materials: ['شريط لاصق', 'ساعة إيقاف', 'شريط قياس', 'مزلاج (كرة جولف على سيارة لعبة)'],
  safety: 'أبتعدُ عن الأجسامِ المتحرّكةِ بسرعةٍ كبيرة، وأرتدي النظّارةَ الواقية.',
  hyp: {
    lead: 'نحرّكُ كرةَ جولف على سيارةِ لعبةٍ على مسارٍ فيه جزءٌ مستقيمٌ ومنعطف. أتوقّع:',
    q: 'أتوقّعُ أنّ تغييرَ اتجاهِ الحركةِ عند المنعطفِ يحتاجُ إلى …',
    opts: [{ k: 'a', t: 'قوّةٍ جانبيةٍ نحو مركزِ المنعطف' }, { k: 'b', t: 'لا يحتاجُ إلى أيِّ قوّة' }],
    good: 'a'
  },
  overview: [[-2, 22, 26], [-2, 0, -1]],
  build() { tapePath(); objs.car = toyCar(); objs.ball = new THREE.Mesh(new THREE.SphereGeometry(0.55, 32, 20), std({ color: 0xffffff, roughness: 0.5, map: canvasTex(256, 128, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.fillStyle = '#ccc'; for (let i = 0; i < 300; i++) { c.beginPath(); c.arc(Math.random() * w, Math.random() * h, 3, 0, 7); c.fill(); } }) })); objs.ball.castShadow = true; scene.add(objs.ball);
    const p = PATH.getPointAt(0); objs.car.position.set(p.x, 0, p.z); objs.ball.position.set(p.x, 1.95, p.z); objs.fArr = arrowM(0xffc861); objs.watch = makeStopwatch([-14, 0, -6]);
    makeTag('بداية', { w: 3, h: 1, pos: [-14, 3.5, 6], bg: '#27ae60', fg: '#fff' }); makeTag('نهاية', { w: 3, h: 1, pos: [8, 3.5, -10], bg: '#c0392b', fg: '#fff' }); objs.board = makeBoard(22, 9, [-4, 0, -16]); },
  steps: [
    { title: 'تحريكُ المزلاجِ على المسار', text: 'أحرّكُ المزلاجَ (كرةُ الجولفِ على السيارة) على المسارِ المحدّدِ بالشريطِ اللاصق: أسحبُه إلى الأمامِ في الجزءِ المستقيم، وجانبيًّا عند المنعطف، وأقيسُ الزمنَ بساعةِ الإيقاف.', hint: 'المزلاج', cam: [[-2, 20, 24], [-2, 0, -1]], target: () => objs.car,
      async run() { await drive(3600); sfx('beep'); const t = 3.6, v = (LEN_M / t).toFixed(2); objs.v1 = v; addNote('١. المحاولة الأولى', `طول المسار ${AR2(LEN_M)} م والزمن ${AR2(t)} ث ⇐ السرعة المتوسطة = ${AR2(v)} م/ث. ظهرت قوّة جانبية عند المنعطف فقط.`);
        objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'قياس السرعة', head: ['المسار', 'المسافة (م)', 'الزمن (ث)', 'السرعة (م/ث)'], rows: [['المسار الأوّل', AR2(LEN_M), AR2(t), AR2(v)]] })); },
      q: [
        { p: 'كيف تقيسُ السرعةَ المتوسطةَ للمزلاج؟', o: ['أقسمُ المسافةَ التي قطعَها على الزمنِ المستغرَق', 'أضربُ المسافةَ في الزمن', 'أقيسُ كتلتَه'], a: 0, ex: 'السرعةُ المتوسطة = المسافة ÷ الزمن.' },
        { p: 'ماذا حدثَ للقوّةِ التي تؤثّرُ بها يدُك عند المنعطف؟', o: ['أصبحَ لها مركّبةٌ جانبيةٌ نحو داخلِ المنعطفِ تغيّرُ اتجاهَ الحركة', 'اختفت تمامًا', 'بقيت للأمامِ فقط'], a: 0, ex: 'لتغييرِ اتجاهِ الحركةِ في بُعدين يجبُ أن تؤثّرَ قوّةٌ لها مركّبةٌ عموديةٌ على اتجاهِ الحركة.' }
      ] },
    { title: 'التوقّفُ المفاجئ', text: 'أختبرُ نتائجي: أحرّكُ المزلاجَ بسرعةٍ أكبر ثم أوقفُه فجأةً عند نهايةِ الجزءِ المستقيم. هل تبقى الكرةُ على المزلاج؟', hint: 'المزلاج', cam: [[-6, 10, 18], [-2, 1, 4]], target: () => objs.car,
      async run() { const car = objs.car, ball = objs.ball; car.rotation.y = 0; await tween(1100, (t) => { const x = -14 + t * 13; car.position.set(x, 0, 6); ball.position.set(x, 1.95, 6); ball.rotation.z -= 0.1; }, lin); sfx('tap');
        const p0 = ball.position.clone(); await tween(800, (t) => { ball.position.set(p0.x + t * 5, Math.max(0.55, 1.95 + t * 0.6 - t * t * 2.6), 6); ball.rotation.z -= 0.25; }, lin); sfx('clink');
        addNote('٢. التوقّف المفاجئ', 'توقّفت السيارة فجأةً فتابعت الكرة حركتها للأمام وسقطت بسبب القصور الذاتي.'); },
      q: [{ p: 'لماذا سقطت الكرةُ عن المزلاجِ عند التوقّفِ المفاجئ؟', o: ['لأنّ القصورَ الذاتيَّ يبقيها متحرّكةً؛ فلا بدّ من تقليلِ السرعةِ تدريجيًّا', 'لأنّ الكرةَ خفيفة', 'لأنّ المسارَ مائل'], a: 0, ex: 'قانونُ نيوتن الأوّل: يبقى الجسمُ المتحرّكُ متحرّكًا بسرعةٍ ثابتةٍ في خطٍّ مستقيمٍ ما لم تؤثّرْ فيه قوّةٌ محصّلة.' }] }
  ],
  concl: '<p>تحرّكَ المزلاجُ في <b>بُعدين</b>: إلى الأمامِ ثم جانبيًّا. وفي الجزءِ المستقيمِ كانت القوّةُ في اتجاهِ الحركة، أمّا عند <b>المنعطفِ</b> فاحتاجَ تغييرُ الاتجاهِ إلى <b>قوّةٍ جانبيةٍ نحو داخلِ المنعطف</b>. وتُحسبُ <b>السرعةُ المتوسطة</b> بقسمةِ المسافةِ على الزمن. وعند التوقّفِ المفاجئِ سقطت الكرةُ بسببِ <b>القصورِ الذاتي</b>، لذا يجبُ تقليلُ السرعةِ تدريجيًّا.</p>',
  more: 'ارسمْ مسارًا جديدًا فيه منعطفان متعاكسان، وتوقّعْ اتجاهَ القوّةِ اللازمةِ عند كلٍّ منهما.'
});
