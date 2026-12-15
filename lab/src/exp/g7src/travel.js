// ===== استقصاء من واقع الحياة: وسائل السفر — الأول المتوسط · ص ٧٠–٧١ =====
// خريطة توضيحية (غير مقيسة بدقة) للمملكة العربية السعودية
const OUT = [[36.5, 29.4], [37.9, 31.5], [39.2, 32.2], [42.0, 31.1], [44.7, 29.2], [46.5, 29.1], [47.7, 28.5], [48.4, 28.0], [49.6, 26.9], [50.2, 26.2], [50.8, 24.8], [51.6, 24.3], [52.6, 22.9], [55.2, 22.7], [55.7, 22.0], [55.0, 20.0], [52.0, 19.0], [49.1, 18.6], [48.2, 18.2], [47.0, 17.0], [46.4, 17.2], [45.2, 17.4], [43.4, 17.6], [43.0, 16.7], [42.8, 16.4], [42.6, 17.0], [41.6, 18.6], [40.8, 19.8], [39.6, 21.0], [39.1, 21.9], [38.8, 22.7], [38.0, 24.0], [37.2, 25.0], [36.6, 26.0], [35.8, 27.0], [35.2, 28.0], [34.6, 28.1], [35.0, 29.2]];
const CITY = { riyadh: [46.7, 24.7, 'الرياض'], makkah: [39.83, 21.42, 'مكة المكرمة'], jeddah: [39.2, 21.5, 'جدة'], madinah: [39.6, 24.47, 'المدينة المنورة'], dammam: [50.1, 26.4, 'الدمام'], taif: [40.42, 21.27, 'الطائف'], abha: [42.5, 18.2, 'أبها'], tabuk: [36.57, 28.4, 'تبوك'], hail: [41.7, 27.5, 'حائل'] };
const MW = 40, MD = 34;                      // أبعاد الخريطة على الطاولة
const toXZ = (lon, lat) => [(lon - 45.3) / 21.5 * MW, -(lat - 24.2) / 16.5 * MD];
const ROAD = [[46.7, 24.7], [45.6, 24.2], [44.4, 23.6], [43.2, 22.9], [42.1, 22.3], [41.2, 21.6], [40.42, 21.27], [39.83, 21.42]];
const AIR = [[46.7, 24.7], [43.3, 23.3], [39.2, 21.5]];  // الطيران إلى مطار جدة
const TRIPS = [
  { k: 'car', n: 'سيارة', d: 870, v: 110, extra: 0.5, note: 'استراحة قصيرة' },
  { k: 'bus', n: 'حافلة', d: 870, v: 90, extra: 1, note: 'توقّفات في الطريق' },
  { k: 'plane', n: 'طائرة', d: 860, v: 750, extra: 3, note: 'الوصول إلى المطار والانتظار ثم الانتقال من جدة إلى مكة' }
];
const hrs = (t) => t.d / t.v + t.extra;

