// ===== التجربة الاستهلالية: كيف تؤثّرُ درجةُ الحرارةِ في جزيئاتِ الغاز؟ — الأول المتوسط ف٢ · ص ١٥ =====
function makeBasin(x, col, label, ice) {
  const g = new THREE.Group(); const w = glassBox(12, 7, 10, 0.08); w.position.y = 3.6; g.add(w);
  const water = new THREE.Mesh(new THREE.BoxGeometry(11.6, 3.4, 9.6), new THREE.MeshPhysicalMaterial({ color: col, transparent: true, opacity: 0.4, depthWrite: false })); water.position.y = 1.9; water.renderOrder = 2; g.add(water);
  if (ice) for (let i = 0; i < 9; i++) { const c = new THREE.Mesh(new RoundedBoxGeometry(1.4, 1.2, 1.4, 1, 0.3), new THREE.MeshPhysicalMaterial({ color: 0xeef8ff, transparent: true, opacity: 0.8, roughness: 0.15 })); c.position.set(R(-4.5, 4.5), 3.4, R(-3.5, 3.5)); c.rotation.set(R(0, 3), R(0, 3), 0); g.add(c); }
  g.position.set(x, 0, 0); scene.add(g); makeTag(label, { w: 4.6, h: 1.1, pos: [x, 0.3, 6.2], bg: ice ? '#2e86de' : '#e74c3c', fg: '#fff' }); return g;
}
function makeFlask() {
  const pts = [[0, 0], [2.4, 0], [2.6, 0.4], [2.6, 5], [2.2, 6.2], [0.9, 7.2], [0.85, 8.6]].map((p) => new THREE.Vector2(...p));
  const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.LatheGeometry(pts, 40), (() => { const m = glassMaterial(0xe8f4ff, 0.06); m.envMapIntensity = 0.9; return m; })()); b.renderOrder = 6; g.add(b);
  const film = new THREE.Mesh(new THREE.SphereGeometry(0.85, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.45, roughness: 0.05, iridescence: 1, iridescenceIOR: 1.3, side: THREE.DoubleSide, depthWrite: false })); film.position.y = 8.6; film.scale.y = 0.05; film.visible = false; g.add(film);
  g.position.set(0, 0, 10); shadowAll(b); scene.add(g); g.userData.film = film; return g;
}
const mols = [];
let speed = 1;
startLab({
  grade: 'الأول المتوسط', term: 'الثاني',
  short: 'الحرارة وجزيئات الغاز', title: 'كيف تؤثّرُ درجةُ الحرارةِ في جزيئاتِ الغاز؟', page: 15,
  materials: ['قنينة بلاستيكية', 'ماء وصابون', 'وعاء فيه ماء ساخن', 'وعاء فيه ماء بارد وثلج'],
  safety: 'أحذرُ عند التعاملِ مع الماءِ الساخن.',
  hyp: {
    lead: 'نسخّنُ الهواءَ داخلَ القنينة ثم نبرّدُه. أتوقّعُ أنّ غشاءَ الصابونِ على الفوهة …',
    q: 'عند تسخينِ القنينةِ فإنّ غشاءَ الصابونِ …',
    opts: [{ k: 'a', t: 'ينتفخُ إلى الخارج، وينكمشُ إلى الداخلِ عند التبريد' }, { k: 'b', t: 'لا يتغيّرُ في الحالتين' }],
    good: 'a'
  },
  overview: [[0, 16, 30], [0, 4, 2]],
  build() {
    objs.hot = makeBasin(-9, 0xe88a5a, 'ماء ساخن', false); objs.cold = makeBasin(9, 0x5aa8e8, 'ماء بارد وثلج', true); objs.fl = makeFlask();
    const g = new THREE.SphereGeometry(0.16, 8, 6), m = new THREE.MeshBasicMaterial({ color: 0x3d7bd9, toneMapped: false });
    for (let i = 0; i < 40; i++) { const s = new THREE.Mesh(g, m); s.userData.v = V3(R(-1, 1), R(-1, 1), R(-1, 1)).normalize(); objs.fl.add(s); s.position.set(R(-1.8, 1.8), R(0.6, 5), R(-1.8, 1.8)); mols.push(s); }
    lab.hooks.push((dt) => mols.forEach((s) => { s.position.addScaledVector(s.userData.v, dt * 3 * speed); const p = s.position; const r = p.y > 5 ? 0.7 : 2.2; if (Math.hypot(p.x, p.z) > r) { s.userData.v.x *= -1; s.userData.v.z *= -1; p.x *= 0.95; p.z *= 0.95; } if (p.y < 0.5 || p.y > 8.4) { s.userData.v.y *= -1; p.y = Math.min(8.4, Math.max(0.5, p.y)); } }));
    objs.board = makeBoard(20, 9, [0, 0, -14]);
  },
  steps: [
    { title: 'غشاءُ الصابون', text: 'أمسحُ بإصبعي فوهةَ القنينةِ بمزيجٍ من الماءِ والصابون حتى يتكوّنَ غشاءٌ رقيقٌ فوقَ فتحتِها.', hint: 'القنينة', cam: [[2, 12, 24], [0, 5, 10]], target: () => objs.fl,
      async run() { const f = objs.fl.userData.film; f.visible = true; sfx('drip'); await tween(500, (t) => (f.material.opacity = 0.45 * t)); } },
    { title: 'في الماءِ الساخن', text: 'أضعُ القنينةَ في الوعاءِ المملوءِ إلى منتصفِه بالماءِ الساخن، وألاحظُ ما يحدثُ لغشاءِ الصابون.', hint: 'القنينة', cam: [[-6, 12, 22], [-9, 5, 0]], target: () => objs.fl,
      async run() { await carry(objs.fl, [-9, 0.3, 0], null, { h: 4, ms: 1000 }); sfx('drip'); const f = objs.fl.userData.film; await tween(2400, (t) => { speed = 1 + 1.8 * t; f.scale.y = 0.05 + 1.1 * t; }); addNote('٢. التسخين', 'انتفخ غشاء الصابون إلى أعلى على شكل فقاعة.'); },
      q: [{ p: 'لماذا انتفخَ الغشاءُ عند التسخين؟', o: ['تحرّكت جزيئاتُ الهواءِ أسرعَ وتباعدت فتمدّدَ الهواءُ ودفعَ الغشاء', 'دخلَ الماءُ القنينة', 'الصابونُ سخُن فقط'], a: 0, ex: 'ارتفاعُ درجةِ الحرارةِ يزيدُ طاقةَ حركةِ الجزيئات، فتتباعدُ ويزدادُ حجمُ الغاز.' }] },
    { title: 'في الماءِ البارد', text: 'أنقلُ القنينةَ برفقٍ إلى وعاءٍ مملوءٍ إلى منتصفِه بماءٍ باردٍ به ثلج، محافظًا على الغشاءِ حتى لا يزول، وألاحظُ ما يحدث.', hint: 'القنينة', cam: [[6, 12, 22], [9, 5, 0]], target: () => objs.fl,
      async run() { await carry(objs.fl, [9, 0.3, 0], null, { h: 3, ms: 1200 }); const f = objs.fl.userData.film; await tween(2400, (t) => { speed = 2.8 - 2.3 * t; f.scale.y = 1.15 - 1.75 * t; }); f.rotation.x = 0;
        objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'الملاحظات', head: ['الحالة', 'غشاء الصابون', 'جزيئات الهواء'], rows: [['ماء ساخن', 'ينتفخ إلى أعلى', 'أسرع ومتباعدة'], ['ماء بارد وثلج', 'يغوص إلى الداخل', 'أبطأ ومتقاربة']] })); addNote('٣. التبريد', 'غاص الغشاء إلى داخل الفوهة.'); },
      q: [{ p: 'ما الذي أدّى إلى غوصِ الغشاءِ إلى الداخلِ عند التبريد؟', o: ['تباطأت الجزيئاتُ وتقاربت فانكمشَ الهواء', 'تمدّدَ الهواء', 'تبخّرَ الصابون'], a: 0, ex: 'انخفاضُ درجةِ الحرارةِ يقلّلُ حركةَ الجزيئات، فيقلُّ حجمُ الغاز.' }] }
  ],
  concl: '<p>عند <b>التسخين</b> تتحرّكُ جزيئاتُ الهواءِ أسرعَ وتتباعد، فيتمدّدُ الهواءُ و<b>ينتفخُ</b> الغشاء؛ وعند <b>التبريد</b> تتباطأُ وتتقارب، فينكمشُ الهواءُ و<b>يغوصُ</b> الغشاء. وهذا يفسّرُ لماذا يرتفعُ الهواءُ الساخنُ في الغلافِ الجوّيِّ ويهبطُ الهواءُ البارد.</p>',
  more: 'لماذا يُنصحُ بفحصِ ضغطِ إطاراتِ السيارةِ صباحًا قبلَ أن تسخنَ في الطريق؟'
});
