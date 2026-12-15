// ===== التجربة الاستهلالية: لاحظ كيف تسرّع الجاذبية الأجسام — العلوم · الأول المتوسط · ص ١٧ =====
const H0 = 24;            // ارتفاع الإفلات (وحدات المشهد ≈ ١ م)
const TF = 0.45;          // زمن السقوط الحقيقي من ١ م تقريبًا (ث)

function pencilAt(x, z) { const p = makePencil(0xf2c230, 9); p.rotation.z = Math.PI / 2; p.position.set(x, 0.24, z); scene.add(p); blob(p, 2.2, 0.3, true); return p; }

function makePole() {
  const g = new THREE.Group();
  const tex = canvasTex(128, 2048, (c, w, h) => {
    c.fillStyle = '#fdfdf8'; c.fillRect(0, 0, w, h);
    for (let i = 0; i <= 100; i++) { const y = h - 20 - i * (h - 40) / 100; const L = i % 10 === 0 ? 70 : i % 5 === 0 ? 46 : 26; c.fillStyle = i % 10 === 0 ? '#c0392b' : '#222'; c.fillRect(0, y - 2, L, 4);
      if (i % 10 === 0) { c.font = 'bold 30px sans-serif'; c.fillText(String(i), 74, y + 10); } }
  });
  const bar = new THREE.Mesh(new THREE.BoxGeometry(1.4, H0 + 1, 0.4), [0, 1, 2, 3, 4, 5].map((i) => i === 4 ? new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5 }) : new THREE.MeshStandardMaterial({ color: 0xeeeeea, roughness: 0.5 })));
  bar.position.y = (H0 + 1) / 2;
  const base = new THREE.Mesh(new RoundedBoxGeometry(5, 0.8, 4, 2, 0.2), blackPlastic); base.position.y = 0.4;
  g.add(bar, base); g.position.set(-9, 0, -2); shadowAll(g); scene.add(g); blob(g, 3, 0.4, false);
  return g;
}

// لوح هبوط (سجّادة) يُسمع عليه صوت الارتطام
function makeMat() {
  const tex = canvasTex(512, 256, (c, w, h) => { c.fillStyle = '#2d4a6b'; c.fillRect(0, 0, w, h); noise(c, w, h, 9000, '#ffffff', 0.03, 0.08, 1, 2); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 4; c.setLineDash([16, 12]); c.beginPath(); c.moveTo(w / 2, 10); c.lineTo(w / 2, h - 10); c.stroke(); });
  const m = new THREE.Mesh(new RoundedBoxGeometry(22, 0.3, 10, 2, 0.12), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 }));
  m.position.set(3, 0.15, 0); m.receiveShadow = true; scene.add(m); return m;
}

// صور متتابعة (ومضات) لتوضيح تسارع السقوط
const ghosts = [];
function ghostTrail(src, zs) {
  ghosts.forEach((g) => scene.remove(g)); ghosts.length = 0;
  const n = 7;
  for (let i = 0; i < n; i++) {
    const t = TF * i / (n - 1), y = H0 - (H0 - 0.6) * Math.pow(t / TF, 2);
    zs.forEach((z) => {
      const g = src.clone(true); g.traverse((o) => { if (o.material) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = 0.28; o.castShadow = false; } });
      g.position.set(src.position.x, y, z); scene.add(g); ghosts.push(g);
    });
  }
}

function drawResults(rows, hl) {
  objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'زمن السقوط من ارتفاع ١ م', head: ['الجسم', 'الكتلة', 'زمن السقوط (ث)', 'يصل إلى الأرض'], rows, hl }));
}

let bundle30 = null;
async function drop(items, label) {
  // رفع الأجسام إلى الارتفاع نفسه
  await Promise.all(items.map((o) => moveTo(o, [o.position.x, H0, o.position.z], 900)));
  objs.watch.set(0, label); await wait(450); sfx('click');
  FF(true); ffSet(0, 'حركة بطيئة ×٨');
  const y0 = items.map((o) => o.position.y);
  await tween(TF * 8 * 1000, (k) => {
    const t = k * TF; items.forEach((o, i) => { o.position.y = y0[i] - (y0[i] - 0.6) * Math.pow(t / TF, 2); o.rotation.x = 0.06 * Math.sin(k * 9 + i); });
    objs.watch.scr.write('0.' + String(Math.round(t * 100)).padStart(2, '0'), label); ffSet(k, 'حركة بطيئة ×٨');
  }, lin);
  sfx('tap'); setTimeout(() => sfx('tap'), 25); FF(false);
  objs.watch.scr.write('0.45', 's');
}

