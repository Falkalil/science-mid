// ===== التجربة الاستهلالية: عمل نموذج لباطن الأرض — الأول المتوسط · ص ١٦١ =====
const RE = 4.2;                                   // نصف قطر النموذج
const LAY = [   // من المركز إلى السطح (الأنصاف الحقيقية بالكيلومتر)
  { n: 'اللب الداخلي', col: '#f2c230', r: 1220, th: '١٢٢٠ كم (نصف قطر)', st: 'صلب' },
  { n: 'اللب الخارجي', col: '#e8742c', r: 3480, th: 'نحو ٢٢٦٠ كم', st: 'سائل' },
  { n: 'الستار (الوشاح)', col: '#b8332b', r: 6340, th: 'نحو ٢٨٦٠ كم', st: 'صلب لدن' },
  { n: 'القشرة', col: '#3d8b4f', r: 6371, th: '٥–٧٠ كم', st: 'صلبة' }
];
const rad = (i) => i === 3 ? RE : Math.min(RE - 0.18, RE * LAY[i].r / 6371);   // القشرة مضخّمة قليلًا لتظهر

function lump(col, pos) { const m = new THREE.Mesh(lumpGeo(1, 0.18, pos[0], 32), clayMat(col)); m.scale.set(1.8, 1.1, 1.4); m.position.set(...pos); m.castShadow = m.receiveShadow = true; scene.add(m); blob(m, 2.2, 0.4, true); return m; }

function ringTex() {
  return canvasTex(1024, 1024, (c, w, h) => {
    c.fillStyle = 'rgba(0,0,0,0)'; c.clearRect(0, 0, w, h);
    for (let i = 3; i >= 0; i--) { const r = rad(i) / RE * w / 2; c.fillStyle = LAY[i].col; c.beginPath(); c.arc(w / 2, h / 2, r, 0, 7); c.fill(); noise(c, w, h, 0, '#000', 0, 0); }
    // تشقّقات وآثار السكّين لواقعية الطين
    c.globalAlpha = 0.08; c.strokeStyle = '#000'; c.lineWidth = 2; for (let i = 0; i < 40; i++) { c.beginPath(); const y = R(0, h); c.moveTo(0, y); c.lineTo(w, y + R(-10, 10)); c.stroke(); } c.globalAlpha = 1;
  });
}

function makeHalf(sign) {
  const g = new THREE.Group();
  const shell = new THREE.Mesh(new THREE.SphereGeometry(RE, 64, 40, 0, Math.PI), clayMat(LAY[3].col)); shell.rotation.y = sign > 0 ? -Math.PI / 2 : Math.PI / 2; g.add(shell);
  const face = new THREE.Mesh(new THREE.CircleGeometry(RE, 96), new THREE.MeshStandardMaterial({ map: ringTex(), roughness: 0.75, transparent: true })); face.rotation.y = sign > 0 ? Math.PI / 2 : -Math.PI / 2; g.add(face);
  shadowAll(g); g.visible = false; scene.add(g); return g;
}

function makePlasticKnife() {
  const g = new THREE.Group(); const m = std({ color: 0xf4f4f4, roughness: 0.4 });
  const bl = new THREE.Mesh(new RoundedBoxGeometry(5.5, 0.12, 1.1, 1, 0.05), m); bl.position.x = 2.75;
  const hd = new THREE.Mesh(new RoundedBoxGeometry(4, 0.4, 0.9, 2, 0.18), m); hd.position.x = -2;
  g.add(bl, hd); g.position.set(12, 0.25, 12); shadowAll(g); scene.add(g); return g;
}

const balls = [];
async function wrap(i, lumpObj) {
  await carry(lumpObj, [0, RE + 2.5, 2], null, { h: 4, ms: 800 });
  await tween(500, (t) => { lumpObj.scale.multiplyScalar(0.97); lumpObj.position.y -= 0.03; });
  lumpObj.visible = false;
  const b = new THREE.Mesh(new THREE.SphereGeometry(rad(i), 64, 40), clayMat(LAY[i].col)); b.position.set(0, RE + 0.3, 2); b.scale.setScalar(0.01); b.castShadow = true; scene.add(b); balls.push(b);
  sfx('foil', 0.6); await tween(1000, (t) => { b.scale.setScalar(Math.max(0.01, t)); b.rotation.y = t * 4; b.rotation.x = t * 2; }, easeOut);
  balls.forEach((o) => o !== b && (o.visible = false));
}

