// ===== استقصاء من واقع الحياة (استخدم الإنترنت): الطفرات — الثالث المتوسط · ص ١٣٦–١٣٧ =====
const BASE = { A: 0xe74c3c, T: 0xf1c40f, C: 0x3498db, G: 0x2ecc71 }, PAIR = { A: 'T', T: 'A', C: 'G', G: 'C' };
const SEQ = 'ATGCCGTACGGATTC'.split('');
function makeDNA() {
  const g = new THREE.Group(); const bb = std({ color: 0xdfe6ee, roughness: 0.4 }); const rungs = [];
  SEQ.forEach((b, i) => { const y = i * 1.1, a = i * 0.5;
    [0, Math.PI].forEach((o, s) => { const sp = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 8), bb); sp.position.set(Math.cos(a + o) * 2.2, y, Math.sin(a + o) * 2.2); g.add(sp); });
    const h1 = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 2, 10), std({ color: BASE[b], roughness: 0.4 })), h2 = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 2, 10), std({ color: BASE[PAIR[b]], roughness: 0.4 }));
    [h1, h2].forEach((h, s) => { h.rotation.z = Math.PI / 2; const piv = new THREE.Group(); piv.rotation.y = -a + (s ? Math.PI : 0); h.position.x = 1.05; piv.add(h); piv.position.y = y; g.add(piv); });
    rungs.push({ h1, h2 }); });
  g.position.set(-10, 1.5, -2); shadowAll(g); scene.add(g); g.userData.rungs = rungs; return g;
}
function seqTex(seq, mut = -1) { return (c, W, H) => { c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#24529e'; c.fillRect(0, 0, W, 54); c.fillStyle = '#fff'; c.font = '800 28px Tajawal'; c.fillText('تسلسل القواعد في جزء من الجين', W / 2, 28);
  c.direction = 'ltr'; const cw = (W - 40) / seq.length; seq.forEach((b, i) => { c.fillStyle = '#' + new THREE.Color(BASE[b]).getHexString(); c.fillRect(20 + i * cw + 3, 90, cw - 6, 70); c.fillStyle = '#fff'; c.font = '800 40px sans-serif'; c.fillText(b, 20 + i * cw + cw / 2, 127); if (i === mut) { c.strokeStyle = '#111'; c.lineWidth = 6; c.strokeRect(20 + i * cw + 1, 86, cw - 2, 78); } });
  c.direction = 'rtl'; c.fillStyle = '#22303f'; c.font = '700 26px Tajawal'; c.fillText(mut >= 0 ? 'تغيّرت قاعدة واحدة (طفرة) ← قد يتغيّر البروتين ← قد تتغيّر الصفة' : 'كل ثلاث قواعد تحدّد حمضًا أمينيًّا في البروتين', W / 2, 205); }; }
function makeAnimalCard(title, sub, col, pos) { const tex = canvasTex(512, 360, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.fillStyle = col; c.fillRect(0, 0, w, 80); c.fillStyle = '#fff'; c.font = '800 44px Tajawal'; c.textAlign = 'center'; c.direction = 'rtl'; c.fillText(title, w / 2, 54); c.fillStyle = '#22303f'; c.font = '700 30px Tajawal'; sub.forEach((s, i) => c.fillText(s, w / 2, 140 + i * 56)); });
  const m = new THREE.Mesh(new RoundedBoxGeometry(7, 0.15, 4.9, 1, 0.08), [0, 1, 2, 3, 4, 5].map((k) => k === 2 ? std({ map: tex, roughness: 0.6 }) : std({ color: 0xffffff }))); m.position.set(...pos); m.castShadow = true; m.visible = false; scene.add(m); return m; }
