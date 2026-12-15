// ===== التجربة الاستهلالية: ملاحظة الصخر — الأول المتوسط · ص ١٣٣ =====
function graniteTex() {
  return canvasTex(1024, 1024, (c, w, h) => {
    c.fillStyle = '#d9cfc8'; c.fillRect(0, 0, w, h);
    const blob = (col, n, s0, s1, a = 1) => { for (let i = 0; i < n; i++) { c.globalAlpha = a; c.fillStyle = col; c.beginPath(); const x = R(0, w), y = R(0, h), s = R(s0, s1); c.moveTo(x + s, y); for (let k = 1; k < 7; k++) { const an = k / 7 * 6.28; c.lineTo(x + Math.cos(an) * s * R(0.6, 1.2), y + Math.sin(an) * s * R(0.6, 1.2)); } c.closePath(); c.fill(); } c.globalAlpha = 1; };
    blob('#e9a59a', 260, 14, 34);        // فلسبار وردي
    blob('#f3f1ee', 180, 10, 26);        // فلسبار أبيض
    blob('#b9c3c9', 220, 9, 22, 0.85);   // كوارتز زجاجي رمادي
    blob('#141414', 240, 4, 13);         // مايكا سوداء
    noise(c, w, h, 30000, '#000', 0.04, 0.12, 1, 2);
  });
}
function rockMat(base, spots) { return std({ roughness: 0.85, map: canvasTex(512, 512, (c, w, h) => { c.fillStyle = base; c.fillRect(0, 0, w, h); spots.forEach(([col, n, s]) => noise(c, w, h, n, col, 0.2, 0.6, s * 0.5, s)); }) }); }

function makeGranite() {
  const g = new THREE.Group();
  const tex = graniteTex();
  const mat = new THREE.MeshPhysicalMaterial({ map: tex, roughness: 0.55, clearcoat: 0.35, clearcoatRoughness: 0.4 });
  const m = new THREE.Mesh(rockGeo(7, 0.3), mat); m.scale.set(3.6, 2.3, 3); m.castShadow = m.receiveShadow = true; g.add(m);
  // لمعان بقع المايكا
  const sp = new THREE.Points(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 160 }, () => { const v = V3(R(-1, 1), R(-1, 1), R(-1, 1)).normalize().multiplyScalar(3.05); return V3(v.x * 1.25, v.y * 0.75, v.z); })), new THREE.PointsMaterial({ color: 0xffffff, size: 0.12, transparent: true, opacity: 0.0 }));
  g.add(sp); g.userData.sp = sp; g.position.set(-14, 2.4, 8); scene.add(g); blob(g, 4.5, 0.45, true); return g;
}

function makeLineup() {
  const rs = [
    { n: 'بازلت', m: rockMat('#3a3b3d', [['#1c1c1e', 9000, 2], ['#555', 4000, 2]]), s: 2.1 },
    { n: 'جرانيت', m: new THREE.MeshPhysicalMaterial({ map: graniteTex(), roughness: 0.55, clearcoat: 0.3 }), s: 2.2 },
    { n: 'حجر رملي', m: rockMat('#c9a26b', [['#a87d45', 9000, 2], ['#e6c99a', 6000, 2]]), s: 2.2 },
    { n: 'رخام', m: rockMat('#efece6', [['#c9c4bd', 3000, 6], ['#9a958e', 900, 3]]), s: 2.0 }
  ];
  return rs.map((r, i) => { const m = new THREE.Mesh(rockGeo(i * 5 + 2, 0.3), r.m); m.scale.set(r.s, r.s * 0.7, r.s); m.position.set(2 + i * 6, r.s * 0.7, -4); m.castShadow = m.receiveShadow = true; m.visible = false; scene.add(m); blob(m, r.s * 1.4, 0.4, false);
    const tg = makeTag(['أ', 'ب', 'ج', 'د'][i], { w: 1.6, h: 1.4, pos: [2 + i * 6, 0.3, 0], bg: '#24529e', fg: '#fff' }); tg.visible = false; m.userData.tag = tg; m.userData.n = r.n; return m; });
}

