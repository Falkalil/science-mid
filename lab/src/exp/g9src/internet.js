// ===== استقصاء من واقع الحياة (استخدم الإنترنت): متى تكونُ شبكةُ الإنترنت مزدحمةً جدًّا؟ — الثالث المتوسط · ص ٤٢–٤٣ =====
// بيانات توضيحية لقياسات منزلية — تختلفُ من منزلٍ لآخر
const TIMES = [{ t: '٦ ص', v: 92, u: 1 }, { t: '١٠ ص', v: 74, u: 3 }, { t: '٢ م', v: 63, u: 4 }, { t: '٥ م', v: 51, u: 6 }, { t: '٩ م', v: 28, u: 9 }, { t: '١٢ ل', v: 81, u: 2 }];
function makeLaptop() {
  const g = new THREE.Group(); const base = new THREE.Mesh(new RoundedBoxGeometry(12, 0.5, 8, 2, 0.2), std({ color: 0xb9c0c8, metalness: 0.7, roughness: 0.3 })); base.position.y = 0.25;
  const kb = new THREE.Mesh(new THREE.PlaneGeometry(10, 4), std({ color: 0x2a2f36, roughness: 0.6 })); kb.rotation.x = -Math.PI / 2; kb.position.set(0, 0.51, 0.6);
  const lid = new THREE.Group(); const back = new THREE.Mesh(new RoundedBoxGeometry(12, 8, 0.35, 2, 0.15), base.material); back.position.y = 4;
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 640; const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(11.2, 7.2), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); scr.position.set(0, 4, 0.18);
  lid.add(back, scr); lid.position.set(0, 0.5, -3.9); lid.rotation.x = -0.25; g.add(base, kb, lid); g.position.set(0, 0, 2); shadowAll(g); scene.add(g);
  g.userData.draw = (v, label, run) => { const c = cv.getContext('2d'); c.fillStyle = '#0d1525'; c.fillRect(0, 0, 1024, 640); c.direction = 'rtl'; c.textAlign = 'center';
    c.fillStyle = '#9fb3d1'; c.font = '700 40px Tajawal'; c.fillText('اختبار سرعة الإنترنت · ' + label, 512, 70);
    const cx = 512, cy = 430, r = 250; c.lineWidth = 34; c.strokeStyle = '#1e2a40'; c.beginPath(); c.arc(cx, cy, r, Math.PI, 0); c.stroke();
    const k = Math.min(1, v / 100); const gr = c.createLinearGradient(cx - r, 0, cx + r, 0); gr.addColorStop(0, '#e74c3c'); gr.addColorStop(0.5, '#f1c40f'); gr.addColorStop(1, '#2ecc71'); c.strokeStyle = gr; c.beginPath(); c.arc(cx, cy, r, Math.PI, Math.PI + Math.PI * k); c.stroke();
    c.fillStyle = '#fff'; c.font = '800 130px Tajawal'; c.fillText(AR2(Math.round(v)), cx, cy - 20); c.font = '700 40px Tajawal'; c.fillStyle = '#9fb3d1'; c.fillText('ميغابت/ثانية', cx, cy + 50); if (run) { c.fillStyle = '#ffc861'; c.fillText('جارٍ القياس…', cx, cy + 120); }
    tex.needsUpdate = true; };
  g.userData.draw(0, '—'); return g;
}
function makeRouter() {
  const g = new THREE.Group(); const b = new THREE.Mesh(new RoundedBoxGeometry(6, 1.2, 3.6, 2, 0.4), std({ color: 0xf4f5f7, roughness: 0.35 })); b.position.y = 0.6; g.add(b);
  [-2, 2].forEach((x) => { const a = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 4, 10), std({ color: 0x222 })); a.position.set(x, 3, -1.2); a.rotation.x = -0.2; g.add(a); });
  const leds = []; for (let i = 0; i < 4; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), new THREE.MeshBasicMaterial({ color: 0x2ecc71, toneMapped: false })); l.position.set(-1.5 + i, 1.05, 1.82); g.add(l); leds.push(l); }
  g.position.set(-14, 0, -2); shadowAll(g); scene.add(g); g.userData.leds = leds; return g;
}
function makeHouseUsers() { const g = new THREE.Group(); const ms = []; for (let i = 0; i < 10; i++) { const d = new THREE.Mesh(new RoundedBoxGeometry(1.2, 2.2, 0.2, 1, 0.1), new THREE.MeshStandardMaterial({ color: 0x222831, emissive: 0x3d7bd9, emissiveIntensity: 0 })); d.position.set(-19 + (i % 5) * 2, 1.1, 6 + Math.floor(i / 5) * 2.4); d.rotation.x = -0.2; g.add(d); ms.push(d); } shadowAll(g); scene.add(g); makeTag('أجهزة متّصلة بالشبكة', { w: 6, h: 1.1, pos: [-15, 0.3, 11.5], bg: '#fff', fg: '#333' }); return ms; }
function chart(n) { objs.board.draw((c, W, H) => { c.fillStyle = '#24529e'; c.fillRect(0, 0, W, 54); c.fillStyle = '#fff'; c.font = '800 28px Tajawal'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('سرعة الإنترنت في أوقات اليوم (ميغابت/ث)', W / 2, 28);
  const B = H - 60, T = 80, bw = (W - 120) / TIMES.length; TIMES.forEach((s, i) => { const x = W - 60 - (i + 1) * bw + 14, hh = i < n ? (B - T) * s.v / 100 : 0; c.fillStyle = s.v < 40 ? '#e74c3c' : s.v < 70 ? '#f39c12' : '#27ae60'; c.fillRect(x, B - hh, bw - 28, hh); c.fillStyle = '#22303f'; c.font = '800 24px Tajawal'; c.fillText(s.t, x + (bw - 28) / 2, B + 26); if (i < n) c.fillText(AR2(s.v), x + (bw - 28) / 2, B - hh - 18); }); }); }
