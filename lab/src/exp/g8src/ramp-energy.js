// ===== التجربة الاستهلالية: الكرة الزجاجية والطاقة — الثاني المتوسط · ص ١٠١ =====
const U = 5, MU = 0.05, RL = 30 / U;                     // وحدة المشهد = ٥ سم، طول المسار ٣٠ سم
const dist = (hcm) => (10 / 7) * hcm / (2 * MU);         // المسافة (سم) على السجادة حتى التوقف
const X0 = -24;                                          // أسفل المسار
function makeRulersTrack() {
  const g = new THREE.Group(); [-0.45, 0.45].forEach((z) => { const r = makeRuler(30); r.scale.set(RL / 31.3, 1, 0.25); r.position.set(-RL / 2, 0.15, z); g.add(r); });
  g.position.set(X0, 0, 0); scene.add(g); return g;
}
function makeCarpet() { const m = new THREE.Mesh(new RoundedBoxGeometry(56, 0.2, 7, 1, 0.08), std({ color: 0x2f5d8a, roughness: 1, map: canvasTex(512, 64, (c, w, h) => { c.fillStyle = '#2f5d8a'; c.fillRect(0, 0, w, h); noise(c, w, h, 6000, '#fff', 0.03, 0.08, 1, 2); c.fillStyle = 'rgba(255,255,255,.6)'; for (let i = 0; i <= 28; i++) c.fillRect(i * w / 28, 0, 2, i % 2 ? 10 : 20); }) })); m.position.set(X0 + 28, 0.1, 0); m.receiveShadow = true; scene.add(m); return m; }
function ball(steel_) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.45, 24, 16), steel_ ? std({ color: 0xd7dbe0, metalness: 1, roughness: 0.15 }) : new THREE.MeshPhysicalMaterial({ color: 0x4aa3ff, roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.8 })); m.castShadow = true; scene.add(m); blob(m, 0.8, 0.4, true); return m; }
let stackH = 0;
async function setHeight(n) {
  // كتب تحت طرف المسار: كل كتاب ١ وحدة (٥ سم)
  objs.books.forEach((b, i) => { b.visible = i < n; });
  const h = n * 1.0; stackH = h; const ang = Math.asin(Math.min(0.95, h / RL));
  await tween(500, (t) => { objs.track.rotation.z = -ang * t; objs.track.position.y = 0.2; });
  return { hcm: h * U, ang };
}
async function roll(b, hcm, ang) {
  const top = V3(X0 - Math.cos(ang) * RL, Math.sin(ang) * RL + 0.65, 0);
  b.position.copy(top); sfx('click'); await wait(200);
  await tween(900, (t) => { const k = t * t; b.position.set(top.x + (X0 - top.x) * k, top.y + (0.75 - top.y) * k, 0); b.rotation.z -= 0.25; }, lin);
  const d = dist(hcm) / U; const x1 = X0 + d;
  await tween(1800, (t) => { const k = 1 - (1 - t) * (1 - t); b.position.set(X0 + d * k, 0.65, 0); b.rotation.z -= 0.3 * (1 - t); }, lin);
  sfx('tap'); return dist(hcm);
}
const rows = [];
function draw(hl) { objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'ارتفاع المسار والمسافة المقطوعة', head: ['الارتفاع (سم)', 'الكرة', 'المحاولة ١', 'المحاولة ٢', 'المتوسط (سم)'], rows, hl })); }
startLab({
  grade: 'الثاني المتوسط', term: 'الأول',
  short: 'الكرة الزجاجية والطاقة', title: 'الكرة الزجاجية والطاقة — كيف يؤثّرُ ارتفاعُ المسارِ في حركةِ الكرة؟', page: 101,
  materials: ['مسطرتان متجاورتان (مسار)', 'كتب', 'كرة زجاجية', 'كرة أثقل (فولاذية) بالحجم نفسه', 'شريط قياس', 'سجّادة'],
  safety: 'ألتقطُ الكراتِ بعد كلِّ محاولةٍ حتى لا ينزلقَ عليها أحد.',
  hyp: {
    lead: 'الكرةُ المتحرّكةُ تملكُ طاقةً تمكّنُها من إحداثِ تغيير. أتوقّع:',
    q: 'كلّما زادَ ارتفاعُ المسارِ فإنّ المسافةَ التي تقطعُها الكرةُ …',
    opts: [{ k: 'a', t: 'تزداد' }, { k: 'b', t: 'تقلّ' }],
    good: 'a'
  },
  overview: [[0, 18, 40], [0, 2, 0]],
  build() {
    objs.track = makeRulersTrack(); objs.carpet = makeCarpet();
    objs.books = [0, 1, 2].map((i) => { const b = new THREE.Mesh(new RoundedBoxGeometry(3, 1, 2.6, 2, 0.1), std({ color: [0x8b2f2f, 0x2f5f8b, 0x2f7a4f][i], roughness: 0.6 })); b.position.set(X0 - RL * 0.97, 0.5 + i, 0); b.castShadow = true; b.visible = false; scene.add(b); return b; });
    objs.glass = ball(false); objs.glass.position.set(X0 - 2, 0.65, 6); objs.steel = ball(true); objs.steel.position.set(X0, 0.65, 6);
    objs.board = makeBoard(26, 12, [4, 0, -15]);
  },
  steps: [
    {
      title: 'عملُ المسارِ ورفعُ طرفِه', text: 'أضعُ مسطرتينِ متجاورتينِ تفصلُ بينهما مسافةٌ تكفي لتدحرجِ الكرة، ثم أرفعُ أحدَ طرفي المسارِ على كتابٍ وأقيسُ الارتفاع (٥ سم).',
      hint: 'المسطرتين', cam: [[-24, 10, 18], [-26, 1, 0]], target: () => objs.track,
      async run() { const r = await setHeight(1); objs.cur = r; sfx('tap'); addNote('١. المسار', 'ارتفاع المسار: ٥ سم.'); }
    },
    {
      title: 'دحرجةُ الكرةِ وقياسُ المسافة', text: 'أتركُ الكرةَ تتدحرجُ فوقَ المسارِ إلى أسفل، وأقيسُ المسافةَ التي تقطعُها من أسفلِ المسارِ حتى تتوقّف، ثم أعيدُ المحاولةَ وأحسبُ متوسطَ القياسين.',
      hint: 'الكرة الزجاجية', cam: [[-6, 14, 30], [-8, 1, 0]], target: () => objs.glass,
      async run() { const d1 = await roll(objs.glass, objs.cur.hcm, objs.cur.ang); const d2 = d1 * 0.97; await roll(objs.glass, objs.cur.hcm, objs.cur.ang);
        rows.push(['٥', 'زجاجية', AR2(Math.round(d1)), AR2(Math.round(d2)), AR2(Math.round((d1 + d2) / 2))]); draw(0); addNote('٢. ارتفاع ٥ سم', `متوسط المسافة ≈ ${AR2(Math.round((d1 + d2) / 2))} سم.`); }
    },
    {
      title: 'تكرارُ القياسِ بارتفاعاتٍ مختلفة', text: 'أعيدُ الخطوتينِ السابقتينِ بارتفاعينِ آخرين (١٠ سم و١٥ سم) بإضافةِ الكتب، وأسجّلُ المسافاتِ في الجدول.',
      hint: 'زر نفّذ', cam: [[-10, 14, 34], [-12, 2, 0]], target: () => objs.track,
      async run() { for (const n of [2, 3]) { const r = await setHeight(n); const d1 = await roll(objs.glass, r.hcm, r.ang); const d2 = d1 * 1.02; rows.push([AR2(r.hcm), 'زجاجية', AR2(Math.round(d1)), AR2(Math.round(d2)), AR2(Math.round((d1 + d2) / 2))]); draw(rows.length - 1); objs.cur = r; }
        addNote('٣. ارتفاعات مختلفة', 'كلما زاد الارتفاع زادت المسافة (تقريبًا بالنسبة نفسها).'); },
      q: [
        { p: 'كيف تتأثّرُ المسافةُ التي تقطعُها الكرةُ بارتفاعِ المسار؟', o: ['تزدادُ بزيادةِ الارتفاع', 'تقلُّ بزيادةِ الارتفاع', 'لا تتأثّر'], a: 0, ex: 'الارتفاعُ الأكبرُ يعني طاقةَ وضعٍ أكبرَ تتحوّلُ إلى طاقةٍ حركيةٍ أكبر، فتتحرّكُ الكرةُ أسرعَ وتقطعُ مسافةً أبعد.' },
        { p: 'من أين اكتسبت الكرةُ طاقتَها الحركية؟', o: ['من تحوّلِ طاقةِ الوضعِ (الجاذبة) التي كانت لها عندَ أعلى المسار', 'من المسطرة', 'من الهواء'], a: 0, ex: 'رفعُ الكرةِ يخزّنُ فيها طاقةَ وضع، وعند نزولِها تتحوّلُ إلى طاقةٍ حركية.' }
      ]
    },
    {
      title: 'التوقّعُ والاختبارُ بكرةٍ أثقل', text: 'أتوقّعُ ما قد يحدثُ عند استخدامِ كرةٍ فولاذيةٍ أثقلَ بالحجمِ نفسِه من الارتفاعِ نفسِه (١٥ سم)، ثم أختبرُ توقّعي وأسجّلُ ملاحظاتي.',
      hint: 'الكرة الفولاذية', cam: [[-10, 14, 34], [-12, 2, 0]], target: () => objs.steel,
      async run() { const d1 = await roll(objs.steel, objs.cur.hcm, objs.cur.ang) * 1.01; rows.push([AR2(objs.cur.hcm), 'فولاذية (أثقل)', AR2(Math.round(d1)), AR2(Math.round(d1 * 0.99)), AR2(Math.round(d1))]); draw(rows.length - 1);
        addNote('٤. كرة أثقل', 'قطعت الكرة الفولاذية مسافة مقاربة جدًّا للكرة الزجاجية من الارتفاع نفسه، لكن طاقتها الحركية أكبر لأن كتلتها أكبر.'); },
      q: [{ p: 'الكرةُ الفولاذيةُ قطعت مسافةً مقاربةً للزجاجية. فأيُّهما تملكُ طاقةً حركيةً أكبرَ عند أسفلِ المسار؟', o: ['الفولاذية؛ لأنّ لها السرعةَ نفسَها تقريبًا وكتلةً أكبر', 'الزجاجية', 'لهما الطاقةُ نفسُها'], a: 0, ex: 'الطاقةُ الحركيةُ تعتمدُ على الكتلةِ والسرعة؛ فالكرةُ الأثقلُ تستطيعُ إحداثَ تغييرٍ أكبرَ إذا اصطدمت بشيء.' }]
    }
  ],
  concl: '<p>عند رفعِ المسارِ تكتسبُ الكرةُ <b>طاقةَ وضع</b>، وعند تدحرجِها تتحوّلُ إلى <b>طاقةٍ حركية</b>. وكلّما <b>زادَ ارتفاعُ المسار</b> زادت الطاقة، فتحرّكت الكرةُ أسرعَ وقطعت <b>مسافةً أبعد</b>. والكرةُ الأثقلُ من الارتفاعِ نفسِه تتحرّكُ بالسرعةِ نفسِها تقريبًا لكنّ طاقتَها أكبر لأنّ كتلتَها أكبر.</p>',
  more: 'ضعْ كوبًا ورقيًّا في طريقِ الكرة. أيُّ الكرتينِ تُزيحُ الكوبَ مسافةً أكبر من الارتفاعِ نفسِه؟'
});
