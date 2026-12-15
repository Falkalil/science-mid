// ===== استقصاء من واقع الحياة: كيف يعملُ المحرّكُ الكهربائي؟ — الثالث المتوسط ف٢ · ص ١٨٤–١٨٥ =====
const AXY = 5.2;
function wood(x) { const m = new THREE.Mesh(new RoundedBoxGeometry(3, 2, 4, 2, 0.2), std({ color: 0xc8a06a, roughness: 0.8 })); m.position.set(x, 1, 0); m.castShadow = true; scene.add(m); return m; }
function mag(x, col, lbl) { const m = new THREE.Mesh(new RoundedBoxGeometry(1.4, 2.2, 2.4, 2, 0.15), std({ color: col, roughness: 0.4 })); m.position.set(x, 3.1, 0); m.castShadow = true; scene.add(m); const t = makeTag(lbl, { w: 1, h: 0.9, pos: [x, 3.3, 1.25], face: false, bg: col === 0xd63031 ? '#d63031' : '#2e5fa8', fg: '#fff' }); return { m, t }; }
function nail(x) { const g = new THREE.Group(); const s = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 5.4, 10), steel); s.position.y = 2.7; const h = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.12, 16), steel); h.position.y = 5.4; g.add(s, h); g.position.set(x, 0, 0); shadowAll(g); scene.add(g); return g; }
function coil() { const g = new THREE.Group(); const cu = std({ color: 0xc8742c, metalness: 0.9, roughness: 0.3 }); const pts = []; for (let i = 0; i <= 400; i++) { const a = i / 400 * Math.PI * 2 * 10; pts.push(V3(-0.9 + i / 400 * 1.8, Math.cos(a) * 1.5, Math.sin(a) * 1.5)); } const c = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 900, 0.06, 6), cu); g.add(c); const tape = new THREE.Mesh(new THREE.CylinderGeometry(1.56, 1.56, 0.5, 24, 1, true), std({ color: 0xf1f1f1, roughness: 0.9, side: THREE.DoubleSide })); tape.rotation.z = Math.PI / 2; g.add(tape); g.position.set(0, AXY, 0); shadowAll(g); scene.add(g); return g; }
function battery() { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 4.2, 24), std({ color: 0x222, roughness: 0.4 })); const band = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.82, 1.2, 24), std({ color: 0xf39c12, roughness: 0.4 })); band.position.y = 1.4; const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.3, 12), steel); tip.position.y = 2.25; g.add(b, band, tip); g.rotation.z = Math.PI / 2; g.position.set(0, 0.8, 7); shadowAll(g); scene.add(g); makeTag('١٫٥ فولت', { w: 3, h: 0.9, pos: [0, 2.3, 7] }); return g; }
function wire(a, b, col) { const mid = a.clone().lerp(b, 0.5); mid.y = Math.max(a.y, b.y) * 0.2; const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([a, mid, b]), 40, 0.09, 8), std({ color: col, roughness: 0.5 })); m.visible = false; scene.add(m); return m; }
startLab({
  grade: 'الثالث المتوسط', term: 'الثاني', bookPages: [184, 185],
  short: 'المحرك الكهربائي', title: 'استقصاء: كيف يعملُ المحرّكُ الكهربائي؟ — تحويلُ الطاقةِ الكهربائيةِ إلى حركية', page: 184,
  materials: ['سلك نحاسي مطليّ بالورنيش', 'إبرة فولاذية كبيرة', 'مسامير', 'مغناطيسان دائمان', 'قطعتان خشبيتان', 'ورق صنفرة', 'بطارية ١٫٥ فولت'],
  safety: 'أحذرُ من الأسلاكِ الساخنةِ والأجسامِ الحادّة، وأنتبهُ عند قطعِ السلك.',
  hyp: {
    lead: 'نصنعُ ملفًّا من السلكِ النحاسيِّ يدورُ على إبرةٍ بين مغناطيسين، ونوصلُه ببطارية. أتوقّع:',
    q: 'أتوقّعُ أنّ الملفَّ عند إغلاقِ الدائرة …',
    opts: [{ k: 'a', t: 'يدورُ لأنّ المغناطيسَ يؤثّرُ بقوّةٍ في السلكِ الذي يمرُّ فيه تيّار' }, { k: 'b', t: 'يبقى ساكنًا' }],
    good: 'a'
  },
  overview: [[0, 11, 22], [0, 3.5, 2]],
  build() { wood(-3.2); wood(3.2); objs.mL = mag(-2.4, 0xd63031, 'N'); objs.mR = mag(2.4, 0x2e5fa8, 'S'); objs.nL = nail(-1.6); objs.nR = nail(1.6);
    objs.needle = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 4.4, 8), steel); objs.needle.rotation.z = Math.PI / 2; objs.needle.position.set(0, AXY + 0.2, 0); scene.add(objs.needle);
    objs.coil = coil(); objs.coil.position.set(-7, 0.6, 5); objs.coil.rotation.set(0, 0, Math.PI / 2); objs.needle.visible = false;
    objs.bat = battery(); objs.w1 = wire(V3(-2.1, 0.8, 7), V3(-1.6, 4.5, 0.1), 0xc0392b); objs.w2 = wire(V3(2.1, 0.8, 7), V3(1.6, 4.5, 0.1), 0x2c3e50);
    objs.pap = new THREE.Mesh(new RoundedBoxGeometry(2.4, 0.15, 1.6, 1, 0.05), std({ color: 0xb08a5a, roughness: 1 })); objs.pap.position.set(7, 0.1, 5); scene.add(objs.pap); objs.board = makeBoard(22, 8, [0, 0, -12]); objs.spin = 0;
    lab.hooks.push((dt) => { if (objs.spin) objs.coil.rotation.x += objs.spin * dt; }); },
  steps: [
    { title: 'تجهيزُ الملفّ', text: 'أُزيلُ عازلَ الورنيشِ عن طرفي السلكِ بورقِ الصنفرة، ثم ألفُّ السلكَ على جسمٍ أسطوانيٍّ ليكوّنَ ملفًّا من نحو ١٠ لفّات، وأثبّتُ حلقاتِه بالشريطِ اللاصق.', hint: 'ورق الصنفرة', cam: [[-3, 9, 18], [-4, 2, 4]], target: () => objs.pap,
      async run() { const p = objs.pap, p0 = p.position.clone(); await carry(p, [-7, 1.8, 5], undefined, { h: 2, ms: 600 }); sfx('sand', 1); await tween(1000, (t) => { p.position.x = -7 + Math.sin(t * 25) * 0.8; }); await carry(p, p0, undefined, { h: 2, ms: 500 }); },
      q: [{ p: 'لماذا نُزيلُ طبقةَ الورنيشِ عن طرفي السلك؟', o: ['لأنّ الورنيشَ عازلٌ يمنعُ مرورَ التيّارِ عند نقاطِ التوصيل', 'لتغييرِ لونِ السلك', 'لزيادةِ وزنِ السلك'], a: 0, ex: 'يجبُ أن يتلامسَ النحاسُ المكشوفُ مع المسمارين ليكتملَ مسارُ التيّار.' }] },
    { title: 'تركيبُ المحرّك', text: 'أُدخلُ الإبرةَ في وسطِ الملفّ، وأثبّتُ المغناطيسين على قطعتي الخشب، وأثبّتُ المسمارين ليحملا الإبرةَ والملفَّ فوقَ المغناطيسين.', hint: 'الملف', cam: [[0, 10, 18], [0, 4, 0]], target: () => objs.coil,
      async run() { objs.needle.visible = true; await moveTo(objs.coil, [0, AXY, 0], 1200, [0, 0, 0]); sfx('click'); } },
    { title: 'إغلاقُ الدائرة', text: 'أوصلُ طرفي البطاريةِ بالمسمارين، وألاحظُ ما يحدثُ للملفّ.', hint: 'البطارية', cam: [[4, 10, 22], [1, 4, 1]], target: () => objs.bat,
      async run() { objs.w1.visible = objs.w2.visible = true; sfx('click'); await tween(1500, (t) => { objs.spin = 14 * t; }); await wait(1200); addNote('٣. الدوران', 'دار الملفّ حول الإبرة ما دامت الدائرة مغلقة، وتوقّف عند فصل البطارية.'); },
      q: [{ p: 'صفْ ما حدثَ عند إغلاقِ الدائرةِ ولماذا.', o: ['دارَ الملفُّ لأنّ المجالَ المغناطيسيَّ يؤثّرُ بقوّةٍ في السلكِ الذي يمرُّ فيه التيّار', 'سخنَ الملفُّ فقط دونَ حركة', 'انجذبَ الملفُّ إلى أحدِ المغناطيسين والتصقَ به'], a: 0, ex: 'التيّارُ في الملفِّ يكوّنُ مجالًا مغناطيسيًّا يتفاعلُ مع مجالِ المغناطيسين فيدورُ الملف: تتحوّلُ الطاقةُ الكهربائيةُ إلى حركية.' }] },
    { title: 'قلبُ أحدِ المغناطيسين', text: 'أقلبُ أحدَ المغناطيسين ليتقابلَ قطبان متشابهان، وألاحظُ اتجاهَ دورانِ الملفّ.', hint: 'المغناطيس الأيمن', cam: [[4, 10, 22], [1, 4, 1]], target: () => objs.mR.m,
      async run() { await tween(500, (t) => { objs.spin = 14 * (1 - t); }); const m = objs.mR.m; await moveTo(m, [2.4, 5.5, 2], 400); m.material.color.set(0xd63031); objs.mR.t.visible = false; makeTag('N', { w: 1, h: 0.9, pos: [2.4, 3.3, 1.25], face: false, bg: '#d63031', fg: '#fff' }); await moveTo(m, [2.4, 3.1, 0], 400); await tween(1500, (t) => { objs.spin = -10 * t; }); await wait(1000);
        objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'ملاحظات المحرّك', head: ['الحالة', 'حركة الملف'], rows: [['الدائرة مفتوحة', 'ساكن'], ['الدائرة مغلقة (N مقابل S)', 'يدور باتجاه معيّن'], ['بعد قلب أحد المغناطيسين', 'ينعكس اتجاه الدوران']], hl: 2 })); },
      q: [
        { p: 'ماذا حدثَ عند قلبِ أحدِ المغناطيسين؟', o: ['انعكسَ اتجاهُ دورانِ الملفّ (أو ضعفَ دورانُه)؛ لأنّ اتجاهَ القوّةِ يتبعُ اتجاهَ المجال', 'زادت سرعةُ الدورانِ في الاتجاهِ نفسِه', 'لم يتغيّرْ شيء'], a: 0, ex: 'اتجاهُ القوّةِ المؤثّرةِ في السلكِ يعتمدُ على اتجاهِ التيّارِ واتجاهِ المجالِ المغناطيسي.' },
        { p: 'توقّعْ ما يحدثُ إذا زدتَ عددَ لفّاتِ الملفّ.', o: ['تزدادُ القوّةُ المغناطيسيةُ فتزدادُ سرعةُ الدوران', 'يتوقّفُ المحرّك', 'تقلُّ سرعةُ الدوران'], a: 0, ex: 'كلُّ لفّةٍ تتأثّرُ بقوّة، فزيادةُ اللفّاتِ تزيدُ القوّةَ الكلّية.' }
      ] }
  ],
  concl: '<p>عندما مرَّ <b>التيّارُ الكهربائيُّ</b> في الملفِّ الموضوعِ في <b>المجالِ المغناطيسيِّ</b> للمغناطيسين، أثّرت فيه قوّةٌ جعلته <b>يدور</b>؛ فتحوّلت <b>الطاقةُ الكهربائيةُ إلى طاقةٍ حركية</b>. وعند <b>قلبِ أحدِ المغناطيسين</b> انعكسَ اتجاهُ القوّةِ فانعكسَ اتجاهُ الدوران، وتزيدُ زيادةُ عددِ اللفّاتِ أو التيّارِ من قوّةِ المحرّك. وعلى هذا المبدأِ تعملُ المراوحُ ومحرّكاتُ النوافذِ في السيارات.</p>',
  more: 'فكّكْ لعبةً قديمةً تعملُ بالبطارية (بإشرافِ معلّمِك)، وتعرّفْ الملفَّ والمغناطيسَ في محرّكِها.'
});
