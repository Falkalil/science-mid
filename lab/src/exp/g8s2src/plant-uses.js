// ===== التجربة الاستهلالية: كيف تستفيدُ من النباتات؟ — الثاني المتوسط ف٢ · ص ٨٥ =====
const THINGS = [
  { n: 'دفتر', from: 'لبّ الخشب', obvious: true, e: '📒' }, { n: 'قميص قطني', from: 'نبات القطن', obvious: true, e: '👕' }, { n: 'خبز', from: 'القمح', obvious: true, e: '🍞' },
  { n: 'إطار مطّاطي', from: 'عصارة شجرة المطّاط', obvious: false, e: '🛞' }, { n: 'عطر', from: 'زيوت الأزهار', obvious: false, e: '🌸' }, { n: 'دواء', from: 'مواد نباتية', obvious: false, e: '💊' },
  { n: 'وقود حيوي', from: 'قصب السكر والذرة', obvious: false, e: '⛽' }, { n: 'كيس بلاستيك حيوي', from: 'نشا الذرة', obvious: false, e: '🛍️' }, { n: 'كرسي خشبي', from: 'الأشجار', obvious: true, e: '🪑' }
];
function cardTex(t, back) { return canvasTex(256, 300, (c, w, h) => { c.fillStyle = back ? '#e8f6e0' : '#fffdf6'; c.fillRect(0, 0, w, h); c.strokeStyle = '#c8d8b8'; c.lineWidth = 6; c.strokeRect(4, 4, w - 8, h - 8); c.textAlign = 'center'; c.textBaseline = 'middle'; c.direction = 'rtl';
  if (!back) { c.font = '110px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif'; c.fillText(t.e, w / 2, 120); c.fillStyle = '#22303f'; c.font = '800 34px Tajawal'; c.fillText(t.n, w / 2, 245); }
  else { c.fillStyle = '#2d6a1f'; c.font = '800 30px Tajawal'; c.fillText('مصدره:', w / 2, 110); c.font = '800 34px Tajawal'; c.fillText(t.from, w / 2, 170); c.font = '60px "Noto Color Emoji","Apple Color Emoji",sans-serif'; c.fillText('🌿', w / 2, 240); } }); }
startLab({
  grade: 'الثاني المتوسط', term: 'الثاني',
  short: 'كيف نستفيد من النباتات؟', title: 'كيف تستفيدُ من النباتات؟ — أشياءُ يوميةٌ مصنوعةٌ من النباتات', page: 85,
  materials: ['دفتر العلوم', 'مجلات وكتب فيها صور', 'كرتون مقوّى للعرض'],
  safety: 'أستخدمُ المقصَّ بحذرٍ عند قصِّ الصور.',
  hyp: {
    lead: 'نستخدمُ كلَّ يومٍ أشياءَ كثيرة. أتوقّع:',
    q: 'أتوقّعُ أنّ الأشياءَ المصنوعةَ من النباتاتِ كلّيًّا أو جزئيًّا …',
    opts: [{ k: 'a', t: 'كثيرةٌ، ومنها أشياءُ لا نتوقّعُ أنّ مصدرَها نباتيّ' }, { k: 'b', t: 'قليلةٌ جدًّا ومقتصرةٌ على الطعام' }],
    good: 'a'
  },
  overview: [[0, 16, 26], [0, 4, 0]],
  build() { objs.poster = new THREE.Mesh(new RoundedBoxGeometry(30, 14, 0.4, 2, 0.15), std({ color: 0xd9c49a, roughness: 0.9 })); objs.poster.position.set(0, 9, -10); objs.poster.castShadow = true; scene.add(objs.poster); makeTag('أشياء من النباتات', { w: 9, h: 1.6, pos: [0, 15, -9.7], face: false, bg: '#2d6a1f', fg: '#fff' });
    objs.cards = THINGS.map((t, i) => { const front = std({ map: cardTex(t, false), roughness: 0.7 }), back = std({ map: cardTex(t, true), roughness: 0.7 }); const m = new THREE.Mesh(new RoundedBoxGeometry(3.2, 3.8, 0.06, 1, 0.04), [0, 1, 2, 3, 4, 5].map((k) => k === 4 ? front : k === 5 ? back : std({ color: 0xffffff }))); m.position.set(-12 + (i % 5) * 6, 0.1, 8 + Math.floor(i / 5) * 5); m.rotation.x = -Math.PI / 2; m.castShadow = true; scene.add(m); m.userData.t = t; return m; }); },
  steps: [
    { title: 'العصفُ الذهنيُّ وجمعُ الصور', text: 'أكتبُ مع زملائي قائمةً بالأشياءِ التي نستخدمُها وتكونُ مصنوعةً كلّيًّا أو جزئيًّا من النباتات، وأبحثُ عن صورِها في المجلّاتِ والكتب.', hint: 'البطاقات', cam: [[0, 16, 20], [0, 0, 9]], target: () => objs.cards[0],
      async run() { for (const c of objs.cards) { await tween(180, (t) => (c.position.y = 0.1 + Math.sin(t * Math.PI))); sfx('tap'); } } },
    { title: 'عرضُ الصورِ على الكرتونِ المقوّى', text: 'ألصقُ الصورَ على لوحةِ الكرتونِ المقوّى، وأقلبُ كلَّ بطاقةٍ لأتعرّفَ النباتَ الذي صُنعَ منه الشيء.', hint: 'اللوحة', cam: [[0, 12, 34], [0, 8, -10]], target: () => objs.poster,
      async run() { for (let i = 0; i < objs.cards.length; i++) { const c = objs.cards[i]; await carry(c, [-12 + (i % 5) * 6, 11.5 - Math.floor(i / 5) * 5, -9.6], [0, 0, 0], { h: 3, ms: 450 }); sfx('click'); }
        await wait(500); for (const c of objs.cards) { if (!c.userData.t.obvious) { await tween(400, (t) => (c.rotation.y = Math.PI * t)); sfx('tap'); } }
        addNote('٢. اللوحة', 'أشياء واضحة: دفتر، قميص قطني، خبز، كرسي خشبي. أشياء غير متوقّعة: إطار مطّاطي، عطر، دواء، وقود حيوي، كيس بلاستيك حيوي.'); },
      q: [{ p: 'أيُّ هذه الأشياءِ قد يبدو غيرَ نباتيٍّ لكنّه قد يُصنعُ من النباتات؟', o: ['الإطارُ المطّاطيُّ والوقودُ الحيويُّ وبعضُ أنواعِ البلاستيك', 'الحديدُ والزجاج', 'الحجارة'], a: 0, ex: 'المطّاطُ الطبيعيُّ من عصارةِ شجرةِ المطّاط، والإيثانولُ من قصبِ السكرِ والذرة، والبلاستيكُ الحيويُّ من نشا الذرة.' }] }
  ],
  concl: '<p>نستفيدُ من النباتاتِ في <b>الغذاء</b> و<b>الملابس</b> و<b>الورقِ والأثاث</b>، وفي أشياءَ قد لا نتوقّعُها مثل <b>المطّاطِ والعطورِ والأدويةِ والوقودِ الحيويِّ والبلاستيكِ الحيوي</b>. فالنباتاتُ موردٌ مهمٌّ ومتجدّدٌ في حياتِنا.</p>',
  more: 'سجّلْ في دفترِ العلومِ أشياءَ أخرى تبدو أنّها تُصنعُ من غيرِ النباتاتِ لكنّها قد تكونُ مصنوعةً منها.'
});
