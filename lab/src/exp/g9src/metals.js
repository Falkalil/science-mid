// ===== استقصاء من واقع الحياة: الفلزّات واللافلزّات — الثالث المتوسط · ص ١٩٨–١٩٩ =====
const EL = [
  { n: 'كربون', look: 'أسود باهت', lus: false, mal: false, hcl: false, cu: false, col: 0x1e1e20, met: 0, kind: 'لافلز' },
  { n: 'سليكون', look: 'رمادي لامع', lus: true, mal: false, hcl: false, cu: false, col: 0x6a7280, met: 0.7, kind: 'شبه فلز' },
  { n: 'كبريت', look: 'أصفر باهت', lus: false, mal: false, hcl: false, cu: false, col: 0xe8d23a, met: 0, kind: 'لافلز' },
  { n: 'حديد', look: 'رمادي فضّي لامع', lus: true, mal: true, hcl: true, cu: true, col: 0x9aa0a8, met: 1, kind: 'فلز' },
  { n: 'القصدير', look: 'فضّي لامع', lus: true, mal: true, hcl: true, cu: true, col: 0xd6dade, met: 1, kind: 'فلز' }
];
const X = (i) => -10 + i * 5;
const R0 = EL.map(() => ({}));
function sample(e, i) { const m = new THREE.Mesh(rockGeo(i * 3 + 1, e.met ? 0.15 : 0.35, 3), std({ color: e.col, metalness: e.met, roughness: e.lus ? 0.22 : 0.9 })); m.scale.set(1.1, 0.6, 0.9); m.position.set(X(i), 0.6, 6); m.castShadow = true; scene.add(m); return m; }
function makeHammer() { const g = new THREE.Group(); const h = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.3, 6, 10), std({ color: 0x8a5a2a, roughness: 0.6 })); h.rotation.z = Math.PI / 2; const head = new THREE.Mesh(new RoundedBoxGeometry(1, 2.4, 1, 1, 0.1), steel); head.position.x = 3; g.add(h, head); g.position.set(14, 0.5, 12); shadowAll(g); scene.add(g); return g; }
function draw(hl) { objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'بيانات الفلزّات واللافلزّات', head: ['العنصر', 'المظهر', 'القابلية للطرق', 'التفاعل مع HCl', 'التفاعل مع CuCl₂'], rows: EL.map((e, i) => [e.n, R0[i].look ? e.look : '', R0[i].mal === undefined ? '' : (e.mal ? 'يتسطّح' : 'يتهشّم'), R0[i].hcl === undefined ? '' : (e.hcl ? 'فقاعات ✔' : 'لا'), R0[i].cu === undefined ? '' : (e.cu ? 'طبقة نحاس ✔' : 'لا')]), hl })); }
const fizz = [];
startLab({
  grade: 'الثالث المتوسط', term: 'الأول', bookPages: [198, 199],
  short: 'الفلزّات واللافلزّات', title: 'استقصاء: الفلزّات واللافلزّات — كيف نحدّدُ هل العنصرُ فلزٌّ أم لا؟', page: 198,
  materials: ['١٠ أنابيب اختبار مع حامل', 'مخبار مدرّج ١٠ مل', 'ملاقط ومطرقة صغيرة', 'حمض الهيدروكلوريك HCl (٠٫٥ مول/لتر)', 'محلول كلوريد النحاس II (CuCl₂) ٠٫١ مول/لتر', 'فرشاة تنظيف أنابيب', 'قلم تخطيط', '٢٥ غ من: كربون، سليكون، قصدير، كبريت، حديد'],
  safety: 'ألبسُ النظّارةَ الواقيةَ والقفّازين؛ فالحمضُ ومحلولُ كلوريدِ النحاسِ مؤذيان، وأحذرُ عند استخدامِ المطرقة.',
  hyp: {
    lead: 'تُستخرجُ من الكويكباتِ عناصرُ قيّمة. كيف يعرفُ العاملونَ هل العنصرُ فلزٌّ أم لا؟ أتوقّع:',
    q: 'أتوقّعُ أنّ الفلزّاتِ تكونُ …',
    opts: [{ k: 'a', t: 'لامعةً قابلةً للطرقِ وتتفاعلُ مع الحمض' }, { k: 'b', t: 'باهتةً هشّةً لا تتفاعلُ مع شيء' }],
    good: 'a'
  },
  overview: [[0, 20, 32], [0, 3, 3]],
  build() {
    objs.s = EL.map(sample); EL.forEach((e, i) => makeTag(e.n, { w: 3.6, h: 1, pos: [X(i), 0.3, 9], bg: '#24529e', fg: '#fff' }));
    objs.rack1 = makeRack(5, [0, 0, -1], 5); objs.t1 = EL.map((e, i) => makeTube({ liquid: 0xf4f4f0, fill: 0, pos: [X(i), 0.5, -1] }));
    objs.rack2 = makeRack(5, [0, 0, -6], 5); objs.t2 = EL.map((e, i) => { const t = makeTube({ liquid: 0x3aa0b8, fill: 0, pos: [X(i), 0.5, -6] }); return t; });
    makeTag('HCl', { w: 2.4, h: 1, pos: [-15, 0.6, -1], bg: '#fff', fg: '#333' }); makeTag('CuCl₂', { w: 2.4, h: 1, pos: [-15, 0.6, -6], bg: '#fff', fg: '#333' });
    objs.hammer = makeHammer(); objs.lens = makeMagnifier(); objs.lens.group.position.set(-15, 0.5, 11); scene.add(objs.lens.group);
    objs.board = makeBoard(30, 12, [0, 0, -18]); draw();
    const bp = new Particles(new THREE.SphereGeometry(0.1, 8, 6), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.8, roughness: 0.1 }), 300); objs.bp = bp;
    lab.hooks.push((dt) => { bp.update(dt); fizz.forEach((f) => { if (Math.random() < f.rate) bp.add({ pos: V3(f.x + R(-0.3, 0.3), 1.2, f.z + R(-0.3, 0.3)), s: R(0.6, 1.2), step: (q, d) => { q.pos.y += 3 * d; return q.pos.y < 4.4; } }); }); });
  },
  steps: [
    {
      title: 'وصفُ مظهرِ العيّنات', text: 'أصفُ بالتفصيلِ مظهرَ كلِّ عيّنةٍ من حيثُ اللونُ واللمعانُ والحالة، مستعينًا بالعدسةِ المكبّرة.',
      hint: 'العدسة المكبّرة', cam: [[0, 12, 22], [0, 1, 6]], target: () => objs.lens.group,
      async run() { for (let i = 0; i < 5; i++) { await tween(500, (t) => (objs.s[i].rotation.y = t * 3)); R0[i].look = true; draw(i); sfx('tap'); } addNote('١. المظهر', 'الحديد والقصدير والسليكون لامعة، والكربون والكبريت باهتان.'); }
    },
    {
      title: 'الطرقُ بالمطرقة', text: 'أستخدمُ المطرقةَ لأتعرّفَ هشاشةَ العيّنةِ أو قابليتَها للطرق.', tip: 'أحذرُ عند استخدامِ المطرقة، وألبسُ النظّارةَ الواقية.',
      hint: 'المطرقة', cam: [[0, 12, 22], [0, 1, 6]], target: () => objs.hammer,
      async run() { for (let i = 0; i < 5; i++) { const e = EL[i], s = objs.s[i]; await carry(objs.hammer, [X(i) - 3, 3.5, 6], [0, 0, 0.6], { h: 2, ms: 400 }); await tween(140, (t) => (objs.hammer.position.y = 3.5 - 1.6 * t)); sfx(e.mal ? 'clink' : 'sand', 0.3);
          if (e.mal) await tween(300, (t) => s.scale.set(1.1 + 0.5 * t, 0.6 - 0.35 * t, 0.9 + 0.4 * t)); else { s.visible = false; for (let k = 0; k < 7; k++) { const f = new THREE.Mesh(rockGeo(k, 0.4, 1), s.material); f.scale.setScalar(R(0.2, 0.4)); f.position.set(X(i) + R(-1, 1), 0.2, 6 + R(-1, 1)); scene.add(f); } }
          await tween(140, (t) => (objs.hammer.position.y = 1.9 + 1.6 * t)); R0[i].mal = true; draw(i); }
        await carry(objs.hammer, [14, 0.5, 12], [0, 0, 0], { h: 2, ms: 500 }); addNote('٢. الطرق', 'الحديد والقصدير يتسطّحان (قابلان للطرق)، والكربون والسليكون والكبريت تتهشّم.'); },
      q: [{ p: 'ماذا تدلُّ قابليةُ الحديدِ والقصديرِ للطرق؟', o: ['أنّهما فلزّان؛ فالفلزّاتُ قابلةٌ للطرقِ والسحب', 'أنّهما لافلزّان', 'أنّهما سائلان'], a: 0, ex: 'اللافلزّاتُ الصلبةُ هشّةٌ تتكسّرُ عند الطرق، أمّا الفلزّاتُ فتتشكّل.' }]
    },
    {
      title: 'التفاعلُ مع حمضِ الهيدروكلوريك', text: 'أرقّمُ خمسةَ أنابيبِ اختبار، وأضعُ في كلٍّ منها ١ غ من عيّنةٍ مختلفة، وأضيفُ ٥ مل من محلولِ HCl. إذا تكوّنت فقاعاتٌ فهذا دليلٌ على حدوثِ تفاعلٍ كيميائي.',
      hint: 'حامل الأنابيب الأمامي', cam: [[0, 16, 26], [0, 2, -1]], target: () => objs.rack1.group,
      async run() { sfx('pour', 1.2); await tween(1000, (t) => objs.t1.forEach((tb) => tb.setFill(0.4 * t))); for (let i = 0; i < 5; i++) { if (EL[i].hcl) { fizz.push({ x: X(i), z: -1, rate: i === 3 ? 0.6 : 0.25 }); sfx('sand', 0.4); } R0[i].hcl = true; draw(i); await wait(350); }
        await wait(1200); addNote('٣. HCl', 'تكوّنت فقاعات (غاز الهيدروجين) مع الحديد بوضوح، ومع القصدير ببطء، ولم يتفاعل الكربون والسليكون والكبريت.'); },
      q: [{ p: 'ما الغازُ الذي يكوّنُ الفقاعاتِ عند تفاعلِ الحديدِ مع الحمض؟', o: ['الهيدروجين', 'الأكسجين', 'بخارُ الماء'], a: 0, ex: 'كثيرٌ من الفلزّاتِ تتفاعلُ مع الأحماضِ وتُطلقُ غازَ الهيدروجين.' }]
    },
    {
      title: 'التفاعلُ مع محلولِ كلوريدِ النحاس II', text: 'أعيدُ الخطوةَ السابقةَ باستخدامِ محلولِ CuCl₂ بدلًا من HCl، وأستمرُّ في المراقبةِ خمسَ دقائق؛ فبعضُ التغيّراتِ تظهرُ ببطء. ألاحظُ أيَّ تغيّرٍ في مظهرِ العنصر.',
      hint: 'حامل الأنابيب الخلفي', cam: [[0, 17, 26], [0, 2, -4]], target: () => objs.rack2.group,
      async run() { sfx('pour', 1.2); await tween(1000, (t) => objs.t2.forEach((tb) => tb.setFill(0.4 * t)));
        objs.cu = EL.map((e, i) => { const m = new THREE.Mesh(rockGeo(i, 0.3, 2), std({ color: e.col, metalness: e.met, roughness: 0.4 })); m.scale.setScalar(0.45); m.position.set(X(i), 1.1, -6); scene.add(m); return m; });
        FF(true); await tween(2400, (t) => { ffSet(t, `${AR2(Math.round(t * 5))} د`); EL.forEach((e, i) => { if (e.cu) { objs.cu[i].material.color.lerpColors(new THREE.Color(e.col), new THREE.Color(0xb5562e), t); objs.cu[i].material.metalness = 0.6; objs.t2[i].lmat.color.lerpColors(new THREE.Color(0x3aa0b8), new THREE.Color(0x8fc4b8), t * 0.6); } }); }, lin); FF(false);
        EL.forEach((e, i) => (R0[i].cu = true)); draw(); addNote('٤. CuCl₂', 'تكوّنت طبقة بنّية محمرّة من النحاس على الحديد والقصدير، ولم يتغيّر الكربون والسليكون والكبريت.'); },
      q: [
        { p: 'ما الخصائصُ التي تميّزُ الفلزّاتِ عن اللافلزّات في هذه التجربة؟', o: ['اللمعانُ والقابليةُ للطرقِ والتفاعلُ مع HCl ومع CuCl₂', 'اللونُ الأصفرُ فقط', 'الهشاشة'], a: 0, ex: 'الحديدُ والقصديرُ أظهرا جميعَ هذه الخصائص فهما فلزّان.' },
        { p: 'السليكونُ لامعٌ لكنّه هشٌّ ولم يتفاعل. ماذا يُسمّى؟', o: ['شبهُ فلز', 'فلزّ', 'غاز نبيل'], a: 0, ex: 'أشباهُ الفلزّاتِ لها بعضُ خصائصِ الفلزّاتِ (اللمعان) وبعضُ خصائصِ اللافلزّاتِ (الهشاشة).' }
      ]
    }
  ],
  concl: '<p>أظهرَ <b>الحديدُ والقصديرُ</b> خصائصَ الفلزّات: لامعان، وقابلان للطرق، ويتفاعلانِ مع حمضِ الهيدروكلوريك (فقاعات هيدروجين) ومع كلوريدِ النحاس (تترسّبُ عليهما طبقةُ نحاس). أمّا <b>الكربونُ والكبريتُ</b> فلافلزّانِ باهتانِ هشّانِ لا يتفاعلان، و<b>السليكونُ</b> شبهُ فلزٍّ لامعٌ لكنّه هشّ. وهكذا يستطيعُ العاملونَ في التعدينِ تحديدَ نوعِ العنصرِ من خصائصِه.</p>',
  more: 'لماذا يُعدُّ اكتشافُ الفلزّاتِ وتعدينُها على الكويكباتِ من الاكتشافاتِ المهمّة؟ وكيف يمكنُ أن تتغيّرَ حاجتُنا لبعضِ العناصرِ في المستقبل؟'
});
