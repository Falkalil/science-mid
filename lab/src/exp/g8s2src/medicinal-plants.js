// ===== استقصاء من واقع الحياة (استخدم الإنترنت): من النباتاتِ دواء — الثاني المتوسط ف٢ · ص ١٠٤–١٠٥ =====
const PL = [
  { n: 'النعناع', use: 'تهدئة اضطرابات المعدة والهضم', past: 'استُخدم قديمًا لتهدئة المعدة ولإنعاش النَّفَس', side: 'قد يسبّب حرقة المعدة لدى بعض الأشخاص', col: 0x3f9a3a, e: '🌿' },
  { n: 'البابونج', use: 'التهدئة وتخفيف السعال والمساعدة على النوم', past: 'استخدمه الإغريق والرومان لتهدئة الأعصاب', side: 'حساسية لدى من يتحسّسون من نباتات العائلة النجمية', col: 0xf2e6a0, e: '🌼' },
  { n: 'اليانسون', use: 'تخفيف الانتفاخ وآلام المعدة', past: 'استخدمه الفراعنة لعلاج آلام واضطرابات المعدة', side: 'قد يتداخل مع بعض الأدوية، ويُتجنّب بجرعات كبيرة', col: 0xb8a070, e: '🌱' }
];
function pot(p, x) { const g = makePlant({ r: 2.6, h: 3.6, leaves: 7 }); g.position.set(x, 0, -2); scene.add(g); g.userData.leaves.forEach((o) => o.lf.traverse((q) => q.material && q.material.color && q.material.color.setHex(p.col === 0xf2e6a0 ? 0x6aa83a : p.col))); if (p.col === 0xf2e6a0) { for (let i = 0; i < 5; i++) { const f = new THREE.Group(); const c = new THREE.Mesh(new THREE.SphereGeometry(0.25, 10, 8), std({ color: 0xf2c230 })); f.add(c); for (let k = 0; k < 8; k++) { const pt = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 6), std({ color: 0xffffff })); pt.scale.set(1, 0.2, 0.45); const a = k / 8 * 6.28; pt.position.set(Math.cos(a) * 0.4, 0, Math.sin(a) * 0.4); f.add(pt); } f.position.set(x + R(-1, 1), 7 + R(0, 1.5), -2 + R(-1, 1)); scene.add(f); } } makeTag(p.n, { w: 3.4, h: 1.1, pos: [x, 0.3, 1.6], bg: '#2d6a1f', fg: '#fff' }); return g; }
function tablet() { const g = new THREE.Group(); const b = new THREE.Mesh(new RoundedBoxGeometry(9, 0.5, 6.5, 3, 0.4), std({ color: 0x22262c, roughness: 0.3, metalness: 0.4 })); const cv = document.createElement('canvas'); cv.width = 900; cv.height = 620; const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; const s = new THREE.Mesh(new THREE.PlaneGeometry(8.2, 5.8), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); s.rotation.x = -Math.PI / 2; s.position.y = 0.26; g.add(b, s); g.position.set(0, 0.3, 9); g.rotation.x = 0; shadowAll(g); scene.add(g);
  g.userData.show = (p) => { const c = cv.getContext('2d'); c.fillStyle = '#f4f7fb'; c.fillRect(0, 0, 900, 620); c.fillStyle = '#24529e'; c.fillRect(0, 0, 900, 80); c.fillStyle = '#fff'; c.direction = 'rtl'; c.textAlign = 'center'; c.font = '800 42px Tajawal'; c.fillText('بحث في مصادر موثوقة: ' + p.n, 450, 54); c.textAlign = 'right'; c.fillStyle = '#22303f'; c.font = '800 34px Tajawal';
    [['الاستخدام الحالي', p.use], ['في العصور السابقة', p.past], ['آثار جانبية', p.side]].forEach(([a, b], i) => { c.fillStyle = '#24529e'; c.fillText(a + ':', 860, 160 + i * 150); c.fillStyle = '#22303f'; c.font = '700 30px Tajawal'; c.fillText(b, 860, 210 + i * 150); c.font = '800 34px Tajawal'; }); tex.needsUpdate = true; };
  g.userData.show({ n: '…', use: '', past: '', side: '' }); return g; }
