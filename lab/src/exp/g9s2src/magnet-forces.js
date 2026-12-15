// ===== التجربة الاستهلالية: القوى المغناطيسية — الثالث المتوسط ف٢ · ص ١٦٣ =====
function barMag(flip) { const g = new THREE.Group(); const L = 3.2; const a = new THREE.Mesh(new RoundedBoxGeometry(L, 1, 1.4, 2, 0.12), std({ color: 0xd63031, roughness: 0.4 })); a.position.x = -L / 2; const b = new THREE.Mesh(new RoundedBoxGeometry(L, 1, 1.4, 2, 0.12), std({ color: 0x2e5fa8, roughness: 0.4 })); b.position.x = L / 2; g.add(a, b);
  makeTag('N', { w: 1, h: 0.9, pos: [-L / 2 - 0.6, 0.51, 0], parent: g, face: false, bg: '#d63031', fg: '#fff' }).rotation.x = -Math.PI / 2; makeTag('S', { w: 1, h: 0.9, pos: [L / 2 + 0.6, 0.51, 0], parent: g, face: false, bg: '#2e5fa8', fg: '#fff' }).rotation.x = -Math.PI / 2;
  g.children.forEach((c) => { if (c.isMesh && c.geometry.type !== 'PlaneGeometry') c.position.y = 0; }); g.position.y = 0.6; shadowAll(g); scene.add(g); return g; }