function makeMap() {
  const tex = canvasTex(2048, 1740, (c, w, h) => {
    const P = (lon, lat) => { const [x, z] = toXZ(lon, lat); return [(x / MW + 0.5) * w, (z / MD + 0.5) * h]; };
    const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#bfe0f0'); g.addColorStop(1, '#a6d2e8'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.beginPath(); OUT.forEach(([a, b], i) => { const [x, y] = P(a, b); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath();
    const lg = c.createLinearGradient(0, 0, w, h); lg.addColorStop(0, '#f1dfb8'); lg.addColorStop(1, '#e6c992'); c.fillStyle = lg; c.fill();
    c.save(); c.clip(); noise(c, w, h, 20000, '#b8935a', 0.04, 0.1, 2, 6); c.restore();
    c.strokeStyle = '#8a6a3e'; c.lineWidth = 6; c.stroke();
    c.direction = 'rtl'; c.textAlign = 'center';
    c.fillStyle = '#4a6e85'; c.font = '700 60px Tajawal'; const [rx, ry] = P(37, 22.6); c.fillText('البحر الأحمر', rx, ry); const [gx, gy] = P(51.4, 27.6); c.fillText('الخليج العربي', gx, gy);
    Object.values(CITY).forEach(([lon, lat, n]) => { const [x, y] = P(lon, lat); c.fillStyle = '#5b3a1a'; c.beginPath(); c.arc(x, y, 14, 0, 7); c.fill(); c.font = '800 52px Tajawal'; c.fillStyle = '#3a2a18'; c.fillText(n, x, y - 28); });
    c.fillStyle = 'rgba(58,42,24,.7)'; c.font = '700 40px Tajawal'; c.fillText('خريطة توضيحية', w * 0.82, h * 0.95);
  });
  const m = new THREE.Mesh(new THREE.BoxGeometry(MW, 0.2, MD), [0, 1, 2, 3, 4, 5].map((i) => i === 2 ? std({ map: tex, roughness: 0.75 }) : std({ color: 0xe8dcc0, roughness: 0.8 })));
  m.position.set(0, 0.1, 0); m.receiveShadow = true; scene.add(m); return m;
}

function makePin(col) {
  const g = new THREE.Group(); const head = new THREE.Mesh(new THREE.SphereGeometry(0.75, 20, 14), std({ color: col, roughness: 0.3 })); head.position.y = 3;
  const needle = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.02, 3, 8), steel); needle.position.y = 1.5; g.add(head, needle); shadowAll(g); g.position.set(24, 0, 20); scene.add(g); return g;
}

function routeLine(pts, col, lift = 0.25, arc = 0) {
  const P = pts.map(([a, b], i) => { const [x, z] = toXZ(a, b); const k = i / (pts.length - 1); return V3(x, lift + arc * Math.sin(Math.PI * k), z); });
  const curve = new THREE.CatmullRomCurve3(P); const m = new THREE.Mesh(new THREE.TubeGeometry(curve, 120, 0.18, 8), std({ color: col, roughness: 0.4, emissive: col, emissiveIntensity: 0.25 }));
  m.geometry.setDrawRange(0, 0); scene.add(m); return { m, curve, total: m.geometry.index.count };
}

function makeCar(col, len = 2.4) {
  const g = new THREE.Group(); const body = new THREE.Mesh(new RoundedBoxGeometry(len, 0.7, 1.2, 2, 0.25), std({ color: col, roughness: 0.3, metalness: 0.4 })); body.position.y = 0.6;
  const cab = new THREE.Mesh(new RoundedBoxGeometry(len * 0.5, 0.55, 1.05, 2, 0.2), std({ color: 0x223344, roughness: 0.1, metalness: 0.5 })); cab.position.set(-len * 0.05, 1.1, 0);
  g.add(body, cab); [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.25, 14), blackPlastic); w.rotation.x = Math.PI / 2; w.position.set(sx * len * 0.32, 0.3, sz * 0.6); g.add(w); }));
  shadowAll(g); scene.add(g); return g;
}
function makeBus() {
  const g = new THREE.Group(); const body = new THREE.Mesh(new RoundedBoxGeometry(4, 1.5, 1.4, 2, 0.25), std({ color: 0xf2f2f2, roughness: 0.35 })); body.position.y = 1.05;
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(4.02, 0.35, 1.42), std({ color: 0x1f7a4d, roughness: 0.4 })); stripe.position.y = 0.75;
  const win = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.45, 1.44), std({ color: 0x1d2a3a, roughness: 0.1, metalness: 0.5 })); win.position.y = 1.35;
  g.add(body, stripe, win); [-1.3, 1.3].forEach((sx) => [-1, 1].forEach((sz) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.25, 14), blackPlastic); w.rotation.x = Math.PI / 2; w.position.set(sx, 0.32, sz * 0.7); g.add(w); }));
  shadowAll(g); scene.add(g); return g;
}
function makePlane() {
  const g = new THREE.Group(); const m = std({ color: 0xf5f7fa, roughness: 0.3, metalness: 0.2 }), a = std({ color: 0x1f6feb, roughness: 0.4 });
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 3.6, 8, 16), m); body.rotation.z = Math.PI / 2;
  const wing = new THREE.Mesh(new RoundedBoxGeometry(1.3, 0.1, 5, 1, 0.05), m); wing.position.x = 0.1;
  const tail = new THREE.Mesh(new RoundedBoxGeometry(0.8, 1.1, 0.1, 1, 0.04), a); tail.position.set(-2, 0.55, 0);
  const st = new THREE.Mesh(new RoundedBoxGeometry(0.6, 0.08, 1.8, 1, 0.03), m); st.position.set(-2, 0.1, 0);
  g.add(body, wing, tail, st); shadowAll(g); scene.add(g); return g;
}

