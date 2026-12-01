// محاكيات الوحدة الأولى (طبيعة العلم، الحركة والقوى والآلات البسيطة) — العلوم، الأول المتوسط
import { box, canvas, loop, html, ARX as AR } from './sims9.js';
const F = (n, d = 1) => AR((Math.round(n * 10 ** d) / 10 ** d).toFixed(d).replace(/\.0+$/, ''));
const T = (g, s, x, y, o = {}) => { g.save(); g.fillStyle = o.c || '#e6f2f5'; g.font = `${o.w || 800} ${o.s || 18}px Tajawal`; g.textAlign = o.a || 'center'; g.direction = 'rtl'; g.fillText(s, x, y); g.restore(); };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); };
const arrow = (g, x1, y1, x2, y2, c, w = 5) => { g.save(); g.strokeStyle = g.fillStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); const a = Math.atan2(y2 - y1, x2 - x1); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - 16 * Math.cos(a - .45), y2 - 16 * Math.sin(a - .45)); g.lineTo(x2 - 16 * Math.cos(a + .45), y2 - 16 * Math.sin(a + .45)); g.closePath(); g.fill(); g.restore(); };
const once = (api, k, msg) => { const s = once.s ||= new Set(); if (!s.has(k)) { s.add(k); api.award && api.award(1, msg); } };

