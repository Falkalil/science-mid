// ===== استقصاء من واقع الحياة (صمّم بنفسك): المستعمرة الفضائية — الأول المتوسط ف٢ · ص ٦٦–٦٧ =====
const PL = [{ n: 'المريخ', col: 0xc1583a, r: 3, t: 'بارد −٦٣ °س، غلاف رقيق CO₂، صخري' }, { n: 'القمر', col: 0xbdbdbd, r: 2.2, t: 'بلا غلاف جوي، حرارة متطرفة، صخري' }, { n: 'المشتري', col: 0xd8b48a, r: 4, t: 'كوكب غازي، لا سطح صلب' }];
const NEEDS = [['الهواء (الأكسجين)', 'قبّة محكمة + مولّد أكسجين من الماء'], ['الماء', 'استخراج الجليد من التربة وإعادة التدوير'], ['الغذاء', 'بيوت زجاجية للزراعة'], ['درجة حرارة مناسبة', 'عزل حراري وتدفئة'], ['الحماية من الإشعاع', 'تغطية المساكن بتربة الكوكب'], ['الطاقة', 'ألواح شمسية']];
function planet(p, x) { const tex = canvasTex(512, 256, (c, w, h) => { c.fillStyle = '#' + new THREE.Color(p.col).getHexString(); c.fillRect(0, 0, w, h); if (p.n === 'المشتري') for (let i = 0; i < 12; i++) { c.fillStyle = i % 2 ? 'rgba(150,90,50,.35)' : 'rgba(255,240,220,.3)'; c.fillRect(0, i * h / 12, w, h / 14); } else noise(c, w, h, 6000, '#000', 0.05, 0.2, 2, 8); }); const m = new THREE.Mesh(new THREE.SphereGeometry(p.r, 48, 32), std({ map: tex, roughness: 0.9 })); m.position.set(x, p.r + 1, -6); m.castShadow = true; scene.add(m); makeTag(p.n, { w: 3.4, h: 1.1, pos: [x, 0.3, -1.5], bg: '#24529e', fg: '#fff' }); return m; }
function makeColony() {
  const g = new THREE.Group(); const ground = new THREE.Mesh(new THREE.CylinderGeometry(9, 9.5, 0.6, 48), std({ color: 0xb5583a, roughness: 1, map: canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#b5583a'; c.fillRect(0, 0, w, h); noise(c, w, h, 4000, '#6a2a1a', 0.1, 0.3, 1, 4); }) })); ground.position.y = 0.3; g.add(ground);
  const parts = [];
  const dome = new THREE.Mesh(new THREE.SphereGeometry(3.4, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: 0xdff4ff, transparent: true, opacity: 0.35, roughness: 0.05, depthWrite: false })); dome.position.set(-2, 0.6, 0); parts.push(dome);
  const hab = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 2, 24), std({ color: 0xf2f4f7, roughness: 0.4 })); hab.position.set(-2, 1.6, 0); parts.push(hab);
  const tank = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), std({ color: 0x5aa8e8, metalness: 0.4, roughness: 0.3 })); tank.position.set(3.5, 1.6, 3); parts.push(tank);
  const green = new THREE.Mesh(new RoundedBoxGeometry(4, 2, 2.4, 2, 0.6), new THREE.MeshPhysicalMaterial({ color: 0xbfffd0, transparent: true, opacity: 0.5, roughness: 0.1 })); green.position.set(4, 1.6, -2); parts.push(green); const plants = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.6, 1.8), std({ color: 0x3f9a3a })); plants.position.set(4, 1, -2); parts.push(plants);
  const heat = new THREE.Mesh(new RoundedBoxGeometry(1.6, 1.4, 1.6, 1, 0.2), std({ color: 0xe67e22 })); heat.position.set(-5.5, 1.3, 3); parts.push(heat);
  const shield = new THREE.Mesh(new THREE.SphereGeometry(1.75, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), std({ color: 0x9a4a2a, roughness: 1 })); shield.position.set(-2, 2.6, 0); shield.scale.set(1, 0.5, 1); parts.push(shield);
  const panels = new THREE.Group(); for (let i = 0; i < 3; i++) { const p = new THREE.Mesh(new RoundedBoxGeometry(2, 0.1, 1.4, 1, 0.03), new THREE.MeshPhysicalMaterial({ color: 0x1c3f7a, metalness: 0.4, roughness: 0.15 })); p.position.set(-6 + i * 2.2, 1.5, -4); p.rotation.x = -0.5; panels.add(p); } parts.push(panels);
  parts.forEach((p) => { p.visible = false; g.add(p); }); g.position.set(0, 0, 12); g.scale.setScalar(0.01); shadowAll(g); scene.add(g); g.userData.parts = parts; return g;
}
startLab({
  grade: 'الأول المتوسط', term: 'الثاني', bookPages: [66, 67],
  short: 'المستعمرة الفضائية', title: 'استقصاء: المستعمرة الفضائية — صمّمْ مستعمرةً تسمحُ للإنسانِ بالعيشِ على كوكبٍ آخر', page: 66,
  materials: ['ورق رسم', 'أقلام تخطيط', 'كتب عن الكواكب'],
  safety: 'لا توجدُ مخاطرُ خاصّةٌ في هذا النشاط.',
  hyp: {
    lead: 'أبحثُ عن كوكبٍ يمكنُ أن تُبنى عليه مستعمرة، وأحدّدُ ما يحتاجُ إليه الإنسانُ ليعيشَ هناك. أتوقّع:',
    q: 'أتوقّعُ أنّ أنسبَ مكانٍ لبناءِ مستعمرةٍ هو …',
    opts: [{ k: 'a', t: 'كوكبٌ أو قمرٌ صخريٌّ قريبٌ مثلُ المريخ، مع توفيرِ الهواءِ والماءِ والحماية' }, { k: 'b', t: 'كوكبُ المشتري لأنّه الأكبر' }],
    good: 'a'
  },
  overview: [[0, 18, 34], [0, 3, 2]],
  build() { objs.pl = PL.map((p, i) => planet(p, -10 + i * 10)); objs.col = makeColony(); objs.board = makeBoard(26, 13, [16, 0, -12], { rotY: -0.45 }); },
  steps: [
    { title: 'اختيارُ الكوكبِ ودراسةُ ظروفِه', text: 'أختارُ كوكبًا وأدرسُ ظروفَه: هل هو صلبٌ أم غازيّ؟ ساخنٌ أم بارد؟ وهل غلافُه الجوّيُّ كثيفٌ أم رقيق؟', hint: 'المريخ', cam: [[0, 12, 22], [0, 4, -6]], target: () => objs.pl[0],
      async run() { const k = await choose('أيُّ مكانٍ تختارُ لبناءِ المستعمرة؟', ['المريخ', 'القمر', 'المشتري']); if (k === 2) await choose('المشتري كوكبٌ غازيٌّ ليس له سطحٌ صلبٌ يمكنُ البناءُ عليه؛ لذلك سنختارُ المريخ.', ['حسنًا']);
        objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'ظروف الأماكن المقترحة', head: ['المكان', 'الظروف'], rows: PL.map((p) => [p.n, p.t]) })); addNote('١. الكوكب', 'المريخ: صخري، بارد، غلافه الجوي رقيق من CO₂.'); },
      q: [{ p: 'لماذا لا يمكنُ بناءُ مستعمرةٍ على سطحِ المشتري؟', o: ['لأنّه كوكبٌ غازيٌّ ليس له سطحٌ صلب', 'لأنّه صغيرٌ جدًّا', 'لأنّه قريبٌ من الشمس'], a: 0, ex: 'الكواكبُ الخارجيةُ العملاقةُ غازية، ولا يوجدُ فيها سطحٌ صلبٌ يمكنُ الوقوفُ عليه.' }] },
    { title: 'تحديدُ حاجاتِ الإنسانِ ومعالمِ المستعمرة', text: 'أعملُ قائمةً بما يحتاجُ إليه الإنسانُ ليعيشَ على الكوكب، وأصمّمُ لكلِّ حاجةٍ جزءًا في المستعمرة.', hint: 'زر نفّذ', cam: [[0, 16, 26], [0, 2, 10]], target: () => objs.pl[0],
      async run() { await tween(800, (t) => objs.col.scale.setScalar(Math.max(0.01, t))); for (const p of objs.col.userData.parts) { p.visible = true; sfx('tap'); await wait(320); }
        objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'حاجات الإنسان وتصميم المستعمرة', head: ['الحاجة', 'الحلّ في المستعمرة'], rows: NEEDS })); addNote('٢. التصميم', NEEDS.map((n) => n[0]).join('، ')); },
      q: [{ p: 'لماذا تحتاجُ مستعمرةُ المريخِ إلى قبّةٍ محكمةِ الإغلاق؟', o: ['لأنّ غلافَه الجوّيَّ رقيقٌ ولا يحوي أكسجينًا كافيًا للتنفّس', 'لحمايتِها من المطرِ الغزير', 'للزينةِ فقط'], a: 0, ex: 'الهواءُ على المريخِ معظمُه ثاني أكسيد الكربون وضغطُه منخفضٌ جدًّا.' }] },
    { title: 'مقارنةُ التصاميم', text: 'أقارنُ مستعمرتي بمستعمراتِ زملائي الذين اختاروا الكوكبَ نفسَه أو كوكبًا آخر.', hint: 'لوحة البيانات', cam: [[12, 16, 14], [14, 8, -10]], target: () => objs.board.group,
      async run() { await tween(2000, (t) => (objs.col.rotation.y = t * Math.PI * 2)); },
      q: [{ p: 'هل يستطيعُ البشرُ العيشَ على المريخِ دونَ مستعمرة؟', o: ['لا، لأنّه لا يوفّرُ الهواءَ ولا الحرارةَ ولا الحمايةَ من الإشعاع', 'نعم بسهولة', 'نعم إذا لبسوا ملابسَ خفيفة'], a: 0, ex: 'لذلك يجبُ أن توفّرَ المستعمرةُ جميعَ متطلّباتِ الحياةِ التي توفّرُها الأرضُ لنا طبيعيًّا.' }] }
  ],
  concl: '<p>اخترنا <b>المريخ</b> لأنّه كوكبٌ صخريٌّ قريب، لكنّه باردٌ وغلافُه الجوّيُّ رقيق. وصمّمنا <b>مستعمرةً</b> توفّرُ حاجاتِ الإنسان: الهواءَ والماءَ والغذاءَ ودرجةَ الحرارةِ المناسبةَ والحمايةَ من الإشعاعِ والطاقة. فالأرضُ تمنحُنا هذه الحاجاتِ طبيعيًّا، أمّا في الفضاءِ فيجبُ أن نصنعَها.</p>',
  more: 'اعرضْ رسمَ مستعمرتِك على زملائك، وناقشْ: ما أصعبُ حاجةٍ يمكنُ توفيرُها على كوكبٍ آخر؟'
});
