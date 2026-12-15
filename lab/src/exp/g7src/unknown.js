// ===== استقصاء من واقع الحياة: المادة المجهولة — الأول المتوسط · ص ١٢٢–١٢٣ =====
const SUB = [
  { k: 'starch', n: 'نشاء الذرة', col: 0xfbfbf6, fizz: false, iod: true, melt: false },
  { k: 'sugar', n: 'مسحوق السكر', col: 0xffffff, fizz: false, iod: false, melt: true },
  { k: 'soda', n: 'مسحوق الخبيز', col: 0xf4f4ef, fizz: true, iod: false, melt: false },
  { k: 'unk', n: 'المادة المجهولة', col: 0xf7f5ee, fizz: true, iod: true, melt: false }
];
const WX = (i) => -9 + i * 6;           // أعمدة صينيّة الكعك
const ROWZ = [-1, 4];                   // صفّ الخل، صفّ اليود
const yes = '✔', no = '—';
const res = SUB.map(() => ({ fizz: null, iod: null, melt: null }));

function makeTin() {
  const g = new THREE.Group(); const m = std({ color: 0xb9bfc6, metalness: 0.85, roughness: 0.35 });
  const plate = new THREE.Mesh(new RoundedBoxGeometry(26, 0.5, 13, 2, 0.3), m); plate.position.y = 0.25; g.add(plate);
  SUB.forEach((_, i) => ROWZ.forEach((z) => { const pts = []; for (let k = 0; k <= 8; k++) { const t = k / 8; pts.push(new THREE.Vector2(1.6 + 0.7 * t, 0.5 + t * 1.3)); } pts.unshift(new THREE.Vector2(0, 0.5)); const w = new THREE.Mesh(new THREE.LatheGeometry(pts, 32), std({ color: 0xc8cdd3, metalness: 0.8, roughness: 0.3, side: THREE.DoubleSide })); w.position.set(WX(i) - 3.5 + 3.5 - 0.0, 0, z - 1.5); g.add(w); }));
  g.position.set(0, 0, 1.5); shadowAll(g); scene.add(g); return g;
}
function pile(col, x, z) {
  const m = new THREE.Mesh(lumpGeo(1, 0.15, x + z, 24), std({ color: col, roughness: 0.95 })); m.scale.set(1.2, 0.5, 1.2); m.position.set(x, 1.0, z); m.castShadow = true; m.visible = false; scene.add(m); return m;
}
function makeDropBottle(liq, label, pos) {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 3.2, 24), new THREE.MeshPhysicalMaterial({ color: liq, roughness: 0.1, transparent: true, opacity: 0.85 })); b.position.y = 1.6;
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.7, 1.4, 16), std({ color: 0x222222, roughness: 0.5 })); cap.position.y = 3.9;
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.25, 1, 12), std({ color: 0xeeeeee, roughness: 0.4 })); tip.position.y = 5; tip.rotation.x = Math.PI;
  tip.rotation.x = 0; g.add(b, cap, tip); g.position.set(...pos); shadowAll(g); scene.add(g); blob(g, 1.6, 0.4, true);
  makeTag(label, { w: 3.6, h: 1.1, pos: [pos[0], 0.3, pos[2] + 2.3], bg: '#fff', fg: '#333' }); return g;
}
function makeHotPlate() {
  const g = new THREE.Group(); const body = new THREE.Mesh(new RoundedBoxGeometry(8, 1.6, 8, 3, 0.3), std({ color: 0xeceff2, roughness: 0.4 })); body.position.y = 0.8;
  const top = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.4, 0.2, 40), std({ color: 0x333333, roughness: 0.4, metalness: 0.5, emissive: 0xff3300, emissiveIntensity: 0 })); top.position.y = 1.7;
  const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.5, 16), blackPlastic); knob.rotation.x = Math.PI / 2; knob.position.set(2.5, 0.8, 4.1);
  g.add(body, top, knob); g.position.set(20, 0, -1); shadowAll(g); scene.add(g); blob(g, 5.5, 0.4, false); g.userData.top = top; return g;
}

