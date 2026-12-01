// محاكيات الوحدة الثالثة (المعادن والصخور، القوى المشكّلة للأرض) + محاكيات التجارب الاستهلالية — العلوم، الأول المتوسط
import { box, canvas, loop, html, ARX as AR } from './sims9.js';
const F = (n, d = 1) => AR((Math.round(n * 10 ** d) / 10 ** d).toFixed(d).replace(/\.0+$/, ''));
const T = (g, s, x, y, o = {}) => { g.save(); g.fillStyle = o.c || '#e6f2f5'; g.font = `${o.w || 800} ${o.s || 18}px Tajawal`; g.textAlign = o.a || 'center'; g.direction = 'rtl'; g.fillText(s, x, y); g.restore(); };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); };
const dot = (g, x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
const once = (api, k, msg) => { const s = once.s ||= new Set(); if (!s.has(k)) { s.add(k); api.award && api.award(1, msg); } };
const seg = (ui, sel, b) => ui.querySelectorAll(sel).forEach(x => x.classList.toggle('on', x === b));
const prng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;

export const SIMS_C = {
  /* ── المخدش (ص ١٤١) ── */
  streak(host, api) {
    const d = box(host, 'اختبارُ المخدَش: ذهبٌ أم «ذهبُ المغفّلين»؟', 'اسحبِ العيّنةَ على لوحِ الخدشِ الأبيض (انقرْ «احكُك»). لونُ المخدَشِ أدقُّ من لونِ المعدن.');
    const M = [['البيريت', '#d8b840', '#2e3a2a', 'أخضرُ مسودّ / بنّيٌّ مسودّ'], ['الذهب', '#e8c048', '#e0b830', 'أصفر'], ['الهيماتيت (إثراء)', '#5a5a62', '#8a3020', 'بنّيٌّ محمرّ رغمَ أنّ لونَه رمادي']];
    const ui = html(d, `<div class="seg">${M.map((m, i) => `<button data-k="${i}"${i ? '' : ' class="on"'}>${m[0]}</button>`).join('')}<button class="sb p" data-go>✍ احكُك</button></div>`); const [c, g] = canvas(d, 800, 230); const out = html(d, '<div class="out"></div>');
    let k = 0, t = -1, seen = new Set(); const marks = [];
    ui.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k) { k = +b.dataset.k; seg(ui, '[data-k]', b); } if (b.hasAttribute('data-go')) { t = 0; seen.add(k); } };
    loop(c, () => { const W = 800; g.clearRect(0, 0, W, 230); g.fillStyle = '#f3f1ea'; rr(g, 150, 130, 500, 70, 8); g.fill(); T(g, 'لوح الخدش', 400, 222, { s: 13 });
      if (t >= 0) { t = Math.min(1, t + .015); if (t < 1) marks.push([k, 600 - t * 400]); } marks.forEach(([m, x], j) => { g.fillStyle = M[m][2]; g.globalAlpha = .5; g.fillRect(x - 10, 145 + m * 16, 22, 10); }); g.globalAlpha = 1;
      const x = t >= 0 && t < 1 ? 600 - t * 400 : 640; g.fillStyle = M[k][1]; g.beginPath(); g.moveTo(x - 40, 140); g.lineTo(x - 20, 80); g.lineTo(x + 30, 70); g.lineTo(x + 45, 130); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.moveTo(x - 20, 80); g.lineTo(x + 30, 70); g.lineTo(x + 10, 100); g.fill();
      if (t >= 1) { out.innerHTML = `<b>${M[k][0]}</b>: لونُ المخدَش <b>${M[k][3]}</b>.`; if (seen.has(0) && seen.has(1)) once(api, 'str', 'ميّزتَ الذهبَ من البيريت'); } });
  },

  /* ── مقياس موهس (ص ١٤٢) ── */
  mohs(host, api) {
    const d = box(host, 'اختبرِ القساوة: مقياسُ موهس', 'اخترْ معدنًا مجهولَ القساوة، واخدشْه بالأدوات؛ الأداةُ تخدشُ المعدنَ إذا كانت أقسى منه.');
    const MIN = [['التلك', 1], ['الجبس', 2], ['الكالسيت', 3], ['الفلوريت', 4], ['الأباتيت', 5], ['الفلسبار', 6], ['الكوارتز', 7], ['التوباز', 8], ['الكورندم', 9], ['الألماس', 10]];
    const TL = [['💅 الظفر', 2.5], ['🪙 قطعة النقد', 3], ['🔩 مسمار الحديد', 4.5], ['🥛 الزجاج', 5.5], ['🗜 مبرد فولاذي', 6.5], ['⬜ لوح الخدش', 7]];
    const ORDR = [3, 6, 0, 8, 2, 5, 1, 9, 4, 7]; // ترتيبٌ مخلوطٌ للعيّنات حتى لا يدلَّ رقمُ العيّنةِ على قساوتِها
    let m = ORDR[0]; const ui = html(d, `<div><div class="seg">${ORDR.map((mi, i) => `<button data-m="${mi}"${i === 0 ? ' class="on"' : ''}>عيّنة ${AR(i + 1)}</button>`).join('')}</div><div class="seg" style="margin-top:6px">${TL.map((x, i) => `<button class="sb" data-t="${i}">${x[0]} (${F(x[1], 1)})</button>`).join('')}</div></div>`);
    const [c, g] = canvas(d, 800, 200); const out = html(d, '<div class="out">اخترْ أداةً لتخدشَ بها العيّنة.</div>'); let res = {}, solved = new Set();
    const draw = () => { const W = 800; g.clearRect(0, 0, W, 200); MIN.forEach((x, i) => { const X = 740 - i * 70; const hi = i === m && solved.has(m); g.fillStyle = hi ? '#ffcf3a' : solved.has(i) ? 'rgba(126,224,180,.35)' : 'rgba(255,255,255,.12)'; rr(g, X - 30, 120, 60, 50, 8); g.fill(); T(g, AR(x[1]), X, 152, { s: 18, c: hi ? '#222' : '#fff' }); T(g, solved.has(i) ? x[0] : '؟', X, 190, { s: 12 }); });
      Object.entries(res).forEach(([ti, ok], j) => T(g, `${TL[ti][0]}: ${ok ? '✓ خدشَها' : '✗ لم تخدشْها'}`, 780 - (j % 3) * 260, 30 + (j / 3 | 0) * 34, { s: 15, a: 'right', c: ok ? '#7ee0b4' : '#ffb4a8' })); };
    ui.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.m) { m = +b.dataset.m; res = {}; seg(ui, '[data-m]', b); out.innerHTML = 'اخترْ أداة.'; }
      if (b.dataset.t) { const ti = +b.dataset.t; res[ti] = TL[ti][1] > MIN[m][1]; const H = MIN[m][1]; const lo = Math.max(0, ...Object.entries(res).filter(([, v]) => !v).map(([k]) => TL[k][1])), hi = Math.min(99, ...Object.entries(res).filter(([, v]) => v).map(([k]) => TL[k][1]));
        out.innerHTML = `القساوةُ ${lo ? 'أكبرُ من أو تساوي ' + F(lo, 1) : ''}${lo && hi < 99 ? ' و' : ''}${hi < 99 ? 'أقلُّ من ' + F(hi, 1) : ''}` + ((hi < 99 && hi - lo <= 1.5) || (lo >= 7) || (hi <= 2.5) ? ` ⟸ يرجَّحُ أنّها <b>${MIN[m][0]} (${AR(H)})</b>` : ''); if ((hi < 99 && hi - lo <= 1.5) || lo >= 7 || hi <= 2.5) { solved.add(m); if (solved.size >= 3) once(api, 'mohs', 'حدّدتَ القساوة'); } }
      draw(); };
    draw();
  },

  /* ── سرعة التبريد وحجم البلورات (ص ١٤٧) ── */
  cooling(host, api) {
    const d = box(host, 'سرعةُ التبريدِ وحجمُ البلّورات', 'غيّرْ مكانَ تبرّدِ الصهير: على السطح (لابة) أم في الأعماق (صهارة)، وشاهدْ نموَّ البلّورات.');
    const ui = html(d, '<div class="ctl"><label>سرعة التبريد</label><input type="range" min="1" max="10" value="2"><output></output><button class="sb p" data-go>❄ ابدأ التبريد</button></div>'); const [c, g] = canvas(d, 800, 260); const out = html(d, '<div class="out"></div>'); const r = ui.querySelector('input');
    let t = -1, seeds = []; const upd = () => { r.nextElementSibling.textContent = r.value > 6 ? 'سريع (سطحي)' : r.value < 4 ? 'بطيء (جوفي)' : 'متوسط'; }; r.oninput = () => { upd(); t = -1; }; upd();
    ui.querySelector('[data-go]').onclick = () => { const v = +r.value, n = 6 + v * v * 4, rnd = prng(7 + v); seeds = Array.from({ length: n }, () => [100 + rnd() * 600, 30 + rnd() * 200, ['#e8e0d8', '#f0a8a8', '#333', '#c8c0b0'][rnd() * 4 | 0], rnd() * 3]); t = 0; };
    loop(c, () => { const W = 800, v = +r.value; g.clearRect(0, 0, W, 260); g.fillStyle = t < 0 ? '#ff7a2a' : `rgb(${255 - Math.min(1, t) * 160},${122 - Math.min(1, t) * 60},${42 + Math.min(1, t) * 40})`; rr(g, 90, 20, 620, 220, 16); g.fill();
      if (t >= 0) { t = Math.min(1, t + .004 * v); const rmax = 140 / Math.sqrt(seeds.length); g.save(); rr(g, 90, 20, 620, 220, 16); g.clip(); seeds.forEach(([x, y, cl, a]) => { g.fillStyle = cl; g.save(); g.translate(x, y); g.rotate(a); const s = rmax * t * 1.6; g.fillRect(-s, -s * .7, s * 2, s * 1.4); g.restore(); }); g.restore();
        if (t >= 1) { out.innerHTML = v > 6 ? 'تبريدٌ سريعٌ على السطح ⟸ <b>بلّوراتٌ صغيرةٌ جدًّا</b> (نسيجٌ دقيق) — صخرٌ ناريٌّ <b>سطحي</b> مثل البازلت.' : v < 4 ? 'تبريدٌ بطيءٌ في الأعماق ⟸ <b>بلّوراتٌ كبيرة</b> — صخرٌ ناريٌّ <b>جوفي</b> مثل الجرانيت.' : 'تبريدٌ متوسط ⟸ بلّوراتٌ متوسطةُ الحجم.'; once(api, 'cool', 'ربطتَ التبريدَ بحجمِ البلّورات'); } } });
  },

  /* ── الحبيبات والصخور الرسوبية الفتاتية (ص ١٤٩) ── */
  grains(host, api) {
    const d = box(host, 'حجمُ الحبيباتِ والصخرُ الرسوبيُّ الفتاتي', 'اخترْ حجمَ الحبيبات، ثم رسّبْها واضغطْها وسمّنتْها لتحصلَ على الصخر.');
    const G = [['حصى (مستديرة)', 30, 'الكونجلوميرات (الرصيص)'], ['رمل', 12, 'الحجر الرملي'], ['غرين (طمي)', 6, 'الحجر الغريني'], ['طين', 3, 'الطَّفَل (الطين الصفحي)']];
    const ui = html(d, `<div><div class="seg">${G.map((x, i) => `<button data-k="${i}"${i ? '' : ' class="on"'}>${x[0]}</button>`).join('')}</div><div class="ctl"><label>المراحل</label><input type="range" min="0" max="3" value="0"><output></output></div></div>`);
    const [c, g] = canvas(d, 800, 250); const out = html(d, '<div class="out"></div>'); const r = ui.querySelector('input'); let k = 0, seen = new Set();
    const ST = ['الترسيب', 'الدفن والتراص (الضغط)', 'التسمّن (لصق الحبيبات)', 'صخر رسوبي فتاتي'];
    const upd = () => { r.nextElementSibling.textContent = ST[r.value]; out.innerHTML = +r.value === 3 ? `حبيباتُ ${G[k][0]} ⟸ <b>${G[k][2]}</b>` : ST[r.value] + '…'; if (+r.value === 3) { seen.add(k); if (seen.size >= 3) once(api, 'gr', 'صنّفتَ الصخورَ الفتاتية'); } };
    ui.onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; k = +b.dataset.k; seg(ui, '[data-k]', b); upd(); }; r.oninput = upd; upd();
    loop(c, () => { const W = 800, s = +r.value, R = G[k][1], rnd = prng(3 + k); g.clearRect(0, 0, W, 250); const h = 200 - s * 25; g.strokeStyle = '#a9cbd6'; g.lineWidth = 3; g.strokeRect(200, 20, 400, 220);
      if (s === 0) { g.fillStyle = 'rgba(80,160,230,.25)'; g.fillRect(202, 22, 396, 216); } if (s >= 1) { g.fillStyle = '#6a5a4a'; g.fillRect(202, 22, 396, 240 - h - 22 > 0 ? 238 - h - 22 : 0); }
      g.save(); g.beginPath(); g.rect(202, 238 - h, 396, h); g.clip(); if (s >= 2) { g.fillStyle = '#b89a6a'; g.fillRect(202, 238 - h, 396, h); }
      for (let y = 238 - R; y > 238 - h - R; y -= R * 1.7 - s * R * .1) for (let x = 205 + (y % 2) * R; x < 600; x += R * 1.8) { g.fillStyle = `hsl(${30 + rnd() * 20},${30 + rnd() * 30}%,${45 + rnd() * 25}%)`; g.beginPath(); g.ellipse(x + rnd() * 3, y, R * .9, R * .75, rnd() * 3, 0, 7); g.fill(); } g.restore(); });
  },

  /* ── رحلة صخر في دورة الصخر (ص ١٥٠) ── */
  rockjourney(host, api) {
    const d = box(host, 'رحلةُ صخرٍ في دورةِ الصخر', 'أنت قطعةُ صخر! اخترِ العمليةَ التاليةَ وتتبّعْ كيف تتحوّل.');
    const N = { m: 'صهارة / لابة', i: 'صخر ناري', s: 'رسوبيات', r: 'صخر رسوبي', t: 'صخر متحوّل' };
    const E = { m: [['التبريد والتصلّب', 'i']], i: [['التجوية والتعرية', 's'], ['الحرارة والضغط', 't'], ['الانصهار', 'm']], s: [['الضغط والتسمّن', 'r']], r: [['الحرارة والضغط', 't'], ['التجوية والتعرية', 's'], ['الانصهار', 'm']], t: [['الانصهار', 'm'], ['التجوية والتعرية', 's']] };
    const P = { m: [400, 245], i: [190, 150], s: [400, 45], r: [610, 150], t: [400, 150] }; let cur = 'm', path = ['m'];
    const ui = html(d, '<div class="seg"></div>'); const [c, g] = canvas(d, 800, 280); const out = html(d, '<div class="out"></div>');
    const draw = () => { ui.innerHTML = E[cur].map(([n, to]) => `<button data-to="${to}">${n} ⟵</button>`).join('') + '<button class="sb" data-r>↺ من جديد</button>'; out.innerHTML = 'أنت الآن: <b>' + N[cur] + '</b> — المسار: ' + path.map(p => N[p]).join(' ⟵ '); if (new Set(path).size === 5) once(api, 'rj', 'أكملتَ رحلةً في دورةِ الصخر'); };
    ui.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.to) { cur = b.dataset.to; path.push(cur); } else { cur = 'm'; path = ['m']; } draw(); }; draw();
    loop(c, t => { const W = 800; g.clearRect(0, 0, W, 280); for (let i = 1; i < path.length; i++) { const [a, b] = [P[path[i - 1]], P[path[i]]]; g.strokeStyle = 'rgba(255,207,58,.5)'; g.lineWidth = 4; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
      Object.entries(P).forEach(([k, [x, y]]) => { g.fillStyle = k === cur ? '#0da9a6' : 'rgba(255,255,255,.1)'; rr(g, x - 80, y - 24, 160, 48, 14); g.fill(); T(g, N[k], x, y + 7, { s: 16 }); }); const [x, y] = P[cur]; dot(g, x + 90, y + Math.sin(t * 4) * 5, 9, '#ffcf3a'); });
  },

  /* ── أنواع الجبال (ص ١٧٢–١٧٥) ── */
  mountains(host, api) {
    const d = box(host, 'كيف تتكوّنُ الجبال؟', 'اخترْ نوعَ الجبلِ وحرّكِ المنزلقَ لتشاهدَ القوى التي تكوّنُه.');
    const K = [['مطوية', 'قوى ضغطٍ من تقاربِ صفيحتين قاريتين تطوي الطبقاتَ وتثنيها (مثل جبال الهملايا).'], ['كتل متصدّعة', 'قوى شدٍّ عند الحدودِ المتباعدة تكوّنُ صدوعًا؛ فترتفعُ كتلٌ وتهبطُ أخرى.'], ['ناهضة', 'قوةٌ من باطنِ الأرض تدفعُ القشرةَ إلى أعلى، ثم تُعرّى الطبقاتُ الرسوبية فتتكشّفُ الصخورُ تحتها.'], ['بركانية', 'تتراكمُ اللابةُ والرمادُ البركانيُّ طبقةً فوقَ طبقةٍ حولَ الفوهة.']];
    const ui = html(d, `<div><div class="seg">${K.map((x, i) => `<button data-k="${i}"${i ? '' : ' class="on"'}>${x[0]}</button>`).join('')}</div><div class="ctl"><label>الزمن الجيولوجي</label><input type="range" min="0" max="100" value="0"><output></output></div></div>`);
    const [c, g] = canvas(d, 800, 260); const out = html(d, '<div class="out"></div>'); const r = ui.querySelector('input'); let k = 0, seen = new Set();
    const upd = () => { r.nextElementSibling.textContent = AR(r.value) + '٪'; out.innerHTML = '<b>الجبال ' + (k === 1 ? 'ذات الكتل المتصدّعة' : K[k][0] === 'مطوية' ? 'المطوية' : K[k][0] === 'ناهضة' ? 'الناهضة' : 'البركانية') + '</b>: ' + K[k][1]; if (+r.value > 80) { seen.add(k); if (seen.size === 4) once(api, 'mt', 'ميّزتَ أنواعَ الجبال'); } };
    ui.onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; k = +b.dataset.k; seg(ui, '[data-k]', b); r.value = 0; upd(); }; r.oninput = upd; upd();
    const L = ['#c89a5a', '#a8784a', '#d8b87a', '#8a6a4a'];
    loop(c, () => { const W = 800, p = r.value / 100; g.clearRect(0, 0, W, 260); const arr = (x1, x2, y) => { g.strokeStyle = g.fillStyle = '#ff6a4a'; g.lineWidth = 6; g.beginPath(); g.moveTo(x1, y); g.lineTo(x2, y); g.stroke(); const s = Math.sign(x2 - x1); g.beginPath(); g.moveTo(x2, y); g.lineTo(x2 - s * 14, y - 9); g.lineTo(x2 - s * 14, y + 9); g.fill(); };
      for (let i = 0; i < 4; i++) { g.fillStyle = L[i]; g.beginPath(); for (let x = 60; x <= 740; x += 6) { const u = (x - 400) / 340; let y = 240 - i * 30;
          if (k === 0) y -= p * 120 * Math.cos(u * Math.PI * 1.5) ** 2 * (1 - Math.abs(u) * .5); if (k === 1) y -= (Math.abs(u) < .3 ? p * 90 : 0); if (k === 2) y -= p * 110 * Math.exp(-u * u * 6); if (k === 3) y -= i === 3 ? 0 : 0;
          x === 60 ? g.moveTo(x, y) : g.lineTo(x, y); } for (let x = 740; x >= 60; x -= 6) { const u = (x - 400) / 340; let y = 240 - (i - 1) * 30; if (i === 0) y = 260; else { if (k === 0) y -= p * 120 * Math.cos(u * Math.PI * 1.5) ** 2 * (1 - Math.abs(u) * .5); if (k === 1) y -= (Math.abs(u) < .3 ? p * 90 : 0); if (k === 2) y -= p * 110 * Math.exp(-u * u * 6); } g.lineTo(x, y); } g.fill(); }
      if (k === 0) { arr(20, 70 + p * 20, 180); arr(780, 730 - p * 20, 180); } if (k === 1) { arr(250, 150, 200); arr(550, 650, 200); g.strokeStyle = '#222'; g.lineWidth = 3; [298, 502].forEach(x => { g.beginPath(); g.moveTo(x, 40); g.lineTo(x, 260); g.stroke(); }); }
      if (k === 2) { g.strokeStyle = g.fillStyle = '#ff6a4a'; g.lineWidth = 6; g.beginPath(); g.moveTo(400, 258); g.lineTo(400, 230 - p * 60); g.stroke(); if (k === 2 && p > .6) { g.fillStyle = '#c05050'; g.beginPath(); g.ellipse(400, 150 - p * 20, 60, 20 * p, 0, 0, 7); g.fill(); } }
      if (k === 3) { const h = p * 170; g.fillStyle = '#4a3a3a'; g.beginPath(); g.moveTo(400 - h * 1.6, 150); g.lineTo(400 - 12, 150 - h); g.lineTo(400 + 12, 150 - h); g.lineTo(400 + h * 1.6, 150); g.fill(); g.strokeStyle = '#ff7a2a'; g.lineWidth = 6; g.beginPath(); g.moveTo(400, 260); g.lineTo(400, 150 - h); g.stroke(); if (p > .2) for (let j = 0; j < 6; j++) dot(g, 400 + Math.sin(j * 9 + performance.now() / 300) * 20, 140 - h - j * 8, 6, 'rgba(150,150,150,.6)'); } });
  },

  /* ── التوازن (ص ١٧٦–١٧٧) ── */
  isostasy(host, api) {
    const d = box(host, 'التوازنُ (الطفو) في الغلافِ الصخري', 'الكتلُ الخشبيةُ تطفو في الماءِ كما يطفو الغلافُ الصخريُّ فوق الغلافِ اللدن. زِدِ الحملَ أو أزلْه وراقب.');
    const ui = html(d, '<div class="seg"><button data-k="0" class="on">كتل بارتفاعات مختلفة</button><button data-k="1">صفيحة جليدية فوق القارة</button></div><div class="ctl"><label>الحمل / الجليد</label><input type="range" min="0" max="100" value="0"><output></output></div>');
    const wrap = d; const segUI = d.querySelector('.seg'), r = d.querySelector('input[type=range]'); const [c, g] = canvas(d, 800, 260); const out = html(d, '<div class="out"></div>'); let k = 0, yb = [0, 0, 0];
    const upd = () => { r.nextElementSibling.textContent = AR(r.value) + '٪'; out.innerHTML = k === 0 ? 'الكتلةُ الأسمكُ ترتفعُ أعلى <b>وتغوصُ أعمق</b>؛ ولذلك للجبالِ <b>جذورٌ عميقة</b>. ومع تعريةِ قمّةِ الجبلِ يقلُّ وزنُه فيرتفعُ ببطء.' : +r.value > 50 ? 'وزنُ الصفيحةِ الجليديةِ يدفعُ القشرةَ إلى أسفلَ داخلَ الستار.' : 'بعد انصهارِ الجليدِ يقلُّ الوزنُ فترتفعُ القشرةُ ببطء (ارتدادٌ تضاغطي) — وهو ما يحدثُ في أمريكا الشمالية حتى اليوم.'; if (k === 1 && +r.value === 0 && upd.wasHigh) once(api, 'iso', 'فهمتَ التوازن'); if (+r.value > 70) upd.wasHigh = 1; };
    segUI.onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; k = +b.dataset.k; seg(segUI, '[data-k]', b); r.value = k ? 100 : 0; upd(); }; r.oninput = upd; upd();
    loop(c, () => { const W = 800, p = r.value / 100; g.clearRect(0, 0, W, 260); g.fillStyle = k ? '#b0503a' : 'rgba(80,160,230,.4)'; g.fillRect(0, 120, W, 140); T(g, k ? 'الستار (الغلاف اللدن)' : 'ماء', 70, 245, { s: 14 });
      if (!k) { const H = [60, 100, 140]; H.forEach((h0, i) => { const h = h0 + (i === 2 ? p * 60 : 0), dep = h * .75; yb[i] += (dep - yb[i]) * .06; const x = 180 + i * 200; g.fillStyle = '#c89a5a'; g.fillRect(x - 60, 120 + yb[i] - h, 120, h); g.strokeStyle = '#6a4a2a'; g.strokeRect(x - 60, 120 + yb[i] - h, 120, h); }); }
      else { const dep = p * 40; yb[0] += (dep - yb[0]) * .04; g.fillStyle = '#7a6a5a'; g.fillRect(100, 90 + yb[0], 600, 60); g.fillStyle = '#e8f6ff'; g.beginPath(); g.ellipse(400, 90 + yb[0], 280, 80 * p, 0, Math.PI, 0); g.fill(); T(g, 'القشرة القارية', 400, 130 + yb[0], { s: 15 }); } });
  },

  /* ── التجوية بالتجمد (ص ١٧٩) ── */
  frost(host, api) {
    const d = box(host, 'الجليدُ يكسّرُ الصخر', 'ماءٌ في شقِّ صخرة: جمِّدْه وانصهرْه مراتٍ متتالية وراقبِ الشقّ.');
    const ui = html(d, '<div class="seg"><button class="sb p" data-f>❄ تجمّد</button><button class="sb" data-m>☀ انصهار</button><button class="sb" data-r>↺</button></div>'); const [c, g] = canvas(d, 800, 260); const out = html(d, '<div class="out">يتسرّبُ الماءُ إلى الشقّ.</div>');
    let w = 6, frozen = false, n = 0;
    ui.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.hasAttribute('data-f') && !frozen) { frozen = true; w += 6; n++; out.innerHTML = 'يتجمّدُ الماءُ <b>فيتمدّد</b> ويضغطُ على جدرانِ الشق فيتّسع. (الدورة ' + AR(n) + ')'; } if (b.hasAttribute('data-m') && frozen) { frozen = false; out.innerHTML = 'ينصهرُ الجليد، ويتسرّبُ ماءٌ أكثرُ إلى الشقِّ الأوسع.'; } if (b.hasAttribute('data-r')) { w = 6; n = 0; frozen = false; out.innerHTML = 'يتسرّبُ الماءُ إلى الشقّ.'; } if (w >= 40) { out.innerHTML = '💥 بعد دوراتٍ متكرّرةٍ من التجمّدِ والانصهار <b>انكسرتِ الصخرة</b> — تجويةٌ ميكانيكية.'; once(api, 'fr', 'شاهدتَ التجويةَ بالجليد'); } };
    loop(c, () => { const W = 800; g.clearRect(0, 0, W, 260); const br = w >= 40 ? 30 : 0; g.fillStyle = '#8a8a90';
      g.beginPath(); g.moveTo(150 - br, 240); g.lineTo(170 - br, 40); g.lineTo(400 - w / 2 - br, 40); g.lineTo(400 - 2 - br, 220); g.lineTo(400 - br, 240); g.fill();
      g.beginPath(); g.moveTo(650 + br, 240); g.lineTo(630 + br, 40); g.lineTo(400 + w / 2 + br, 40); g.lineTo(400 + 2 + br, 220); g.lineTo(400 + br, 240); g.fill();
      g.fillStyle = frozen ? '#e8f8ff' : 'rgba(80,160,230,.7)'; g.beginPath(); g.moveTo(400 - w / 2 + 2, 70); g.lineTo(400 + w / 2 - 2, 70); g.lineTo(400 + 1, 218); g.lineTo(400 - 1, 218); g.fill(); T(g, frozen ? '❄ جليد' : '💧 ماء', 400, 30, { s: 16 }); });
  },

  /* ── المناخ ونوع التجوية (ص ١٨٠–١٨١) ── */
  climatewx(host, api) {
    const d = box(host, 'المناخُ والتجوية', 'غيّرْ درجةَ الحرارةِ وكميةَ الأمطار: متى تكونُ التجويةُ الكيميائيةُ أسرع؟');
    const ui = html(d, '<div><div class="ctl"><label>درجة الحرارة</label><input type="range" min="0" max="10" value="5" data-k="t"><output></output></div><div class="ctl"><label>الأمطار</label><input type="range" min="0" max="10" value="5" data-k="w"><output></output></div></div>');
    const [c, g] = canvas(d, 800, 220); const out = html(d, '<div class="out"></div>'); const R = {}; ui.querySelectorAll('input').forEach(x => R[x.dataset.k] = x); let seen = new Set();
    const lab = v => v > 6 ? 'مرتفعة' : v < 4 ? 'منخفضة' : 'متوسطة';
    const upd = () => { const t = +R.t.value, w = +R.w.value; R.t.nextElementSibling.textContent = lab(t); R.w.nextElementSibling.textContent = lab(w); const chem = t * w, mech = (t < 4 && w > 3) ? 60 : 15 + w * 2;
      const z = t > 6 && w > 6 ? 'استوائي حارٌّ رطب' : t < 4 && w > 3 ? 'باردٌ رطب (تجمّد وانصهار)' : w < 3 ? 'صحراوي جاف' : 'معتدل'; seen.add(z);
      out.innerHTML = `المناخ: <b>${z}</b> — ${chem > 45 ? 'التجويةُ <b>الكيميائية سريعة</b>؛ فالحرارةُ والرطوبةُ تسرّعان التفاعلات' : mech >= 60 ? 'تسودُ <b>التجويةُ الميكانيكية</b> بالتجمّدِ والانصهار' : 'التجويةُ بطيئة نسبيًّا'}.`; if (seen.size >= 3) once(api, 'cw', 'ربطتَ المناخَ بالتجوية'); return [chem, mech]; };
    ui.oninput = upd; upd();
    loop(c, () => { const W = 800, [chem, mech] = upd.call ? upd() : [0, 0]; g.clearRect(0, 0, W, 220); [[chem, 'تجوية كيميائية', '#e0a040'], [mech, 'تجوية ميكانيكية', '#8fb6ff']].forEach(([v, s, cl], i) => { const y = 60 + i * 80; T(g, s, 760, y + 8, { s: 17, a: 'right' }); g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(60, y - 14, 520, 28); g.fillStyle = cl; g.fillRect(60, y - 14, 520 * Math.min(1, v / 100), 28); }); });
  },

  /* ── حركة الكتل الأرضية (ص ١٨٤) ── */
  massmove(host, api) {
    const d = box(host, 'حركةُ الكتلِ الأرضيةِ بفعلِ الجاذبية', 'غيّرْ ميلَ المنحدرِ وكميةَ الماءِ في الرسوبيات، وشاهدْ نوعَ الحركة.');
    const ui = html(d, '<div><div class="ctl"><label>ميل المنحدر</label><input type="range" min="10" max="85" value="25" data-k="a"><output></output></div><div class="ctl"><label>تشبّع بالماء</label><input type="range" min="0" max="10" value="2" data-k="w"><output></output></div></div>');
    const [c, g] = canvas(d, 800, 260); const out = html(d, '<div class="out"></div>'); const R = {}; ui.querySelectorAll('input').forEach(x => R[x.dataset.k] = x); let seen = new Set(), P = [];
    const kind = () => { const a = +R.a.value, w = +R.w.value; return a > 70 ? 3 : w >= 7 ? 2 : a > 45 ? 1 : 0; };
    const K = [['الزحف', 'حركةٌ بطيئةٌ جدًّا للرسوبياتِ نحو أسفلِ المنحدر (يسودُ مع تجمّدِ الماءِ وانصهارِه).'], ['الانزلاق الصخري', 'تنفصلُ طبقاتٌ من الصخورِ وتنزلقُ بسرعةٍ قد تزيدُ على ٢٥٠ كم/ساعة.'], ['التدفّق الطيني', 'المطرُ أو الجليدُ المنصهرُ يشبعُ الرسوبياتِ فتتدفّقُ كتلةٌ رطبةٌ إلى أسفل.'], ['السقوط', 'تتحرّرُ الصخورُ من منحدرٍ شديدٍ وتسقطُ في الهواء.']];
    const upd = () => { R.a.nextElementSibling.textContent = AR(R.a.value) + '°'; R.w.nextElementSibling.textContent = AR(R.w.value * 10) + '٪'; const k = kind(); out.innerHTML = `<b>${K[k][0]}</b>: ${K[k][1]}`; seen.add(k); P = []; if (seen.size === 4) once(api, 'mm', 'ميّزتَ أنواعَ حركةِ الكتل'); };
    ui.oninput = upd; upd();
    loop(c, t => { const W = 800, a = R.a.value * Math.PI / 180, k = kind(), x0 = 120, y0 = 30, L = 260 / Math.sin(a), x1 = x0 + Math.cos(a) * Math.min(L, 600), y1 = y0 + Math.sin(a) * Math.min(L, 600); g.clearRect(0, 0, W, 260);
      g.fillStyle = '#6a5040'; g.beginPath(); g.moveTo(0, y0); g.lineTo(x0, y0); g.lineTo(x1, Math.min(250, y1)); g.lineTo(800, 250); g.lineTo(800, 260); g.lineTo(0, 260); g.fill();
      if (P.length < 30 && Math.random() < .3) P.push({ s: 0, o: Math.random() * 20, z: 0 });
      const sp = [.0005, .012, .006, .02][k]; g.fillStyle = k === 2 ? '#5a4030' : '#9a8a7a';
      P.forEach(p => { p.s += sp * (k === 3 ? 1 + p.s * 3 : 1); if (p.s > 1) { p.s = 0; } const px = x0 + (x1 - x0) * p.s, py = y0 + (Math.min(250, y1) - y0) * p.s; dot(g, px + (k === 3 ? 30 * p.s : 0), py - 8 - p.o * .3, k === 1 || k === 3 ? 10 : 6, k === 2 ? 'rgba(90,64,48,.9)' : '#9a8a7a'); });
      if (+R.w.value) for (let i = 0; i < R.w.value * 3; i++) dot(g, (i * 97 + t * 200) % 800, (i * 53 + t * 300) % 200, 2, 'rgba(140,200,255,.6)'); });
  },

  /* ── عوامل التعرية (ص ١٨٥–١٨٧) ── */
  erosion(host, api) {
    const d = box(host, 'عواملُ التعرية: الماءُ والرياحُ والجليد', 'اخترِ العاملَ وسرعتَه: ما الحبيباتُ التي يستطيعُ حملَها؟ وما الشكلُ الذي ينحته؟');
    const A = [['💧 الماء الجاري', 'الجريانُ السطحيُّ السريعُ ينقلُ رسوبياتٍ أكبر، والأنهارُ تنحتُ <b>أودية على شكل V</b>.'], ['🌬 الرياح', 'تحملُ الحبيباتِ الناعمةَ (الغرين والرمل) وتكوّنُ <b>الكثبانَ الرملية</b>، وتسفي الصخور.'], ['🧊 الجليد', 'الجليدياتُ تجرفُ رسوبياتٍ من الطينِ إلى الجلاميد، وتنحتُ <b>أوديةً على شكلِ U</b>.']];
    const ui = html(d, `<div><div class="seg">${A.map((x, i) => `<button data-k="${i}"${i ? '' : ' class="on"'}>${x[0]}</button>`).join('')}</div><div class="ctl"><label>السرعة / الطاقة</label><input type="range" min="1" max="10" value="4"><output></output></div></div>`);
    const [c, g] = canvas(d, 800, 250); const out = html(d, '<div class="out"></div>'); const r = ui.querySelector('input'); let k = 0, seen = new Set();
    const SZ = [['طين', 2], ['غرين', 4], ['رمل', 7], ['حصى', 14], ['جلاميد', 26]];
    const cap = () => k === 2 ? 5 : k === 1 ? Math.min(3, 1 + (r.value / 4 | 0)) : Math.min(5, 1 + (r.value / 2.2 | 0));
    const upd = () => { r.nextElementSibling.textContent = r.value > 6 ? 'عالية' : r.value < 4 ? 'منخفضة' : 'متوسطة'; out.innerHTML = A[k][1] + ' يحملُ حتى: <b>' + SZ.slice(0, cap()).map(s => s[0]).join('، ') + '</b>'; seen.add(k); if (seen.size === 3) once(api, 'er', 'قارنتَ عواملَ التعرية'); };
    ui.onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; k = +b.dataset.k; seg(ui, '[data-k]', b); upd(); }; r.oninput = upd; upd();
    loop(c, t => { const W = 800; g.clearRect(0, 0, W, 250); g.fillStyle = k === 1 ? '#d8b878' : '#6a5a4a'; g.beginPath(); g.moveTo(0, 250);
      for (let x = 0; x <= 800; x += 10) { const u = (x - 400) / 200; const y = k === 0 ? 120 + Math.min(110, Math.abs(u) * 110) : k === 2 ? 230 - 110 * Math.max(0, 1 - u * u) : 200 - 40 * Math.max(0, Math.sin((x - t * 20) / 60)); g.lineTo(x, k === 1 ? y : 360 - y + (k === 0 ? 0 : 0)); } g.lineTo(800, 250); g.fill();
      if (k === 2) { g.fillStyle = 'rgba(230,245,255,.9)'; g.beginPath(); g.ellipse(400, 140, 190, 60, 0, 0, Math.PI); g.fill(); }
      const n = cap(); SZ.forEach((s, i) => { const moving = i < n; const x = moving ? (t * (k === 2 ? 20 : 120) * (1 - i * .12) + i * 150) % 800 : 120 + i * 140; const y = moving ? (k === 1 ? 120 - i * 8 + Math.sin(t * 5 + i) * 10 : 215) : 235; dot(g, x, y, s[1] / 2 + 3, moving ? '#ffcf3a' : '#8a7a6a'); T(g, s[0], x, y - s[1] / 2 - 8, { s: 12 }); }); });
  },

  /* ═══ تجارب استهلالية ═══ */
  fallpens(host, api) {
    const d = box(host, 'أيُّها يصلُ أولًا؟', 'أفلتِ القلمَ المنفردَ والقلمين المربوطين (أو ٣٠ قلمًا) من الارتفاعِ نفسِه.');
    const ui = html(d, '<div class="seg"><button data-n="2" class="on">قلم مقابل قلمين</button><button data-n="30">قلم مقابل ٣٠ قلمًا</button><button class="sb p" data-go>⬇ أفلت</button></div>'); const [c, g] = canvas(d, 800, 300); const out = html(d, '<div class="out"></div>');
    let n = 2, t = -1; ui.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.n) { n = +b.dataset.n; seg(ui, '[data-n]', b); t = -1; } if (b.hasAttribute('data-go')) t = 0; };
    loop(c, () => { const W = 800; g.clearRect(0, 0, W, 300); g.fillStyle = '#5a4a3a'; g.fillRect(0, 280, W, 20); if (t >= 0) t += 1 / 60; const y = Math.min(250, 30 + 0.5 * 9.8 * 40 * t * t);
      const pen = (x, k) => { for (let i = 0; i < Math.min(k, 6); i++) { g.fillStyle = ['#e8c040', '#3a8fe0', '#e0402a'][i % 3]; g.fillRect(x - Math.min(k, 6) * 5 + i * 10, y, 8, 30); } if (k > 6) T(g, '×' + AR(k), x, y - 6, { s: 14 }); };
      pen(270, 1); pen(530, n); T(g, 'قلم واحد', 270, 20, { s: 15 }); T(g, AR(n) + ' أقلام', 530, 20, { s: 15 });
      if (y >= 250 && t > 0) { out.innerHTML = 'وصلا <b>معًا</b> — الجاذبيةُ تُكسبُ الأجسامَ الساقطةَ من الارتفاعِ نفسِه <b>التسارعَ نفسَه</b> بغضِّ النظرِ عن كتلتِها (بإهمالِ مقاومةِ الهواء).'; once(api, 'fp', 'لاحظتَ تأثيرَ الجاذبية'); } });
  },

  halfpipe(host, api) {
    const d = box(host, 'كرةٌ في مسارٍ نصفِ دائري', 'حدّدْ نقطةَ الإفلات، ثم أفلتِ الكرة: إلى أيِّ ارتفاعٍ تصل؟ وأين تكونُ سرعتُها أكبر؟');
    const ui = html(d, '<div class="ctl"><label>نقطة الإفلات</label><input type="range" min="10" max="85" value="30"><output></output><button class="sb p" data-go>▶ أفلت</button></div>'); const [c, g] = canvas(d, 800, 300); const out = html(d, '<div class="out"></div>'); const r = ui.querySelector('input');
    let th = 0, w = 0, on = false, tried = new Set(); const R0 = 220, cx = 400, cy = 50;
    r.oninput = () => { r.nextElementSibling.textContent = r.value > 60 ? 'قرب الحافة' : r.value < 35 ? 'قرب القاع' : 'متوسطة'; on = false; th = -r.value * Math.PI / 180; w = 0; }; r.oninput();
    ui.querySelector('[data-go]').onclick = () => { r.oninput(); on = true; tried.add(+r.value > 60 ? 2 : +r.value < 35 ? 0 : 1); if (tried.has(0) && tried.has(2)) once(api, 'hp', 'جرّبتَ نصفَ الأنبوب'); };
    loop(c, () => { const W = 800; if (on) for (let i = 0; i < 4; i++) { w += -Math.sin(th) * .0025; w *= .9995; th += w; } g.clearRect(0, 0, W, 300);
      g.strokeStyle = '#c9d0d8'; g.lineWidth = 10; g.beginPath(); g.arc(cx, cy, R0, Math.PI * .02, Math.PI * .98); g.stroke(); const x = cx + Math.sin(th) * R0 * .93, y = cy + Math.cos(th) * R0 * .93; dot(g, x, y, 13, '#3a8fe0');
      const v = Math.abs(w) * 40; g.fillStyle = '#1b3a48'; g.fillRect(40, 270, 200, 12); g.fillStyle = '#ffcf3a'; g.fillRect(40, 270, Math.min(200, v * 200), 12); T(g, 'السرعة', 140, 262, { s: 13 });
      out.innerHTML = 'تصلُ الكرةُ تقريبًا إلى <b>الارتفاعِ نفسِه</b> على الجانبِ الآخر، وتكونُ سرعتُها <b>أكبرَ ما يمكن في القاع</b>؛ وكلّما أُفلتتْ من نقطةٍ أعلى كانت سرعتُها في القاعِ أكبر.'; });
  },

  coins(host, api) {
    const d = box(host, 'صنّفِ القطعَ النقدية', 'اخترِ الخاصيةَ التي تصنّفُ بها، ثم شاهدِ المجموعاتِ والجدولَ التكراري.');
    const C = [[1, 'ريال', 26, '#d8c070'], [1, 'ريال', 26, '#d8c070'], [.5, 'نصف ريال', 23, '#c8c8c8'], [.5, 'نصف ريال', 23, '#c8c8c8'], [.5, 'نصف ريال', 23, '#c8c8c8'], [.25, '٢٥ هللة', 20, '#c8c8c8'], [.25, '٢٥ هللة', 20, '#c8c8c8'], [.1, '١٠ هللات', 18, '#c8c8c8'], [.1, '١٠ هللات', 18, '#c8c8c8'], [.05, '٥ هللات', 16, '#d0a060'], [2, 'ريالان', 28, '#c8b060']];
    const ui = html(d, '<div class="seg"><button data-k="2" class="on">الحجم</button><button data-k="3">اللون</button><button data-k="1">القيمة</button></div>'); const [c, g] = canvas(d, 800, 260); const tb = html(d, '<div class="kv"></div>'); let k = 2, seen = new Set([2]);
    ui.onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; k = +b.dataset.k; seg(ui, '[data-k]', b); seen.add(k); if (seen.size === 3) once(api, 'coin', 'صنّفتَ حسبَ خواصَّ مختلفة'); };
    loop(c, () => { const W = 800; g.clearRect(0, 0, W, 260); const key = x => k === 2 ? (x[2] >= 25 ? 'كبيرة' : x[2] >= 20 ? 'متوسطة' : 'صغيرة') : k === 3 ? (x[3] === '#c8c8c8' ? 'فضّية' : 'ذهبية / نحاسية') : x[1]; const grp = {}; C.forEach(x => (grp[key(x)] ||= []).push(x)); const keys = Object.keys(grp);
      keys.forEach((kk, i) => { const X = 760 - i * (720 / keys.length) - 40; T(g, kk, X, 30, { s: 15 }); grp[kk].forEach((x, j) => { dot(g, X, 60 + j * 36, x[2] * .7, x[3]); g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = 2; g.beginPath(); g.arc(X, 60 + j * 36, x[2] * .55, 0, 7); g.stroke(); }); });
      tb.innerHTML = keys.map(kk => `<div><b>${AR(grp[kk].length)}</b>${kk}</div>`).join(''); });
    html(d, '<p class="hint">القطعُ النقديةُ هنا رسومٌ توضيحية (إثراء)، والمطلوبُ في التجربة هو طريقةُ التصنيف.</p>');
  },

  airglass(host, api) {
    const d = box(host, 'هل الكأسُ الفارغةُ فارغةٌ فعلًا؟', 'ادفعِ الكأسَ المقلوبةَ (وفيها ورقةُ نشاف) في الماءِ ببطء، ثم اسحبْها وافحصِ الورقة.');
    const ui = html(d, '<div class="ctl"><label>عمق الكأس</label><input type="range" min="0" max="100" value="0"><output></output></div>'); const [c, g] = canvas(d, 800, 300); const out = html(d, '<div class="out"></div>'); const r = ui.querySelector('input'); let deep = false;
    r.oninput = () => { const p = r.value / 100; r.nextElementSibling.textContent = AR(r.value) + '٪'; if (p > .8) deep = true; out.innerHTML = p > .05 ? 'الماءُ لا يملأُ الكأس: <b>الهواءُ يشغلُ حيّزًا</b> داخلَها، ويُضغطُ قليلًا كلّما تعمّقتْ.' : deep ? 'أخرجتَ الكأس: <b>الورقةُ جافّة</b>! الكأسُ كانت مملوءةً بالهواء، والهواءُ مادةٌ لها كتلةٌ وتشغلُ حيّزًا.' : 'اسحبِ المنزلقَ لتدفعَ الكأس.'; if (deep && p < .05) once(api, 'ag', 'اكتشفتَ أنّ الهواءَ مادة'); }; r.oninput();
    loop(c, () => { const W = 800, p = r.value / 100; g.clearRect(0, 0, W, 300); g.fillStyle = 'rgba(80,160,230,.4)'; g.fillRect(200, 110, 400, 180); g.strokeStyle = '#a9cbd6'; g.lineWidth = 3; g.strokeRect(200, 40, 400, 250);
      const top = 20 + p * 150, H = 110, wl = Math.max(top, 110), air = H * (1 - p * .12); g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(350, top, 100, H); if (top + air < top + H && top + H > 110) { g.fillStyle = 'rgba(80,160,230,.55)'; g.fillRect(352, Math.max(110, top + air), 96, top + H - Math.max(110, top + air)); }
      g.strokeStyle = '#e8f4f8'; g.lineWidth = 3; g.beginPath(); g.moveTo(350, top + H); g.lineTo(350, top); g.lineTo(450, top); g.lineTo(450, top + H); g.stroke(); g.fillStyle = '#f4f0e0'; g.fillRect(380, top + 3, 40, 26); T(g, 'هواء', 400, top + 60, { s: 14, c: '#cfe6ee' }); });
  },

  rocklens(host, api) {
    const d = box(host, 'انظرْ إلى الصخرِ بالعدسة المكبّرة', 'حرّكِ العدسةَ فوق الصخر (اسحبْ أو المسْ) وصفْ ما تراه.');
    const [c, g] = canvas(d, 800, 300); const out = html(d, '<div class="out">حرّكِ العدسة…</div>'); const rnd = prng(11), Q = [];
    for (let i = 0; i < 420; i++) Q.push([rnd() * 800, rnd() * 300, rnd() * 10 + 4, rnd() < .4 ? 0 : rnd() < .6 ? 1 : 2, rnd() * 3]);
    const COL = ['#e8e6e0', '#e8a8a0', '#2a2a2a'], NM = ['قطعٌ زجاجيةٌ شفافة (كوارتز)', 'قطعٌ وردية (فلسبار)', 'بقعٌ سوداءُ لامعة (مايكا)']; let lx = 400, ly = 150, seen = new Set();
    const mv = e => { const b = c.getBoundingClientRect(), p = e.touches ? e.touches[0] : e; lx = (p.clientX - b.left) / b.width * 800; ly = (p.clientY - b.top) / b.height * 300; let best = null, bd = 1e9; Q.forEach(q => { const dd = (q[0] - lx) ** 2 + (q[1] - ly) ** 2; if (dd < bd) { bd = dd; best = q; } }); if (best) { seen.add(best[3]); out.innerHTML = 'تحت العدسة: <b>' + NM[best[3]] + '</b>' + (seen.size === 3 ? ' — الصخرُ مكوّنٌ من <b>بلّوراتِ معادنَ مختلفةٍ متداخلة</b>.' : ''); if (seen.size === 3) once(api, 'rl', 'وصفتَ الصخر'); } };
    c.addEventListener('pointermove', mv); c.addEventListener('pointerdown', mv); c.style.touchAction = 'none';
    const paint = (sc, ox, oy) => { Q.forEach(([x, y, s, k, a]) => { g.save(); g.translate(ox + (x - ox) * sc, oy + (y - oy) * sc); g.rotate(a); g.fillStyle = COL[k]; g.fillRect(-s * sc / 2, -s * sc / 3, s * sc, s * sc * .66); if (k === 2) { g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(-s * sc / 4, -s * sc / 4, s * sc / 3, 2); } g.restore(); }); };
    loop(c, t => { g.clearRect(0, 0, 800, 300); g.fillStyle = '#b8a8a0'; g.fillRect(0, 0, 800, 300); paint(1, 0, 0); g.save(); g.beginPath(); g.arc(lx, ly, 80, 0, 7); g.clip(); g.fillStyle = '#b8a8a0'; g.fillRect(lx - 80, ly - 80, 160, 160); paint(3, lx, ly); g.fillStyle = `rgba(255,255,255,${.15 + .1 * Math.sin(t * 3)})`; g.fillRect(lx - 60, ly - 60, 30, 8); g.restore(); g.strokeStyle = '#333'; g.lineWidth = 10; g.beginPath(); g.arc(lx, ly, 82, 0, 7); g.stroke(); g.lineWidth = 16; g.beginPath(); g.moveTo(lx + 60, ly + 60); g.lineTo(lx + 120, ly + 120); g.stroke(); });
  },

  earthclay(host, api) {
    const d = box(host, 'نموذجُ باطنِ الأرضِ من الطين', 'أضفِ الطبقاتِ بالترتيبِ الصحيح من المركزِ إلى السطح، ثم اقطعِ النموذجَ نصفين.');
    const Ls = [['اللب الداخلي', '#f5d04a', 40], ['اللب الخارجي', '#f08a2a', 80], ['الستار', '#c0442a', 140], ['القشرة', '#6a8a4a', 150]];
    const ui = html(d, `<div class="seg">${Ls.map((l, i) => `<button data-k="${i}">${l[0]}</button>`).sort(() => .5 - Math.random()).join('')}<button class="sb p" data-cut>🔪 اقطع النموذج</button><button class="sb" data-r>↺</button></div>`);
    const [c, g] = canvas(d, 800, 320); const out = html(d, '<div class="out">ابدأ بالطبقةِ التي في المركز.</div>'); let n = 0, cut = false;
    ui.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.hasAttribute('data-r')) { n = 0; cut = false; out.innerHTML = 'ابدأ بالطبقةِ التي في المركز.'; return; } if (b.hasAttribute('data-cut')) { if (n === 4) { cut = true; out.innerHTML = 'يظهرُ المقطعُ أربعَ طبقاتٍ متداخلة: <b>اللبُّ الداخلي</b> في المركز، ثم <b>اللبُّ الخارجي</b>، ثم <b>الستار</b> (أسمكُها)، ثم <b>القشرة</b> الرقيقةُ جدًّا.'; once(api, 'ec', 'بنيتَ نموذجَ باطنِ الأرض'); } else out.innerHTML = 'أكملِ الطبقاتِ الأربعَ أولًا.'; return; }
      const k = +b.dataset.k; if (k === n) { n++; out.innerHTML = '✅ أضفتَ <b>' + Ls[k][0] + '</b>' + (n < 4 ? '؛ ما الطبقةُ التالية؟' : '؛ اكتملَ النموذج — اقطعْه الآن.'); } else out.innerHTML = '<span class="no">✗ ليست هذه الطبقةَ التالية من المركز.</span>'; };
    loop(c, t => { g.clearRect(0, 0, 800, 320); const cx = 400, cy = 160; if (!n) { T(g, '؟', cx, cy + 10, { s: 40, c: '#5a7a88' }); return; }
      if (!cut) { const R = Ls[n - 1][2]; const gr = g.createRadialGradient(cx - R * .4, cy - R * .4, 5, cx, cy, R); gr.addColorStop(0, '#fff8'); gr.addColorStop(.2, Ls[n - 1][1]); gr.addColorStop(1, '#0006'); g.fillStyle = Ls[n - 1][1]; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill(); g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill(); }
      else { for (let i = 3; i >= 0; i--) { g.fillStyle = Ls[i][1]; g.beginPath(); g.arc(cx, cy, Ls[i][2], Math.PI * .5, Math.PI * 1.5); g.fill(); } g.fillStyle = '#6a8a4a'; g.beginPath(); g.arc(cx + 20, cy, 150, -Math.PI / 2, Math.PI / 2); g.fill(); for (let i = 3; i >= 0; i--) { const y = cy - Ls[i][2] + (i ? (Ls[i][2] - Ls[i - 1][2]) / 2 : Ls[0][2]); T(g, Ls[i][0], 160, y + 5, { s: 15, a: 'right' }); g.strokeStyle = '#fff6'; g.beginPath(); g.moveTo(170, y); g.lineTo(cx - 10, y); g.stroke(); } } });
  },
};
