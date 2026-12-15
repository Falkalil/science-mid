// ===== استقصاء من واقع الحياة (صمّم بنفسك): صمّم سفينتك — الثاني المتوسط · ص ٩٤–٩٥ =====
const BL = 8, BWd = 6, BHt = 4, BOAT = 10, MG = 5;   // السفينة ٨×٦×٤ سم وكتلتها ١٠ غ، الكرة ٥ غ
const TW = 30, TD = 20, TH = 10, WL = 6;
const draft = (m) => m / (BL * BWd);                  // عمق الغاطس (سم) = الحجم المزاح ÷ مساحة القاعدة

function makeTub() {
  const g = new THREE.Group(); const walls = glassBox(TW, TH, TD, 0.08); walls.position.y = TH / 2 + 0.3; g.add(walls);
  const base = new THREE.Mesh(new RoundedBoxGeometry(TW + 0.6, 0.6, TD + 0.6, 2, 0.2), std({ color: 0x3a4654, roughness: 0.5 })); base.position.y = 0.3; g.add(base);
  const water = new THREE.Mesh(new THREE.BoxGeometry(TW - 0.3, WL - 0.6, TD - 0.3), new THREE.MeshPhysicalMaterial({ color: 0x2f8fc8, roughness: 0.08, transparent: true, opacity: 0.38, depthWrite: false })); water.position.y = 0.6 + (WL - 0.6) / 2; water.renderOrder = 2;
  const surf = new THREE.Mesh(new THREE.PlaneGeometry(TW - 0.3, TD - 0.3), new THREE.MeshPhysicalMaterial({ color: 0x6fc0ea, roughness: 0.02, transparent: true, opacity: 0.5, depthWrite: false, clearcoat: 1 })); surf.rotation.x = -Math.PI / 2; surf.position.y = WL; surf.renderOrder = 3;
  const back = new THREE.Mesh(new THREE.PlaneGeometry(TW + 14, TH + 14), std({ color: 0x1c2a3e, roughness: 0.9 })); back.position.set(0, TH / 2 + 4, -TD / 2 - 5);
  g.add(water, surf, back); scene.add(g); blob(g, 20, 0.35, false); return g;
}
function makeBoat() {
  const g = new THREE.Group(); const foil = std({ color: 0xc9ced4, metalness: 0.85, roughness: 0.35, side: THREE.DoubleSide });
  const bottom = new THREE.Mesh(new THREE.PlaneGeometry(BL, BWd), foil); bottom.rotation.x = -Math.PI / 2; g.add(bottom);
  [[0, BHt / 2, BWd / 2, 0, BL], [0, BHt / 2, -BWd / 2, 0, BL], [BL / 2, BHt / 2, 0, Math.PI / 2, BWd], [-BL / 2, BHt / 2, 0, Math.PI / 2, BWd]].forEach(([x, y, z, r, w]) => { const s = new THREE.Mesh(new THREE.PlaneGeometry(w, BHt), foil); s.position.set(x, y, z); s.rotation.y = r; g.add(s); });
  const rimM = std({ color: 0xb5bcc4, metalness: 0.9, roughness: 0.3 }); const rim = new THREE.Mesh(new THREE.TorusGeometry(1, 0.08, 6, 4), rimM); rim.scale.set(BL / 1.41, BWd / 1.41, 1); rim.rotation.set(Math.PI / 2, 0, Math.PI / 4); rim.position.y = BHt; g.add(rim);
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(14, 10), foil); sheet.rotation.x = -Math.PI / 2; sheet.position.y = 0.05; g.add(sheet); g.userData.sheet = sheet;
  g.children.forEach((c) => c !== sheet && (c.visible = false)); shadowAll(g); scene.add(g); g.position.set(-24, 0.05, 10); return g;
}
const marbles = [];
function marble(i) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.6, 20, 14), new THREE.MeshPhysicalMaterial({ color: [0x3a8ee6, 0xe64a3a, 0x3ae67a, 0xe6c23a][i % 4], roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.85 })); m.castShadow = true; m.position.set(16 + (i % 6) * 1.3, 0.6 + Math.floor(i / 30) * 1.1, 6 + Math.floor((i % 30) / 6) * 1.3); scene.add(m); marbles.push(m); return m; }
function boatY(load) { return WL - draft(BOAT + load); }
let load = 0;
async function addMarbles(n, rows, label) {
  const boat = objs.boat;
  for (let k = 0; k < n; k++) { const i = load / MG; const m = marbles[i]; const lx = -BL / 2 + 1 + (i % 6) * 1.2, lz = -BWd / 2 + 1 + Math.floor(i / 6) % 4 * 1.3, ly = 0.6 + Math.floor(i / 24) * 1.1;
    await carry(m, [boat.position.x + lx, boat.position.y + ly + 2, boat.position.z + lz], null, { h: 3, ms: 200 }); boat.attach(m); m.position.set(lx, ly, lz); load += MG; sfx('clink');
    const y = boatY(load); await tween(160, (t) => { boat.position.y = boat.position.y + (y - boat.position.y) * t; }); }
  if (rows) { rows.push([label, AR2(load) + ' غ', AR2(BOAT + load) + ' سم³', AR2(draft(BOAT + load).toFixed(1)) + ' سم', draft(BOAT + load) < BHt ? 'تطفو ✔' : 'تغرق ✘']); objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'سفينة ٨ × ٦ × ٤ سم (كتلتها ١٠ غ)', head: ['المحاولة', 'كتلة الحمولة', 'حجم الماء المُزاح', 'عمق الغاطس', 'النتيجة'], rows, hl: rows.length - 1 })); }
}
startLab({
  grade: 'الثاني المتوسط', term: 'الأول', bookPages: [94, 95],
  short: 'صمّم سفينتك', title: 'استقصاء: صمّم سفينتك — ما حجمُ السفينةِ اللازمُ لتحملَ حمولتَها وتطفو؟', page: 94,
  materials: ['ميزان', 'كوبان بلاستيكيان', 'مخبار مدرّج', 'مسطرة مترية', 'مقص', 'كرات زجاجية', 'رقائق ألومنيوم', 'مغسلة أو حوض'],
  safety: 'أستخدمُ المقصَّ بحذر، وأمسحُ الماءَ المنسكبَ فورًا.',
  hyp: {
    lead: 'مبدأُ أرخميدس: قوّةُ الطفوِ تساوي وزنَ الماءِ الذي يُزيحُه الجسم. أكوّنُ فرضيّة:',
    q: 'تطفو السفينةُ إذا كان حجمُ الماءِ الذي يمكنُ أن تُزيحَه …',
    opts: [{ k: 'a', t: 'يساوي كتلةَ السفينةِ وحمولتِها (بالغرام) أو أكثر' }, { k: 'b', t: 'أقلَّ من كتلةِ الحمولة' }],
    good: 'a'
  },
  overview: [[0, 22, 40], [0, 4, 2]],
  build() { objs.tub = makeTub(); objs.boat = makeBoat(); for (let i = 0; i < 40; i++) marble(i); objs.scale = makeScale([24, 0, -4]); objs.board = makeBoard(26, 12, [-20, 0, -14], { rotY: 0.4 }); },
  steps: [
    {
      title: 'قياسُ كتلةِ الحمولة', text: 'أحضرُ مجموعةً من الكراتِ الزجاجيةِ لتكونَ حمولةَ السفينة، وأقيسُ كتلتَها بالميزان: ٢٠ كرةً كتلةُ كلٍّ منها ٥ غ.',
      hint: 'الكرات الزجاجية', cam: [[18, 14, 24], [20, 2, 4]], target: () => marbles[0],
      async run() { for (let i = 0; i < 20; i++) { const m = marbles[i]; m.userData.p0 = m.position.clone(); await carry(m, [24 + R(-1.4, 1.4), 2.4 + (i % 3) * 0.6, -4.6 + R(-1.2, 1.2)], null, { h: 2, ms: 140 }); objs.scale.scr.write(String(5 * (i + 1)), 'g'); sfx('tap'); }
        for (let i = 0; i < 20; i++) moveTo(marbles[i], marbles[i].userData.p0, 400); await wait(450); addNote('١. الحمولة', 'كتلة الحمولة: ٢٠ كرة × ٥ غ = ١٠٠ غ.'); }
    },
    {
      title: 'حسابُ حجمِ الماءِ المُزاحِ اللازم', text: 'أحسبُ حجمَ الماءِ الذي يجبُ أن تُزيحَه السفينةُ مع حمولتِها لتبقى طافية: كتلةُ السفينة (١٠ غ) + الحمولة (١٠٠ غ) = ١١٠ غ، أي ١١٠ سم³ من الماء (كثافةُ الماء ١ غ/سم³). ثم أختارُ أبعادًا: قاعدةً ٨ × ٦ سم وارتفاعًا ٤ سم، فيكونُ أقصى حجمٍ يمكنُ إزاحتُه ١٩٢ سم³.',
      hint: 'لوحة البيانات', cam: [[-14, 18, 14], [-18, 9, -12]], target: () => objs.board.group,
      async run() { objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'خطة التصميم', head: ['الكمّيّة', 'القيمة'], rows: [['كتلة السفينة + الحمولة', '١١٠ غ'], ['حجم الماء المزاح اللازم', '١١٠ سم³'], ['مساحة القاعدة ٨ × ٦', '٤٨ سم²'], ['عمق الغاطس المتوقّع ١١٠ ÷ ٤٨', '٢٫٣ سم'], ['ارتفاع الجوانب', '٤ سم (هامش أمان)'], ['أقصى حمولة ١٩٢ − ١٠', '١٨٢ غ']] })); sfx('tap'); },
      q: [{ p: 'لماذا اخترنا ارتفاعَ الجوانبِ ٤ سم مع أنّ عمقَ الغاطسِ المتوقّعَ ٢٫٣ سم فقط؟', o: ['ليبقى جزءٌ من السفينةِ فوقَ سطحِ الماءِ هامشًا للأمان', 'لزيادةِ كتلةِ السفينة', 'لا سببَ لذلك'], a: 0, ex: 'إذا كانت الجوانبُ أقصرَ من عمقِ الغاطسِ دخلَ الماءُ إلى السفينةِ فغرقت.' }]
    },
    {
      title: 'صنعُ السفينةِ ووضعُها في الحوض', text: 'أصنعُ السفينةَ من رقائقِ الألومنيوم بالأبعادِ المختارة، ثم أضعُها في الحوضِ وألاحظُ عمقَ غاطسِها وهي فارغة.',
      hint: 'رقائق الألومنيوم', cam: [[-12, 14, 26], [-12, 2, 8]], target: () => objs.boat,
      async run() { const b = objs.boat; sfx('foil', 1); await tween(900, (t) => b.userData.sheet.scale.setScalar(1 - 0.99 * t)); b.userData.sheet.visible = false; b.children.forEach((c) => c !== b.userData.sheet && (c.visible = true));
        await carry(b, [0, WL + 2, 0], null, { h: 6, ms: 1100 }); sfx('drip'); await tween(700, (t) => (b.position.y = WL + 2 + (boatY(0) - WL - 2) * t)); addNote('٣. السفينة الفارغة', `تطفو وعمق غاطسها ${AR2(draft(BOAT).toFixed(1))} سم.`); }
    },
    {
      title: 'تحميلُ السفينةِ بالحمولة', text: 'أضعُ الكراتِ الزجاجيةَ في السفينةِ بالتدريج حتى تصلَ الحمولةُ إلى ١٠٠ غ، وأقيسُ عمقَ الغاطسِ وأسجّلُ البيانات.',
      hint: 'الكرات الزجاجية', cam: [[4, 12, 20], [0, 5, 0]], target: () => marbles[0],
      async run() { const rows = []; await addMarbles(10, rows, '١٠ كرات'); await addMarbles(10, rows, '٢٠ كرة'); objs.rows = rows; addNote('٤. الحمولة ١٠٠ غ', `طفت السفينة وعمق غاطسها ${AR2(draft(110).toFixed(1))} سم كما توقّعنا بالحساب.`); },
      q: [{ p: 'هل طفت السفينةُ مع حمولتِها؟ وهل انغمرَ جزءٌ منها تحتَ سطحِ الماء؟', o: ['طفت، وانغمرَ منها نحو ٢٫٣ سم وبقي الجزءُ الأكبرُ من جوانبِها فوقَ الماء', 'غرقت فورًا', 'طفت دونَ أن ينغمرَ منها شيء'], a: 0, ex: 'أزاحت السفينةُ ١١٠ سم³ من الماء، أي ما يساوي كتلتَها مع حمولتِها.' }]
    },
    {
      title: 'اختبارُ أقصى حمولة', text: 'أواصلُ إضافةَ الكراتِ لأختبرَ متى تغرقُ السفينة، وأقارنُ النتيجةَ بالحمولةِ القصوى المحسوبة (١٨٢ غ).',
      hint: 'الكرات الزجاجية', cam: [[4, 12, 20], [0, 5, 0]], target: () => marbles[20],
      async run() {
        await addMarbles(12, objs.rows, '٣٢ كرة'); await addMarbles(4, objs.rows, '٣٦ كرة');
        const b = objs.boat; sfx('pour', 1.2); await tween(1500, (t) => { b.position.y = boatY(load) - t * (boatY(load) - 0.65); b.rotation.z = t * 0.12; });
        objs.rows.push(['٣٧ كرة', AR2(load + 5) + ' غ', 'أكثر من ١٩٢', 'الماء فوق الجوانب', 'تغرق ✘']); objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'سفينة ٨ × ٦ × ٤ سم (كتلتها ١٠ غ)', head: ['المحاولة', 'كتلة الحمولة', 'حجم الماء المُزاح', 'عمق الغاطس', 'النتيجة'], rows: objs.rows, hl: objs.rows.length - 1 }));
        addNote('٥. أقصى حمولة', 'عند ١٨٠ غ اقترب الماء من حافة السفينة، وعند تجاوز ١٨٢ غ دخل الماء فغرقت.');
      },
      q: [
        { p: 'إذا غرقت سفينتُك، كيف تغيّرُ تصميمَها لكي تطفو بالحمولةِ نفسِها؟', o: ['أكبّرُ مساحةَ القاعدةِ أو أرفعُ الجوانبَ لتزيدَ حجمَ الماءِ الذي يمكنُ إزاحتُه', 'أجعلُها أصغر', 'أزيدُ كتلتَها'], a: 0, ex: 'زيادةُ حجمِ الجزءِ المغمورِ الممكنِ تزيدُ قوّةَ الطفوِ القصوى.' },
        { p: 'كيف تؤثّرُ كثافةُ الحمولةِ في حجمِ السفينةِ اللازم؟', o: ['لا تؤثّرُ كثافتُها، بل كتلتُها؛ فالمهمُّ أن يساويَ الماءُ المُزاحُ كتلةَ السفينةِ وحمولتِها', 'الحمولةُ الأكثفُ تحتاجُ سفينةً أكبر دائمًا', 'الحمولةُ الأكثفُ تطفو وحدَها'], a: 0, ex: 'السفينةُ تطفو بإزاحةِ ماءٍ يعادلُ الكتلةَ الكلّيّة؛ والكثافةُ تؤثّرُ في الحيّزِ الذي تشغلُه الحمولةُ داخلَ السفينة فقط.' }
      ]
    }
  ],
  concl: '<p>وفقَ <b>مبدأِ أرخميدس</b> تطفو السفينةُ عندما تُزيحُ ماءً وزنُه يساوي وزنَها مع حمولتِها. حسبنا أنّ السفينةَ (١٠ غ) مع حمولةِ ١٠٠ غ تحتاجُ إلى إزاحةِ ١١٠ سم³ من الماء، فطفت بعمقِ غاطسٍ ٢٫٣ سم كما توقّعنا، وغرقت عندما تجاوزت الحمولةُ ١٨٢ غ لأنّ الماءَ وصلَ إلى حافتِها. لذلك تُصمَّمُ السفنُ الكبيرةُ بحجمٍ ضخمٍ يُزيحُ كمّيّاتٍ هائلةً من الماء.</p>',
  more: 'صمّمْ سفينةً بالأبعادِ نفسِها لكن من البلاستيك بكتلة ٢٥ غ. كم تصبحُ أقصى حمولةٍ تحملُها؟'
});
