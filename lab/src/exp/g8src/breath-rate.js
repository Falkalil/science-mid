// ===== التجربة الاستهلالية: معدّل التنفّس — الثاني المتوسط · ص ١٦١ =====
function makeLungs() {
  const g = new THREE.Group(); const mat = new THREE.MeshPhysicalMaterial({ color: 0xe88a96, roughness: 0.55, sheen: 1, sheenColor: new THREE.Color(0xffc0c8) });
  [-1, 1].forEach((s) => { const l = new THREE.Mesh(rockGeo(s + 3, 0.12, 4), mat); l.scale.set(2.2, 3.6, 1.8); l.position.set(s * 2.6, 5, 0); g.add(l); g.userData[s < 0 ? 'L' : 'R'] = l; });
  const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 3.5, 16), std({ color: 0xe9d2c8, roughness: 0.5 })); tr.position.set(0, 9.6, 0); g.add(tr);
  [-1, 1].forEach((s) => { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.35, 2.4, 12), tr.material); b.position.set(s * 1, 7.6, 0); b.rotation.z = s * 0.7; g.add(b); });
  const dia = new THREE.Mesh(new THREE.SphereGeometry(5, 32, 12, 0, Math.PI * 2, 0, 0.7), std({ color: 0xb85a4a, roughness: 0.6, side: THREE.DoubleSide })); dia.scale.set(1, 0.35, 0.6); dia.position.y = 0.6; g.add(dia); g.userData.dia = dia;
  g.position.set(-6, 1, -2); shadowAll(g); scene.add(g); return g;
}
function makeStand() { const s = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 4, 1, 40), std({ color: 0x2a3036, roughness: 0.5 })); s.position.set(-6, 0.5, -2); s.receiveShadow = true; scene.add(s); }
let rate = 16, phase = 0, breaths = 0, counting = false;
function makeCounter() {
  const scr = lcdTex(['#11242b', '#0a171c'], '#7dffb0'); scr.write('0', 'breaths'); const g = new THREE.Group(); const fr = new THREE.Mesh(new RoundedBoxGeometry(6, 3, 0.6, 2, 0.15), blackPlastic); const fc = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 2.5), new THREE.MeshBasicMaterial({ map: scr })); fc.position.z = 0.31; g.add(fr, fc); g.position.set(6, 9, -3); scene.add(g); return scr;
}
function drawData(rows, chart) {
  if (!chart) objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'معدّل التنفّس', head: ['القياس', 'عدد الأنفاس في ١٥ ث', '× ٤', 'المعدّل (نفس/دقيقة)'], rows, hl: rows.length - 1 }));
  else objs.board.draw((c, W, H) => drawLines(c, W, H, { title: 'معدّل التنفّس قبل النشاط وبعده', xs: ['راحة', 'فورًا', '1', '2', '3', '4', '5'], series: [{ name: 'نفس/دقيقة', col: '#e74c3c', v: [16, 40, 32, 26, 21, 18, 16] }], ymax: 45, xl: 'الدقائق بعد التوقّف عن النشاط', yl: 'نفس/دقيقة' }));
}
async function count15(label, n) {
  breaths = 0; counting = true; objs.watch.set(0, label); let last = 0;
  await tween(15 * 260, (t) => { objs.watch.set(t * 15, label); const c = Math.floor(t * n + 0.02); if (c !== last) { last = c; objs.cnt.write(String(c), 'breaths'); sfx('tap'); } }, lin); counting = false; sfx('beep');
  return n;
}
startLab({
  grade: 'الثاني المتوسط', term: 'الأول',
  short: 'معدّل التنفّس', title: 'معدّل التنفّس — كيف يؤثّرُ النشاطُ الرياضيُّ في معدّلِ التنفّس؟', page: 161,
  materials: ['ساعة إيقاف', 'دفتر العلوم', 'مساحة آمنة للنشاط الرياضي'],
  safety: 'أختارُ نشاطًا رياضيًّا مناسبًا لحالتي الصحية بإشرافِ المعلّم، وأتوقّفُ إذا شعرتُ بدوارٍ أو تعب.',
  hyp: {
    lead: 'لا يستطيعُ الجسمُ تخزينَ الأكسجين. أتوقّع:',
    q: 'بعد نشاطٍ رياضيٍّ لمدّةِ دقيقةٍ فإنّ معدّلَ تنفّسي …',
    opts: [{ k: 'a', t: 'يزدادُ ثم يعودُ تدريجيًّا إلى وضعِه الطبيعي' }, { k: 'b', t: 'يقلّ' }],
    good: 'a'
  },
  overview: [[2, 14, 30], [1, 6, -2]],
  build() {
    makeStand(); objs.lungs = makeLungs(); objs.cnt = makeCounter(); objs.watch = makeStopwatch([6, 0, 6]);
    objs.mat = new THREE.Mesh(new RoundedBoxGeometry(10, 0.4, 5, 2, 0.15), std({ color: 0x2e86de, roughness: 0.9 })); objs.mat.position.set(-14, 0.2, 9); objs.mat.receiveShadow = true; scene.add(objs.mat);
    objs.rope = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.08, 6, 48, Math.PI), std({ color: 0xe67e22, roughness: 0.6 })); objs.rope.position.set(-14, 0.5, 9); scene.add(objs.rope);
    objs.board = makeBoard(24, 11, [14, 0, -12], { rotY: -0.45 });
    lab.hooks.push((dt) => { phase += dt * rate / 60 * Math.PI * 2 * (counting ? 3.85 : 1); const k = 0.5 - 0.5 * Math.cos(phase); const L = objs.lungs.userData; [L.L, L.R].forEach((l) => l.scale.set(2.2 + 0.35 * k, 3.6 + 0.5 * k, 1.8 + 0.3 * k)); L.dia.position.y = 0.6 - 0.5 * k;
    });
  },
  steps: [
    {
      title: 'قياسُ معدّلِ التنفّسِ الطبيعي', text: 'أضعُ يدي على صدري، ثم أعدُّ مرّاتِ تنفّسي في ١٥ ثانية، وأضربُ العددَ في أربعة لأحسبَ معدّلَ تنفّسي الطبيعيَّ في دقيقة.',
      hint: 'ساعة الإيقاف', cam: [[2, 12, 24], [1, 6, -1]], target: () => objs.watch.group,
      async run() { const rows = []; objs.rows = rows; for (let k = 1; k <= 3; k++) { rate = 16; const m = await count15('', 4); rows.push([`راحة ${AR2(k)}`, AR2(m), AR2(m * 4), AR2(m * 4)]); drawData(rows); }
        rows.push(['المتوسّط', '', '', '١٦']); drawData(rows); addNote('١. المعدّل الطبيعي', 'متوسط معدّل التنفّس في الراحة: ١٦ نفسًا في الدقيقة (٣ قياسات).'); },
      q: [{ p: 'لماذا نكرّرُ القياسَ ثلاثَ مرّاتٍ ونحسبُ المتوسّط؟', o: ['لتكونَ النتيجةُ أدقَّ وأكثرَ موثوقية', 'لإضاعةِ الوقت', 'لأنّ القياسَ الأوّلَ دائمًا خطأ'], a: 0, ex: 'تكرارُ القياسِ وحسابُ المتوسّطِ يقلّلُ أثرَ الأخطاءِ العشوائية.' }]
    },
    {
      title: 'القياسُ بعد نشاطٍ رياضيٍّ مدّةَ دقيقة', text: 'أقومُ بنشاطٍ رياضيٍّ يصفُه معلّمي (القفزُ بالحبل) مدّةَ دقيقة، ثم أكرّرُ قياسَ معدّلِ تنفّسي فورًا.',
      hint: 'حبل القفز', cam: [[-4, 12, 26], [-6, 4, 2]], target: () => objs.rope,
      async run() { FF(true); await tween(2200, (t) => { objs.rope.rotation.x = t * 40; rate = 16 + 24 * t; ffSet(t, `${AR2(Math.round(t * 60))} ث`); }, lin); FF(false);
        await count15('after', 10); objs.rows.push(['بعد النشاط', '١٠', '٤٠', '٤٠']); drawData(objs.rows); addNote('٢. بعد النشاط', 'ارتفع معدّل التنفّس إلى ٤٠ نفسًا في الدقيقة.'); },
      q: [{ p: 'لماذا يزدادُ معدّلُ التنفّسِ بعد النشاطِ الرياضي؟', o: ['لأنّ العضلاتِ تحتاجُ إلى أكسجينٍ أكثرَ للتنفّسِ الخلويِّ وإنتاجِ الطاقة، وتُنتجُ ثاني أكسيد الكربونِ أكثر', 'لأنّ الرئتينِ تكبرانِ دائمًا', 'لأنّ الجسمَ يخزّنُ الأكسجين'], a: 0, ex: 'يرسلُ الدماغُ إشاراتٍ لزيادةِ معدّلِ التنفّسِ ليتخلّصَ من ثاني أكسيد الكربونِ ويحصلَ على أكسجينٍ أكثر.' }]
    },
    {
      title: 'قياسُ زمنِ العودةِ إلى الوضعِ الطبيعي', text: 'أقيسُ معدّلَ تنفّسي كلَّ دقيقةٍ بعد التوقّفِ عن النشاط، لأعرفَ الوقتَ اللازمَ ليعودَ معدّلُ تنفّسي إلى وضعِه الطبيعي.',
      hint: 'لوحة البيانات', cam: [[10, 14, 16], [13, 8, -10]], target: () => objs.board.group,
      async run() { FF(true); const v = [32, 26, 21, 18, 16]; for (let i = 0; i < 5; i++) { await tween(700, (t) => { rate = (i ? v[i - 1] : 40) + (v[i] - (i ? v[i - 1] : 40)) * t; ffSet((i + t) / 5, `${AR2(i + 1)} د`); }, lin); } FF(false); rate = 16; drawData(null, true);
        addNote('٣. زمن العودة', 'عاد معدّل التنفّس إلى ١٦ نفسًا في الدقيقة بعد نحو ٥ دقائق من التوقّف.'); },
      q: [{ p: 'ما العلاقةُ بين معدّلِ التنفّسِ والنشاطِ الرياضي؟', o: ['يزدادُ معدّلُ التنفّسِ بزيادةِ النشاط، ثم يعودُ تدريجيًّا إلى الطبيعيِّ بعد التوقّف', 'يقلُّ معدّلُ التنفّسِ مع النشاط', 'لا علاقةَ بينهما'], a: 0, ex: 'كلّما زادَ النشاطُ زادت حاجةُ الخلايا إلى الأكسجين، فيزدادُ معدّلُ التنفّس.' }]
    }
  ],
  concl: '<p>كان معدّلُ التنفّسِ في الراحةِ نحو <b>١٦ نفسًا في الدقيقة</b>، وارتفعَ إلى <b>٤٠</b> بعد دقيقةٍ من النشاطِ الرياضي، ثم عادَ تدريجيًّا إلى طبيعتِه خلالَ نحو ٥ دقائق. فالعضلاتُ النشيطةُ تحتاجُ إلى <b>أكسجينٍ أكثر</b> لإطلاقِ الطاقة، وتنتجُ <b>ثاني أكسيد كربونٍ أكثر</b>، والجسمُ لا يخزّنُ الأكسجين، لذلك يزيدُ الدماغُ معدّلَ التنفّس.</p>',
  more: 'قارنْ زمنَ العودةِ إلى المعدّلِ الطبيعيِّ عند زميلٍ يمارسُ الرياضةَ بانتظام. ماذا تتوقّع؟ ولماذا؟'
});
