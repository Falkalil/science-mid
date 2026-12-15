// ===== استقصاء من واقع الحياة: تصنيف المعادن — الأول المتوسط · ص ١٥٤–١٥٥ =====
const MIN = [
  { n: 'التلك', shape: 'كتل ورقية', split: 'انفصام', col: 'أبيض مخضرّ', luster: 'لؤلؤي', streak: 'أبيض', sc: '#f4f4ee', h: 1, sNail: true, sCoin: true, sKnife: true },
  { n: 'الكالسيت', shape: 'معيني الأوجه', split: 'انفصام', col: 'عديم اللون/أبيض', luster: 'زجاجي', streak: 'أبيض', sc: '#f6f6f2', h: 3, sNail: false, sCoin: true, sKnife: true },
  { n: 'الهيماتيت', shape: 'كتلي', split: 'مكسر', col: 'رمادي داكن', luster: 'فلزي', streak: 'بنّي محمرّ', sc: '#8a2f1c', h: 6, sNail: false, sCoin: false, sKnife: false },
  { n: 'البيريت', shape: 'مكعّبي', split: 'مكسر', col: 'أصفر نحاسي', luster: 'فلزي', streak: 'أسود مخضرّ', sc: '#2f3a2e', h: 6.5, sNail: false, sCoin: false, sKnife: false },
  { n: 'الكوارتز', shape: 'منشور سداسي', split: 'مكسر محاري', col: 'عديم اللون', luster: 'زجاجي', streak: 'لا يترك أثرًا', sc: null, h: 7, sNail: false, sCoin: false, sKnife: false }
];
const ORDER = [3, 0, 4, 1, 2];   // ترتيب العيّنات على الطاولة (عشوائي)
const SX = (i) => -16 + i * 5.5;

function makeSample(k) {
  let m;
  if (k === 0) { m = new THREE.Mesh(rockGeo(3, 0.3, 4), std({ color: 0xd8e2cf, roughness: 0.55, metalness: 0 })); m.scale.set(1.6, 0.9, 1.3); }
  else if (k === 1) { const g = new THREE.BoxGeometry(2, 1.6, 1.6); g.applyMatrix4(new THREE.Matrix4().makeShear(0.35, 0, 0.25, 0, 0, 0)); m = new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ color: 0xf6f1e4, roughness: 0.15, transparent: true, opacity: 0.82, clearcoat: 1 })); }
  else if (k === 2) { m = new THREE.Mesh(rockGeo(11, 0.32, 4), std({ color: 0x4a4a50, roughness: 0.35, metalness: 0.75, map: canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#5a5a60'; c.fillRect(0, 0, w, h); noise(c, w, h, 4000, '#7a3424', 0.1, 0.35, 1, 4); }) })); m.scale.set(1.5, 1, 1.3); }
  else if (k === 3) { m = new THREE.Group(); const mat = std({ color: 0xc9a84a, roughness: 0.22, metalness: 1 }); [[0, 0.75, 0, 1.5], [1.1, 0.55, 0.4, 1.1], [-0.8, 0.45, -0.6, 0.9]].forEach(([x, y, z, s]) => { const c = new THREE.Mesh(new RoundedBoxGeometry(s, s, s, 1, 0.05), mat); c.position.set(x, y - 0.75, z); c.rotation.y = x; m.add(c); }); }
  else { m = new THREE.Group(); const mat = new THREE.MeshPhysicalMaterial({ color: 0xf2f6fa, roughness: 0.05, transparent: true, opacity: 0.55, clearcoat: 1, envMapIntensity: 2 });
    const pr = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 2.2, 6), mat); const tip = new THREE.Mesh(new THREE.ConeGeometry(0.6, 0.9, 6), mat); tip.position.y = 1.55; const b = new THREE.Group(); b.add(pr, tip); b.rotation.z = 1.2; b.position.y = 0.1; m.add(b);
    const b2 = b.clone(); b2.rotation.set(0.3, 1.2, 1.4); b2.position.set(0.5, 0.2, 0.5); b2.scale.setScalar(0.75); m.add(b2); }
  shadowAll(m); scene.add(m); return m;
}

function makeStreakPlate() {
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 512; const c = cv.getContext('2d'); c.fillStyle = '#f7f5f0'; c.fillRect(0, 0, 512, 512); noise(c, 512, 512, 6000, '#d9d5cc', 0.1, 0.3, 1, 2);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new RoundedBoxGeometry(7, 0.5, 7, 2, 0.15), [0, 1, 2, 3, 4, 5].map((i) => std(i === 2 ? { map: tex, roughness: 0.9 } : { color: 0xf2efe8, roughness: 0.9 })));
  m.position.set(-4, 0.25, 9); m.castShadow = m.receiveShadow = true; scene.add(m);
  m.userData.line = (row, col) => { const y = 60 + row * 90; c.strokeStyle = col; c.lineWidth = 26; c.lineCap = 'round'; c.globalAlpha = 0.85; c.beginPath(); c.moveTo(430, y); c.lineTo(110, y + 8); c.stroke(); c.globalAlpha = 1; tex.needsUpdate = true; };
  return m;
}
function makeKnife() { const g = new THREE.Group(); const bl = new THREE.Mesh(new RoundedBoxGeometry(4, 0.08, 0.9, 1, 0.03), steel); bl.position.x = 2; const hd = new THREE.Mesh(new RoundedBoxGeometry(3, 0.55, 0.8, 2, 0.2), std({ color: 0x222222, roughness: 0.5 })); hd.position.x = -1.5; g.add(bl, hd); g.position.set(5, 0.3, 11); shadowAll(g); scene.add(g); return g; }
function makeCoin() { const m = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.18, 32), std({ color: 0xb8704a, metalness: 0.9, roughness: 0.3 })); m.position.set(9.5, 0.1, 11); m.castShadow = true; scene.add(m); return m; }

