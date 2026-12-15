// ===== التجربة الاستهلالية: ما النظامُ البيئي؟ — الأول المتوسط ف٢ · ص ١٥٧ =====
const ITEMS = [{ n: 'أعشاب', live: true }, { n: 'نملة', live: true }, { n: 'خنفساء', live: true }, { n: 'عصفور', live: true }, { n: 'دودة أرض', live: true }, { n: 'فطر', live: true }, { n: 'التربة', live: false }, { n: 'حجارة', live: false }, { n: 'الماء', live: false }, { n: 'الهواء', live: false }, { n: 'ضوء الشمس', live: false }];
function grassPatch() { const g = new THREE.Group(); const base = new THREE.Mesh(new THREE.BoxGeometry(14, 0.4, 14), std({ map: soilTex('#6a4a2a'), roughness: 1 })); base.position.y = 0.2; g.add(base); const gm = std({ color: 0x5a9a3a, roughness: 0.7, side: THREE.DoubleSide });
  const blades = new THREE.InstancedMesh(new THREE.ConeGeometry(0.08, 1.2, 4), gm, 900); const d = new THREE.Object3D(); for (let i = 0; i < 900; i++) { d.position.set(R(-6.8, 6.8), 0.9, R(-6.8, 6.8)); d.rotation.set(R(-0.3, 0.3), R(0, 3), R(-0.3, 0.3)); d.scale.setScalar(R(0.6, 1.3)); d.updateMatrix(); blades.setMatrixAt(i, d.matrix); } g.add(blades);
  for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(rockGeo(i, 0.3, 2), std({ color: 0x9a948a, roughness: 0.9 })); s.scale.setScalar(R(0.4, 0.8)); s.position.set(R(-6, 6), 0.5, R(-6, 6)); g.add(s); }
  const pud = new THREE.Mesh(new THREE.CircleGeometry(1.3, 24), std({ color: 0x6aaed8, roughness: 0.05 })); pud.rotation.x = -Math.PI / 2; pud.position.set(4, 0.42, 3); g.add(pud);
  const ants = []; for (let i = 0; i < 6; i++) { const a = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.25, 4, 6), std({ color: 0x1a1210 })); a.rotation.z = Math.PI / 2; a.position.set(R(-3, 3), 0.48, R(-3, 3)); g.add(a); ants.push(a); }
  const shroom = new THREE.Group(); const st = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.13, 0.6, 8), std({ color: 0xf2ead8 })); st.position.y = 0.7; const cap = new THREE.Mesh(new THREE.SphereGeometry(0.4, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), std({ color: 0xc0392b })); cap.position.y = 1; shroom.add(st, cap); shroom.position.set(-4, 0, -4); g.add(shroom);
  shadowAll(g); scene.add(g); g.userData.ants = ants; return g; }
