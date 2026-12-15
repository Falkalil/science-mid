// ===== التجربة الاستهلالية: مشاهدةُ خلايا البصل (مكبّرٌ من قطرةِ ماء) — الأول المتوسط ف٢ · ص ٧٧ =====
function onionDraw(ctx, S, mag) {
  const k = mag === 10 ? 1 : 2.4; ctx.fillStyle = '#efe6c8'; ctx.fillRect(0, 0, S, S);
  const cw = 150 * k, ch = 52 * k; ctx.save(); ctx.translate(S / 2, S / 2); ctx.rotate(-0.12); ctx.translate(-S, -S);
  for (let r = -2; r < S * 2 / ch + 2; r++) for (let c = -2; c < S * 2 / cw + 2; c++) {
    const x = c * cw + (r % 2) * cw * 0.45, y = r * ch; ctx.fillStyle = `rgba(${230 + (r * 7 + c * 3) % 15},${215 + (r * 3) % 12},${160 + (c * 5) % 20},1)`; ctx.fillRect(x + 3, y + 3, cw - 6, ch - 6);
    ctx.strokeStyle = 'rgba(120,95,40,.85)'; ctx.lineWidth = 2.5 * k; ctx.strokeRect(x + 2, y + 2, cw - 4, ch - 4);
    ctx.fillStyle = 'rgba(140,100,40,.7)'; ctx.beginPath(); ctx.ellipse(x + cw * (0.3 + ((r + c) % 3) * 0.15), y + ch / 2, 7 * k, 5 * k, 0, 0, 7); ctx.fill();
  } ctx.restore();
}
function makeOnion() { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.SphereGeometry(2.6, 32, 24), new THREE.MeshPhysicalMaterial({ color: 0xc9874a, roughness: 0.5, sheen: 0.6 })); b.scale.y = 0.9; const tip = new THREE.Mesh(new THREE.ConeGeometry(0.6, 1.6, 16), b.material); tip.position.y = 2.8; g.add(b, tip); g.position.set(-12, 2.4, 8); shadowAll(g); scene.add(g); return g; }
function makeViewer() { const g = new THREE.Group(); const top = new THREE.Mesh(new THREE.BoxGeometry(8, 0.15, 5), std({ color: 0xc9a26b, roughness: 0.9 })); top.position.y = 2.2; [-3.9, 3.9].forEach((x) => { const leg = new THREE.Mesh(new THREE.BoxGeometry(0.15, 2.2, 5), top.material); leg.position.set(x, 1.1, 0); g.add(leg); }); g.add(top);
  const tape = new THREE.Mesh(new THREE.CircleGeometry(1.1, 32), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, roughness: 0.1 })); tape.rotation.x = -Math.PI / 2; tape.position.y = 2.29; g.add(tape);
  const drop = new THREE.Mesh(new THREE.SphereGeometry(0.75, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: 0xe8f6ff, roughness: 0.02, transmission: 0.9, thickness: 0.6, ior: 1.33 })); drop.scale.y = 0.55; drop.position.y = 2.3; drop.visible = false; g.add(drop); g.userData.drop = drop;
  g.position.set(2, 0, 2); shadowAll(g); scene.add(g); g.visible = false; return g; }
