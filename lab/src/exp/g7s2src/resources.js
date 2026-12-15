// ===== التجربة الاستهلالية: ما الموارد الطبيعية؟ — الأول المتوسط ف٢ · ص ١٨٣ =====
const COLS = ['بلاستيك', 'ورق', 'معدن', 'زجاج', 'أخرى'];
const OBJ = [{ n: 'قنينة ماء', c: 0, src: 'النفط الخام' }, { n: 'كيس تسوّق', c: 0, src: 'النفط الخام' }, { n: 'دفتر', c: 1, src: 'الأشجار' }, { n: 'علبة عصير', c: 2, src: 'خام الألومنيوم' }, { n: 'ملعقة', c: 2, src: 'خام الحديد' }, { n: 'كأس', c: 3, src: 'الرمل' }, { n: 'برطمان', c: 3, src: 'الرمل' }, { n: 'قلم رصاص', c: 4, src: 'الخشب والجرافيت' }, { n: 'قميص قطني', c: 4, src: 'نبات القطن' }];
function item(o, i) {
  let m; const pos = [-14 + (i % 5) * 3.4, 0, 12 + Math.floor(i / 5) * 3.2];
  if (o.c === 0) m = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 2.6, 20), new THREE.MeshPhysicalMaterial({ color: 0x8ec9ea, transparent: true, opacity: 0.6, roughness: 0.1 }));
  else if (o.c === 1) m = new THREE.Mesh(new RoundedBoxGeometry(2, 0.3, 2.6, 1, 0.05), std({ color: 0xf6f2e8 }));
  else if (o.c === 2) m = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 1.6, 24), std({ color: 0xc0c6cc, metalness: 1, roughness: 0.25 }));
  else if (o.c === 3) m = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.6, 1.8, 24), glassMaterial(0xe8f6ff, 0.1));
  else m = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 3, 6), std({ color: 0xf2c230 }));
  m.geometry.computeBoundingBox(); const h = m.geometry.boundingBox.max.y; m.position.set(pos[0], h, pos[2]); if (o.c === 4) { m.rotation.z = Math.PI / 2; m.position.y = 0.15; } m.castShadow = true; scene.add(m);
  makeTag(o.n, { w: 3, h: 0.8, pos: [pos[0], 0.3, pos[2] + 1.6], bg: '#fff', fg: '#333' }); return m;
}
const counts = COLS.map(() => []);
function draw(hl) { const n = Math.max(...counts.map((c) => c.length), 1); const rows = []; for (let r = 0; r < n; r++) rows.push(COLS.map((_, c) => counts[c][r] || '')); objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'أشياء أستخدمها يوميًّا', head: COLS, rows })); }
startLab({
  grade: 'الأول المتوسط', term: 'الثاني',
  short: 'الموارد الطبيعية', title: 'ما المواردُ الطبيعية؟ — من أين تأتي الأشياءُ التي نستخدمُها؟', page: 183,
  materials: ['دفتر العلوم', 'أشياء من المنزل أو غرفة الصف'],
  safety: 'أتعاملُ مع الأشياءِ الزجاجيةِ بحذر.',
  hyp: {
    lead: 'كلُّ ما نستخدمُه مصنوعٌ من موادَّ تأتي من الأرض. أتوقّع:',
    q: 'أتوقّعُ أنّ أكثرَ مادّةٍ نعتمدُ عليها في حياتِنا اليوميةِ هي …',
    opts: [{ k: 'a', t: 'البلاستيك المصنوع من النفط الخام' }, { k: 'b', t: 'الزجاج' }],
    good: 'a'
  },
  overview: [[0, 18, 32], [0, 3, 2]],
  build() { objs.items = OBJ.map(item); objs.board = makeBoard(28, 12, [0, 0, -14]); draw(); },
  steps: [
    { title: 'رسمُ الجدول', text: 'أرسمُ في دفترِ العلومِ جدولًا من خمسةِ أعمدةٍ معنونة: بلاستيك، ورق، معدن، زجاج، أخرى.', hint: 'لوحة البيانات', cam: [[0, 16, 10], [0, 12, -14]], target: () => objs.board.group, async run() { draw(); sfx('tap'); } },
    { title: 'تصنيفُ الأشياءِ اليومية', text: 'أفكّرُ في الأشياءِ التي أستخدمُها يوميًّا في منزلي أو غرفةِ صفّي، وأكتبُ كلًّا منها تحت العمودِ المناسب.', hint: 'الأشياء', cam: [[0, 16, 28], [0, 3, 2]], target: () => objs.items[0],
      async run() { for (let i = 0; i < OBJ.length; i++) { const o = OBJ[i], m = objs.items[i]; await tween(250, (t) => (m.position.y += Math.sin(t * Math.PI) * 0.2)); counts[o.c].push(o.n); draw(); sfx('tap'); }
        await wait(500); objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'من أين تأتي هذه المواد؟', head: ['الشيء', 'المادة', 'المورد الطبيعي'], rows: OBJ.map((o) => [o.n, COLS[o.c], o.src]) })); addNote('٢. التصنيف', 'بلاستيك: قنينة، كيس. ورق: دفتر. معدن: علبة، ملعقة. زجاج: كأس، برطمان. أخرى: قلم رصاص، قميص.'); },
      q: [
        { p: 'من أيِّ مواردَ طبيعيةٍ يُصنعُ البلاستيك؟', o: ['النفطُ الخام', 'الرمل', 'الأشجار'], a: 0, ex: 'البلاستيكُ يُصنعُ من موادَّ مستخرجةٍ من النفطِ الخامّ، وهو موردٌ غيرُ متجدّد.' },
        { p: 'أيُّ هذه المواردِ متجدّد؟', o: ['الأشجارُ (مصدرُ الورق) والقطن', 'النفطُ الخام', 'خامُ الحديد'], a: 0, ex: 'المواردُ المتجدّدةُ يمكنُ تعويضُها خلالَ فترةٍ قصيرة، كزراعةِ الأشجارِ والقطن.' }
      ] }
  ],
  concl: '<p>كلُّ الأشياءِ التي نستخدمُها مصنوعةٌ من <b>مواردَ طبيعية</b>: البلاستيكُ من <b>النفطِ الخامّ</b>، والورقُ من <b>الأشجار</b>، والمعادنُ من <b>الخامات</b>، والزجاجُ من <b>الرمل</b>. بعضُها <b>متجدّد</b> (الأشجار، القطن) وبعضُها <b>غيرُ متجدّد</b> (النفط، الخامات)، لذلك يجبُ ترشيدُ استهلاكِها وإعادةُ تدويرِها.</p>',
  more: 'أيُّ الموادِّ السابقةِ تعتمدُ عليها أكثر؟ ولماذا؟ اقترحْ طرقًا لتقليلِ استهلاكِك منها.'
});