startLab({
  grade: 'الثالث المتوسط', term: 'الأول', bookPages: [136, 137],
  short: 'الطفرات', title: 'استقصاء: الطفرات — كيف تنتجُ صفاتٌ جديدة؟ وهل الطفراتُ مفيدةٌ أم ضارّة؟', page: 136,
  materials: ['مواقع إلكترونية موثوقة عن الطفرات والوراثة', 'صور حيوانات: النمر الأبيض، الحمامة مروحية الذيل', 'دفتر العلوم'],
  safety: 'أستخدمُ المواقعَ الموثوقةَ فقط، وأوثّقُ مصادرَ معلوماتي.',
  hyp: {
    lead: 'الطفرةُ تغيّرٌ في المادّةِ الوراثيةِ DNA. أكوّنُ فرضيّةً توضّحُ كيف تصبحُ الطفرةُ صفةً شائعة:',
    q: 'تصبحُ الطفرةُ صفةً شائعةً إذا …',
    opts: [{ k: 'a', t: 'كانت مفيدةً تساعدُ المخلوقَ على البقاءِ والتكاثرِ فتنتقلُ إلى أبنائه' }, { k: 'b', t: 'كانت ضارّةً دائمًا' }],
    good: 'a'
  },
  overview: [[0, 16, 30], [0, 6, 0]],
  build() {
    objs.dna = makeDNA(); objs.board = makeBoard(26, 11, [6, 0, -14]); objs.board.draw(seqTex(SEQ));
    objs.cards = [makeAnimalCard('النمر الأبيض', ['طفرة في جين لون الفرو', 'صفة متنحّية نادرة', 'محايدة/قد تضرّ في البرّية'], '#7f8c8d', [6, 0.1, 8]),
      makeAnimalCard('الحمامة مروحية الذيل', ['طفرة في شكل الريش', 'ظهرت وانتشرت بالتربية', 'مفيدة للمربّين'], '#8e44ad', [14, 0.1, 8]),
      makeAnimalCard('الخلية المنجلية', ['طفرة في جين الهيموجلوبين', 'ضارّة: فقر دم منجلي', 'تحمي حاملها من الملاريا'], '#c0392b', [-2, 0.1, 8])];
  },
  steps: [
    {
      title: 'ملاحظةُ الصفاتِ في الـ DNA', text: 'ألاحظُ أنّ الصفاتِ الوراثيةَ يتحكّمُ فيها تسلسلُ القواعدِ (A، T، C، G) في جيناتِ الـ DNA؛ فكلُّ ثلاثِ قواعدَ تحدّدُ حمضًا أمينيًّا في البروتين.',
      hint: 'جزيء DNA', cam: [[-6, 12, 20], [-8, 8, -2]], target: () => objs.dna,
      async run() { await tween(2000, (t) => (objs.dna.rotation.y = t * Math.PI * 2)); }
    },
    {
      title: 'كيف تحدثُ الطفرة؟', text: 'أبحثُ كيف تحدثُ الطفرة: قد يُنسخُ الـ DNA بخطأٍ عند انقسامِ الخلية، أو تغيّرُه عواملُ خارجية، فتُستبدَلُ قاعدةٌ بأخرى.',
      hint: 'زر نفّذ', cam: [[0, 14, 22], [0, 8, -6]], target: () => objs.dna,
      async run() { const k = 7; const r = objs.dna.userData.rungs[k]; sfx('click'); await tween(500, (t) => { r.h1.scale.setScalar(1 + Math.sin(t * Math.PI) * 0.6); });
        r.h1.material.color.setHex(BASE.G); r.h2.material.color.setHex(BASE.C); const s2 = SEQ.slice(); s2[k] = 'G'; objs.board.draw(seqTex(s2, k)); sfx('clink');
        addNote('٢. الطفرة', 'استُبدلت القاعدة A بالقاعدة G في موضع واحد، فقد يتغيّر الحمض الأميني وشكل البروتين والصفة.'); },
      q: [{ p: 'ما الطفرة؟', o: ['أيُّ تغيّرٍ دائمٍ في تسلسلِ قواعدِ الـ DNA', 'تغيّرٌ في لونِ الجلدِ بسببِ الشمس', 'مرضٌ معدٍ'], a: 0, ex: 'الطفرةُ تغيّرٌ في المادّةِ الوراثية، ويمكنُ أن تنتقلَ إلى الأبناءِ إذا حدثت في الخلايا التناسلية.' }]
    },
    {
      title: 'جمعُ المعلوماتِ وتصنيفُ الطفرات', text: 'أجمعُ معلوماتٍ عن صفاتٍ نتجت عن طفرات، وأقرّرُ ما إذا كانت مفيدةً أو ضارّةً أو لا تأثيرَ لها، وأسجّلُ بياناتي.',
      hint: 'زر نفّذ', cam: [[6, 18, 22], [6, 2, 6]], target: () => objs.board.group,
      async run() { for (const c of objs.cards) { c.visible = true; c.position.y = 6; await moveTo(c, [c.position.x, 0.1, c.position.z], 450); sfx('tap'); }
        objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'صفات ناتجة عن طفرات', head: ['الصفة', 'المخلوق', 'التأثير'], rows: [['الفرو الأبيض', 'النمر', 'محايدة (قد تضرّ في البرّية)'], ['الذيل المروحي', 'الحمام', 'مفيدة للمربّين'], ['الخلية المنجلية', 'الإنسان', 'ضارّة ومفيدة (حماية من الملاريا)'], ['مقاومة المضادات الحيوية', 'البكتيريا', 'مفيدة للبكتيريا، ضارّة لنا']] }));
        addNote('٣. التصنيف', 'بعض الطفرات مفيدة، وبعضها ضارّ، وبعضها محايد لا تأثير له.'); },
      q: [
        { p: 'هل الطفراتُ جميعُها مفيدة؟', o: ['لا؛ فبعضُها مفيدٌ وبعضُها ضارٌّ وبعضُها محايد', 'نعم كلُّها مفيدة', 'كلُّها ضارّةٌ دائمًا'], a: 0, ex: 'يعتمدُ أثرُ الطفرةِ على البيئةِ وعلى الصفةِ التي تغيّرت.' },
        { p: 'متى تكونُ الطفرةُ ضارّةً للمخلوقِ الحيّ؟', o: ['عندما تقلّلُ قدرتَه على البقاءِ أو التكاثرِ في بيئتِه', 'عندما تغيّرُ اسمَه', 'لا تكونُ ضارّةً أبدًا'], a: 0, ex: 'النمرُ الأبيضُ مثلًا يسهلُ رؤيتُه في الغابة، فتقلُّ قدرتُه على التخفّي والصيد.' },
        { p: 'تحدثُ الطفراتُ كلَّ يوم، فلماذا نرى القليلَ منها فقط؟', o: ['لأنّ معظمَها محايدٌ أو يُصلَح، أو يحدثُ في خلايا جسميةٍ لا تنتقلُ إلى الأبناء', 'لأنّها لا تحدثُ أصلًا', 'لأنّها تختفي في الشتاء'], a: 0, ex: 'وعلى مدى ملايينِ السنينِ تتراكمُ الطفراتُ المفيدةُ وتؤدّي إلى تغيّراتٍ في الأنواع.' }
      ]
    }
  ],
  concl: '<p><b>الطفرةُ</b> تغيّرٌ في تسلسلِ قواعدِ الـ DNA، وقد تغيّرُ البروتينَ فتظهرُ صفةٌ جديدة. بعضُ الطفراتِ <b>مفيد</b> (مثل الذيلِ المروحيِّ عند المربّين)، وبعضُها <b>ضارّ</b> (فقرُ الدمِ المنجليّ)، وبعضُها <b>محايد</b>. والطفرةُ المفيدةُ التي تساعدُ المخلوقَ على البقاءِ والتكاثرِ تنتقلُ إلى الأبناءِ وقد تصبحُ صفةً شائعةً مع الزمن.</p>',
  more: 'قارنِ المعلوماتِ التي حصلتَ عليها بما حصلَ عليه زملاؤك، واذكرْ بعضَ الصفاتِ الوراثيةِ التي وجدوها ولم تحصلْ عليها أنت. أيُّها أكثرُ شيوعًا؟'
});
