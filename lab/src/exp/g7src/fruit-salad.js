// ===== استقصاء من واقع الحياة (صمّم بنفسك): سلطة الفواكه المفضّلة — الأول المتوسط · ص ٩٦–٩٧ =====
const FRESH = { apple: new THREE.Color(0xf6efc8), banana: new THREE.Color(0xfbf3cf), pear: new THREE.Color(0xf3f0cf) };
const BROWN = { apple: new THREE.Color(0xa7743c), banana: new THREE.Color(0x8a6a3a), pear: new THREE.Color(0xb08a4c) };

function appleWedge(skinCol = 0xc0262c) {
  const g = new THREE.Group(); const flesh = std({ color: FRESH.apple.clone(), roughness: 0.55 });
  const R0 = 2, A = Math.PI / 3, sh = new THREE.Shape(); sh.moveTo(0, 0); sh.absarc(0, 0, R0, Math.PI / 2 - A / 2, Math.PI / 2 + A / 2, false); sh.lineTo(0, 0);
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.9, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 2, curveSegments: 16 });
  const m = new THREE.Mesh(geo, flesh); m.rotation.x = -Math.PI / 2; m.position.y = -0.1; g.add(m);
  const pts = []; for (let i = 0; i <= 16; i++) { const a = Math.PI / 2 - A / 2 + A * i / 16; pts.push(V3(Math.cos(a) * (R0 + 0.02), 0.35, -Math.sin(a) * (R0 + 0.02))); }
  const skin = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.42, 8), new THREE.MeshPhysicalMaterial({ color: skinCol, roughness: 0.35, clearcoat: 0.6 })); skin.scale.y = 0.75; g.add(skin);
  g.userData = { flesh, kind: 'apple' }; shadowAll(g); return g;
}
function bananaSlice() {
  const flesh = std({ color: FRESH.banana.clone(), roughness: 0.6 }); const peel = std({ color: 0xf0d36a, roughness: 0.5 });
  const m = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.45, 24), [peel, flesh, flesh]); m.userData = { flesh, kind: 'banana' }; m.castShadow = true; return m;
}
function pearSlice() {
  const g = appleWedge(0x9cbf3a); g.userData.kind = 'pear'; g.userData.flesh.color.copy(FRESH.pear); return g;
}
function wholeApple() {
  const pts = []; for (let i = 0; i <= 20; i++) { const t = i / 20, a = t * Math.PI; pts.push(new THREE.Vector2(Math.sin(a) * 1.9 * (1 - 0.15 * Math.cos(a)), -Math.cos(a) * 1.7)); }
  const m = new THREE.Mesh(new THREE.LatheGeometry(pts, 32), new THREE.MeshPhysicalMaterial({ color: 0xc0262c, roughness: 0.35, clearcoat: 0.7 }));
  const st = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.9, 8), std({ color: 0x5b3a1a })); st.position.y = 1.9; m.add(st); shadowAll(m); return m;
}
function makeKnife() {
  const g = new THREE.Group(); const blade = new THREE.Mesh(new RoundedBoxGeometry(5, 0.08, 1, 1, 0.03), steel); blade.position.x = 2.5;
  const handle = new THREE.Mesh(new RoundedBoxGeometry(3, 0.5, 0.8, 2, 0.2), std({ color: 0x2a6fd6, roughness: 0.5 })); handle.position.x = -1.5;
  g.add(blade, handle); shadowAll(g); scene.add(g); return g;
}
function makeBowl(col, pos) {
  const pts = []; for (let i = 0; i <= 14; i++) { const t = i / 14; pts.push(new THREE.Vector2(2.6 + 1.4 * Math.sin(t * 1.4), t * 2.4)); }
  const b = new THREE.Mesh(new THREE.LatheGeometry(pts, 40), glassMaterial(0xffffff, 0.08));
  const liq = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 2.7, 1.5, 32), new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.1, transparent: true, opacity: 0.65 })); liq.position.y = 0.85;
  const g = new THREE.Group(); g.add(b, liq); g.position.set(...pos); scene.add(g); blob(g, 4, 0.3, false); return g;
}
function makeCooler() {
  const g = new THREE.Group(); const m = std({ color: 0x2f80c8, roughness: 0.4 });
  const body = new THREE.Mesh(new RoundedBoxGeometry(11, 5, 9, 3, 0.6), m); body.position.y = 2.5;
  const lid = new THREE.Mesh(new RoundedBoxGeometry(11.2, 1, 9.2, 3, 0.4), std({ color: 0xf2f4f7, roughness: 0.4 })); lid.position.y = 5.5;
  g.add(body, lid); g.position.set(17, 0, -2); shadowAll(g); scene.add(g); blob(g, 7, 0.4, false); g.userData.lid = lid;
  makeTag('مُبرِّد (٤ °س)', { w: 5.5, h: 1.4, pos: [17, 3, 2.6], face: false, bg: '#ffffff', fg: '#1b4f8a' }); return g;
}

