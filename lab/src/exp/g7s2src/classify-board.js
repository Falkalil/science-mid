// ===== التجربة الاستهلالية: كيف تُصنَّفُ الحيوانات؟ (لوحةُ إعلانات) — الأول المتوسط ف٢ · ص ٩٩ =====
const GROUPS = [{ n: 'الإسفنجيات', col: '#e67e22' }, { n: 'اللاسعات', col: '#8e44ad' }, { n: 'الديدان', col: '#c0392b' }, { n: 'الرخويات', col: '#16a085' }, { n: 'المفصليات', col: '#2e86de' }, { n: 'شوكيات الجلد', col: '#d35400' }];
const ANIM = [
  { n: 'قنديل البحر', g: 1, f: 'تماثل شعاعي، لوامس لاسعة', e: '🪼' }, { n: 'الحلزون', g: 3, f: 'جسم رخو، صدفة، قدم عضلية', e: '🐌' }, { n: 'العنكبوت', g: 4, f: 'ثمانية أرجل مفصلية، هيكل خارجي', e: '🕷️' },
  { n: 'نجم البحر', g: 5, f: 'تماثل شعاعي خماسي، أشواك', e: '⭐' }, { n: 'دودة الأرض', g: 2, f: 'جسم أسطواني مقسّم إلى حلقات', e: '🪱' }, { n: 'الإسفنج', g: 0, f: 'ثقوب كثيرة، بلا أنسجة حقيقية', e: '🧽' },
  { n: 'السلطعون', g: 4, f: 'أرجل مفصلية، هيكل خارجي صلب', e: '🦀' }, { n: 'الأخطبوط', g: 3, f: 'جسم رخو، ثمانية أذرع', e: '🐙' }, { n: 'النحلة', g: 4, f: 'ست أرجل مفصلية، أجنحة', e: '🐝' }
];
function emojiTex(a) { return canvasTex(256, 320, (c, w, h) => { c.fillStyle = '#fffdf6'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d8cfb8'; c.lineWidth = 6; c.strokeRect(4, 4, w - 8, h - 8); c.font = '130px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(a.e, w / 2, 130); c.fillStyle = '#22303f'; c.font = '800 34px Tajawal'; c.direction = 'rtl'; c.fillText(a.n, w / 2, 262); }); }
function makeCorkBoard() {
  const g = new THREE.Group(); const cork = new THREE.Mesh(new RoundedBoxGeometry(34, 18, 0.6, 2, 0.2), std({ color: 0xc9995a, roughness: 0.95, map: canvasTex(512, 256, (c, w, h) => { c.fillStyle = '#c9995a'; c.fillRect(0, 0, w, h); noise(c, w, h, 12000, '#8a5a2a', 0.1, 0.35, 1, 2); }) })); g.add(cork);
  const env = GROUPS.map((gr, i) => { const e = new THREE.Mesh(new RoundedBoxGeometry(10, 7, 0.3, 1, 0.1), std({ color: 0xf6efdc, roughness: 0.9 })); e.position.set(11 - (i % 3) * 11, 4.2 - Math.floor(i / 3) * 8.4, 0.45); g.add(e); const t = makeTag(gr.n, { w: 6, h: 1.3, pos: [e.position.x, e.position.y + 2.6, 0.65], parent: g, face: false, bg: gr.col, fg: '#fff' }); return e; });
  g.position.set(0, 12, -14); shadowAll(g); scene.add(g); g.userData.env = env; return g;
}
startLab({
  grade: 'الأول المتوسط', term: 'الثاني',
  short: 'تصنيف الحيوانات', title: 'كيف تُصنَّفُ الحيوانات؟ — لوحةُ إعلاناتٍ لتصنيفِ اللافقاريات', page: 99,
  materials: ['لوحة إعلانات', 'مغلّفات كبيرة', 'بطاقات معلومات (صورة الحيوان وخصائصه)', 'دبابيس'],
  safety: 'أستخدمُ الدبابيسَ بحذر.',
  hyp: {
    lead: 'يصنّفُ العلماءُ الحيواناتِ في مجموعاتٍ حسبَ خصائصِها. أتوقّع:',
    q: 'يمكنُ تصنيفُ اللافقارياتِ في مجموعاتٍ بالاعتمادِ على …',
    opts: [{ k: 'a', t: 'خصائصِ أجسامِها مثل التماثل والأرجل المفصلية ونوع الجسم' }, { k: 'b', t: 'لونِها فقط' }],
    good: 'a'
  },
  overview: [[0, 14, 30], [0, 7, -4]],
  build() { objs.bb = makeCorkBoard(); objs.cards = ANIM.map((a, i) => { const m = new THREE.Mesh(new RoundedBoxGeometry(3.2, 4, 0.06, 1, 0.04), [0, 1, 2, 3, 4, 5].map((k) => k === 4 ? std({ map: emojiTex(a), roughness: 0.7 }) : std({ color: 0xfffdf6 }))); m.position.set(-12 + (i % 5) * 6, 0.1, 8 + Math.floor(i / 5) * 5); m.rotation.x = -Math.PI / 2; m.castShadow = true; scene.add(m); m.userData.a = a; return m; }); },
  steps: [
    { title: 'المغلّفاتُ على اللوحة', text: 'أكتبُ أسماءَ مجموعاتٍ مختلفةٍ من الحيواناتِ اللافقاريةِ على مغلّفاتٍ كبيرة، وأثبّتُها على لوحةِ الإعلانات.', hint: 'اللوحة', cam: [[0, 14, 18], [0, 12, -14]], target: () => objs.bb, async run() { for (const e of objs.bb.userData.env) { e.scale.setScalar(0.01); } for (const e of objs.bb.userData.env) { await tween(250, (t) => e.scale.setScalar(Math.max(0.01, t))); sfx('tap'); } } },
    { title: 'بطاقاتُ المعلومات', text: 'أعملُ بطاقةَ معلوماتٍ لكلِّ حيوان: صورتُه على أحدِ وجهيها، وخصائصُه على الوجهِ الآخر.', hint: 'البطاقات', cam: [[0, 18, 22], [0, 0, 9]], target: () => objs.cards[0],
      async run() { for (const c of objs.cards) { await tween(200, (t) => (c.position.y = 0.1 + Math.sin(t * Math.PI))); sfx('tap'); } } },
    { title: 'وضعُ البطاقاتِ في المغلّفاتِ المناسبة', text: 'أضعُ كلَّ بطاقةٍ داخلَ المغلّفِ المناسب، مستخدمًا المعلوماتِ المكتوبةَ عليها في التصنيف.', hint: 'البطاقات', cam: [[0, 14, 26], [0, 9, -6]], target: () => objs.cards[1],
      async run() { const cnt = GROUPS.map(() => 0); for (const c of objs.cards) { const g = c.userData.a.g, e = objs.bb.userData.env[g]; const wp = e.getWorldPosition(V3(0, 0, 0)); const k = cnt[g]++; await carry(c, [wp.x - 2.5 + k * 1.6, wp.y - 0.8, wp.z + 0.5 + k * 0.05], [0, 0, (k - 1) * 0.12], { h: 4, ms: 600 }); sfx('click'); }
        addNote('٣. التصنيف', ANIM.map((a) => `${a.n} ← ${GROUPS[a.g].n}`).join('، ')); },
      q: [
        { p: 'وُضعَ العنكبوتُ والسلطعونُ والنحلةُ في مجموعةٍ واحدة. ما الخاصيّةُ المشتركةُ بينها؟', o: ['أرجلٌ مفصليةٌ وهيكلٌ خارجيّ', 'جسمٌ رخوٌ وصدفة', 'تماثلٌ شعاعيّ'], a: 0, ex: 'هذه خصائصُ المفصليات، وهي أكبرُ مجموعاتِ الحيوانات.' },
        { p: 'ما الخصائصُ المشتركةُ بين جميعِ هذه الحيوانات؟', o: ['عديدةُ الخلايا، لا تصنعُ غذاءَها، وليس لها عمودٌ فقري', 'جميعُها تطير', 'جميعُها لها عمودٌ فقري'], a: 0, ex: 'جميعُها حيواناتٌ لافقارية.' }
      ] }
  ],
  concl: '<p>صنّفنا الحيواناتِ اللافقاريةَ في <b>مجموعات</b> حسبَ خصائصِ أجسامِها: <b>الإسفنجيات</b> (ثقوبٌ كثيرة)، و<b>اللاسعات</b> (لوامسُ لاسعة)، و<b>الديدان</b>، و<b>الرخويات</b> (جسمٌ رخو)، و<b>المفصليات</b> (أرجلٌ مفصليةٌ وهيكلٌ خارجيّ)، و<b>شوكيات الجلد</b> (تماثلٌ شعاعيٌّ وأشواك). فالتصنيفُ يعتمدُ على الخصائصِ المشتركة.</p>',
  more: 'اخترْ مغلّفًا آخر (مثل المفصليات) وصنّفْ حيواناتِه في مجموعاتٍ أصغر: الحشرات، والعنكبيات، والقشريات.'
});
