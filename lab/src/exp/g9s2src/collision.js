// ===== التجربة الاستهلالية: الحركةُ بعد التصادم — الثالث المتوسط ف٢ · ص ٧٧ =====
// كرة بيسبول (١٤٥ جم) وكرة تنس (٥٨ جم) — تصادم مرن في بُعد واحد
const MB = 0.145, MT = 0.058, Rb = 1.0, Rt = 0.85, L = 12;
function ballTex(base, line) { return canvasTex(512, 256, (c, w, h) => { c.fillStyle = base; c.fillRect(0, 0, w, h); c.strokeStyle = line; c.lineWidth = 10; c.beginPath(); for (let x = 0; x <= w; x += 4) { const y = h / 2 + Math.sin(x / w * Math.PI * 4) * h * 0.28; x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }); }
function ball(r, base, line) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 20), std({ map: ballTex(base, line), roughness: base === '#d8f03a' ? 0.95 : 0.6 })); m.castShadow = true; scene.add(m); m.userData.r = r; return m; }
function tag2(t, x, col) { return makeTag(t, { w: 5, h: 1, pos: [x, 3.4, 0], bg: col, fg: '#fff' }); }
async function run(vb, vt) {
  const b = objs.bb, t = objs.tb; const ub = vb, ut = -vt; const tc = (2 * L - Rb - Rt) / (ub - ut);
  const nb = ((MB - MT) * ub + 2 * MT * ut) / (MB + MT), nt = ((MT - MB) * ut + 2 * MB * ub) / (MB + MT); const T2 = 1.6, TT = tc + T2;
  const pos = (u0, u1, x0, tm) => (tm < tc ? x0 + u0 * tm : x0 + u0 * tc + u1 * (tm - tc));
  let hit = false, pxb = -L, pxt = L;
  await tween(TT * 650, (k) => { const tm = k * TT; if (!hit && tm >= tc) { hit = true; sfx('tap'); } const xb = pos(ub, nb, -L, tm), xt = pos(ut, nt, L, tm); b.position.x = xb; t.position.x = xt; b.rotation.z -= (xb - pxb) / Rb; t.rotation.z -= (xt - pxt) / Rt; pxb = xb; pxt = xt; }, lin);
  return { ub: nb, ut: nt };
}
const rows = [];
function draw() { objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'الحركة بعد التصادم', head: ['المحاولة', 'البيسبول (ثقيلة)', 'التنس (خفيفة)', 'ما حدث بعد التصادم'], rows, hl: rows.length - 1 })); }
const dir = (v) => (v > 0.15 ? 'تتحرّك يمينًا' : v < -0.15 ? 'ترتدّ يسارًا' : 'تكاد تتوقّف');
startLab({
  grade: 'الثالث المتوسط', term: 'الثاني',
  short: 'الحركة بعد التصادم', title: 'الحركةُ بعد التصادم — كيف تؤثّرُ الكتلةُ والسرعةُ في نتيجةِ التصادم؟', page: 77,
  materials: ['كرة بيسبول', 'كرة تنس', 'زميل', 'مساحة على الأرض (٢ م)'],
  safety: 'أدحرجُ الكرتين على الأرضِ ولا أقذفُهما في الهواء.',
  hyp: {
    lead: 'ندحرجُ كرةَ بيسبول (ثقيلة) وكرةَ تنس (خفيفة) إحداهما نحو الأخرى. أتوقّع:',
    q: 'أتوقّعُ أنّ نتيجةَ التصادمِ تعتمدُ على …',
    opts: [{ k: 'a', t: 'كتلةِ الكرتين وسرعتِهما معًا' }, { k: 'b', t: 'لونِ الكرتين فقط' }],
    good: 'a'
  },
  overview: [[0, 14, 30], [0, 2, 0]],
  build() { const floor = new THREE.Mesh(new THREE.PlaneGeometry(36, 8), std({ color: 0xcfd8dc, roughness: 0.8 })); floor.rotation.x = -Math.PI / 2; floor.position.y = 0.02; floor.receiveShadow = true; scene.add(floor);
    objs.bb = ball(Rb, '#f7f4ec', '#c0392b'); objs.tb = ball(Rt, '#d8f03a', '#ffffff'); objs.bb.position.set(-L, Rb, 0); objs.tb.position.set(L, Rt, 0); tag2('بيسبول (١٤٥ جم)', -L, '#8e2c2c'); tag2('تنس (٥٨ جم)', L, '#6b8e23');
    objs.board = makeBoard(26, 10, [0, 0, -12]); },
  steps: [
    { title: 'بيسبول بطيئة وتنس سريعة', text: 'أجلسُ على بعدِ ٢ م من زميلي، وأدحرجُ كرةَ البيسبولِ ببطءٍ نحوه، وفي اللحظةِ نفسِها يدحرجُ كرةَ التنسِ بسرعةٍ كبيرةٍ نحوي، وأراقبُ ما يحدث.', hint: 'كرة البيسبول', cam: [[3, 12, 34], [3, 1, 0]], target: () => objs.bb,
      async run() { const r = await run(3, 9); rows.push(['١: بيسبول بطيئة، تنس سريعة', dir(r.ub), dir(r.ut), 'ارتدّت البيسبول رغم ثقلها لأنّ التنس كانت سريعة جدًّا']); draw(); },
      q: [{ p: 'لماذا تأثّرت حركةُ كرةِ البيسبولِ رغم أنّها أثقل؟', o: ['لأنّ سرعةَ كرةِ التنسِ الكبيرةَ عوّضت كتلتَها الصغيرة', 'لأنّ البيسبولَ أخفّ', 'لأنّ الأرضَ دفعتها'], a: 0, ex: 'أثرُ الجسمِ في التصادمِ يعتمدُ على كتلتِه وسرعتِه معًا (الزخم).' }] },
    { title: 'تنس بطيئة وبيسبول سريعة', text: 'أكرّرُ النشاطَ بدحرجةِ كرةِ التنسِ ببطءٍ وكرةِ البيسبولِ بسرعةٍ كبيرة، وأراقبُ ما يحدث.', hint: 'كرة التنس', cam: [[3, 12, 34], [3, 1, 0]], target: () => objs.tb,
      async run() { const r = await run(9, 3); rows.push(['٢: بيسبول سريعة، تنس بطيئة', dir(r.ub), dir(r.ut), 'اندفعت التنس بعيدًا بسرعة كبيرة وتابعت البيسبول حركتها']); draw(); } },
    { title: 'سرعتان متقاربتان', text: 'ندحرجُ الكرتين المختلفتين في الكتلةِ بسرعتين متقاربتين، وأراقبُ أيَّهما تتغيّرُ حركتُها أكثر.', hint: 'كرة البيسبول', cam: [[3, 12, 34], [3, 1, 0]], target: () => objs.bb,
      async run() { const r = await run(6, 6); rows.push(['٣: سرعتان متقاربتان', dir(r.ub), dir(r.ut), 'تغيّرت حركة التنس الخفيفة أكثر بكثير']); draw(); addNote('٣. المقارنة', 'عند تساوي السرعة تقريبًا تتغيّر حركة الكرة الأخفّ أكثر؛ وكلّما زادت سرعة الكرة زاد تأثيرها في الأخرى.'); },
      q: [
        { p: 'عند تساوي السرعتين تقريبًا، أيُّ الكرتين تغيّرت حركتُها أكثر؟', o: ['كرةُ التنسِ الأخفّ', 'كرةُ البيسبولِ الأثقل', 'تغيّرتا بالقدرِ نفسِه'], a: 0, ex: 'الجسمُ ذو الكتلةِ الأكبرِ له زخمٌ أكبرُ بالسرعةِ نفسِها، فيغيّرُ حركةَ الأخفِّ أكثر.' },
        { p: 'ما الكمّيةُ التي تجمعُ أثرَ الكتلةِ والسرعةِ معًا؟', o: ['الزخم = الكتلة × السرعة', 'الكثافة', 'الوزن فقط'], a: 0, ex: 'الزخمُ (p = m × v) يحدّدُ مدى صعوبةِ إيقافِ الجسمِ وأثرَه في التصادم.' }
      ] }
  ],
  concl: '<p>تتغيّرُ حركةُ الكرتين بعد التصادم، وتعتمدُ النتيجةُ على <b>الكتلةِ والسرعةِ معًا</b>: فالكرةُ الخفيفةُ تؤثّرُ في الثقيلةِ إذا كانت سرعتُها كبيرة، وعند تقاربِ السرعتين تتغيّرُ حركةُ <b>الكرةِ الأخفِّ أكثر</b>. وتُسمّى الكمّيةُ التي تجمعُهما <b>الزخم</b> = الكتلة × السرعة.</p>',
  more: 'لماذا تُخفَّضُ السرعةُ قربَ المدارس؟ اربطْ إجابتَك بمفهومِ الزخم.'
});
