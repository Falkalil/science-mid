// ===== استقصاء من واقع الحياة: تعرّف مكوّنات الاستقصاء (السماد ونموّ النبات) — الأول المتوسط · ص ٣٦–٣٧ =====
const DATA = { a: [0, 2, 5, 9, 14, 20, 27, 35], b: [0, 4, 8, 13, 18, 24, 31, 39], c: [0, 1, 5, 8, 12, 15, 19, 22], n: [0, 1, 4, 7, 10, 13, 16, 20] };
const KEYS = ['a', 'b', 'c', 'n'], NAMES = { a: 'السماد (أ)', b: 'السماد (ب)', c: 'السماد (ج)', n: 'بدون سماد' };
const COLS = { a: '#e67e22', b: '#2e86de', c: '#8e44ad', n: '#7f8c8d' };
const PX = [-13.5, -4.5, 4.5, 13.5];

function makeBag(letter, col, pos) {
  const g = new THREE.Group();
  const tex = canvasTex(512, 640, (c, w, h) => {
    c.fillStyle = col; c.fillRect(0, 0, w, h); noise(c, w, h, 5000, '#000', 0.03, 0.08, 1, 3); c.globalAlpha = 1;
    c.fillStyle = '#fff'; c.beginPath(); c.roundRect(48, 120, w - 96, 340, 36); c.fill();
    c.fillStyle = col; c.font = '800 96px Tajawal'; c.textAlign = 'center'; c.direction = 'rtl'; c.fillText('سماد', w / 2, 245);
    c.font = '800 150px Tajawal'; c.fillText(`(${letter})`, w / 2, 420); c.fillStyle = '#fff'; c.font = '800 54px Tajawal'; c.fillText('للنباتات المنزلية', w / 2, 560);
  });
  const body = new THREE.Mesh(new RoundedBoxGeometry(3.6, 4.6, 1.4, 3, 0.45), [std({ color: col, roughness: 0.6 }), std({ color: col, roughness: 0.6 }), std({ color: col, roughness: 0.6 }), std({ color: col, roughness: 0.6 }), std({ map: tex, roughness: 0.55 }), std({ color: col, roughness: 0.6 })]);
  body.position.y = 2.3; const crimp = new THREE.Mesh(new THREE.BoxGeometry(3.7, 0.4, 0.3), std({ color: 0xdddddd, roughness: 0.5 })); crimp.position.y = 4.7;
  g.add(body, crimp); g.position.set(...pos); shadowAll(g); scene.add(g); blob(g, 2.4, 0.35, true); return g;
}

function makeSeed() { const m = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 8), std({ color: 0xd8c08a, roughness: 0.7 })); m.scale.set(1, 0.6, 0.7); m.castShadow = true; scene.add(m); return m; }

function makeCan() {
  const g = new THREE.Group(); const m = std({ color: 0x2f9e6f, metalness: 0.3, roughness: 0.4 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 2.1, 4.4, 28), m); body.position.y = 2.2;
  const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.38, 5.5, 12), m); sp.position.set(2.8, 3.4, 0); sp.rotation.z = -0.95;
  const rose = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.25, 0.6, 16), m); rose.position.set(5, 4.9, 0); rose.rotation.z = -0.95;
  const h = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.2, 8, 20, Math.PI), m); h.position.set(-1.2, 3.6, 0); h.rotation.z = Math.PI / 2;
  g.add(body, sp, rose, h); g.position.set(-22, 0, 8); shadowAll(g); scene.add(g); blob(g, 2.8, 0.4, true); return g;
}

const plants = {};
function setWeek(w) {
  KEYS.forEach((k, i) => { const h = DATA[k][Math.min(7, Math.floor(w))] + (DATA[k][Math.min(7, Math.ceil(w))] - DATA[k][Math.min(7, Math.floor(w))]) * (w % 1);
    const P = plants[k]; const s = Math.max(0.02, h / 39); P.plant.scale.set(0.55 + 0.45 * s, Math.max(0.02, s * 1.55), 0.55 + 0.45 * s); P.grow(Math.min(1, s)); });
}

function drawTableW(upTo, hl = -1) {
  const rows = []; for (let w = 1; w <= upTo; w++) rows.push([AR2(w), ...KEYS.map((k) => AR2(DATA[k][w - 1]))]);
  objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'ارتفاع النبات (سم)', head: ['الأسبوع', 'السماد (أ)', 'السماد (ب)', 'السماد (ج)', 'بدون سماد'], rows, hl }));
}