startLab({
  grade: 'الأول المتوسط', term: 'الثاني',
  short: 'خلايا البصل', title: 'مشاهدةُ خلايا البصل بمكبّرٍ من قطرةِ ماء', page: 77,
  materials: ['قطعة ورق مقوّى مثقوبة (قطر الثقب ٢ سم)', 'شريط بلاستيكي شفّاف', 'شريحة زجاجية', 'بصلة', 'قطّارة ماء'],
  safety: 'أتعاملُ مع الشريحةِ الزجاجيةِ بحذر، وأغسلُ يديّ بعد لمسِ البصل.',
  hyp: {
    lead: 'لا نستطيعُ رؤيةَ الخلايا بالعينِ المجرّدة. أتوقّعُ أنّ قطرةَ الماءِ فوقَ الثقب …',
    q: 'أتوقّعُ أنّ قطرةَ الماءِ المحدّبةَ تعملُ مثل …',
    opts: [{ k: 'a', t: 'عدسةٍ مكبّرةٍ تُظهرُ خلايا البصلِ كحجراتٍ صغيرة' }, { k: 'b', t: 'مرآةٍ تعكسُ الضوءَ فقط' }],
    good: 'a'
  },
  overview: [[0, 14, 22], [0, 2, 3]],
  build() { objs.onion = makeOnion(); objs.card = makeViewer(); objs.slide = new THREE.Mesh(new RoundedBoxGeometry(5, 0.1, 1.8, 1, 0.03), (() => { const m = glassMaterial(0xffffff, 0.1); return m; })()); objs.slide.position.set(10, 0.05, 10); scene.add(objs.slide); objs.skin = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1), new THREE.MeshPhysicalMaterial({ color: 0xf2e6c8, transparent: true, opacity: 0.6, side: THREE.DoubleSide })); objs.skin.rotation.x = -Math.PI / 2; objs.skin.visible = false; scene.add(objs.skin); objs.dropper = makeDropper().group; objs.dropper.position.set(12, 0.3, 4); if (!objs.dropper.parent) scene.add(objs.dropper); },
  steps: [
    { title: 'صنعُ المكبّر', text: 'أثقبُ قطعةً من الورقِ المقوّى بقطرِ ٢ سم من منتصفِها، وأثبّتُ شريطًا بلاستيكيًّا شفّافًا فوقَ الثقب، ثم أثني طرفيها إلى أسفل لتشكّلَ قاعدة.', hint: 'زر نفّذ', cam: [[2, 10, 14], [2, 2, 2]], target: () => objs.slide,
      async run() { objs.card.visible = true; objs.card.scale.setScalar(0.01); sfx('foil', 0.6); await tween(900, (t) => objs.card.scale.setScalar(Math.max(0.01, t)), easeOut); } },
    { title: 'تحضيرُ بشرةِ البصل', text: 'أضعُ جزءًا من بشرةِ البصلةِ (الغشاء الرقيق) على شريحةٍ زجاجية، ثم أضعُ الشريحةَ أسفلَ الورقِ المقوّى بحيث تكونُ البشرةُ تحت الثقبِ مباشرة.', hint: 'البصلة', cam: [[2, 10, 14], [2, 2, 2]], target: () => objs.onion,
      async run() { objs.skin.visible = true; objs.skin.position.set(-12, 5, 8); await moveTo(objs.skin, [10, 0.12, 10], 900); await Promise.all([moveTo(objs.slide, [2, 0.05, 2], 800), moveTo(objs.skin, [2, 0.12, 2], 800)]); sfx('clink'); } },
    { title: 'قطرةُ الماءِ والنظر', text: 'أضعُ قطرةً من الماءِ فوقَ الشريطِ الشفّاف، وأنظرُ من خلالِ الماء، وأرسمُ ما أشاهده.', hint: 'القطّارة', cam: [[2, 8, 9], [2, 2, 2]], target: () => objs.dropper,
      async run() { await carry(objs.dropper, [2.2, 5, 2], [0, 0, 0], { h: 3, ms: 800 }); sfx('drip'); const d = objs.card.userData.drop; d.visible = true; d.scale.set(0.01, 0.01, 0.01); await tween(500, (t) => d.scale.set(t, 0.55 * t, t)); await carry(objs.dropper, [12, 0.3, 4], [0, 0, 0], { h: 3, ms: 700 });
        await openMicro([{ k: 'onion', name: 'بشرة البصل عبر قطرة الماء', draw: onionDraw, labels: { 10: [[0.5, 0.48, 0.25, 0.2, 'جدار الخلية'], [0.42, 0.52, 0.7, 0.78, 'النواة']], 40: [[0.5, 0.45, 0.25, 0.2, 'جدار الخلية'], [0.46, 0.52, 0.7, 0.8, 'النواة']] } }], { title: 'أنظرُ من خلالِ قطرةِ الماء' });
        addNote('٣. المشاهدة', 'خلايا متراصّة مستطيلة الشكل، لكل منها جدار واضح ونواة، تشبه لبنات الجدار.'); },
      q: [{ p: 'كيف بدت خلايا بشرةِ البصل؟', o: ['حجراتٌ مستطيلةٌ متراصّةٌ لكلٍّ منها جدارٌ ونواة', 'دوائرُ متفرّقةٌ تسبح', 'خيوطٌ طويلةٌ متشابكة'], a: 0, ex: 'الخلايا النباتيةُ لها جدارٌ خلويٌّ يعطيها شكلًا منتظمًا، فتبدو كلبناتِ البناء.' },
        { p: 'لماذا تعملُ قطرةُ الماءِ عدسةً مكبّرة؟', o: ['لأنّ سطحَها محدّبٌ فيكسرُ الضوءَ ويكبّرُ الصورة', 'لأنّها باردة', 'لأنّها ملوّنة'], a: 0, ex: 'هذا مبدأُ العدساتِ المحدّبةِ المستخدمةِ في المجاهر.' }] }
  ],
  concl: '<p>صنعنا مكبّرًا بسيطًا من <b>قطرةِ ماءٍ محدّبة</b>، وشاهدنا بهِ خلايا بشرةِ البصل: حجراتٌ مستطيلةٌ متراصّةٌ لكلٍّ منها <b>جدارٌ خلويٌّ</b> و<b>نواة</b>. فجميعُ المخلوقاتِ الحيّةِ تتكوّنُ من <b>خلايا</b> هي لبناتُ الحياة.</p>',
  more: 'صفْ خلايا بشرةِ البصل كما شاهدتَها، وقارنْها بخلايا من نباتٍ آخر (مثل ورقة الإلوديا).'
});
