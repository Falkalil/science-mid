// ===== التجربة الاستهلالية: تجربة مع سائل متجمّد — الثاني المتوسط · ص ٦٩ =====
// منحنى تبريد سائلٍ مجهول (ماء) في حمّامٍ من الثلجِ والملح
const TS = [], N = 21;  // قراءة كل ٣٠ ثانية لمدّة ١٠ دقائق
for (let i = 0; i < N; i++) { const t = i * 0.5; let T; if (t <= 3) T = 20 * Math.exp(-t * 1.25) + 0.0 * t; else if (t <= 7) T = 0; else T = -7 * (1 - Math.exp(-(t - 7) * 0.9)); if (t > 2.5 && t <= 3) T = Math.max(0, T); TS.push(Math.round(T * 10) / 10); }
TS[0] = 20; TS[1] = 11.4; TS[2] = 6.5; TS[3] = 3.6; TS[4] = 1.8; TS[5] = 0.6; TS[6] = 0;
const look = (i) => { const t = i * 0.5; if (t < 3) return 'سائل شفّاف'; if (t < 3.6) return 'تبدأ بلّورات صغيرة'; if (t < 7) return 'سائل + صلب (يتجمّد)'; return 'صلب (جليد)'; };
const frozen = (i) => { const t = i * 0.5; return t < 3 ? 0 : t >= 7 ? 1 : (t - 3) / 4; };