startLab({
  grade: 'الأول المتوسط', term: 'الأول', bookPages: [36, 37],
  short: 'مكوّنات الاستقصاء', title: 'استقصاء: تعرّف مكوّنات الاستقصاء — أيّ سمادٍ أفضلُ لنموّ النبات؟', page: 36,
  materials: ['ثلاثة أنواع مختلفة من الأسمدة', 'بذور', 'أربعة أصص منفصلة', 'تربة من النوع نفسه', 'مرشّة ماء'],
  safety: 'أغسلُ يديّ بعد التعاملِ مع الأسمدةِ والتربة، ولا أتذوّقُ أيَّ مادّةٍ في المختبر.',
  hyp: {
    lead: 'المزارعُ يريدُ أن يعرفَ أيَّ الأسمدةِ الثلاثةِ يساعدُ على نموٍّ أسرع. أكوّنُ فرضيّة:',
    q: 'إذا سمّدنا الأصصَ بأنواعٍ مختلفةٍ من الأسمدةِ وثبّتنا باقي العوامل، فإنّ …',
    opts: [{ k: 'a', t: 'نموَّ النباتِ سيختلفُ باختلافِ نوعِ السماد' }, { k: 'b', t: 'النباتاتِ جميعَها ستنمو بالمعدّلِ نفسِه' }],
    good: 'a'
  },
  overview: [[0, 30, 58], [0, 7, 0]],
  build() {
    KEYS.forEach((k, i) => { const g = makePlant({ r: 3.2, h: 5, leaves: 6 }); g.position.set(PX[i], 0, 0); scene.add(g); blob(g, 4, 0.45, false);
      plants[k] = g.userData; g.userData.plant.scale.set(0.02, 0.02, 0.02); objs['pot' + k] = g;
      makeTag(NAMES[k], { w: 5.4, h: 1.4, pos: [PX[i], 0.3, 4.6], bg: COLS[k], fg: '#fff' }); });
    objs.bags = { a: makeBag('أ', '#e67e22', [-10, 0, 13]), b: makeBag('ب', '#2e86de', [-5, 0, 13]), c: makeBag('ج', '#8e44ad', [0, 0, 13]) };
    objs.seeds = [0, 1, 2, 3].map((i) => { const s = makeSeed(); s.position.set(8 + i * 0.9, 0.22, 13); return s; });
    objs.can = makeCan();
    objs.ruler = makeRuler(30); objs.ruler.position.set(15, 0.13, 12); scene.add(objs.ruler);
    objs.board = makeBoard(26, 13, [0, 0, -17]);
  },
  steps: [
    {
      title: 'قراءةُ تعليماتِ الأسمدة', text: 'أقرأُ التعليماتِ المكتوبةَ على أكياسِ الأسمدةِ الثلاثة (أ) و(ب) و(ج). كلُّ سمادٍ له مكوّناتٌ مختلفة.',
      hint: 'كيس السماد (ب)', cam: [[-3, 12, 30], [-4, 3, 12]], target: () => objs.bags.b,
      async run() { for (const k of ['a', 'b', 'c']) { const b = objs.bags[k]; const p0 = b.position.clone(); await moveTo(b, [p0.x, 3.5, p0.z + 2], 500, [-0.5, 0, 0]); await wait(450); await moveTo(b, p0, 450, [0, 0, 0]); sfx('foil', 0.3); }
        addNote('١. المتغيّر المستقل', 'نوع السماد: (أ) أو (ب) أو (ج) أو بدون سماد.'); },
      q: [{ p: 'ما العاملُ الذي سيغيّرُه المزارعُ عن قصدٍ في التجربة (المتغيّرُ المستقل)؟', o: ['نوعُ السماد', 'كمّيّةُ الماء', 'نوعُ التربة'], a: 0, ex: 'المتغيّرُ المستقلُّ هو العاملُ الذي يغيّرُه الباحثُ عن قصد، وهنا هو نوعُ السماد.' }]
    },
    {
      title: 'زراعةُ البذور: العواملُ الثابتة', text: 'أزرعُ أربعَ بذورٍ في أربعةِ أصصٍ منفصلة، مستخدمًا في كلِّ مرّةٍ الأصيصَ نفسَه والتربةَ نفسَها. هذه عواملُ يجبُ أن تبقى ثابتةً خلالَ التجربة.',
      hint: 'البذور', cam: [[0, 20, 34], [0, 3, 4]], target: () => objs.seeds[1],
      async run() { for (let i = 0; i < 4; i++) { await carry(objs.seeds[i], [PX[i], 4.4, 0], null, { h: 4, ms: 800 }); sfx('sand', 0.3); await tween(250, (t) => objs.seeds[i].position.y = 4.4 - t * 0.5); objs.seeds[i].visible = false; }
        addNote('٢. الثوابت', 'نوع البذور، الأصيص، التربة، كمية الماء، الضوء ومكان الأصص.'); },
      q: [{ p: 'أيٌّ ممّا يلي من الثوابتِ في هذه التجربة؟', o: ['نوعُ السماد', 'كمّيّةُ الماءِ والتربةُ والأصيص', 'ارتفاعُ النبات'], a: 1, ex: 'الثوابتُ عواملُ تبقى كما هي في كلِّ الأصص، لتكونَ المقارنةُ عادلة.' }]
    },
    {
      title: 'إضافةُ الأسمدةِ وتحديدُ الضابط', text: 'أضيفُ السمادَ (أ) إلى تربةِ الأصيصِ الأوّل، والسمادَ (ب) إلى الثاني، والسمادَ (ج) إلى الثالث، أمّا الأصيصُ الرابعُ فلا أضيفُ إليه أيَّ سماد.',
      hint: 'كيس السماد (أ)', cam: [[0, 20, 34], [0, 3, 4]], target: () => objs.bags.a,
      async run() {
        const pr = new Particles(new THREE.SphereGeometry(0.12, 6, 4), std({ color: 0xf0ead6, roughness: 0.7 }), 300);
        lab.hooks.push((dt) => pr.update(dt));
        for (const [i, k] of [[0, 'a'], [1, 'b'], [2, 'c']]) {
          const b = objs.bags[k], p0 = b.position.clone();
          await carry(b, [PX[i] + 1.5, 9, 0], [0, 0, 1.9], { h: 3, ms: 800 }); sfx('sand', 0.8);
          for (let n = 0; n < 40; n++) pr.add({ pos: V3(PX[i] + R(-0.6, 0.6), 8.5, R(-0.5, 0.5)), v: V3(R(-0.6, 0.6), 0, R(-0.6, 0.6)), s: 1, step: (q, dt) => { q.v.y -= 30 * dt; q.pos.addScaledVector(q.v, dt); if (q.pos.y < 4.3) { q.pos.y = 4.3; q.v.set(0, 0, 0); } } });
          await wait(700); await carry(b, p0, [0, 0, 0], { h: 3, ms: 700 });
        }
        addNote('٣. الضابط', 'الأصيص الرابع (بدون سماد) هو المجموعة الضابطة التي نقارن بها.');
      },
      q: [{ p: 'لماذا تركنا الأصيصَ الرابعَ بدونِ سماد؟', o: ['لأنّنا نسيناه', 'ليكونَ ضابطًا (مجموعةً ضابطة) نقارنُ نتائجَ الأسمدةِ به', 'لتوفيرِ السماد'], a: 1, ex: 'في المحاولةِ الضابطةِ تُثبَّتُ جميعُ العوامل، ونقارنُ بها النتائجَ لنعرفَ أثرَ السمادِ فعلًا.' }]
    },
    {
      title: 'الريُّ والقياسُ أسبوعيًّا (٨ أسابيع)', text: 'أضعُ الأصصَ بجانبِ بعضِها في المكانِ نفسِه، وأرويها يوميًّا بكمّيّاتٍ متساويةٍ من الماء، وأقيسُ ارتفاعَ كلِّ نباتٍ في بدايةِ كلِّ أسبوع، وأسجّلُ البياناتِ مدّةَ ثمانيةِ أسابيع.',
      hint: 'مرشّة الماء', cam: [[0, 24, 50], [0, 7, -4]], target: () => objs.can,
      async run() {
        const can = objs.can, p0 = can.position.clone();
        for (let i = 0; i < 4; i++) { await carry(can, [PX[i] - 5, 9, 0], [0, 0, -0.5], { h: 2, ms: 600 }); sfx('pour', 0.7); await wait(500); }
        await carry(can, p0, [0, 0, 0], { h: 2, ms: 600 });
        FF(true);
        for (let w = 1; w <= 8; w++) {
          await tween(900, (t) => { setWeek(w - 2 + t < 0 ? 0 : w - 2 + t); ffSet((w - 1 + t) / 8, `الأسبوع ${AR2(w)}`); }, lin);
          drawTableW(w, w - 1); sfx('tap');
        }
        FF(false);
        addNote('٤. البيانات', 'بعد ٨ أسابيع: (أ) ٣٥ سم، (ب) ٣٩ سم، (ج) ٢٢ سم، بدون سماد ٢٠ سم.');
      },
      q: [{ p: 'ما المتغيّرُ التابعُ الذي نقيسُه كلَّ أسبوع؟', o: ['ارتفاعُ النبات', 'نوعُ السماد', 'عددُ الأصص'], a: 0, ex: 'المتغيّرُ التابعُ يتأثّرُ بالمتغيّرِ المستقل، ونقيسُه لنرى النتيجة: ارتفاعُ النبات.' }]
    },
    {
      title: 'تمثيلُ البياناتِ بيانيًّا وتحليلُها', text: 'أمثّلُ البياناتِ التي جمعَها المزارعُ في رسمٍ بيانيٍّ خطّيّ، ثم أحلّلُها لأحدّدَ السمادَ الأفضل.',
      hint: 'لوحة البيانات', cam: [[0, 27, 10], [0, 15, -17]], target: () => objs.board.group,
      async run() {
        await tween(1600, (t) => { const n = Math.max(2, Math.round(2 + t * 6)); objs.board.draw((c, W, H) => drawLines(c, W, H, { title: 'ارتفاع النبات (سم) عبر الأسابيع', xs: [1, 2, 3, 4, 5, 6, 7, 8].slice(0, n), series: KEYS.map((k) => ({ name: NAMES[k], col: COLS[k], v: DATA[k].slice(0, n) })), ymax: 40, xl: 'الأسبوع', yl: 'الارتفاع (سم)' })); }, lin);
        addNote('٥. الاستنتاج', 'السماد (ب) أعطى أكبر نمو، والسماد (ج) قريب من عدم التسميد.');
      },
      q: [
        { p: 'اعتمادًا على البيانات، ما نوعُ السمادِ الذي يجبُ على المزارعِ استخدامُه لتنموَ نباتاتُه بشكلٍ أسرع؟', o: ['السماد (أ)', 'السماد (ب)', 'السماد (ج)'], a: 1, ex: 'وصلَ النباتُ مع السماد (ب) إلى ٣٩ سم، وهو أعلى ارتفاعٍ في نهايةِ الأسابيعِ الثمانية.' },
        { p: 'ما الذي تدلُّ عليه نتيجةُ السماد (ج) مقارنةً بالأصيصِ بدونِ سماد؟', o: ['أنّ السماد (ج) لم يكن له أثرٌ يُذكرُ في النموّ', 'أنّ السماد (ج) هو الأفضل', 'أنّ التجربةَ فاشلة'], a: 0, ex: '٢٢ سم مقابلَ ٢٠ سم فرقٌ صغير جدًّا، فأثرُه ضعيفٌ مقارنةً بالضابط.' },
        { p: 'افترضْ أنّ السماد (ب) أغلى ثمنًا من (أ) و(ج). ما الذي قد يؤثّرُ في قرارِ المزارع؟', o: ['يوازنُ بين الفرقِ في النموّ (٣٩ مقابل ٣٥ سم) والفرقِ في السعر', 'يشتري (ج) دائمًا لأنّه الأرخص', 'لا يهمّ السعر إطلاقًا'], a: 0, ex: 'الفرقُ بين (ب) و(أ) ٤ سم فقط؛ لذا قد يكونُ (أ) خيارًا اقتصاديًّا جيّدًا إذا كان (ب) أغلى بكثير.' }
      ]
    }
  ],
  concl: '<p>للاستقصاءِ مكوّناتٌ: <b>متغيّرٌ مستقلّ</b> (نوعُ السماد)، و<b>متغيّرٌ تابع</b> (ارتفاعُ النبات)، و<b>ثوابت</b> (البذور، الأصيص، التربة، الماء، المكان)، و<b>ضابط</b> (الأصيصُ بدونِ سماد). أظهرت البياناتُ أنّ السماد (ب) أعطى أسرعَ نموّ، يليه (أ)، بينما كان أثرُ (ج) ضعيفًا.</p>',
  more: 'هل يحتاجُ كلُّ باحثٍ إلى تبنّي الفرضيّةِ نفسِها عند أداءِ التجربةِ ذاتِها؟ صغْ فرضيّةً ثانيةً يمكنُ اختبارُها بالتجربةِ نفسِها.'
});
