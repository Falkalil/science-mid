// ===== التجربة الاستهلالية: مشهدٌ فلكيّ — تشويهُ ضوءِ النجوم — الأول المتوسط ف٢ · ص ٤١ =====
let blur = 0;
function makeBook() {
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 720; const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const draw = () => { const c = cv.getContext('2d'); c.fillStyle = '#fbf8f0'; c.fillRect(0, 0, 1024, 720); const passes = blur > 0.2 ? 9 : 1; for (let q = 0; q < passes; q++) { c.save(); if (passes > 1) { c.globalAlpha = 0.22; c.translate(Math.cos(q * 2.4) * blur * 1.6, Math.sin(q * 2.4) * blur * 1.6); } c.fillStyle = '#2a2a2a'; c.direction = 'rtl'; c.textAlign = 'right'; c.font = '800 46px Tajawal'; c.fillText('النجوم والغلاف الجوّي', 980, 80);
    c.font = '500 30px Tajawal'; ['يمرّ ضوء النجوم عبر طبقات الغلاف الجوي', 'المختلفة في درجة حرارتها وكثافتها،', 'فينكسر ويتشتّت، فتبدو النجوم وكأنها تتلألأ.', 'لذلك توضع المراصد على قمم الجبال العالية', 'أو تُرسل التلسكوبات إلى الفضاء.'].forEach((l, i) => c.fillText(l, 980, 160 + i * 56));
    for (let i = 0; i < 40; i++) { c.fillStyle = '#c8c4b8'; c.fillRect(60 + (i % 10) * 90, 480 + Math.floor(i / 10) * 50, 70, 12); } c.restore(); } tex.needsUpdate = true; };
  draw(); const m = new THREE.Mesh(new THREE.BoxGeometry(18, 0.6, 12.6), [0, 1, 2, 3, 4, 5].map((k) => k === 2 ? std({ map: tex, roughness: 0.8 }) : std({ color: 0x8b2f2f }))); m.position.set(0, 0.3, 2); m.receiveShadow = true; scene.add(m); m.userData.draw = draw; return m;
}
function makePlastic() { const m = new THREE.Mesh(new THREE.PlaneGeometry(10, 7), new THREE.MeshPhysicalMaterial({ color: 0xf2f8ff, transparent: true, opacity: 0.12, roughness: 0.35, side: THREE.DoubleSide, depthWrite: false })); m.position.set(13, 0.2, 10); m.rotation.x = -Math.PI / 2; scene.add(m); return m; }
startLab({
  grade: 'الأول المتوسط', term: 'الثاني',
  short: 'تشويه ضوء النجوم', title: 'مشهدٌ فلكيّ: تشويهُ ضوءِ النجوم — لماذا تبدو النجومُ غيرَ واضحة؟', page: 41,
  materials: ['قطعة بلاستيكية شفافة طولها ١٥ سم', 'مقص', 'كتاب مفتوح'],
  safety: 'أستخدمُ المقصَّ بحذر.',
  hyp: {
    lead: 'ضوءُ النجومِ يعبرُ طبقاتِ الغلافِ الجوّيّ قبل أن يصلَ إلينا. أتوقّع:',
    q: 'كلّما زادَ عددُ الطبقاتِ التي ينظرُ عبرَها الراصدُ فإنّ الصورةَ …',
    opts: [{ k: 'a', t: 'تزدادُ تشوّهًا وتقلُّ وضوحًا' }, { k: 'b', t: 'تزدادُ وضوحًا' }],
    good: 'a'
  },
  overview: [[0, 18, 24], [0, 1, 2]],
  build() { objs.book = makeBook(); objs.sheet = makePlastic(); objs.board = makeBoard(20, 9, [-16, 0, -10], { rotY: 0.5 }); },
  steps: [
    { title: 'قصُّ القطعةِ البلاستيكية', text: 'أقصُّ قطعةً بلاستيكيةً شفّافةً طولُها ١٥ سم.', hint: 'القطعة البلاستيكية', cam: [[8, 12, 22], [10, 1, 8]], target: () => objs.sheet, async run() { sfx('foil', 0.6); await wait(600); } },
    { title: 'ملاحظةُ الكتابةِ مباشرة', text: 'أضعُ كتابًا مفتوحًا أمامي، وألاحظُ مدى وضوحِ الكتابةِ فيه.', hint: 'الكتاب', cam: [[0, 24, 12], [0, 0, 2]], target: () => objs.book, async run() { blur = 0; objs.book.userData.draw(); addNote('٢. بدون بلاستيك', 'الكتابة واضحة تمامًا.'); } },
    { title: 'النظرُ عبرَ طبقةٍ واحدة', text: 'أقرّبُ القطعةَ البلاستيكيةَ من عينيّ وأبقيها مشدودة، وأنظرُ إلى الكتابةِ من خلالِها.', hint: 'القطعة البلاستيكية', cam: [[0, 24, 12], [0, 0, 2]], target: () => objs.sheet,
      async run() { await moveTo(objs.sheet, [0, 12, 6], 900, [-1.1, 0, 0]); await tween(800, (t) => { blur = 2.5 * t; objs.book.userData.draw(); }); addNote('٣. طبقة واحدة', 'أصبحت الكتابة أقل وضوحًا قليلًا.'); } },
    { title: 'طيُّ القطعةِ والنظرُ عبرَ طبقتين', text: 'أطوي القطعةَ البلاستيكيةَ نصفين، وأنظرُ إلى الكتابةِ مرّةً أخرى من خلالِ طبقتي البلاستيك.', hint: 'القطعة البلاستيكية', cam: [[0, 24, 12], [0, 0, 2]], target: () => objs.sheet,
      async run() { sfx('foil', 0.4); await tween(600, (t) => { objs.sheet.scale.x = 1 - 0.5 * t; objs.sheet.material.opacity = 0.12 + 0.08 * t; }); await tween(800, (t) => { blur = 2.5 + 4 * t; objs.book.userData.draw(); });
        objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'وضوح الكتابة', head: ['عدد الطبقات', 'الوضوح'], rows: [['٠', 'واضحة جدًّا'], ['١', 'أقل وضوحًا'], ['٢', 'مشوّهة ويصعب قراءتها']] })); addNote('٤. طبقتان', 'ازداد تشوّه الكتابة وصعبت قراءتها.'); },
      q: [{ p: 'كيف يشبهُ ذلك مشاهدةَ النجومِ من سطحِ الأرض؟', o: ['ضوءُ النجومِ يمرُّ عبرَ طبقاتٍ من الغلافِ الجوّيّ المختلفةِ في حرارتِها وكثافتِها فيتشوّه', 'لا علاقةَ بينهما', 'الغلافُ الجوّيُّ يجعلُ النجومَ أوضح'], a: 0, ex: 'كلّما مرَّ الضوءُ عبرَ طبقاتٍ أكثرَ ازدادَ انكسارُه وتشتّتُه.' },
        { p: 'أين توضعُ التلسكوباتُ للحصولِ على صورٍ أوضح؟', o: ['على قممِ الجبالِ العالية أو في الفضاءِ خارجَ الغلافِ الجوّي', 'في الوديانِ المنخفضة', 'داخلَ المدنِ المضيئة'], a: 0, ex: 'كلّما قلَّ سُمكُ الغلافِ الجوّيِّ فوقَ التلسكوبِ قلَّ تشويهُ الضوء، لذلك أُرسلت تلسكوباتٌ إلى الفضاء.' }] }
  ],
  concl: '<p>كلّما زادَ عددُ طبقاتِ البلاستيكِ ازدادَ <b>تشوّهُ الكتابة</b>. وبالطريقةِ نفسِها يتشوّهُ <b>ضوءُ النجوم</b> عند مرورِه عبرَ طبقاتِ الغلافِ الجوّيِّ المختلفة، ولذلك تُبنى المراصدُ على قممِ الجبال، وتُرسلُ <b>التلسكوباتُ الفضائية</b> فوقَ الغلافِ الجوّيّ.</p>',
  more: 'لماذا تتلألأُ النجومُ بينما لا تتلألأُ الكواكبُ غالبًا؟ ابحثْ عن السبب.'
});