const filled = [];
function drawTbl(hl = -1) {
  const rows = ORDER.map((i, j) => filled[i] ? (() => { const m = MIN[i]; return [AR2(j + 1), m.shape, m.split, m.col, m.luster, m.streak, filled[i].rank || '…', filled[i].name || '؟']; })() : [AR2(j + 1), '', '', '', '', '', '', '']);
  hl = hl >= 0 ? ORDER.indexOf(hl) : -1;
  objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'الجدول ١: خواص المعادن', head: ['العيّنة', 'شكل البلّورة', 'انفصام/مكسر', 'اللون', 'البريق', 'لون المخدش', 'القساوة', 'اسم المعدن'], rows, hl }));
}

startLab({
  grade: 'الأول المتوسط', term: 'الأول', bookPages: [154, 155],
  short: 'تصنيف المعادن', title: 'استقصاء: تصنيف المعادن — ما الخواصُّ التي تساعدُ على تعرّفِها؟', page: 154,
  materials: ['مجموعة من المعادن', 'عدسات مكبّرة', 'سكّين', 'لوح الخدش (صفيحة خزفية بيضاء خشنة)', 'مقياس موهس', 'دليل الصخور والمعادن'],
  safety: 'أنتبهُ عندما أستعملُ السكّين، ولا أتذوّقُ أيَّ موادَّ تُستعمَلُ في المختبر.',
  hyp: {
    lead: 'تصادفُ أنواعًا من المعادنِ بألوانٍ جذّابة. أيُّ الخواصِّ تتوقّعُ أنّها أكثرُ فائدةً لتعرّفِ المعدن؟',
    q: 'أتوقّعُ أنّ أفضلَ ما يساعدُ على تعرّفِ المعدنِ هو …',
    opts: [{ k: 'a', t: 'مجموعةُ خواصّ مثل المخدشِ والقساوةِ والبريقِ معًا' }, { k: 'b', t: 'لونُه فقط' }],
    good: 'a'
  },
  overview: [[-4, 24, 40], [-4, 2, 2]],
  build() {
    objs.tray = new THREE.Mesh(new RoundedBoxGeometry(30, 0.4, 7, 2, 0.2), std({ color: 0xece8e0, roughness: 0.9 })); objs.tray.position.set(-5, 0.2, 0); objs.tray.receiveShadow = true; scene.add(objs.tray);
    objs.s = ORDER.map((k, i) => { const m = makeSample(k); m.position.set(SX(i), 1.3, 0); makeTag(AR2(i + 1), { w: 1.4, h: 1.2, pos: [SX(i), 0.45, 3.2], bg: '#24529e', fg: '#fff' }); return m; });
    objs.plate = makeStreakPlate(); objs.knife = makeKnife(); objs.coin = makeCoin();
    makeTag('لوح الخدش', { w: 3.6, h: 1, pos: [-4, 0.6, 13.3], bg: '#fff', fg: '#333' });
    objs.lens = makeMagnifier(); objs.lens.group.position.set(-12, 0.5, 12); scene.add(objs.lens.group);
    objs.board = makeBoard(34, 13, [-4, 0, -17]);
    drawTbl();
  },
  steps: [
    {
      title: 'إعدادُ جدولِ الملاحظات', text: 'أعملُ جدولًا مماثلًا للجدولِ ١ في دفترِ العلوم، لأدوّنَ فيه ملاحظاتي عن كلِّ عيّنة، ونتائجَ اختباراتِ القساوة، وترتيبَها حسبَ مقياسِ موهس.',
      hint: 'لوحة البيانات', cam: [[-4, 20, 12], [-4, 14, -17]], target: () => objs.board.group, async run() { drawTbl(); sfx('tap'); }
    },
    {
      title: 'ملاحظةُ العيّناتِ واختبارُها', text: 'أختبرُ كلَّ عيّنةٍ على حدة: ألاحظُ شكلَ البلّورة ولونَها وبريقَها بالعدسة، وأحكُّها على لوحِ الخدشِ لأرى لونَ مسحوقِها (المخدش)، وأحاولُ خدشَها بالظفرِ ثم بقطعةِ النقدِ النحاسيةِ ثم بالسكّين.',
      hint: 'العيّنة ١', cam: [[-6, 18, 30], [-6, 2, 4]], target: () => objs.s[0],
      async run() {
        for (let i = 0; i < 5; i++) {
          const k = ORDER[i], m = objs.s[i], M = MIN[k], p0 = m.position.clone();
          await carry(m, [-4, 2.5, 5], null, { h: 3, ms: 600 }); await tween(700, (t) => (m.rotation.y = p0.x + t * 3));
          await carry(m, [-1.5, 1.2, 9], null, { h: 1.5, ms: 400 }); await moveTo(m, [-6.5, 1.2, 9.6], 500); sfx('sand', 0.4); if (M.sc) objs.plate.userData.line(k, M.sc);
          const scratched = M.sKnife; await carry(objs.knife, [p0.x + 1, 2.2, 5], [0, 0, -0.3], { h: 2, ms: 400 }); sfx(scratched ? 'sand' : 'tap', 0.3); await carry(objs.knife, [5, 0.3, 11], [0, 0, 0], { h: 2, ms: 400 });
          await carry(m, p0, null, { h: 3, ms: 500 });
          filled[k] = { rank: '', name: '' }; drawTbl(k);
        }
        addNote('٢. الملاحظات', 'سُجّلت لكل عيّنة: شكل البلّورة، الانفصام أو المكسر، اللون، البريق، لون المخدش، ونتائج الخدش بالظفر والنقد والسكّين.');
      },
      q: [{ p: 'عيّنتان لهما بريقٌ فلزّيّ ومظهرٌ متشابه؛ أيُّ اختبارٍ يميّزُ بينهما بسهولة؟', o: ['لونُ المخدشِ على اللوح (بنّيّ محمرّ للهيماتيت، أسود مخضرّ للبيريت)', 'الوزنُ باليد', 'الرائحة'], a: 0, ex: 'لونُ المسحوقِ (المخدش) ثابتٌ للمعدنِ الواحد، وهو أوثقُ من لونِ العيّنةِ نفسِها.' }]
    },
    {
      title: 'الترتيبُ حسبَ القساوةِ (مقياس موهس)', text: 'أستخدمُ نتائجَ الخدش: الظفرُ (٢٫٥) ثم النقدُ النحاسي (٣٫٥) ثم السكّين (٥٫٥)، لأرتّبَ العيّناتِ من الألينِ إلى الأقسى، ثم أستعينُ بدليلِ المعادنِ لتعرّفِها.',
      hint: 'زر نفّذ', cam: [[-6, 18, 30], [-6, 2, 2]], target: () => objs.tray,
      async run() {
        const byH = MIN.map((m, k) => k).sort((a, b) => MIN[a].h - MIN[b].h);
        for (let r = 0; r < 5; r++) { const k = byH[r], i = ORDER.indexOf(k); await carry(objs.s[i], [SX(r), 1.3, -2.2], null, { h: 3, ms: 500 }); sfx('tap'); filled[k].rank = AR2(r + 1) + (MIN[k].h >= 6 ? ' (أقسى من السكّين)' : ''); filled[k].name = MIN[k].n; drawTbl(k); }
        addNote('٣. ترتيب القساوة', byH.map((k) => MIN[k].n).join(' < '));
      },
      q: [
        { p: 'عيّنةٌ خدشَها الظفر، فما الذي تستنتجُه عن قساوتِها؟', o: ['قساوتُها أقلُّ من ٢٫٥ على مقياسِ موهس', 'قساوتُها أكبرُ من ٥٫٥', 'لا يمكنُ معرفةُ ذلك'], a: 0, ex: 'الظفرُ قساوتُه نحو ٢٫٥، فإذا خدشَ المعدنَ فالمعدنُ ألينُ منه. التلكُ مثلًا قساوتُه ١.' },
        { p: 'أيُّ الخواصِّ كان تحديدُه أصعب؟', o: ['اللونُ وحدَه، لأنّ معادنَ مختلفةً قد تتشابهُ ألوانُها، والمعدنُ الواحدُ قد تختلفُ ألوانُه', 'لونُ المخدش', 'شكلُ البلّورةِ المكعّبيِّ للبيريت'], a: 0, ex: 'اللونُ يتأثّرُ بالشوائب؛ لذلك نعتمدُ على مجموعةِ خواصّ: المخدش، القساوة، البريق، الانفصام.' }
      ]
    }
  ],
  concl: '<p>يُعرَفُ المعدنُ بمجموعةٍ من <b>الخواصّ</b> لا بخاصيّةٍ واحدة: شكلِ البلّورة، والانفصامِ أو المكسر، والبريق، و<b>لونِ المخدش</b>، و<b>القساوة</b> على مقياسِ موهس. اللونُ وحدَه قد يكونُ مضلِّلًا، أمّا المخدشُ والقساوةُ فهما أكثرُ ثباتًا. وبمقارنةِ النتائجِ بدليلِ المعادن تعرّفنا: التلك، والكالسيت، والهيماتيت، والبيريت، والكوارتز.</p>',
  more: 'هل تستطيعُ تمييزَ المعادنِ في الميدانِ بعدَ هذه التجربة؟ ما الأدواتُ الصغيرةُ التي تحملُها معك في رحلةٍ جيولوجية؟'
});
