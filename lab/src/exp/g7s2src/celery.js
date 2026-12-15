// ===== استقصاء من واقع الحياة (صمّم بنفسك): انتقالُ الماءِ في النباتات — الأول المتوسط ف٢ · ص ٩٢–٩٣ =====
function makeCelery(x) {
  const g = new THREE.Group(); const stalkM = std({ color: 0x9ccc5a, roughness: 0.5 });
  const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.6, 12, 16, 1, false, 0, Math.PI * 1.4), stalkM); stalk.position.y = 6; g.add(stalk);
  const leaves = []; for (let i = 0; i < 6; i++) { const l = makeLeaf({ w: 2, l: 3, color: '#5aa83a', vein: '#cde8a8' }); const p = new THREE.Group(); p.position.y = 12; p.rotation.y = i * 1.05; l.rotation.x = -0.6; p.add(l); g.add(p); leaves.push(l); }
  const dye = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.62, 1, 16, 1, true, 0, Math.PI * 1.4), std({ color: 0xd04a5a, roughness: 0.5, transparent: true, opacity: 0.0 })); dye.geometry.translate(0, 0.5, 0); dye.scale.y = 0.01; g.add(dye);
  g.position.set(x, 0, 0); shadowAll(g); scene.add(g); g.userData = { dye, leaves }; return g;
}
function makeCup(x, red) { const b = new Beaker({ r: 2.2, h: 6, max: 250 }); b.group.position.set(x, 0, 0); scene.add(b.group); b.setMl(red ? 0 : 0); return b; }
function cutView() { const m = new THREE.Mesh(new THREE.CircleGeometry(1.6, 32), new THREE.MeshBasicMaterial({ map: canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#c8e6a0'; c.beginPath(); c.arc(128, 128, 120, 0, 7); c.fill(); for (let i = 0; i < 9; i++) { const a = -0.3 + i * 0.42; c.fillStyle = '#c0392b'; c.beginPath(); c.arc(128 + Math.cos(a) * 95, 128 + Math.sin(a) * 95, 11, 0, 7); c.fill(); } }) })); m.position.set(12, 6, 6); m.visible = false; scene.add(m); return m; }
startLab({
  grade: 'الأول المتوسط', term: 'الثاني', bookPages: [92, 93],
  short: 'انتقال الماء في النبات', title: 'استقصاء: انتقالُ الماءِ في النباتات — إلى أين يصلُ الماءُ في النبات؟', page: 92,
  materials: ['ساق نبات الكرفس بأوراقه', 'كؤوس زجاجية نظيفة', 'مقصّات', 'ملوّن الطعام الأحمر', 'ماء'],
  safety: 'أحذرُ عند التعاملِ مع الموادِّ الحادّة، وأحذرُ من وصولِ ملوّنِ الطعامِ الأحمرِ إلى ملابسي.',
  hyp: {
    lead: 'تحصلُ النباتاتُ على الماءِ من التربةِ بالجذور. أكوّنُ فرضيّةً حولَ طريقةِ انتقالِ الماءِ في النبات:',
    q: 'إذا وُضعَ ساقُ الكرفسِ في ماءٍ ملوّنٍ بالأحمر، فإنّ اللونَ …',
    opts: [{ k: 'a', t: 'يصعدُ في أنابيبَ داخلَ الساقِ حتى يصلَ إلى الأوراق' }, { k: 'b', t: 'يبقى في الماءِ ولا يدخلُ النبات' }],
    good: 'a'
  },
  overview: [[0, 16, 30], [0, 6, 0]],
  build() { objs.cups = [makeCup(-5, true), makeCup(5, false)]; objs.cel = [makeCelery(-5), makeCelery(5)]; objs.cel.forEach((c) => (c.position.z = 10)); makeTag('ماء + ملوّن أحمر', { w: 5, h: 1.1, pos: [-5, 0.3, 4], bg: '#c0392b', fg: '#fff' }); makeTag('ماء فقط (ضابط)', { w: 5, h: 1.1, pos: [5, 0.3, 4], bg: '#2e86de', fg: '#fff' }); objs.cut = cutView(); objs.watch = makeStopwatch([14, 0, 10]); objs.board = makeBoard(24, 11, [0, 0, -16]); },
  steps: [
    { title: 'تحضيرُ الكأسين', text: 'أضعُ ماءً في كأسين، وأضيفُ ملوّنَ الطعامِ الأحمرَ إلى إحداهما، وأتركُ الأخرى ماءً فقط لتكونَ ضابطًا.', hint: 'الكأس الأولى', cam: [[0, 12, 22], [0, 3, 0]], target: () => objs.cups[0].group,
      async run() { sfx('pour', 1.4); await tween(1200, (t) => objs.cups.forEach((b) => b.setMl(150 * t))); sfx('drip'); await tween(800, (t) => tintBeaker(objs.cups[0], 0xc0392b, 0.9 * t)); } },
    { title: 'قصُّ الساقِ ووضعُه في الماء', text: 'أقصُّ طرفَ كلِّ ساقٍ من الكرفس قصًّا مائلًا، ثم أضعُ ساقًا في كلِّ كأس.', hint: 'ساق الكرفس', cam: [[0, 14, 26], [0, 6, 2]], target: () => objs.cel[0],
      async run() { sfx('foil', 0.3); for (let i = 0; i < 2; i++) await carry(objs.cel[i], [i ? 5 : -5, 0.5, 0], null, { h: 4, ms: 900 }); } },
    { title: 'الملاحظةُ خلالَ ٢٤ ساعة', text: 'أراقبُ لونَ ساقِ الكرفسِ وأوراقِه في أثناءِ التجربةِ وبعدَها، وأسجّلُ ملاحظاتي في جدولِ البيانات.', hint: 'ساعة الإيقاف', cam: [[0, 14, 26], [0, 7, 0]], target: () => objs.watch.group,
      async run() { const d = objs.cel[0].userData; FF(true); const rows = [];
        await tween(3200, (t) => { d.dye.material.opacity = 0.32; d.dye.scale.y = Math.max(0.01, 12 * Math.min(1, t * 1.2)); if (t > 0.8) d.leaves.forEach((l) => l.traverse((o) => o.material && o.material.color && o.material.color.lerp(new THREE.Color(0xd06a6a), 0.02))); ffSet(t, `${AR2(Math.round(t * 24))} ساعة`); }, lin); FF(false);
        objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'لون نبات الكرفس', head: ['الزمن', 'الكأس الملوّنة', 'الكأس الضابطة'], rows: [['البداية', 'أخضر', 'أخضر'], ['٢ ساعة', 'خطوط حمراء أسفل الساق', 'أخضر'], ['٦ ساعات', 'الخطوط في منتصف الساق', 'أخضر'], ['٢٤ ساعة', 'حواف الأوراق محمرّة', 'أخضر']] })); addNote('٣. الملاحظة', 'صعد اللون الأحمر في خطوط داخل الساق حتى وصل إلى الأوراق خلال ٢٤ ساعة.'); } },
    { title: 'قصُّ الساقِ عرضيًّا', text: 'أقصُّ الساقَ قطعًا عرضيًّا وأرسمُ مكانَ ظهورِ اللونِ الأحمرِ في المقطع.', hint: 'ساق الكرفس الملوّن', cam: [[8, 10, 18], [10, 5, 4]], target: () => objs.cel[0],
      async run() { sfx('tap'); objs.cut.visible = true; objs.cut.scale.setScalar(0.01); await tween(700, (t) => objs.cut.scale.setScalar(Math.max(0.01, t))); addNote('٤. المقطع العرضي', 'ظهر اللون الأحمر في نقاط مرتّبة قرب حافة الساق: هي أوعية الخشب الناقلة للماء.'); },
      q: [{ p: 'ماذا تمثّلُ النقاطُ الحمراءُ في المقطعِ العرضيّ للساق؟', o: ['أوعيةَ الخشبِ التي تنقلُ الماءَ من الجذورِ إلى الأوراق', 'البذور', 'فقاعاتِ هواء'], a: 0, ex: 'الخشبُ نسيجٌ وعائيٌّ من أنابيبَ دقيقةٍ ينقلُ الماءَ والأملاحَ إلى أعلى النبات.' },
        { p: 'ما الضابطُ في هذه التجربة؟', o: ['ساقُ الكرفسِ في الماءِ غيرِ الملوّن', 'الملوّنُ الأحمر', 'المقصّ'], a: 0, ex: 'نقارنُ به لنتأكّدَ أنّ اللونَ الأحمرَ في الساقِ جاءَ من الماءِ الملوّن.' }] }
  ],
  concl: '<p>صعدَ الماءُ الملوّنُ داخلَ ساقِ الكرفسِ في <b>أنابيبَ دقيقة</b> حتى وصلَ إلى الأوراق، وظهرَ في المقطعِ العرضيِّ نقاطًا حمراءَ مرتّبة؛ هذه هي <b>أوعيةُ الخشب</b> التي تنقلُ الماءَ والأملاحَ من الجذورِ إلى أجزاءِ النبات. وبقي الساقُ الضابطُ أخضر.</p>',
  more: 'كرّر التجربةَ بزهرةٍ بيضاء (مثل القرنفل). ماذا تتوقّعُ أن يحدثَ لبتلاتِها؟'
});
