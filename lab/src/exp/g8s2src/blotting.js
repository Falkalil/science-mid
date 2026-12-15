// ===== التجربة الاستهلالية: كيف تنتقلُ الموادُّ الكيميائية؟ (ورقة النشّاف) — الثاني المتوسط ف٢ · ص ٤٩ =====
// ورقة على شكل حرف (ل): ذراعٌ عليها صودا الخبز، وأخرى عليها قطرةُ كاشف، والماءُ يُضافُ عند الزاوية
let wet = 0, react = 0;
function makePaper() {
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 512; const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const draw = () => { const c = cv.getContext('2d'); c.clearRect(0, 0, 512, 512); c.fillStyle = '#f7f2ea'; c.fillRect(40, 40, 110, 432); c.fillRect(40, 362, 432, 110);
    // الماء ينتشرُ من الزاوية (40..150, 362..472)
    const r = wet * 470; const g = c.createRadialGradient(95, 417, 0, 95, 417, Math.max(1, r)); g.addColorStop(0, 'rgba(150,180,200,.55)'); g.addColorStop(0.9, 'rgba(150,180,200,.35)'); g.addColorStop(1, 'rgba(150,180,200,0)'); c.save(); c.beginPath(); c.rect(40, 40, 110, 432); c.rect(40, 362, 432, 110); c.clip(); c.fillStyle = g; c.fillRect(0, 0, 512, 512);
    c.fillStyle = '#ffffff'; for (let i = 0; i < 70; i++) c.fillRect(405 + (i * 37) % 55, 390 + (i * 53) % 60, 4, 4); // صودا الخبز
    c.fillStyle = `rgba(${Math.round(230 - 200 * react)},${Math.round(200 - 40 * react)},${Math.round(40 + 180 * react)},.9)`; c.beginPath(); c.arc(95, 90, 22 + react * 8, 0, 7); c.fill(); // قطرة الكاشف
    if (react > 0) { const rg = c.createLinearGradient(95, 90, 95, 260); rg.addColorStop(0, `rgba(40,120,220,${0.7 * react})`); rg.addColorStop(1, 'rgba(40,120,220,0)'); c.fillStyle = rg; c.fillRect(40, 60, 110, 200); }
    c.restore(); tex.needsUpdate = true; };
  draw(); const m = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.95 })); m.rotation.x = -Math.PI / 2; m.position.set(0, 0.62, 0); m.receiveShadow = true; scene.add(m); m.userData.draw = draw; return m;
}
function makeTray() { const g = glassBox(16, 1.2, 16, 0.08); g.position.set(0, 0.8, 0); scene.add(g); const b = new THREE.Mesh(new THREE.BoxGeometry(16, 0.2, 16), std({ color: 0xe6eef4, roughness: 0.4 })); b.position.y = 0.3; scene.add(b); }
startLab({
  grade: 'الثاني المتوسط', term: 'الثاني',
  short: 'انتقال المواد الكيميائية', title: 'كيف تنتقلُ الموادُّ الكيميائية؟ — ورقةُ النشّاف نموذجًا لانتقالِ الهرمونات', page: 49,
  materials: ['ورقة نشّاف على شكل حرف (ل)', 'وعاء بلاستيكي أو زجاجي', 'كربونات الصوديوم الهيدروجينية (صودا الخبز)', 'مادة كاشفة (دليل)', 'ماء'],
  safety: 'ألبسُ النظّارةَ الواقية، ولا ألمسُ الكاشفَ بيدي.',
  hyp: {
    lead: 'تُفرزُ الغددُ الهرموناتِ في الدم فتنتقلُ إلى أنسجةٍ بعيدة. في هذا النموذج أتوقّع:',
    q: 'عند إضافةِ الماءِ إلى زاويةِ ورقةِ النشّاف فإنّ …',
    opts: [{ k: 'a', t: 'الماءَ ينتقلُ على طولِ الورقةِ حاملًا المادّةَ حتى تصلَ إلى الكاشفِ فيتغيّرُ لونُه' }, { k: 'b', t: 'الماءَ يبقى في الزاوية ولا يحدثُ شيء' }],
    good: 'a'
  },
  overview: [[0, 18, 16], [0, 0, 0]],
  build() { makeTray(); objs.paper = makePaper(); objs.soda = new THREE.Mesh(new THREE.ConeGeometry(0.8, 1, 16), std({ color: 0xffffff, roughness: 0.9 })); objs.soda.position.set(12, 0.5, 6); scene.add(objs.soda); objs.drop = makeDropper().group; objs.drop.position.set(12, 0.3, -2); if (!objs.drop.parent) scene.add(objs.drop); objs.board = makeBoard(20, 9, [14, 0, -10], { rotY: -0.5 }); },
  steps: [
    { title: 'الورقةُ والموادّ', text: 'أضعُ ورقةَ النشّافِ (شكلُ حرف ل) في الوعاء، ثم أرشُّ القليلَ من صودا الخبزِ على إحدى ذراعيه، وأضعُ قطرةً من المادّةِ الكاشفةِ على الذراعِ الأخرى.', hint: 'صودا الخبز', cam: [[0, 16, 14], [0, 0, 0]], target: () => objs.soda,
      async run() { await carry(objs.soda, [5, 4, 4], [0, 0, 2.5], { h: 3, ms: 800 }); sfx('sand', 0.6); objs.paper.userData.draw(); await carry(objs.soda, [12, 0.5, 6], [0, 0, 0], { h: 3, ms: 600 }); await carry(objs.drop, [-4, 4, -5], null, { h: 3, ms: 700 }); sfx('drip'); await carry(objs.drop, [12, 0.3, -2], null, { h: 3, ms: 600 }); } },
    { title: 'إضافةُ الماءِ عند الزاوية', text: 'أضيفُ ماءً قليلًا في قاعدةِ حرفِ (ل)، وأتركُ الورقةَ تمتصُّ الماء، وألاحظُ ما يحدثُ على طولِ ورقةِ النشّاف.', hint: 'زاوية الورقة', cam: [[0, 18, 12], [0, 0, 0]], target: () => objs.paper,
      async run() { sfx('drip'); FF(true); await tween(3000, (t) => { wet = t; react = Math.max(0, (t - 0.75) * 4); objs.paper.userData.draw(); ffSet(t, `${AR2(Math.round(t * 10))} دقائق`); }, lin); FF(false); sfx('clink');
        objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'النموذج وجسم الإنسان', head: ['في النموذج', 'في الجسم'], rows: [['الماء في الورقة', 'الدم'], ['صودا الخبز', 'الهرمون من الغدّة'], ['الكاشف', 'النسيج المستهدف'], ['تغيّر اللون', 'استجابة النسيج']] })); addNote('٢. الملاحظة', 'انتشر الماء على طول الورقة بالخاصية الشعرية، وعندما وصل إلى الكاشف تغيّر لونه.'); },
      q: [{ p: 'كيف انتقلت المادّةُ إلى الكاشف؟', o: ['حملها الماءُ في أثناءِ انتشارِه على طولِ الورقةِ بالخاصيّةِ الشعرية', 'قفزت عبرَ الهواء', 'لم تنتقل'], a: 0, ex: 'الماءُ يذيبُ المادّةَ وينقلُها، كما ينقلُ الدمُ الهرموناتِ من الغددِ إلى الأنسجةِ البعيدة.' },
        { p: 'ماذا يمثّلُ تغيّرُ لونِ الكاشفِ في هذا النموذج؟', o: ['استجابةَ النسيجِ المستهدفِ عند وصولِ الهرمونِ إليه', 'انتهاءَ الماء', 'تلفَ الورقة'], a: 0, ex: 'الهرمونُ لا يؤثّرُ إلّا عندما يصلُ إلى النسيجِ المستهدفِ الذي يستجيبُ له.' }] }
  ],
  concl: '<p>انتقلَ الماءُ على طولِ ورقةِ النشّافِ حاملًا المادّةَ الكيميائية حتى وصلَ إلى <b>الكاشف</b> فتغيّرَ لونُه. وبالطريقةِ نفسِها تُفرزُ <b>الغددُ الصمّاءُ الهرمونات</b> في الدم، فينقلُها إلى <b>الأنسجةِ المستهدفة</b> البعيدة التي تستجيبُ لها.</p>',
  more: 'ابحثْ عن هرمونٍ تُفرزُه غدّةٌ في جسمِك، وعن النسيجِ الذي يستهدفُه، وعن الاستجابةِ التي يُحدثُها.'
});
