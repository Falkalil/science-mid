// ===== التجربة الاستهلالية: هل تستطيع تصنيف قطع النقد حسب خواصها؟ — الأول المتوسط · ص ٨١ =====
// قطع نقدية توضيحية (القيم بالهللة) — الألوان والأحجام تقريبية للتوضيح
const TYPES = [
  { v: 5, r: 1.05, col: 'copper', m: 2.5 }, { v: 10, r: 1.15, col: 'copper', m: 3.2 },
  { v: 25, r: 1.0, col: 'silver', m: 2.9 }, { v: 50, r: 1.3, col: 'silver', m: 4.4 },
  { v: 100, r: 1.2, col: 'bi', m: 5.5 }
];
const MIX = [0, 1, 2, 3, 4, 0, 1, 3, 2, 4, 0, 3, 1, 2, 4, 3];
const COLN = { copper: 'نحاسيّ اللون', silver: 'فضّيّ اللون', bi: 'ثنائيّ اللون' };

function coinTex(t) {
  return canvasTex(256, 256, (c, w, h) => {
    const cx = w / 2, R0 = w / 2;
    const metal = (r, a, b) => { const g = c.createRadialGradient(cx - r * 0.3, cx - r * 0.3, r * 0.1, cx, cx, r); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.beginPath(); c.arc(cx, cx, r, 0, 7); c.fill(); };
    const CU = ['#f0b48a', '#a85a32'], AG = ['#f4f6f8', '#9aa3ab'], AU = ['#f6de8a', '#b8902e'];
    if (t.col === 'bi') { metal(R0, ...AU); metal(R0 * 0.66, ...AG); } else metal(R0, ...(t.col === 'copper' ? CU : AG));
    c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 5; c.beginPath(); c.arc(cx, cx, R0 * 0.9, 0, 7); c.stroke();
    c.fillStyle = 'rgba(40,30,20,.7)'; c.font = '800 90px Tajawal'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t.v === 100 ? '1' : AR2(t.v), cx, cx - 6);
    c.font = '700 30px Tajawal'; c.fillText(t.v === 100 ? 'ريال' : 'هللة', cx, cx + 58);
  });
}

function makeCoin(t) {
  const tex = coinTex(t); const edge = std({ color: t.col === 'copper' ? 0xb8704a : t.col === 'silver' ? 0xc0c6cc : 0xd2ad55, metalness: 0.9, roughness: 0.28 });
  const face = new THREE.MeshStandardMaterial({ map: tex, metalness: 0.75, roughness: 0.32 });
  const m = new THREE.Mesh(new THREE.CylinderGeometry(t.r, t.r, 0.18, 40), [edge, face, face]); m.castShadow = true; m.receiveShadow = true; m.userData.t = t; scene.add(m); return m;
}

function makeTray() {
  const g = new THREE.Group(); const felt = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#1f4d3a'; c.fillRect(0, 0, w, h); noise(c, w, h, 6000, '#2e6b52', 0.1, 0.3, 1, 2); });
  const base = new THREE.Mesh(new RoundedBoxGeometry(18, 0.6, 12, 2, 0.25), std({ color: 0x5b3a22, roughness: 0.6 })); base.position.y = 0.3;
  const top = new THREE.Mesh(new THREE.PlaneGeometry(16.8, 10.8), std({ map: felt, roughness: 1 })); top.rotation.x = -Math.PI / 2; top.position.y = 0.61;
  g.add(base, top); g.position.set(-14, 0, 4); shadowAll(g); scene.add(g); return g;
}

const coins = [];
let groupsOf = null;
async function sortBy(keyFn, labels, cols) {
  // يوزّع القطع على مجموعات أمام الطالب
  objs.tags.forEach((t) => scene.remove(t)); objs.tags = [];
  const gx = labels.map((_, i) => 8 + (i - (labels.length - 1) / 2) * 9);
  labels.forEach((l, i) => objs.tags.push(makeTag(l, { w: 6.6, h: 1.5, pos: [gx[i], 0.3, 12], bg: cols[i], fg: '#fff' })));
  const count = labels.map(() => 0);
  for (const c of coins) {
    const g = keyFn(c.userData.t); const n = count[g]++;
    await carry(c, [gx[g] + (n % 3 - 1) * 2.8, 0.1 + 0.09, 4 - Math.floor(n / 3) * 2.8], [0, R(-0.3, 0.3), 0], { h: 2.5, ms: 380 }); sfx('clink');
  }
  return count;
}
function tally(n) { return '|'.repeat(n).replace(/\|\|\|\|\|/g, '卌 ').trim(); }
function drawFreq(title, labels, count) {
  objs.board.draw((c, W, H) => drawTable(c, W, H, { title, head: ['المجموعة', 'العلامات', 'التكرار'], rows: labels.map((l, i) => [l, '|'.repeat(count[i]), AR2(count[i])]).concat([['المجموع', '', AR2(count.reduce((a, b) => a + b, 0))]]), hl: labels.length }));
}

