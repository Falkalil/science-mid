// ===== استقصاء من واقع الحياة (استخدم الإنترنت): الطاقة تنير حياتك — الثاني المتوسط · ص ١١٨–١١٩ =====
function box(w, h, d, col, pos, rough = 0.6) { const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(w, h, d) * 0.08), std({ color: col, roughness: rough })); m.position.set(...pos); m.castShadow = m.receiveShadow = true; scene.add(m); return m; }
function makePowerPlant() {
  const g = new THREE.Group(); const b = (w, h, d, c, x, y, z) => { const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 1, 0.2), std({ color: c, roughness: 0.6 })); m.position.set(x, y, z); g.add(m); };
  b(8, 4, 6, 0xc9ccd1, 0, 2, 0); b(3, 6, 3, 0x9aa0a8, -3, 3, -1);
  [-1, 2].forEach((x) => { const ch = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.8, 9, 16), std({ color: 0xd8dadd, roughness: 0.5 })); ch.position.set(x, 4.5, 1.5); g.add(ch); const st = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.6, 16), std({ color: 0xc0392b })); st.position.set(x, 8, 1.5); g.add(st); });
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.6, 1.6, 12), new THREE.MeshBasicMaterial({ color: 0xff8a2a, transparent: true, opacity: 0, toneMapped: false })); flame.position.set(-3, 6.8, -1); g.add(flame); g.userData.flame = flame;
  g.position.set(-22, 0, -4); shadowAll(g); scene.add(g); return g;
}
function makeTower(x, z) { const g = new THREE.Group(); const m = steel; [[-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6], [0.6, 0.6]].forEach(([a, b]) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.12, 9, 6), m); l.position.set(a * 0.6, 4.5, b * 0.6); l.rotation.set(-b * 0.05, 0, a * 0.05); g.add(l); }); const arm = new THREE.Mesh(new THREE.BoxGeometry(4, 0.15, 0.15), m); arm.position.y = 8.5; g.add(arm); g.position.set(x, 0, z); shadowAll(g); scene.add(g); return g; }
function makeHouse() {
  const g = new THREE.Group(); const walls = new THREE.Mesh(new RoundedBoxGeometry(8, 5, 6, 1, 0.1), std({ color: 0xe9dcc4, roughness: 0.8 })); walls.position.y = 2.5; g.add(walls);
  const roof = new THREE.Mesh(new RoundedBoxGeometry(8.6, 0.5, 6.6, 1, 0.1), std({ color: 0xbfae92, roughness: 0.8 })); roof.position.y = 5.25; g.add(roof);
  const winMat = new THREE.MeshStandardMaterial({ color: 0x2a3440, emissive: 0xffd36a, emissiveIntensity: 0, roughness: 0.3 }); [-2, 2].forEach((x) => { const w = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.5), winMat); w.position.set(x, 2.8, 3.02); g.add(w); });
  const ac = new THREE.Mesh(new RoundedBoxGeometry(1.8, 1.2, 1, 1, 0.1), std({ color: 0xf4f4f4, roughness: 0.4 })); ac.position.set(4.6, 3, 1); g.add(ac);
  const panels = new THREE.Group(); for (let i = 0; i < 3; i++) { const p = new THREE.Mesh(new RoundedBoxGeometry(2.3, 0.12, 2.8, 1, 0.04), new THREE.MeshPhysicalMaterial({ color: 0x1c3f7a, roughness: 0.15, metalness: 0.4, clearcoat: 1 })); p.position.set(-2.6 + i * 2.6, 5.8, 0); p.rotation.x = -0.35; panels.add(p); } panels.visible = false; g.add(panels);
  g.userData = { winMat, panels }; g.position.set(20, 0, 2); shadowAll(g); scene.add(g); return g;
}
function wireBetween(a, b) { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([a, a.clone().lerp(b, 0.5).add(V3(0, -1.2, 0)), b]), 30, 0.05, 5), std({ color: 0x222, roughness: 0.5 })); scene.add(m); return m; }
let pulses = null, pulseOn = false, sunOn = false;
function startPulses(path, col) { const curve = new THREE.CatmullRomCurve3(path); const n = 10; for (let i = 0; i < n; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 8), new THREE.MeshBasicMaterial({ color: col, toneMapped: false })); s.userData.k = i / n; scene.add(s); pulses.push({ s, curve }); } }
startLab({
  grade: 'الثاني المتوسط', term: 'الأول', bookPages: [118, 119],
  short: 'الطاقة تنير حياتك', title: 'استقصاء: الطاقة تنير حياتك — من أين تأتي الطاقةُ التي نستخدمُها؟', page: 118,
  materials: ['مصادر بيانات موثوقة عبر الإنترنت', 'جدول «معلومات عن الطاقة المحلية»', 'دفتر العلوم'],
  safety: 'أستخدمُ المواقعَ الإلكترونيةَ الموثوقةَ فقط، ولا أقتربُ من أبراجِ الكهرباءِ ومحطّاتِ التحويل.',
  hyp: {
    lead: 'أختارُ نشاطًا يوميًّا يحتاجُ إلى طاقة: تشغيلُ مكيّفِ الهواءِ في المنزل. أتوقّع:',
    q: 'أتوقّعُ أنّ الكهرباءَ التي تشغّلُ المكيّفَ في منزلي …',
    opts: [{ k: 'a', t: 'تُنتَجُ غالبًا في محطّةٍ تحرقُ وقودًا أحفوريًّا غيرَ متجدّد، ويمكنُ إيجادُ بدائلَ متجدّدةٍ لها' }, { k: 'b', t: 'تُنتَجُ داخلَ المكيّفِ نفسِه دونَ أيِّ مصدر' }],
    good: 'a'
  },
  overview: [[0, 26, 46], [0, 4, 0]],
  build() {
    objs.plant = makePowerPlant(); objs.house = makeHouse();
    objs.tw = [makeTower(-10, -2), makeTower(0, -1), makeTower(10, 0)];
    const pts = [V3(-20, 7.5, -3), V3(-10.5, 8.5, -2), V3(0, 8.5, -1), V3(10, 8.5, 0), V3(17, 4.5, 2)]; for (let i = 0; i < pts.length - 1; i++) wireBetween(pts[i], pts[i + 1]); objs.path = pts;
    objs.sub = box(4, 2.5, 3, 0x8a9099, [14, 1.25, -5]); makeTag('محطّة تحويل', { w: 4, h: 1, pos: [14, 3.4, -3.4], face: false, bg: '#fff', fg: '#333' });
    makeTag('محطّة توليد الكهرباء', { w: 6.5, h: 1.2, pos: [-22, 0.3, 2], bg: '#c0392b', fg: '#fff' }); makeTag('المنزل', { w: 3.4, h: 1.2, pos: [20, 0.3, 6.2], bg: '#24529e', fg: '#fff' });
    objs.sun = new THREE.Mesh(new THREE.SphereGeometry(2.4, 24, 16), new THREE.MeshBasicMaterial({ color: 0xffd34a, toneMapped: false })); objs.sun.position.set(26, 22, -12); objs.sun.visible = false; scene.add(objs.sun);
    objs.board = makeBoard(28, 12, [0, 0, -20]);
    pulses = []; lab.hooks.push((dt) => { pulses.forEach((p) => { p.s.userData.k = (p.s.userData.k + dt * 0.25) % 1; p.s.position.copy(p.curve.getPointAt(p.s.userData.k)); p.s.visible = pulseOn; }); const f = objs.plant.userData.flame; if (f.material.opacity > 0) f.scale.y = 1 + Math.sin(performance.now() / 90) * 0.25; });
  },
  steps: [
    {
      title: 'اختيارُ نشاطٍ يستخدمُ الطاقة', text: 'أفكّرُ في الأنشطةِ اليوميةِ التي أقومُ بها: مشاهدةُ التلفاز، أو ركوبُ السيارة، أو تشغيلُ مكيّفِ الهواء. أختارُ تشغيلَ المكيّفِ وأحدّدُ نوعَ الطاقةِ المستخدمة.',
      hint: 'المنزل', cam: [[16, 10, 22], [19, 3, 2]], target: () => objs.house,
      async run() { const k = await choose('ما نوعُ الطاقةِ التي يستخدمُها المكيّفُ مباشرة؟', ['الطاقةُ الكهربائية', 'الطاقةُ الصوتية', 'طاقةُ الرياح مباشرة']); if (k !== 0) await choose('المكيّفُ يعملُ بالطاقةِ الكهربائيةِ التي تصلُ عبرَ الأسلاك.', ['فهمت']); addNote('١. النشاط', 'تشغيل مكيّف الهواء — يستخدم الطاقة الكهربائية.'); }
    },
    {
      title: 'استقصاءُ كيفيةِ إنتاجِ الطاقةِ ووصولِها', text: 'أبحثُ كيف تُنتَجُ هذه الطاقة وكيف تصلُ إليّ: في محطّةِ التوليدِ يُحرقُ الغازُ أو النفطُ فيسخنُ الماءُ ويتحوّلُ إلى بخارٍ يُديرُ التوربين، فيُديرُ المولّدَ الذي يُنتجُ الكهرباء، ثم تنتقلُ عبرَ خطوطِ النقلِ ومحطّاتِ التحويلِ إلى المنزل.',
      hint: 'محطّة التوليد', cam: [[0, 24, 46], [0, 5, -2]], target: () => objs.plant,
      async run() { const f = objs.plant.userData.flame; await tween(800, (t) => (f.material.opacity = 0.9 * t)); sfx('sand', 1); startPulses(objs.path, 0xffd34a); pulseOn = true; await wait(1800); objs.house.userData.winMat.emissiveIntensity = 1.2; sfx('click');
        objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'معلومات عن الطاقة المحلية', head: ['السؤال', 'الإجابة'], rows: [['نوع الطاقة', 'كهربائية'], ['أين يتمّ إنتاجها؟', 'محطّة توليد حرارية'], ['كيف يتمّ إنتاجها؟', 'حرق الغاز/النفط ← بخار ← توربين ← مولّد'], ['كيف يتمّ توصيلها إليك؟', 'خطوط نقل ← محطّة تحويل ← المنزل'], ['متجدّد أم غير متجدّد؟', '…'], ['البديل المتجدّد', '…']] }));
        addNote('٢. الإنتاج والتوصيل', 'كهرباء من محطّة توليد حرارية تحرق وقودًا أحفوريًّا، وتصل عبر خطوط النقل ومحطّات التحويل.'); },
      q: [{ p: 'ما تحوّلاتُ الطاقةِ في محطّةِ التوليدِ الحرارية؟', o: ['كيميائية (في الوقود) ← حرارية ← حركية (التوربين) ← كهربائية', 'كهربائية ← كيميائية', 'ضوئية ← صوتية'], a: 0, ex: 'الطاقةُ المخزّنةُ في الوقودِ تتحوّلُ إلى حرارةٍ ثم إلى حركةٍ ثم إلى كهرباء.' }]
    },
    {
      title: 'متجدّدٌ أم غيرُ متجدّد؟', text: 'أحدّدُ ما إذا كان مصدرُ الطاقةِ متجدّدًا أم غيرَ متجدّد.',
      hint: 'زر نفّذ', cam: [[0, 24, 46], [0, 5, -2]], target: () => objs.board.group,
      async run() { addNote('٣. نوع المصدر', 'الغاز والنفط مصادر غير متجدّدة: تُستهلك بمعدّل أسرع بكثير من تكوّنها.'); },
      q: [{ p: 'هل الغازُ الطبيعيُّ والنفطُ مصدرانِ متجدّدانِ للطاقة؟', o: ['لا، غيرُ متجدّدين لأنّهما يُستهلكانِ ولا يتجدّدانِ بمعدّلِ استهلاكِهما', 'نعم، متجدّدان', 'نعم، لأنّهما يأتيانِ من الأرض'], a: 0, ex: 'الوقودُ الأحفوريُّ تكوّنَ عبرَ ملايينِ السنين، ونستهلكُه أسرعَ بكثيرٍ من تكوّنِه.' }]
    },
    {
      title: 'إيجادُ بديلٍ متجدّد', text: 'بما أنّ المصدرَ غيرُ متجدّد، أبحثُ عن بديلٍ متجدّد: ألواحُ الطاقةِ الشمسيةِ على سطحِ المنزل تحوّلُ ضوءَ الشمسِ مباشرةً إلى كهرباء، والمملكةُ تملكُ إشعاعًا شمسيًّا وفيرًا، وتدعمُ رؤيةُ ٢٠٣٠ مشروعاتِ الطاقةِ المتجدّدة.',
      hint: 'المنزل', cam: [[12, 18, 30], [18, 5, 0]], target: () => objs.house,
      async run() { const f = objs.plant.userData.flame; pulseOn = false; await tween(600, (t) => (f.material.opacity = 0.9 * (1 - t)));
        objs.sun.visible = true; const pn = objs.house.userData.panels; pn.visible = true; pn.scale.setScalar(0.01); sfx('click'); await tween(900, (t) => pn.scale.setScalar(Math.max(0.01, t)), easeOut);
        pulses.forEach((p) => scene.remove(p.s)); pulses.length = 0; startPulses([V3(26, 22, -12), V3(23, 14, -6), V3(20, 6.2, 1)], 0xfff2a0); pulseOn = true; objs.house.userData.winMat.emissiveIntensity = 1.2;
        objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'معلومات عن الطاقة المحلية', head: ['السؤال', 'الإجابة'], rows: [['نوع الطاقة', 'كهربائية'], ['أين يتمّ إنتاجها؟', 'محطّة توليد حرارية'], ['كيف يتمّ إنتاجها؟', 'حرق الغاز/النفط ← بخار ← توربين ← مولّد'], ['كيف يتمّ توصيلها إليك؟', 'خطوط نقل ← محطّة تحويل ← المنزل'], ['متجدّد أم غير متجدّد؟', 'غير متجدّد'], ['البديل المتجدّد', 'الطاقة الشمسية (ألواح على السطح)']], hl: 5 }));
        addNote('٤. البديل', 'الطاقة الشمسية بديل متجدّد مناسب للمملكة.'); },
      q: [
        { p: 'كيف يمكنُ تقليلُ استهلاكِ الطاقةِ في المنزل؟', o: ['ضبطُ المكيّفِ على درجةٍ معتدلة، وإطفاءُ الأجهزةِ غيرِ المستخدمة، والعزلُ الحراريّ', 'تشغيلُ جميعِ الأجهزةِ دائمًا', 'فتحُ النوافذِ والمكيّفُ يعمل'], a: 0, ex: 'الترشيدُ يقلّلُ ما نستهلكُه من الوقودِ غيرِ المتجدّد، ويقلّلُ التلوّث.' },
        { p: 'لماذا تُعدُّ الطاقةُ الشمسيةُ بديلًا مناسبًا في المملكة؟', o: ['لأنّ الشمسَ مصدرٌ متجدّدٌ والإشعاعَ الشمسيَّ فيها وفيرٌ معظمَ أيّامِ السنة', 'لأنّها تعملُ ليلًا فقط', 'لأنّها غيرُ متجدّدة'], a: 0, ex: 'الطاقةُ الشمسيةُ نظيفةٌ ومتجدّدة، وتقلّلُ الاعتمادَ على الوقودِ الأحفوري.' }
      ]
    }
  ],
  concl: '<p>الكهرباءُ التي تشغّلُ أجهزتَنا تُنتَجُ غالبًا في <b>محطّاتِ توليدٍ</b> تحرقُ الغازَ أو النفط، فتتحوّلُ الطاقةُ الكيميائيةُ إلى حراريةٍ ثم حركيةٍ ثم كهربائية، وتصلُ عبرَ <b>خطوطِ النقلِ ومحطّاتِ التحويل</b>. وهذه المصادرُ <b>غيرُ متجدّدة</b>، لذلك نرشّدُ استهلاكَنا ونبحثُ عن <b>بدائلَ متجدّدة</b> مثل الطاقةِ الشمسيةِ وطاقةِ الرياح.</p>',
  more: 'نظّمْ خطّةً لاستخدامِ مصادرِ الطاقةِ البديلةِ لتوفيرِ احتياجاتِك اليوميةِ من الطاقة، وقارنْ بياناتِك مع زملائك.'
});
