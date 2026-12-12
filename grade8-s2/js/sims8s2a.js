// محاكيات الجزء الثاني (أ): جسم الإنسان — تعمل دون إنترنت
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
/* محاكٍ عام: منزلقات + رسم + نص ناتج */
const S = (key, title, hint, ctrls, draw, w = 800, h = 300, enrich) => (host, api) => {
  const d = box(host, title, hint, enrich); const [c, g] = canvas(d, w, h);
  const rs = ctrls.map(x => rng(host, d, x[0], x[1], x[2], x[3], x[4] || 1, x[5] || ''));
  const out = html(d, '<div class="out"></div>'); let n = 0;
  const run = () => { g.clearRect(0, 0, w, h); out.innerHTML = draw(g, rs.map(r => +r.value), w, h) || ''; if (++n >= 3) aw(api, 1, key); };
  rs.forEach(r => r.addEventListener('input', run)); run();
};
/* محاكٍ عام: اختيار من قائمة */
const P = (key, title, hint, items, draw, w = 800, h = 260, enrich) => (host, api) => {
  const d = box(host, title, hint, enrich); const [c, g] = canvas(d, w, h); const out = html(d, '<div class="out"></div>'); const seen = new Set();
  seg(d, items.map(i => i[0]), k => { g.clearRect(0, 0, w, h); draw(g, k, w, h); out.innerHTML = '<b>' + items[k][0] + '</b> — ' + items[k][1]; seen.add(k); if (seen.size >= Math.min(3, items.length)) aw(api, 1, key); });
};
const T = (g, s, x, y, sz = 20, col = '#fff', al = 'center') => { g.fillStyle = col; g.font = `800 ${sz}px Tajawal`; g.textAlign = al; g.fillText(s, x, y); };
const bg = (g, w, h, col = '#10324a') => { g.fillStyle = col; g.fillRect(0, 0, w, h); };
export { rng, seg, aw, S, P, T, bg };
export const SIMS_A = {
  skintemp: S('skintemp', 'الجلد ودرجة حرارة الجسم', 'غيّر حرارة الجو وراقب الأوعية الدموية والعرق في الجلد.', [['حرارة الجو', 0, 45, 25, 1, '°س']], (g, [t], w, h) => {
    bg(g, w, h); g.fillStyle = '#f2c9a0'; g.fillRect(60, 40, 480, 50); g.fillStyle = '#e59b7a'; g.fillRect(60, 90, 480, 120);
    const wv = 6 + Math.max(0, t - 20) * .5 - Math.max(0, 20 - t) * .2; g.fillStyle = '#c0392b'; g.fillRect(140, 150 - wv / 2, 320, wv);
    const sw = t > 28 ? Math.round((t - 28) / 2) + 1 : 0; for (let i = 0; i < sw; i++) { g.fillStyle = '#7fd4ff'; g.beginPath(); g.arc(100 + i * 60, 35, 6, 0, 7); g.fill(); }
    T(g, 'البشرة', 600, 70, 20, '#f2c9a0', 'left'); T(g, 'الأدمة: أوعية دموية وغدد عرقية', 600, 160, 18, '#e59b7a', 'left');
    return t > 28 ? 'الجو حار: <b>تتسع الأوعية</b> ويفرز العرق فيتبخر ويبرّد الجسم.' : t < 15 ? 'الجو بارد: <b>تضيق الأوعية</b> فيقل فقد الحرارة.' : 'الجو معتدل: يحافظ الجلد على حرارة الجسم ثابتة نحو ٣٧°س.'; }),
  lever3: S('lever3', 'الذراع رافعة (إثراء)', 'غيّر وزن الجسم الذي تحمله وراقب الجهد اللازم لعضلة العضد.', [['الوزن', 1, 10, 3, 1, ' كجم']], (g, [m], w, h) => {
    bg(g, w, h); const F = m * 30 / 4; g.strokeStyle = '#f2c9a0'; g.lineWidth = 22; g.beginPath(); g.moveTo(120, 200); g.lineTo(560, 200); g.stroke();
    g.fillStyle = '#ffd43b'; g.beginPath(); g.arc(120, 200, 14, 0, 7); g.fill(); g.fillStyle = '#c0392b'; g.fillRect(180 - 30, 120, 60, 50); g.fillStyle = '#6fd0ff'; g.fillRect(540, 205 + 5, 40 + m * 4, 40 + m * 4);
    T(g, 'مفصل المرفق', 120, 250, 16); T(g, 'العضلة ذات الرأسين', 180, 110, 16); T(g, 'الحمل ' + AR(m) + ' كجم', 560, 190, 16);
    return 'الذراع <b>رافعة من النوع الثالث</b>: القوة بين المحور والحمل؛ الجهد = ' + AR(F.toFixed(0)) + ' كجم تقريبًا (مسافة الحمل ٣٠ سم وموضع العضلة ٤ سم، قيم توضيحية).'; }, 800, 300, true),
  musclepair: S('musclepair', 'العضلات المتقابلة', 'حرّك زاوية المرفق: عندما تنقبض العضلة ذات الرأسين ترتخي الثلاثية والعكس.', [['زاوية المرفق', 20, 170, 150, 5, '°']], (g, [a], w, h) => {
    bg(g, w, h); const r = (180 - a) * Math.PI / 180, ox = 200, oy = 170, ex = ox + 220, ey = oy;
    g.strokeStyle = '#f2c9a0'; g.lineWidth = 24; g.beginPath(); g.moveTo(ox, oy); g.lineTo(ex, ey); g.lineTo(ex + 180 * Math.cos(-r), ey + 180 * Math.sin(-r) * -1 * -1); g.stroke();
    const bi = (170 - a) / 150; g.fillStyle = `rgba(192,57,43,${.35 + bi * .65})`; g.fillRect(ox + 40, oy - 50 - bi * 10, 160, 22 + bi * 14); g.fillStyle = `rgba(41,128,185,${.35 + (1 - bi) * .65})`; g.fillRect(ox + 40, oy + 28, 160, 22 + (1 - bi) * 14);
    T(g, 'ذات الرأسين', 300, oy - 70, 16); T(g, 'ثلاثية الرؤوس', 300, oy + 80, 16);
    return a < 90 ? 'المرفق مثني: <b>انقبضت ذات الرأسين</b> وارتخت ثلاثية الرؤوس.' : 'المرفق ممدود: <b>انقبضت ثلاثية الرؤوس</b> وارتخت ذات الرأسين.'; }),
  joints: P('joints', 'أنواع المفاصل', 'اختر نوع المفصل لترى حركته ومثاله.', [['كروي', 'يتحرك في كل الاتجاهات: الكتف والورك.'], ['رزي', 'حركة في اتجاه واحد كالباب: المرفق والركبة.'], ['محوري', 'دوران حول محور: الرقبة.'], ['انزلاقي', 'انزلاق عظمتين فوق بعضهما: الرسغ والعمود الفقري.']], (g, k, w, h) => {
    bg(g, w, h); g.fillStyle = '#f5e6c8'; g.fillRect(260, 60, 80, 140); g.fillRect(460, 60, 80, 140);
    if (k === 0) { g.beginPath(); g.arc(300, 210, 40, 0, 7); g.fill(); } else if (k === 1) { g.fillRect(300, 190, 200, 30); } else if (k === 2) { g.beginPath(); g.ellipse(400, 200, 90, 25, 0, 0, 7); g.fill(); } else { g.fillRect(290, 195, 240, 12); } T(g, 'مفصل ' + ['كروي', 'رزي', 'محوري', 'انزلاقي'][k], 400, 245, 20); }),
  cylvol: S('cylvol', 'حجم العظمة الأسطوانية', 'العظمة تشبه أسطوانة: غيّر الطول والقطر واحسب الحجم ح = π × نق² × ع.', [['الطول', 5, 40, 12, 1, ' سم'], ['القطر', 1, 8, 4, .2, ' سم']], (g, [L, D], w, h) => {
    bg(g, w, h); const pxL = L * 10, pxD = D * 20; g.fillStyle = '#f5e6c8'; g.fillRect(400 - pxL / 2, 150 - pxD / 2, pxL, pxD); const V = Math.PI * (D / 2) ** 2 * L;
    T(g, AR(L) + ' سم', 400, 150 + pxD / 2 + 30, 18); return 'الحجم = ٣٫١٤ × (' + AR((D / 2).toFixed(1)) + ')² × ' + AR(L) + ' ≈ <b>' + AR(V.toFixed(1)) + ' سم³</b>'; }),
  synapse: S('synapse', 'انتقال الإشارة بين عصبونين', 'زِد قوة المنبه: لا تنتقل الإشارة إلا إذا بلغت عتبة الاستجابة.', [['قوة المنبه', 0, 10, 2, 1]], (g, [s], w, h) => {
    bg(g, w, h); g.fillStyle = '#8e44ad'; g.fillRect(40, 120, 300, 40); g.fillStyle = '#16a085'; g.fillRect(460, 120, 300, 40); T(g, 'عصبون مرسل', 190, 110, 16); T(g, 'عصبون مستقبل', 610, 110, 16);
    const go = s >= 5; if (go) for (let i = 0; i < s; i++) { g.fillStyle = '#ffd43b'; g.beginPath(); g.arc(360 + (i * 37) % 90, 130 + (i * 13) % 30, 6, 0, 7); g.fill(); } T(g, 'المشبك العصبي', 400, 210, 16);
    return go ? 'بلغ المنبه العتبة: <b>تنطلق النواقل العصبية</b> عبر المشبك فينتقل النبض.' : 'المنبه ضعيف: لا يصل إلى العتبة فلا ينتقل النبض.'; }),
  reflex: P('reflex', 'القوس الانعكاسي', 'اختر الخطوة لترى مسار الاستجابة السريعة.', [['١ المستقبل', 'يستقبل المنبه (حرارة/ألم) في الجلد.'], ['٢ عصبون حسي', 'ينقل الإشارة إلى الحبل الشوكي.'], ['٣ الحبل الشوكي', 'يعالج الإشارة دون الرجوع إلى الدماغ.'], ['٤ عصبون حركي', 'ينقل الأمر إلى العضلة.'], ['٥ العضلة', 'تنقبض فتبتعد اليد: <b>رد فعل منعكس</b>.']], (g, k, w, h) => {
    bg(g, w, h); for (let i = 0; i < 5; i++) { g.fillStyle = i === k ? '#ffd43b' : '#2c6a8f'; g.fillRect(40 + i * 150, 100, 120, 60); T(g, ['مستقبل', 'حسي', 'نخاع', 'حركي', 'عضلة'][i], 100 + i * 150, 138, 18, i === k ? '#000' : '#fff'); } }, 800, 260),
  senses: P('senses', 'الحواس وأعضاؤها', 'اختر حاسة لترى عضوها ومستقبلاتها.', [['البصر', 'العين: الشبكية فيها مستقبلات الضوء.'], ['السمع', 'الأذن: القوقعة فيها مستقبلات الاهتزاز.'], ['الشم', 'الأنف: خلايا حاسة الشم في سقف التجويف.'], ['التذوق', 'اللسان: براعم التذوق.'], ['اللمس', 'الجلد: مستقبلات الضغط والألم والحرارة.']], (g, k, w, h) => { bg(g, w, h); T(g, ['👁', '👂', '👃', '👅', '✋'][k], 400, 150, 90); }, 800, 220),
  glands: P('glands', 'الغدد الصم وهرموناتها', 'اختر غدة لترى هرمونها ووظيفتها.', [['النخامية', 'تفرز هرمونات تنظم نمو الجسم وعمل غدد أخرى.'], ['الدرقية', 'هرمون الثيروكسين ينظم معدل الأيض.'], ['جارات الدرقية', 'تنظم مستوى أيونات الكالسيوم.'], ['الكظرية', 'الأدرينالين: الاستعداد للطوارئ.'], ['البنكرياس', 'الإنسولين ينظم سكر الدم.'], ['المبيضان', 'الإستروجين: الصفات الأنثوية.'], ['الخصيتان', 'التستوستيرون: الصفات الذكرية.']], (g, k, w, h) => { bg(g, w, h); for (let i = 0; i < 7; i++) { g.fillStyle = i === k ? '#ffd43b' : '#2c6a8f'; g.beginPath(); g.arc(80 + i * 105, 120, 36, 0, 7); g.fill(); } }, 800, 240),
  feedback: S('feedback', 'التغذية الراجعة وسكر الدم', 'غيّر مستوى سكر الدم وراقب إفراز الهرمون المنظم (قيم توضيحية).', [['سكر الدم', 50, 180, 100, 5, ' ملجم/ديسيلتر']], (g, [s], w, h) => {
    bg(g, w, h); g.fillStyle = s > 110 ? '#e74c3c' : s < 70 ? '#3498db' : '#2ecc71'; g.fillRect(100, 260 - s, 120, s); T(g, AR(s), 160, 250 - s, 20);
    return s > 110 ? 'السكر مرتفع: <b>يفرز البنكرياس الإنسولين</b> فينخفض السكر (تغذية راجعة سالبة).' : s < 70 ? 'السكر منخفض: يفرز <b>الجلوكاجون</b> فيرتفع السكر.' : 'المستوى طبيعي: لا حاجة إلى تعديل.'; }, 800, 280, true),
  cycle: S('cycle', 'هرمونات دورة الطمث', 'حرّك اليوم لترى مستوى الهرمون المسجل في الجدول (من الكتاب).', [['اليوم', 1, 25, 1, 4]], (g, [d], w, h) => {
    bg(g, w, h); const D = [1, 5, 9, 13, 17, 21, 25], H = [12, 14, 15, 70, 13, 12, 8]; const i = D.indexOf(d) >= 0 ? D.indexOf(d) : Math.round((d - 1) / 4);
    D.forEach((x, k) => { const bh = H[k] * 3; g.fillStyle = k === i ? '#ffd43b' : '#2c6a8f'; g.fillRect(60 + k * 100, 270 - bh, 60, bh); T(g, AR(x), 90 + k * 100, 290, 14); T(g, AR(H[k]), 90 + k * 100, 262 - bh, 14); });
    return 'اليوم ' + AR(D[i]) + ': مستوى الهرمون <b>' + AR(H[i]) + '</b> وحدة، ويبلغ ذروته قرب منتصف الدورة (اليوم ١٣) قبل الإباضة.'; }, 800, 300),
  fetus: P('fetus', 'مراحل النمو قبل الولادة', 'اختر المرحلة.', [['الإخصاب', 'يتحد الحيوان المنوي بالبويضة فتتكون الزيجوت.'], ['المرحلة الجنينية الأولى', 'تنقسم الخلايا وتتكون الأجنة وتنغرس في الرحم وتتكون المشيمة والكيس الأمنيوني.'], ['مرحلة الجنين', 'تتشكل الأجهزة ويكبر الجنين.'], ['الولادة', 'المخاض ثم ولادة الطفل بعد نحو ٤٠ أسبوعًا.']], (g, k, w, h) => { bg(g, w, h); for (let i = 0; i < 4; i++) { g.fillStyle = i <= k ? '#ffd43b' : '#2c6a8f'; g.beginPath(); g.arc(120 + i * 190, 110, 25 + i * 9, 0, 7); g.fill(); } }, 800, 220),
  mossrain: S('mossrain', 'امتصاص الحزازيات للماء', 'مرّر الوقت وراقب كتلة كرة الحزازيات (أرقام توضيحية).', [['الزمن', 0, 15, 0, 1, ' دقيقة']], (g, [t], w, h) => {
    bg(g, w, h); const m = 10 + 40 * (1 - Math.exp(-t / 4)); g.fillStyle = '#2e7d32'; g.beginPath(); g.arc(400, 150, 30 + m / 2, 0, 7); g.fill(); g.fillStyle = 'rgba(111,208,255,.35)'; g.fillRect(250, 200, 300, 70);
    return 'كتلة الكرة ≈ <b>' + AR(m.toFixed(0)) + ' جم</b>: الحزازيات تمتص الماء مباشرة عبر أغشية خلاياها.'; }, 800, 290, true),
  stomata: P('stomata', 'الثغور والخلايا الحارسة', 'اختر الحالة وراقب فتحة الثغر.', [['نهار ووفرة ماء', 'تنتفخ الخلايا الحارسة فيفتح الثغر لتبادل الغازات.'], ['ليل', 'ينغلق الثغر فيقل فقد الماء.'], ['جفاف', 'تغلق الخلايا الحارسة الثغور لتحافظ على الماء.']], (g, k, w, h) => {
    bg(g, w, h); const o = [50, 5, 4][k]; g.fillStyle = '#2e7d32'; g.beginPath(); g.ellipse(340, 130, 70, 50 + o * .5, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(460, 130, 70, 50 + o * .5, 0, 0, 7); g.fill(); g.fillStyle = '#10324a'; g.fillRect(398, 90, o / 5 + 2, 80); }, 800, 240)
};
