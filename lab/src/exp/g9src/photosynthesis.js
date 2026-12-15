// ===== استقصاء من واقع الحياة: البناء الضوئي والتنفّس الخلوي (البروموثيمول الأزرق) — الثالث المتوسط · ص ١١٢–١١٣ =====
const BLUE = 0x2f6fd6, YEL = 0xe6d23a, GRN = 0x8fbf3a;
const TX = (i) => -6 + i * 4;
const T0 = [YEL, YEL, BLUE, BLUE], T1 = [BLUE, YEL, GRN, BLUE];
const cname = (c) => ({ [BLUE]: 'أزرق', [YEL]: 'أصفر', [GRN]: 'أخضر مصفرّ' })[c];
function elodea() { const g = new THREE.Group(); const st = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 6, 6), std({ color: 0x3f8f3a })); g.add(st); for (let i = 0; i < 18; i++) { const l = new THREE.Mesh(new THREE.PlaneGeometry(0.25, 0.7), std({ color: 0x4caf50, roughness: 0.6, side: THREE.DoubleSide })); l.position.y = -2.7 + i * 0.32; l.rotation.set(0.6, i * 2.1, 0); l.position.x = Math.cos(i * 2.1) * 0.25; l.position.z = Math.sin(i * 2.1) * 0.25; g.add(l); } g.visible = false; scene.add(g); return g; }
function makeLamp() { const g = new THREE.Group(); const base = new THREE.Mesh(new THREE.CylinderGeometry(2, 2.2, 0.6, 24), blackPlastic); base.position.y = 0.3; const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 10, 10), steel); arm.position.y = 5; const head = new THREE.Mesh(new THREE.ConeGeometry(2, 2.5, 24, 1, true), std({ color: 0x24529e, roughness: 0.4, side: THREE.DoubleSide })); head.position.set(2, 10, 0); head.rotation.z = 2.2; const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.8, 16, 12), new THREE.MeshBasicMaterial({ color: 0x666655 })); bulb.position.set(2.6, 9.4, 0); const L = new THREE.PointLight(0xfff2c0, 0, 40, 1.4); L.position.set(3, 9, 0); g.add(base, arm, head, bulb, L); g.position.set(-12, 0, 2); shadowAll(g); scene.add(g); g.userData = { bulb, L }; return g; }
function makeBox() { const b = new THREE.Mesh(new RoundedBoxGeometry(10, 11, 7, 2, 0.3), std({ color: 0x2a2a2e, roughness: 0.8 })); b.position.set(17, 5.5, -4); b.castShadow = true; scene.add(b); makeTag('مكان معتم', { w: 4, h: 1.1, pos: [17, 11.5, -0.4], face: false, bg: '#fff', fg: '#222' }); return b; }
function draw(cols, hl) { objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'بيانات أنابيب الاختبار', head: ['الأنبوب', 'المحتوى', 'المكان', 'اللون في البداية', 'اللون بعد ٤٥ دقيقة'], rows: [0, 1, 2, 3].map((i) => [AR2(i + 1), (i < 2 ? 'ماء غازي' : 'ماء') + (i % 2 === 0 ? ' + إلوديا' : ''), i < 2 ? 'مضيء' : 'معتم', cols[0][i] ? cname(cols[0][i]) : '', cols[1][i] ? cname(cols[1][i]) : '']), hl })); }
startLab({
  grade: 'الثالث المتوسط', term: 'الأول', bookPages: [112, 113],
  short: 'البناء الضوئي والتنفّس الخلوي', title: 'استقصاء: البناء الضوئي والتنفّس الخلوي — هل تقومُ النباتاتُ بالعمليتين معًا؟', page: 112,
  materials: ['٤ أنابيب اختبار (١٥٠ ملم) مع سدادات', 'حامل أنابيب اختبار', 'ماء غازي', 'محلول بروموثيمول الأزرق في علبة قطّارة', 'ماء صنبور (٢٠ مل)', 'نبات الإلوديا', 'مقصّ', 'مصباح'],
  safety: 'أضعُ النظّارةَ الواقيةَ لحمايةِ عينيَّ من الموادّ الضارّة، وأستخدمُ المقصَّ بحذر.',
  hyp: {
    lead: 'البروموثيمولُ الأزرقُ يصفرُّ عند وجودِ ثاني أكسيد الكربون. أتوقّع:',
    q: 'أتوقّعُ أنّ الإلوديا في الضوءِ تجعلُ لونَ الكاشفِ الأصفرِ …',
    opts: [{ k: 'a', t: 'يعودُ أزرقَ لأنّها تستهلكُ ثاني أكسيد الكربون في البناءِ الضوئي' }, { k: 'b', t: 'يبقى أصفرَ لأنّ النباتاتِ لا تستهلكُ ثاني أكسيد الكربون' }],
    good: 'a'
  },
  overview: [[0, 18, 34], [0, 4, 4]],
  build() {
    objs.rack = makeRack(4, [0, 0, 0], 4); objs.tubes = [0, 1, 2, 3].map((i) => makeTube({ liquid: 0xf2fbff, fill: 0, pos: [TX(i), 0.5, 0] }));
    [0, 1, 2, 3].forEach((i) => makeTag(AR2(i + 1), { w: 1.2, h: 1, pos: [TX(i), 0.3, 2.6], bg: '#24529e', fg: '#fff' }));
    objs.pl = [elodea(), elodea()]; objs.lamp = makeLamp(); objs.box = makeBox();
    objs.btb = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 3, 16), new THREE.MeshPhysicalMaterial({ color: BLUE, roughness: 0.1, transparent: true, opacity: 0.85 })); objs.btb.position.set(10, 1.5, 8); scene.add(objs.btb);
    objs.soda = makeBottle({ r: 1.6, h: 8, cap: 0x2ecc71 }); objs.soda.position.set(6, 0, 10); scene.add(objs.soda);
    objs.watch = makeStopwatch([12, 0, 12]); objs.board = makeBoard(28, 11, [0, 0, -16]); draw([[], []]);
  },
  steps: [
    {
      title: 'الماءُ والماءُ الغازي', text: 'أرقّمُ أنابيبَ الاختبارِ من ١ إلى ٤، وأضعُ ٥ مل من ماءِ الصنبورِ في كلٍّ منها، ثم أضيفُ ١٠ قطراتٍ من الماءِ الغازيِّ إلى كلٍّ من الأنبوبين ١ و٢.',
      hint: 'الماء الغازي', cam: [[2, 14, 22], [2, 4, 1]], target: () => objs.soda,
      async run() { sfx('pour', 1.2); await tween(1200, (t) => objs.tubes.forEach((tb) => tb.setFill(0.45 * t))); const p0 = objs.soda.position.clone(); for (const i of [0, 1]) { await carry(objs.soda, [TX(i) + 2, 12, 0], [0, 0, 2], { h: 2, ms: 600 }); sfx('drip'); } await carry(objs.soda, p0, [0, 0, 0], { h: 2, ms: 600 }); }
    },
    {
      title: 'إضافةُ البروموثيمول الأزرق', text: 'أضيفُ ١٠ قطراتٍ من محلولِ البروموثيمول الأزرقِ إلى أنابيبِ الاختبارِ كلِّها، وألاحظُ اللونَ في البداية.',
      hint: 'قطّارة الكاشف', cam: [[0, 13, 20], [0, 4, 0]], target: () => objs.btb,
      async run() { const p0 = objs.btb.position.clone(); for (let i = 0; i < 4; i++) { await carry(objs.btb, [TX(i) + 0.4, 10, 0], [0, 0, 2.6], { h: 2, ms: 380 }); sfx('drip'); const c0 = new THREE.Color(0xf2fbff), c1 = new THREE.Color(T0[i]); await tween(600, (t) => objs.tubes[i].lmat.color.copy(c0).lerp(c1, t)); } await carry(objs.btb, p0, [0, 0, 0], { h: 2, ms: 500 }); draw([T0, []]);
        addNote('٢. البداية', 'الأنبوبان ١ و٢ أصفران (ثاني أكسيد الكربون من الماء الغازي)، و٣ و٤ أزرقان.'); },
      q: [{ p: 'لماذا اصفرَّ الكاشفُ في الأنبوبين ١ و٢ في البداية؟', o: ['لأنّ الماءَ الغازيَّ يحتوي على ثاني أكسيد الكربونِ الذي يجعلُ المحلولَ حمضيًّا قليلًا', 'لأنّ الماءَ ساخن', 'لأنّ الكاشفَ فاسد'], a: 0, ex: 'البروموثيمولُ الأزرقُ كاشفٌ لثاني أكسيد الكربون: أزرقُ عندما يكونُ قليلًا، وأصفرُ عندما يكثر.' }]
    },
    {
      title: 'إضافةُ الإلوديا والتوزيعُ في الضوءِ والظلام', text: 'أقطعُ قطعتينِ من نباتِ الإلوديا طولُ كلٍّ منهما ١٠ سم، وأضعُ واحدةً في الأنبوب ١ وأخرى في الأنبوب ٣، وأغلقُ الأنابيبَ بالسدادات. ثم أضعُ الأنبوبين ١ و٢ في مكانٍ مضيء، والأنبوبين ٣ و٤ في مكانٍ معتم مدّةَ ٤٥ دقيقة.',
      hint: 'الإلوديا', cam: [[0, 16, 30], [0, 4, 6]], target: () => objs.rack.group,
      async run() { objs.pl[0].position.set(TX(0), 4, 0); objs.pl[1].position.set(TX(2), 4, 0); objs.pl.forEach((p) => { p.visible = true; p.scale.setScalar(0.7); }); sfx('drip');
        objs.tubes[0].group.add(objs.pl[0]); objs.pl[0].position.set(0, 4, 0); objs.tubes[2].group.add(objs.pl[1]); objs.pl[1].position.set(0, 4, 0);
        await carry(objs.tubes[0].group, [-9, 0.5, 4], null, { h: 8, ms: 700 }); await carry(objs.tubes[1].group, [-7.5, 0.5, 4], null, { h: 8, ms: 700 });
        await carry(objs.tubes[2].group, [16, 0.5, -4], null, { h: 14, ms: 700 }); await carry(objs.tubes[3].group, [18, 0.5, -4], null, { h: 14, ms: 700 });
        objs.lamp.userData.L.intensity = 60; objs.lamp.userData.bulb.material.color.set(0xfff6c8); sfx('click');
        FF(true); const bub = []; await tween(3000, (t) => { objs.watch.set(t * 2700, ''); ffSet(t, `${AR2(Math.round(t * 45))} د`); [0, 1, 2, 3].forEach((i) => { const c0 = new THREE.Color(T0[i]), c1 = new THREE.Color(T1[i]); objs.tubes[i].lmat.color.copy(c0).lerp(c1, t); }); }, lin); FF(false);
        objs.lamp.userData.L.intensity = 0; objs.lamp.userData.bulb.material.color.set(0x666655);
        for (let i = 0; i < 4; i++) await carry(objs.tubes[i].group, [TX(i), 0.5, 0], null, { h: 10, ms: 500 });
        draw([T0, T1]); addNote('٣. بعد ٤٥ دقيقة', 'الأنبوب ١ (إلوديا في الضوء) صار أزرق، و٢ بقي أصفر، و٣ (إلوديا في الظلام) صار أخضر مصفرًّا، و٤ بقي أزرق.'); },
      q: [
        { p: 'ما العمليةُ التي حدثت في الأنبوب ١ فتغيّرَ لونُه إلى الأزرق؟', o: ['البناءُ الضوئي: استهلكت الإلوديا ثاني أكسيد الكربون في الضوء', 'التنفّسُ الخلوي فقط', 'لم تحدثْ أيُّ عملية'], a: 0, ex: 'في الضوءِ تستخدمُ النباتاتُ ثاني أكسيد الكربونِ لصنعِ الغذاء، فيقلُّ تركيزُه ويعودُ الكاشفُ أزرق.' },
        { p: 'لماذا تغيّرَ لونُ الأنبوب ٣ (الإلوديا في الظلام) إلى الأخضرِ المصفرّ؟', o: ['لأنّ الإلوديا تتنفّسُ في الظلامِ فتُطلقُ ثاني أكسيد الكربون', 'لأنّها تقومُ بالبناءِ الضوئيِّ في الظلام', 'بسببِ الماءِ الغازي'], a: 0, ex: 'التنفّسُ الخلويُّ يحدثُ دائمًا، ويُطلقُ ثاني أكسيد الكربون، ويظهرُ أثرُه بوضوحٍ عندما يتوقّفُ البناءُ الضوئيُّ في الظلام.' },
        { p: 'ما الهدفُ من استخدامِ الأنبوبين ٢ و٤؟', o: ['ضوابطُ تبيّنُ أنّ تغيّرَ اللونِ سببُه النباتُ لا الضوءُ أو الظلامُ وحدَهما', 'لزيادةِ عددِ الأنابيبِ فقط', 'لتسخينِ الماء'], a: 0, ex: 'الأنبوبانِ بلا نباتٍ ولم يتغيّرْ لونُهما، فالتغيّرُ في ١ و٣ سببُه الإلوديا.' }
      ]
    }
  ],
  concl: '<p>في <b>الضوء</b> استهلكت الإلوديا ثاني أكسيد الكربونِ في <b>البناءِ الضوئي</b> فعادَ الكاشفُ أزرق (الأنبوب ١)، وفي <b>الظلام</b> أطلقت ثاني أكسيد الكربونِ في <b>التنفّسِ الخلوي</b> فاصفرَّ الكاشفُ قليلًا (الأنبوب ٣)، بينما لم يتغيّرْ لونُ الضابطين (٢ و٤). فالنباتاتُ تقومُ بالتنفّسِ الخلويِّ دائمًا، وبالبناءِ الضوئيِّ في الضوء.</p>',
  more: 'جهّزْ عرضًا شفهيًّا توضّحُ فيه كيف بيّنت التجربةُ الفرقَ بين نواتجِ البناءِ الضوئيِّ ونواتجِ التنفّسِ الخلوي.'
});
