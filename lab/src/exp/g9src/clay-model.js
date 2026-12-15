// ===== التجربة الاستهلالية: نموذجٌ لشيءٍ لا يُرى — الثالث المتوسط · ص ١٤٧ =====
const PIECES = [{ k: 'bolt', x: -2.5, z: -1.2, len: 3, rot: 0.3 }, { k: 'bolt', x: 2.2, z: 1.4, len: 2.6, rot: -1.1 }, { k: 'washer', x: 0.4, z: -1.8 }, { k: 'nut', x: -2.4, z: 2 }, { k: 'washer', x: 2.5, z: -2.5, small: true }];
const inside = (p, x, z) => p.k === 'bolt' ? (() => { const dx = x - p.x, dz = z - p.z, c = Math.cos(p.rot), s = Math.sin(p.rot); const u = dx * c + dz * s, v = -dx * s + dz * c; return Math.abs(u) < p.len / 2 + 0.15 && Math.abs(v) < 0.35; })() : Math.hypot(x - p.x, z - p.z) < (p.small ? 0.35 : 0.75);
function metal(p) {
  const m = std({ color: 0xaab2bb, metalness: 0.95, roughness: 0.3 }); let o;
  if (p.k === 'bolt') { o = new THREE.Group(); const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, p.len, 12), m); sh.rotation.z = Math.PI / 2; const hd = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.3, 6), m); hd.rotation.z = Math.PI / 2; hd.position.x = -p.len / 2; o.add(sh, hd); o.rotation.y = -p.rot; }
  else if (p.k === 'washer') o = new THREE.Mesh(new THREE.TorusGeometry(p.small ? 0.25 : 0.55, p.small ? 0.08 : 0.17, 8, 24), m), o.rotation.x = Math.PI / 2;
  else { o = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.45, 6), m); }
  o.position.set(p.x, 1.1, p.z); o.castShadow = true; scene.add(o); return o;
}
function makeClay() { const m = new THREE.MeshPhysicalMaterial({ color: 0x6aa84f, roughness: 0.75, transparent: true, opacity: 1, map: canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#6aa84f'; c.fillRect(0, 0, w, h); noise(c, w, h, 3000, '#000', 0.03, 0.08, 1, 3); }) }); const b = new THREE.Mesh(new RoundedBoxGeometry(9, 2.2, 7, 4, 0.9), m); b.position.y = 1.1; b.castShadow = b.receiveShadow = true; b.visible = false; scene.add(b); return b; }
function makePick() { const g = new THREE.Group(); const s = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.02, 5, 8), std({ color: 0xe8cf9a, roughness: 0.7 })); s.position.y = 2.5; g.add(s); g.position.set(8, 0.3, 6); g.rotation.z = Math.PI / 2; shadowAll(g); scene.add(g); return g; }
const marks = [];
function drawMap(hits, misses, guess) { objs.board.draw((c, W, H) => { c.fillStyle = '#24529e'; c.fillRect(0, 0, W, 50); c.fillStyle = '#fff'; c.font = '800 26px Tajawal'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(guess ? 'رسمي للقطع (نموذجي) مقارنةً بالحقيقة' : 'خريطة التحسّس: ● اصطدم بمعدن  ○ لم يصطدم', W / 2, 26);
  const X = (x) => W / 2 + x / 9 * (W * 0.8), Y = (z) => 60 + (z + 3.5) / 7 * (H - 80); c.strokeStyle = '#6aa84f'; c.lineWidth = 4; c.strokeRect(X(-4.5), Y(-3.5), X(4.5) - X(-4.5), Y(3.5) - Y(-3.5));
  misses.forEach(([x, z]) => { c.strokeStyle = '#9aa7b3'; c.lineWidth = 2; c.beginPath(); c.arc(X(x), Y(z), 6, 0, 7); c.stroke(); }); hits.forEach(([x, z]) => { c.fillStyle = '#c0392b'; c.beginPath(); c.arc(X(x), Y(z), 8, 0, 7); c.fill(); });
  if (guess) { c.strokeStyle = 'rgba(36,82,158,.8)'; c.lineWidth = 5; [[-2.5, -1.2, 3.4, 1], [2.2, 1.4, 3, 1], [0.4, -1.8, 1.6, 1.6], [-2.4, 2, 1.4, 1.4]].forEach(([x, z, w, h]) => { c.strokeRect(X(x - w / 2), Y(z - h / 2), X(x + w / 2) - X(x - w / 2), Y(z + h / 2) - Y(z - h / 2)); }); } }); }
startLab({
  grade: 'الثالث المتوسط', term: 'الأول',
  short: 'نموذج لشيء لا يُرى', title: 'نموذجٌ لشيءٍ لا يُرى — كيف نعرفُ ما بداخلِ الصلصالِ دونَ أن نراه؟', page: 147,
  materials: ['قطعة صلصال', 'قطع معدنية صغيرة (براغٍ، صواميل، حلقات)', 'عود تنظيف أسنان خشبي رفيع', 'دفتر العلوم'],
  safety: 'أستخدمُ العودَ الخشبيَّ بحذر، وأغسلُ يديّ بعدَ التعاملِ مع الصلصال.',
  hyp: {
    lead: 'لا يستطيعُ العلماءُ رؤيةَ الذرّة، لكنّهم بنوا نماذجَ لها من أدلّةٍ غيرِ مباشرة. أتوقّع:',
    q: 'كلّما زادَ عددُ مرّاتِ التحسّسِ بالعود فإنّ رسمي للقطعِ المخفيّة …',
    opts: [{ k: 'a', t: 'يقتربُ أكثرَ من الحقيقة، لكنّه قد لا يطابقُها تمامًا' }, { k: 'b', t: 'يطابقُ الحقيقةَ تمامًا من أوّلِ محاولة' }],
    good: 'a'
  },
  overview: [[0, 18, 22], [0, 1, 0]],
  build() { objs.metals = PIECES.map((p) => { const o = metal(p); o.position.set(-12 + Math.random() * 4, 0.3, 8 + Math.random() * 3); o.userData.p = p; return o; }); objs.clay = makeClay(); objs.pick = makePick(); objs.board = makeBoard(20, 11, [14, 0, -8], { rotY: -0.5 }); },
  steps: [
    {
      title: 'عدُّ القطعِ وإخفاؤها في الصلصال', text: 'يعطيني معلّمي قطعةَ صلصالٍ وبعضَ القطعِ المعدنية. يعدُّها زميلي (٥ قطع) ويغرسُها في الصلصالِ حتى تختفي، ثم نتبادلُ القطعَ فلا أعرفُ أماكنَها.',
      hint: 'القطع المعدنية', cam: [[-4, 12, 18], [-6, 1, 4]], target: () => objs.metals[0],
      async run() { for (const o of objs.metals) { await carry(o, [o.userData.p.x, 1.1, o.userData.p.z], null, { h: 3, ms: 450 }); sfx('clink'); } objs.clay.visible = true; objs.clay.scale.y = 0.01; await tween(900, (t) => (objs.clay.scale.y = Math.max(0.01, t))); sfx('foil', 0.5); }
    },
    {
      title: 'التحسّسُ بالعودِ الخشبي', text: 'أتحسّسُ الصلصالَ بعودٍ خشبيٍّ رفيعٍ في نقاطٍ منتظمة، وأسجّلُ على خريطةٍ النقاطَ التي يصطدمُ فيها العودُ بمعدن.',
      hint: 'العود الخشبي', cam: [[0, 16, 16], [0, 1, 0]], target: () => objs.pick,
      async run() {
        const hits = [], misses = [];
        for (let z = -3; z <= 3; z += 1) for (let x = -4; x <= 4; x += 1) {
          const hit = PIECES.some((p) => inside(p, x, z));
          objs.pick.rotation.set(0, 0, 0); objs.pick.position.set(x, 4, z); await tween(110, (t) => (objs.pick.position.y = 4 - (hit ? 1.6 : 2.6) * t), lin); sfx(hit ? 'click' : 'tap');
          const mk = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), new THREE.MeshBasicMaterial({ color: hit ? 0xe74c3c : 0xffffff })); mk.position.set(x, 2.25, z); scene.add(mk); marks.push(mk);
          (hit ? hits : misses).push([x, z]); drawMap(hits, misses);
        }
        objs.pick.position.set(8, 0.3, 6); objs.pick.rotation.z = Math.PI / 2; objs.hits = hits; objs.misses = misses;
        addNote('٢. التحسّس', `٦٣ نقطة تحسّس، اصطدم العود بمعدن في ${AR2(hits.length)} منها.`);
      }
    },
    {
      title: 'رسمُ نموذجي ومقارنتُه بالحقيقة', text: 'أرسمُ أشكالَ القطعِ المعدنيةِ كما تعرّفتُها من نقاطِ الاصطدام، وأدوّنُ عددَها، ثم أقارنُ رسمي بالقطعِ الموجودةِ فعلًا في الصلصال.',
      hint: 'الصلصال', cam: [[0, 16, 16], [0, 1, 0]], target: () => objs.clay,
      async run() { drawMap(objs.hits, objs.misses, true); await wait(900); await tween(1200, (t) => (objs.clay.material.opacity = 1 - 0.8 * t)); objs.clay.material.depthWrite = false; marks.forEach((m) => (m.visible = false)); sfx('clink');
        addNote('٣. المقارنة', 'استنتجتُ ٤ قطع (برغيين وصامولة وحلقة)، والحقيقة ٥ قطع: لم يكتشف التحسّس الحلقة الصغيرة لأنها وقعت بين نقاط التحسّس.'); },
      q: [
        { p: 'استنتجتَ ٤ قطع، بينما الحقيقةُ ٥ قطع. لماذا؟', o: ['لأنّ الحلقةَ الصغيرةَ وقعت بين نقاطِ التحسّسِ فلم يصطدمْ بها العود', 'لأنّ القطعَ تختفي', 'لأنّ الصلصالَ يغيّرُ المعادن'], a: 0, ex: 'الأدلّةُ غيرُ المباشرةِ محدودة؛ وزيادةُ عددِ نقاطِ التحسّسِ تجعلُ النموذجَ أدقّ.' },
        { p: 'كيف يشبهُ ذلك عملَ العلماءِ في دراسةِ الذرّة؟', o: ['بنوا نماذجَ للذرّةِ من نتائجِ تجاربَ غيرِ مباشرة، وعدّلوها كلّما ظهرت أدلّةٌ جديدة', 'رأوا الذرّةَ بالعينِ المجرّدة', 'لم يستخدموا أيَّ نموذج'], a: 0, ex: 'هكذا تطوّرَ نموذجُ الذرّةِ من نموذجِ طومسون إلى رذرفورد ثم إلى النموذجِ الحديث.' }
      ]
    }
  ],
  concl: '<p>لم نستطعْ رؤيةَ القطعِ المعدنية، لكنّنا بنينا <b>نموذجًا</b> لها من <b>أدلّةٍ غيرِ مباشرة</b> (نقاطِ اصطدامِ العود). جاءَ نموذجُنا قريبًا من الحقيقةِ لكنّه لم يطابقْها تمامًا، وكلّما زادت الأدلّةُ اقتربَ منها. وبالطريقةِ نفسِها بنى العلماءُ <b>نماذجَ الذرّة</b> وعدّلوها كلّما ظهرت أدلّةٌ جديدة.</p>',
  more: 'أعدِ التحسّسَ بنقاطٍ أكثرَ تقاربًا (كلَّ نصفِ سنتيمتر). هل يكتشفُ نموذجُك الحلقةَ الصغيرة؟'
});
