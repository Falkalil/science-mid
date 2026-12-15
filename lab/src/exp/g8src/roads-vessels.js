// ===== التجربة الاستهلالية: النقل عبر الطرائق والأوعية الدموية — الثاني المتوسط · ص ١٣١ =====
const OUT = [[-14, 0], [-8, -2], [-2, -6], [5, -8], [11, -6]];    // مسار الذهاب (من المركز إلى الحيّ)
const BACK = [[11, -6], [13, 0], [9, 6], [1, 7], [-7, 5], [-14, 0]]; // مسار العودة
const SMALL = [[11, -6], [12.5, -4], [13, -2], [13, 0]];             // شوارع صغيرة داخل الحيّ
function makeCityMap() {
  const tex = canvasTex(2048, 1440, (c, w, h) => {
    const P = (x, z) => [(x / 40 + 0.5) * w, (z / 28 + 0.5) * h];
    c.fillStyle = '#e8e2d2'; c.fillRect(0, 0, w, h); noise(c, w, h, 15000, '#c9c1aa', 0.04, 0.1, 2, 5);
    for (let i = 0; i < 90; i++) { c.fillStyle = `rgba(${R(150, 190) | 0},${R(160, 190) | 0},${R(150, 170) | 0},.5)`; const [x, y] = P(R(-19, 19), R(-13, 13)); c.fillRect(x, y, R(30, 90), R(30, 70)); }
    const road = (pts, col, wd) => { c.strokeStyle = col; c.lineWidth = wd; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); pts.forEach(([x, z], i) => { const [a, b] = P(x, z); i ? c.lineTo(a, b) : c.moveTo(a, b); }); c.stroke(); };
    road([[-19, 10], [19, 10]], '#b9b3a3', 22); road([[-19, -11], [19, -11]], '#b9b3a3', 22); road([[0, -13], [0, 13]], '#b9b3a3', 22);
    road(OUT, '#8a8578', 40); road(BACK, '#8a8578', 40); road(SMALL, '#8a8578', 16);
    c.direction = 'rtl'; c.textAlign = 'center'; c.font = '800 54px Tajawal'; c.fillStyle = '#3a2a18';
    let [x, y] = P(-14, 0); c.fillStyle = '#c0392b'; c.beginPath(); c.arc(x, y, 40, 0, 7); c.fill(); c.fillStyle = '#3a2a18'; c.fillText('نقطة الانطلاق', x, y - 60);
    [x, y] = P(12, -3); c.fillText('الحيّ (المحطّة)', x + 60, y - 80);
  });
  const m = new THREE.Mesh(new THREE.BoxGeometry(40, 0.2, 28), [0, 1, 2, 3, 4, 5].map((i) => i === 2 ? std({ map: tex, roughness: 0.8 }) : std({ color: 0xd9d2c0 }))); m.position.y = 0.1; m.receiveShadow = true; scene.add(m); return m;
}
function line(pts, col, w = 0.35) { const c = new THREE.CatmullRomCurve3(pts.map(([x, z]) => V3(x, 0.32, z))); const m = new THREE.Mesh(new THREE.TubeGeometry(c, 100, w, 8), std({ color: col, roughness: 0.4, emissive: col, emissiveIntensity: 0.3 })); m.geometry.setDrawRange(0, 0); scene.add(m); return { m, c, n: m.geometry.index.count }; }
function makeTruck() { const g = new THREE.Group(); const c = new THREE.Mesh(new RoundedBoxGeometry(1.2, 1, 1, 1, 0.15), std({ color: 0xf2f2f2, roughness: 0.4 })); c.position.set(0.9, 0.7, 0); const b = new THREE.Mesh(new RoundedBoxGeometry(2, 1.3, 1.1, 1, 0.1), std({ color: 0xe67e22, roughness: 0.5 })); b.position.set(-0.6, 0.85, 0); g.add(c, b); [-1, 0.9].forEach((x) => [-0.55, 0.55].forEach((z) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.2, 12), blackPlastic); w.rotation.x = Math.PI / 2; w.position.set(x, 0.25, z); g.add(w); })); shadowAll(g); scene.add(g); return g; }
async function drive(r, ms) { await tween(ms, (t) => { const p = r.c.getPointAt(Math.min(0.999, t)), q = r.c.getPointAt(Math.min(1, t + 0.002)); objs.truck.position.set(p.x, 0.25, p.z); objs.truck.lookAt(q.x, 0.25, q.z); objs.truck.rotateY(-Math.PI / 2); r.m.geometry.setDrawRange(0, Math.floor(r.n * t / 3) * 3); }, lin); }
startLab({
  grade: 'الثاني المتوسط', term: 'الأول',
  short: 'الطرق والأوعية الدموية', title: 'النقل عبر الطرق والأوعية الدموية — كيف يشبهُ جهازُ الدورانِ شبكةَ الطرق؟', page: 131,
  materials: ['خريطة مدينتك أو قريتك', 'قلمان ملوّنان', 'دفتر العلوم'],
  safety: 'لا توجدُ مخاطرُ خاصّةٌ في هذا النشاط.',
  hyp: {
    lead: 'تنقلُ الطرقُ البضائعَ إلى المنازلِ والمصانع، وتنقلُ الأوعيةُ الدمويةُ الموادَّ خلالَ الجسم. أتوقّع:',
    q: 'إذا مثّلت نقطةُ الانطلاقِ القلبَ، فإنّ الطرقَ تمثّلُ …',
    opts: [{ k: 'a', t: 'الأوعيةَ الدموية: شرايينَ للذهابِ وأوردةً للعودةِ وشعيراتٍ في الأحياء' }, { k: 'b', t: 'العظامَ والعضلات' }],
    good: 'a'
  },
  overview: [[0, 34, 26], [0, 0, 1]],
  build() {
    objs.map = makeCityMap(); objs.out = line(OUT, 0xd62d2d); objs.back = line(BACK, 0x2d5fd6); objs.small = line(SMALL, 0x9b59b6, 0.18);
    objs.truck = makeTruck(); objs.truck.position.set(-14, 0.25, 0);
    objs.heart = new THREE.Mesh(new THREE.SphereGeometry(1.1, 20, 14), std({ color: 0xc0392b, roughness: 0.4 })); objs.heart.scale.set(1, 0.8, 1); objs.heart.position.set(-16.5, 1, 2.5); objs.heart.visible = false; scene.add(objs.heart);
    objs.block = new THREE.Group(); [-0.8, 0, 0.8].forEach((z) => { const b = new THREE.Mesh(new THREE.ConeGeometry(0.35, 1.2, 12), std({ color: 0xff6a00, roughness: 0.5 })); b.position.set(0, 0.8, z); objs.block.add(b); }); const bar = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.3, 2.4), std({ color: 0xffffff })); bar.position.y = 1.2; objs.block.add(bar); objs.block.position.set(5, 0, -8); objs.block.visible = false; shadowAll(objs.block); scene.add(objs.block);
    objs.houses = []; for (let i = 0; i < 6; i++) { const h = new THREE.Mesh(new RoundedBoxGeometry(1.4, 1.2, 1.4, 1, 0.1), new THREE.MeshStandardMaterial({ color: 0xf0e2c8, emissive: 0x44ff66, emissiveIntensity: 0 })); h.position.set(14 + (i % 3) * 1.8, 0.8, -6 + Math.floor(i / 3) * 2.2); shadowAll(h); scene.add(h); objs.houses.push(h); }
    objs.board = makeBoard(24, 11, [0, 0, -20]);
  },
  steps: [
    {
      title: 'تفحّصُ الخريطة', text: 'أتفحّصُ خريطةَ المدينة، وأحدّدُ الطرقَ التي تمرُّ بأحيائها المختلفة: طرقٌ رئيسةٌ عريضة، وشوارعُ صغيرةٌ داخلَ الأحياء.',
      hint: 'الخريطة', cam: [[0, 34, 22], [0, 0, 0]], target: () => objs.map,
      async run() { sfx('foil', 0.6); await wait(600); addNote('١. الخريطة', 'طرق رئيسة عريضة تصل بين الأحياء، وشوارع صغيرة داخل كل حيّ.'); }
    },
    {
      title: 'تتبّعُ رحلةِ الذهابِ إلى المحطّة', text: 'أتتبّعُ مسارَ رحلةٍ من نقطةِ الانطلاقِ إلى الحيّ (المحطّةِ المطلوبة)، وأوصلُ البضائعَ إلى منازلِ الحيِّ عبرَ الشوارعِ الصغيرة.',
      hint: 'الشاحنة', cam: [[0, 30, 22], [2, 0, -2]], target: () => objs.truck,
      async run() { await drive(objs.out, 2600); await drive(objs.small, 1200); objs.houses.forEach((h) => (h.material.emissiveIntensity = 0.35)); sfx('clink'); }
    },
    {
      title: 'تتبّعُ مسارِ العودة', text: 'أتتبّعُ مسارًا آخرَ أختارُه لرحلةِ العودةِ إلى نقطةِ الانطلاق، ثم أرسمُ مخطّطًا يوضّحُ مسارَي الذهابِ والعودة.',
      hint: 'الشاحنة', cam: [[0, 30, 22], [0, 0, 1]], target: () => objs.truck,
      async run() { await drive(objs.back, 2800); objs.heart.visible = true; sfx('tap');
        objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'المقارنة: شبكة الطرق وجهاز الدوران', head: ['في المدينة', 'في الجسم'], rows: [['نقطة الانطلاق', 'القلب'], ['طريق الذهاب (أحمر)', 'الشرايين: من القلب'], ['طريق العودة (أزرق)', 'الأوردة: إلى القلب'], ['الشوارع الصغيرة في الحيّ', 'الشعيرات الدموية'], ['البضائع', 'الأكسجين والغذاء'], ['المنازل', 'خلايا الجسم وأنسجته']] }));
        addNote('٣. المخطّط', 'مسار الذهاب يمثّل الشرايين، ومسار العودة يمثّل الأوردة، والشوارع الصغيرة تمثّل الشعيرات الدموية.'); },
      q: [{ p: 'إذا مثّلت نقطةُ الانطلاقِ القلب، فماذا تمثّلُ طرقُ الذهابِ وطرقُ العودة؟', o: ['الذهابُ: الشرايين، والعودةُ: الأوردة', 'الذهابُ: الأوردة، والعودةُ: الشرايين', 'كلاهما شعيراتٌ دموية'], a: 0, ex: 'الشرايينُ تحملُ الدمَ بعيدًا عن القلب، والأوردةُ تعيدُه إليه، والشعيراتُ تصلُ بينهما داخلَ الأنسجة.' }]
    },
    {
      title: 'التفكيرُ الناقد: طريقٌ مغلق', text: 'ماذا يحدثُ لو أُغلقَ طريقُ الذهابِ إلى الحيّ؟ أقارنُ بين الطرقِ ذاتِ النهاياتِ المغلقةِ وانسدادِ الشرايين.',
      hint: 'زر نفّذ', cam: [[4, 26, 16], [6, 0, -5]], target: () => objs.board.group,
      async run() { objs.block.visible = true; sfx('tap'); objs.truck.position.set(-14, 0.25, 0); objs.out.m.geometry.setDrawRange(0, 0);
        await tween(1600, (t) => { const p = objs.out.c.getPointAt(0.62 * t), q = objs.out.c.getPointAt(Math.min(1, 0.62 * t + 0.002)); objs.truck.position.set(p.x, 0.25, p.z); objs.truck.lookAt(q.x, 0.25, q.z); objs.truck.rotateY(-Math.PI / 2); }, lin);
        sfx('beep'); await tween(1200, (t) => objs.houses.forEach((h) => { h.material.emissive.setHex(0xff3322); h.material.emissiveIntensity = 0.35 * t; }));
        addNote('٤. الطريق المغلق', 'لم تصل البضائع إلى الحيّ، كما يمنع انسداد الشريان وصول الأكسجين والغذاء إلى الأنسجة فتتضرّر.'); },
      q: [{ p: 'ماذا يحدثُ لأنسجةِ عضلةِ القلبِ إذا انسدَّ أحدُ الشرايينِ التي تغذّيها؟', o: ['لا يصلُها الأكسجينُ والغذاءُ فتتضرّرُ (نوبة قلبية)', 'تعملُ أفضل', 'لا يحدثُ شيء'], a: 0, ex: 'كما لا تصلُ البضائعُ إلى حيٍّ طريقُه مغلق، لا يصلُ الدمُ المحمّلُ بالأكسجينِ إلى الأنسجةِ بعد الانسداد.' }]
    }
  ],
  concl: '<p>يشبهُ <b>جهازُ الدوران</b> شبكةَ الطرق: القلبُ نقطةُ الانطلاق، و<b>الشرايينُ</b> تحملُ الدمَ بعيدًا عن القلب، و<b>الأوردةُ</b> تعيدُه إليه، و<b>الشعيراتُ الدمويةُ</b> كالشوارعِ الصغيرةِ داخلَ الأحياءِ توصلُ الأكسجينَ والغذاءَ إلى الخلايا. وكما يمنعُ الطريقُ المغلقُ وصولَ البضائع، يمنعُ <b>انسدادُ الشريانِ</b> وصولَ الدمِ إلى الأنسجةِ فتتضرّر.</p>',
  more: 'ابحثْ عن العاداتِ التي تحافظُ على الشرايينِ سليمةً من الانسداد: الغذاءُ الصحيّ، والنشاطُ البدنيّ، والابتعادُ عن التدخين.'
});
