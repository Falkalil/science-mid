// ===== التجربة الاستهلالية: ملاحظةُ القوى الكهربائية — الثالث المتوسط ف٢ · ص ١٣٩ =====
const PIV = V3(0, 15, 0), LEN = 9;
function balloon(col) { const g = new THREE.Group(); const pts = []; for (let i = 0; i <= 20; i++) { const t = i / 20, a = t * Math.PI; pts.push(new THREE.Vector2(Math.sin(a) * 1.7 * (1 - 0.25 * t), -Math.cos(a) * 2.1)); } const b = new THREE.Mesh(new THREE.LatheGeometry(pts, 40), new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.25, clearcoat: 1, sheen: 0.5 })); b.rotation.x = Math.PI; b.position.y = -2.1; const knot = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.4, 12), std({ color: col })); knot.position.y = 0.05; g.add(b, knot); g.userData.charges = []; for (let i = 0; i < 6; i++) { const m = makeTag('−', { w: 0.5, h: 0.5, pos: [Math.cos(i) * 1.0, -2.1 + Math.sin(i * 2.3) * 1.0, 1.75], parent: g, face: false, bg: '#1b2b45', fg: '#fff' }); m.visible = false; g.userData.charges.push(m); } shadowAll(b); scene.add(g); return g; }
function setAng(i, a) { const B = objs.bl[i]; const s = i ? 1 : -1; const off = V3(Math.sin(a) * s * LEN, -Math.cos(a) * LEN, 0); const p = PIV.clone().add(V3(s * 0.4, 0, 0)).add(off); B.position.copy(p); B.rotation.z = a * s; objs.str[i].userData.set(PIV.clone().add(V3(s * 0.4, 0, 0)), p); }
function wool() { const m = new THREE.Mesh(new RoundedBoxGeometry(3.2, 0.6, 2.4, 3, 0.3), std({ color: 0x9b59b6, roughness: 1, map: canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#9b59b6'; c.fillRect(0, 0, w, h); noise(c, w, h, 3000, '#c39bd3', 0.2, 0.6, 1, 2); }) })); m.position.set(10, 0.3, 4); m.castShadow = true; scene.add(m); return m; }
function bits() { const arr = []; for (let i = 0; i < 14; i++) { const b = new THREE.Mesh(new THREE.PlaneGeometry(0.5 + Math.random() * 0.3, 0.4), std({ color: 0xffffff, side: THREE.DoubleSide, roughness: 0.9 })); b.rotation.x = -Math.PI / 2; b.rotation.z = Math.random() * 3; b.position.set(-11 + Math.random() * 4, 0.05, 2 + Math.random() * 3); scene.add(b); arr.push(b); } return arr; }
startLab({
  grade: 'الثالث المتوسط', term: 'الثاني',
  short: 'القوى الكهربائية', title: 'ملاحظةُ القوى الكهربائية — كيف تتأثّرُ الأجسامُ المشحونةُ بعضُها ببعض؟', page: 139,
  materials: ['بالونان متساويان', 'خيط', 'قطعة صوف', 'قصاصات ورق صغيرة', 'حامل'],
  safety: 'لا أنفخُ البالونَ أكثرَ من اللازمِ حتى لا ينفجر.',
  hyp: {
    lead: 'نعلّقُ بالونين ونشحنُهما بالدلكِ بالصوف. أتوقّع:',
    q: 'أتوقّعُ أنّ البالونين المدلوكين بالصوفِ نفسِه …',
    opts: [{ k: 'a', t: 'يتنافران لأنّ شحنتَيهما متشابهتان' }, { k: 'b', t: 'يتجاذبان' }],
    good: 'a'
  },
  overview: [[0, 12, 30], [0, 8, 0]],
  build() { const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 10, 12), steel); bar.rotation.z = Math.PI / 2; bar.position.copy(PIV); const post = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 15, 12), steel); post.position.set(-5, 7.5, 0); const base = new THREE.Mesh(new RoundedBoxGeometry(4, 0.5, 3, 2, 0.2), steel); base.position.set(-5, 0.25, 0); scene.add(bar, post, base); shadowAll(post);
    objs.bl = [balloon(0xe74c3c), balloon(0x3498db)]; objs.str = [makeString(), makeString()]; objs.ang = [0, 0]; setAng(0, 0); setAng(1, 0); objs.wool = wool(); objs.bits = bits(); objs.board = makeBoard(18, 8, [14, 0, -10], { rotY: -0.5 }); },
  steps: [
    { title: 'دلكُ البالونين بالصوف', text: 'أنفخُ بالونين متساويين وأعلّقُ كلًّا منهما بخيط، ثم أدلكُ كلَّ بالونٍ بقطعةِ الصوف.', hint: 'قطعة الصوف', cam: [[4, 11, 30], [3, 8, 0]], target: () => objs.wool,
      async run() { const w = objs.wool, p0 = w.position.clone(); for (let i = 0; i < 2; i++) { const B = objs.bl[i]; const bp = B.position.clone().add(V3(0, -2, 2.4)); await carry(w, bp, [Math.PI / 2, 0, 0], { h: 3, ms: 600 }); sfx('foil', 0.8); await tween(900, (t) => { w.position.x = bp.x + Math.sin(t * 30) * 0.8; }); B.userData.charges.forEach((c, k) => { c.visible = true; c.scale.setScalar(0.01); tween(300, (t) => c.scale.setScalar(Math.max(0.01, t))); }); } await carry(w, p0, [0, 0, 0], { h: 3, ms: 600 }); addNote('١. الشحن', 'انتقلت إلكترونات من الصوف إلى البالونين فأصبح كلٌّ منهما سالب الشحنة.'); } },
    { title: 'تقريبُ البالونين', text: 'أتركُ البالونين معلّقين متجاورين، وألاحظُ ما يحدثُ لهما.', hint: 'البالون الأحمر', cam: [[2, 11, 30], [2, 9, 0]], target: () => objs.bl[0],
      async run() { await tween(1400, (t) => { const a = 0.38 * (1 - Math.cos(t * Math.PI)) / 2 + Math.sin(t * 12) * 0.01 * (1 - t); setAng(0, a); setAng(1, a); }); sfx('tap'); addNote('٢. التنافر', 'ابتعد البالونان أحدهما عن الآخر وانفرج الخيطان.'); },
      q: [{ p: 'لماذا تنافرَ البالونان؟', o: ['لأنّ كلًّا منهما يحملُ شحنةً سالبة، والشحناتُ المتشابهةُ تتنافر', 'لأنّ الهواءَ دفعهما', 'لأنّ الشحناتِ المختلفةَ تتنافر'], a: 0, ex: 'دُلكَ البالونان بالمادّةِ نفسِها فاكتسبا شحنةً من النوعِ نفسِه.' }] },
    { title: 'البالونُ وقصاصاتُ الورق', text: 'أقرّبُ أحدَ البالونين المدلوكين من قصاصاتِ الورقِ الصغيرة، وألاحظ.', hint: 'قصاصات الورق', cam: [[-4, 10, 26], [-5, 6, 2]], target: () => objs.bits[0],
      async run() { const B = objs.bl[0]; objs.str[0].visible = false; await moveTo(B, [-9, 6.2, 4], 1300, [0, 0, 0]); const tip = () => V3(-9, 2.0, 4); await wait(200);
        for (let i = 0; i < 8; i++) { const b = objs.bits[i]; const p0 = b.position.clone(); tween(500, (t) => { const tp = tip(); b.position.lerpVectors(p0, tp.clone().add(V3((i % 4 - 1.5) * 0.4, -0.2 * Math.floor(i / 4), 0)), t * t); b.rotation.x = -Math.PI / 2 + t * 1.4; }); await wait(90); } sfx('click'); await wait(600);
        objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'ملاحظاتي', head: ['الحالة', 'ما حدث', 'التفسير'], rows: [['بالونان مشحونان', 'تنافرا', 'شحنتان متشابهتان'], ['بالون مشحون + ورق', 'انجذب الورق', 'جسم مشحون يجذب جسمًا متعادلًا']] })); },
      q: [{ p: 'لماذا انجذبت قصاصاتُ الورقِ المتعادلةُ إلى البالون؟', o: ['لأنّ الشحنةَ السالبةَ للبالونِ تدفعُ إلكتروناتِ الورقِ بعيدًا فيصبحُ الجزءُ القريبُ موجبًا فيُجذب', 'لأنّ الورقَ مشحونٌ بشحنةٍ سالبة', 'لأنّ الورقَ خفيفٌ فقط'], a: 0, ex: 'هذا هو الشحنُ بالحثّ: تُعادُ توزيعُ الشحناتِ في الجسمِ المتعادلِ فيُجذبُ إلى الجسمِ المشحون.' }] }
  ],
  concl: '<p>عند دلكِ البالونين بالصوفِ <b>انتقلت إلكتروناتٌ</b> إليهما فأصبحا مشحونين بشحنةٍ سالبةٍ متشابهة، فـ<b>تنافرا</b>؛ لأنّ <b>الشحناتِ المتشابهةَ تتنافر والمختلفةَ تتجاذب</b>. وجذبَ البالونُ المشحونُ قصاصاتِ الورقِ المتعادلة بعد أن أعادَ توزيعَ شحناتِها. وهذه <b>القوى الكهربائية</b> تؤثّرُ عن بُعدٍ دون تلامس.</p>',
  more: 'لماذا تلتصقُ الملابسُ بعضُها ببعضٍ عند إخراجِها من مجفّفِ الملابس؟'
});