function arrow(col) { const g = new THREE.Group(); const s = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 2, 8), new THREE.MeshBasicMaterial({ color: col })); s.rotation.z = Math.PI / 2; const h = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.7, 12), new THREE.MeshBasicMaterial({ color: col })); h.rotation.z = -Math.PI / 2; h.position.x = 1.3; g.add(s, h); g.visible = false; scene.add(g); return g; }
const rows = [];
function draw() { objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'ملاحظاتي على المغناطيسين', head: ['القطبان المتقابلان', 'ما حدث', 'نوع القوّة'], rows, hl: rows.length - 1 })); }
startLab({
  grade: 'الثالث المتوسط', term: 'الثاني',
  short: 'القوى المغناطيسية', title: 'القوى المغناطيسية — كيف يؤثّرُ كلُّ مغناطيسٍ في الآخر؟', page: 163,
  materials: ['قضيبان مغناطيسيان', 'ورقة بيضاء'],
  safety: 'لا أتركُ المغناطيسين يصطدمان بقوّةٍ حتى لا ينكسرا.',
  hyp: {
    lead: 'نضعُ قضيبين مغناطيسيين على طرفي ورقةٍ بيضاء، ونقرّبُ أحدَهما من الآخر. أتوقّع:',
    q: 'أتوقّعُ أنّ القطبين المختلفين (N و S) …',
    opts: [{ k: 'a', t: 'يتجاذبان، والمتشابهين يتنافران' }, { k: 'b', t: 'يتنافران، والمتشابهين يتجاذبان' }],
    good: 'a'
  },
  overview: [[0, 16, 18], [0, 0, 0]],
  build() { const paper = new THREE.Mesh(new THREE.PlaneGeometry(24, 9), std({ color: 0xfbfaf6, roughness: 0.95 })); paper.rotation.x = -Math.PI / 2; paper.position.y = 0.03; paper.receiveShadow = true; scene.add(paper);
    objs.a = barMag(); objs.a.position.x = -8; objs.b = barMag(); objs.b.position.x = 8; objs.arA = arrow(0xffc861); objs.arB = arrow(0xffc861); objs.board = makeBoard(22, 8, [0, 0, -12]); },
  steps: [
    { title: 'تقريبُ القطبِ S من القطبِ N', text: 'أحرّكُ المغناطيسَ الأيسرَ ببطءٍ نحو المغناطيسِ الأيمن (القطبُ S مقابلَ القطبِ N)، وأسجّلُ ما يحدثُ لكلٍّ منهما.', hint: 'المغناطيس الأيسر', cam: [[0, 13, 16], [0, 0, 0]], target: () => objs.a,
      async run() { const A = objs.a, B = objs.b; await moveTo(A, [-4.6, 0.6, 0], 1200); objs.arA.visible = objs.arB.visible = true; objs.arA.position.set(-3, 2.3, 0); objs.arA.rotation.y = 0; objs.arB.position.set(3, 2.3, 0); objs.arB.rotation.y = Math.PI; await wait(400);
        await Promise.all([moveTo(B, [3.2, 0.6, 0], 350, undefined, lin), moveTo(A, [-3.2, 0.6, 0], 350, undefined, lin)]); sfx('clink'); objs.arA.visible = objs.arB.visible = false; rows.push(['S ← → N (مختلفان)', 'انجذب المغناطيسان والتصقا', 'تجاذب']); draw(); } },
    { title: 'قلبُ أحدِ المغناطيسين', text: 'أُعيدُ المغناطيسين إلى طرفي الورقة، وأقلبُ المغناطيسَ الأيسرَ ليتقابلَ قطبان متشابهان (N مقابلَ N)، ثم أكرّرُ التقريب.', hint: 'المغناطيس الأيسر', cam: [[0, 13, 16], [0, 0, 0]], target: () => objs.a,
      async run() { const A = objs.a, B = objs.b; await Promise.all([moveTo(A, [-8, 0.6, 0], 600), moveTo(B, [8, 0.6, 0], 600)]); await moveTo(A, [-8, 2.5, 0], 400); await moveTo(A, [-8, 2.5, 0], 600, [0, Math.PI, 0]); await moveTo(A, [-8, 0.6, 0], 400);
        await moveTo(A, [-1.5, 0.6, 0], 1500); objs.arA.visible = objs.arB.visible = true; objs.arA.position.set(-5, 2.3, 0); objs.arA.rotation.y = Math.PI; objs.arB.position.set(5, 2.3, 0); objs.arB.rotation.y = 0;
        await moveTo(B, [6.5, 0.6, 0.6], 500, [0, 0.3, 0], easeOut); sfx('tap'); rows.push(['N ← → N (متشابهان)', 'دفع كلّ مغناطيس الآخر بعيدًا قبل أن يتلامسا', 'تنافر']); draw(); addNote('٢. التنافر', 'تحرّك المغناطيس الأيمن مبتعدًا دون أن يلمسه المغناطيس الأيسر.'); },
      q: [
        { p: 'كيف يؤثّرُ كلُّ مغناطيسٍ في الآخر؟', o: ['بقوّةِ تجاذبٍ أو تنافرٍ عن بُعدٍ دون تلامس، تتوقّفُ على القطبين المتقابلين', 'لا يؤثّرُ إلّا عند التلامس', 'بقوّةِ تجاذبٍ دائمًا'], a: 0, ex: 'لكلِّ مغناطيسٍ مجالٌ مغناطيسيٌّ يؤثّرُ في المغناطيسِ الآخرِ عن بُعد.' },
        { p: 'لماذا تحرّكَ المغناطيسُ الأيمنُ رغم أنّنا لم نلمسه؟', o: ['لأنّ المغناطيسَ الأيسرَ أثّرَ فيه بقوّةِ تنافرٍ عبرَ مجالِه المغناطيسي، وأثّرَ فيه الأيمنُ بقوّةٍ مساويةٍ معاكسة', 'لأنّ الورقةَ تحرّكت', 'بسببِ الجاذبية'], a: 0, ex: 'القوى المغناطيسيةُ متبادلة: كلُّ مغناطيسٍ يؤثّرُ في الآخرِ بقوّةٍ مساويةٍ في المقدارِ ومعاكسةٍ في الاتجاه.' }
      ] }
  ],
  concl: '<p>عندما تقابلَ <b>قطبان مختلفان</b> (S و N) <b>تجاذبَ</b> المغناطيسان، وعندما تقابلَ <b>قطبان متشابهان</b> <b>تنافرا</b> ودفعَ كلٌّ منهما الآخرَ دون تلامس. فالقوّةُ المغناطيسيةُ <b>تؤثّرُ عن بُعدٍ</b> عبرَ المجالِ المغناطيسي، وهي <b>متبادلة</b>؛ وبها يتحرّكُ القطارُ المغناطيسيُّ دون أن يلامسَ القضبان.</p>',
  more: 'ضعْ ورقةً فوقَ المغناطيسين ورشَّ عليها برادةَ حديدٍ. ارسمْ شكلَ خطوطِ المجالِ في حالتي التجاذبِ والتنافر.'
});
