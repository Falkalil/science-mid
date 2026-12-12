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
const NAMES_ = ['H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar'];
const AN = ['الهيدروجين', 'الهيليوم', 'الليثيوم', 'البريليوم', 'البورون', 'الكربون', 'النيتروجين', 'الأكسجين', 'الفلور', 'النيون', 'الصوديوم', 'المغنيسيوم', 'الألومنيوم', 'السيليكون', 'الفوسفور', 'الكبريت', 'الكلور', 'الأرجون'];
const sh = z => { const o = []; let r = z; for (const c of [2, 8, 8]) { const k = Math.min(r, c); if (k > 0) o.push(k); r -= k; } return o; };
const circ = (g, x, y, r, f, s, lw = 2) => { g.beginPath(); g.arc(x, y, r, 0, 7); if (f) { g.fillStyle = f; g.fill(); } if (s) { g.strokeStyle = s; g.lineWidth = lw; g.stroke(); } };
const arrow = (g, x0, y0, x1, y1, c = '#ffd166', w = 3) => { g.strokeStyle = c; g.fillStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); const a = Math.atan2(y1 - y0, x1 - x0); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 - 12 * Math.cos(a - .4), y1 - 12 * Math.sin(a - .4)); g.lineTo(x1 - 12 * Math.cos(a + .4), y1 - 12 * Math.sin(a + .4)); g.fill(); };
const atom = (g, z, x, y, sc = 1, e = '#59a8ff') => { const c = sh(z); circ(g, x, y, 14 * sc, '#e0483e'); c.forEach((n, k) => { const R = (36 + k * 30) * sc; circ(g, x, y, R, null, 'rgba(159,200,255,.55)', 1.5); for (let i = 0; i < n; i++) { const a = i * 6.2832 / n - 1.57; circ(g, x + Math.cos(a) * R, y + Math.sin(a) * R, 5 * sc, e); } }); };
export { NAMES_, AN, sh, circ, arrow, atom };
export const SIMS_A = {
  shells: S('shells', 'توزيع الإلكترونات على مستويات الطاقة', 'حرّك المنزلق لتغيير العدد الذري من ١ إلى ١٨ وراقب امتلاء المستويات (٢ ثم ٨ ثم ٨).', [['العدد الذري', 1, 18, 3]], (g, [z], w, h) => {
    bg(g, w, h); atom(g, z, 400, 150, 1.55); const c = sh(z); T(g, AN[z - 1] + ' (' + NAMES_[z - 1] + ')', 120, 50, 22, '#ffd166'); T(g, 'التوزيع: ' + c.map(AR).join(' ، '), 120, 85, 18, '#cfe6ff');
    return '<b>' + AN[z - 1] + '</b>: ' + AR(z) + ' بروتونًا وإلكترونًا. المستوى الخارجي فيه <b>' + AR(c[c.length - 1]) + '</b> إلكترون' + (c[c.length - 1] === (z === 2 ? 2 : 8) ? ' فهو مكتمل والذرة مستقرة.' : '.');
  }, 800, 300),
  dots: S('dots', 'التمثيل النقطي للإلكترونات (لويس)', 'اختر العدد الذري لترى إلكترونات المستوى الخارجي نقاطًا حول رمز العنصر.', [['العدد الذري', 1, 18, 8]], (g, [z], w, h) => {
    bg(g, w, h); const c = sh(z), n = c[c.length - 1]; T(g, NAMES_[z - 1], 400, 170, 64, '#fff');
    const pos = [[400, 70], [455, 140], [400, 215], [345, 140], [425, 70], [480, 140], [425, 215], [320, 140]]; const order = [0, 1, 2, 3, 4, 5, 6, 7];
    const sp = [[390, 80], [470, 150], [390, 230], [320, 150], [410, 80], [470, 130], [410, 230], [320, 130]];
    for (let i = 0; i < n; i++) circ(g, sp[i][0], sp[i][1] - 20, 7, '#59a8ff'); T(g, AR(n) + ' إلكترونات خارجية', 120, 50, 20, '#ffd166');
    return 'عدد النقاط = عدد إلكترونات المستوى الخارجي = <b>' + AR(n) + '</b>.';
  }, 800, 280),
  ionic: S('ionic', 'تكوّن الرابطة الأيونية', 'حرّك المنزلق: يفقد الصوديوم إلكترونًا ويكتسبه الكلور فيتكوّن أيونان متجاذبان.', [['انتقال الإلكترون (٠ قبل، ١٠ بعد)', 0, 10, 0]], (g, [k], w, h) => {
    bg(g, w, h); const f = k / 10; const na = 11 - (k >= 10 ? 1 : 0); atom(g, 11, 230, 150, .95); atom(g, 17, 570, 150, .85);
    const ex = 230 + (570 - 230) * f * 0.78; if (k < 10) circ(g, ex + 100 * (1 - f), 150 - 95 * (1 - f) - Math.sin(f * 3.14) * 40, 6, '#ffd166');
    T(g, k >= 10 ? 'Na⁺' : 'Na', 230, 40, 26, '#cfb3ff'); T(g, k >= 10 ? 'Cl⁻' : 'Cl', 570, 40, 26, '#8ee89a'); if (k >= 10) { arrow(g, 330, 270, 470, 270, '#ffd166', 4); arrow(g, 470, 270, 330, 270, '#ffd166', 4); }
    return k >= 10 ? '<b>Na⁺</b> (شحنة +١) و<b>Cl⁻</b> (شحنة −١): أيونان مختلفا الشحنة يتجاذبان فتنشأ الرابطة الأيونية، والمركب متعادل.' : 'الصوديوم له إلكترون واحد خارجي، والكلور له سبعة. الصوديوم يفقد إلكترونه ليصبح مستواه الخارجي مكتملًا.';
  }, 800, 300),
  covalent: P('covalent', 'الروابط التساهمية', 'اختر جزيئًا لترى الأزواج المشتركة بين الذرتين.', [['H₂', 'رابطة أحادية: زوج مشترك واحد.'], ['Cl₂', 'رابطة أحادية: زوج مشترك، ولكل ذرة ٣ أزواج غير رابطة.'], ['O₂', 'رابطة ثنائية: زوجان مشتركان.'], ['N₂', 'رابطة ثلاثية: ثلاثة أزواج مشتركة.']], (g, k, w, h) => {
    bg(g, w, h); const o = [1, 1, 2, 3][k], col = ['#f2f4f7', '#44b84a', '#e0453b', '#3d6fe0'][k], r = [34, 52, 46, 46][k]; circ(g, 290, 130, r, col); circ(g, 510, 130, r, col); T(g, ['H', 'Cl', 'O', 'N'][k], 290, 140, 28, k ? '#fff' : '#333'); T(g, ['H', 'Cl', 'O', 'N'][k], 510, 140, 28, k ? '#fff' : '#333');
    for (let i = 0; i < o; i++) { const y = 130 + (i - (o - 1) / 2) * 30; circ(g, 390, y, 7, '#59a8ff'); circ(g, 410, y, 7, '#59a8ff'); }
    T(g, ['H₂', 'Cl₂', 'O₂', 'N₂'][k], 400, 40, 26, '#ffd166');
  }, 800, 230),
  formula: P('formula', 'كتابة صيغة المركب الأيوني', 'اختر مركبًا؛ شحنة كل أيون تصبح رقمًا سفليًا للآخر حتى يتعادل المركب.', [['NaCl', 'Na⁺ و Cl⁻ : (+١) + (−١) = ٠'], ['MgCl₂', 'Mg²⁺ و Cl⁻ : (+٢) + ٢×(−١) = ٠'], ['Na₂O', 'Na⁺ و O²⁻ : ٢×(+١) + (−٢) = ٠'], ['MgO', 'Mg²⁺ و O²⁻ : (+٢) + (−٢) = ٠'], ['AlCl₃', 'Al³⁺ و Cl⁻ : (+٣) + ٣×(−١) = ٠']], (g, k, w, h) => {
    bg(g, w, h); const f = ['NaCl', 'MgCl₂', 'Na₂O', 'MgO', 'AlCl₃'][k]; T(g, f, 400, 110, 60, '#fff'); T(g, 'مجموع الشحنات = صفر', 400, 160, 20, '#8ee89a');
  }, 800, 200),
  balance: S('balance', 'موازنة المعادلة: CH₄ + O₂ ← CO₂ + H₂O', 'غيّر المعاملات حتى يتساوى عدد كل ذرة في الطرفين.', [['معامل CH₄', 1, 4, 1], ['معامل O₂', 1, 6, 1], ['معامل CO₂', 1, 4, 1], ['معامل H₂O', 1, 6, 1]], (g, [a, b, c, d], w, h) => {
    bg(g, w, h); const L = { C: a, H: 4 * a, O: 2 * b }, R = { C: c, H: 2 * d, O: 2 * c + d }; const ok = L.C === R.C && L.H === R.H && L.O === R.O;
    T(g, AR(a) + 'CH₄ + ' + AR(b) + 'O₂ ← ' + AR(c) + 'CO₂ + ' + AR(d) + 'H₂O', 400, 60, 28, ok ? '#8ee89a' : '#fff'); ['C', 'H', 'O'].forEach((e, i) => { const y = 120 + i * 50; T(g, e, 60, y, 24, '#ffd166'); T(g, AR(L[e]) + ' ← قبل', 250, y, 22, '#cfe6ff'); T(g, 'بعد → ' + AR(R[e]), 560, y, 22, L[e] === R[e] ? '#8ee89a' : '#ff8a80'); });
    return ok ? '<b>المعادلة موزونة</b>: عدد كل نوع من الذرات متساوٍ في الطرفين (١ ، ٢ ، ١ ، ٢).' : 'لم تتزن بعد؛ لا تغيّر الأرقام السفلية في الصيغ، بل غيّر المعاملات فقط.';
  }, 800, 280),
  energy: P('energy', 'الطاقة في التفاعلات', 'قارن بين التفاعل الطارد للطاقة والماص لها.', [['تفاعل طارد للطاقة', 'طاقة النواتج أقل من طاقة المتفاعلات؛ تنطلق الطاقة (حرارة/ضوء) كالاحتراق.'], ['تفاعل ماص للطاقة', 'طاقة النواتج أعلى من طاقة المتفاعلات؛ يمتص التفاعل الطاقة كالتحلل الكهربائي للماء.']], (g, k, w, h) => {
    bg(g, w, h); const a = k ? 190 : 80, b = k ? 80 : 190; g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.moveTo(120, a); g.lineTo(300, a); g.lineTo(380, 40); g.lineTo(460, b); g.lineTo(640, b); g.stroke(); T(g, 'المتفاعلات', 210, a + 28, 18, '#cfe6ff'); T(g, 'النواتج', 550, b + 28, 18, '#cfe6ff'); arrow(g, 700, k ? 190 : 80, 700, k ? 80 : 190, k ? '#ff8a80' : '#8ee89a', 4); T(g, 'الطاقة', 60, 30, 18, '#ffd166');
  }, 800, 240),
  activation: S('activation', 'طاقة التنشيط والعامل المحفز', 'حرّك المنزلق لتقليل ارتفاع حاجز الطاقة كما يفعل المحفز.', [['إضافة المحفز (٠ بدون، ٥ كامل)', 0, 5, 0]], (g, [c], w, h) => {
    bg(g, w, h); const top = 40 + c * 22; g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.moveTo(100, 200); g.lineTo(250, 200); g.quadraticCurveTo(400, top - 80, 550, 200); g.lineTo(700, 200); g.stroke(); T(g, 'طاقة التنشيط', 400, top + 5, 18, '#ffd166'); T(g, 'المتفاعلات', 170, 230, 17, '#cfe6ff'); T(g, 'النواتج', 630, 230, 17, '#cfe6ff');
    return c ? 'يسلك التفاعل مسارًا بطاقة تنشيط <b>أقل</b> فيصبح أسرع، والمحفز لا يُستهلك.' : 'طاقة التنشيط عالية: التفاعل بطيء.';
  }, 800, 250),
};
