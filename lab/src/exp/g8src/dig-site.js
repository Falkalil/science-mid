// ===== استقصاء من واقع الحياة: نمذجة موقع للتنقيب عن الآثار — الثاني المتوسط · ص ٣٠–٣١ =====
const BW = 24, BD = 16, BH = 7, N = 6, M = 4;     // الصندوق والشبكة (٦×٤ مربّعات)
const CX = (i) => -BW / 2 + BW / N * (i + 0.5), CZ = (j) => -BD / 2 + BD / M * (j + 0.5);
const ART = [
  { k: 'hearth', n: 'موقد طبخ', i: 1, j: 1, ic: '🔥' }, { k: 'pot', n: 'كسرة فخّار', i: 3, j: 2, ic: '🏺' }, { k: 'bone', n: 'عظم', i: 4, j: 0, ic: '🦴' },
  { k: 'wall', n: 'جدار واقٍ', i: 0, j: 3, ic: '🧱' }, { k: 'water', n: 'مصدر ماء', i: 5, j: 3, ic: '💧' }, { k: 'tool', n: 'أداة حجرية', i: 2, j: 0, ic: '🪨' }
];
function makeBox() {
  const g = glassBox(BW, BH, BD, 0.1); g.position.set(0, BH / 2 + 0.2, 0); scene.add(g);
  const base = new THREE.Mesh(new THREE.BoxGeometry(BW, 0.2, BD), std({ color: 0xd9c49a, roughness: 1 })); base.position.y = 0.1; scene.add(base); return g;
}
function artMesh(a) {
  const g = new THREE.Group();
  if (a.k === 'hearth') { for (let k = 0; k < 7; k++) { const s = new THREE.Mesh(rockGeo(k, 0.3, 2), std({ color: 0x7a7470, roughness: 0.9 })); const an = k / 7 * 6.28; s.position.set(Math.cos(an) * 1.1, 0.3, Math.sin(an) * 1.1); s.scale.setScalar(0.45); g.add(s); } const ash = new THREE.Mesh(new THREE.CircleGeometry(0.8, 20), std({ color: 0x2a2624, roughness: 1 })); ash.rotation.x = -Math.PI / 2; ash.position.y = 0.25; g.add(ash); }
  if (a.k === 'pot') { const m = new THREE.Mesh(new THREE.SphereGeometry(1.2, 20, 12, 0, 2, 0.6, 1.2), std({ color: 0xb5653a, roughness: 0.8, side: THREE.DoubleSide })); m.rotation.z = 1.4; m.position.y = 0.4; g.add(m); }
  if (a.k === 'bone') { const s = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 2.2, 6, 10), std({ color: 0xece2c8, roughness: 0.7 })); s.rotation.z = Math.PI / 2; s.position.y = 0.3; g.add(s); [-1.3, 1.3].forEach((x) => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 8), s.material); e.position.set(x, 0.3, 0); g.add(e); }); }
  if (a.k === 'wall') { for (let k = 0; k < 4; k++) { const b = new THREE.Mesh(new RoundedBoxGeometry(1, 0.6, 0.6, 1, 0.1), std({ color: 0xa8784a, roughness: 0.9 })); b.position.set(k - 1.5, 0.35 + (k % 2) * 0.6, 0); g.add(b); } }
  if (a.k === 'water') { const w = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.2, 24), std({ color: 0x5aa8d8, roughness: 0.05 })); w.position.y = 0.2; g.add(w); }
  if (a.k === 'tool') { const t = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.6, 5), std({ color: 0x55504a, roughness: 0.6 })); t.rotation.z = Math.PI / 2; t.position.y = 0.4; g.add(t); }
  g.position.set(CX(a.i), 0.2, CZ(a.j)); shadowAll(g); scene.add(g); g.visible = false; return g;
}
function drawMap(title, found, moved = -1) {
  objs.board.draw((c, W, H) => {
    c.fillStyle = '#24529e'; c.fillRect(0, 0, W, 50); c.fillStyle = '#fff'; c.font = '800 28px Tajawal'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(title, W / 2, 27);
    const x0 = 40, y0 = 70, gw = (W - 80) / N, gh = (H - 100) / M; c.fillStyle = '#f3e7cc'; c.fillRect(x0, y0, gw * N, gh * M); c.strokeStyle = '#8a6a3e'; c.lineWidth = 2;
    for (let i = 0; i <= N; i++) { c.beginPath(); c.moveTo(x0 + i * gw, y0); c.lineTo(x0 + i * gw, y0 + gh * M); c.stroke(); } for (let j = 0; j <= M; j++) { c.beginPath(); c.moveTo(x0, y0 + j * gh); c.lineTo(x0 + gw * N, y0 + j * gh); c.stroke(); }
    c.font = '700 18px Tajawal'; c.fillStyle = '#6a4a2a'; for (let i = 0; i < N; i++) c.fillText('ABCDEF'[i], x0 + gw * (i + 0.5), y0 - 10); for (let j = 0; j < M; j++) c.fillText(String(j + 1), x0 - 18, y0 + gh * (j + 0.5));
    ART.forEach((a, k) => { if (found && !found[k]) return; const ox = k === moved ? 0.35 : 0; const x = x0 + gw * (a.i + 0.5 + ox), y = y0 + gh * (a.j + 0.5); c.font = '44px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif'; c.fillText(a.ic, x, y - 8); c.font = '800 17px Tajawal'; c.fillStyle = k === moved ? '#c0392b' : '#22303f'; c.fillText(a.n, x, y + 30); c.fillStyle = '#6a4a2a'; });
  });
}
let sand = [];
startLab({
  grade: 'الثاني المتوسط', term: 'الأول', bookPages: [30, 31],
  short: 'نمذجة موقع تنقيب', title: 'استقصاء: نمذجة موقع للتنقيب عن الآثار', page: 30,
  materials: ['عيدان خشبية', 'تكاشات أسنان', 'مجارف بلاستيكية', 'فراشي ألوان صغيرة', 'أحجار صغيرة', 'قطع من مناديل ورقية سوداء', 'قوالب بناء (ليجو)', 'صندوق بلاستيكي شفّاف', 'مسطرة وقلم رصاص وورقة', 'رمل'],
  safety: 'ألبسُ النظّارةَ الواقية، وأحذرُ من وصولِ الرملِ إلى عينيّ، وأغسلُ يديّ بعدَ العمل.',
  hyp: {
    lead: 'سنصمّمُ موقعًا أثريًّا مصغّرًا، ونغطّيه بالرمل، ثم تنقّبُ عنه مجموعةٌ أخرى. أتوقّع:',
    q: 'عند التنقيبِ ببطءٍ وتسجيلِ المواقعِ على الشبكة، فإنّ الخريطةَ الجديدةَ …',
    opts: [{ k: 'a', t: 'ستطابقُ الخريطةَ الأصليةَ إلى حدٍّ كبير' }, { k: 'b', t: 'لن تشبهَ الخريطةَ الأصليةَ أبدًا' }],
    good: 'a'
  },
  overview: [[0, 30, 34], [0, 1, 1]],
  build() {
    objs.box = makeBox(); objs.arts = ART.map(artMesh);
    const sm = std({ color: 0xe1c78f, roughness: 1, map: canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#e1c78f'; c.fillRect(0, 0, w, h); noise(c, w, h, 6000, '#b89a62', 0.1, 0.35, 1, 2); noise(c, w, h, 3000, '#f6e6bf', 0.1, 0.35, 1, 2); }) });
    for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const s = new THREE.Mesh(new THREE.BoxGeometry(BW / N - 0.02, 1, BD / M - 0.02), sm); s.geometry.translate(0, 0.5, 0); s.position.set(CX(i), 0.2, CZ(j)); s.scale.y = 0.001; s.receiveShadow = true; s.visible = false; scene.add(s); sand.push(s); }
    objs.grid = new THREE.Group(); const lm = new THREE.LineBasicMaterial({ color: 0xffffff }); for (let i = 0; i <= N; i++) objs.grid.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([V3(-BW / 2 + i * BW / N, 4.3, -BD / 2), V3(-BW / 2 + i * BW / N, 4.3, BD / 2)]), lm)); for (let j = 0; j <= M; j++) objs.grid.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([V3(-BW / 2, 4.3, -BD / 2 + j * BD / M), V3(BW / 2, 4.3, -BD / 2 + j * BD / M)]), lm)); objs.grid.visible = false; scene.add(objs.grid);
    objs.brush = new THREE.Group(); const st = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 5, 10), std({ color: 0xf2c230, roughness: 0.5 })); const hb = new THREE.Mesh(new THREE.ConeGeometry(0.4, 1.3, 12), std({ color: 0x222, roughness: 0.9 })); hb.position.y = -3; hb.rotation.x = Math.PI; objs.brush.add(st, hb); objs.brush.position.set(16, 2.5, 8); objs.brush.rotation.z = 0.4; shadowAll(objs.brush); scene.add(objs.brush);
    objs.bag = new THREE.Mesh(new RoundedBoxGeometry(5, 4, 3, 3, 0.8), std({ color: 0xd7c5a0, roughness: 0.95 })); objs.bag.position.set(-17, 2, 8); shadowAll(objs.bag); scene.add(objs.bag);
    objs.board = makeBoard(26, 15, [0, 0, -18]);
  },
  steps: [
    {
      title: 'تصميمُ موقعٍ عاشَ فيه أناسٌ يومًا ما', text: 'أصمّمُ موقعًا في الصندوقِ البلاستيكيّ الشفّاف، وأضعُ فيه موادَّ من صنعِ الإنسان: موقدًا للطبخ، وكسرةَ فخّار، وعظمًا، وجدارًا واقيًا، ومصدرَ ماء، وأداةً حجرية.',
      hint: 'الصندوق', cam: [[0, 22, 26], [0, 1, 0]], target: () => objs.box,
      async run() { for (const m of objs.arts) { m.visible = true; const y = m.position.y; m.position.y = 8; await moveTo(m, [m.position.x, y, m.position.z], 450); sfx('tap'); } addNote('١. تصميم الموقع', 'موقد، فخّار، عظم، جدار، مصدر ماء، أداة حجرية.'); }
    },
    {
      title: 'رسمُ خريطةٍ للموقع بمقياسِ رسم', text: 'أشدُّ شبكةً من الخيوطِ فوقَ الصندوق (٦ × ٤ مربّعات، كلُّ مربّعٍ ٤ سم)، ثم أرسمُ خريطةً للموقعِ بمقياسِ رسمٍ يُظهرُ موقعَ كلِّ قطعةٍ في الشبكة.',
      hint: 'لوحة البيانات', cam: [[0, 21, 12], [0, 16, -18]], target: () => objs.board.group,
      async run() { objs.grid.visible = true; sfx('tap'); drawMap('خريطة الموقع الأصلية (مجموعتنا)', null); addNote('٢. الخريطة', 'رُسمت خريطة بمقياس رسم توضّح موقع كل قطعة في مربّعات الشبكة.'); },
      q: [{ p: 'لماذا نرسمُ الخريطةَ بمقياسِ رسمٍ ثابت؟', o: ['لتبقى النسبُ بين المسافاتِ في الموقعِ والخريطةِ صحيحة', 'لتصبحَ الخريطةُ ملوّنة', 'لا حاجةَ لذلك'], a: 0, ex: 'مقياسُ الرسمِ يجعلُ كلَّ ١ سم على الخريطةِ يمثّلُ مسافةً ثابتةً في الموقع.' }]
    },
    {
      title: 'تغطيةُ الموقعِ بالرملِ وتبادلُه', text: 'أغطّي موقعي بالرمل، بحيث يمكنُ لمجموعةٍ أخرى من صفّي أن تقومَ بالتنقيبِ عنه، ونتبادلُ النماذجَ مع المجموعةِ الأخرى.',
      hint: 'كيس الرمل', cam: [[0, 22, 28], [0, 1, 0]], target: () => objs.bag,
      async run() { objs.grid.visible = false; await carry(objs.bag, [0, 9, 0], [0, 0, 1.2], { h: 4, ms: 900 }); sfx('sand', 2.2); sand.forEach((s) => (s.visible = true)); await tween(2200, (t) => sand.forEach((s) => (s.scale.y = Math.max(0.001, t * 4.6)))); await carry(objs.bag, [-17, 2, 8], [0, 0, 0], { h: 4, ms: 800 }); objs.board.draw((c, W, H) => { c.fillStyle = '#9aa7b3'; c.font = '800 34px Tajawal'; c.textAlign = 'center'; c.fillText('الخريطة الأصلية محفوظة لدى المجموعة الأولى', W / 2, H / 2); }); }
    },
    {
      title: 'التنقيبُ البطيءُ مربّعًا مربّعًا', text: 'أستخدمُ فراشي الألوانِ والمجارفَ وأبدأُ عمليةَ الكشفِ البطيءِ للموقعِ مربّعًا بعد مربّع، وأحدّدُ بدقّةٍ مواقعَ الأدواتِ التي أكتشفُها، وأرسمُ خريطةً بمقياسِ الرسمِ نفسِه.',
      hint: 'الفرشاة', cam: [[0, 22, 24], [0, 1, 0]], target: () => objs.brush,
      async run() {
        objs.grid.visible = true; const found = ART.map(() => false);
        for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) {
          const s = sand[i * M + j]; await moveTo(objs.brush, [CX(i) + 1, 7, CZ(j)], 160); sfx('sand', 0.2);
          await tween(260, (t) => (s.scale.y = Math.max(0.001, 4.6 * (1 - t)))); s.visible = false;
          const k = ART.findIndex((a) => a.i === i && a.j === j); if (k >= 0) { found[k] = true; drawMap('خريطة التنقيب (المجموعة الأخرى)', found, 1); sfx('clink'); await wait(250); }
        }
        await moveTo(objs.brush, [16, 2.5, 8], 500);
        addNote('٤. التنقيب', 'اكتُشفت القطع الست، ورُسمت خريطة جديدة. سُجّلت كسرة الفخّار في موقع مختلف قليلًا لأنها انزاحت عند التجريف.');
      },
      q: [{ p: 'سُجّلت كسرةُ الفخّارِ في موقعٍ مختلفٍ قليلًا عن الخريطةِ الأصلية. ما السببُ المحتمل؟', o: ['انزاحت بأداةِ التنقيبِ فأثّرت عمليةُ التنقيبِ في الموقع', 'الفخّارُ يتحرّكُ وحدَه', 'الخريطةُ الأصليةُ خاطئةٌ دائمًا'], a: 0, ex: 'أدواتُ التنقيبِ قد تُزيحُ القطعَ أو تكسرُها؛ لذلك يعملُ العلماءُ ببطءٍ ويوثّقونَ كلَّ قطعةٍ في مكانِها قبلَ رفعِها.' }]
    },
    {
      title: 'مقارنةُ الخريطتين', text: 'أقارنُ بين الخريطةِ التي أعددتُها في أثناءِ التنقيب، والخريطةِ التي أعدّتها المجموعةُ الأولى قبلَ التغطية: فيمَ تتشابهان؟ وفيمَ تختلفان؟',
      hint: 'لوحة البيانات', cam: [[0, 21, 12], [0, 16, -18]], target: () => objs.board.group,
      async run() {
        objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'مقارنة الخريطتين', head: ['القطعة', 'الخريطة الأصلية', 'خريطة التنقيب', 'تطابق؟'], rows: ART.map((a, k) => [a.n, 'ABCDEF'[a.i] + AR2(a.j + 1), k === 1 ? 'ABCDEF'[a.i] + AR2(a.j + 1) + ' (منزاحة)' : 'ABCDEF'[a.i] + AR2(a.j + 1), k === 1 ? 'تقريبًا' : '✔']), hl: 1 }));
        addNote('٥. المقارنة', 'تطابقت الخريطتان في ٥ قطع، واختلف موقع كسرة الفخّار قليلًا.');
      },
      q: [
        { p: 'كيف تساعدُ الخرائطُ العلماءَ بعدَ التنقيبِ عن المواقع؟', o: ['تحفظُ مواقعَ القطعِ وعلاقاتِها بعد نقلِها فيمكنُ دراستُها لاحقًا', 'تزيدُ عددَ القطع', 'تحدّدُ سعرَ الآثار'], a: 0, ex: 'بعد رفعِ القطعِ يتغيّرُ الموقعُ للأبد، والخريطةُ هي السجلُّ الدائمُ لترتيبِه الأصليّ.' },
        { p: 'ما الشيءُ الآخرُ الذي يدرسُه العلماءُ باستخدامِ النماذج؟', o: ['النظامُ الشمسيُّ أو تركيبُ الذرّةِ أو جسمُ الإنسان', 'لا يستخدمُ العلماءُ النماذجَ إلّا في الآثار', 'الطقسُ اليوميُّ فقط بالنظر'], a: 0, ex: 'النماذجُ تمثّلُ أشياءَ كبيرةً جدًّا أو صغيرةً جدًّا يصعبُ ملاحظتُها مباشرة.' }
      ]
    }
  ],
  concl: '<p>استخدمنا <b>نموذجًا</b> مصغّرًا لموقعٍ أثريّ. التنقيبُ البطيءُ مربّعًا بعد مربّع، ورسمُ <b>الخرائطِ بمقياسِ رسم</b> وفقَ <b>شبكة</b>، يحفظُ مواقعَ القطعِ وعلاقاتِها. وقد تؤثّرُ أدواتُ التنقيبِ في الموقع (كإزاحةِ الفخّار)، لذلك يحتاجُ عالمُ الآثارِ إلى الصبرِ والدقّةِ والتوثيقِ قبلَ رفعِ أيِّ قطعة.</p>',
  more: 'اعملْ نسخةً مكبّرةً للخريطةِ التي أعددتَها في أثناءِ التنقيب، واعرضْها على ملصقٍ كما يفعلُ العلماء.'
});