startLab({
  grade: 'الأول المتوسط', term: 'الأول',
  short: 'تصنيف قطع النقد', title: 'هل تستطيع تصنيف قطع النقد حسب خواصها؟', page: 81,
  materials: ['مجموعة من القطع النقدية', 'عدسة مكبّرة', 'دفتر العلوم (جدول تكراري)'],
  safety: 'أغسلُ يديّ بعد التعاملِ مع النقود، ولا أضعُها في فمي.',
  hyp: {
    lead: 'يمكنُ وضعُ الأشياءِ في مجموعاتٍ بناءً على خواصِّها. أتوقّع:',
    q: 'يمكنُ تصنيفُ القطعِ النقديةِ نفسِها …',
    opts: [{ k: 'a', t: 'بطرائقَ مختلفةٍ حسبَ الخاصيّةِ التي نختارُها' }, { k: 'b', t: 'بطريقةٍ واحدةٍ صحيحةٍ فقط' }],
    good: 'a'
  },
  overview: [[0, 30, 40], [0, 2, 4]],
  build() {
    objs.tray = makeTray(); objs.tags = [];
    MIX.forEach((ti, i) => { const c = makeCoin(TYPES[ti]); c.position.set(-14 + R(-6.5, 6.5), 0.72 + (i % 3) * 0.02, 4 + R(-4, 4)); c.rotation.y = R(0, 6); coins.push(c); });
    objs.lens = makeMagnifier(); objs.lens.group.position.set(-3, 0.5, 14); scene.add(objs.lens.group);
    objs.board = makeBoard(22, 12, [6, 0, -16]);
  },
  steps: [
    {
      title: 'النظرُ إلى مجموعةِ القطعِ النقدية', text: 'أنظرُ إلى مجموعةِ القطعِ النقديةِ بالعدسةِ المكبّرة، وألاحظُ خواصَّها الفيزيائية: اللونَ، والحجمَ (القطر)، والقيمةَ المكتوبةَ عليها، والنقوش.',
      hint: 'العدسة المكبّرة', cam: [[-14, 16, 18], [-14, 0, 4]], target: () => objs.lens.group,
      async run() {
        const L = { m: objs.lens, target: V3(-14, 0.8, 4), dist: 9, fov: 30, k: 0 }; lenses.push(L);
        const pose = lensPose(V3(-14, 0.8, 4), [-14, 16, 18], 0.4);
        await moveTo(objs.lens.group, pose.p, 1000, pose.r); await tween(600, (t) => (L.k = t));
        for (const p of [[-17, 2], [-11, 6], [-14, 4]]) await tween(1100, (t) => { L.target.lerp(V3(p[0], 0.8, p[1]), 0.08); });
        await tween(400, (t) => (L.k = 1 - t)); await moveTo(objs.lens.group, [-3, 0.5, 14], 700, [0, 0, 0]);
        addNote('١. الملاحظة', 'القطع تختلف في اللون (نحاسي، فضي، ثنائي اللون) وفي الحجم والقيمة المكتوبة.');
      },
      q: [{ p: 'أيٌّ ممّا يلي خاصيّةٌ فيزيائيةٌ للقطعِ النقدية يمكنُ ملاحظتُها دونَ تغييرِ المادّة؟', o: ['اللونُ والحجم', 'قابليّتُها للاشتعال', 'تفاعلُها مع الحمض'], a: 0, ex: 'الخواصُّ الفيزيائيةُ نلاحظُها أو نقيسُها دونَ أن تتغيّرَ هويّةُ المادّة، مثل اللونِ والحجمِ والكتلة.' }]
    },
    {
      title: 'اختيارُ خاصيّةٍ للفرز', text: 'أختارُ خاصيّةً تساعدُني على فرزِ النقودِ ووضعِها في مجموعات.',
      hint: 'زر نفّذ', cam: [[0, 26, 36], [0, 1, 4]], target: () => objs.board.group,
      async run() {
        const k = await choose('أيُّ خاصيّةٍ ستستعملُ لفرزِ القطع؟', ['اللون', 'القيمة المكتوبة', 'الحجم (القطر)']);
        groupsOf = k;
        const names = ['اللون', 'القيمة المكتوبة', 'الحجم (القطر)'][k];
        addNote('٢. الخاصية المختارة', names);
      }
    },
    {
      title: 'التصنيفُ والجدولُ التكراري', text: 'أصنّفُ النقودَ وأفصلُ بينها حسبَ الخاصيّةِ التي اخترتُها، ثم أسجّلُ بياناتي في جدولٍ تكراري.',
      hint: 'القطع النقدية', cam: [[4, 28, 34], [6, 2, 2]], target: () => coins[0],
      async run() {
        let labels, cols, fn, title;
        if (groupsOf === 0) { labels = ['نحاسيّ', 'فضّيّ', 'ثنائيّ اللون']; cols = ['#b8704a', '#7f8c99', '#b8902e']; fn = (t) => ({ copper: 0, silver: 1, bi: 2 })[t.col]; title = 'التصنيف حسب اللون'; }
        else if (groupsOf === 1) { labels = ['أقلّ من ٢٥ هللة', '٢٥ أو ٥٠ هللة', 'ريال']; cols = ['#e67e22', '#2e86de', '#27ae60']; fn = (t) => t.v < 25 ? 0 : t.v < 100 ? 1 : 2; title = 'التصنيف حسب القيمة'; }
        else { labels = ['صغيرة', 'متوسطة', 'كبيرة']; cols = ['#8e44ad', '#2e86de', '#c0392b']; fn = (t) => t.r < 1.08 ? 0 : t.r < 1.25 ? 1 : 2; title = 'التصنيف حسب الحجم'; }
        const count = await sortBy(fn, labels, cols); drawFreq(title, labels, count);
        addNote('٣. الجدول التكراري', labels.map((l, i) => `${l}: ${AR2(count[i])}`).join('، '));
      },
      q: [{ p: 'ما فائدةُ الجدولِ التكراري؟', o: ['يُظهرُ عددَ مرّاتِ تكرارِ كلِّ مجموعةٍ بطريقةٍ منظّمة', 'يغيّرُ خواصَّ القطع', 'يحدّدُ قيمةَ النقود'], a: 0, ex: 'الجدولُ التكراريُّ ينظّمُ البيانات: لكلِّ مجموعةٍ علاماتُ عدٍّ ومجموعُ تكرارها.' }]
    },
    {
      title: 'المقارنةُ بطريقةِ زميل', text: 'أوضّحُ كيف صنّفتُ النقود، ثم أقارنُ طريقتي في التصنيفِ بطريقةٍ استعملها زميلي: التصنيفُ حسبَ الكتلة بالميزان.',
      hint: 'القطع النقدية', cam: [[4, 28, 34], [6, 2, 2]], target: () => coins[3],
      async run() {
        const count = await sortBy((t) => t.m < 3 ? 0 : t.m < 4.5 ? 1 : 2, ['أقلّ من ٣ غ', '٣–٤٫٥ غ', 'أكثر من ٤٫٥ غ'], ['#16a085', '#d35400', '#2c3e50']);
        drawFreq('طريقة الزميل: التصنيف حسب الكتلة', ['أقلّ من ٣ غ', '٣–٤٫٥ غ', 'أكثر من ٤٫٥ غ'], count);
        addNote('٤. طريقة زميل', 'صنّف زميلي القطع حسب الكتلة فحصل على مجموعات مختلفة عن مجموعاتي.');
      },
      q: [
        { p: 'لماذا اختلفت المجموعاتُ بين طريقتي وطريقةِ زميلي مع أنّها القطعُ نفسُها؟', o: ['لأنّ كلًّا منّا استخدمَ خاصيّةً مختلفةً للتصنيف', 'لأنّ القطعَ تغيّرت', 'لأنّ أحدَنا أخطأَ حتمًا'], a: 0, ex: 'التصنيفُ يعتمدُ على الخاصيّةِ المختارة، ويمكنُ تصنيفُ الأشياءِ نفسِها بطرائقَ مختلفةٍ كلُّها صحيحة.' },
        { p: 'أيٌّ ممّا يلي صفةٌ أخرى كان يمكنُ التصنيفُ بناءً عليها؟', o: ['السُّمكُ أو انجذابُها للمغناطيس', 'رائحتُها', 'طعمُها'], a: 0, ex: 'يمكنُ التصنيفُ حسبَ القيمة، أو الكتلة، أو القطر، أو السُّمك، أو لونِ الفلز، أو النقش، أو سنةِ الإصدار، أو الانجذابِ للمغناطيس.' }
      ]
    }
  ],
  concl: '<p>يمكنُ تصنيفُ الأشياءِ في مجموعاتٍ بناءً على <b>خواصِّها الفيزيائية</b> مثل اللونِ والحجمِ والكتلة، ويُسجَّلُ عددُ أفرادِ كلِّ مجموعةٍ في <b>جدولٍ تكراري</b>. والقطعُ نفسُها يمكنُ تصنيفُها بطرائقَ مختلفةٍ حسبَ الخاصيّةِ المختارة، وكلُّ طريقةٍ تكشفُ معلوماتٍ مختلفةً عنها.</p>',
  more: 'جرّبْ مغناطيسًا: هل تنجذبُ بعضُ القطعِ إليه؟ ماذا يدلُّ ذلك على الفلزِّ المصنوعةِ منه؟'
});