let foam = null;
async function dropOn(bottle, i, row, onReact) {
  const x = WX(i), z = ROWZ[row];
  await carry(bottle, [x + 0.6, 6, z], [0, 0, 2.6], { h: 3, ms: 600 }); sfx('drip'); setTimeout(() => sfx('drip'), 200);
  await onReact(x, z); await wait(300);
}

startLab({
  grade: 'الأول المتوسط', term: 'الأول', bookPages: [122, 123],
  short: 'المادة المجهولة', title: 'استقصاء: المادة المجهولة — ما المركّباتُ الموجودةُ فيها؟', page: 122,
  materials: ['أنابيب اختبار (٤)', 'نشاء الذرة', 'مسحوق السكر', 'مسحوق الخبيز (بيكربونات الصوديوم)', 'مادة مجهولة التركيب', 'ملاعق صغيرة (٣)', 'قطّارة (٢)', 'محلول اليود', 'الخل الأبيض', 'سخّان كهربائي', 'كأس سعة ٢٥٠ مل وماء', 'ماسك أنابيب', 'صينية كعك'],
  safety: 'أنتبهُ عند حملِ الأجسامِ الساخنة، وأبعدُ أنبوبَ الاختبارِ عن وجهي ووجوهِ زملائي في أثناءِ التسخين. أحذرُ من تذوّقِ المواد، واليودُ يصبغُ الملابسَ والجلد.',
  hyp: {
    lead: 'بعضُ المركّباتِ تُطلقُ غازاتٍ عند تفاعلِها مع سوائلَ معيّنة، وبعضُها يعطي ألوانًا مميّزة، وبعضُها ينصهرُ بالتسخين. أتوقّع:',
    q: 'يمكنُني أن أتعرّفَ المركّباتِ في المادّةِ المجهولةِ عن طريقِ …',
    opts: [{ k: 'a', t: 'مقارنةِ نتائجِ اختباراتِها بنتائجِ المركّباتِ المعروفة' }, { k: 'b', t: 'النظرِ إلى لونِها الأبيضِ فقط' }],
    good: 'a'
  },
  overview: [[4, 30, 40], [3, 2, 2]],
  build() {
    objs.tin = makeTin();
    objs.piles = SUB.map((s, i) => ROWZ.map((z) => pile(s.col, WX(i), z)));
    SUB.forEach((s, i) => makeTag(s.n, { w: 5.4, h: 1.3, pos: [WX(i), 0.3, -6.8], bg: i === 3 ? '#8e44ad' : '#24529e', fg: '#fff' }));
    makeTag('الخل', { w: 2.6, h: 1, pos: [-14, 0.6, -1], bg: '#fff', fg: '#333' }); makeTag('اليود', { w: 2.6, h: 1, pos: [-14, 0.6, 4], bg: '#fff', fg: '#333' });
    objs.vin = makeDropBottle(0xf3f1e6, 'الخل الأبيض', [-12, 0, 12]); objs.iod = makeDropBottle(0x7a3d10, 'محلول اليود', [-7, 0, 12]);
    objs.spoon = new THREE.Group(); const sp = new THREE.Mesh(new THREE.SphereGeometry(0.6, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), steel); sp.rotation.x = Math.PI; const hd = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 5, 8), steel); hd.rotation.z = Math.PI / 2; hd.position.x = 3; objs.spoon.add(sp, hd); objs.spoon.position.set(0, 0.6, 12); shadowAll(objs.spoon); scene.add(objs.spoon);
    objs.hot = makeHotPlate();
    objs.beaker = new Beaker({ r: 3, h: 6, max: 250 }); objs.beaker.group.position.set(20, 1.8, -1); scene.add(objs.beaker.group); objs.beaker.setMl(125);
    objs.tubes = SUB.map((s, i) => { const t = makeTube({ liquid: 0xffffff, fill: 0.12, pos: [14 + i * 2, 0, 9] }); t.lmat.color.set(0xf8f8f2); t.lmat.opacity = 1; t.lmat.roughness = 0.9; return t; });
    objs.board = makeBoard(28, 12, [2, 0, -18]);
    foam = new Particles(new THREE.SphereGeometry(0.16, 8, 6), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.2, transparent: true, opacity: 0.85 }), 400);
    lab.hooks.push((dt) => foam.update(dt));
    drawRes();
  },
  steps: [
    {
      title: 'رسمُ جدولِ البيانات', text: 'أرسمُ جدولَ «الكشف عن وجود المركّبات» في دفترِ العلوم لأسجّلَ فيه نتائجي بعنايةٍ بعدَ كلِّ خطوة.',
      hint: 'لوحة البيانات', cam: [[2, 20, 12], [2, 14, -18]], target: () => objs.board.group,
      async run() { drawRes(); sfx('tap'); }
    },
    {
      title: 'اختبارُ الخل (الفقاعات)', text: 'أضعُ مقدارَ ملعقةٍ من نشاءِ الذرةِ ومسحوقِ السكرِ ومسحوقِ الخبيزِ في صينيّةِ الكعكِ أكوامًا منفصلة، ثم أضيفُ قطرةً من الخلِّ الأبيضِ إلى كلٍّ منها، وأسجّلُ ملاحظاتي.',
      hint: 'قطّارة الخل', cam: [[-2, 20, 24], [-2, 1, 1]], target: () => objs.vin,
      async run() {
        for (let i = 0; i < 3; i++) { await carry(objs.spoon, [WX(i) - 3, 2.5, ROWZ[0]], null, { h: 2, ms: 450 }); objs.piles[i][0].visible = true; objs.piles[i][1].visible = true; sfx('sand', 0.3); }
        await carry(objs.spoon, [0, 0.6, 12], null, { h: 2, ms: 450 });
        const p0 = objs.vin.position.clone();
        for (let i = 0; i < 3; i++) await dropOn(objs.vin, i, 0, async (x, z) => { res[i].fizz = SUB[i].fizz; drawRes(); if (SUB[i].fizz) await fizz(x, z); else await wait(600); });
        await carry(objs.vin, p0, [0, 0, 0], { h: 3, ms: 600 });
        addNote('٢. اختبار الخل', 'تكوّنت فقاعات مع مسحوق الخبيز فقط (يطلق غاز ثاني أكسيد الكربون).');
      },
      q: [{ p: 'أيُّ المركّباتِ الثلاثةِ أطلقَ فقاعاتٍ عند إضافةِ الخل؟', o: ['مسحوقُ الخبيز', 'نشاءُ الذرة', 'مسحوقُ السكر'], a: 0, ex: 'مسحوقُ الخبيز (بيكربونات الصوديوم) يتفاعلُ مع الخلِّ ويُطلقُ غازَ ثاني أكسيد الكربون.' }]
    },
    {
      title: 'اختبارُ اليود (اللون الأزرق)', text: 'أضعُ مرّةً أخرى مقدارَ ملعقةٍ من كلِّ مركّب، وأضيفُ قطرةً من محلولِ اليودِ إلى كلٍّ منها، وأسجّلُ ملاحظاتي.',
      hint: 'قطّارة اليود', cam: [[-2, 20, 26], [-2, 1, 3]], target: () => objs.iod,
      async run() {
        const p0 = objs.iod.position.clone();
        for (let i = 0; i < 3; i++) await dropOn(objs.iod, i, 1, async (x, z) => { res[i].iod = SUB[i].iod; drawRes(); await stain(objs.piles[i][1], SUB[i].iod); });
        await carry(objs.iod, p0, [0, 0, 0], { h: 3, ms: 600 });
        addNote('٣. اختبار اليود', 'تحوّل نشاء الذرة إلى الأزرق الداكن، وبقي السكر ومسحوق الخبيز بلون اليود البنّي.');
      },
      q: [{ p: 'أيُّ المركّباتِ تحوّلَ لونُه إلى الأزرقِ الداكنِ مع اليود؟', o: ['نشاءُ الذرة', 'مسحوقُ السكر', 'مسحوقُ الخبيز'], a: 0, ex: 'اليودُ كاشفٌ للنشا؛ يتحوّلُ لونُه من البنّيِّ إلى الأزرقِ المسودِّ عند وجودِ النشا.' }]
    },
    {
      title: 'اختبارُ التسخين', text: 'أضعُ مقدارًا من كلِّ مركّبٍ في أنبوبِ اختبارٍ منفصل، وأمسكُ الأنبوبَ بالماسكِ مع ارتداءِ القفّازِ الحراري، وأسخّنُه بهدوءٍ في كأسِ ماءٍ يغلي على السخّانِ الكهربائي.',
      tip: 'أبعدُ فوهةَ الأنبوبِ عن وجهي ووجوهِ زملائي في أثناءِ التسخين.',
      hint: 'السخّان الكهربائي', cam: [[14, 22, 36], [17, 4, 1]], target: () => objs.hot,
      async run() {
        objs.hot.userData.top.material.emissiveIntensity = 0.22; sfx('click');
        const bub = () => { if (Math.random() < 0.5) foam.add({ pos: V3(20 + R(-2, 2), 2.4, -1 + R(-2, 2)), s: R(0.4, 1), step: (q, dt) => { q.pos.y += 4 * dt; return q.pos.y < 1.8 + objs.beaker.level() + 0.3; } }); };
        lab.hooks.push(bub);
        for (let i = 0; i < 3; i++) { const t = objs.tubes[i]; const p0 = t.group.position.clone(); await carry(t.group, [19 + (i - 1) * 1.6, 3.2, -1], null, { h: 6, ms: 700 });
          await tween(1300, (k) => { if (SUB[i].melt) { t.lmat.color.setRGB(1, 1 - 0.12 * k, 1 - 0.45 * k); t.lmat.opacity = 1 - 0.35 * k; t.lmat.roughness = 0.9 - 0.8 * k; } });
          res[i].melt = SUB[i].melt; drawRes(); sfx('tap'); await carry(t.group, p0, null, { h: 6, ms: 700 }); }
        lab.hooks.splice(lab.hooks.indexOf(bub), 1); objs.hot.userData.top.material.emissiveIntensity = 0;
        addNote('٤. اختبار التسخين', 'السكر وحده انصهر وأصبح سائلًا لزجًا شفافًا عند التسخين.');
      },
      q: [{ p: 'أيُّ المركّباتِ انصهرَ عند تسخينِه؟', o: ['مسحوقُ السكر', 'نشاءُ الذرة', 'مسحوقُ الخبيز'], a: 0, ex: 'ينصهرُ السكرُ ويتحوّلُ إلى سائلٍ لزجٍ عند التسخين، بينما لا يحدثُ ذلك للنشا ولا لمسحوقِ الخبيز في هذه الظروف.' }]
    },
    {
      title: 'اختبارُ المادّةِ المجهولة', text: 'أكرّرُ الاختباراتِ الثلاثةَ (الخل، اليود، التسخين) على المادّةِ المجهولة، ثم أقارنُ نتائجَها بنتائجِ المركّباتِ المعروفة.',
      hint: 'المادة المجهولة', cam: [[6, 22, 28], [6, 1, 1]], target: () => objs.piles[3][0],
      async run() {
        objs.piles[3][0].visible = objs.piles[3][1].visible = true; sfx('sand', 0.3); await wait(300);
        let p0 = objs.vin.position.clone(); await dropOn(objs.vin, 3, 0, async (x, z) => { res[3].fizz = true; drawRes(); await fizz(x, z); }); await carry(objs.vin, p0, [0, 0, 0], { h: 3, ms: 500 });
        p0 = objs.iod.position.clone(); await dropOn(objs.iod, 3, 1, async () => { res[3].iod = true; drawRes(); await stain(objs.piles[3][1], true); }); await carry(objs.iod, p0, [0, 0, 0], { h: 3, ms: 500 });
        objs.hot.userData.top.material.emissiveIntensity = 0.22; const t = objs.tubes[3]; const tp = t.group.position.clone(); await carry(t.group, [20, 3.2, -1], null, { h: 6, ms: 700 }); await wait(1000); res[3].melt = false; drawRes(); await carry(t.group, tp, null, { h: 6, ms: 700 }); objs.hot.userData.top.material.emissiveIntensity = 0;
        addNote('٥. المادة المجهولة', 'كوّنت فقاعات مع الخل، وتحوّلت إلى الأزرق مع اليود، ولم تنصهر بالتسخين.');
      },
      q: [
        { p: 'اعتمادًا على البيانات، ما المركّباتُ الموجودةُ في المادّةِ المجهولة؟', o: ['مسحوقُ الخبيزِ ونشاءُ الذرة', 'مسحوقُ السكرِ فقط', 'نشاءُ الذرةِ ومسحوقُ السكر'], a: 0, ex: 'الفقاعاتُ مع الخلِّ تدلُّ على مسحوقِ الخبيز، واللونُ الأزرقُ مع اليودِ يدلُّ على النشا، وعدمُ الانصهارِ يدلُّ على غيابِ السكر.' },
        { p: 'كيف عرفتَ أنّ السكرَ غيرُ موجودٍ في المادّةِ المجهولة؟', o: ['لأنّها لم تنصهرْ عند التسخين', 'لأنّها بيضاء', 'لأنّها كوّنت فقاعات'], a: 0, ex: 'الاختبارُ المميِّزُ للسكرِ هنا هو الانصهارُ بالتسخين، ولم يحدث.' }
      ]
    }
  ],
  concl: '<p>لكلِّ مركّبٍ <b>خواصُّ كيميائيةٌ</b> مميّزةٌ يمكنُ استعمالُها للتعرّفِ عليه: مسحوقُ الخبيزِ يُطلقُ غازًا (فقاعات) مع الخل، والنشا يعطي لونًا أزرقَ داكنًا مع اليود، والسكرُ ينصهرُ بالتسخين. وبمقارنةِ نتائجِ المادّةِ المجهولةِ بهذه النتائج استنتجنا أنّها تحتوي على <b>مسحوقِ الخبيزِ ونشاءِ الذرة</b> (مثل البيكنج بودر).</p>',
  more: 'ما الذي تستنتجُه إذا اختبرتَ «البيكنج بودر» في منزلك ووجدتَ أنّه يُطلقُ فقاعاتٍ مع الخل، ويتحوّلُ إلى الأزرقِ مع اليود، ولا ينصهرُ عند تسخينه؟'
});

async function fizz(x, z) {
  sfx('sand', 1.5);
  await tween(1500, () => { for (let n = 0; n < 4; n++) foam.add({ pos: V3(x + R(-0.9, 0.9), 1.2, z + R(-0.9, 0.9)), s: R(0.5, 1.3), life: R(1, 2), step: (q, dt) => { q.life -= dt; q.pos.y += 0.6 * dt; q.s *= 0.995; return q.life > 0; } }); }, lin);
}
async function stain(m, blue) {
  const c0 = m.material.color.clone(), c1 = new THREE.Color(blue ? 0x141433 : 0xb5651d);
  await tween(1100, (t) => m.material.color.copy(c0).lerp(c1, t));
}
function drawRes() {
  const f = (v) => v === null ? '' : v ? yes : no;
  objs.board && objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'الكشف عن وجود المركّبات', head: ['المادة المراد اختبارها', 'تكوّن فقاعات مع الخل', 'تتحوّل إلى أزرق مع اليود', 'تنصهر عندما تُسخَّن'], rows: SUB.map((s, i) => [s.n, f(res[i].fizz), f(res[i].iod), f(res[i].melt)]) }));
}