startLab({
  grade: 'الثاني المتوسط', term: 'الثاني', bookPages: [104, 105],
  short: 'من النباتات دواء', title: 'استقصاء: من النباتاتِ دواء — كيف استُخدمت النباتاتُ في العلاجِ عبرَ العصور؟', page: 104,
  materials: ['جهاز حاسوب أو لوحي', 'مصادر موثوقة على الإنترنت', 'دفتر العلوم'],
  safety: 'أتأكّدُ من موافقةِ معلّمي على النباتاتِ التي اخترتُها، ولا أتناولُ أيَّ نباتٍ علاجًا دونَ استشارةِ طبيبٍ أو صيدلي.',
  hyp: {
    lead: 'استخدمَ الفراعنةُ اليانسونَ لعلاجِ اضطراباتِ المعدة. أكوّنُ فرضيّةً حولَ الفاعليةِ الدوائيةِ للنباتات:',
    q: 'أتوقّعُ أنّ بعضَ النباتاتِ الطبيّة …',
    opts: [{ k: 'a', t: 'تحتوي موادَّ فعّالةً مفيدة، لكن لها آثارٌ جانبيةٌ وجرعاتٌ يجبُ الانتباهُ إليها' }, { k: 'b', t: 'آمنةٌ تمامًا بأيِّ كمّيّةٍ لأنّها طبيعية' }],
    good: 'a'
  },
  overview: [[0, 16, 26], [0, 3, 2]],
  build() { objs.pots = PL.map((p, i) => pot(p, -9 + i * 9)); objs.tab = tablet(); objs.board = makeBoard(28, 12, [0, 0, -16]); },
  steps: [
    { title: 'اختيارُ نباتين', text: 'أبحثُ عن معلوماتٍ عن النباتاتِ التي تُتّخذُ دواءً، ثم أحدّدُ نباتينِ للاستقصاء بعد موافقةِ معلّمي.', hint: 'زر نفّذ', cam: [[0, 12, 20], [0, 3, 0]], target: () => objs.pots[0],
      async run() { const k = await choose('اخترْ النباتَ الأوّل:', PL.map((p) => p.n)); objs.sel = [k, (k + 1) % 3]; addNote('١. النباتان', `${PL[objs.sel[0]].n} و${PL[objs.sel[1]].n}`); } },
    { title: 'البحثُ والتسجيل', text: 'أبحثُ كيف يُوصى بهذين النباتينِ حاليًّا، وكيف كانا يُستخدمانِ في العصورِ السابقةِ وفي الثقافاتِ الأخرى، وما آثارُهما الجانبية، وأسجّلُ ذلك.', hint: 'الجهاز اللوحي', cam: [[0, 14, 18], [0, 0, 8]], target: () => objs.tab,
      async run() { const rows = []; for (const i of objs.sel) { objs.tab.userData.show(PL[i]); sfx('click'); await wait(1600); rows.push([PL[i].n, PL[i].use, PL[i].past, PL[i].side]); objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'نتائج البحث', head: ['النبات', 'الاستخدام الحالي', 'في الماضي', 'الآثار الجانبية'], rows })); }
        addNote('٢. البحث', rows.map((r) => `${r[0]}: ${r[1]}`).join(' | ')); },
      q: [
        { p: 'ما التحفّظاتُ على اتّخاذِ النباتاتِ دواءً؟', o: ['قد تسبّبُ حساسيةً أو تتداخلُ مع أدويةٍ أخرى، ويجبُ ضبطُ الجرعةِ واستشارةُ مختصّ', 'لا توجدُ أيُّ تحفّظات', 'يجبُ تناولُها بكمّيّاتٍ كبيرةٍ دائمًا'], a: 0, ex: 'كونُ الشيءِ طبيعيًّا لا يعني أنّه آمنٌ بأيِّ كمّيّة.' },
        { p: 'لماذا يجبُ الاعتمادُ على مصادرَ موثوقةٍ في البحث؟', o: ['لأنّ المعلوماتِ الطبيةَ الخاطئةَ قد تضرُّ بالصحة', 'لأنّها أطول', 'لا فرقَ بين المصادر'], a: 0, ex: 'المصادرُ الموثوقةُ تعتمدُ على أبحاثٍ علميةٍ ومختصّين.' }
      ] }
  ],
  concl: '<p>تُستخدمُ بعضُ النباتاتِ منذ القِدَمِ في <b>العلاج</b>، مثل النعناعِ والبابونجِ واليانسون، وما زالت تُستخدمُ اليوم. لكنّ لها <b>آثارًا جانبية</b> وقد <b>تتداخلُ مع الأدوية</b>، لذلك يجبُ الرجوعُ إلى <b>مصادرَ موثوقة</b> واستشارةُ الطبيبِ أو الصيدليِّ قبلَ استخدامِها.</p>',
  more: 'اكتبْ مقالةً تصفُ فيها كيف تتّخذُ الثقافاتُ المختلفةُ أحدَ هذين النباتينِ دواءً، مع ذكرِ مصادرِك.'
});