function frame() { const g = new THREE.Group(); [[0, 4], [0, -4], [4, 0], [-4, 0]].forEach(([x, z]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(x ? 0.3 : 8.3, 0.3, x ? 8.3 : 0.3), std({ color: 0xf1c40f })); b.position.set(x, 1.6, z); g.add(b); }); g.position.set(0, 0, 0); g.visible = false; scene.add(g); return g; }
startLab({
  grade: 'الأول المتوسط', term: 'الثاني',
  short: 'ما النظام البيئي؟', title: 'ما النظامُ البيئي؟ — المخلوقاتُ الحيّةُ والأشياءُ غيرُ الحيّة في مساحةٍ صغيرة', page: 157,
  materials: ['مساحة صغيرة من الأعشاب في المدرسة', 'إطار تحديد (مربّع)', 'عدسة مكبّرة', 'دفتر العلوم'],
  safety: 'لا ألمسُ الحيواناتِ أو النباتاتِ غيرَ المعروفة، وأغسلُ يديّ بعد العمل.',
  hyp: {
    lead: 'النظامُ مجموعةٌ من الأشياءِ التي تتفاعلُ فيما بينها. أتوقّعُ أنّ المساحةَ الصغيرةَ من الأعشاب …',
    q: 'أتوقّعُ أنّ المساحةَ الصغيرةَ من الأعشابِ تحوي …',
    opts: [{ k: 'a', t: 'مخلوقاتٍ حيّةً وأشياءَ غيرَ حيّةٍ تتفاعلُ معًا' }, { k: 'b', t: 'نباتاتٍ فقط' }],
    good: 'a'
  },
  overview: [[0, 18, 20], [0, 0, 0]],
  build() { objs.patch = grassPatch(); objs.frame = frame(); objs.lens = makeMagnifier(); objs.lens.group.position.set(10, 0.5, 8); scene.add(objs.lens.group); objs.board = makeBoard(24, 11, [14, 0, -10], { rotY: -0.5 }); lab.hooks.push((dt, T) => objs.patch.userData.ants.forEach((a, i) => { a.position.x += Math.cos(T * 0.8 + i) * dt * 0.6; a.position.z += Math.sin(T * 0.7 + i * 2) * dt * 0.6; })); },
  steps: [
    { title: 'اختيارُ مساحةٍ صغيرة', text: 'أختارُ مساحةً صغيرةً من الأعشابِ في مدرستي، وأحدّدُها بإطار.', hint: 'الأعشاب', cam: [[0, 16, 16], [0, 0, 0]], target: () => objs.patch, async run() { objs.frame.visible = true; objs.frame.position.y = 6; await moveTo(objs.frame, [0, 0, 0], 800); sfx('tap'); } },
    { title: 'المراقبةُ الدقيقةُ والتسجيل', text: 'أراقبُ بدقّةٍ وأسجّلُ جميعَ الأشياءِ الحيّةِ وغيرِ الحيّةِ الموجودةِ في المساحة، بما فيها الهواءُ والتربةُ وضوءُ الشمس.', hint: 'العدسة المكبّرة', cam: [[0, 10, 10], [0, 0, 0]], target: () => objs.lens.group,
      async run() { const L = { m: objs.lens, target: V3(0, 0.6, 0), dist: 4, fov: 30, k: 0 }; lenses.push(L); const pose = lensPose(V3(0, 0.6, 0), [0, 10, 10], 0.4); await moveTo(objs.lens.group, pose.p, 900, pose.r); await tween(500, (t) => (L.k = t)); for (const p of [[-4, -4], [2, 1], [4, 3], [-2, 3]]) await tween(1000, () => L.target.lerp(V3(p[0], 0.6, p[1]), 0.08)); await tween(400, (t) => (L.k = 1 - t)); await moveTo(objs.lens.group, [10, 0.5, 8], 600, [0, 0, 0]);
        objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'ما وجدته في المساحة', head: ['الشيء', 'حيّ / غير حيّ'], rows: ITEMS.map((i) => [i.n, '']) })); } },
    { title: 'التصنيفُ في مجموعتين', text: 'أصنّفُ الأشياءَ التي شاهدتُها في مجموعتين: المخلوقاتُ الحيّة، والأشياءُ غيرُ الحيّة.', hint: 'لوحة البيانات', cam: [[10, 14, 12], [14, 8, -10]], target: () => objs.board.group,
      async run() { const rows = []; for (const i of ITEMS) { rows.push([i.n, i.live ? 'حيّ 🌱' : 'غير حيّ ⛰']); objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'تصنيف مكوّنات النظام البيئي', head: ['الشيء', 'حيّ / غير حيّ'], rows: rows.concat(ITEMS.slice(rows.length).map((x) => [x.n, ''])), hl: rows.length - 1 })); sfx('tap'); await wait(220); } addNote('٣. التصنيف', 'حيّة: أعشاب، نمل، خنافس، عصفور، دودة، فطر. غير حيّة: تربة، حجارة، ماء، هواء، ضوء الشمس.'); },
      q: [{ p: 'كيف تشكّلُ هذه الأشياءُ نظامًا؟', o: ['لأنّها تتفاعلُ معًا: الأعشابُ تأخذُ الماءَ والضوءَ من البيئة، والحشراتُ تأكلُ الأعشاب، والطيورُ تأكلُ الحشرات', 'لأنّها موجودةٌ في المكانِ نفسِه فقط دونَ أيِّ تفاعل', 'لأنّها كلُّها حيّة'], a: 0, ex: 'النظامُ البيئيُّ هو تفاعلُ المخلوقاتِ الحيّةِ بعضِها مع بعض ومع العواملِ غيرِ الحيّة.' }] }
  ],
  concl: '<p>وجدنا في مساحةٍ صغيرةٍ من الأعشاب <b>مخلوقاتٍ حيّة</b> (أعشاب، حشرات، دودة، فطر، عصفور) و<b>أشياءَ غيرَ حيّة</b> (تربة، ماء، هواء، حجارة، ضوء الشمس). وهذه كلُّها <b>تتفاعلُ معًا</b>، فتشكّلُ <b>نظامًا بيئيًّا</b>.</p>',
  more: 'ارسمْ مخطّطًا يوضّحُ علاقاتِ التغذيةِ بين المخلوقاتِ الحيّةِ التي شاهدتَها.'
});
