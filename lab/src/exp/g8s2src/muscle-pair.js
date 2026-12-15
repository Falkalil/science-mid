// ===== التجربة الاستهلالية: تأثيرُ العضلاتِ في الحركة — الثاني المتوسط ف٢ · ص ١٥ =====
// نموذج ذراع: العضد والساعد مع العضلة ذات الرأسين (أمامية) وذات الثلاثة رؤوس (خلفية)
let ang = 0.6;
function makeArm() {
  const g = new THREE.Group(); const bone = std({ color: 0xf2ead2, roughness: 0.5 });
  const hum = new THREE.Mesh(new THREE.CapsuleGeometry(0.35, 6, 6, 12), bone); hum.position.y = 3.4; g.add(hum);
  const elbow = new THREE.Group(); elbow.position.y = 0; g.add(elbow);
  const rad = new THREE.Mesh(new THREE.CapsuleGeometry(0.3, 5.5, 6, 12), bone); rad.rotation.z = Math.PI / 2; rad.position.x = 3; elbow.add(rad);
  const hand = new THREE.Mesh(new RoundedBoxGeometry(1.4, 0.5, 1.8, 2, 0.2), std({ color: 0xe0ac86, roughness: 0.6 })); hand.position.x = 6.4; elbow.add(hand);
  const bic = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), std({ color: 0xc0392b, roughness: 0.45 })); g.add(bic);
  const tri = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), std({ color: 0x8e2b22, roughness: 0.5 })); g.add(tri);
  g.position.set(-4, 2, 0); g.rotation.x = 0; shadowAll(g); scene.add(g); g.userData = { elbow, bic, tri }; return g;
}
function poseArm() { const u = objs.arm.userData; u.elbow.rotation.z = ang; const k = ang / 1.4; u.bic.scale.set(0.95 + 0.6 * k, 2.6 - 0.8 * k, 0.95 + 0.6 * k); u.bic.position.set(0.95 + 0.35 * k, 3.4, 0); u.tri.scale.set(0.9 - 0.25 * k, 2.8 + 0.5 * k, 0.9 - 0.25 * k); u.tri.position.set(-0.85, 3.6, 0); }
function tableTop() { const m = new THREE.Mesh(new RoundedBoxGeometry(12, 0.6, 8, 2, 0.2), std({ color: 0x8a6a4a, roughness: 0.6 })); m.position.set(6, 7.5, 0); m.castShadow = m.receiveShadow = true; scene.add(m); [[1, -3], [11, -3], [1, 3], [11, 3]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 7.2, 8), m.material); l.position.set(x, 3.6, z); scene.add(l); }); return m; }
startLab({
  grade: 'الثاني المتوسط', term: 'الثاني',
  short: 'العضلات والحركة', title: 'تأثيرُ العضلاتِ في الحركة — كيف تعملُ عضلاتُ العضد؟', page: 15,
  materials: ['كرسي', 'طاولة خالية'],
  safety: 'أضغطُ على الطاولةِ برفقٍ دونَ إجهادِ العضلات.',
  hyp: {
    lead: 'نتحسّسُ عضلاتِ العضد في أثناءِ الضغطِ على الطاولةِ إلى أعلى ثم إلى أسفل. أتوقّع:',
    q: 'أتوقّعُ أنّ العضلاتِ الهيكليةَ في العضد …',
    opts: [{ k: 'a', t: 'تعملُ في أزواج: إذا انقبضت إحداها انبسطت الأخرى' }, { k: 'b', t: 'تنقبضُ كلُّها معًا في كلِّ حركة' }],
    good: 'a'
  },
  overview: [[2, 10, 22], [1, 4, 0]],
  build() { objs.table = tableTop(); objs.arm = makeArm(); poseArm(); objs.board = makeBoard(20, 9, [-14, 0, -10], { rotY: 0.5 }); },
  steps: [
    { title: 'الضغطُ إلى أعلى', text: 'أجلسُ على كرسيٍّ بجانبِ طاولةٍ خالية، وأضعُ راحةَ يدي تحت حافّتِها، ثم أضغطُ بيدي على الطاولةِ برفقٍ إلى أعلى، وأتحسّسُ بيدي الأخرى عضلاتِ العضد.', hint: 'الذراع', cam: [[0, 8, 16], [-2, 4, 0]], target: () => objs.arm,
      async run() { await tween(1000, (t) => { ang = 0.6 + 0.8 * t; poseArm(); }); await tween(800, (t) => objs.arm.userData.bic.material.emissive.setRGB(0.25 * Math.sin(t * Math.PI * 4) ** 2, 0, 0)); addNote('١. الضغط لأعلى', 'العضلة الأمامية (ذات الرأسين) انقبضت وتصلّبت، والخلفية ارتخت.'); },
      q: [{ p: 'أيُّ عضلاتِ العضدِ انقبضت عند الضغطِ إلى أعلى؟', o: ['العضلةُ الأماميةُ (ذات الرأسين)', 'العضلةُ الخلفيةُ (ذات الثلاثة رؤوس)', 'كلتاهما بالقدرِ نفسِه'], a: 0, ex: 'انقباضُ العضلةِ الأماميةِ يسحبُ الساعدَ إلى أعلى (ثني المرفق).' }] },
    { title: 'الضغطُ إلى أسفل', text: 'أضعُ راحةَ يدي على الطاولةِ من أعلى، وأضغطُ عليها برفقٍ إلى أسفل، وأتحسّسُ عضلاتِ العضدِ مرّةً أخرى.', hint: 'الذراع', cam: [[0, 8, 16], [-2, 4, 0]], target: () => objs.arm,
      async run() { objs.arm.userData.bic.material.emissive.setRGB(0, 0, 0); await tween(1000, (t) => { ang = 1.4 - 1.3 * t; poseArm(); }); await tween(800, (t) => objs.arm.userData.tri.material.emissive.setRGB(0.25 * Math.sin(t * Math.PI * 4) ** 2, 0, 0));
        objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'عضلات العضد', head: ['الحركة', 'العضلة الأمامية', 'العضلة الخلفية'], rows: [['الضغط إلى أعلى', 'تنقبض ✔', 'تنبسط'], ['الضغط إلى أسفل', 'تنبسط', 'تنقبض ✔']] })); addNote('٢. الضغط لأسفل', 'العضلة الخلفية انقبضت وتصلّبت، والأمامية ارتخت.'); },
      q: [{ p: 'ماذا تستنتجُ عن عملِ العضلات؟', o: ['تعملُ في أزواجٍ متعاكسة؛ لأنّ العضلةَ تستطيعُ أن تسحبَ فقط ولا تدفع', 'العضلةُ الواحدةُ تدفعُ وتسحب', 'العظامُ تتحرّكُ وحدَها'], a: 0, ex: 'العضلاتُ الهيكليةُ تتّصلُ بالعظامِ بالأوتار، وكلُّ زوجٍ يحرّكُ المفصلَ في اتجاهين متعاكسين.' }] }
  ],
  concl: '<p>عند الضغطِ إلى أعلى <b>انقبضت العضلةُ الأمامية</b> للعضد وانبسطت الخلفية، وعند الضغطِ إلى أسفل حدثَ العكس. فالعضلاتُ الهيكليةُ <b>تعملُ في أزواج</b>؛ لأنّ العضلةَ تستطيعُ أن <b>تسحبَ فقط</b>، فإذا انقبضت إحداها انبسطت الأخرى لتحريكِ العظمِ عند المفصل.</p>',
  more: 'ابحثْ عن زوجٍ آخرَ من العضلاتِ المتعاكسةِ في الساق، وصفْ كيف يحرّكُ مفصلَ الركبة.'
});
