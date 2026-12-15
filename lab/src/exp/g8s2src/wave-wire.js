// ===== التجربة الاستهلالية: وصفُ الموجات (نموذجٌ من سلك) — الثاني المتوسط ف٢ · ص ١٧٣ =====
const MODELS = [{ A: 2.2, L: 8, col: 0xe74c3c, z: -4 }, { A: 1.2, L: 8, col: 0x2e86de, z: 1 }, { A: 2.2, L: 4, col: 0x27ae60, z: 6 }];
function wire(m) { const pts = []; for (let i = 0; i <= 200; i++) { const x = -12 + 24 * i / 200; pts.push(V3(x, 3 + m.A * Math.sin(2 * Math.PI * (x + 12) / m.L), m.z)); } const t = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 300, 0.12, 8), std({ color: m.col, metalness: 0.7, roughness: 0.3 })); t.castShadow = true; t.scale.y = 0.01; t.position.y = 3 * 0.99; scene.add(t); return t; }
function marker(text, pos, col) { return makeTag(text, { w: 3, h: 0.9, pos, face: false, bg: col, fg: '#fff' }); }
function arrow(a, b, col) { const d = b.clone().sub(a); const m = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, d.length(), 6), new THREE.MeshBasicMaterial({ color: col })); m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); m.visible = false; scene.add(m); return m; }
startLab({
  grade: 'الثاني المتوسط', term: 'الثاني',
  short: 'وصف الموجات', title: 'وصفُ الموجات — نموذجٌ لموجةٍ من سلكٍ سميك', page: 173,
  materials: ['سلك سميك قابل للتشكيل', 'مسطرة'],
  safety: 'أحذرُ من طرفي السلكِ الحادّين.',
  hyp: {
    lead: 'نشكّلُ سلكًا على هيئةِ موجةٍ ذاتِ ارتفاعاتٍ وانخفاضات. أتوقّع:',
    q: 'أتوقّعُ أنّ نماذجَ الموجاتِ في الصفِّ تختلفُ في …',
    opts: [{ k: 'a', t: 'ارتفاعِ القممِ (السعة) والمسافةِ بين القممِ (الطول الموجي)' }, { k: 'b', t: 'لا تختلفُ في شيء' }],
    good: 'a'
  },
  overview: [[0, 14, 28], [0, 3, 1]],
  build() { objs.w = MODELS.map(wire); objs.ruler = makeRuler(30); objs.ruler.position.set(0, 0.15, 10); scene.add(objs.ruler); objs.board = makeBoard(24, 11, [0, 0, -14]);
    const m = MODELS[0]; objs.arrA = arrow(V3(-10, 3, m.z), V3(-10, 3 + m.A, m.z), 0xffc861); objs.arrL = arrow(V3(-10, 3 + m.A + 0.6, m.z), V3(-2, 3 + m.A + 0.6, m.z), 0x7fb2ff); },
  steps: [
    { title: 'تشكيلُ السلكِ على هيئةِ موجة', text: 'أعملُ نموذجًا لموجةٍ بتشكيلِ سلكٍ سميكٍ على شكلِ موجةٍ ذاتِ ارتفاعاتٍ وانخفاضات.', hint: 'زر نفّذ', cam: [[0, 10, 22], [0, 3, -2]], target: () => objs.ruler,
      async run() { await tween(1200, (t) => { objs.w[0].scale.y = Math.max(0.01, t); objs.w[0].position.y = 3 * (1 - Math.max(0.01, t)); }); sfx('foil', 0.6); } },
    { title: 'تحديدُ خصائصِ الموجة', text: 'أحدّدُ على نموذجي القممَ والقيعان، وأقيسُ ارتفاعَ القمّةِ عن الخطِّ الأوسطِ (السعة) والمسافةَ بين قمّتين متتاليتين (الطول الموجي).', hint: 'زر نفّذ', cam: [[-4, 9, 12], [-5, 4, -4]], target: () => objs.ruler,
      async run() { const m = MODELS[0]; marker('قمّة', [-10, 3 + m.A + 1.4, m.z], '#e74c3c'); marker('قاع', [-6, 3 - m.A - 1, m.z], '#8e44ad'); objs.arrA.visible = true; objs.arrL.visible = true; marker('السعة', [-11.8, 3 + m.A / 2, m.z], '#d4a017'); marker('الطول الموجي', [-6, 3 + m.A + 1.8, m.z], '#2e5fa8'); sfx('click'); },
      q: [{ p: 'ما الطولُ الموجيّ؟', o: ['المسافةُ بين قمّتين متتاليتين (أو قاعين متتاليين)', 'ارتفاعُ القمّة', 'عددُ القمم'], a: 0, ex: 'السعةُ هي ارتفاعُ القمّةِ عن موضعِ الاتّزان، والطولُ الموجيُّ هو المسافةُ بين قمّتين متتاليتين.' }] },
    { title: 'المقارنةُ مع نماذجِ الزملاء', text: 'أقارنُ نموذجي بنماذجِ زملائي، وألاحظُ كيف تتشابهُ النماذجُ وتختلف.', hint: 'زر نفّذ', cam: [[0, 14, 26], [0, 3, 1]], target: () => objs.ruler,
      async run() { for (const w of objs.w.slice(1)) await tween(900, (t) => { w.scale.y = Math.max(0.01, t); w.position.y = 3 * (1 - Math.max(0.01, t)); }); sfx('tap');
        objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'مقارنة نماذج الموجات', head: ['النموذج', 'السعة (سم)', 'الطول الموجي (سم)', 'الوصف'], rows: [['الأحمر (نموذجي)', '٢٫٢', '٨', 'قمم عالية متباعدة'], ['الأزرق', '١٫٢', '٨', 'سعة أصغر وطول موجي مماثل'], ['الأخضر', '٢٫٢', '٤', 'سعة مماثلة وقمم متقاربة']] })); addNote('٣. المقارنة', 'تتشابه النماذج في وجود قمم وقيعان، وتختلف في السعة والطول الموجي.'); },
      q: [{ p: 'النموذجُ الأخضرُ قممُه متقاربة. ماذا يعني ذلك؟', o: ['طولُه الموجيُّ أقصر', 'سعتُه أكبر', 'ليس موجة'], a: 0, ex: 'كلّما تقاربت القممُ قصرَ الطولُ الموجيُّ وزادَ التردّدُ إذا كانت السرعةُ ثابتة.' }] }
  ],
  concl: '<p>للموجةِ <b>قممٌ</b> و<b>قيعانٌ</b> متتالية. <b>السعةُ</b> هي ارتفاعُ القمّةِ عن موضعِ الاتّزان، و<b>الطولُ الموجيُّ</b> هو المسافةُ بين قمّتين متتاليتين. وتختلفُ الموجاتُ في سعتِها وطولِها الموجي؛ فالسعةُ الكبيرةُ تعني طاقةً أكبر.</p>',
  more: 'كيف يمكنُ أن تمثّلَ بالسلكِ موجةً صوتيةً عاليةً وأخرى منخفضة؟ وموجةً ذاتَ طاقةٍ أكبر؟'
});