function makeThermo() {
  const g = new THREE.Group(); const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 13, 16), glassMaterial(0xffffff, 0.25)); glass.position.y = 6.5;
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 12), std({ color: 0xd92626, roughness: 0.2 })); bulb.position.y = 0.2;
  const colG = new THREE.CylinderGeometry(0.09, 0.09, 1, 10); colG.translate(0, 0.5, 0); const col = new THREE.Mesh(colG, std({ color: 0xd92626, roughness: 0.25 })); col.position.y = 0.4;
  const scale = new THREE.Mesh(new THREE.PlaneGeometry(1, 12), new THREE.MeshBasicMaterial({ map: canvasTex(64, 768, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.fillStyle = '#222'; c.font = 'bold 18px sans-serif'; for (let v = -20; v <= 40; v += 2) { const y = h - (v + 20) / 60 * (h - 20) - 10; c.fillRect(0, y, v % 10 === 0 ? 30 : 16, 2); if (v % 10 === 0) c.fillText(String(v), 32, y + 6); } }) })); scale.position.set(0.7, 6.4, 0);
  g.add(glass, bulb, col, scale); shadowAll(g); scene.add(g);
  g.userData.set = (T) => { col.scale.y = Math.max(0.05, 0.4 + (T + 20) / 60 * 11.5 - 0.4); };
  return g;
}
function makeBath() {
  const b = new Beaker({ r: 4.5, h: 9, max: 600 }); b.group.position.set(0, 0, 0); scene.add(b.group); b.setMl(450);
  const ice = []; for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(new RoundedBoxGeometry(1.4, 1.2, 1.4, 1, 0.3), new THREE.MeshPhysicalMaterial({ color: 0xe8f6ff, roughness: 0.15, transparent: true, opacity: 0.75 })); const a = R(0, 6.28), r = R(1.6, 3.6); m.position.set(Math.cos(a) * r, R(1, 7), Math.sin(a) * r); m.rotation.set(R(0, 3), R(0, 3), 0); scene.add(m); ice.push(m); }
  return { b, ice };
}
function drawCurve(n) {
  objs.board.draw((c, W, H) => drawLines(c, W, H, { title: 'منحنى التبريد: درجة الحرارة مع الزمن', xs: Array.from({ length: Math.max(2, n) }, (_, i) => (i * 0.5).toFixed(1).replace('.0', '')), series: [{ name: 'درجة الحرارة (°س)', col: '#2e86de', v: TS.slice(0, Math.max(2, n)) }], ymax: 20, ymin: -10, xl: 'الزمن (دقيقة)', yl: 'درجة الحرارة (°س)' }));
}
startLab({
  grade: 'الثاني المتوسط', term: 'الأول',
  short: 'سائل يتجمّد', title: 'تجربة مع سائل متجمّد — ماذا يحدثُ لدرجةِ الحرارةِ في أثناءِ التجمّد؟', page: 69,
  materials: ['أنبوب اختبار فيه سائل مجهول', 'حامل', 'مقياس حرارة', 'حمّام من الثلج والملح', 'ساعة إيقاف', 'جدول لتسجيل درجة الحرارة والمظهر'],
  safety: 'لا أدعُ مقياسَ الحرارةِ يلمسُ قعرَ الأنبوب، وأتعاملُ مع الأدواتِ الزجاجيةِ بحذر.',
  hyp: {
    lead: 'نُبرّدُ سائلًا مجهولًا ونقيسُ درجةَ حرارتِه كلَّ ٣٠ ثانية. أتوقّع:',
    q: 'أتوقّعُ أنّ درجةَ حرارةِ السائلِ في أثناءِ تجمّدِه …',
    opts: [{ k: 'a', t: 'تثبتُ مدّةً من الزمنِ حتى يتجمّدَ كلُّه' }, { k: 'b', t: 'تستمرُّ في الانخفاضِ بالمعدّلِ نفسِه' }],
    good: 'a'
  },
  overview: [[6, 18, 34], [4, 6, 0]],
  build() {
    objs.bath = makeBath();
    objs.tube = makeTube({ liquid: 0xe8f4ff, fill: 0.55, pos: [8, 0, 10] }); objs.tube.lmat.opacity = 0.7;
    objs.ice2 = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.66, 1, 20), new THREE.MeshPhysicalMaterial({ color: 0xf4fbff, roughness: 0.35, transparent: true, opacity: 0.92 })); objs.ice2.visible = false; objs.tube.group.add(objs.ice2);
    objs.th = makeThermo(); objs.th.position.set(13, 0.5, 10); objs.th.rotation.z = Math.PI / 2; objs.th.userData.set(20);
    objs.stand = new THREE.Group(); const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 22, 12), steel); rod.position.y = 11; const base = new THREE.Mesh(new RoundedBoxGeometry(6, 0.6, 5, 2, 0.2), blackPlastic); base.position.y = 0.3; const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 6, 10), steel); arm.rotation.z = Math.PI / 2; arm.position.set(3, 14, 0); objs.stand.add(rod, base, arm); objs.stand.position.set(-6, 0, 0); shadowAll(objs.stand); scene.add(objs.stand);
    objs.watch = makeStopwatch([10, 0, 2]);
    objs.board = makeBoard(24, 12, [-14, 0, -15], { rotY: 0.3 });
  },
  steps: [
    {
      title: 'تجهيزُ الجدولِ والأنبوب', text: 'أصمّمُ جدولًا لتسجيلِ درجةِ الحرارةِ والمظهرِ الخارجي، ثم أحصلُ بمساعدةِ معلّمي على أنبوبِ اختبارٍ يحوي سائلًا مجهولًا، وأثبّتُه على الحاملِ داخلَ حمّامِ الثلج.',
      hint: 'أنبوب الاختبار', cam: [[4, 14, 26], [2, 6, 2]], target: () => objs.tube.group,
      async run() { await carry(objs.tube.group, [0, 3.5, 0], null, { h: 10, ms: 1100 }); sfx('clink'); drawCurve(1); addNote('١. الإعداد', 'أنبوب فيه سائل مجهول داخل حمّام من الثلج والملح.'); }
    },
    {
      title: 'إدخالُ مقياسِ الحرارة', text: 'أدخلُ مقياسَ الحرارةِ في السائل.', tip: 'لا أدعُ مقياسَ الحرارةِ يلمسُ قعرَ الأنبوب.',
      hint: 'مقياس الحرارة', cam: [[3, 12, 20], [0, 7, 0]], target: () => objs.th,
      async run() { await carry(objs.th, [0, 5.2, 0], [0, 0, 0], { h: 10, ms: 1100 }); sfx('tap'); addNote('٢. القراءة الأولى', 'درجة الحرارة الابتدائية ٢٠ °س، والسائل شفّاف.'); }
    },
    {
      title: 'القياسُ كلَّ ٣٠ ثانية', text: 'أبدأُ بملاحظةِ درجةِ حرارةِ السائلِ ومظهرِه، وأدوّنُ ذلك كلَّ ٣٠ ثانية، وأواصلُ أخذَ القياساتِ حتى يُطلبَ منّي التوقّف (١٠ دقائق).',
      hint: 'ساعة الإيقاف', cam: [[-2, 14, 26], [-4, 8, -4]], target: () => objs.watch.group,
      async run() {
        FF(true); const rows = [];
        for (let i = 1; i < N; i++) {
          await tween(380, (q) => { const T = TS[i - 1] + (TS[i] - TS[i - 1]) * q; objs.th.userData.set(T); objs.watch.set((i - 1 + q) * 30, 's'); ffSet((i - 1 + q) / (N - 1), `${AR2(((i - 1 + q) * 0.5).toFixed(1))} د`); const f = frozen(i - 1 + q); objs.ice2.visible = f > 0.01; objs.ice2.scale.y = Math.max(0.01, 3.3 * f); objs.ice2.position.y = 0.75 + 1.65 * f; }, lin);
          drawCurve(i + 1); if (i % 2 === 0) sfx('beep');
        }
        FF(false);
        addNote('٣. القياسات', 'انخفضت الحرارة من ٢٠ °س إلى ٠ °س، ثم ثبتت عند ٠ °س نحو ٤ دقائق في أثناء التجمّد، ثم عادت للانخفاض حتى −٦ °س تقريبًا بعد أن تجمّد كله.');
      },
      q: [
        { p: 'هل حدثَ شيءٌ غيرُ عاديٍّ في أثناءِ القياس؟', o: ['نعم، ثبتت درجةُ الحرارةِ عند ٠ °س مدّةً مع استمرارِ التبريد', 'لا، انخفضت الحرارةُ بانتظام', 'ارتفعت الحرارةُ فجأة'], a: 0, ex: 'الجزءُ المستوي في المنحنى هو زمنُ التجمّد.' },
        { p: 'لماذا تبقى درجةُ الحرارةِ ثابتةً في أثناءِ التجمّد؟', o: ['لأنّ المادّةَ تُطلقُ طاقةً حراريةً في أثناءِ تحوّلِها من سائلٍ إلى صلب، فتعوّضُ ما يفقدُه السائل', 'لأنّ مقياسَ الحرارةِ تعطّل', 'لأنّ الثلجَ ذاب'], a: 0, ex: 'في أثناءِ تغيّرِ الحالةِ تُستهلكُ الطاقةُ (أو تُطلق) في تغييرِ ترتيبِ الجسيماتِ لا في تغييرِ درجةِ الحرارة.' },
        { p: 'ما درجةُ تجمّدِ هذا السائلِ المجهول؟ وما الذي يُحتملُ أن يكون؟', o: ['٠ °س؛ ويُحتملُ أن يكونَ ماءً', '٢٠ °س؛ زيت', '−٥ °س؛ كحول'], a: 0, ex: 'درجةُ التجمّدِ خاصيّةٌ فيزيائيةٌ مميّزة، والماءُ النقيُّ يتجمّدُ عند ٠ °س.' }
      ]
    }
  ],
  concl: '<p>عند تبريدِ السائلِ انخفضت درجةُ حرارتِه، ثم <b>ثبتت</b> عند <b>٠ °س</b> مدّةً بينما كانت بلّوراتُ الجليدِ تتكوّن، ثم عادت للانخفاضِ بعد أن تجمّدَ كلُّه. ففي أثناءِ <b>تغيّرِ الحالة</b> تبقى درجةُ الحرارةِ ثابتة؛ لأنّ المادّةَ تُطلقُ طاقةً عند تجمّدِها. ودرجةُ التجمّدِ خاصيّةٌ تساعدُ على تعرّفِ المادّة.</p>',
  more: 'كيف يستطيعُ الناسُ التزلّجَ فوقَ البحيراتِ في الشتاءِ مع أنّهم يسبحونَ فيها صيفًا؟ اربطْ إجابتَك بمنحنى التبريد.'
});