function along(obj, route, t, y = 0.25) {
  const p = route.curve.getPointAt(Math.min(0.999, t)), q = route.curve.getPointAt(Math.min(1, t + 0.001));
  obj.position.set(p.x, p.y + (y - 0.25), p.z); obj.lookAt(q.x, p.y + (y - 0.25), q.z); obj.rotateY(-Math.PI / 2);
}

function drawRes(n, mode = 'table') {
  const rows = TRIPS.slice(0, n).map((t) => [t.n, AR2(t.d) + ' كم', AR2(t.v) + ' كم/س', AR2((t.d / t.v).toFixed(1)), AR2(t.extra), AR2(hrs(t).toFixed(1))]);
  if (mode === 'table') objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'من الرياض إلى مكة المكرمة', head: ['الوسيلة', 'المسافة', 'متوسط السرعة', 'زمن الحركة (س)', 'وقت إضافي (س)', 'الزمن الكلي (س)'], rows, hl: n - 1 }));
  else objs.board.draw((c, W, H) => {
    c.fillStyle = '#24529e'; c.fillRect(0, 0, W, 56); c.fillStyle = '#fff'; c.font = '800 30px Tajawal'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('الزمن الكلي للرحلة (ساعة)', W / 2, 30);
    const cols = ['#e67e22', '#27ae60', '#2e86de']; const max = 12, B = H - 60, Tt = 90, bw = (W - 200) / 3;
    TRIPS.forEach((t, i) => { const v = hrs(t), x = W - 120 - (i + 1) * bw + 20, hh = (B - Tt) * v / max; c.fillStyle = cols[i]; c.fillRect(x, B - hh, bw - 40, hh); c.fillStyle = '#22303f'; c.font = '800 26px Tajawal'; c.fillText(AR2(v.toFixed(1)) + ' س', x + (bw - 40) / 2, B - hh - 22); c.fillText(t.n, x + (bw - 40) / 2, B + 28); });
    c.strokeStyle = '#99a'; c.lineWidth = 3; c.beginPath(); c.moveTo(60, B); c.lineTo(W - 60, B); c.stroke();
  });
}