startLab({
  grade: 'الثالث المتوسط', term: 'الأول', bookPages: [42, 43],
  short: 'ازدحام شبكة الإنترنت', title: 'استقصاء: متى تكونُ شبكةُ الإنترنت مزدحمةً جدًّا؟', page: 42,
  materials: ['حاسوب متّصل بالإنترنت', 'موقع موثوق لقياس سرعة الإنترنت', 'منصة عين الإثرائية', 'دفتر العلوم'],
  safety: 'أستخدمُ المواقعَ الموثوقةَ فقط، ولا أشاركُ معلوماتي الشخصيةَ على الإنترنت.',
  hyp: {
    lead: 'هل تزدحمُ شبكةُ الإنترنت في أوقاتٍ معيّنة كما تزدحمُ الطرق؟ أكوّنُ فرضيّة:',
    q: 'أتوقّعُ أن تكونَ سرعةُ الإنترنت أبطأَ …',
    opts: [{ k: 'a', t: 'في المساء حين يستخدمُها عددٌ كبيرٌ من الناسِ في الوقتِ نفسِه' }, { k: 'b', t: 'في الصباحِ الباكرِ حين يكونُ معظمُ الناسِ نائمين' }],
    good: 'a'
  },
  overview: [[-2, 18, 32], [-4, 4, 0]],
  build() { objs.lap = makeLaptop(); objs.router = makeRouter(); objs.users = makeHouseUsers(); objs.board = makeBoard(26, 12, [4, 0, -16]); },
  steps: [
    {
      title: 'تصميمُ الخطّة: المتغيّراتُ والأوقات', text: 'ألاحظُ متى أستخدمُ أنا وعائلتي وأصدقائي الإنترنت. سأقيسُ سرعةَ الإنترنت بموقعٍ موثوقٍ ستَّ مرّاتٍ في اليوم، من الجهازِ نفسِه والمكانِ نفسِه.',
      hint: 'الحاسوب', cam: [[0, 12, 20], [0, 4, 0]], target: () => objs.lap,
      async run() { addNote('١. الخطة', 'المتغيّر المستقل: وقت القياس. التابع: سرعة الإنترنت. الثوابت: الجهاز والمكان وموقع القياس.'); },
      q: [{ p: 'ما المتغيّرُ المستقلُّ في هذا الاستقصاء؟', o: ['وقتُ القياسِ خلالَ اليوم', 'سرعةُ الإنترنت', 'نوعُ الحاسوب'], a: 0, ex: 'نغيّرُ وقتَ القياس، ونقيسُ السرعةَ (المتغيّر التابع)، ونثبّتُ الجهازَ والمكانَ وموقعَ القياس.' }]
    },
    {
      title: 'قياسُ السرعةِ في أوقاتٍ مختلفة', text: 'أنفّذُ اختبارَ السرعةِ في الأوقاتِ التي خطّطتُ لها، وألاحظُ عددَ الأجهزةِ المتّصلةِ بالشبكةِ في كلِّ وقت، وأسجّلُ البيانات.',
      hint: 'الحاسوب', cam: [[-4, 14, 26], [-5, 4, 0]], target: () => objs.lap,
      async run() { for (let i = 0; i < TIMES.length; i++) { const s = TIMES[i]; objs.users.forEach((d, k) => (d.material.emissiveIntensity = k < s.u ? 0.9 : 0)); sfx('click');
          await tween(1100, (t) => { objs.lap.userData.draw(s.v * Math.min(1, t * 1.3) * (0.9 + 0.1 * Math.sin(t * 30)), s.t, t < 1); objs.router.userData.leds.forEach((l, k) => (l.visible = Math.sin(t * 40 + k * 2) > -0.3 * (s.u / 3))); }, lin);
          objs.lap.userData.draw(s.v, s.t, false); chart(i + 1); sfx('beep'); }
        addNote('٢. البيانات', TIMES.map((s) => `${s.t}: ${AR2(s.v)}`).join('، ') + ' ميغابت/ث.'); }
    },
    {
      title: 'تحليلُ البيانات', text: 'أمثّلُ النتائجَ بيانيًّا، وأحدّدُ الوقتَ الذي استغرقَ فيه إرسالُ البياناتِ أطولَ فترة (أبطأ سرعة)، وأقارنُ نتائجي بنتائجِ زملائي في مناطقَ أخرى.',
      hint: 'لوحة البيانات', cam: [[4, 18, 10], [4, 15, -16]], target: () => objs.board.group,
      async run() { chart(TIMES.length); addNote('٣. التحليل', 'أبطأ سرعة عند ٩ مساءً (٢٨) مع أكبر عدد من الأجهزة المتصلة، وأسرعها ٦ صباحًا (٩٢).'); },
      q: [
        { p: 'متى كانت شبكةُ الإنترنت أكثرَ بطئًا في هذه البيانات؟', o: ['الساعة ٩ مساءً', 'الساعة ٦ صباحًا', 'الساعة ١٢ ليلًا'], a: 0, ex: 'في المساءِ يستخدمُ كثيرٌ من الناسِ الشبكةَ في الوقتِ نفسِه (مشاهدة، ألعاب)، فتزدحمُ كما تزدحمُ الطرق.' },
        { p: 'ما العواملُ التي قد تسبّبُ اختلافًا في نتائجِ طلابِ صفّك؟', o: ['نوعُ الاتصالِ ومزوّدُ الخدمةِ وعددُ الأجهزةِ في المنزلِ والمنطقة', 'لونُ الحاسوب', 'لا يمكنُ أن تختلفَ النتائج'], a: 0, ex: 'لهذا نقارنُ النتائجَ ونجمعُها من عدّةِ مصادرَ قبلَ الوصولِ إلى استنتاجٍ عامّ.' },
        { p: 'كيف تتوقّعُ أن تتأثّرَ بياناتُك لو نفّذتَ التجربةَ في إجازةِ الصيف؟', o: ['قد يزدادُ الازدحامُ في أوقاتٍ مختلفة لأنّ أنماطَ الاستخدامِ تتغيّر', 'لن يتغيّرَ شيءٌ أبدًا', 'تتوقّفُ الشبكة'], a: 0, ex: 'في الإجازةِ يسهرُ الناسُ أكثرَ ويستخدمونَ الإنترنتَ نهارًا، فتتغيّرُ أوقاتُ الذروة.' }
      ]
    }
  ],
  concl: '<p>تتغيّرُ سرعةُ الإنترنتِ خلالَ اليوم: كانت <b>أسرعَ في الصباحِ الباكر</b> و<b>أبطأَ في المساء</b> حين يتّصلُ عددٌ كبيرٌ من المستخدمينَ والأجهزةِ في الوقتِ نفسِه، فتزدحمُ الشبكةُ كما يزدحمُ الطريقُ السريع. والقياسُ المتكرّرُ بأداةٍ موثوقةٍ وتمثيلُ البياناتِ بيانيًّا يساعدانِ على اكتشافِ هذا النمط.</p>',
  more: 'أنشئْ جدولًا إلكترونيًّا مشتركًا مع زملائك من مناطقَ مختلفةٍ من المملكة، ومثّلْ بياناتِكم على خريطةٍ لتعرّفِ أوقاتِ انشغالِ الشبكة.'
});
