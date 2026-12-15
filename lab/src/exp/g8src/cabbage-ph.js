// ===== استقصاء من واقع الحياة: قياس الرقم الهيدروجيني باستخدام الكواشف الطبيعية — الثاني المتوسط · ص ٥٨–٥٩ =====
const SOL = [
  { n: 'حمض الهيدروكلوريك ١٫٠ مول/لتر', s: 'حمض HCl', col: 0xe0202a, kind: 'حمض قوي', ph: 1, liq: 0xf6f6f2 },
  { n: 'خل أبيض', s: 'خل', col: 0xd8243e, kind: 'حمض متوسط القوة', ph: 3, liq: 0xf6f4ea },
  { n: 'شراب غازي غير ملوّن', s: 'شراب غازي', col: 0xb02a8e, kind: 'حمض ضعيف', ph: 4, liq: 0xf3f6f2 },
  { n: 'ماء مقطّر', s: 'ماء مقطّر', col: 0x6a5aa8, kind: 'متعادل', ph: 7, liq: 0xf2fbff },
  { n: 'محلول صودا الخبز', s: 'صودا الخبز', col: 0x1aa7a0, kind: 'قاعدة ضعيفة', ph: 8, liq: 0xf6f6f4 },
  { n: 'محلول الصابون', s: 'صابون', col: 0x1f9a4a, kind: 'قاعدة متوسطة القوة', ph: 10, liq: 0xf2f2ee },
  { n: 'أمونيا منزلية', s: 'أمونيا', col: 0xd8d22a, kind: 'قاعدة قوية', ph: 11.5, liq: 0xf6f8f6 }
];
const MIX = [4, 0, 6, 3, 1, 5, 2];   // ترتيب الأنابيب على الحامل (غير مرتّب)
const TX = (i) => -9 + i * 3;
const done = SOL.map(() => false);

function drawChart(sorted = false) {
  const order = sorted ? SOL.map((_, k) => k) : MIX;
  objs.board.draw((c, W, H) => drawTable(c, W, H, { title: sorted ? 'المحاليل مرتّبة من الأشدّ حمضية إلى الأشدّ قاعدية' : 'جدول البيانات: كاشف عصير الملفوف البنفسجي', head: ['المحلول', 'لون عصير الملفوف', 'القوّة النسبية للحمض أو القاعدة'], rows: order.map((k) => [SOL[k].s, done[k] ? '■ ' + colName(SOL[k].col) : '', done[k] ? SOL[k].kind : '']) }));
}
function colName(c) { return ({ 0xe0202a: 'أحمر', 0xd8243e: 'أحمر وردي', 0xb02a8e: 'أرجواني', 0x6a5aa8: 'بنفسجي مزرق', 0x1aa7a0: 'أزرق مخضرّ', 0x1f9a4a: 'أخضر', 0xd8d22a: 'أصفر مخضرّ' })[c]; }

function makeCabbageBottle() {
  const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 4, 24), new THREE.MeshPhysicalMaterial({ color: 0x5a3a9a, roughness: 0.1, transparent: true, opacity: 0.9 })); b.position.y = 2;
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.8, 1.4, 16), std({ color: 0x222222, roughness: 0.5 })); cap.position.y = 4.7; const tip = new THREE.Mesh(new THREE.ConeGeometry(0.25, 1, 12), std({ color: 0xeeeeee })); tip.position.y = 5.8;
  g.add(b, cap, tip); g.position.set(13, 0, 6); shadowAll(g); scene.add(g); blob(g, 2, 0.4, true); makeTag('عصير الملفوف البنفسجي', { w: 6, h: 1.1, pos: [13, 0.3, 9.4], bg: '#5a3a9a', fg: '#fff' }); return g;
}
function makeCabbage() { const g = new THREE.Group(); for (let i = 0; i < 9; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(2 - i * 0.12, 24, 16, 0, Math.PI * 2, 0, Math.PI * (0.55 + i * 0.03)), std({ color: i % 2 ? 0x6a3a8a : 0x7a4a9a, roughness: 0.6, side: THREE.DoubleSide })); l.rotation.set(R(-0.3, 0.3), R(0, 6), R(-0.3, 0.3)); g.add(l); } g.position.set(17.5, 1.8, 3); g.scale.y = 0.85; shadowAll(g); scene.add(g); return g; }