startLab({
  grade: 'الأول المتوسط', term: 'الأول', bookPages: [70, 71],
  short: 'وسائل السفر', title: 'استقصاء: وسائل السفر — أيّ وسيلةٍ أسرعُ من الرياض إلى مكة المكرمة؟', page: 70,
  materials: ['خريطة', 'مصادر بيانات موثوقة (المسافات ومتوسط السرعات)', 'حاسبة', 'دفتر العلوم'],
  safety: 'أستخدمُ المواقعَ الإلكترونيةَ الموثوقةَ فقط عند البحثِ عن المعلومات.',
  hyp: {
    lead: 'أخطّطُ لرحلةٍ من الرياض إلى مكة المكرمة. أكوّنُ فرضيّةً حول أسرعِ وسيلةِ سفر:',
    q: 'أتوقّعُ أنّ الوسيلةَ التي تُوصلني في أقصرِ زمنٍ كلّيٍّ هي …',
    opts: [{ k: 'a', t: 'الطائرة، حتى مع احتسابِ وقتِ المطارِ والانتظار' }, { k: 'b', t: 'السيارة، لأنّها لا تحتاجُ إلى انتظار' }],
    good: 'a'
  },
  overview: [[0, 44, 34], [0, 0, 1]],
  build() {
    objs.map = makeMap();
    objs.pinA = makePin(0x2ecc71); objs.pinB = makePin(0xe74c3c); objs.pinB.position.x = 26;
    objs.road = routeLine(ROAD, 0xe67e22, 0.3); objs.air = routeLine(AIR, 0x2e86de, 0.3, 6);
    objs.car = makeCar(0xc0392b); objs.car.position.set(-24, 0, 14);
    objs.bus = makeBus(); objs.bus.position.set(-24, 0, 18);
    objs.plane = makePlane(); objs.plane.position.set(-24, 0.9, 22);
    objs.board = makeBoard(30, 14, [0, 0, -24]);
  },
  steps: [
    {
      title: 'اختيارُ نقطةِ البدايةِ والوجهة', text: 'أختارُ نقطةَ البداية: الرياض، والوجهةَ النهائية: مكة المكرمة، وأضعُ عليهما دبّوسين على الخريطة.',
      hint: 'الدبوس الأخضر', cam: [[0, 40, 30], [0, 0, 2]], target: () => objs.pinA,
      async run() { const [ax, az] = toXZ(46.7, 24.7), [bx, bz] = toXZ(39.83, 21.42);
        await carry(objs.pinA, [ax, 0.2, az], null, { h: 6, ms: 900 }); sfx('tap'); await carry(objs.pinB, [bx, 0.2, bz], null, { h: 6, ms: 900 }); sfx('tap');
        addNote('١. الرحلة', 'من الرياض (البداية) إلى مكة المكرمة (الوجهة).'); }
    },
    {
      title: 'تحديدُ مساراتِ السفر', text: 'أحدّدُ مساراتِ السفرِ الشائعةِ بين الموقعين: الطريقُ البرّيُّ عبرَ الطائف، والرحلةُ الجوّيّةُ إلى مطارِ جدّة ثم الانتقالُ برًّا إلى مكة.',
      hint: 'زر نفّذ', cam: [[0, 40, 30], [-4, 0, 4]], target: () => objs.pinB,
      async run() { await tween(1500, (t) => objs.road.m.geometry.setDrawRange(0, Math.floor(objs.road.total * t / 3) * 3)); sfx('tap');
        await tween(1500, (t) => objs.air.m.geometry.setDrawRange(0, Math.floor(objs.air.total * t / 3) * 3)); sfx('tap');
        addNote('٢. المسارات', 'برًّا: نحو ٨٧٠ كم عبر الطائف. جوًّا: نحو ٨٦٠ كم إلى مطار جدة ثم برًّا إلى مكة.'); },
      q: [{ p: 'أيُّ العواملِ يؤثّرُ في زمنِ السفرِ بالسيارة؟', o: ['المسافةُ ومتوسطُ السرعةِ وطبيعةُ الطريق (جبالٌ أو أرضٌ منبسطة)', 'لونُ السيارة', 'عددُ الركّابِ فقط'], a: 0, ex: 'الزمنُ = المسافة ÷ متوسط السرعة؛ والطرقُ الجبليةُ الوعرةُ تقلّلُ متوسطَ السرعة فيزدادُ الزمن.' }]
    },
    {
      title: 'حسابُ زمنِ الرحلةِ لكلِّ وسيلة', text: 'أحسبُ المسافةَ بين الموقعين، والزمنَ الذي تستغرقُه كلُّ وسيلةِ نقلٍ متاحة: الزمن = المسافة ÷ متوسط السرعة، ثم أضيفُ الوقتَ الإضافيَّ (التوقّف، الانتظار في المطار، الانتقال).',
      hint: 'السيارة', cam: [[0, 42, 32], [-3, 0, 2]], target: () => objs.car,
      async run() {
        FF(true);
        const legs = [[objs.car, objs.road, 0.3], [objs.bus, objs.road, 0.3], [objs.plane, objs.air, 0.6]];
        for (let i = 0; i < 3; i++) { const [o, r, y] = legs[i]; const t = TRIPS[i];
          await tween(1700, (k) => { along(o, r, k, y); ffSet(k, `${t.n}: ${AR2((hrs(t) * k).toFixed(1))} س`); }, lin); sfx('beep'); drawRes(i + 1); await wait(400); }
        FF(false);
        addNote('٣. الأزمنة الكلية', TRIPS.map((t) => `${t.n}: ${AR2(hrs(t).toFixed(1))} س`).join('، '));
      },
      q: [{ p: 'كم ساعةً تستغرقُ الطائرةُ في الجوِّ فقط (٨٦٠ كم بسرعة ٧٥٠ كم/س)؟', o: ['نحو ١٫١ ساعة', 'نحو ٣ ساعات', 'نحو ٨ ساعات'], a: 0, ex: '٨٦٠ ÷ ٧٥٠ ≈ ١٫١ ساعة، لكنّ الزمنَ الكلّيَّ أطول لأنّنا نضيفُ وقتَ المطارِ والانتظارِ والانتقال.' }]
    },
    {
      title: 'تنظيمُ البياناتِ في رسمٍ بيانيّ', text: 'أنظّمُ البياناتِ في رسمٍ بيانيٍّ بالأعمدة يقارنُ الزمنَ الكلّيَّ للرحلةِ بكلِّ وسيلة، لأحدّدَ أسرعَ وسيلةِ سفرٍ وأبطأَها.',
      hint: 'لوحة البيانات', cam: [[0, 21, 18], [0, 16, -24]], target: () => objs.board.group,
      async run() { drawRes(3, 'bars'); sfx('clink'); addNote('٤. التحليل', 'أسرع وسيلة: الطائرة (≈ ٤٫١ س كليًّا)، وأبطأ وسيلة: الحافلة (≈ ١٠٫٧ س).'); },
      q: [
        { p: 'أيُّ وسائلِ السفرِ أسرعُ من الرياض إلى مكة المكرمة؟', o: ['الطائرة', 'السيارة', 'الحافلة'], a: 0, ex: 'حتى بعد إضافةِ ٣ ساعاتٍ للمطارِ والانتقال، تستغرقُ الطائرةُ نحو ٤ ساعاتٍ فقط مقارنةً بنحو ٨٫٤ ساعات بالسيارة.' },
        { p: 'إذا كانت المسافةُ قصيرةً جدًّا (مثل ١٥٠ كم)، فأيُّ الوسيلتين أنسب غالبًا؟', o: ['السيارة؛ لأنّ وقتَ المطارِ والانتظارِ يصبحُ أطولَ من زمنِ الطريقِ نفسِه', 'الطائرةُ دائمًا', 'لا فرق'], a: 0, ex: 'بالسيارة نحو ١٫٤ ساعة، أمّا الطائرةُ فتحتاجُ إلى ٣ ساعاتٍ إضافيةٍ على الأقل للمطارِ والانتظار.' }
      ]
    }
  ],
  concl: '<p>يعتمدُ زمنُ السفرِ على <b>المسافة</b> و<b>متوسطِ سرعةِ الوسيلة</b> وطبيعةِ الطريق، وعلى <b>الأوقاتِ الإضافية</b> مثل الانتظارِ في المطارِ والانتقالِ منه وإليه. في رحلةِ الرياض – مكة كانت الطائرةُ الأسرع، تليها السيارةُ ثم الحافلة. والرسمُ البيانيُّ يسهّلُ مقارنةَ النتائجِ واتخاذَ القرار.</p>',
  more: 'كرّر الحسابَ لرحلةٍ من مكة المكرمة إلى المدينة المنورة (نحو ٤٥٠ كم) مع إضافةِ قطارِ الحرمينِ السريع (متوسط سرعته نحو ٢٥٠ كم/س). أيُّ وسيلةٍ أسرع؟'
});
