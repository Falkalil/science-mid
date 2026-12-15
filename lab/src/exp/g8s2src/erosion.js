// ===== التجربة الاستهلالية: ما الذي يحدثُ عندما تكونُ الطبقةُ السطحيةُ غيرَ محمية؟ — الثاني المتوسط ف٢ · ص ١١١ =====
const NX = 40, NZ = 24, W = 20, D = 12;
let geo, h0 = [];
const hAt = (x, z) => 3.2 * Math.exp(-((x + 4) ** 2) / 30) * (0.7 + 0.3 * Math.cos(z * 0.4)) + 2.6 * Math.exp(-((x - 5) ** 2) / 18) + 0.3;
function makeTerrain() {
  geo = new THREE.PlaneGeometry(W, D, NX, NZ); geo.rotateX(-Math.PI / 2); const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); const h = hAt(x, z); p.setY(i, h); h0.push(h); }
  geo.computeVertexNormals(); const m = new THREE.Mesh(geo, std({ map: soilTex('#7a5a3a'), roughness: 1 })); m.position.set(0, 0.3, 0); m.receiveShadow = m.castShadow = true; scene.add(m); return m;
}
const moss = [];
function makeMoss() { const gm = std({ color: 0x4f8a2f, roughness: 0.9 }); const im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.35, 6, 4), gm, 500); const d = new THREE.Object3D(); for (let i = 0; i < 500; i++) { const x = R(-10, 0), z = R(-6, 6); d.position.set(x, 0.3 + hAt(x, z), z); d.scale.set(1, 0.5, 1).multiplyScalar(R(0.7, 1.3)); d.updateMatrix(); im.setMatrixAt(i, d.matrix); } im.visible = false; scene.add(im); return im; }
function makeTray() { const g = glassBox(W + 0.6, 4, D + 0.6, 0.08); g.position.set(0, 2.2, 0); scene.add(g); const b = new THREE.Mesh(new THREE.BoxGeometry(W + 0.6, 0.3, D + 0.6), std({ color: 0xbfc5cc, metalness: 0.6, roughness: 0.4 })); b.position.y = 0.15; scene.add(b); }
function makeCan() { const g = new THREE.Group(); const m = std({ color: 0x2f9e6f, metalness: 0.3, roughness: 0.4 }); const b = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 2.1, 4.4, 28), m); b.position.y = 2.2; const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.38, 5.5, 12), m); sp.position.set(2.8, 3.4, 0); sp.rotation.z = -0.95; g.add(b, sp); g.position.set(-18, 0, 8); shadowAll(g); scene.add(g); return g; }
let drops = null;
startLab({
  grade: 'الثاني المتوسط', term: 'الثاني',
  short: 'التربة غير المحمية', title: 'ما الذي يحدثُ عندما تكونُ الطبقةُ السطحيةُ للتربةِ غيرَ محمية؟', page: 111,
  materials: ['مزيج من الرمل الرطب والتربة', 'وعاء بلاستيكي أو ورق ألومنيوم', 'حزازيات أو أعشاب', 'إبريق ري أو مرشّ ماء'],
  safety: 'أمسحُ الماءَ المنسكب، وأغسلُ يديّ بعد التعاملِ مع التربة.',
  hyp: {
    lead: 'الغطاءُ النباتيُّ يحمي التربة. أتوقّعُ عند سقوطِ المطرِ على النموذج أنّ …',
    q: 'أتوقّعُ أنّ التربةَ التي تجرفُها مياهُ المطرِ أكثرَ هي …',
    opts: [{ k: 'a', t: 'التربةُ الخاليةُ من الغطاءِ النباتي' }, { k: 'b', t: 'التربةُ المغطّاةُ بالأعشاب' }],
    good: 'a'
  },
  overview: [[0, 18, 24], [0, 1, 0]],
  build() { makeTray(); objs.terr = makeTerrain(); objs.moss = makeMoss(); objs.can = makeCan(); makeTag('مغطّاة بالأعشاب', { w: 4.6, h: 1, pos: [-5, 0.4, 7.4], bg: '#4f8a2f', fg: '#fff' }); makeTag('بدون غطاء نباتي', { w: 4.6, h: 1, pos: [5, 0.4, 7.4], bg: '#8a5a2a', fg: '#fff' });
    drops = new Particles(new THREE.SphereGeometry(0.08, 6, 4), new THREE.MeshBasicMaterial({ color: 0x9fd4ee }), 600); lab.hooks.push((dt) => drops.update(dt));
    objs.mud = new THREE.Mesh(new THREE.BoxGeometry(5, 0.1, D - 0.4), std({ color: 0x6a4a2a, roughness: 1 })); objs.mud.position.set(7.4, 0.35, 0); objs.mud.scale.y = 0.01; scene.add(objs.mud); objs.board = makeBoard(20, 9, [14, 0, -12], { rotY: -0.5 }); },
  steps: [
    { title: 'تشكيلُ النموذج', text: 'أستخدمُ مزيجًا من الرملِ الرطبِ والتربةِ لتشكيلِ نموذجٍ مصغّرٍ فيه تلٌّ ووديان.', hint: 'النموذج', cam: [[0, 14, 20], [0, 1, 0]], target: () => objs.terr, async run() { sfx('sand', 0.8); await tween(900, (t) => (objs.terr.scale.y = Math.max(0.05, t))); } },
    { title: 'تغطيةُ جزءٍ بالأعشاب', text: 'أستعملُ مجموعةً من الحزازياتِ أو الأعشابِ لتغطيةِ جزءٍ من النموذج (الجهةُ اليسرى)، وأتركُ الجزءَ الآخرَ مكشوفًا.', hint: 'زر نفّذ', cam: [[-3, 14, 18], [-3, 1, 0]], target: () => objs.terr, async run() { objs.moss.visible = true; sfx('foil', 0.6); } },
    { title: 'تمثيلُ سقوطِ الأمطار', text: 'أمثّلُ سقوطَ الأمطارِ على النموذجِ برشِّ الماءِ من إبريقِ الريّ بالتساوي على الجزأين، وألاحظُ ما يحدث.', hint: 'إبريق الريّ', cam: [[2, 13, 20], [1, 1, 0]], target: () => objs.can,
      async run() { await carry(objs.can, [-6, 12, 0], [0, 0, -0.6], { h: 3, ms: 900 }); sfx('pour', 3.2); const p = geo.attributes.position;
        await tween(3600, (t) => { objs.can.position.x = -6 + 12 * (0.5 - 0.5 * Math.cos(t * Math.PI * 3)); for (let n = 0; n < 6; n++) drops.add({ pos: V3(objs.can.position.x + 4.4 + R(-1.5, 1.5), 10, R(-4, 4)), v: V3(0, -18, 0), s: 1, step: (q, d) => { q.pos.addScaledVector(q.v, d); return q.pos.y > 1; } });
          for (let i = 0; i < p.count; i++) { const x = p.getX(i); if (x > 0.5) { const loss = Math.min(1, t) * 0.55 * Math.max(0, h0[i] - 0.4); p.setY(i, h0[i] - loss * (1 + 0.3 * Math.sin(p.getZ(i) * 2.3 + x))); } } p.needsUpdate = true; geo.computeVertexNormals();
          objs.mud.scale.y = Math.max(0.01, 8 * t); objs.mud.position.y = 0.3 + 0.4 * t; }, lin);
        await carry(objs.can, [-18, 0, 8], [0, 0, 0], { h: 3, ms: 800 });
        objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'الملاحظات', head: ['الجزء', 'ما حدث للتربة'], rows: [['المغطّى بالأعشاب', 'بقيت التربة في مكانها'], ['غير المغطّى', 'انجرفت التربة وتجمّع الطين أسفل الوادي']] })); addNote('٣. الملاحظة', 'جرفت المياه التربة المكشوفة إلى أسفل، وبقيت التربة المغطّاة بالأعشاب في مكانها.'); },
      q: [
        { p: 'ماذا حدثَ للتربةِ الخاليةِ من الغطاءِ النباتي؟', o: ['جرفتها مياهُ الأمطارِ إلى الأسفل (انجراف/تعرية)', 'بقيت في مكانِها', 'ازدادت ارتفاعًا'], a: 0, ex: 'دونَ جذورٍ تمسكُها يسهلُ على الماءِ جرفُ حبيباتِ التربة.' },
        { p: 'كيف يحمي الغطاءُ النباتيُّ التربة؟', o: ['تمسكُ الجذورُ حبيباتِ التربة، وتخفّفُ الأوراقُ قوّةَ ارتطامِ قطراتِ المطر', 'يجعلُ التربةَ أثقلَ فقط', 'لا يحميها'], a: 0, ex: 'لذلك يُعدُّ التشجيرُ والمحافظةُ على المراعي من طرقِ حمايةِ التربةِ من الانجراف.' }
      ] }
  ],
  concl: '<p>عند سقوطِ المطرِ <b>انجرفت التربةُ المكشوفة</b> إلى أسفلِ النموذجِ وتجمّعت طينًا في الوادي، بينما <b>بقيت التربةُ المغطّاةُ بالأعشاب</b> في مكانِها؛ لأنّ الجذورَ تمسكُ حبيباتِ التربة والأوراقَ تخفّفُ ارتطامَ المطر. فالمحافظةُ على <b>الغطاءِ النباتيّ</b> تحمي الطبقةَ السطحيةَ الخصبةَ من التعرية.</p>',
  more: 'لماذا يزرعُ المزارعونَ في المناطقِ المنحدرةِ على شكلِ مدرّجات؟ اربطْ ذلك بنتائجِ التجربة.'
});