startLab({
  grade: 'الثاني المتوسط', term: 'الأول', bookPages: [58, 59],
  short: 'الرقم الهيدروجيني والكواشف', title: 'استقصاء: قياس الرقم الهيدروجيني pH باستخدام الكواشف الطبيعية', page: 58,
  materials: ['أنابيب اختبار صغيرة', 'حامل أنابيب اختبار', 'عصير ملفوف بنفسجي مركّز في علبة قطّارة', 'قوارير: أمونيا منزلية، محلول صودا الخبز، محلول الصابون، حمض الهيدروكلوريك ١٫٠ مول/لتر، خل أبيض، شراب غازي غير ملوّن، ماء مقطّر', 'قلم زيتي', 'قطّارات'],
  safety: 'الكثيرُ من الأحماضِ والقواعدِ سامّةٌ وحارقةٌ للجلد: ألبسُ النظّارةَ الواقيةَ والقفّازين، وأخبرُ معلّمي فورًا إذا انسكبت مادّة، وأغسلُ يديّ بعدَ الانتهاء.',
  hyp: {
    lead: 'الكواشفُ موادُّ يتغيّرُ لونُها بتغيّرِ الرقمِ الهيدروجيني. أتوقّعُ أنّ عصيرَ الملفوفِ البنفسجي …',
    q: 'أتوقّعُ أنّ عصيرَ الملفوفِ البنفسجيِّ …',
    opts: [{ k: 'a', t: 'يعطي ألوانًا مختلفةً للمحاليلِ الحمضيةِ والقاعديةِ والمتعادلة' }, { k: 'b', t: 'يعطي اللونَ نفسَه في جميعِ المحاليل' }],
    good: 'a'
  },
  overview: [[0, 18, 32], [0, 4, 1]],
  build() {
    objs.rack = makeRack(7, [0, 0, 0], 3);
    objs.tubes = MIX.map((k, i) => { const t = makeTube({ liquid: SOL[k].liq, fill: 0, pos: [TX(i), 0.5, 0] }); return t; });
    objs.labels = MIX.map((k, i) => { const m = makeTag(SOL[k].s, { w: 2.7, h: 0.9, pos: [TX(i), 0.3, 2.9], bg: '#fff', fg: '#222' }); m.visible = false; return m; });
    objs.drop = makeCabbageBottle(); objs.cab = makeCabbage();
    objs.bottles = new THREE.Group(); MIX.forEach((k, i) => { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 3, 16), new THREE.MeshPhysicalMaterial({ color: 0xf2f6f8, roughness: 0.1, transparent: true, opacity: 0.6 })); b.position.set(TX(i), 1.5, -6); objs.bottles.add(b); }); shadowAll(objs.bottles); scene.add(objs.bottles);
    objs.chartImg = makeBoard(12, 13, [-19, 0, -6], { rotY: 0.6 });
    objs.chartImg.draw((c, W, H) => { c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#24529e'; c.fillRect(0, 0, W, 54); c.fillStyle = '#fff'; c.font = '800 26px Tajawal'; c.fillText('مقياس الرقم الهيدروجيني pH', W / 2, 28); const rh = (H - 70) / 7; SOL.forEach((s, i) => { const y = 62 + i * rh; c.fillStyle = '#' + new THREE.Color(s.col).getHexString(); c.fillRect(20, y, 150, rh - 6); c.fillStyle = '#22303f'; c.font = '800 22px Tajawal'; c.fillText(s.kind, W / 2 + 70, y + rh / 2); }); });
    objs.board = makeBoard(26, 13, [4, 0, -17]);
  },
  steps: [
    {
      title: 'رسمُ الجدولِ وكتابةُ الأسماء', text: 'أرسمُ جدولًا لتدوينِ أسماءِ المحاليل والألوانِ التي يُسبّبُها كاشفُ الملفوف، ثم أكتبُ على كلِّ أنبوبِ اختبارٍ اسمَ المحلولِ الذي سيوضعُ فيه بالقلمِ الزيتي.',
      hint: 'لوحة البيانات', cam: [[2, 16, 22], [2, 6, -6]], target: () => objs.board.group,
      async run() { drawChart(); for (const l of objs.labels) { l.visible = true; sfx('tap'); await wait(150); } }
    },
    {
      title: 'ملءُ الأنابيبِ إلى نصفِها', text: 'أملأُ الأنابيبَ إلى نصفِها بالمحاليلِ التي سأختبرُها.',
      tip: 'إذا انسكبت أيُّ سوائلَ في منطقةِ العملِ أو على جلدي فأغسلُها بالماءِ حالًا، وأخبرُ المعلّم.',
      hint: 'زر نفّذ', cam: [[0, 14, 22], [0, 3, 0]], target: () => objs.rack.group,
      async run() { for (let i = 0; i < 7; i++) { const b = objs.bottles.children[i]; const p0 = b.position.clone(); await moveTo(b, [TX(i) + 1, 9, 0], 300, [0, 0, 1.8]); sfx('pour', 0.4); await tween(350, (t) => objs.tubes[i].setFill(0.45 * t)); await moveTo(b, p0, 250, [0, 0, 0]); } }
    },
    {
      title: 'إضافةُ كاشفِ الملفوفِ والملاحظة', text: 'أضيفُ عشرَ قطراتٍ من كاشفِ عصيرِ الملفوفِ إلى كلٍّ من المحاليل، وأرجُّ كلَّ أنبوبٍ بلطفٍ ليختلطَ العصيرُ بالمحلول، ثم أسجّلُ لونَ كلِّ محلولٍ في جدولِ البيانات.',
      hint: 'قطّارة الملفوف', cam: [[0, 13, 20], [0, 4, 0]], target: () => objs.drop,
      async run() {
        const p0 = objs.drop.position.clone();
        for (let i = 0; i < 7; i++) { const k = MIX[i], t = objs.tubes[i]; await carry(objs.drop, [TX(i) + 0.4, 10.5, 0], [0, 0, 2.7], { h: 2, ms: 380 }); sfx('drip');
          const c0 = new THREE.Color(SOL[k].liq), c1 = new THREE.Color(SOL[k].col); await tween(700, (q) => { t.lmat.color.copy(c0).lerp(c1, q); t.group.rotation.z = Math.sin(q * 18) * 0.08 * (1 - q); }); done[k] = true; drawChart(); }
        await carry(objs.drop, p0, [0, 0, 0], { h: 3, ms: 600 });
        addNote('٣. الألوان', SOL.map((s) => `${s.s}: ${colName(s.col)}`).join('، '));
      },
      q: [{ p: 'ما لونُ كاشفِ الملفوفِ في الماءِ المقطّر؟ ولماذا يهمُّ ذلك؟', o: ['بنفسجيّ مزرقّ، وهو لونُ المحلولِ المتعادلِ الذي نقارنُ به', 'أحمر لأنّه حمض', 'أصفر لأنّه قاعدة'], a: 0, ex: 'الماءُ المقطّرُ متعادل (pH = ٧)، ولونُه المرجعُ الذي نقارنُ به ألوانَ الأحماضِ والقواعد.' }]
    },
    {
      title: 'ترتيبُ المحاليلِ حسبَ مقياسِ pH', text: 'أقارنُ ملاحظاتي بجدولِ مقياسِ الرقمِ الهيدروجيني، وأعملُ قائمةً بالمحاليلِ مرتّبةً من أشدِّها حمضيّةً وانتهاءً بأشدِّها قاعديّة.',
      hint: 'حامل الأنابيب', cam: [[0, 14, 22], [0, 4, 0]], target: () => objs.rack.group,
      async run() {
        const pos = objs.tubes.map((t) => t.group.position.clone());
        for (let r = 0; r < 7; r++) { const i = MIX.indexOf(r); const t = objs.tubes[i]; await carry(t.group, [TX(r), 0.5, 5.5], null, { h: 9, ms: 450 }); objs.labels[i].position.set(TX(r), 0.3, 8.3); sfx('clink'); }
        drawChart(true); addNote('٤. الترتيب', 'من الأشد حمضية: HCl ← الخل ← الشراب الغازي ← الماء المقطر (متعادل) ← صودا الخبز ← الصابون ← الأمونيا (الأشد قاعدية).');
      },
      q: [
        { p: 'ما المحلولُ الذي كان الحمضُ فيه أقوى؟', o: ['حمضُ الهيدروكلوريك', 'الخلّ الأبيض', 'الشرابُ الغازي'], a: 0, ex: 'أعطى اللونَ الأحمرَ الأشدّ، وهو حمضٌ قويّ رقمُه الهيدروجينيُّ منخفضٌ جدًّا.' },
        { p: 'ما الأيونُ الذي يعملُ على التنظيفِ في الأمونيا والصابونِ وصودا الخبز؟', o: ['أيونُ الهيدروكسيد OH⁻', 'أيونُ الهيدرونيوم H₃O⁺', 'أيونُ الكلوريد'], a: 0, ex: 'القواعدُ تُنتجُ أيوناتِ الهيدروكسيد في الماء، وهي التي تساعدُ على إزالةِ الدهونِ والأوساخ.' },
        { p: 'لماذا كان محلولُ الصابونِ أقلَّ قاعديّةً من محلولِ الأمونيا الذي له التركيزُ نفسُه؟', o: ['لأنّ الأمونيا تُنتجُ أيوناتِ OH⁻ أكثرَ في الماء', 'لأنّ الصابونَ حمض', 'لأنّ الصابونَ لا يذوبُ أبدًا'], a: 0, ex: 'قوّةُ القاعدةِ تعتمدُ على مقدارِ أيوناتِ الهيدروكسيدِ التي تُنتجُها في المحلول.' }
      ]
    }
  ],
  concl: '<p>عصيرُ الملفوفِ البنفسجيِّ <b>كاشفٌ طبيعيّ</b> يتغيّرُ لونُه حسبَ <b>الرقمِ الهيدروجيني pH</b>: أحمرُ في الأحماضِ القويّة، وأرجوانيٌّ في الضعيفة، وبنفسجيٌّ مزرقٌّ في المتعادل، وأزرقُ مخضرٌّ وأخضرُ في القواعد، وأصفرُ في القواعدِ القويّة. ورتّبنا المحاليلَ من الأشدِّ حمضيّةً (HCl) إلى الأشدِّ قاعديّةً (الأمونيا).</p>',
  more: 'كوّنْ فرضيّةً تفسّرُ لماذا كان محلولُ الصابونِ أقلَّ قاعديّةً من محلولِ الأمونيا الذي له التركيزُ نفسُه، ثم اقترحْ طريقةً لاختبارِها.'
});
