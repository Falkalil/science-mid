// ===== استقصاء من واقع الحياة: حجم الجسيمات والامتصاص — الثاني المتوسط · ص ١٨٨–١٨٩ =====
const FORMS = [{ n: 'مكعّب السكر', t: 95 }, { n: 'حبيبات السكر', t: 40 }, { n: 'جسيمات السكر المطحون', t: 12 }];
const BX = (i) => -8 + i * 8;
function sugarCube() { const m = new THREE.Mesh(new RoundedBoxGeometry(1.5, 1.5, 1.5, 2, 0.08), std({ color: 0xffffff, roughness: 0.85, map: canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#fbfbfb'; c.fillRect(0, 0, w, h); noise(c, w, h, 2500, '#d8d8d8', 0.3, 0.7, 1, 2); }) })); m.castShadow = true; scene.add(m); return m; }
function grains(n, size, x, y, z, sp) { const g = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.2, transparent: true, opacity: 0.9 }), n); const d = new THREE.Object3D(); for (let i = 0; i < n; i++) { d.position.set(x + R(-sp, sp), y + R(0, sp * 0.4), z + R(-sp, sp)); d.rotation.set(R(0, 3), R(0, 3), R(0, 3)); d.scale.setScalar(size * R(0.7, 1.2)); d.updateMatrix(); g.setMatrixAt(i, d.matrix); } scene.add(g); g.userData.base = size; return g; }
function makeMortar() { const g = new THREE.Group(); const pts = []; for (let i = 0; i <= 12; i++) { const t = i / 12; pts.push(new THREE.Vector2(1.8 + 1.4 * Math.sin(t * 1.5), t * 2.6)); } pts.unshift(new THREE.Vector2(0, 0)); const b = new THREE.Mesh(new THREE.LatheGeometry(pts, 40), std({ color: 0xe8dcc2, roughness: 0.6, side: THREE.DoubleSide })); const p = new THREE.Mesh(new THREE.CapsuleGeometry(0.45, 4.2, 6, 16), std({ color: 0xe8dcc2, roughness: 0.6 })); p.position.set(1.4, 3.6, 0); p.rotation.z = -0.5; g.add(b, p); g.position.set(-14, 0, 10); shadowAll(g); scene.add(g); g.userData.p = p; return g; }
function makeBalance() { const g = new THREE.Group(); const base = new THREE.Mesh(new RoundedBoxGeometry(10, 0.8, 3, 2, 0.2), std({ color: 0xd9dde2, metalness: 0.5, roughness: 0.4 })); base.position.y = 0.4; const pan = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 0.15, 30), steel); pan.position.set(-3.2, 1.8, 0); const post = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 1, 8), steel); post.position.set(-3.2, 1.2, 0); const beams = [0, 1, 2].map((i) => { const b = new THREE.Mesh(new THREE.BoxGeometry(6, 0.18, 0.25), steel); b.position.set(1.2, 1.2, -0.8 + i * 0.8); return b; }); g.add(base, pan, post, ...beams); g.position.set(14, 0, 9); shadowAll(g); scene.add(g); return g; }
startLab({
  grade: 'الثاني المتوسط', term: 'الأول', bookPages: [188, 189],
  short: 'حجم الجسيمات والامتصاص', title: 'استقصاء: حجم الجسيمات والامتصاص — لماذا يجبُ أن نمضغَ الطعامَ جيّدًا؟', page: 188,
  materials: ['كأس (عدد ٣)', 'هاون ومدقّة', 'سكر على شكل مكعّبات', 'ماء دافئ', 'مقياس حرارة (عدد ٣)', 'ميزان ثلاثي الأذرع', 'ورق وزن', 'ساعة إيقاف', 'سكر على شكل حبيبات', 'ساق زجاجية للتحريك'],
  safety: 'لا أتناولُ أو أتذوّقُ أيًّا من الموادِّ المستخدمةِ في هذا العمل.',
  hyp: {
    lead: 'تقطيعُ الطعامِ إلى جسيماتٍ صغيرةٍ في الفم والمعدة جزءٌ من الهضمِ الميكانيكي. أتوقّع:',
    q: 'أتوقّعُ أنّ أسرعَ أشكالِ السكرِ ذوبانًا هو …',
    opts: [{ k: 'a', t: 'السكرُ المطحون' }, { k: 'b', t: 'مكعّبُ السكر' }],
    good: 'a'
  },
  overview: [[0, 20, 34], [0, 4, 2]],
  build() {
    objs.bk = FORMS.map((f, i) => { const b = new Beaker({ r: 3, h: 7, max: 250 }); b.group.position.set(BX(i), 0, 0); scene.add(b.group); makeTag(f.n, { w: 6, h: 1.1, pos: [BX(i), 0.3, 4.2], bg: '#24529e', fg: '#fff' }); return b; });
    objs.ths = FORMS.map((f, i) => { const t = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 9, 10), glassMaterial(0xffffff, 0.3)); t.position.set(BX(i) + 1.8, 5, -1); t.rotation.z = 0.2; scene.add(t); const r = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 4, 8), std({ color: 0xd92626 })); r.position.set(BX(i) + 1.55, 2.5, -1); r.rotation.z = 0.2; scene.add(r); return t; });
    objs.cube1 = sugarCube(); objs.cube1.position.set(-16, 0.75, 4); objs.cube2 = sugarCube(); objs.cube2.position.set(-13.5, 0.75, 4);
    objs.grain = grains(160, 0.12, 9, 0.2, 14, 1); objs.mortar = makeMortar(); objs.bal = makeBalance(); objs.watch = makeStopwatch([0, 0, 12]);
    objs.board = makeBoard(24, 11, [-18, 0, -12], { rotY: 0.45 });
  },
  steps: [
    {
      title: 'طحنُ مكعّبِ السكر', text: 'أضعُ مكعّبَ سكرٍ في الهاونِ وأطحنُه بالمدقّةِ حتى يصبحَ السكرُ مسحوقًا.',
      hint: 'مكعّب السكر', cam: [[-12, 12, 22], [-13, 2, 9]], target: () => objs.cube1,
      async run() { await carry(objs.cube1, [-14, 1.2, 10], null, { h: 3, ms: 700 }); const p = objs.mortar.userData.p; for (let k = 0; k < 6; k++) { await tween(200, (t) => (p.position.y = 3.6 - 1.6 * t)); sfx('tap'); objs.cube1.scale.multiplyScalar(0.8); await tween(150, (t) => (p.position.y = 2 + 1.6 * t)); } objs.cube1.visible = false; objs.powder = grains(300, 0.06, -14, 0.6, 10, 1.1); }
    },
    {
      title: 'قياسُ كتلٍ متساوية', text: 'أقيسُ بالميزانِ كتلةَ السكرِ المطحون، ثم أقيسُ كتلتَي مكعّبِ سكرٍ وعيّنةٍ من حبيباتِ السكر، بحيث تكونُ الكتلُ الثلاثُ متساويةً تقريبًا (٤ غ)، وأسجّلُها في جدولِ البيانات.',
      hint: 'الميزان', cam: [[12, 12, 24], [13, 2, 9]], target: () => objs.bal,
      async run() { for (let i = 0; i < 3; i++) { sfx('click'); await wait(500); } objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'زمن إذابة جسيمات السكر', head: ['حجم دقائق السكر', 'الكتلة', 'زمن الذوبان'], rows: FORMS.map((f) => [f.n, '٤ غ', '']) })); addNote('٢. الكتل', 'الكتلة ٤ غ لكل شكل (ثابت).'); }
    },
    {
      title: 'ماءٌ دافئٌ بدرجةِ الحرارةِ نفسِها', text: 'أضعُ كمّيّةً متساويةً من الماءِ الدافئِ في الكؤوسِ الثلاث، وأستخدمُ مقياسَ الحرارةِ لأتأكّدَ أنّ درجاتِ الحرارةِ متساوية (٤٠ °س).',
      hint: 'الكأس الأولى', cam: [[0, 16, 28], [0, 4, 1]], target: () => objs.bk[0].group,
      async run() { sfx('pour', 2); await tween(1600, (t) => objs.bk.forEach((b) => b.setMl(150 * t))); addNote('٣. الثوابت', 'كمية الماء ودرجة حرارته (٤٠ °س) والكتلة ومقدار التحريك متساوية.'); },
      q: [{ p: 'ما المتغيّرُ المستقلُّ في هذه التجربة؟', o: ['حجمُ جسيماتِ السكر', 'درجةُ حرارةِ الماء', 'كتلةُ السكر'], a: 0, ex: 'نغيّرُ حجمَ الجسيماتِ فقط، ونثبّتُ الكتلةَ وكمّيّةَ الماءِ ودرجةَ حرارتِه والتحريك؛ والمتغيّرُ التابعُ زمنُ الذوبان.' }]
    },
    {
      title: 'وضعُ العيّناتِ والتحريكُ وقياسُ الزمن', text: 'أضعُ مكعّبَ السكرِ في الكأسِ الأولى، وحبيباتِ السكرِ في الثانية، والسكرَ المطحونَ في الثالثة في الوقتِ نفسِه، وأشغّلُ ساعةَ الإيقاف، وأحرّكُ كلَّ العيّناتِ بالتساوي، وأقيسُ الزمنَ الذي تأخذُه كلُّ عيّنةٍ حتى تذوب.',
      hint: 'ساعة الإيقاف', cam: [[0, 14, 26], [0, 3, 0]], target: () => objs.watch.group,
      async run() {
        await Promise.all([carry(objs.cube2, [BX(0), 0.9, 0], null, { h: 9, ms: 900 }), moveTo(objs.grain, [BX(1) - 9, 0.5, -14], 900), moveTo(objs.powder, [BX(2) + 14, 0.5, -10], 900)]);
        sfx('drip'); FF(true); const times = []; const rows = FORMS.map((f) => [f.n, '٤ غ', '…']);
        await tween(5200, (t) => { const sec = t * 100; objs.watch.set(sec, 's'); ffSet(t, `${AR2(Math.round(sec))} ث`);
          const k = (i) => Math.min(1, sec / FORMS[i].t);
          objs.cube2.scale.setScalar(Math.max(0.001, 1 - k(0))); objs.grain.material.opacity = 0.9 * (1 - k(1)); objs.grain.visible = k(1) < 1; objs.powder.material.opacity = 0.9 * (1 - k(2)); objs.powder.visible = k(2) < 1;
          FORMS.forEach((f, i) => { if (k(i) >= 1 && !times[i]) { times[i] = 1; rows[i][2] = AR2(f.t) + ' ث'; sfx('beep'); objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'زمن إذابة جسيمات السكر', head: ['حجم دقائق السكر', 'الكتلة', 'زمن الذوبان'], rows, hl: i })); } });
        }, lin);
        FF(false); addNote('٤. أزمنة الذوبان', 'المطحون: ١٢ ث، الحبيبات: ٤٠ ث، المكعّب: ٩٥ ث.');
      },
      q: [
        { p: 'أيُّ أشكالِ السكرِ ذابَ أسرع؟ وأيُّها أبطأ؟', o: ['الأسرعُ المطحون، والأبطأُ المكعّب', 'الأسرعُ المكعّب، والأبطأُ المطحون', 'ذابت كلُّها معًا'], a: 0, ex: 'الجسيماتُ الصغيرةُ مساحةُ سطحِها الكلّيّةُ أكبر، فتتعرّضُ لجزيئاتِ الماءِ أكثرَ وتذوبُ أسرع.' },
        { p: 'لماذا يجبُ أن تمضغَ غذاءَك مضغًا كاملًا؟', o: ['لتصغيرِ جسيماتِه فتزيدَ مساحةُ سطحِها وتعملَ عليها العصاراتُ الهاضمةُ أسرع', 'لزيادةِ كتلةِ الطعام', 'لتبريدِ الطعام'], a: 0, ex: 'المضغُ هضمٌ ميكانيكيٌّ يسهّلُ الهضمَ الكيميائيَّ ويسرّعُه، كما ذابَ السكرُ المطحونُ أسرع.' }
      ]
    }
  ],
  concl: '<p>ذابَ <b>السكرُ المطحونُ</b> في نحو ١٢ ثانية، والحبيباتُ في ٤٠ ثانية، والمكعّبُ في ٩٥ ثانية؛ فكلّما <b>صغرَ حجمُ الجسيمات</b> زادت مساحةُ سطحِها وزادَ معدّلُ ذوبانِها. وبالطريقةِ نفسِها يساعدُ <b>المضغُ</b> وتقطيعُ الطعامِ (الهضمُ الميكانيكي) على تسريعِ عملِ العصاراتِ الهاضمة.</p>',
  more: 'اكتبْ مقالًا في مجلّةِ الحائطِ توضّحُ فيه ما يجبُ أن يفعلَه زملاؤك لتحدثَ عمليةُ هضمِ الطعامِ بشكلٍ أفضل.'
});