function drawDiagram() {
  objs.board.draw((c, W, H) => {
    c.direction = 'rtl'; const cx = W * 0.27, cy = H * 0.53, R0 = H * 0.4;
    for (let i = 3; i >= 0; i--) { const r = (i === 3 ? 1 : Math.min(0.96, LAY[i].r / 6371)) * R0; c.fillStyle = LAY[i].col; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.fill(); }
    c.strokeStyle = '#222'; c.lineWidth = 2; c.font = '800 24px Tajawal'; c.fillStyle = '#1b2b45'; c.textAlign = 'left';
    LAY.forEach((L, i) => { const r = (i === 3 ? 1 : Math.min(0.96, L.r / 6371)) * R0 - (i === 3 ? 3 : 12); const a = -0.2 - i * 0.32; const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; const tx = W * 0.56, ty = 90 + (3 - i) * 0; c.beginPath(); c.moveTo(x, y); c.lineTo(W * 0.52, H * 0.18 + (3 - i) * H * 0.2); c.stroke(); });
    c.textAlign = 'right';
    LAY.slice().reverse().forEach((L, j) => { const y = H * 0.18 + j * H * 0.2; c.fillStyle = L.col; c.fillRect(W - 50, y - 16, 30, 30); c.fillStyle = '#1b2b45'; c.font = '800 28px Tajawal'; c.fillText(L.n, W - 64, y - 4); c.font = '700 21px Tajawal'; c.fillStyle = '#4a5a6e'; c.fillText(`السُّمك: ${L.th} · ${L.st}`, W - 64, y + 24); });
  });
}

