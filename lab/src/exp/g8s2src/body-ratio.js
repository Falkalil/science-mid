// ===== استقصاء من واقع الحياة: التغيّرُ في نسبةِ نموِّ أجزاءِ الجسم — الثاني المتوسط ف٢ · ص ٧٤–٧٥ =====
// بيانات توضيحية لثلاثة طلاب في الصف
const P = [{ n: 'الطالب ١', head: 55, arm: 68, h: 158 }, { n: 'الطالب ٢', head: 56, arm: 71, h: 164 }, { n: 'الطالب ٣', head: 54, arm: 64, h: 150 }];
function figure(x, h, col) {
  const g = new THREE.Group(); const k = h / 160 * 9; const m = std({ color: col, roughness: 0.6 }); const skin = std({ color: 0xe0ac86, roughness: 0.6 });
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.9, k * 0.42, 6, 12), m); body.position.y = k * 0.55; const head = new THREE.Mesh(new THREE.SphereGeometry(0.75, 20, 14), skin); head.position.y = k * 0.93;
  const legs = [-0.4, 0.4].map((x) => { const l = new THREE.Mesh(new THREE.CapsuleGeometry(0.35, k * 0.38, 4, 8), std({ color: 0x2c3e50 })); l.position.set(x, k * 0.22, 0); return l; });
  const arms = [-1.15, 1.15].map((x) => { const a = new THREE.Mesh(new THREE.CapsuleGeometry(0.25, k * 0.36, 4, 8), m); a.position.set(x, k * 0.55, 0); return a; });
  g.add(body, head, ...legs, ...arms); g.position.set(x, 0, -2); shadowAll(g); scene.add(g); return { g, top: k * 0.93 + 0.75, head };
}
function makeWall() { const w = new THREE.Mesh(new THREE.PlaneGeometry(26, 16), std({ color: 0xf3efe6, roughness: 0.9, map: canvasTex(256, 160, (c, w, h) => { c.fillStyle = '#f3efe6'; c.fillRect(0, 0, w, h); c.fillStyle = '#9aa7b3'; for (let i = 0; i <= 20; i++) { const y = h - i * h / 20; c.fillRect(0, y, i % 5 ? 10 : 24, 1.5); } }) })); w.position.set(0, 8, -4); scene.add(w); }
function makeMeasure() { const m = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.12, 8, 30), std({ color: 0xf1c40f, roughness: 0.5 })); m.visible = false; scene.add(m); return m; }
const rows = [];
function draw(extra) { objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'قياسات أجزاء الجسم', head: ['الشخص', 'محيط الرأس (سم)', 'طول الذراع (سم)', 'الطول (سم)', 'رأس ÷ طول', 'ذراع ÷ طول'], rows: rows.concat(extra || []), hl: rows.length - 1 })); }
startLab({
  grade: 'الثاني المتوسط', term: 'الثاني', bookPages: [74, 75],
  short: 'نسب نمو أجزاء الجسم', title: 'استقصاء: التغيّرُ في نسبةِ نموِّ أجزاءِ الجسم', page: 74,
  materials: ['شريط قياس', 'قلم رصاص', 'ورق رسم بياني', 'مسطرة'],
  safety: 'أقيسُ زميلي باحترام، ولا أعلّمُ على الحائطِ إلّا بقلمِ رصاصٍ يُمسح.',
  hyp: {
    lead: 'يختلفُ التناسبُ بين أجزاءِ الجسمِ عند الرضّعِ والأطفالِ والبالغين. أتوقّع:',
    q: 'أتوقّعُ أنّ نسبةَ محيطِ الرأسِ إلى الطولِ عند طلابِ الصفِّ …',
    opts: [{ k: 'a', t: 'متقاربةٌ (نحو ٠٫٣٥)، وتكونُ عند الرضيعِ أكبرَ بكثير' }, { k: 'b', t: 'تساوي نسبتَها عند الرضيعِ تمامًا' }],
    good: 'a'
  },
  overview: [[0, 12, 26], [0, 5, -2]],
  build() { makeWall(); objs.f = P.map((p, i) => figure(-7 + i * 7, p.h, [0x2e86de, 0x27ae60, 0xe67e22][i])); objs.tape = makeMeasure(); objs.board = makeBoard(24, 10, [24, 0, 0], { rotY: -0.7 }); },
  steps: [
    { title: 'قياسُ محيطِ الرأسِ وطولِ الذراعِ والطول', text: 'أقيسُ لكلِّ زميلٍ محيطَ رأسِه بشريطِ القياس، وطولَ ذراعِه من الكتفِ إلى نهايةِ الإصبعِ الأوسط، ثم أطلبُ إليه خلعَ حذائِه والوقوفَ إلى الحائطِ وأعلّمُ طولَه، وأدوّنُ القياسات.', hint: 'الطالب الأول', cam: [[0, 9, 18], [0, 5, -2]], target: () => objs.f[0].g,
      async run() { objs.tape.visible = true; for (let i = 0; i < 3; i++) { const f = objs.f[i]; const hp = f.head.getWorldPosition(V3(0, 0, 0)); objs.tape.position.copy(hp); objs.tape.rotation.x = Math.PI / 2; await tween(500, (t) => objs.tape.scale.setScalar(0.6 + 0.5 * t)); sfx('tap');
          const mark = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.08, 0.05), std({ color: 0x333 })); mark.position.set(f.g.position.x, f.top, -3.95); scene.add(mark); sfx('click'); const p = P[i]; rows.push([p.n, AR2(p.head), AR2(p.arm), AR2(p.h), AR2((p.head / p.h).toFixed(2)), AR2((p.arm / p.h).toFixed(2))]); draw(); await wait(300); }
        objs.tape.visible = false; addNote('١. القياسات', P.map((p) => `${p.n}: رأس ${AR2(p.head)}، ذراع ${AR2(p.arm)}، طول ${AR2(p.h)} سم`).join(' | ')); } },
    { title: 'حسابُ المعدّلاتِ والنسب', text: 'أحسبُ معدّلَ نسبةِ محيطِ الرأسِ إلى الطول، ومعدّلَ نسبةِ طولِ الذراعِ إلى الطول، وأقارنُها بنسبِ الرضيعِ والبالغ.', hint: 'لوحة البيانات', cam: [[6, 9, 20], [24, 6, 0]], target: () => objs.board.group,
      async run() { const ah = P.reduce((s, p) => s + p.head / p.h, 0) / 3, aa = P.reduce((s, p) => s + p.arm / p.h, 0) / 3; draw([['المعدّل', '', '', '', AR2(ah.toFixed(2)), AR2(aa.toFixed(2))], ['رضيع (للمقارنة)', '٣٥', '٢٢', '٥٠', '٠٫٧٠', '٠٫٤٤']]); sfx('clink'); addNote('٢. النسب', `معدّل رأس÷طول ≈ ${AR2(ah.toFixed(2))}، ذراع÷طول ≈ ${AR2(aa.toFixed(2))}؛ عند الرضيع رأس÷طول ≈ ٠٫٧٠.`); },
      q: [
        { p: 'لماذا تكونُ نسبةُ محيطِ الرأسِ إلى الطولِ عند الرضيعِ أكبرَ بكثير؟', o: ['لأنّ الرأسَ ينمو مبكّرًا بسرعة، وتنمو الأطرافُ والجذعُ أكثرَ في مراحلَ لاحقة', 'لأنّ رأسَ الرضيعِ لا ينمو', 'لأنّ الرضيعَ أطول'], a: 0, ex: 'أجزاءُ الجسمِ لا تنمو بالمعدّلِ نفسِه؛ فالنموُّ يتغيّرُ في كلِّ مرحلةٍ عمرية.' },
        { p: 'متى يبدأُ النموُّ السريعُ عادةً عند الإناثِ مقارنةً بالذكور؟', o: ['مبكّرًا عند الإناث (نحو ١١ سنة)، ويلحقُ بهنَّ الذكورُ بعد ١٣ سنة تقريبًا', 'في العمرِ نفسِه تمامًا', 'لا يحدثُ نموٌّ سريع'], a: 0, ex: 'لذلك قد تختلفُ قياساتُ الطلابِ والطالباتِ في المرحلةِ المتوسطة.' }
      ] }
  ],
  concl: '<p>قسنا محيطَ الرأسِ وطولَ الذراعِ والطول، ووجدنا أنّ <b>نسبةَ محيطِ الرأسِ إلى الطول</b> عند الطلابِ نحو ٠٫٣٥ و<b>نسبةَ الذراعِ إلى الطول</b> نحو ٠٫٤٣، بينما نسبةُ الرأسِ عند الرضيعِ نحو ٠٫٧٠. فأجزاءُ الجسمِ <b>لا تنمو بالمعدّلِ نفسِه</b>، ويتغيّرُ التناسبُ بينها في مراحلِ النموّ، ويختلفُ توقيتُ النموِّ السريعِ بين الذكورِ والإناث.</p>',
  more: 'ارسمْ مخطّطًا بيانيًّا بالأعمدةِ يقارنُ معدّلاتِ قياساتِ طلابِ صفّك بقياساتِ صفٍّ آخر.'
});