export const SIMS_A = {
  /* ── الصندوق الغامض (ص ٢٢–٢٥) ── */
  mbox(host, api) {
    const d = box(host, 'استقصاء الصندوق الغامض', 'اجمعْ ملاحظاتِك بالهزِّ والوزنِ والإمالة، ثم قارنْ بصندوقِ التجربةِ الذي فيه دبّاسة — هل تدعمُ النتائجُ الفرضية؟');
    const ui = html(d, '<div class="seg"><button data-a="shake">🔊 هُزَّ</button><button data-a="tilt">↘ أمِلْ</button><button data-a="weigh">⚖ زِنْ</button><button data-a="cmp">📦 صندوقُ التجربة (دبّاسة)</button></div>');
    const [c, g] = canvas(d, 800, 260); const out = html(d, '<div class="out">ابدأ بجمعِ الملاحظات…</div>');
    const tbl = html(d, '<table style="width:100%;margin-top:8px;border-collapse:collapse;font-size:14px;color:#dbeaf0"><tr><th style="text-align:right">السؤال</th><th>الصندوق الأصلي</th><th>صندوق التجربة</th></tr><tr><td>هل يتدحرج أم ينزلق؟</td><td data-r="0">—</td><td data-s="0">—</td></tr><tr><td>هل يصدر صوتًا؟</td><td data-r="1">—</td><td data-s="1">—</td></tr><tr><td>هل الكتلة موزّعة بانتظام؟</td><td data-r="2">—</td><td data-s="2">—</td></tr><tr><td>ما كتلة الصندوق؟</td><td data-r="3">—</td><td data-s="3">—</td></tr></table>');
    const R = ['ينزلق ويبدو منبسطًا', 'صوت يماثل أصوات الفلزات', 'لا، الجسم لا يملأ الصندوق كله', '٢٧٠ جم'], S = ['ينزلق ويبدو منبسطًا', 'صوت مكتوم', 'لا، كتلة الدبّاسة غير موزّعة بانتظام', '٤١٠ جم'];
    let act = '', t0 = 0, seen = new Set();
    ui.onclick = e => { const b = e.target.closest('button'); if (!b) return; act = b.dataset.a; t0 = performance.now(); ui.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
      const i = { tilt: 0, shake: 1, weigh: 3 }[act];
      if (i != null) { tbl.querySelector(`[data-r="${i}"]`).textContent = R[i]; if (act === 'tilt') tbl.querySelector('[data-r="2"]').textContent = R[2]; seen.add(act); }
      if (act === 'cmp') { S.forEach((v, k) => tbl.querySelector(`[data-s="${k}"]`).textContent = v); seen.add('cmp'); }
      out.innerHTML = act === 'cmp' ? 'صندوقُ التجربةِ أثقل (٤١٠ جم مقابل ٢٧٠ جم) وصوتُه مكتوم ⟸ <b>الفرضيةُ لم تُدعَم</b>؛ نستدلُّ أنّ الجسمَ في الصندوقِ الأصليِّ <b>ليس دبّاسة</b>.' : act === 'weigh' ? 'الميزان: <b>٢٧٠ جم</b>.' : act === 'shake' ? 'نسمعُ <b>رنينَ موادَّ فلزية</b> — هذه <b>ملاحظة</b>.' : 'الجسمُ <b>ينزلقُ</b> داخلَ الصندوقِ ولا يتدحرج.';
      if (seen.size >= 4) once(api, 'mbox', 'أكملتَ الاستقصاء'); };
    loop(c, () => { const W = 800, H = 260, t = (performance.now() - t0) / 1000; g.clearRect(0, 0, W, H);
      const sh = act === 'shake' && t < 1.2 ? Math.sin(t * 40) * 10 : 0, tl = act === 'tilt' ? Math.min(t, .6) * .5 : 0;
      const draw = (x, lab, w) => { g.save(); g.translate(x + sh, 150); g.rotate(tl); const gr = g.createLinearGradient(-110, -70, 110, 70); gr.addColorStop(0, '#7ec8f0'); gr.addColorStop(1, '#3b8fc8'); g.fillStyle = gr; rr(g, -110, -70, 220, 140, 10); g.fill(); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(-110, -14, 220, 12); g.fillRect(-20, -70, 12, 140); g.restore(); T(g, lab, x, 250, { s: 16, c: '#a9cbd6' }); if (w) T(g, w, x, 42, { s: 22, c: '#ffcf3a' }); };
      draw(act === 'cmp' ? 230 : 400, 'الصندوق الأصلي', act === 'weigh' || act === 'cmp' ? '٢٧٠ جم' : '');
      if (act === 'cmp') draw(570, 'صندوق التجربة (دبّاسة)', '٤١٠ جم');
      if (act === 'shake' && t < 1.4) for (let k = 0; k < 3; k++) { g.strokeStyle = `rgba(255,207,58,${1 - t / 1.4})`; g.lineWidth = 3; g.beginPath(); g.arc(400, 150, 140 + k * 22 + t * 40, -.5, .5); g.stroke(); } });
  },

  /* ── سباق ومتغيرات (ص ٢٦–٢٧) ── */
  racevars(host, api) {
    const d = box(host, 'سباقٌ عادل؟ المتغيرات والثوابت', 'اجعلْ أطوالَ المساراتِ متساويةً (ثابتًا)، ثم أطلقِ السباقَ وقِسِ الزمن (متغيّرٌ تابع).');
    const ui = html(d, '<div class="seg"><button data-m="0" class="on">مسارات ١٠٢ / ٩٨ / ١٠٠ م</button><button data-m="1">كل المسارات ١٠٠ م</button><button class="sb p" data-go>🏁 انطلق</button></div>');
    const [c, g] = canvas(d, 800, 250); const out = html(d, '<div class="out">اخترْ أطوالَ المسارات ثم انطلق.</div>');
    const sp = [9.6, 9.2, 9.9], L0 = [102, 98, 100]; let fair = 0, t0 = 0, run = false;
    ui.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.m != null) { fair = +b.dataset.m; ui.querySelectorAll('[data-m]').forEach(x => x.classList.toggle('on', x === b)); run = false; out.innerHTML = 'اخترْ ثم انطلق.'; } else { run = true; t0 = performance.now(); } };
    loop(c, () => { const W = 800, H = 250; g.clearRect(0, 0, W, H); const L = fair ? [100, 100, 100] : L0; const t = run ? (performance.now() - t0) / 1000 * 4 : 0; let done = 0, res = [];
      for (let i = 0; i < 3; i++) { const y = 45 + i * 70; g.fillStyle = '#b5543a'; g.fillRect(60, y - 22, 680 * L[i] / 102, 44); g.strokeStyle = '#fff'; g.setLineDash([8, 6]); g.beginPath(); g.moveTo(60, y + 22); g.lineTo(740, y + 22); g.stroke(); g.setLineDash([]);
        const tt = L[i] / sp[i], p = Math.min(1, t / tt); if (p >= 1) { done++; res.push(tt); } const x = 60 + 680 * L[i] / 102 * p; g.fillStyle = ['#ffcf3a', '#7ee0b4', '#8fb6ff'][i]; g.beginPath(); g.arc(x, y, 14, 0, 7); g.fill();
        g.fillStyle = '#fff'; g.fillRect(60 + 680 * L[i] / 102 - 3, y - 22, 6, 44); T(g, AR(L[i]) + ' م', 30, y + 6, { s: 15 }); if (p >= 1) T(g, F(tt, 2) + ' ث', 60 + 680 * L[i] / 102 + 34, y + 6, { s: 15, c: '#ffcf3a' }); }
      if (run && done === 3) { run = false; out.innerHTML = fair ? '✅ المسافةُ ثابتة؛ فالفرقُ في الزمنِ يعودُ إلى قدرةِ المتسابقين فقط: <b>مقارنةٌ عادلة</b>. المتغيّرُ المستقل: المتسابق، والتابع: الزمن، والثابت: طولُ المسار.' : '⚠ المساراتُ مختلفةُ الطول؛ لا نستطيعُ تحديدَ الأسرعِ بعدل؛ <b>طولُ المسارِ يجبُ أن يكونَ ثابتًا</b>.'; if (fair) once(api, 'race', 'صمّمتَ تجربةً مضبوطة'); } });
  },

  /* ── أنواع النماذج (ص ٢٨–٢٩) ── */
  modeltypes(host, api) {
    const d = box(host, 'ما نوعُ النموذج؟', 'المسْ كلَّ بطاقةٍ ثم اخترْ نوعَها: مادي أم حاسوبي أم فكري.');
    const Q = [['🌍 مجسّمُ الكرةِ الأرضية', 0], ['🖥️ خريطةُ الطقسِ على الحاسوب', 1], ['🧮 معادلةُ أينشتاين للمادةِ والطاقة', 2], ['🧫 مجسّمُ الخليةِ من البلاستيك', 0], ['💻 محاكاةُ حركةِ الصفائحِ الأرضية', 1], ['💭 فكرةٌ تصفُ كيف يعملُ شيءٌ في الطبيعة', 2]];
    const N = ['مادي', 'حاسوبي', 'فكري']; let i = 0, sc = 0;
    const card = html(d, '<div class="out" style="font-size:20px;text-align:center;padding:18px"></div>'); const ui = html(d, `<div class="seg" style="justify-content:center">${N.map((n, k) => `<button data-k="${k}">${n}</button>`).join('')}</div>`); const out = html(d, '<div class="out"></div>');
    const show = () => { card.textContent = Q[i][0]; out.innerHTML = 'السؤال ' + AR(i + 1) + ' من ' + AR(Q.length) + ' · صحيح: ' + AR(sc); };
    ui.onclick = e => { const b = e.target.closest('button'); if (!b || i >= Q.length) return; const ok = +b.dataset.k === Q[i][1]; if (ok) sc++; out.innerHTML = (ok ? '<span class="ok">✅ صحيح</span>' : '<span class="no">✗ الصحيح: ' + N[Q[i][1]] + '</span>'); i++; setTimeout(() => { if (i < Q.length) show(); else { card.textContent = '🏆 النتيجة: ' + AR(sc) + ' / ' + AR(Q.length); if (sc >= 5) once(api, 'mt', 'صنّفتَ النماذج'); } }, 700); };
    show();
  },

  /* ── نموذجا النظام الشمسي (ص ٣٠–٣١) ── */
  solarmodel(host, api) {
    const d = box(host, 'نموذجان للنظامِ الشمسي', 'بدّلْ بين النموذجِ القديم (الأرضُ في المركز) والنموذجِ الجديد (الشمسُ في المركز).');
    const ui = html(d, '<div class="seg"><button data-k="0" class="on">النموذج القديم</button><button data-k="1">النموذج الجديد</button></div>'); const [c, g] = canvas(d, 800, 320); const out = html(d, '<div class="out"></div>');
    let k = 0; const msg = ['في النموذجِ القديمِ ظهرتِ <b>الأرضُ في المركز</b> بينما تدورُ بقيةُ الأجرامِ حولَها (الشكل ١٢-أ).', 'مع تزايدِ الملاحظاتِ وتحسّنِ دقّتِها ظهرتِ <b>الشمسُ في المركز</b>، والأرضُ تدورُ حولَها مثلَ بقيةِ الكواكب، وللكواكبِ أقمار (الشكل ١٢-ب).'];
    ui.onclick = e => { const b = e.target.closest('button'); if (!b) return; k = +b.dataset.k; ui.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); out.innerHTML = msg[k]; if (k) once(api, 'sol', 'قارنتَ بين النموذجين'); };
    out.innerHTML = msg[0];
    loop(c, t => { const W = 800, H = 320, cx = 400, cy = 160; g.clearRect(0, 0, W, H);
      for (let i = 0; i < 60; i++) { g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect((i * 137) % W, (i * 71) % H, 2, 2); }
      const orb = (r) => { g.strokeStyle = 'rgba(143,227,224,.25)'; g.beginPath(); g.ellipse(cx, cy, r, r * .38, 0, 0, 7); g.stroke(); };
      const body = (r, a, rad, col, lab) => { const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * .38; g.fillStyle = col; g.beginPath(); g.arc(x, y, rad, 0, 7); g.fill(); if (lab) T(g, lab, x, y - rad - 6, { s: 13 }); return [x, y]; };
      if (!k) { [70, 120, 175, 235, 290].forEach(orb); g.fillStyle = '#3a8fd8'; g.beginPath(); g.arc(cx, cy, 20, 0, 7); g.fill(); T(g, 'الأرض', cx, cy + 40, { s: 15 }); body(70, t * 1.2, 7, '#ccc', 'القمر'); body(175, t * .5, 18, '#ffcf3a', 'الشمس'); body(120, t * .8, 6, '#e0a070'); body(235, t * .35, 8, '#d0663a'); body(290, t * .25, 10, '#d9b070'); }
      else { [80, 130, 190, 260].forEach(orb); const gr = g.createRadialGradient(cx, cy, 2, cx, cy, 30); gr.addColorStop(0, '#fff6b0'); gr.addColorStop(1, '#ff9a1a'); g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, 28, 0, 7); g.fill(); T(g, 'الشمس', cx, cy + 48, { s: 15 });
        body(80, t * 1.1, 6, '#bbb'); body(130, t * .8, 8, '#e0b080'); const [ex, ey] = body(190, t * .6, 10, '#3a8fd8', 'الأرض'); g.fillStyle = '#ddd'; g.beginPath(); g.arc(ex + Math.cos(t * 3) * 20, ey + Math.sin(t * 3) * 8, 4, 0, 7); g.fill(); body(260, t * .4, 9, '#d0663a', 'المريخ'); } });
  },

  /* ── الجدول التكراري (ص ٣٣) ── */
  tally(host, api) {
    const d = box(host, 'اجمعْ بياناتٍ محدّدة: الجدولُ التكراري', 'سجّلْ تفضيلاتِ عيّنةٍ من زملائك بالنقر، وشاهدِ العلاماتِ والتكرارَ يتكوّنان كما في الجدول ٢.');
    const ui = html(d, '<div class="seg"><button data-k="0">+ لحم الغنم</button><button data-k="1">+ الدجاج</button><button class="sb" data-book>بيانات الكتاب (٣٧ / ٢٨)</button><button class="sb" data-r>↺ تصفير</button></div>'); const [c, g] = canvas(d, 800, 230); const out = html(d, '<div class="out"></div>');
    let n = [0, 0];
    const draw = () => { const W = 800; g.clearRect(0, 0, W, 230); ['لحم الغنم', 'الدجاج'].forEach((nm, i) => { const y = 60 + i * 95; T(g, nm, 720, y + 8, { s: 18 }); let x = 640;
        for (let k = 0; k < n[i]; k++) { const grp = Math.floor(k / 5), r = k % 5, bx = 600 - grp * 48 - (grp > 9 ? 0 : 0); const row = Math.floor(grp / 10), gx = 640 - (grp % 10) * 50, gy = y - 18 + row * 30; g.strokeStyle = '#ffcf3a'; g.lineWidth = 3; g.beginPath(); if (r < 4) { g.moveTo(gx - r * 9, gy); g.lineTo(gx - r * 9, gy + 24); } else { g.moveTo(gx + 4, gy + 4); g.lineTo(gx - 32, gy + 20); } g.stroke(); }
        T(g, AR(n[i]), 40, y + 8, { s: 26, c: '#8fe3e0' }); });
      out.innerHTML = 'العيّنة: <b>' + AR(n[0] + n[1]) + '</b> شخصًا · ' + (n[0] + n[1] ? (n[0] > n[1] ? 'الأكثرُ تفضيلًا: <b>لحم الغنم</b>' : n[1] > n[0] ? 'الأكثرُ تفضيلًا: <b>الدجاج</b>' : 'متساويان') : 'ابدأ التسجيل') + ' — البياناتُ المحدّدةُ تجعلُ العبارةَ موثوقةً وقابلةً للتصديق.'; };
    ui.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k != null) n[+b.dataset.k]++; if (b.hasAttribute('data-book')) n = [37, 28]; if (b.hasAttribute('data-r')) n = [0, 0]; draw(); if (n[0] + n[1] >= 10) once(api, 'tally', 'سجّلتَ بياناتٍ محدّدة'); };
    draw();
  },

  /* ── تقويم الاستنتاج (ص ٣٤) ── */
  conclude(host, api) {
    const d = box(host, 'قوّمِ الاستنتاج: لماذا تأخّرَ الدوام؟', 'استنتاجُ زميلِك: «عاصفةٌ رملية». اجمعْ شواهدَ وراقبْ أيُّ التفسيراتِ يبقى محتملًا.');
    const E = [['🌤 أنظرُ من النافذة: الجوُّ صحوٌ والسماءُ صافية', [0]], ['🌫 خبرٌ عن ضبابٍ كثيفٍ قربَ طريقِ المدرسة', []], ['🏫 رسالةٌ عن صيانةٍ في أحدِ مباني المدرسة', []]];
    const H = ['عاصفة رملية', 'ضباب حول المدرسة', 'عطل في أحد المباني'], alive = [1, 1, 1];
    const ui = html(d, `<div style="display:grid;gap:6px">${E.map((e, i) => `<button class="sb" data-e="${i}" style="text-align:right">${e[0]}</button>`).join('')}</div>`); const list = html(d, '<div class="kv"></div>'); const out = html(d, '<div class="out"></div>');
    const draw = () => { list.innerHTML = H.map((h, i) => `<div style="opacity:${alive[i] ? 1 : .4}"><b>${alive[i] ? '❓' : '✗'}</b>${h}</div>`).join(''); };
    ui.onclick = e => { const b = e.target.closest('[data-e]'); if (!b) return; const i = +b.dataset.e; b.disabled = true; E[i][1].forEach(k => alive[k] = 0);
      out.innerHTML = i === 0 ? 'الشواهدُ لا تؤيّدُ العاصفة ⟸ <b>استبعدْها</b>. لكن هل انتهى التقويم؟ لا؛ ابحثْ عن أسبابٍ أخرى.' : i === 1 ? 'الضبابُ <b>تفسيرٌ محتمل</b> يحتاجُ تحقّقًا.' : 'العطلُ <b>تفسيرٌ محتملٌ آخر</b>. تبقى مصداقيةُ أيِّ استنتاجٍ موضعَ شكٍّ حتى تُستبعَدَ التفسيراتُ الأخرى.';
      draw(); if (ui.querySelectorAll('[disabled]').length === 3) once(api, 'concl', 'قوّمتَ الاستنتاج'); };
    draw();
  },

  /* ── تقويم الإعلان (ص ٣٤–٣٥) ── */
  adcheck(host, api) {
    const d = box(host, 'افحصِ الإعلانَ قبل الشراء', 'لكلِّ عبارةٍ في الإعلان: هل هي ادّعاءٌ يحتاجُ إلى دليل؟ ومن أين نأخذُ الدليل؟');
    const C = [['«أوّلُ حلٍّ نهائيٍّ لمشاكلِ الشعر»', 'ادّعاءٌ مبالغٌ فيه بلا بيانات'], ['«طبيعي ١٠٠٪»', 'يحتاجُ تحليلًا لمكوّناتِه من مختبرٍ مستقل'], ['«تمَّ البحثُ على ٢٠٠ شخص… نسبةُ النجاح ٨٣٪»', 'بياناتٌ — لكن من أجرى البحث؟ مختبرُ الشركةِ أم مختبرٌ مستقل؟'], ['«يعملُ على إيقافِ التساقطِ نهائيًّا ١٠٠٪»', 'ادّعاءٌ مطلقٌ يتعارضُ مع نسبةِ ٨٣٪ المذكورة!']];
    const ui = html(d, `<div style="display:grid;gap:6px">${C.map((c, i) => `<button class="sb" data-i="${i}" style="text-align:right">${c[0]}</button>`).join('')}</div>`); const out = html(d, '<div class="out">انقرْ أيَّ عبارة.</div>');
    const seen = new Set(); ui.onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; const i = +b.dataset.i; seen.add(i); b.classList.add('p'); out.innerHTML = '🔎 ' + C[i][1] + (seen.size === C.length ? '<br><b>الخلاصة:</b> اطلبْ نتائجَ من مختبرٍ مستقلٍّ موثوقٍ قبل أن تنفقَ أموالَك.' : ''); if (seen.size === C.length) once(api, 'ad', 'قوّمتَ إعلانًا'); };
  },

  /* ── السرعة المتوسطة (ص ٤٦–٤٧) ── */
  avgspeed(host, api) {
    const d = box(host, 'رحلةُ الدراجة: السرعةُ المتوسطةُ واللحظية', 'حدّدِ المسافةَ والزمن، وشغّلِ الرحلة؛ لاحظْ أنّ عدّادَ السرعةِ (اللحظية) يتغيّرُ بينما المتوسطةُ = المسافةُ ÷ الزمن.');
    const ui = html(d, '<div><div class="ctl"><label>المسافة (كم)</label><input type="range" min="1" max="20" value="9" data-k="d"><output></output></div><div class="ctl"><label>الزمن (دقيقة)</label><input type="range" min="10" max="120" step="5" value="30" data-k="t"><output></output></div><button class="sb p" data-go>▶ ابدأ الرحلة</button></div>');
    const [c, g] = canvas(d, 800, 220); const kv = html(d, '<div class="kv"></div>'); const R = {}; ui.querySelectorAll('input').forEach(r => R[r.dataset.k] = r);
    let run = false, t0 = 0; const upd = () => { ui.querySelector('[data-k="d"]+output').textContent = AR(R.d.value) + ' كم'; ui.querySelector('[data-k="t"]+output').textContent = AR(R.t.value) + ' د'; };
    ui.oninput = () => { upd(); run = false; }; ui.querySelector('[data-go]').onclick = () => { run = true; t0 = performance.now(); }; upd();
    loop(c, () => { const W = 800, H = 220, Dk = +R.d.value, Tm = +R.t.value / 60, avg = Dk / Tm; g.clearRect(0, 0, W, H); const p = run ? Math.min(1, (performance.now() - t0) / 5000) : 0; const prof = s => 1 + .45 * Math.sin(s * 9) + .25 * Math.sin(s * 23);
      g.fillStyle = '#2a4a5a'; g.fillRect(40, 150, 720, 14); for (let x = 40; x < 760; x += 40) { g.fillStyle = '#ffcf3a'; g.fillRect(x, 155, 20, 4); }
      const x = 760 - 720 * p; T(g, '🚲', x, 145, { s: 44 }); T(g, '🏠 بيتُ صديقِك', 60, 120, { s: 16, a: 'left' }); T(g, 'البيت 🏡', 740, 120, { s: 16, a: 'right' });
      const inst = run && p < 1 ? avg * prof(p) : 0; if (run && p >= 1) { run = false; once(api, 'avg', 'حسبتَ السرعةَ المتوسطة'); }
      kv.innerHTML = `<div><b>${F(Dk * p, 1)} كم</b>المسافة المقطوعة</div><div><b>${F(inst, 0)} كم/س</b>السرعة اللحظية (العدّاد)</div><div><b>${F(avg, 1)} كم/س</b>السرعة المتوسطة = ${AR(Dk)} ÷ ${F(Tm, 2)}</div>`; });
  },

  /* ── التسارع ومنحنى السرعة–الزمن (ص ٤٨–٥٠) ── */
  accel(host, api) {
    const d = box(host, 'التسارع: عربةُ مدينةِ الألعاب', 'شغّلِ العربة: تنزلُ (أ) ثم تسيرُ أفقيًّا (ب) ثم تصعد (ج). راقبْ منحنى السرعة–الزمن والتسارع.');
    const ui = html(d, '<div class="ctl"><label>السرعة الابتدائية</label><input type="range" min="0" max="20" value="8" data-k="v1"><output></output><label>النهائية</label><input type="range" min="0" max="30" value="18" data-k="v2"><output></output><label>الزمن (ث)</label><input type="range" min="1" max="10" value="5" data-k="t"><output></output></div>');
    const [c, g] = canvas(d, 800, 300); const out = html(d, '<div class="out"></div>'); const R = {}; ui.querySelectorAll('input').forEach(r => R[r.dataset.k] = r);
    const upd = () => { ui.querySelectorAll('input').forEach(r => r.nextElementSibling.textContent = AR(r.value) + (r.dataset.k === 't' ? ' ث' : ' م/ث')); const a = (R.v2.value - R.v1.value) / R.t.value; out.innerHTML = `ت = (ع₂ − ع₁) ÷ ز = (${AR(R.v2.value)} − ${AR(R.v1.value)}) ÷ ${AR(R.t.value)} = <b>${F(a, 2)} م/ث²</b> — ${a > 0 ? 'السرعةُ تزداد: التسارعُ في اتجاهِ الحركة' : a < 0 ? 'السرعةُ تتناقص: التسارعُ عكسَ اتجاهِ الحركة' : 'السرعةُ ثابتة: التسارعُ صفر'}`; if (+R.v1.value === 8 && +R.v2.value === 18 && +R.t.value === 5) once(api, 'acc', 'حللتَ مثالَ المتزلّج'); };
    ui.oninput = upd; upd();
    loop(c, t => { const W = 800, H = 300; g.clearRect(0, 0, W, H); const P = (t % 9) / 9;
      g.strokeStyle = '#8fb6c2'; g.lineWidth = 6; g.beginPath(); g.moveTo(20, 40); g.lineTo(140, 150); g.lineTo(260, 150); g.lineTo(380, 40); g.stroke();
      const pos = P < 1 / 3 ? [20 + 120 * P * 3, 40 + 110 * P * 3] : P < 2 / 3 ? [140 + 120 * (P - 1 / 3) * 3, 150] : [260 + 120 * (P - 2 / 3) * 3, 150 - 110 * (P - 2 / 3) * 3];
      g.fillStyle = '#e0402a'; rr(g, pos[0] - 16, pos[1] - 22, 32, 18, 4); g.fill();
      const gx = 440, gy = 260, gw = 330, gh = 200; g.strokeStyle = '#a9cbd6'; g.lineWidth = 2; g.beginPath(); g.moveTo(gx, gy - gh); g.lineTo(gx, gy); g.lineTo(gx + gw, gy); g.stroke(); T(g, 'السرعة', gx - 4, gy - gh - 8, { s: 14 }); T(g, 'الزمن', gx + gw, gy + 22, { s: 14 });
      const pts = [[0, 0], [1 / 3, 1], [2 / 3, 1], [1, 0]], cols = ['#3a6fd8', '#2eaf5a', '#c03aa8'];
      for (let i = 0; i < 3; i++) { g.strokeStyle = cols[i]; g.lineWidth = 4; g.beginPath(); g.moveTo(gx + pts[i][0] * gw, gy - pts[i][1] * gh * .8); g.lineTo(gx + pts[i + 1][0] * gw, gy - pts[i + 1][1] * gh * .8); g.stroke(); T(g, ['أ', 'ب', 'ج'][i], gx + (pts[i][0] + pts[i + 1][0]) / 2 * gw, gy - (pts[i][1] + pts[i + 1][1]) / 2 * gh * .8 - 12, { s: 16, c: cols[i] }); }
      const vy = P < 1 / 3 ? P * 3 : P < 2 / 3 ? 1 : 1 - (P - 2 / 3) * 3; g.fillStyle = '#ffcf3a'; g.beginPath(); g.arc(gx + P * gw, gy - vy * gh * .8, 7, 0, 7); g.fill(); });
  },

  /* ── القوة المحصلة (ص ٥٢–٥٣) ── */
  netforce(host, api) {
    const d = box(host, 'اجمعِ القوى: ما القوةُ المحصلة؟', 'غيّرِ القوتين وراقبِ المحصلةَ وحركةَ الصندوق.');
    const ui = html(d, '<div><div class="ctl"><label>قوة نحو اليمين (نيوتن)</label><input type="range" min="0" max="12" value="9" data-k="r"><output></output></div><div class="ctl"><label>قوة نحو اليسار (نيوتن)</label><input type="range" min="0" max="12" value="5" data-k="l"><output></output></div></div>');
    const [c, g] = canvas(d, 800, 220); const out = html(d, '<div class="out"></div>'); const R = {}; ui.querySelectorAll('input').forEach(r => R[r.dataset.k] = r); let x = 400, v = 0;
    const upd = () => { ui.querySelectorAll('input').forEach(r => r.nextElementSibling.textContent = AR(r.value) + ' نيوتن'); const n = R.r.value - R.l.value; out.innerHTML = n === 0 ? 'القوتان متساويتان ومتعاكستان ⟸ <b>المحصلةُ صفر</b>: قوى متزنة، لا تتغيّرُ حركةُ الصندوق.' : `المحصلة = ${AR(Math.max(R.r.value, R.l.value))} − ${AR(Math.min(R.r.value, R.l.value))} = <b>${AR(Math.abs(n))} نيوتن نحو ${n > 0 ? 'اليمين' : 'اليسار'}</b> (اتجاه القوة الكبرى): قوى غيرُ متزنة.`; if (+R.r.value === 9 && +R.l.value === 5) once(api, 'net', 'حسبتَ القوةَ المحصلة'); };
    ui.oninput = () => { upd(); x = 400; v = 0; }; upd();
    loop(c, () => { const W = 800, H = 220, n = R.r.value - R.l.value; v += n * .02; v *= .98; x += v; if (x < 120 || x > 680) { x = 400; v = 0; } g.clearRect(0, 0, W, H); g.fillStyle = '#2a4a5a'; g.fillRect(0, 160, W, 8);
      g.fillStyle = '#e8963a'; rr(g, x - 45, 75, 90, 85, 6); g.fill(); g.fillStyle = 'rgba(0,0,0,.15)'; g.fillRect(x - 45, 75, 90, 12);
      if (+R.r.value) arrow(g, x + 50, 105, x + 50 + R.r.value * 18, 105, '#3a8fe0', 7); if (+R.l.value) arrow(g, x - 50, 130, x - 50 - R.l.value * 18, 130, '#e0402a', 7);
      if (n) arrow(g, 400, 40, 400 + n * 22, 40, '#a050d8', 8); T(g, n ? 'القوة المحصلة' : 'المحصلة = صفر', 400, 28, { s: 14, c: '#d9b8ff' }); });
  },

  /* ── الاحتكاك والقصور الذاتي (ص ٥٤–٥٥) ── */
  friction(host, api) {
    const d = box(host, 'ادفعِ الصندوق: الاحتكاكُ والقصورُ الذاتي', 'اخترِ السطحَ وكتلةَ الصندوق، ثم ادفعْه بالقوةِ نفسِها، ولاحظِ المسافةَ قبل أن يتوقّف.');
    const ui = html(d, '<div><div class="seg"><button data-s="0" class="on">جليد</button><button data-s="1">طاولة ملساء</button><button data-s="2">سجّادة خشنة</button></div><div class="ctl"><label>الكتلة (كجم)</label><input type="range" min="1" max="10" value="2"><output></output><button class="sb p" data-go>👉 ادفع</button></div></div>');
    const [c, g] = canvas(d, 800, 200); const out = html(d, '<div class="out"></div>'); const mu = [.03, .15, .45], nm = ['الجليد', 'الطاولة الملساء', 'السجادة الخشنة'], col = ['#bfe6ff', '#c8a070', '#8a4a4a'];
    let s = 0, x = 80, v = 0, m = 2, tried = new Set(); const r = ui.querySelector('input'); const upd = () => { r.nextElementSibling.textContent = AR(r.value) + ' كجم'; m = +r.value; }; r.oninput = upd; upd();
    ui.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.s) { s = +b.dataset.s; ui.querySelectorAll('[data-s]').forEach(z => z.classList.toggle('on', z === b)); x = 80; v = 0; } if (b.hasAttribute('data-go')) { x = 80; v = 14 / m; tried.add(s); } };
    loop(c, () => { const W = 800; g.clearRect(0, 0, W, 200); g.fillStyle = col[s]; g.fillRect(0, 140, W, 30); if (v > 0) { v = Math.max(0, v - mu[s] * .35); x += v; if (x > 740) { x = 740; v = 0; } if (v === 0) { out.innerHTML = `توقّفَ الصندوقُ على ${nm[s]} بعد <b>${AR(Math.round((x - 80) / 6))} سم</b>. الاحتكاكُ يؤثّرُ دائمًا <b>عكسَ اتجاهِ الحركة</b>؛ وكلّما زادتِ الخشونةُ زادَ الاحتكاك، وكلّما زادتِ الكتلةُ زادَ القصورُ الذاتي فصعبَ تحريكُه.`; if (tried.size === 3) once(api, 'fr', 'قارنتَ الاحتكاك'); } }
      const sz = 40 + m * 5; g.fillStyle = '#2f6fb0'; rr(g, x - sz / 2, 140 - sz, sz, sz, 5); g.fill(); T(g, AR(m) + ' كجم', x, 140 - sz / 2 + 6, { s: 14 }); if (v > 0) arrow(g, x - sz / 2 - 6, 120, x - sz / 2 - 60, 120, '#ffcf3a', 4); if (v > 0) T(g, 'الاحتكاك', x - sz / 2 - 34, 108, { s: 13, c: '#ffcf3a' }); });
  },

  /* ── القانون الثاني لنيوتن (ص ٥٦–٥٧) ── */
  newton2(host, api) {
    const d = box(host, 'القانونُ الثاني لنيوتن: ت = ق ÷ ك', 'غيّرِ القوةَ والكتلةَ وشاهدْ تسارعَ العربة.');
    const ui = html(d, '<div><div class="ctl"><label>القوة المحصلة (نيوتن)</label><input type="range" min="0" max="100" value="40" data-k="f"><output></output></div><div class="ctl"><label>الكتلة (كجم)</label><input type="range" min="0.5" max="80" step="0.5" value="20" data-k="m"><output></output></div><button class="sb p" data-go>▶ أطلقْ</button></div>');
    const [c, g] = canvas(d, 800, 190); const out = html(d, '<div class="out"></div>'); const R = {}; ui.querySelectorAll('input').forEach(r => R[r.dataset.k] = r); let x = 60, v = 0, on = false;
    const upd = () => { R.f.nextElementSibling.textContent = AR(R.f.value) + ' نيوتن'; R.m.nextElementSibling.textContent = F(+R.m.value, 1) + ' كجم'; const a = R.f.value / R.m.value; out.innerHTML = `ت = ${AR(R.f.value)} ÷ ${F(+R.m.value, 1)} = <b>${F(a, 2)} م/ث²</b>`; if (+R.f.value === 40 && +R.m.value === 20) once(api, 'n2', 'طبّقتَ القانونَ الثاني'); };
    ui.oninput = () => { upd(); x = 60; v = 0; on = false; }; ui.querySelector('[data-go]').onclick = () => { x = 60; v = 0; on = true; }; upd();
    loop(c, () => { const W = 800, a = R.f.value / R.m.value; if (on) { v += a * .02; x += v; if (x > 720) on = false; } g.clearRect(0, 0, W, 190); g.fillStyle = '#2a4a5a'; g.fillRect(0, 150, W, 8);
      const sz = 40 + Math.min(70, R.m.value * .9); g.fillStyle = '#c9d0d8'; rr(g, x, 140 - sz, sz * 1.3, sz, 6); g.fill(); g.fillStyle = '#222'; g.beginPath(); g.arc(x + 12, 146, 9, 0, 7); g.arc(x + sz * 1.3 - 12, 146, 9, 0, 7); g.fill(); if (+R.f.value) arrow(g, x - 70, 140 - sz / 2, x - 6, 140 - sz / 2, '#e0402a', 6); });
  },

  /* ── النابض (ص ٦٠) ── */
  spring(host, api) {
    const d = box(host, 'قوى الشدِّ في النابض', 'اسحبْ أو اضغطْ بالمنزلق: لاحظِ التغيّرَ في الطول (ل) والطاقةَ الكامنةَ المرونيةَ المختزنة.');
    const ui = html(d, '<div class="ctl"><label>القوة المؤثّرة</label><input type="range" min="-10" max="10" value="0"><output></output></div>'); const [c, g] = canvas(d, 800, 200); const out = html(d, '<div class="out"></div>'); const r = ui.querySelector('input');
    const upd = () => { const f = +r.value; r.nextElementSibling.textContent = AR(Math.abs(f)) + ' نيوتن'; out.innerHTML = f === 0 ? 'الحالة (أ): لا توجدُ أيُّ قوةٍ مؤثّرةٍ في النابض — النابضُ متزن.' : f > 0 ? `الحالة (ب): شدٌّ نحو اليمين ⟸ <b>استطالة</b> ل = ${AR(f * 6)} مم؛ وقوةُ النابضِ مساويةٌ للقوةِ المؤثّرةِ ومعاكسةٌ لها.` : `الحالة (ج): ضغطٌ نحو اليسار ⟸ <b>انضغاط</b> ل = ${AR(-f * 6)} مم.`; if (Math.abs(f) >= 8) once(api, 'spr', 'جرّبتَ النابض'); };
    r.oninput = upd; upd();
    loop(c, () => { const W = 800, f = +r.value, L = 360 + f * 18; g.clearRect(0, 0, W, 200); g.fillStyle = '#5a6a74'; g.fillRect(60, 30, 20, 140); g.strokeStyle = '#ffcf3a'; g.lineWidth = 4; g.beginPath(); g.moveTo(80, 100); const n = 14; for (let i = 0; i <= n; i++) g.lineTo(80 + L * i / n, 100 + (i % 2 ? -26 : 26) * (i && i < n ? 1 : 0)); g.stroke();
      g.fillStyle = '#e0b090'; g.beginPath(); g.arc(80 + L + 18, 100, 18, 0, 7); g.fill(); if (f) arrow(g, 80 + L + 40, 60, 80 + L + 40 + f * 9, 60, '#e0402a', 5);
      const E = f * f; g.fillStyle = '#1b3a48'; g.fillRect(560, 170, 200, 14); g.fillStyle = '#7ee0b4'; g.fillRect(560, 170, 2 * E, 14); T(g, 'الطاقة الكامنة المرونية', 660, 162, { s: 13 }); });
  },

  /* ── الشغل (ص ٦٢–٦٣) ── */
  work(host, api) {
    const d = box(host, 'هل بذلتَ شغلًا؟ ش = ق × ف', 'اخترِ الموقف، وحدّدِ القوةَ والمسافة.');
    const ui = html(d, '<div><div class="seg"><button data-k="0" class="on">رفع الصندوق إلى أعلى</button><button data-k="1">حمله والمشي أفقيًّا</button><button data-k="2">دفع جدار لا يتحرّك</button></div><div class="ctl"><label>القوة (نيوتن)</label><input type="range" min="0" max="600" step="10" value="500" data-k="f"><output></output><label>المسافة (م)</label><input type="range" min="0" max="10" step="0.5" value="2" data-k="d"><output></output></div></div>');
    const [c, g] = canvas(d, 800, 200); const out = html(d, '<div class="out"></div>'); const R = {}; ui.querySelectorAll('input').forEach(r => R[r.dataset.k] = r); let k = 0, seen = new Set();
    const upd = () => { R.f.nextElementSibling.textContent = AR(R.f.value) + ' نيوتن'; R.d.nextElementSibling.textContent = F(+R.d.value, 1) + ' م'; const W = k === 0 ? R.f.value * R.d.value : 0;
      out.innerHTML = k === 0 ? `القوةُ إلى أعلى والحركةُ إلى أعلى ⟸ ش = ${AR(R.f.value)} × ${F(+R.d.value, 1)} = <b>${AR(W)} جول</b>` : k === 1 ? 'القوةُ (الذراعان) إلى أعلى والحركةُ أفقية ⟸ <b>لا تبذلُ الذراعان شغلًا</b> على الصندوق (ش = صفر).' : 'الجدارُ لم يتحرّك (ف = صفر) ⟸ <b>ش = صفر جول</b>، رغمَ شعورِك بالتعب.'; seen.add(k); if (seen.size === 3) once(api, 'work', 'ميّزتَ الشغلَ العلمي'); };
    ui.onclick = e => { const b = e.target.closest('[data-k]'); if (b && b.tagName === 'BUTTON') { k = +b.dataset.k; ui.querySelectorAll('button[data-k]').forEach(z => z.classList.toggle('on', z === b)); upd(); } }; ui.oninput = upd; upd();
    loop(c, t => { const W = 800; g.clearRect(0, 0, W, 200); g.fillStyle = '#2a4a5a'; g.fillRect(0, 170, W, 8); const p = (Math.sin(t * 1.5) + 1) / 2;
      if (k === 0) { const y = 150 - p * 80; g.fillStyle = '#e8eef2'; rr(g, 370, y - 50, 60, 50, 4); g.fill(); arrow(g, 400, y + 10, 400, y - 80, '#3a6fd8', 6); T(g, 'اتجاه القوة = اتجاه الحركة', 560, 60, { s: 15 }); }
      else if (k === 1) { const x = 200 + p * 400; g.fillStyle = '#e8eef2'; rr(g, x - 30, 80, 60, 50, 4); g.fill(); arrow(g, x, 140, x, 70, '#3a6fd8', 6); arrow(g, x + 40, 160, x + 110, 160, '#e0402a', 6); T(g, 'القوة ↑  الحركة ←', 400, 40, { s: 15 }); }
      else { g.fillStyle = '#8a7a6a'; g.fillRect(500, 30, 60, 140); arrow(g, 380, 100, 495, 100, '#3a6fd8', 6); T(g, 'لا حركة', 420, 60, { s: 15 }); } });
  },

  /* ── المستوى المائل (ص ٦٧) ── */
  incline(host, api) {
    const d = box(host, 'المستوى المائل: قوةٌ أقلُّ لمسافةٍ أطول', 'ارتفاعُ الشاحنة ١ م ووزنُ العربة ١٢٠٠ نيوتن. غيّرْ طولَ السطحِ المائل.');
    const ui = html(d, '<div class="ctl"><label>طول السطح المائل (م)</label><input type="range" min="1" max="6" step="0.5" value="3"><output></output></div>'); const [c, g] = canvas(d, 800, 240); const kv = html(d, '<div class="kv"></div>'); const r = ui.querySelector('input');
    const upd = () => { const L = +r.value, ma = L / 1, Fe = 1200 / ma; r.nextElementSibling.textContent = F(L, 1) + ' م'; kv.innerHTML = `<div><b>${F(ma, 1)}</b>الفائدة الآلية = الطول ÷ الارتفاع</div><div><b>${AR(Math.round(Fe))} نيوتن</b>القوة اللازمة تقريبًا</div><div><b>${AR(1200)} جول</b>الشغل (ثابت تقريبًا)</div>`; if (L >= 5) once(api, 'inc', 'جرّبتَ المستوى المائل'); };
    r.oninput = upd; upd();
    loop(c, t => { const W = 800, L = +r.value, px = 110 * L, h = 110; g.clearRect(0, 0, W, 240); g.fillStyle = '#2a4a5a'; g.fillRect(0, 200, W, 8); g.fillStyle = '#c0392b'; g.fillRect(700, 200 - h, 100, h); T(g, '🚚', 750, 200 - h - 6, { s: 34 });
      const x0 = 700 - Math.sqrt(Math.max(1, px * px - h * h)); g.strokeStyle = '#c9d0d8'; g.lineWidth = 8; g.beginPath(); g.moveTo(x0, 200); g.lineTo(700, 200 - h); g.stroke();
      const p = (t % 4) / 4, cx = x0 + (700 - x0) * p, cy = 200 - h * p; T(g, '🛒', cx, cy - 4, { s: 30 }); T(g, '١ م', 690, 200 - h / 2, { s: 15, a: 'right' }); });
  },
};