const plates = [];
function fillPlate(cx, cz) {
  const items = [];
  [[-1.4, 0.6], [0, -1.4], [1.4, 0.6]].forEach(([dx, dz], i) => { const w = appleWedge(); w.position.set(cx + dx, 0.55, cz + dz); w.rotation.y = i * 2.1; scene.add(w); items.push(w); });
  [[-0.5, 1.6], [0.9, 1.9], [-1.9, -0.9]].forEach(([dx, dz]) => { const b = bananaSlice(); b.position.set(cx + dx, 0.5, cz + dz); scene.add(b); items.push(b); });
  [[1.9, -1.2]].forEach(([dx, dz]) => { const p = pearSlice(); p.position.set(cx + dx, 0.55, cz + dz); p.rotation.y = 1; scene.add(p); items.push(p); });
  return items;
}
const brown = (items, k) => items.forEach((o) => { const u = o.userData; u.flesh.color.copy(FRESH[u.kind]).lerp(BROWN[u.kind], k); });

startLab({
  grade: 'الأول المتوسط', term: 'الأول', bookPages: [96, 97],
  short: 'سلطة الفواكه', title: 'استقصاء: سلطة الفواكه المفضّلة — هل يمكنُ التحكّمُ في التغيّرِ الكيميائي؟', page: 96,
  materials: ['موز', 'تفاح', 'كمّثرى', 'صحن كبير عميق (٢)', 'محلول ليمون / ماء (٥٠٠ مل)', 'سكّين بلاستيكية'],
  safety: 'أحذرُ عند التعاملِ مع الأدواتِ الحادّة، وأبعدُ يديّ عن حوافّها. لا آكلُ أيَّ شيءٍ في المختبر.',
  hyp: {
    lead: 'آخرُ شيءٍ أريدُ رؤيتَه في سلطةِ الفواكه هو اللونُ البنّيّ! أكوّنُ فرضيّةً حولَ إمكانيّةِ التحكّمِ في التغيّرِ الكيميائي:',
    q: 'إذا غمرتُ قطعَ الفاكهةِ في عصيرِ الليمونِ أو بردّتُها فإنّ …',
    opts: [{ k: 'a', t: 'تغيُّرَ لونِها إلى البنّيّ سيتباطأ' }, { k: 'b', t: 'لونَها سيتغيّرُ إلى البنّيّ بالسرعةِ نفسِها' }],
    good: 'a'
  },
  overview: [[0, 26, 34], [0, 1, 0]],
  build() {
    objs.apple = wholeApple(); objs.apple.position.set(-16, 1.8, 10); scene.add(objs.apple); blob(objs.apple, 2.5, 0.4, true);
    objs.knife = makeKnife(); objs.knife.position.set(-10, 0.3, 13);
    objs.board0 = new THREE.Mesh(new RoundedBoxGeometry(10, 0.6, 7, 2, 0.2), std({ color: 0xd9b58a, roughness: 0.7 })); objs.board0.position.set(-13, 0.3, 9); shadowAll(objs.board0); scene.add(objs.board0);
    plates.push(makePlate(4.4, [-8, 0, -2]), makePlate(4.4, [3, 0, -2]));
    makeTag('بدون معالجة (ضابط)', { w: 6.5, h: 1.4, pos: [-8, 0.3, 3.4], bg: '#7f8c8d', fg: '#fff' });
    makeTag('مغموسة في عصير الليمون', { w: 7, h: 1.4, pos: [3, 0.3, 3.4], bg: '#d4ac0d', fg: '#fff' });
    objs.bowl = makeBowl(0xf7e27a, [8, 0, 11]); makeTag('عصير ليمون', { w: 4.2, h: 1.2, pos: [8, 0.3, 15.2], bg: '#fff', fg: '#8a6d00' });
    objs.cooler = makeCooler();
    objs.watch = makeStopwatch([-17, 0, 0]);
    objs.board = makeBoard(26, 12, [0, 0, -17]);
  },
  steps: [
    {
      title: 'تقطيعُ الفواكه', text: 'أقطّعُ التفاحَ والموزَ والكمّثرى إلى قطعٍ بالسكّينِ البلاستيكية. التقطيعُ يغيّرُ شكلَ الفاكهةِ وحجمَها فقط.',
      hint: 'السكّين', cam: [[-12, 14, 24], [-12, 1, 8]], target: () => objs.knife,
      async run() {
        await carry(objs.knife, [-16, 4.5, 10], [0, 0, 0], { h: 2, ms: 700 });
        for (let i = 0; i < 3; i++) { await moveTo(objs.knife, [-16 + (i - 1) * 0.6, 2.2, 10], 280); sfx('tap'); await moveTo(objs.knife, [-16 + (i - 1) * 0.6, 4.5, 10], 220); }
        objs.apple.visible = false; await carry(objs.knife, [-10, 0.3, 13], [0, 0, 0], { h: 2, ms: 600 });
        objs.sets = [fillPlate(-8, -2), fillPlate(3, -2), null]; sfx('clink');
        addNote('١. التقطيع', 'قُطّعت الفواكه إلى قطع صغيرة متشابهة ووُزّعت على صحنين.');
      },
      q: [{ p: 'تقطيعُ التفّاحة إلى قطعٍ صغيرةٍ مثالٌ على:', o: ['تغيّرٍ فيزيائي', 'تغيّرٍ كيميائي', 'تكوّنِ مادّةٍ جديدة'], a: 0, ex: 'تغيّرَ الشكلُ والحجمُ فقط، وبقيت المادّةُ نفسُها؛ فهو تغيّرٌ فيزيائي.' }]
    },
    {
      title: 'تطبيقُ الخطّة: المجموعاتُ والضوابط', text: 'أغمسُ قطعَ الصحنِ الثاني في محلولِ الليمون، وأتركُ قطعَ الصحنِ الأوّلِ دونَ معالجة لتكونَ ضابطًا. وأضعُ مجموعةً ثالثةً غيرَ معالجةٍ في المُبرِّد لأختبرَ أثرَ التبريد.',
      hint: 'وعاء عصير الليمون', cam: [[2, 20, 30], [3, 1, 2]], target: () => objs.bowl,
      async run() {
        for (const it of objs.sets[1]) { const p0 = it.position.clone(); await carry(it, [8, 1.3, 11], null, { h: 3, ms: 360 }); sfx('drip'); await carry(it, p0, null, { h: 3, ms: 360 }); it.userData.lemon = true; }
        const lid = objs.cooler.userData.lid; await moveTo(lid, [0, 8, -3], 600, [-0.9, 0, 0]); sfx('click');
        objs.sets[2] = fillPlate(17, -2); objs.sets[2].forEach((o) => (o.position.y += 1)); await wait(300);
        await moveTo(lid, [0, 5.5, 0], 600, [0, 0, 0]); sfx('tap'); objs.sets[2].forEach((o) => (o.visible = false));
        addNote('٢. الخطة', 'المتغيّر المستقل: المعالجة (لا شيء / ليمون / تبريد). الثوابت: نوع الفاكهة وحجم القطع والزمن. الضابط: الصحن غير المعالج.');
      },
      q: [{ p: 'ما العاملُ المتغيّرُ (المستقل) في هذه التجربة؟', o: ['طريقةُ معالجةِ قطعِ الفاكهة (لا شيء، ليمون، تبريد)', 'نوعُ الصحن', 'لونُ الطاولة'], a: 0, ex: 'نغيّرُ المعالجةَ فقط ونثبّتُ نوعَ الفاكهةِ وحجمَ القطعِ والزمن؛ والصحنُ غيرُ المعالجِ هو الضابط.' }]
    },
    {
      title: 'الملاحظةُ بعدَ ٦٠ دقيقة', text: 'أتركُ الصحونَ ٦٠ دقيقة، وأسجّلُ ملاحظاتي عن لونِ القطعِ كلَّ ٢٠ دقيقةً في جدولِ البيانات.',
      hint: 'ساعة الإيقاف', cam: [[0, 20, 30], [-2, 1, -1]], target: () => objs.watch.group,
      async run() {
        FF(true); const rows = [];
        const desc = (k) => k < 0.15 ? 'فاتح (طازج)' : k < 0.45 ? 'بنّيّ خفيف' : k < 0.75 ? 'بنّيّ واضح' : 'بنّيّ داكن';
        for (let m = 20; m <= 60; m += 20) {
          await tween(1400, (t) => { const mm = m - 20 + 20 * t, k = mm / 60; brown(objs.sets[0], 0.95 * k); brown(objs.sets[1], 0.12 * k); brown(objs.sets[2], 0.35 * k); objs.watch.scr.write(`${String(Math.floor(mm)).padStart(2, '0')}:00`, 'min'); ffSet(mm / 60, `${AR2(Math.round(mm))} دقيقة`); }, lin);
          const k = m / 60; rows.push([AR2(m) + ' د', desc(0.95 * k), desc(0.12 * k), desc(0.35 * k)]); sfx('beep');
          objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'لون قطع التفاح عبر الزمن', head: ['الزمن', 'بدون معالجة', 'عصير ليمون', 'مُبرّدة'], rows, hl: rows.length - 1 }));
        }
        FF(false);
        await moveTo(objs.cooler.userData.lid, [0, 8, -3], 600, [-0.9, 0, 0]); objs.sets[2].forEach((o) => (o.visible = true));
        addNote('٣. النتائج بعد ٦٠ دقيقة', 'غير المعالجة: بنّيّ داكن. المغموسة في الليمون: بقيت فاتحة تقريبًا. المبرّدة: بنّيّ خفيف.');
      },
      q: [
        { p: 'تحوُّلُ لونِ قطعِ التفاحِ إلى البنّيِّ مثالٌ على:', o: ['تغيّرٍ كيميائي، إذ تفاعلت موادُّ الفاكهةِ مع أكسجين الهواء وتكوّنت موادُّ جديدة', 'تغيّرٍ فيزيائي', 'تبخّر'], a: 0, ex: 'تغيّرُ اللونِ هنا دليلٌ على تكوّنِ موادَّ جديدةٍ بتفاعلٍ كيميائيٍّ مع الأكسجين.' },
        { p: 'ما تأثيرُ التبريدِ على صحنِ سلطةِ الفواكه؟', o: ['يبطّئُ التفاعلَ الكيميائيَّ فيتأخّرُ ظهورُ اللونِ البنّي', 'يسرّعُ تغيّرَ اللون', 'لا تأثيرَ له'], a: 0, ex: 'انخفاضُ درجةِ الحرارةِ يبطّئُ معظمَ التفاعلاتِ الكيميائية.' }
      ]
    },
    {
      title: 'تحليلُ البياناتِ والاستنتاج', text: 'أقارنُ بين التغيّراتِ التي لاحظتُها في المجموعاتِ الثلاث، وأحدّدُ هل تدعمُ النتائجُ فرضيّتي.',
      hint: 'لوحة البيانات', cam: [[0, 22, 10], [0, 14, -17]], target: () => objs.board.group,
      async run() { sfx('clink'); addNote('٤. الاستنتاج', 'يمكن التحكّم في سرعة التغيّر الكيميائي (الاسمرار) بعصير الليمون أو بالتبريد.'); },
      q: [
        { p: 'هل يمكنُ التحكّمُ في التغيّرِ الكيميائي؟', o: ['نعم، يمكنُ إبطاؤه بعصيرِ الليمونِ أو بالتبريد', 'لا، لا يمكنُ التحكّمُ فيه إطلاقًا', 'نعم، بالتقطيعِ إلى قطعٍ أصغر'], a: 0, ex: 'عصيرُ الليمون يكوّنُ طبقةً تقلّلُ تفاعلَ سطحِ الفاكهةِ مع الأكسجين، والتبريدُ يبطّئُ التفاعل.' },
        { p: 'ماذا ستفعلُ بالفواكهِ المستخدمةِ في هذه التجربة؟', o: ['لا آكلُها؛ فلا يُؤكلُ شيءٌ في المختبر', 'آكلُها فورًا', 'أعيدُها إلى الثلاجةِ لأكلِها لاحقًا'], a: 0, ex: 'من إجراءاتِ السلامةِ ألّا نأكلَ أيَّ شيءٍ في المختبر.' }
      ]
    }
  ],
  concl: '<p>التقطيعُ <b>تغيّرٌ فيزيائي</b>، أمّا اسمرارُ قطعِ الفاكهةِ فهو <b>تغيّرٌ كيميائي</b> يحدثُ عندما تتفاعلُ موادُّ في الفاكهةِ مع أكسجينِ الهواء. ويمكنُ <b>التحكّمُ</b> في سرعتِه: عصيرُ الليمونِ منعَ الاسمرارَ تقريبًا، والتبريدُ أبطأه، بينما اسمرّت القطعُ غيرُ المعالجةِ (الضابط) بوضوح.</p>',
  more: 'تخيّلْ أنّك تعدّ صفحةً لكتابِ «الطهي المصوّر» توضّحُ فيها كيف تحافظُ على سلطةِ الفواكهِ طازجةً، مع رسومٍ توضيحيةٍ وخطواتٍ تفصيلية.'
});
