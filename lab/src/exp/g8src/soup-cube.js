// ===== التجربة الاستهلالية: حجم الجسيمات ومعدل الذوبان (مكعب الحساء) — الثاني المتوسط · ص ٣٧ =====
const SOUP = 0xc98a2a;
function cubeMesh() { const m = new THREE.Mesh(new RoundedBoxGeometry(1.6, 1.6, 1.6, 2, 0.12), std({ color: 0xd99a3a, roughness: 0.85, map: canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#d99a3a'; c.fillRect(0, 0, w, h); noise(c, w, h, 1500, '#8a5a1a', 0.2, 0.5, 1, 2); }) })); m.castShadow = true; scene.add(m); return m; }
function makeMortar() {
  const g = new THREE.Group(); const pts = []; for (let i = 0; i <= 12; i++) { const t = i / 12; pts.push(new THREE.Vector2(1.8 + 1.4 * Math.sin(t * 1.5), t * 2.6)); } pts.unshift(new THREE.Vector2(0, 0));
  const bowl = new THREE.Mesh(new THREE.LatheGeometry(pts, 40), std({ color: 0xf1ede6, roughness: 0.6, side: THREE.DoubleSide }));
  const pestle = new THREE.Mesh(new THREE.CapsuleGeometry(0.45, 4.2, 6, 16), std({ color: 0xf1ede6, roughness: 0.6 })); pestle.position.set(1.4, 3.6, 0); pestle.rotation.z = -0.5;
  g.add(bowl, pestle); g.position.set(-12, 0, 8); shadowAll(g); scene.add(g); blob(g, 3.5, 0.4, false); g.userData.pestle = pestle; return g;
}
function powder(n, x, y, z, spread) { const ms = []; for (let i = 0; i < n; i++) { const m = new THREE.Mesh(rockGeo(i, 0.4, 1), std({ color: 0xd99a3a, roughness: 0.9 })); m.scale.setScalar(R(0.1, 0.22)); m.position.set(x + R(-spread, spread), y + R(0, 0.3), z + R(-spread, spread)); scene.add(m); ms.push(m); } return ms; }
function makeRod() { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 12, 10), glassMaterial(0xffffff, 0.3)); m.position.set(12, 0.2, 12); m.rotation.z = Math.PI / 2; scene.add(m); return m; }

startLab({
  grade: 'الثاني المتوسط', term: 'الأول',
  short: 'حجم الجسيمات ومعدل الذوبان', title: 'حجم الجسيمات ومعدل الذوبان — المسحوق أم المكعب؟', page: 37,
  materials: ['كأسان زجاجيتان سعة كلٍّ منهما ٦٠٠ مل', 'ماء (٤٠٠ مل لكل كأس)', 'مكعّبان من حساء الدجاج', 'هاون ومدقّة', 'ساق تحريك'],
  safety: 'لا أتذوّقُ الحساءَ في المختبر، وأتعاملُ مع الكؤوسِ الزجاجيةِ بحذر.',
  hyp: {
    lead: 'أيّهما يذوبُ أسرع: ملعقةٌ من مسحوقِ الحساء، أم مكعّبٌ له الكتلةُ نفسُها؟',
    q: 'أتوقّعُ أنّ الذي يذوبُ أسرعَ هو …',
    opts: [{ k: 'a', t: 'المسحوق، لأنّ جسيماتِه أصغرُ ومساحةَ سطحِها أكبر' }, { k: 'b', t: 'المكعّب، لأنّه قطعةٌ واحدةٌ متماسكة' }],
    good: 'a'
  },
  overview: [[0, 20, 34], [0, 5, 2]],
  build() {
    objs.bA = new Beaker({ r: 3.6, h: 9, max: 600 }); objs.bA.group.position.set(-4.5, 0, 0); scene.add(objs.bA.group);
    objs.bB = new Beaker({ r: 3.6, h: 9, max: 600 }); objs.bB.group.position.set(4.5, 0, 0); scene.add(objs.bB.group);
    makeTag('مسحوق', { w: 3.4, h: 1.1, pos: [-4.5, 0.3, 4.8], bg: '#24529e', fg: '#fff' }); makeTag('مكعّب', { w: 3.4, h: 1.1, pos: [4.5, 0.3, 4.8], bg: '#8e44ad', fg: '#fff' });
    objs.c1 = cubeMesh(); objs.c1.position.set(-8, 0.8, 12); objs.c2 = cubeMesh(); objs.c2.position.set(-5.5, 0.8, 12);
    objs.mortar = makeMortar(); objs.rod = makeRod(); objs.watch = makeStopwatch([13, 0, 4]);
    objs.jug = makeBottle({ r: 3, h: 12, cap: 0x2b7bd6 }); objs.jug.position.set(16, 0, -4); scene.add(objs.jug);
    objs.board = makeBoard(22, 11, [-18, 0, -12], { rotY: 0.4 });
  },
  steps: [
    {
      title: 'سكبُ الماء', text: 'أسكبُ ٤٠٠ مل من الماءِ في كلٍّ من الكأسين الزجاجيتين.',
      hint: 'قارورة الماء', cam: [[2, 16, 30], [2, 4, 1]], target: () => objs.jug,
      async run() { const p0 = objs.jug.position.clone(); for (const [b, x] of [[objs.bA, -4.5], [objs.bB, 4.5]]) { await carry(objs.jug, [x + 6, 14, 0], [0, 0, 1.9], { h: 3, ms: 800 }); sfx('pour', 1.4); await tween(1300, (t) => b.setMl(400 * t)); } await carry(objs.jug, p0, [0, 0, 0], { h: 3, ms: 800 }); addNote('١. الماء', '٤٠٠ مل في كل كأس، بدرجة الحرارة نفسها.'); }
    },
    {
      title: 'طحنُ أحدِ المكعّبين', text: 'أطحنُ أحدَ المكعّبينِ باستعمالِ الهاون حتى يصيرَ مسحوقًا، وأتركُ المكعّبَ الآخرَ كما هو. للاثنين الكتلةُ نفسُها.',
      hint: 'المكعّب', cam: [[-10, 12, 22], [-11, 2, 9]], target: () => objs.c1,
      async run() { await carry(objs.c1, [-12, 1.2, 8], null, { h: 3, ms: 800 }); const ps = objs.mortar.userData.pestle;
        for (let k = 0; k < 6; k++) { await tween(220, (t) => { ps.position.y = 3.6 - 1.6 * t; }); sfx('tap'); objs.c1.scale.multiplyScalar(0.82); await tween(160, (t) => (ps.position.y = 2 + 1.6 * t)); }
        objs.c1.visible = false; objs.pow = powder(60, -12, 0.6, 8, 1.1); addNote('٢. الطحن', 'طُحن مكعّب إلى مسحوق، وبقي الآخر مكعّبًا (الكتلة نفسها).'); },
      q: [{ p: 'ما الذي تغيّرَ عندما طحنّا المكعّب؟', o: ['حجمُ الجسيماتِ ومساحةُ السطحِ المعرّضةِ للماء', 'الكتلة', 'نوعُ المادّة'], a: 0, ex: 'الطحنُ تغيّرٌ فيزيائيّ: المادّةُ والكتلةُ كما هما، لكنّ الجسيماتِ أصغرُ ومساحةَ سطحِها الكلّيّةَ أكبر.' }]
    },
    {
      title: 'وضعُ الحساءِ في الكأسين', text: 'أضعُ الحساءَ المطحونَ في إحدى الكأسين، ومكعّبَ الحساءِ في الكأسِ الثانية.',
      hint: 'الهاون', cam: [[0, 16, 28], [0, 4, 1]], target: () => objs.mortar,
      async run() { const p0 = objs.mortar.position.clone(); await carry(objs.mortar, [-4.5 + 4, 12, 0], [0, 0, 1.8], { h: 3, ms: 900 }); sfx('sand', 1);
        objs.pow.forEach((m) => { m.position.set(-4.5 + R(-2.5, 2.5), R(2, 6), R(-2.5, 2.5)); }); await tween(900, (t) => objs.pow.forEach((m) => (m.position.y = Math.max(0.6, m.position.y - t * 0.6)))); await carry(objs.mortar, p0, [0, 0, 0], { h: 3, ms: 700 });
        await carry(objs.c2, [4.5, 0.9, 0], null, { h: 10, ms: 900 }); sfx('drip'); }
    },
    {
      title: 'التحريكُ مدّةَ ١٠ ثوانٍ', text: 'أحرّكُ الماءَ في كلتا الكأسينِ مدّةَ ١٠ ثوانٍ، وألاحظُ لونَ السائلِ وكمّيّةَ الحساءِ غيرِ الذائبةِ في القعر.',
      hint: 'ساق التحريك', cam: [[0, 14, 24], [0, 4, 0]], target: () => objs.rod,
      async run() {
        await carry(objs.rod, [-4.5, 7, 0], [0.2, 0, 0.2], { h: 3, ms: 700 });
        await tween(4000, (t) => { const a = t * 40; objs.rod.position.set((t < 0.5 ? -4.5 : 4.5) + Math.cos(a) * 1.5, 7, Math.sin(a) * 1.5); const sec = t * 10;
          objs.watch.set(sec, 's'); tintBeaker(objs.bA, SOUP, Math.min(1, t * 1.6) * 0.9); tintBeaker(objs.bB, SOUP, t * 0.22);
          objs.pow.forEach((m, i) => { const k = Math.max(0, 1 - t * 2.2 - (i % 5) * 0.02); m.scale.setScalar(Math.max(0.001, 0.18 * k)); });
          objs.c2.scale.setScalar(Math.max(0.6, 1 - t * 0.3)); }, lin);
        await carry(objs.rod, [12, 0.2, 12], [0, 0, Math.PI / 2], { h: 3, ms: 700 });
        objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'بعد ١٠ ثوانٍ من التحريك', head: ['الكأس', 'لون السائل', 'غير الذائب في القعر'], rows: [['المسحوق', 'بنّي داكن', 'قليل جدًّا'], ['المكعّب', 'فاتح قليلًا', 'معظم المكعّب']] }));
        addNote('٤. الملاحظة', 'كأس المسحوق أصبح لونها داكنًا وذاب معظم المسحوق، بينما بقي معظم المكعّب في القعر.');
      },
      q: [
        { p: 'في أيِّ الكأسينِ أصبحَ لونُ السائلِ أغمقَ بسرعة؟', o: ['كأسُ المسحوق', 'كأسُ المكعّب', 'لا فرق'], a: 0, ex: 'ذابَ المسحوقُ أسرعَ فانتشرت جسيماتُ الحساءِ في الماءِ بسرعة.' },
        { p: 'كيف يؤثّرُ حجمُ الحبيباتِ في معدّلِ ذوبانِ المادّة؟', o: ['كلّما صغرَ حجمُ الحبيباتِ زادَ معدّلُ الذوبان', 'كلّما كبرَ حجمُ الحبيباتِ زادَ معدّلُ الذوبان', 'لا يؤثّر'], a: 0, ex: 'الجسيماتُ الصغيرةُ تعرّضُ مساحةَ سطحٍ أكبرَ للماء، فتحدثُ تصادماتٌ أكثرُ بين جسيماتِ الماءِ والمادّة.' }
      ]
    }
  ],
  concl: '<p>ذابَ <b>المسحوقُ</b> أسرعَ بكثيرٍ من <b>المكعّب</b> مع أنّ لهما الكتلةَ نفسَها؛ لأنّ تقسيمَ المادّةِ إلى جسيماتٍ صغيرةٍ يزيدُ <b>مساحةَ السطحِ</b> المعرّضةَ للماء. لذلك: كلّما صغرَ حجمُ الجسيماتِ زادَ <b>معدّلُ الذوبان</b>، ولهذا تُصنعُ بعضُ الأغذيةِ على هيئةِ مساحيق.</p>',
  more: 'جرّبْ عاملًا آخرَ يؤثّرُ في معدّلِ الذوبان: الماءَ الدافئَ مقابلَ الماءِ البارد، مع تثبيتِ حجمِ الجسيمات.'
});
