// محاكيات الجزء الثاني (ب): النباتات والبيئة والحرارة والموجات — تعمل دون إنترنت
import { box, canvas, loop, html, ARX as AR } from './sims9.js';
import { rng, seg, aw, S, P, T, bg } from './sims9s2a.js';
/* محاكٍ متحرك: منزلقات + دالة رسم تتلقى الزمن */
const A = (key, title, hint, ctrls, draw, w = 800, h = 300, enrich) => (host, api) => {
  const d = box(host, title, hint, enrich); const [c, g] = canvas(d, w, h);
  const rs = ctrls.map(x => rng(host, d, x[0], x[1], x[2], x[3], x[4] || 1, x[5] || '')); const out = html(d, '<div class="out"></div>'); let n = 0, last = '';
  rs.forEach(r => r.addEventListener('input', () => { if (++n >= 3) aw(api, 1, key); }));
  loop(d, t => { g.clearRect(0, 0, w, h); const s = draw(g, rs.map(r => +r.value), t, w, h); if (s !== last) { out.innerHTML = s || ''; last = s; } });
};
import { circ, arrow } from './sims9s2a.js';
const F = (n, d = 1) => AR((Math.round(n * 10 ** d) / 10 ** d).toFixed(d).replace(/\.0+$/, '').replace('.', '٫').replace(/(٫\d*?)0+$/, '$1'));
const N1 = (n, d = 1) => AR(String(+n.toFixed(d)).replace('.', '٫'));
export const SIMS_B = {
  collide: A('collide', 'التصادم بين الجسيمات ودرجة الحرارة', 'ارفع درجة الحرارة فتتحرك الجسيمات أسرع وتزداد التصادمات الفعّالة.', [['درجة الحرارة', 1, 5, 2]], (g, [T_], t, w, h) => {
    bg(g, w, h); const n = 14; let hits = 0; for (let i = 0; i < n; i++) { const sx = 60 + (i * 97) % 680, sy = 40 + (i * 61) % 180, v = T_ * 55, a = i * 2.4; const x = 60 + Math.abs(((sx - 60 + Math.cos(a) * v * t) % 1360 + 1360) % 1360 - 680), y = 30 + Math.abs(((sy - 30 + Math.sin(a) * v * t) % 380 + 380) % 380 - 190); circ(g, x, y, 9, i % 2 ? '#59a8ff' : '#ffb347'); if (v * v > 150 * 150 && i % 3 === 0) hits++; }
    return 'عند الدرجة <b>' + AR(T_) + '</b> تقريبًا ' + AR(T_ * T_ * 2) + ' تصادمًا فعّالًا في الوحدة (إثراء: شكل تقريبي).';
  }, 800, 260),
  speed: S('speed', 'منحنى المسافة – الزمن', 'غيّر السرعة وراقب ميل الخط؛ الميل الأكبر يعني سرعة أكبر.', [['السرعة (م/ث)', 1, 10, 4], ['الزمن (ث)', 1, 10, 6]], (g, [v, tt], w, h) => {
    bg(g, w, h); const X0 = 90, Y0 = 250, sx = 60, sy = 2.5; g.strokeStyle = '#8fb3d9'; g.lineWidth = 2; g.beginPath(); g.moveTo(X0, 20); g.lineTo(X0, Y0); g.lineTo(780, Y0); g.stroke(); T(g, 'الزمن (ث)', 700, 275, 15, '#cfe6ff'); T(g, 'المسافة (م)', 55, 15, 15, '#cfe6ff');
    g.strokeStyle = '#ffd166'; g.lineWidth = 4; g.beginPath(); g.moveTo(X0, Y0); g.lineTo(X0 + tt * sx, Y0 - Math.min(v * tt * sy, 230)); g.stroke(); const d = v * tt; return 'المسافة = السرعة × الزمن = ' + AR(v) + ' × ' + AR(tt) + ' = <b>' + AR(d) + ' م</b>.';
  }, 800, 290),
  accel: S('accel', 'التسارع من منحنى السرعة – الزمن', 'غيّر السرعتين الابتدائية والنهائية والزمن لتحسب التسارع = (ع٢ − ع١) ÷ ز.', [['السرعة الابتدائية (م/ث)', 0, 20, 4], ['السرعة النهائية (م/ث)', 0, 20, 12], ['الزمن (ث)', 1, 10, 4]], (g, [v1, v2, tt], w, h) => {
    bg(g, w, h); const X0 = 90, Y0 = 250; g.strokeStyle = '#8fb3d9'; g.lineWidth = 2; g.beginPath(); g.moveTo(X0, 20); g.lineTo(X0, Y0); g.lineTo(780, Y0); g.stroke(); g.strokeStyle = '#ffd166'; g.lineWidth = 4; g.beginPath(); g.moveTo(X0, Y0 - v1 * 10); g.lineTo(X0 + tt * 60, Y0 - v2 * 10); g.stroke(); T(g, 'الزمن (ث)', 700, 275, 15, '#cfe6ff'); T(g, 'السرعة (م/ث)', 60, 15, 15, '#cfe6ff'); const a = (v2 - v1) / tt;
    return 'التسارع = (' + AR(v2) + ' − ' + AR(v1) + ') ÷ ' + AR(tt) + ' = <b>' + N1(a, 2) + ' م/ث²</b> ' + (a > 0 ? '(تسارع موجب: السرعة تزداد)' : a < 0 ? '(تسارع سالب: تباطؤ)' : '(سرعة ثابتة)');
  }, 800, 290),
  momentum: A('momentum', 'التصادم وحفظ الزخم', 'غيّر كتلة العربة الثانية وراقب الزخم الكلي قبل التصادم وبعده (تصادم غير مرن: تلتحمان).', [['كتلة العربة الأولى (كجم)', 1, 10, 4], ['سرعة الأولى (م/ث)', 1, 10, 5], ['كتلة الثانية الساكنة (كجم)', 1, 10, 4]], (g, [m1, v1, m2], t, w, h) => {
    bg(g, w, h); const tc = 2, vf = m1 * v1 / (m1 + m2), tt = (t % 6); let x1 = 80 + Math.min(tt, tc) * 130, x2 = 400; if (tt > tc) { x1 = 400 - 80 + (tt - tc) * 130 * vf / v1 * 1.0 + 80 - 80; x2 = 400 + (tt - tc) * 130 * vf / v1; x1 = x2 - 80; } else x1 = Math.min(x1, 320);
    g.fillStyle = '#3a4a5c'; g.fillRect(40, 190, 720, 6); const wd = k => 40 + 6 * k; g.fillStyle = '#ff8a5c'; g.fillRect(x1, 190 - wd(m1) * .8, tt > tc ? 80 : wd(m1), wd(m1) * .8); g.fillStyle = '#59a8ff'; g.fillRect(x2, 190 - wd(m2) * .8, wd(m2), wd(m2) * .8);
    const p = m1 * v1; T(g, 'الزخم قبل = ' + AR(m1) + ' × ' + AR(v1) + ' = ' + AR(p) + ' كجم.م/ث', 400, 40, 20, '#ffd166'); T(g, 'السرعة بعد التصادم = ' + N1(vf, 2) + ' م/ث', 400, 75, 20, '#8ee89a'); T(g, 'الزخم بعد = ' + AR(m1 + m2) + ' × ' + N1(vf, 2) + ' = ' + N1((m1 + m2) * vf, 1) + ' كجم.م/ث', 400, 110, 20, '#8ee89a');
    return 'الزخم الكلي محفوظ: <b>' + AR(p) + ' = ' + N1((m1 + m2) * vf, 1) + '</b> كجم.م/ث.';
  }, 800, 230),
  force: S('force', 'القوة المحصلة', 'غيّر القوتين المتعاكستين؛ القوة المحصلة هي الفرق بينهما، وتتزن القوى حين تتساوى.', [['قوة اليمين (نيوتن)', 0, 50, 30], ['قوة اليسار (نيوتن)', 0, 50, 20]], (g, [a, b], w, h) => {
    bg(g, w, h); g.fillStyle = '#d99a4e'; g.fillRect(340, 100, 120, 90); arrow(g, 460, 145, 460 + a * 5, 145, '#8ee89a', 5); arrow(g, 340, 145, 340 - b * 5, 145, '#ff8a80', 5); const r = a - b;
    return 'القوة المحصلة = ' + AR(a) + ' − ' + AR(b) + ' = <b>' + AR(Math.abs(r)) + ' نيوتن</b> ' + (r === 0 ? '— القوى متزنة فلا يتغير مقدار حركة الصندوق (القانون الأول).' : r > 0 ? 'نحو اليمين فيتسارع الجسم نحو اليمين.' : 'نحو اليسار فيتسارع الجسم نحو اليسار.');
  }, 800, 230),
  newton2: S('newton2', 'القانون الثاني: ق = ك × ت', 'غيّر القوة المحصلة والكتلة لترى التسارع الناتج.', [['القوة المحصلة (نيوتن)', 1, 100, 20], ['الكتلة (كجم)', 1, 20, 5]], (g, [f, m], w, h) => {
    bg(g, w, h); const a = f / m; g.fillStyle = '#d99a4e'; const s = 40 + m * 4; g.fillRect(150, 160 - s, s, s); arrow(g, 150, 150 - s / 2, 150 - Math.min(f * 1.2, 120), 150 - s / 2, '#8ee89a', 5); arrow(g, 150 + s, 190 - s, 150 + s + Math.min(a * 25, 450), 190 - s, '#ffd166', 5); T(g, 'التسارع', 520, 40, 18, '#ffd166');
    return 'ت = ق ÷ ك = ' + AR(f) + ' ÷ ' + AR(m) + ' = <b>' + N1(a, 2) + ' م/ث²</b>.';
  }, 800, 230),
  action: P('action', 'القانون الثالث: الفعل ورد الفعل', 'اختر موقفًا لترى زوج القوتين المتساويتين في المقدار والمتعاكستين في الاتجاه.', [['دفع الحائط', 'تدفع الحائط بقوة، فيدفعك الحائط بقوة مساوية ومعاكسة.'], ['المشي', 'قدمك تدفع الأرض إلى الخلف، فتدفعك الأرض إلى الأمام.'], ['إطلاق الصاروخ', 'الصاروخ يدفع الغاز إلى أسفل، فيدفع الغاز الصاروخ إلى أعلى.'], ['السباحة', 'يدفع السبّاح الماء إلى الخلف، فيدفعه الماء إلى الأمام.']], (g, k, w, h) => {
    bg(g, w, h); circ(g, 250, 120, 40, '#59a8ff'); circ(g, 550, 120, 40, '#ffb347'); arrow(g, 295, 105, 380, 105, '#8ee89a', 5); arrow(g, 505, 135, 420, 135, '#ff8a80', 5); T(g, 'فعل', 340, 90, 17, '#8ee89a'); T(g, 'رد فعل', 460, 165, 17, '#ff8a80');
  }, 800, 230),
  ohm: S('ohm', 'قانون أوم: ت = جـ ÷ م', 'غيّر فرق الجهد والمقاومة وراقب شدة التيار.', [['فرق الجهد (فولت)', 1, 24, 12], ['المقاومة (أوم)', 1, 20, 6]], (g, [v, r], w, h) => {
    bg(g, w, h); const i = v / r; g.strokeStyle = '#8fb3d9'; g.lineWidth = 4; g.strokeRect(150, 50, 500, 150); g.fillStyle = '#10324a'; g.fillRect(380, 40, 40, 20); g.fillStyle = '#ffd166'; g.fillRect(140, 100, 20, 40); g.fillStyle = '#d99a4e'; g.fillRect(380, 190, 80, 20);
    const t = Date.now() / 1000; for (let k = 0; k < 16; k++) { const s = ((k / 16) + t * Math.min(i * .06, .6)) % 1, per = 1300, d = s * per; let x, y; if (d < 500) { x = 150 + d; y = 50; } else if (d < 650) { x = 650; y = 50 + d - 500; } else if (d < 1150) { x = 650 - (d - 650); y = 200; } else { x = 150; y = 200 - (d - 1150); } circ(g, x, y, 4, '#59a8ff'); }
    T(g, N1(v, 0) + ' فولت', 140, 40, 17, '#ffd166'); T(g, N1(r, 0) + ' أوم', 420, 235, 17, '#ffd166');
    return 'ت = ' + AR(v) + ' ÷ ' + AR(r) + ' = <b>' + N1(i, 2) + ' أمبير</b>.';
  }, 800, 260),
  circuit: P('circuit', 'التوصيل على التوالي وعلى التوازي', 'قارن: في التوالي مسار واحد للتيار، وفي التوازي أكثر من مسار.', [['على التوالي', 'مسار واحد؛ إذا احترق مصباح انقطع التيار عن الجميع، وتُجمع المقاومات.'], ['على التوازي', 'عدة مسارات؛ إذا احترق مصباح استمرت بقية المصابيح في العمل.']], (g, k, w, h) => {
    bg(g, w, h); g.strokeStyle = '#8fb3d9'; g.lineWidth = 4; g.strokeRect(150, 40, 500, 160); g.fillStyle = '#ffd166'; g.fillRect(380, 32, 40, 16); if (!k) { [250, 400, 550].forEach(x => { circ(g, x, 200, 18, '#fff3b0', '#ffd166'); }); } else { g.beginPath(); g.moveTo(300, 40); g.lineTo(300, 200); g.moveTo(450, 40); g.lineTo(450, 200); g.moveTo(550, 40); g.lineTo(550, 200); g.stroke(); [300, 450, 550].forEach(x => circ(g, x, 120, 18, '#fff3b0', '#ffd166')); }
  }, 800, 240),
  field: P('field', 'المجال المغناطيسي', 'اختر وضع القطبين لترى اتجاه خطوط المجال (من N إلى S).', [['قطبان مختلفان (N وS)', 'تتجه خطوط المجال من القطب N إلى S وتتقارب بينهما: قوة جذب.'], ['قطبان متشابهان (N وN)', 'تتنافر الخطوط ولا تلتقي: قوة تنافر.']], (g, k, w, h) => {
    bg(g, w, h); g.fillStyle = '#e0453b'; g.fillRect(190, 95, 90, 50); g.fillStyle = k ? '#e0453b' : '#59a8ff'; g.fillRect(520, 95, 90, 50); T(g, 'N', 235, 130, 26, '#fff'); T(g, k ? 'N' : 'S', 565, 130, 26, '#fff');
    g.strokeStyle = '#ffd166'; g.lineWidth = 2; for (const dy of [-60, -35, -12, 12, 35, 60]) { g.beginPath(); if (!k) { g.moveTo(280, 120 + dy * .3); g.quadraticCurveTo(400, 120 + dy * 2.2, 520, 120 + dy * .3); } else { g.moveTo(280, 120 + dy * .3); g.quadraticCurveTo(360, 120 + dy * 1.6, 400, 120 + dy * 2.6); g.moveTo(520, 120 + dy * .3); g.quadraticCurveTo(440, 120 + dy * 1.6, 400, 120 + dy * 2.6); } g.stroke(); }
  }, 800, 240),
  emag: S('emag', 'المغناطيس الكهربائي', 'زِد عدد اللفات وشدة التيار لتزداد قوة المغناطيس الكهربائي (عدد المشابك).', [['عدد اللفات', 5, 50, 20], ['التيار (أمبير)', 1, 10, 3]], (g, [n, i], w, h) => {
    bg(g, w, h); g.fillStyle = '#8a93a0'; g.fillRect(250, 100, 300, 32); g.strokeStyle = '#d99a4e'; g.lineWidth = 3; for (let k = 0; k < Math.min(n, 30); k++) { const x = 255 + k * 300 / Math.min(n, 30); g.beginPath(); g.ellipse(x, 116, 6, 28, 0, 0, 7); g.stroke(); } const c = Math.floor(n * i / 25); for (let k = 0; k < Math.min(c, 12); k++) circ(g, 560 + (k % 3) * 14, 150 + k * 6, 5, '#cfd6de');
    return 'القوة تزداد بزيادة اللفات والتيار: عدد المشابك المنجذبة ≈ <b>' + AR(c) + '</b> (نموذج تقريبي).';
  }, 800, 250),
};
