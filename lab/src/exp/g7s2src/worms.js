// ===== استقصاء من واقع الحياة (صمّم بنفسك): ديدانٌ تأكلُ الفضلات — الأول المتوسط ف٢ · ص ١١٨–١١٩ =====
function makeBin(x, label) {
  const g = new THREE.Group(); const w = glassBox(12, 7, 9, 0.12); w.position.y = 3.6; g.add(w);
  const soil = new THREE.Mesh(new THREE.BoxGeometry(11.6, 3.2, 8.6), std({ map: soilTex('#5a3a22'), roughness: 1 })); soil.position.y = 1.8; g.add(soil);
  const scraps = []; for (let i = 0; i < 26; i++) { const s = new THREE.Mesh(rockGeo(i, 0.5, 1), std({ color: [0xe8c45a, 0x9ccc5a, 0xf2f2e8, 0xd9a86a, 0xc0392b][i % 5], roughness: 0.7 })); s.scale.setScalar(R(0.35, 0.6)); s.position.set(R(-5, 5), 3.5, R(-3.8, 3.8)); g.add(s); scraps.push(s); }
  const paper = []; for (let i = 0; i < 18; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 2), std({ color: 0xffffff, side: THREE.DoubleSide })); p.position.set(R(-5, 5), 3.55, R(-3.8, 3.8)); p.rotation.set(-Math.PI / 2, 0, R(0, 3)); g.add(p); paper.push(p); }
  g.position.set(x, 0, 0); scene.add(g); makeTag(label, { w: 5, h: 1.1, pos: [x, 0.3, 5.6], bg: '#24529e', fg: '#fff' }); g.userData = { soil, scraps, paper }; return g;
}
function worm() { const pts = []; for (let i = 0; i < 8; i++) pts.push(V3(i * 0.35, 0, Math.sin(i) * 0.25)); const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.14, 8), std({ color: 0xb8606a, roughness: 0.35 })); m.castShadow = true; scene.add(m); return m; }
startLab({
  grade: 'الأول المتوسط', term: 'الثاني', bookPages: [118, 119],
  short: 'ديدان تأكل الفضلات', title: 'استقصاء: ديدانٌ تأكلُ الفضلات — هل تحسّنُ ديدانُ الأرضِ التربة؟', page: 118,
  materials: ['ديدان الأرض', 'وعاءان بلاستيكيان بكل منهما ثقوب لتصريف الماء', 'تربة', 'صحيفة ممزّقة على شكل شرائح', 'قنينة رش', 'فضلات الطعام المطحونة (قشور الفاكهة والخضروات، مسحوق قشر البيض، بقايا الشاي)'],
  safety: 'أكونُ حذرًا عند التعاملِ مع الحيواناتِ الحيّة، وأرتدي القفّازين، وأغسلُ يديّ جيّدًا بعدَ العمل.',
  hyp: {
    lead: 'أكوّنُ فرضيّةً حولَ إمكانيّةِ تحسينِ التربةِ في وجودِ ديدانِ الأرض:',
    q: 'إذا وضعنا ديدانَ الأرضِ في التربةِ مع الفضلات، فإنّها …',
    opts: [{ k: 'a', t: 'تحوّلُ الفضلاتِ إلى سمادٍ وتجعلُ التربةَ أغمقَ وأخصبَ وأكثرَ تهوية' }, { k: 'b', t: 'لا تُحدثُ أيَّ تغييرٍ في التربة' }],
    good: 'a'
  },
  overview: [[0, 18, 30], [0, 3, 0]],
  build() { objs.A = makeBin(-8, 'مع ديدان'); objs.B = makeBin(8, 'بدون ديدان (ضابط)'); objs.worms = Array.from({ length: 8 }, (_, i) => { const w = worm(); w.position.set(-20 + (i % 4) * 1.4, 0.2, 8 + Math.floor(i / 4) * 1.2); return w; }); objs.spray = makeBottle({ r: 1.2, h: 5, cap: 0x2ecc71 }); objs.spray.position.set(18, 0, 6); scene.add(objs.spray); objs.board = makeBoard(24, 11, [0, 0, -16]); },
  steps: [
    { title: 'تجهيزُ الوعاءين', text: 'أضعُ في كلٍّ من الوعاءينِ الكمّيّةَ نفسَها من التربةِ وشرائحِ الصحيفةِ وفضلاتِ الطعامِ المطحونة، وأرشُّهما بالماءِ بالتساوي. هذه هي الثوابت.', hint: 'قنينة الرشّ', cam: [[0, 14, 24], [0, 3, 0]], target: () => objs.spray,
      async run() { const p0 = objs.spray.position.clone(); for (const x of [-8, 8]) { await carry(objs.spray, [x + 3, 9, 0], [0, 0, 0.6], { h: 3, ms: 700 }); sfx('foil', 0.8); } await carry(objs.spray, p0, [0, 0, 0], { h: 3, ms: 600 }); },
      q: [{ p: 'ما المتغيّرُ المستقلُّ في هذه التجربة؟', o: ['وجودُ ديدانِ الأرضِ أو غيابُها', 'نوعُ التربة', 'كمّيّةُ الماء'], a: 0, ex: 'نثبّتُ التربةَ والفضلاتَ والماء، ونغيّرُ وجودَ الديدانِ فقط؛ والوعاءُ بدونِ ديدانٍ هو الضابط.' }] },
    { title: 'إضافةُ الديدان', text: 'أضعُ ديدانَ الأرضِ في الوعاءِ الأوّلِ فقط، وأتركُ الوعاءَ الثانيَ بدونِ ديدان.', hint: 'الديدان', cam: [[-8, 12, 18], [-8, 2, 0]], target: () => objs.worms[0],
      async run() { for (const w of objs.worms) { await carry(w, [-8 + R(-4, 4), 3.6, R(-3, 3)], [0, R(0, 3), 0], { h: 4, ms: 300 }); } sfx('sand', 0.5); await tween(800, (t) => objs.worms.forEach((w) => (w.position.y = 3.6 - 1.2 * t))); objs.worms.forEach((w) => (w.visible = false)); } },
    { title: 'المراقبةُ أسبوعين', text: 'أضعُ الوعاءينِ في مكانٍ مظلمٍ ورطب، وأرشُّهما بالماءِ كلَّ يومين، وأسجّلُ ملاحظاتي عن التربةِ والفضلاتِ في جدولِ البيانات.', hint: 'زر نفّذ', cam: [[0, 16, 26], [0, 3, 0]], target: () => objs.board.group,
      async run() { FF(true); const A = objs.A.userData, B = objs.B.userData;
        await tween(3200, (t) => { A.scraps.forEach((s, i) => { s.scale.setScalar(Math.max(0.001, 0.5 * (1 - t * 1.1 + (i % 4) * 0.05))); }); A.paper.forEach((p) => (p.scale.y = Math.max(0.01, 1 - t))); A.soil.material.color.setRGB(1 - 0.35 * t, 1 - 0.38 * t, 1 - 0.4 * t); A.soil.scale.y = 1 + 0.12 * t; A.soil.position.y = 1.8 + 0.2 * t;
          B.scraps.forEach((s) => s.material.color.lerp(new THREE.Color(0x6a7a4a), 0.003)); ffSet(t, `اليوم ${AR2(Math.round(t * 14))}`); }, lin); FF(false);
        objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'ملاحظات التربة بعد أسبوعين', head: ['', 'مع ديدان', 'بدون ديدان'], rows: [['الفضلات', 'اختفى معظمها', 'باقية ومتعفّنة'], ['الصحيفة', 'اختفت تقريبًا', 'باقية'], ['لون التربة', 'أغمق (سماد)', 'كما هو'], ['قوام التربة', 'مفكّكة ومهوّاة', 'متماسكة'], ['الرائحة', 'رائحة تربة', 'رائحة عفن']] }));
        addNote('٣. بعد أسبوعين', 'مع الديدان: تحلّلت الفضلات والصحيفة وأصبحت التربة أغمق وأكثر تفكّكًا. بدون ديدان: بقيت الفضلات وتعفّنت.'); },
      q: [
        { p: 'كيف حسّنت الديدانُ التربة؟', o: ['أكلت الفضلاتِ وحوّلتها إلى سمادٍ غنيٍّ بالمغذّيات، وحفرت أنفاقًا تُهوّي التربة', 'جعلت التربةَ أكثرَ تماسكًا وجفافًا', 'لم تُحسّنْها'], a: 0, ex: 'ديدانُ الأرضِ من المحلِّلات المفيدة، وفضلاتُها تزيدُ خصوبةَ التربة.' },
        { p: 'ماذا يحدثُ للديدانِ والتربةِ عند هطولِ أمطارٍ غزيرة؟', o: ['تخرجُ الديدانُ إلى السطحِ لأنّ الماءَ يملأُ الأنفاقَ فيقلُّ الهواء', 'تموتُ كلُّها فورًا', 'تحفرُ أعمق دائمًا'], a: 0, ex: 'الديدانُ تتنفّسُ عبرَ جلدِها الرطب، والتربةُ المشبعةُ بالماءِ تقلُّ فيها كمّيّةُ الهواء.' }
      ] }
  ],
  concl: '<p>في الوعاءِ الذي فيه <b>ديدانُ الأرض</b> اختفت الفضلاتُ والصحيفةُ تقريبًا، وأصبحت التربةُ <b>أغمقَ وأخصبَ وأكثرَ تفكّكًا</b>، بينما بقيت الفضلاتُ وتعفّنت في الوعاءِ الضابط. فالديدانُ تحلّلُ الموادَّ العضويةَ إلى سمادٍ وتُهوّي التربة، ولذلك تفيدُ الحدائقَ والمزارع.</p>',
  more: 'اكتبْ نشرةً إعلاميةً حولَ كيفيةِ استخدامِ الديدانِ في تحسينِ تربةِ الحديقة، تتضمّنُ رسومًا توضيحيةً وخطواتِ العمل.'
});