startLab({
  grade: 'الأول المتوسط', term: 'الأول',
  short: 'ملاحظة الصخر', title: 'ملاحظة الصخر — ممَّ يتكوّنُ الصخرُ اللامع؟', page: 133,
  materials: ['صخر لامع من المعلّم', 'عدسة مكبّرة', 'دفتر العلوم'],
  safety: 'أتعاملُ مع الصخورِ بلطفٍ، ولا أطرقُها أو أرميها، وأغسلُ يديّ بعدَ الانتهاء.',
  hyp: {
    lead: 'يلمعُ الصخرُ في ضوءِ الشمس، وفيه قطعٌ زجاجيةٌ واضحةٌ وأخرى وردية. أتوقّع:',
    q: 'أتوقّعُ أنّ هذا الصخرَ …',
    opts: [{ k: 'a', t: 'يتكوّنُ من بلّوراتِ معادنَ مختلفةٍ متداخلة' }, { k: 'b', t: 'مادّةٌ واحدةٌ متجانسةٌ لا أجزاءَ فيها' }],
    good: 'a'
  },
  overview: [[-4, 20, 34], [-4, 2, 2]],
  build() {
    objs.rock = makeGranite();
    objs.lens = makeMagnifier(); objs.lens.group.position.set(-6, 0.5, 14); scene.add(objs.lens.group);
    objs.tray = new THREE.Mesh(new RoundedBoxGeometry(26, 0.4, 8, 2, 0.2), std({ color: 0x3a2f28, roughness: 0.8 })); objs.tray.position.set(11, 0.2, -4); objs.tray.receiveShadow = true; scene.add(objs.tray); objs.tray.visible = false;
    objs.lineup = makeLineup();
    objs.board = makeBoard(20, 11, [-18, 0, -14], { rotY: 0.35 });
  },
  steps: [
    {
      title: 'الحصولُ على الصخرِ والعدسة', text: 'أحصلُ على صخرٍ لامعٍ من معلّمي، وعلى عدسةٍ مكبّرة. أُديرُ الصخرَ في الضوءِ وألاحظُ البقعَ اللامعة.',
      hint: 'الصخر', cam: [[-12, 10, 20], [-14, 2.5, 8]], target: () => objs.rock,
      async run() { const sp = objs.rock.userData.sp; await tween(2200, (t) => { objs.rock.rotation.y = t * 2.4; sp.material.opacity = 0.9 * Math.abs(Math.sin(t * 9)); }); sp.material.opacity = 0.35;
        addNote('١. الملاحظة الأولى', 'الصخر لامع ومرقّط بألوان متعددة: وردي، أبيض، رمادي زجاجي، وأسود لامع.'); }
    },
    {
      title: 'المشاهدةُ بالعدسةِ المكبّرة', text: 'أشاهدُ الصخرَ باستخدامِ العدسةِ المكبّرة، وأسجّلُ أكبرَ قدرٍ من خصائصِه: الألوانَ، وأشكالَ القطع، وأحجامَها، وكيف ترتبطُ ببعضها.',
      hint: 'العدسة المكبّرة', cam: [[-12, 11, 20], [-14, 2.5, 8]], target: () => objs.lens.group,
      async run() {
        const L = { m: objs.lens, target: V3(-14, 3.2, 9.5), dist: 3.2, fov: 30, k: 0 }; lenses.push(L);
        const pose = lensPose(V3(-14, 3.2, 9.5), [-12, 11, 20], 0.38); await moveTo(objs.lens.group, pose.p, 1000, pose.r); await tween(600, (t) => (L.k = t));
        const spots = [[-15, 3.6, 9.2], [-13, 3.4, 10], [-14.6, 2.6, 10.6], [-14, 3.2, 9.5]];
        for (const p of spots) { await tween(1200, () => L.target.lerp(V3(...p), 0.07)); sfx('tap'); }
        objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'خصائص الصخر', head: ['ما أشاهده', 'الوصف'], rows: [['قطع وردية', 'كبيرة، معتمة'], ['قطع زجاجية', 'رمادية شفّافة'], ['بقع سوداء', 'لامعة، رقيقة'], ['الترتيب', 'متداخلة بإحكام'], ['الحجم', 'بلّورات ظاهرة بالعين']] }));
        await tween(400, (t) => (L.k = 1 - t)); await moveTo(objs.lens.group, [-6, 0.5, 14], 700, [0, 0, 0]);
        addNote('٢. بالعدسة', 'قطع زجاجية رمادية (كوارتز)، قطع وردية وبيضاء (فلسبار)، بقع سوداء لامعة (مايكا)؛ كلها بلّورات متداخلة بإحكام.');
      },
      q: [
        { p: 'ماذا تمثّلُ القطعُ المختلفةُ الألوانِ التي شاهدتَها بالعدسة؟', o: ['بلّوراتِ معادنَ مختلفة', 'قطعًا من البلاستيك', 'فقاعاتِ هواء'], a: 0, ex: 'الصخرُ خليطٌ من معادن: الكوارتز (زجاجي)، والفلسبار (وردي/أبيض)، والمايكا (سوداء لامعة).' },
        { p: 'ما سببُ لمعانِ الصخرِ في الضوء؟', o: ['البقعُ اللامعةُ من معدنِ المايكا وأسطحُ البلّورات', 'وجودُ الماءِ عليه', 'لأنّه ساخن'], a: 0, ex: 'أسطحُ البلّوراتِ المستويةُ ورقائقُ المايكا تعكسُ الضوءَ فيلمعُ الصخر.' }
      ]
    },
    {
      title: 'إعادةُ الصخرِ إلى المعلّم', text: 'أعيدُ الصخرَ إلى معلّمي، فيضعُه بين مجموعةٍ من الصخورِ الأخرى.',
      hint: 'الصخر', cam: [[6, 18, 26], [8, 2, -3]], target: () => objs.rock,
      async run() { objs.tray.visible = true; objs.lineup.forEach((m) => { m.visible = true; m.userData.tag.visible = true; });
        const target = objs.lineup[1]; target.visible = false; await carry(objs.rock, [target.position.x, 1.8, target.position.z], [0, 0.8, 0], { h: 5, ms: 1200 }); objs.rock.scale.setScalar(0.72); sfx('tap'); }
    },
    {
      title: 'وصفُ الصخرِ ليتعرّفَه الآخرون', text: 'أصفُ الصخرَ الذي معي بطريقةٍ تمكّنُ طلابًا آخرين من تعرّفِه وتمييزِه من بينِ مجموعةِ الصخورِ الأخرى.',
      hint: 'زر نفّذ', cam: [[8, 16, 22], [8, 2, -3]], target: () => objs.tray,
      async run() { const k = await choose('أيُّ وصفٍ يميّزُ صخري عن بقيّةِ الصخورِ تمامًا؟', ['صخرٌ فاتحٌ مرقّط ببلّوراتٍ ظاهرةٍ وردية وبيضاء وزجاجية مع بقعٍ سوداءَ لامعةٍ متداخلةٍ بإحكام', 'صخرٌ قاسٍ', 'صخرٌ له لون']);
        if (k !== 0) { await choose('هذا الوصفُ ينطبقُ على أكثرِ من صخر! الوصفُ الجيّدُ يذكرُ اللونَ وحجمَ البلّوراتِ وأنواعَها وترتيبَها. أعيدُ المحاولة:', ['صخرٌ فاتحٌ مرقّط ببلّوراتٍ ظاهرةٍ وردية وبيضاء وزجاجية مع بقعٍ سوداءَ لامعةٍ متداخلةٍ بإحكام']); }
        await tween(1200, (t) => objs.rock.position.y = 1.8 + Math.sin(t * Math.PI) * 1.2); sfx('clink');
        addNote('٤. وصف الصخر', 'صخر فاتح مرقّط ببلّورات ظاهرة وردية وبيضاء وزجاجية مع بقع سوداء لامعة، متداخلة بإحكام (الصخر «ب» في المجموعة).'); },
      q: [{ p: 'كيف تجمّعت أجزاءُ هذا الصخرِ لتشكّلَه؟', o: ['تبلورت المعادنُ ببطءٍ من صهارةٍ بردت داخلَ الأرض، فنمت البلّوراتُ وتلاحمت', 'التصقت حبيباتُ رملٍ بعضُها ببعض', 'تجمّدَ ماءٌ ملوّن'], a: 0, ex: 'البلّوراتُ الكبيرةُ المتداخلةُ تدلُّ على تبريدٍ بطيءٍ لصهارةٍ داخلَ الأرض، كما في صخرِ الجرانيت. (تفسيرٌ مقترح)' }]
    }
  ],
  concl: '<p>الصخرُ اللامعُ ليس مادّةً واحدة، بل يتكوّنُ من <b>بلّوراتِ معادنَ مختلفة</b>: قطعٍ زجاجيةٍ من الكوارتز، وقطعٍ ورديةٍ وبيضاءَ من الفلسبار، وبقعٍ سوداءَ لامعةٍ من المايكا، متداخلةٍ بإحكام. ويدلُّ كِبَرُ البلّوراتِ وتلاحمُها على أنّه تكوّنَ من تبريدٍ بطيءٍ لصهارةٍ داخلَ الأرض، مثل <b>الجرانيت</b>.</p>',
  more: 'ارسمْ في دفترِ العلوم ما شاهدتَه بالعدسة، وضعْ عنوانًا لكلِّ نوعٍ من البلّورات.'
});
