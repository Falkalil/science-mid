// ===== التجربة الاستهلالية: من له صفة وجود الغمّازات؟ — الثالث المتوسط · ص ١١٩ =====
// صفٌّ افتراضيّ من ٣٠ طالبًا (رسومٌ توضيحية)
const N = 30, HAS = [2, 5, 7, 11, 14, 18, 21, 25, 28];
function faceTex(dimple, smile, i) {
  return canvasTex(256, 256, (c, w, h) => {
    const skins = ['#e9c09a', '#d9a87e', '#c99468', '#f0cfae']; c.fillStyle = '#eef3f8'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(128, 70, 92, 60, 0, Math.PI, 0); c.fill(); // شماغ أبيض
    c.fillStyle = skins[i % 4]; c.beginPath(); c.ellipse(128, 140, 68, 80, 0, 0, 7); c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(40, 80); c.quadraticCurveTo(128, 30, 216, 80); c.lineTo(205, 120); c.quadraticCurveTo(128, 70, 51, 120); c.closePath(); c.fill();
    c.fillStyle = '#2a1e18'; c.beginPath(); c.arc(103, 132, 7, 0, 7); c.arc(153, 132, 7, 0, 7); c.fill();
    c.strokeStyle = '#7a3b2a'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); if (smile) c.arc(128, 168, 30, 0.15 * Math.PI, 0.85 * Math.PI); else { c.moveTo(108, 180); c.lineTo(148, 180); } c.stroke();
    if (smile && dimple) { c.strokeStyle = 'rgba(120,60,40,.75)'; c.lineWidth = 5; [[84, 170, 0.2], [172, 170, -0.2]].forEach(([x, y, r]) => { c.beginPath(); c.arc(x, y, 8, Math.PI * 0.6 + r, Math.PI * 1.4 + r); c.stroke(); }); }
  });
}
function makeCardFace(i) {
  const dimple = HAS.includes(i); const m = new THREE.MeshStandardMaterial({ map: faceTex(dimple, false, i), roughness: 0.6 });
  const card = new THREE.Mesh(new RoundedBoxGeometry(3, 0.12, 3, 1, 0.05), [0, 1, 2, 3, 4, 5].map((k) => k === 2 ? m : std({ color: 0xffffff }))); const col = i % 6, row = Math.floor(i / 6);
  card.position.set(-8.5 + col * 3.4, 0.1, -6 + row * 3.4); card.castShadow = true; scene.add(card); card.userData = { dimple, m, i }; return card;
}
startLab({
  grade: 'الثالث المتوسط', term: 'الأول',
  short: 'صفة الغمّازات', title: 'من له صفة وجود الغمّازات؟ — هل هي صفةٌ شائعةٌ في صفّي؟', page: 119,
  materials: ['صورتا طالبين: أحدهما تظهر لديه الغمّازات والآخر لا تظهر', 'زملاء الصف', 'دفتر العلوم'],
  safety: 'أحترمُ زملائي ولا أسخرُ من أيِّ صفةٍ في المظهر.',
  hyp: {
    lead: 'الغمّازاتُ صفةٌ وراثية. أتوقّع:',
    q: 'أتوقّعُ أنّ نسبةَ من لهم غمّازاتٌ في صفّي …',
    opts: [{ k: 'a', t: 'أقلُّ من نصفِ الطلاب' }, { k: 'b', t: 'أكثرُ من نصفِ الطلاب' }],
    good: 'a'
  },
  overview: [[0, 26, 18], [0, 0, 1]],
  build() { objs.cards = Array.from({ length: N }, (_, i) => makeCardFace(i)); objs.board = makeBoard(22, 10, [14, 0, -10], { rotY: -0.5 }); },
  steps: [
    {
      title: 'ملاحظةُ صورتي الطالبين', text: 'ألاحظُ صورتي الطالبين: تظهرُ الغمّازاتُ لدى أحدِهما عندما يبتسم، في حين لا تظهرُ لدى الثاني.',
      hint: 'البطاقة الأولى', cam: [[-6, 10, 2], [-7, 0, -5]], target: () => objs.cards[0],
      async run() { const a = objs.cards[2], b = objs.cards[1]; [a, b].forEach((c) => c.userData.m.map = faceTex(c.userData.dimple, true, c.userData.i)); a.userData.m.needsUpdate = b.userData.m.needsUpdate = true; sfx('click'); await Promise.all([moveTo(a, [a.position.x, 3, a.position.z + 1], 600, [0.9, 0, 0]), moveTo(b, [b.position.x, 3, b.position.z + 1], 600, [0.9, 0, 0])]); await wait(900); }
    },
    {
      title: 'الطلبُ إلى الزملاءِ الابتسامُ والتسجيل', text: 'أطلبُ إلى أصدقائي في الصفِّ الابتسام، ثم أسجّلُ في دفترِ العلوم من لديه غمّازات، ومن لا غمّازاتِ له.',
      hint: 'زر نفّذ', cam: [[0, 24, 14], [0, 0, 0]], target: () => objs.cards[14],
      async run() { let n = 0; for (const c of objs.cards) { c.userData.m.map = faceTex(c.userData.dimple, true, c.userData.i); c.userData.m.needsUpdate = true; c.position.y = 0.1; c.rotation.set(0, 0, 0); if (c.userData.dimple) { n++; const ring = makeRing([c.position.x, 0.12, c.position.z], 1.75, 0xffc861); ring.material.opacity = 0.9; sfx('tap'); } await wait(70); }
        objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'نتائج الصف', head: ['الصفة', 'العدد', 'النسبة المئوية'], rows: [['لهم غمّازات', AR2(9), '٣٠٪'], ['ليس لهم غمّازات', AR2(21), '٧٠٪'], ['المجموع', AR2(30), '١٠٠٪']] }));
        addNote('٢. النتائج', '٩ طلاب من ٣٠ لهم غمّازات.'); },
      q: [
        { p: 'ما نسبةُ الطلابِ الذين لهم غمّازات؟ (٩ من ٣٠)', o: ['٣٠٪', '٩٪', '٧٠٪'], a: 0, ex: 'النسبة = (٩ ÷ ٣٠) × ١٠٠٪ = ٣٠٪.' },
        { p: 'هل هذه الصفةُ شائعةٌ بين طلابِ هذا الصف؟', o: ['ليست شائعة؛ فنسبتُها أقلُّ من النصف', 'شائعةٌ جدًّا', 'لا يمكنُ معرفةُ ذلك'], a: 0, ex: 'تكونُ الصفةُ شائعةً إذا زادت نسبتُها على ٥٠٪، وتختلفُ النتيجةُ من صفٍّ لآخر.' },
        { p: 'هل كونُ الصفةِ أقلَّ شيوعًا يعني أنّها متنحّيةٌ بالضرورة؟', o: ['لا؛ فشيوعُ الصفةِ يعتمدُ على انتشارِ الجيناتِ في المجموعة، لا على كونِها سائدةً أو متنحّية', 'نعم دائمًا', 'نعم، لأنّ السائدَ يكونُ دائمًا أكثر'], a: 0, ex: 'الغمّازاتُ تُعدُّ عادةً صفةً سائدة، ومع ذلك قد تكونُ أقلَّ انتشارًا في مجموعةٍ ما.' }
      ]
    }
  ],
  concl: '<p>لاحظنا صفةً وراثيةً ظاهرة هي <b>الغمّازات</b>، وسجّلنا أنّ ٩ طلابٍ من ٣٠ لهم غمّازات، أي <b>٣٠٪</b>، فهي ليست شائعةً في هذا الصف. والصفاتُ الوراثيةُ تنتقلُ من الآباءِ إلى الأبناءِ بالجينات، ويعتمدُ شيوعُ الصفةِ على انتشارِ جيناتِها في المجموعة لا على كونِها سائدةً أو متنحّية.</p>',
  more: 'اجمعْ بياناتٍ عن صفةٍ وراثيةٍ أخرى في صفّك (مثل القدرةِ على ثني اللسان)، واحسبْ نسبتَها، وقارنْها بنسبةِ الغمّازات.'
});