startLab({
  grade: 'الأول المتوسط', term: 'الأول',
  short: 'الجاذبية وسقوط الأجسام', title: 'لاحظ كيف تسرّع الجاذبية الأجسام', page: 17,
  materials: ['ثلاثة أقلام متماثلة غير مبريّة', 'خيط للربط', 'مسطرة طولها ١ م', 'ساعة إيقاف', 'لوح هبوط'],
  safety: 'أُسقطُ الأقلامَ فوق لوحِ الهبوطِ بعيدًا عن زملائي، ولا أرميها نحو أحد.',
  hyp: {
    lead: 'الجاذبيةُ تسحبُ الأجسامَ نحوَ الأرض. إذا أسقطتُ قلمًا منفردًا وقلمينِ مربوطينِ معًا من الارتفاعِ نفسِه، فماذا تتوقّع؟',
    q: 'إذا أُسقط القلمُ المنفردُ والقلمانِ المربوطانِ من الارتفاعِ نفسِه فإنّهما …',
    opts: [{ k: 'a', t: 'يصلانِ إلى الأرضِ معًا تقريبًا' }, { k: 'b', t: 'يصلُ القلمانِ المربوطانِ أوّلًا لأنّهما أثقل' }],
    good: 'a'
  },
  overview: [[4, 22, 50], [1, 9, 0]],
  build() {
    objs.mat = makeMat();
    objs.pole = makePole();
    objs.p1 = pencilAt(3, 8); objs.p2 = pencilAt(3, 9.6); objs.p3 = pencilAt(3, 11.2);
    objs.watch = makeStopwatch([15, 0, 9]);
    objs.board = makeBoard(24, 12, [20, 0, -16], { rotY: -0.35 });
    objs.str = makeString(0xf4efe2); objs.str.visible = false;
    objs.knot = new THREE.Group();
    [-2, 2].forEach((dx) => { const k = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.09, 8, 20), std({ color: 0xf4efe2, roughness: 0.9 })); k.rotation.y = 0; k.position.x = dx; objs.knot.add(k); });
    objs.knot.visible = false; scene.add(objs.knot);
  },
  steps: [
    {
      title: 'أخذُ ثلاثةِ أقلامٍ متماثلة', text: 'آخذُ ثلاثةَ أقلامٍ متماثلةٍ غيرِ مبريّة: لها الطولُ نفسُه والشكلُ نفسُه والكتلةُ نفسُها تقريبًا. أضعُها أمامي على لوحِ الهبوط.',
      hint: 'الأقلام', cam: [[3, 14, 30], [3, 1, 6]], target: () => objs.p2,
      async run() {
        await carry(objs.p1, [3, 0.54, -3], [0, 0, Math.PI / 2], { h: 3, ms: 900 }); sfx('tap');
        await carry(objs.p2, [3, 0.54, 3.6], [0, 0, Math.PI / 2], { h: 3, ms: 900 }); sfx('tap');
        await carry(objs.p3, [3, 0.54, 2.4], [0, 0, Math.PI / 2], { h: 3, ms: 900 }); sfx('tap');
        addNote('١. الأدوات', 'ثلاثة أقلام متماثلة (كتلة كلٍّ منها نحو ٦ غ).');
      }
    },
    {
      title: 'ربطُ قلمينِ معًا', text: 'أربطُ قلمينِ منها معًا بالخيطِ عندَ طرفيهما، فيصبحانِ جسمًا واحدًا كتلتُه ضعفُ كتلةِ القلمِ المنفرد.',
      hint: 'القلمين', cam: [[4, 9, 16], [3, 1, 2]], target: () => objs.p3,
      async run() {
        await Promise.all([moveTo(objs.p2, [3, 0.54, 3.24], 700), moveTo(objs.p3, [3, 0.54, 2.76], 700)]);
        objs.pair = new THREE.Group(); objs.pair.position.set(3, 0.54, 3); scene.add(objs.pair);
        objs.pair.attach(objs.p2); objs.pair.attach(objs.p3);
        objs.knot.position.set(0, 0, 0); objs.knot.scale.setScalar(0.01); objs.knot.visible = true; objs.pair.add(objs.knot);
        sfx('foil', 0.6); await tween(700, (t) => objs.knot.scale.setScalar(Math.max(0.01, t)));
        blob(objs.pair, 2.4, 0.35, true);
        addNote('٢. الربط', 'رُبط قلمان معًا فأصبحت كتلتهما نحو ١٢ غ (ضعف القلم المنفرد).');
      },
      q: [{ p: 'ما المتغيّرُ الذي غيّرناه بربطِ القلمين؟', o: ['الكتلة', 'ارتفاعُ الإفلات', 'شكلُ القلم'], a: 0, ex: 'غيّرنا الكتلةَ فقط، وأبقينا الارتفاعَ والشكلَ ثابتين؛ لتكونَ المقارنةُ عادلة.' }]
    },
    {
      title: 'الإفلاتُ من الارتفاعِ نفسِه', text: 'أرفعُ القلمَ المنفردَ والقلمينِ المربوطينِ إلى الارتفاعِ نفسِه (١ م على المسطرة)، ثم أتركُهما يسقطانِ معًا في اللحظةِ نفسِها، وألاحظُ ما يحدث. سأعرضُ السقوطَ بحركةٍ بطيئة.',
      hint: 'القلم المنفرد', cam: [[3, 14, 44], [2, 11, 0]], target: () => objs.p1,
      async run() {
        await drop([objs.p1, objs.pair], 'drop');
        ghostTrail(objs.p1, [objs.p1.position.z, objs.pair.position.z]);
        drawResults([['قلم منفرد', '٦ غ', '٠٫٤٥', 'معًا ✔'], ['قلمان مربوطان', '١٢ غ', '٠٫٤٥', 'معًا ✔']], -1);
        addNote('٣. الملاحظة', 'وصل القلم المنفرد والقلمان المربوطان إلى لوح الهبوط في اللحظة نفسها تقريبًا (≈ ٠٫٤٥ ث).');
      },
      q: [
        { p: 'أيُّهما وصلَ إلى الأرضِ أوّلًا؟', o: ['القلمُ المنفرد', 'القلمانِ المربوطان', 'وصلا معًا تقريبًا'], a: 2, ex: 'وصلَ الجسمانِ معًا؛ لاحظِ الومضاتِ المتتابعةَ: المسافاتُ بينها تزدادُ بالقدرِ نفسِه للجسمين.' },
        { p: 'لماذا تتباعدُ صورُ القلمِ المتتابعةُ كلّما اقتربَ من الأرض؟', o: ['لأنّ سرعتَه تزدادُ في أثناءِ السقوط (يتسارع)', 'لأنّ سرعتَه ثابتة', 'لأنّه يتباطأ'], a: 0, ex: 'الجاذبيةُ تُكسِبُ الجسمَ الساقطَ تسارعًا، فيقطعُ مسافةً أكبرَ في كلِّ فترةٍ زمنيةٍ متساوية.' }
      ]
    },
    {
      title: 'التفكيرُ الناقد: ثلاثون قلمًا', text: 'ماذا لو ربطتُ ثلاثينَ قلمًا معًا وأسقطتُها مع قلمٍ منفرد؟ أختبرُ ذلك في المعمل الافتراضي.',
      hint: 'زر نفّذ', cam: [[3, 14, 44], [2, 11, 0]], target: () => objs.watch.group,
      async run() {
        ghosts.forEach((g) => scene.remove(g)); ghosts.length = 0;
        scene.remove(objs.pair);
        bundle30 = new THREE.Group();
        for (let i = 0; i < 30; i++) { const p = makePencil(0xf2c230, 9); p.rotation.z = Math.PI / 2; p.position.set(0, 0.45 * Math.floor(i / 6), 0.45 * (i % 6) - 1.1); bundle30.add(p); }
        const band = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 1.8, 0.5, 24, 1, true), std({ color: 0xc0392b, roughness: 0.7, side: THREE.DoubleSide })); band.rotation.z = Math.PI / 2; band.position.y = 0.9; band.scale.set(1, 1, 1.2); bundle30.add(band);
        bundle30.position.set(3, 0.5, 3.5); scene.add(bundle30); blob(bundle30, 3.5, 0.4, true);
        await moveTo(objs.p1, [3, 0.54, -3], 600);
        await drop([objs.p1, bundle30], 'x30');
        drawResults([['قلم منفرد', '٦ غ', '٠٫٤٥', 'معًا ✔'], ['قلمان مربوطان', '١٢ غ', '٠٫٤٥', 'معًا ✔'], ['٣٠ قلمًا مربوطة', '١٨٠ غ', '٠٫٤٥', 'معًا ✔']], 2);
        addNote('٤. ثلاثون قلمًا', 'سقطت ٣٠ قلمًا مربوطة (≈ ١٨٠ غ) مع القلم المنفرد ووصلا معًا تقريبًا.');
      },
      q: [{ p: 'أيُّهما أسرعُ سقوطًا: القلمُ المنفردُ أم ثلاثونَ قلمًا مربوطةً معًا؟', o: ['ثلاثونَ قلمًا لأنّها أثقل بكثير', 'يسقطانِ بالسرعةِ نفسِها تقريبًا', 'القلمُ المنفردُ لأنّه أخفّ'], a: 1, ex: 'عند إهمالِ مقاومةِ الهواء، تُكسبُ الجاذبيةُ جميعَ الأجسامِ التسارعَ نفسَه (≈ ٩٫٨ م/ث²) مهما كانت كتلتُها.' }]
    }
  ],
  concl: '<p>الجاذبيةُ قوّةٌ تسحبُ الأجسامَ نحوَ مركزِ الأرض، وتُكسبُ جميعَ الأجسامِ الساقطةِ من الارتفاعِ نفسِه <b>التسارعَ نفسَه</b> تقريبًا مهما كانت كتلتُها؛ لذلك وصلَ القلمُ المنفردُ والقلمانِ المربوطانِ وثلاثونَ قلمًا إلى الأرضِ معًا. وتزدادُ سرعةُ الجسمِ الساقطِ في أثناءِ سقوطِه.</p>',
  more: 'أسقطْ ورقةً مفرودةً وورقةً مكوّرةً من الارتفاعِ نفسِه. لماذا تصلُ المكوّرةُ أوّلًا؟ (فكّرْ في مقاومةِ الهواء).'
});
