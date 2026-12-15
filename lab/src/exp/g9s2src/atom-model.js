// ===== استقصاء من واقع الحياة (نموذج واخترع): التركيبُ الذرّي — الثالث المتوسط ف٢ · ص ٣٦–٣٧ =====
const EL = { O: { n: 'الأكسجين', p: 8, nn: 8, sh: [2, 6] }, Na: { n: 'الصوديوم', p: 11, nn: 12, sh: [2, 8, 1] }, Mg: { n: 'المغنيسيوم', p: 12, nn: 12, sh: [2, 8, 2] } };
const RAD = [2.6, 4.4, 6.2];
function boardBase(x) { const b = new THREE.Mesh(new RoundedBoxGeometry(15, 15, 0.4, 2, 0.15), std({ color: 0x5f6b77, metalness: 0.6, roughness: 0.4 })); b.position.set(x, 8, -3); b.castShadow = true; scene.add(b); return b; }
function buildAtom(e, x) {
  const g = new THREE.Group(); g.position.set(x, 8, -2.7); scene.add(g); const parts = [];
  const pm = std({ color: 0xd63031, roughness: 0.35 }), nm = std({ color: 0x8d6e63, roughness: 0.35 }), em = std({ color: 0xe0b33a, metalness: 0.9, roughness: 0.3 });
  const tot = e.p + e.nn; for (let i = 0; i < tot; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 12), i % 2 === 0 && parts.filter((q) => q.userData.k === 'p').length < e.p || parts.filter((q) => q.userData.k === 'n').length >= e.nn ? pm : nm); s.userData.k = s.material === pm ? 'p' : 'n'; const a = i * 2.4, r = 0.32 * Math.sqrt(i); s.position.set(Math.cos(a) * r, Math.sin(a) * r, 0.4 + (i % 3) * 0.05); s.scale.setScalar(0.01); g.add(s); parts.push(s); }
  e.sh.forEach((k, j) => { const ring = new THREE.Mesh(new THREE.TorusGeometry(RAD[j], 0.06, 6, 80), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 })); ring.position.z = 0.3; ring.scale.setScalar(0.01); g.add(ring); parts.push(ring);
    for (let i = 0; i < k; i++) { const a = Math.PI / 2 + i * 2 * Math.PI / k; const c = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.15, 24), em); c.rotation.x = Math.PI / 2; c.position.set(Math.cos(a) * RAD[j], Math.sin(a) * RAD[j], 0.4); c.scale.setScalar(0.01); g.add(c); parts.push(c); } });
  return { g, parts };
}
async function grow(at) { for (const p of at.parts) { tween(260, (t) => p.scale.setScalar(Math.max(0.01, t))); await wait(40); } await wait(300); sfx('clink', 0.5); }
startLab({
  grade: 'الثالث المتوسط', term: 'الثاني', bookPages: [36, 37],
  short: 'نموذج التركيب الذري', title: 'استقصاء: التركيبُ الذرّي — هل يمكنُ تحديدُ هويّةِ عنصرٍ من نموذجِ ذرّته؟', page: 36,
  materials: ['أشرطة مغناطيسية', 'لوح مغناطيسي', 'حلوى مغطّاة بالشوكولاتة (للبروتونات والنيوترونات)', 'قطع نقدية (للإلكترونات)', 'مقص', 'ورق', 'قلم تخطيط'],
  safety: 'لا آكلُ أيَّ طعامٍ داخلَ المختبر، وأغسلُ يديّ جيّدًا، وأحذرُ عند استخدامِ المقص.',
  hyp: {
    lead: 'نصمّمُ نموذجًا لذرّةِ عنصرٍ من الدورةِ ٢ أو ٣ في الجدولِ الدوري. أتوقّع:',
    q: 'أتوقّعُ أنّ ما يحدّدُ هويّةَ العنصرِ في النموذجِ هو …',
    opts: [{ k: 'a', t: 'عددُ البروتوناتِ في النواة (العددُ الذرّي)' }, { k: 'b', t: 'حجمُ النموذج' }],
    good: 'a'
  },
  overview: [[0, 11, 40], [0, 8, -3]],
  build() { boardBase(-9); boardBase(9); objs.coins = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 0.8, 24), std({ color: 0xe0b33a, metalness: 0.9, roughness: 0.3 })); objs.coins.position.set(0, 0.4, 7); scene.add(objs.coins); objs.board = makeBoard(20, 9, [0, 0, -16]); },
  steps: [
    { title: 'نموذجُ ذرّةِ الأكسجين', text: 'أختارُ الأكسجين (الدورة ٢): عددُه الذرّيُّ ٨ وعددُه الكتليُّ ١٦، إذن ٨ بروتونات و٨ نيوترونات و٨ إلكترونات. أمثّلُ النواةَ بالحلوى، والإلكتروناتِ بالقطعِ النقديةِ على مستوياتِ الطاقة: ٢ ثم ٦.', hint: 'القطع النقدية', cam: [[-9, 10, 24], [-9, 8.5, -3]], target: () => objs.coins,
      async run() { objs.a1 = buildAtom(EL.O, -9); await grow(objs.a1); objs.t1 = makeTag('الأكسجين O — ٨p · ٨n · (٢، ٦)', { w: 13, h: 1.2, pos: [-9, 16.2, -2.6], face: false, bg: '#24529e', fg: '#fff' }); addNote('١. الأكسجين', 'النواة: ٨ بروتونات + ٨ نيوترونات. الإلكترونات: ٢ في المستوى الأوّل و٦ في الثاني.'); },
      q: [{ p: 'كيف حسبتَ عددَ النيوتروناتِ في ذرّةِ الأكسجين؟', o: ['العددُ الكتليُّ − العددُ الذرّي = ١٦ − ٨ = ٨', 'العددُ الكتليُّ + العددُ الذرّي', 'يساوي دائمًا عددَ الإلكترونات'], a: 0, ex: 'العددُ الكتليُّ مجموعُ البروتوناتِ والنيوترونات.' }] },
    { title: 'نموذجٌ لعنصرٍ آخر: الصوديوم', text: 'أنفّذُ نموذجًا لعنصرٍ من الدورة ٣: الصوديوم (العددُ الذرّيُّ ١١ والكتليُّ ٢٣) ⇐ ١١ بروتونًا و١٢ نيوترونًا و١١ إلكترونًا موزّعةً ٢ ثم ٨ ثم ١.', hint: 'القطع النقدية', cam: [[9, 10, 24], [9, 8.5, -3]], target: () => objs.coins,
      async run() { objs.a2 = buildAtom(EL.Na, 9); await grow(objs.a2); makeTag('الصوديوم Na — ١١p · ١٢n · (٢، ٨، ١)', { w: 13, h: 1.2, pos: [9, 16.2, -2.6], face: false, bg: '#24529e', fg: '#fff' }); },
      q: [{ p: 'توقّعْ ما يحدثُ لشحنةِ ذرّةِ الصوديوم إذا تحرّرَ منها إلكترونٌ واحد.', o: ['تصبحُ أيونًا موجبًا (+١) لأنّ بروتوناتِها أكثرُ من إلكتروناتِها', 'تصبحُ سالبة', 'تبقى متعادلة'], a: 0, ex: '١١ بروتونًا مقابلَ ١٠ إلكترونات ⇐ شحنةٌ موجبةٌ واحدة.' }] },
    { title: 'تعرّفُ نموذجِ زميلي', text: 'ألاحظُ نموذجًا صمّمَه زميلي: ١٢ بروتونًا و١٢ نيوترونًا، والإلكتروناتُ ٢ ثم ٨ ثم ٢. أتعرّفُ العنصرَ من الجدولِ الدوري.', hint: 'القطع النقدية', cam: [[0, 11, 40], [0, 8, -3]], target: () => objs.coins,
      async run() { objs.a1.g.visible = false; objs.t1.visible = false; objs.a3 = buildAtom(EL.Mg, -9); await grow(objs.a3); makeTag('نموذج زميلي: ؟', { w: 8, h: 1.2, pos: [-9, 17.6, -2.6], face: false, bg: '#c0392b', fg: '#fff' });
        objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'النماذج الذرّية', head: ['العنصر', 'بروتونات', 'نيوترونات', 'إلكترونات', 'التوزيع'], rows: [['الأكسجين', '٨', '٨', '٨', '٢، ٦'], ['الصوديوم', '١١', '١٢', '١١', '٢، ٨، ١'], ['نموذج زميلي (المغنيسيوم)', '١٢', '١٢', '١٢', '٢، ٨، ٢']], hl: 2 })); },
      q: [
        { p: 'ما العنصرُ الذي يمثّلُه نموذجُ زميلي؟', o: ['المغنيسيوم (العددُ الذرّيُّ ١٢)', 'الكربون', 'الصوديوم'], a: 0, ex: 'هويّةُ العنصرِ يحدّدُها عددُ البروتونات؛ و١٢ بروتونًا هو المغنيسيوم.' },
        { p: 'أيُّ الجسيماتِ توجدُ دائمًا بأعدادٍ متساويةٍ في الذرّةِ المتعادلة؟', o: ['البروتوناتُ والإلكترونات', 'البروتوناتُ والنيوترونات', 'النيوتروناتُ والإلكترونات'], a: 0, ex: 'تتعادلُ الشحنةُ الموجبةُ للبروتوناتِ مع الشحنةِ السالبةِ للإلكترونات.' }
      ] }
  ],
  concl: '<p>يمكنُ تحديدُ هويّةِ العنصرِ من نموذجِ ذرّته، فـ<b>عددُ البروتونات</b> (العددُ الذرّي) هو الذي يميّزُ كلَّ عنصر. وفي الذرّةِ المتعادلةِ يتساوى عددُ البروتوناتِ والإلكترونات، ويُحسبُ عددُ النيوتروناتِ بطرحِ العددِ الذرّيِّ من العددِ الكتلي، وتتوزّعُ الإلكتروناتُ في <b>مستوياتِ الطاقة</b> (٢ ثم ٨ ثم …). وعند فقدِ إلكترونٍ تصبحُ الذرّةُ <b>أيونًا موجبًا</b>، وعند اكتسابِ إلكتروناتٍ تصبحُ <b>أيونًا سالبًا</b>.</p>',
  more: 'صمّمْ نموذجًا لأيونِ الكلوريد Cl⁻ وقارنه بذرّةِ الكلورِ المتعادلة.'
});