startLab({
  grade: 'الأول المتوسط', term: 'الأول',
  short: 'نموذج باطن الأرض', title: 'عمل نموذج لباطن الأرض', page: 161,
  materials: ['أربع قطع من طين التشكيل بألوان مختلفة', 'سكّين بلاستيكية'],
  safety: 'أستخدمُ السكّينَ البلاستيكيةَ بحذر، وأغسلُ يديّ بعد التعاملِ مع الطين.',
  hyp: {
    lead: 'يزيدُ عمقُ مركزِ الأرضِ على ٦٠٠٠ كم. أتوقّعُ عند قطعِ النموذجِ نصفين أنّ …',
    q: 'أتوقّعُ أنّ أسمكَ طبقاتِ الأرضِ هي …',
    opts: [{ k: 'a', t: 'الستار (الوشاح)' }, { k: 'b', t: 'القشرة' }],
    good: 'a'
  },
  overview: [[0, 20, 34], [0, 4, 2]],
  build() {
    objs.lumps = LAY.map((L, i) => lump(L.col, [-13 + i * 4.6, 1.1, 11]));
    LAY.forEach((L, i) => makeTag(L.n, { w: 4.2, h: 1.1, pos: [-13 + i * 4.6, 0.3, 14], bg: L.col, fg: '#fff' }));
    objs.mat = new THREE.Mesh(new RoundedBoxGeometry(16, 0.3, 12, 2, 0.12), std({ color: 0xe9e4da, roughness: 0.9 })); objs.mat.position.set(0, 0.15, 2); objs.mat.receiveShadow = true; scene.add(objs.mat);
    objs.knife = makePlasticKnife();
    objs.hA = makeHalf(1); objs.hB = makeHalf(-1);
    objs.board = makeBoard(24, 12, [18, 0, -12], { rotY: -0.45 });
  },
  steps: [
    {
      title: 'الحصولُ على أربعِ قطعِ طين', text: 'أحصلُ على أربعِ قطعٍ من الطينِ بألوانٍ مختلفة؛ كلُّ لونٍ يمثّلُ طبقةً من طبقاتِ الأرض.',
      hint: 'قطع الطين', cam: [[-4, 12, 26], [-6, 1, 11]], target: () => objs.lumps[1],
      async run() { for (const l of objs.lumps) { await tween(350, (t) => (l.position.y = 1.1 + Math.sin(t * Math.PI) * 1.2)); sfx('tap'); } addNote('١. المواد', 'أربع قطع طين: أصفر (اللب الداخلي)، برتقالي (اللب الخارجي)، أحمر (الستار)، أخضر (القشرة).'); }
    },
    {
      title: 'صنعُ اللبِّ الداخلي', text: 'أصنعُ كرةً صغيرةً من القطعةِ الصفراء، وهي تمثّلُ اللبَّ الداخلي.',
      hint: 'الطين الأصفر', cam: [[0, 12, 22], [0, 4, 2]], target: () => objs.lumps[0],
      async run() { await wrap(0, objs.lumps[0]); addNote('٢. اللب الداخلي', 'كرة صغيرة في المركز.'); }
    },
    {
      title: 'تغليفُ الكرةِ باللبِّ الخارجي', text: 'أغلّفُ الكرةَ الأولى بغلافٍ طينيٍّ من القطعةِ البرتقالية ليمثّلَ اللبَّ الخارجي.',
      hint: 'الطين البرتقالي', cam: [[0, 12, 22], [0, 4, 2]], target: () => objs.lumps[1],
      async run() { await wrap(1, objs.lumps[1]); addNote('٣. اللب الخارجي', 'غلاف حول اللب الداخلي.'); }
    },
    {
      title: 'الستارُ ثم القشرة', text: 'أكرّرُ ذلك بالقطعةِ الحمراءِ لتمثّلَ الستار (الوشاح)، ثم أغلّفُ النموذجَ بطبقةٍ رقيقةٍ من القطعةِ الخضراءِ تمثّلُ القشرة.',
      hint: 'الطين الأحمر', cam: [[0, 12, 22], [0, 4, 2]], target: () => objs.lumps[2],
      async run() { await wrap(2, objs.lumps[2]); await wait(300); await wrap(3, objs.lumps[3]); addNote('٤. الستار والقشرة', 'الستار طبقة سميكة، والقشرة غلاف رقيق جدًّا على السطح.'); },
      q: [{ p: 'لماذا كانت طبقةُ القشرةِ أرقَّ الطبقاتِ في النموذج؟', o: ['لأنّ القشرةَ أرقُّ طبقاتِ الأرضِ فعلًا مقارنةً بنصفِ قطرِها', 'لأنّ الطينَ الأخضرَ نفد', 'لأنّ القشرةَ أسمكُ الطبقات'], a: 0, ex: 'سُمكُ القشرةِ بين ٥ و٧٠ كم فقط، بينما يزيدُ نصفُ قطرِ الأرضِ على ٦٣٠٠ كم.' }]
    },
    {
      title: 'قطعُ النموذجِ نصفين', text: 'أستخدمُ السكّينَ البلاستيكيةَ لقطعِ كرةِ الطينِ نصفين، وأتأمّلُ المقطع.',
      hint: 'السكّين البلاستيكية', cam: [[2, 14, 22], [0, 4, 1]], target: () => objs.knife,
      async run() {
        await carry(objs.knife, [-3, RE * 2 + 1.5, 2], [0, Math.PI / 2, Math.PI / 2], { h: 3, ms: 900 });
        sfx('sand', 1.2); await moveTo(objs.knife, [-3, 0.6, 2], 1300);
        await carry(objs.knife, [12, 0.25, 12], [0, 0, 0], { h: 3, ms: 700 });
        const y = RE + 0.3; balls.forEach((b) => (b.visible = false));
        [objs.hA, objs.hB].forEach((h) => { h.visible = true; h.position.set(0, y, 2); });
        await tween(1200, (t) => { objs.hA.position.x = -0.1 - t * 2.4; objs.hB.position.x = 0.1 + t * 2.4; objs.hA.rotation.y = -t * 0.9; objs.hB.rotation.y = t * 0.9; }, easeOut);
        drawDiagram(); sfx('clink');
        addNote('٥. المقطع', 'أربع حلقات متداخلة: اللب الداخلي في المركز، ثم اللب الخارجي، ثم الستار (أسمكها)، ثم القشرة الرقيقة جدًّا.');
      },
      q: [
        { p: 'أيُّ الطبقاتِ تقعُ في مركزِ الأرض؟', o: ['اللبُّ الداخلي', 'الستار', 'القشرة'], a: 0, ex: 'اللبُّ الداخليُّ كرةٌ صلبةٌ في المركز، يحيطُ بها اللبُّ الخارجيُّ السائل.' },
        { p: 'أيُّ الطبقاتِ أسمك؟', o: ['الستار (الوشاح)', 'القشرة', 'اللبُّ الداخلي'], a: 0, ex: 'يبلغُ سُمكُ الستارِ نحو ٢٨٦٠ كم، وهو أسمكُ طبقاتِ الأرض.' }
      ]
    }
  ],
  concl: '<p>تتكوّنُ الأرضُ من <b>أربعِ طبقات</b>: <b>القشرة</b> الرقيقةُ على السطح، ثم <b>الستار</b> وهو أسمكُ الطبقات، ثم <b>اللبُّ الخارجيُّ</b> السائل، ثم <b>اللبُّ الداخليُّ</b> الصلبُ في المركز. والنموذجُ يساعدُنا على تخيّلِ ما لا نستطيعُ رؤيتَه مباشرةً.</p>',
  more: 'ارسمْ صورةً تمثّلُ النموذجَ الذي عملتَه، واكتبْ على كلِّ طبقةٍ اسمَها. كيف عرفَ العلماءُ طبقاتِ الأرضِ دونَ الحفرِ إليها؟ (ابحثْ عن الموجاتِ الزلزالية).'
});
