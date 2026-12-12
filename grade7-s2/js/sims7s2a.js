// محاكيات الجزء الثاني (أ): الغلاف الجوي والطقس والفضاء — تعمل دون إنترنت
import { box, canvas, loop, html, ARX as AR } from './sims9.js';
const rng = (host, d, label, min, max, val, step = 1, unit = '') => {
  const c = html(d, `<div class="ctl"><label>${label}</label><input type="range" min="${min}" max="${max}" value="${val}" step="${step}"><output></output></div>`);
  const r = c.querySelector('input'), o = c.querySelector('output');
  const show = () => { o.textContent = AR(r.value) + unit; }; r.addEventListener('input', show); show(); return r;
};
const seg = (d, items, cb, first = 0) => {
  const s = html(d, '<div class="ctl"><div class="seg">' + items.map((t, i) => `<button data-i="${i}">${t}</button>`).join('') + '</div></div>');
  const bs = [...s.querySelectorAll('button')];
  const pick = i => { bs.forEach((b, k) => b.classList.toggle('on', k === i)); cb(i); };
  bs.forEach((b, i) => b.onclick = () => pick(i)); pick(first); return pick;
};
const aw = (api, n, w) => { api && api.award && api.award(n, w); };

export { rng, seg, aw };
export const SIMS_A = {
  atmlayers(host, api) {
    const d = box(host, 'رحلة عبر طبقات الغلاف الجوي', 'حرّك المنزلق للصعود من سطح الأرض إلى الفضاء، وراقب اسم الطبقة وما يحدث فيها.');
    const [c, g] = canvas(d, 800, 360);
    const r = rng(host, d, 'الارتفاع', 0, 500, 5, 1, ' كم');
    const out = html(d, '<div class="out"></div>');
    const L = [[0, 10, 'التروبوسفير', '#3b8fd0', 'فيها الطقس والغيوم، وتنخفض الحرارة نحو ٦٫٥°س لكل كيلومتر.'], [10, 50, 'الستراتوسفير', '#2a6aa8', 'تحوي طبقة الأوزون التي تمتص الأشعة فوق البنفسجية.'], [50, 85, 'الميزوسفير', '#1f4a80', 'تحترق فيها معظم الشهب عند دخولها الغلاف الجوي.'], [85, 500, 'الثيرموسفير', '#14264d', 'تفوق حرارتها ١٧٠٠°س لكنها شديدة التخلخل.']];
    const Y = a => 330 - Math.pow(a / 500, 0.45) * 300; let seen = {};
    const draw = () => { g.clearRect(0, 0, 800, 360); L.forEach(l => { const y1 = Y(l[0]), y2 = Y(l[1]); g.fillStyle = l[3]; g.fillRect(40, y2, 520, y1 - y2); g.fillStyle = '#fff'; g.font = '800 16px Tajawal'; g.textAlign = 'right'; g.fillText(l[2], 548, (y1 + y2) / 2 + 5); });
      g.fillStyle = '#3d7a3a'; g.fillRect(40, 330, 520, 30); const a = +r.value, y = Y(a);
      g.fillStyle = '#ffd43b'; g.beginPath(); g.arc(300, y, 10, 0, 7); g.fill(); g.strokeStyle = '#ffd43b'; g.beginPath(); g.moveTo(300, y); g.lineTo(600, y); g.stroke();
      g.textAlign = 'left'; g.fillStyle = '#fff'; g.font = '800 20px Tajawal'; g.fillText('أنت هنا: ' + AR(a) + ' كم', 612, Math.max(30, y + 6));
      const l = L.find(l => a >= l[0] && a < l[1]) || L[3]; seen[l[2]] = 1; out.innerHTML = '<b>' + l[2] + '</b> — ' + l[4] + (Object.keys(seen).length === 4 ? ' ✅ زرتَ الطبقات الأربع!' : ''); if (Object.keys(seen).length === 4) aw(api, 1, 'atm'); };
    r.addEventListener('input', draw); draw();
  },
  humidity(host, api) {
    const d = box(host, 'الرطوبة النسبية', 'غيّر درجة الحرارة وكمية بخار الماء في متر مكعب من الهواء، وراقب الرطوبة النسبية والتكاثف. (القيم التقريبية إثراء)', true);
    const [c, g] = canvas(d, 800, 280);
    const t = rng(host, d, 'الحرارة', 0, 40, 30, 1, '°س'), v = rng(host, d, 'بخار الماء', 0, 40, 16, 1, ' جم');
    const out = html(d, '<div class="out"></div>'); const cap = T => 4.85 * Math.exp(0.0625 * T);
    const draw = () => { const C = cap(+t.value), rh = Math.min(100, +v.value / C * 100); g.clearRect(0, 0, 800, 280);
      g.fillStyle = '#0c3a55'; g.fillRect(60, 30, 300, 220); g.strokeStyle = '#8fe3e0'; g.strokeRect(60, 30, 300, 220);
      const n = Math.round(Math.min(+v.value, C)); for (let i = 0; i < n; i++) { g.fillStyle = '#6fd0ff'; g.beginPath(); g.arc(80 + (i * 53) % 260, 55 + ((i * 37) % 180), 6, 0, 7); g.fill(); }
      if (+v.value > C) { g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(60, 30, 300, 220); g.fillStyle = '#fff'; g.font = '800 20px Tajawal'; g.textAlign = 'center'; g.fillText('تكاثف: قطرات ماء', 210, 150); }
      g.fillStyle = '#fff'; g.font = '800 22px Tajawal'; g.textAlign = 'left'; g.fillText('أقصى سعة: ' + AR(C.toFixed(0)) + ' جم/م³', 400, 90); g.fillText('الموجود: ' + AR(v.value) + ' جم/م³', 400, 130);
      g.fillStyle = '#ffd43b'; g.font = '800 40px Tajawal'; g.fillText(AR(rh.toFixed(0)) + '٪', 400, 200);
      out.innerHTML = rh >= 100 ? 'الهواء <b>مشبع</b> (١٠٠٪): أي زيادة في البخار أو أي تبريد يؤدي إلى <b>التكاثف</b> وتكوّن الغيوم.' : 'الرطوبة النسبية = (بخار الماء الموجود ÷ أقصى كمية يحملها) × ١٠٠. جرّب خفض الحرارة وراقب ارتفاع الرطوبة.'; if (rh >= 100) aw(api, 1, 'hum'); };
    t.addEventListener('input', draw); v.addEventListener('input', draw); draw();
  },
  windsim(host, api) {
    const d = box(host, 'كيف تنشأ الرياح؟', 'يتحرك الهواء من منطقة الضغط المرتفع (م) إلى منطقة الضغط المنخفض (خ). زِد فرق الضغط وراقب السرعة.');
    const [c, g] = canvas(d, 800, 280); const r = rng(host, d, 'فرق الضغط', 0, 10, 4); const out = html(d, '<div class="out"></div>');
    const P = []; for (let i = 0; i < 70; i++) P.push([Math.random() * 800, Math.random() * 280]);
    loop(c, () => { const s = +r.value; g.clearRect(0, 0, 800, 280); let gr = g.createLinearGradient(0, 0, 800, 0); gr.addColorStop(0, 'rgba(255,120,90,.35)'); gr.addColorStop(1, 'rgba(90,150,255,.35)'); g.fillStyle = gr; g.fillRect(0, 0, 800, 280);
      g.fillStyle = '#fff'; g.font = '800 34px Tajawal'; g.textAlign = 'center'; g.fillText('ضغط مرتفع (م)', 140, 50); g.fillText('ضغط منخفض (خ)', 660, 50);
      P.forEach(p => { p[0] += s * 0.9 + 0.3; p[1] += Math.sin(p[0] / 40) * .4; if (p[0] > 800) { p[0] = 0; p[1] = Math.random() * 280; } g.fillStyle = '#e6f6ff'; g.beginPath(); g.arc(p[0], p[1], 3, 0, 7); g.fill(); });
      out.innerHTML = s === 0 ? 'لا فرق في الضغط ← <b>لا رياح</b>.' : 'اتجاه الرياح: من <b>الضغط المرتفع إلى المنخفض</b>، وكلما زاد الفرق ازدادت <b>سرعة الرياح</b>.'; if (s >= 8) aw(api, 1, 'wind'); });
  },
  airmass(host, api) {
    const d = box(host, 'الكتل الهوائية ومناطق نشأتها', 'اختر منطقة النشأة (يابسة أم بحر، باردة أم دافئة) لترى خصائص الكتلة الهوائية.');
    const [c, g] = canvas(d, 800, 260); const out = html(d, '<div class="out"></div>');
    const T = [['باردة جافة', 'نشأت فوق يابسة باردة', '#9ecbff'], ['باردة رطبة', 'نشأت فوق بحر بارد', '#6fa8e8'], ['دافئة جافة', 'نشأت فوق يابسة دافئة', '#ffb066'], ['دافئة رطبة', 'نشأت فوق بحر دافئ', '#ff8f6b']];
    seg(d, ['يابسة باردة', 'بحر بارد', 'يابسة دافئة', 'بحر دافئ'], i => { g.clearRect(0, 0, 800, 260); g.fillStyle = T[i][2]; g.beginPath(); g.ellipse(400, 130, 300, 100, 0, 0, 7); g.fill(); g.fillStyle = '#10202b'; g.font = '800 30px Tajawal'; g.textAlign = 'center'; g.fillText('كتلة هواء ' + T[i][0], 400, 140);
      out.innerHTML = 'كتلة <b>' + T[i][0] + '</b>: ' + T[i][1] + ' فاكتسبت حرارة ورطوبة المنطقة التي استقرت فوقها.'; aw(api, 1, 'am'); });
  },
  fronts(host, api) {
    const d = box(host, 'الجبهات الهوائية', 'اختر نوع الجبهة وشاهد تقابل كتلتي الهواء وما ينتج عنه.');
    const [c, g] = canvas(d, 800, 300); const out = html(d, '<div class="out"></div>'); let k = 0, t0 = performance.now();
    const I = [['باردة', 'كتلة باردة تندفع أسفل كتلة دافئة وتُرغمها على الارتفاع السريع: غيوم ركامية وعواصف ثم صفاء وبرودة.'], ['دافئة', 'كتلة دافئة تنزلق فوق كتلة باردة: غيوم طبقية وأمطار خفيفة مستمرة ثم دفء.'], ['ثابتة', 'كتلتان لا تتحرك إحداهما بسرعة: طقس غائم وأمطار لعدة أيام.']];
    seg(d, ['جبهة باردة', 'جبهة دافئة', 'جبهة ثابتة'], i => { k = i; out.innerHTML = '<b>الجبهة ' + I[i][0] + '</b>: ' + I[i][1]; aw(api, 1, 'fr'); });
    loop(c, () => { const t = ((performance.now() - t0) / 1000), p = k === 2 ? 0 : (t * 40) % 200; g.clearRect(0, 0, 800, 300); g.fillStyle = '#d9ecff'; g.fillRect(0, 0, 800, 300); g.fillStyle = '#5b8bd6'; g.beginPath();
      if (k === 0) { g.moveTo(0, 300); g.lineTo(0, 120); g.lineTo(250 + p, 120); g.lineTo(200 + p - 90 + 90, 300); } else if (k === 1) { g.moveTo(0, 300); g.lineTo(0, 260); g.lineTo(150 + p, 260); g.lineTo(520 + p, 120); g.lineTo(600 + p, 120); g.lineTo(800, 300); g.fillStyle = '#ffb066'; } else { g.moveTo(0, 300); g.lineTo(0, 100); g.lineTo(400, 100); g.lineTo(400, 300); }
      g.closePath(); g.fill(); g.fillStyle = k === 1 ? '#5b8bd6' : '#ffb066'; if (k === 1) { g.fillRect(0, 262, 150 + p, 38); } else if (k === 0) { g.fillRect(260 + p, 130, 540 - p, 170); } else { g.fillRect(400, 100, 400, 200); }
      g.fillStyle = '#10202b'; g.font = '800 22px Tajawal'; g.textAlign = 'center'; g.fillText('جبهة ' + I[k][0], 400, 40); g.fillStyle = '#fff'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(560 + i * 40, 70, 22, 0, 7); g.fill(); } });
  },
  thunder(host, api) {
    const d = box(host, 'البرق والرعد: كم يبعد؟', 'الضوء يصلنا فورًا، أما الصوت فيحتاج وقتًا. اعدّ الثواني بين البرق والرعد لتقدير المسافة (سرعة الصوت ≈ ٣٤٠ م/ث — إثراء).', true);
    const [c, g] = canvas(d, 800, 260); const r = rng(host, d, 'الثواني', 1, 30, 6, 1, ' ث'); const out = html(d, '<div class="out"></div>'); let fl = 0;
    html(d, '<div class="ctl"><button class="sb p">⚡ أطلق البرق</button></div>').querySelector('button').onclick = () => { fl = performance.now(); aw(api, 1, 'th'); };
    loop(c, () => { const dt = performance.now() - fl, km = (r.value * 340 / 1000); g.clearRect(0, 0, 800, 260); g.fillStyle = dt < 150 ? '#d9d9ff' : '#13233a'; g.fillRect(0, 0, 800, 260);
      if (dt < 400) { g.strokeStyle = '#fff3a0'; g.lineWidth = 5; g.beginPath(); g.moveTo(600, 0); g.lineTo(570, 80); g.lineTo(610, 100); g.lineTo(560, 200); g.stroke(); }
      g.fillStyle = '#fff'; g.font = '800 20px Tajawal'; g.textAlign = 'left'; g.fillText('أنت', 50, 240); g.fillText('العاصفة', 540, 240); if (dt > r.value * 80 && dt < r.value * 80 + 800) g.fillText('🔊 رعد!', 300, 120);
      out.innerHTML = 'المسافة ≈ ' + AR(r.value) + ' × ٣٤٠ = <b>' + AR((km).toFixed(1)) + ' كم</b> (الضوء أسرع كثيرًا من الصوت فنرى البرق قبل أن نسمع الرعد).'; });
  },
  seasons(host, api) {
    const d = box(host, 'الفصول الأربعة وميل محور الأرض', 'حرّك الأرض في مدارها حول الشمس (محورها مائل ٢٣٫٥° دائمًا) وراقب زاوية أشعة الشمس على نصف الكرة الشمالي.');
    const [c, g] = canvas(d, 800, 340); const r = rng(host, d, 'موقع الأرض', 0, 359, 0, 1, '°'); const out = html(d, '<div class="out"></div>');
    const draw = () => { const a = +r.value * Math.PI / 180, ex = 400 + 260 * Math.cos(a), ey = 170 + 110 * Math.sin(a); g.clearRect(0, 0, 800, 340); g.fillStyle = '#ffd43b'; g.beginPath(); g.arc(400, 170, 36, 0, 7); g.fill();
      g.strokeStyle = 'rgba(255,255,255,.3)'; g.beginPath(); g.ellipse(400, 170, 260, 110, 0, 0, 7); g.stroke();
      g.fillStyle = '#3b8fd0'; g.beginPath(); g.arc(ex, ey, 22, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.moveTo(ex - 18 * Math.sin(.41) * 1.9, ey - 34 * Math.cos(.41)); g.lineTo(ex + 18 * Math.sin(.41) * 1.9, ey + 34 * Math.cos(.41)); g.stroke(); g.fillStyle = '#fff'; g.font = '700 13px Tajawal'; g.textAlign = 'center'; g.fillText('ش', ex - 18 * Math.sin(.41) * 1.9, ey - 38 * Math.cos(.41));
      const lean = Math.cos(a - 0.0) ; const nTilt = Math.cos(a); // +1 عند الدرجة ٠ : الشمال مائل نحو الشمس (صيف شمالي)
      let s; const deg = +r.value; if (deg < 45 || deg >= 315) s = ['الصيف', 'الشمال مائل نحو الشمس: أشعة شبه عمودية ونهار طويل'] ; else if (deg < 135) s = ['الخريف', 'المحور ليس مائلًا نحو الشمس ولا بعيدًا عنها']; else if (deg < 225) s = ['الشتاء', 'الشمال مائل بعيدًا عن الشمس: أشعة مائلة ونهار قصير']; else s = ['الربيع', 'المحور ليس مائلًا نحو الشمس ولا بعيدًا عنها'];
      g.fillStyle = '#fff'; g.font = '800 22px Tajawal'; g.textAlign = 'center'; g.fillText('نصف الكرة الشمالي: ' + s[0], 400, 320); out.innerHTML = '<b>' + s[0] + '</b> في الشمال — ' + s[1] + '. وفي الجنوب يكون الفصل المعاكس.'; if (deg > 170) aw(api, 1, 'se'); };
    r.addEventListener('input', draw); draw();
  },
  moonphases(host, api) {
    const d = box(host, 'أطوار القمر', 'حرّك القمر حول الأرض. أشعة الشمس تأتي من اليمين؛ شاهد الجزء المضيء الذي نراه من الأرض.');
    const [c, g] = canvas(d, 800, 320); const r = rng(host, d, 'موقع القمر', 0, 359, 0, 1, '°'); const out = html(d, '<div class="out"></div>');
    const nm = a => a < 22.5 || a >= 337.5 ? 'محاق' : a < 67.5 ? 'هلال متزايد' : a < 112.5 ? 'التربيع الأول' : a < 157.5 ? 'أحدب متزايد' : a < 202.5 ? 'بدر' : a < 247.5 ? 'أحدب متناقص' : a < 292.5 ? 'التربيع الأخير' : 'هلال متناقص';
    const draw = () => { const A = +r.value, a = A * Math.PI / 180; g.clearRect(0, 0, 800, 320); g.fillStyle = '#ffd43b'; for (let i = 0; i < 4; i++) { g.fillRect(700, 90 + i * 40, 90, 4); }
      g.fillStyle = '#3b8fd0'; g.beginPath(); g.arc(250, 160, 34, 0, 7); g.fill(); const mx = 250 + 110 * Math.cos(a), my = 160 - 110 * Math.sin(a);
      g.strokeStyle = 'rgba(255,255,255,.25)'; g.beginPath(); g.arc(250, 160, 110, 0, 7); g.stroke(); g.fillStyle = '#222'; g.beginPath(); g.arc(mx, my, 16, 0, 7); g.fill(); g.fillStyle = '#eee'; g.beginPath(); g.arc(mx, my, 16, -Math.PI / 2, Math.PI / 2); g.fill();
      // المنظر من الأرض
      const cx = 560, cy = 160, R = 60, k = Math.cos(a); g.fillStyle = '#222'; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill(); g.fillStyle = '#f2f2e6'; g.beginPath();
      const lit = Math.sin(a) >= 0 ? 1 : -1; g.arc(cx, cy, R, -Math.PI / 2, Math.PI / 2, lit < 0 ? false : true); g.ellipse(cx, cy, Math.abs(k) * R, R, 0, Math.PI / 2, -Math.PI / 2, k * lit < 0 ? false : true); g.fill();
      g.fillStyle = '#fff'; g.font = '800 20px Tajawal'; g.textAlign = 'center'; g.fillText('كما نراه من الأرض', cx, 250); g.fillText(nm(A), cx, 290);
      out.innerHTML = 'الطور الآن: <b>' + nm(A) + '</b>. القمر لا يضيء بنفسه؛ يعكس ضوء الشمس، ونرى منه جزءًا مختلفًا في كل موقع من مداره.'; if (A > 150 && A < 210) aw(api, 1, 'mp'); };
    r.addEventListener('input', draw); draw();
  },
  solarsys(host, api) {
    const d = box(host, 'النظام الشمسي', 'تدور الكواكب في مدارات إهليلجية حول الشمس. اضغط اسم كوكب لتعرف نوعه. (المسافات والسرعات ليست بمقياس رسم)');
    const [c, g] = canvas(d, 800, 360); const out = html(d, '<div class="out">اختر كوكبًا</div>');
    const P = [['عطارد', 'داخلي', 38, '#b0a090', 4], ['الزهرة', 'داخلي', 58, '#e8c87a', 7], ['الأرض', 'داخلي', 80, '#3b8fd0', 7], ['المريخ', 'داخلي', 102, '#d9603b', 5], ['المشتري', 'خارجي', 138, '#d8b080', 15], ['زحل', 'خارجي', 170, '#e8d29a', 13], ['أورانوس', 'خارجي', 200, '#8fe3e0', 10], ['نبتون', 'خارجي', 226, '#4a6fe0', 10]]; let sel = -1;
    html(d, '<div class="ctl"><div class="seg">' + P.map((p, i) => `<button data-i="${i}">${p[0]}</button>`).join('') + '</div></div>').querySelectorAll('button').forEach(b => b.onclick = () => { sel = +b.dataset.i; const p = P[sel]; out.innerHTML = '<b>' + p[0] + '</b>: كوكب <b>' + p[1] + '</b> ' + (p[1] === 'داخلي' ? '(من الكواكب الأربعة الأقرب إلى الشمس)' : '(من الكواكب الأربعة الأبعد عن الشمس)'); aw(api, 1, 'ss'); });
    loop(c, t => { g.clearRect(0, 0, 800, 360); g.fillStyle = '#ffd43b'; g.beginPath(); g.arc(400, 180, 20, 0, 7); g.fill(); P.forEach((p, i) => { const rx = p[2] * 1.5, ry = p[2] * .78; g.strokeStyle = i === sel ? '#fff' : 'rgba(255,255,255,.18)'; g.beginPath(); g.ellipse(400, 180, rx, ry, 0, 0, 7); g.stroke(); const a = t * 1.2 / Math.pow(p[2] / 38, 1.4) + i; g.fillStyle = p[3]; g.beginPath(); g.arc(400 + rx * Math.cos(a), 180 + ry * Math.sin(a), p[4], 0, 7); g.fill(); }); });
  },
  telescopes(host, api) {
    const d = box(host, 'أنواع المناظير الفلكية', 'اختر نوع المنظار لترى كيف يجمع الضوء أو الموجات.');
    const [c, g] = canvas(d, 800, 280); const out = html(d, '<div class="out"></div>'); let k = 0;
    const T = ['الكاسر: عدسة تكسر الضوء وتجمّعه في البؤرة ثم عدسة عينية تكبّر الصورة.', 'العاكس: مرآة مقعرة تجمع الضوء وتعكسه إلى مرآة مسطحة ثم إلى العدسة العينية.', 'الراديوي: طبق يجمع الموجات الراديوية القادمة من الفضاء، ويعمل ليلًا ونهارًا وفي الطقس السيئ.'];
    seg(d, ['كاسر', 'عاكس', 'راديوي'], i => { k = i; out.innerHTML = '<b>' + T[i].split(':')[0] + '</b>:' + T[i].split(':')[1]; aw(api, 1, 'tl'); });
    loop(c, t => { g.clearRect(0, 0, 800, 280); const o = (t * 80) % 60; g.strokeStyle = '#ffd43b'; g.lineWidth = 2; for (let j = 0; j < 3; j++) { const y = 90 + j * 50; g.beginPath(); g.moveTo(0, y); g.lineTo(200 + o, y); g.stroke(); }
      g.lineWidth = 3; g.strokeStyle = '#8fe3e0'; g.fillStyle = 'rgba(143,227,224,.15)';
      if (k === 0) { g.beginPath(); g.ellipse(260, 140, 14, 70, 0, 0, 7); g.fill(); g.stroke(); g.strokeStyle = '#ffd43b'; g.lineWidth = 2; for (let j = 0; j < 3; j++) { const y = 90 + j * 50; g.beginPath(); g.moveTo(260, y); g.lineTo(560, 140); g.stroke(); } g.beginPath(); g.ellipse(560, 140, 8, 30, 0, 0, 7); g.strokeStyle = '#8fe3e0'; g.stroke(); }
      else if (k === 1) { g.beginPath(); g.arc(700, 140, 90, Math.PI * .72, Math.PI * 1.28); g.stroke(); g.strokeStyle = '#ffd43b'; g.lineWidth = 2; for (let j = 0; j < 3; j++) { const y = 90 + j * 50; g.beginPath(); g.moveTo(200, y); g.lineTo(640, y); g.lineTo(450, 140); g.stroke(); } g.strokeStyle = '#8fe3e0'; g.lineWidth = 3; g.beginPath(); g.moveTo(440, 150); g.lineTo(470, 125); g.stroke(); }
      else { g.beginPath(); g.arc(640, 140, 90, Math.PI * .7, Math.PI * 1.3); g.stroke(); g.strokeStyle = '#c1b489'; g.setLineDash([6, 6]); for (let j = 0; j < 3; j++) { const y = 90 + j * 50; g.beginPath(); g.moveTo(200 + o, y); g.lineTo(580, 140); g.stroke(); } g.setLineDash([]); g.fillStyle = '#fff'; g.font = '800 18px Tajawal'; g.fillText('موجات راديوية', 40, 60); } });
  },
  starcolor(host, api) {
    const d = box(host, 'لون النجم ودرجة حرارته', 'غيّر درجة حرارة سطح النجم (بالكلفن) وراقب لونه. الحمراء أبرد النجوم والزرقاء أسخنها.');
    const [c, g] = canvas(d, 800, 240); const r = rng(host, d, 'الحرارة', 2500, 30000, 5800, 100, ' ك'); const out = html(d, '<div class="out"></div>');
    const col = T => T < 3700 ? ['أحمر', '#ff5a3c'] : T < 5200 ? ['برتقالي', '#ff9d3c'] : T < 6000 ? ['أصفر', '#ffe46b'] : T < 7500 ? ['أصفر مبيض', '#fff3c9'] : T < 11000 ? ['أبيض', '#ffffff'] : ['أزرق', '#8fb8ff'];
    const draw = () => { const T = +r.value, k = col(T); g.clearRect(0, 0, 800, 240); const rg = g.createRadialGradient(400, 120, 10, 400, 120, 110); rg.addColorStop(0, '#fff'); rg.addColorStop(.35, k[1]); rg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = rg; g.fillRect(0, 0, 800, 240); g.fillStyle = '#fff'; g.font = '800 22px Tajawal'; g.textAlign = 'center'; g.fillText(k[0], 400, 225);
      out.innerHTML = 'درجة حرارة السطح ' + AR(T) + ' ك ≈ ' + AR(T - 273) + '°س ← النجم <b>' + k[0] + '</b>. (°س = ك − ٢٧٣)'; if (T > 15000) aw(api, 1, 'sc'); };
    r.addEventListener('input', draw); draw();
  },
  starlife(host, api) {
    const d = box(host, 'دورة حياة النجم', 'اختر كتلة النجم لترى مراحل حياته ومصيره.');
    const out = html(d, '<div class="out"></div>'); const [c, g] = canvas(d, 800, 200);
    const S = [['نجم متوسط الكتلة كالشمس', ['سديم', 'نجم', 'عملاق أحمر', 'سديم كوكبي', 'قزم أبيض', 'قزم أسود']], ['نجم كبير الكتلة', ['سديم', 'نجم ضخم', 'عملاق عظيم', 'نجم فوق مستعر', 'نجم نيوتروني']], ['نجم كبير الكتلة جدًّا', ['سديم', 'نجم ضخم جدًا', 'عملاق عظيم', 'نجم فوق مستعر', 'ثقب أسود']]];
    seg(d, ['متوسط الكتلة', 'كبير الكتلة', 'كبير الكتلة جدًّا'], i => { const st = S[i][1]; g.clearRect(0, 0, 800, 200); st.forEach((s, j) => { const x = 60 + j * (680 / (st.length - 1)); g.fillStyle = `hsl(${40 - j * 8},90%,${60 - j * 5}%)`; g.beginPath(); g.arc(x, 90, 24 + (j % 3) * 4, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = '800 14px Tajawal'; g.textAlign = 'center'; g.fillText(s, x, 160); if (j) { g.fillText('←', x - 340 / (st.length - 1), 94); } });
      out.innerHTML = S[i][0] + ': ' + st.join(' ← '); aw(api, 1, 'sl'); });
  },
  galaxy(host, api) {
    const d = box(host, 'أنواع المجرات', 'اختر نوع المجرة لترى شكلها.');
    const [c, g] = canvas(d, 800, 320); const out = html(d, '<div class="out"></div>'); let k = 0; const N = []; for (let i = 0; i < 500; i++) N.push([Math.random(), Math.random() * 6.28, Math.random()]);
    const I = ['إهليلجية: كروية أو بيضاوية ومعظم مجرات الكون.', 'حلزونية: مركز مضيء وأذرع حلزونية، ومنها درب التبانة.', 'حلزونية أسطوانية المركز: أذرعها تخرج من طرفي قضيب في المركز.', 'غير منتظمة: بلا شكل محدد وغالبًا صغيرة.'];
    seg(d, ['إهليلجية', 'حلزونية', 'حلزونية أسطوانية', 'غير منتظمة'], i => { k = i; out.innerHTML = '<b>' + I[i].split(':')[0] + '</b>:' + I[i].split(':')[1]; aw(api, 1, 'ga'); });
    loop(c, t => { g.clearRect(0, 0, 800, 320); N.forEach((n, i) => { let x, y, a = n[1] + t * .15 / (n[0] + .2), r = n[0] * 130;
      if (k === 0) { x = 400 + Math.cos(n[1]) * r * 1.5; y = 160 + Math.sin(n[1]) * r * .9; } else if (k === 1 || k === 2) { const arm = i % 2 ? 0 : Math.PI; const th = n[0] * 9 + arm + t * .1; r = n[0] * 140 + 8; x = 400 + Math.cos(th) * r * 1.5 + (Math.random() - .5) * 8; y = 160 + Math.sin(th) * r * .9 + (Math.random() - .5) * 8; if (k === 2 && n[0] < .25) { x = 400 + (n[2] - .5) * 220; y = 160 + (n[1] - 3) * 4; } } else { x = 300 + ((n[0] * 977) % 1) * 200 + Math.cos(n[1] * 3) * 60; y = 90 + ((n[2] * 713) % 1) * 140; }
      g.fillStyle = `rgba(255,${230 - n[0] * 80},${200 - n[0] * 120},.8)`; g.fillRect(x, y, 2, 2); }); });
  },
  gasheat(host, api) {
    const d = box(host, 'تأثير الحرارة في جزيئات الغاز', 'غيّر درجة حرارة الهواء داخل القنينة وراقب حركة الجزيئات وانتفاخ غشاء الصابون.');
    const [c, g] = canvas(d, 800, 300); const r = rng(host, d, 'الحرارة', 0, 100, 25, 1, '°س'); const out = html(d, '<div class="out"></div>'); const P = []; for (let i = 0; i < 40; i++) P.push([Math.random(), Math.random(), Math.random() * 6.28]);
    loop(c, () => { const T = +r.value, sp = .6 + T / 25, vol = 1 + (T - 25) / 120; g.clearRect(0, 0, 800, 300); g.fillStyle = 'rgba(143,227,224,.2)'; g.fillRect(250, 100, 300, 190); g.strokeStyle = '#8fe3e0'; g.strokeRect(250, 100, 300, 190);
      g.fillStyle = 'rgba(200,230,255,.5)'; g.beginPath(); g.ellipse(400, 100, 60 * Math.max(.5, vol), 20 + 70 * (vol - .5), 0, Math.PI, 0); g.fill(); g.strokeStyle = '#fff'; g.stroke();
      P.forEach(p => { p[2] += (Math.random() - .5) * .5; p[0] += Math.cos(p[2]) * sp * .004; p[1] += Math.sin(p[2]) * sp * .004; if (p[0] < 0 || p[0] > 1) p[2] = Math.PI - p[2]; if (p[1] < 0 || p[1] > 1) p[2] = -p[2]; p[0] = Math.min(1, Math.max(0, p[0])); p[1] = Math.min(1, Math.max(0, p[1])); g.fillStyle = T > 60 ? '#ff8f6b' : T < 10 ? '#9ecbff' : '#e6f6ff'; g.beginPath(); g.arc(260 + p[0] * 280, 110 + p[1] * 170, 4, 0, 7); g.fill(); });
      out.innerHTML = T > 40 ? 'الجزيئات تتحرك <b>أسرع</b> وتتباعد ← يتمدّد الهواء وينتفخ الغشاء.' : T < 15 ? 'الجزيئات تتحرك <b>أبطأ</b> وتتقارب ← ينكمش الهواء ويغوص الغشاء.' : 'حرارة معتدلة: حركة متوسطة.'; if (T > 80) aw(api, 1, 'gh'); });
  },
  blurlayers(host, api) {
    const d = box(host, 'تشويه الرؤية عبر طبقات', 'زد عدد طبقات البلاستيك الشفاف وانظر كيف تتشوه الكتابة، كما يتشوه ضوء النجوم في الغلاف الجوي.');
    const t = html(d, '<div class="out" id="bl" style="font-size:26px;text-align:center;transition:filter .3s">النجوم تلمع في سماء الليل</div>'); const r = rng(host, d, 'الطبقات', 0, 6, 0, 1, ' طبقة');
    r.addEventListener('input', () => { t.style.filter = 'blur(' + (r.value * 1.3) + 'px)'; t.style.opacity = 1 - r.value * .08; if (+r.value >= 5) aw(api, 1, 'bl'); });
  }
};
