// ===== استقصاء من واقع الحياة (صمّم بنفسك): حساسيةُ الجلد — الثاني المتوسط ف٢ · ص ٤٢–٤٣ =====
const AREAS = [{ n: 'أطراف الأصابع', d: 3 }, { n: 'الساعد', d: 35 }, { n: 'منطقة العنق الخلفية', d: 50 }, { n: 'الكف', d: 10 }, { n: 'ظاهر اليد', d: 25 }];
const GAPS = [2, 5, 10, 20, 30, 40, 55];
function makeTester() {
  const g = new THREE.Group(); const card = new THREE.Mesh(new RoundedBoxGeometry(6, 0.08, 10, 1, 0.03), std({ color: 0xf6f2e8, roughness: 0.9, map: canvasTex(256, 420, (c, w, h) => { c.fillStyle = '#f6f2e8'; c.fillRect(0, 0, w, h); c.fillStyle = '#333'; c.font = 'bold 22px sans-serif'; c.textAlign = 'center'; GAPS.forEach((d, i) => c.fillText(d + ' mm', w / 2, 40 + i * 55)); }) })); g.add(card);
  const picks = GAPS.map((d, i) => { const p = new THREE.Group(); [-1, 1].forEach((s) => { const t = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.015, 2.2, 6), std({ color: 0xe8cf9a })); t.rotation.x = Math.PI / 2; t.position.set(s * d / 20, 0, 0); p.add(t); }); p.position.set(0, 0.1, -4.2 + i * 1.3); g.add(p); return p; });
  g.position.set(10, 0.2, 8); shadowAll(g); scene.add(g); return g;
}
function makeHandArm() { const g = new THREE.Group(); const skin = new THREE.MeshPhysicalMaterial({ color: 0xe0ac86, roughness: 0.55, sheen: 0.4 }); const arm = new THREE.Mesh(new THREE.CapsuleGeometry(1.1, 8, 8, 16), skin); arm.rotation.z = Math.PI / 2; arm.position.x = -4; const palm = new THREE.Mesh(new RoundedBoxGeometry(3, 0.9, 3.2, 3, 0.4), skin); palm.position.x = 2; g.add(arm, palm); [-1, -0.35, 0.3, 0.95].forEach((z, i) => { const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 1.8, 4, 8), skin); f.rotation.z = Math.PI / 2; f.position.set(4.6, 0, z * 1.1); g.add(f); }); g.position.set(-4, 1, 0); shadowAll(g); scene.add(g); return g; }
const SPOTS = [[5.6, 1.6, 0], [-5, 2, 0], [-9.5, 2, 0], [-2, 1.6, 0], [-2.2, 1.6, 0]];
startLab({
  grade: 'الثاني المتوسط', term: 'الثاني', bookPages: [42, 43],
  short: 'حساسية الجلد', title: 'استقصاء: حساسيةُ الجلد — أيُّ مناطقِ الجسمِ أقدرُ على تمييزِ لمستين متقاربتين؟', page: 42,
  materials: ['بطاقة ٦ سم × ١٠ سم', 'أعواد أسنان', 'شريط لاصق (أو صمغ)', 'مسطرة قياس'],
  safety: 'لا أضغطُ بقوّةٍ عندما ألمسُ جلدَ زملائي بأعوادِ الأسنان.',
  hyp: {
    lead: 'ليست جميعُ أجزاءِ الجسمِ حسّاسةً بالدرجةِ نفسِها. أكوّنُ فرضيّة:',
    q: 'أتوقّعُ أنّ أكثرَ المناطقِ حساسيةً للّمس هي …',
    opts: [{ k: 'a', t: 'أطرافُ الأصابع' }, { k: 'b', t: 'منطقةُ العنقِ الخلفية' }],
    good: 'a'
  },
  overview: [[0, 14, 22], [0, 1, 2]],
  build() { objs.arm = makeHandArm(); objs.tester = makeTester(); objs.blind = makeTag('الزميل مغمض العينين 🙈', { w: 7, h: 1.3, pos: [0, 6, -4], face: false, bg: '#24529e', fg: '#fff' }); objs.board = makeBoard(24, 11, [0, 0, -16]); },
  steps: [
    { title: 'تصميمُ أداةِ الاختبار', text: 'ألصقُ أزواجًا من أعوادِ الأسنانِ على البطاقة، المسافةُ بين عودي كلِّ زوجٍ مختلفة (من ٢ إلى ٥٥ ملم) أقيسُها بالمسطرة. وأتأكّدُ أنّ زميلي مغمضُ العينين حتى لا تكونَ الرؤيةُ عاملًا.', hint: 'البطاقة', cam: [[8, 10, 18], [10, 1, 7]], target: () => objs.tester,
      async run() { sfx('tap'); await tween(800, (t) => (objs.tester.rotation.y = Math.sin(t * Math.PI) * 0.4)); },
      q: [{ p: 'لماذا يجبُ أن يغمضَ الزميلُ عينيه؟', o: ['حتى لا تكونَ الرؤيةُ عاملًا يؤثّرُ في إجابتِه', 'ليرتاح', 'لا سبب'], a: 0, ex: 'نريدُ اختبارَ حاسّةِ اللمسِ وحدَها، فنستبعدُ الرؤيةَ بوصفِها متغيّرًا.' }] },
    { title: 'اختبارُ المناطقِ الخمس', text: 'ألمسُ كلَّ منطقةٍ برفقٍ بزوجٍ من الأعواد، بدءًا من المسافةِ الكبيرةِ إلى الصغيرة، وأسألُ زميلي: هل أحسستَ بنقطةٍ واحدةٍ أم بنقطتين؟ وأسجّلُ أقلَّ مسافةٍ يميّزُ عندها نقطتين.', hint: 'زر نفّذ', cam: [[0, 12, 18], [-2, 1, 0]], target: () => objs.arm,
      async run() { const rows = []; const pick = new THREE.Group(); [-1, 1].forEach((s) => { const t = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.015, 3, 6), std({ color: 0xe8cf9a })); t.position.x = s; t.name = 'p'; pick.add(t); }); scene.add(pick);
        for (let a = 0; a < AREAS.length; a++) { const s = SPOTS[a]; let last = GAPS[GAPS.length - 1];
          for (let k = GAPS.length - 1; k >= 0; k--) { const d = GAPS[k]; pick.children.forEach((t, i) => (t.position.x = (i ? 1 : -1) * d / 40)); pick.position.set(s[0], s[1] + 3, s[2]); await tween(150, (t) => (pick.position.y = s[1] + 3 - 1.4 * t)); sfx('tap'); const two = d >= AREAS[a].d; if (!two) break; last = d; await tween(100, (t) => (pick.position.y = s[1] + 1.6 + 1.4 * t)); }
          rows.push([AREAS[a].n, AR2(last) + ' ملم']); objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'أقل مسافة يُميَّز عندها بين نقطتين', head: ['المنطقة', 'أقل مسافة'], rows, hl: rows.length - 1 })); }
        pick.visible = false; addNote('٢. النتائج', 'أطراف الأصابع ٥ ملم، الكف ١٠، ظاهر اليد ٣٠، الساعد ٤٠، العنق الخلفي ٥٥ ملم.'); },
      q: [
        { p: 'أيُّ المناطقِ أقدرُ على التمييزِ بين منبّهين متقاربين؟', o: ['أطرافُ الأصابع', 'الساعد', 'منطقةُ العنقِ الخلفية'], a: 0, ex: 'كلّما قلّت المسافةُ التي يُميَّزُ عندها بين نقطتين زادت الحساسية.' },
        { p: 'لماذا تكونُ أطرافُ الأصابعِ أكثرَ حساسية؟', o: ['لأنّ فيها عددًا أكبرَ من المستقبلاتِ الحسّيةِ متقاربةً جدًّا', 'لأنّ جلدَها أسمك', 'لأنّها أبعدُ عن الدماغ'], a: 0, ex: 'تكثرُ مستقبلاتُ اللمسِ في الأصابعِ والشفاه، مما يساعدُنا على تمييزِ ملمسِ الأشياءِ بدقّة.' }
      ] }
  ],
  concl: '<p>اختلفت <b>حساسيةُ الجلد</b> من منطقةٍ إلى أخرى: ميّزت <b>أطرافُ الأصابع</b> نقطتين بينهما ٥ ملم فقط، بينما احتاجت منطقةُ العنقِ الخلفيةُ إلى أكثرَ من ٥٠ ملم. فالمناطقُ التي تكثرُ فيها <b>المستقبلاتُ الحسّية</b> تكونُ أكثرَ حساسية. الترتيب: أطرافُ الأصابع ← الكفّ ← ظاهرُ اليد ← الساعد ← العنقُ الخلفي.</p>',
  more: 'لماذا يحتاجُ المكفوفونَ إلى أطرافِ أصابعِهم لقراءةِ طريقةِ برايل؟ اربطْ ذلك بنتائجِك.'
});
