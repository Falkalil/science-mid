// محاكيات «التجربة الاستهلالية» لفصول العلوم – الثاني المتوسط
// كلُّ محاكاة: HTML (بطاقة) + init(h) حيث h = { $, $$, award, loop, canvasFit, AR }
const card = (t, body) => `<div class="card dark"><h3>${t} <span class="tag lab">تفاعلي</span></h3>${body}</div>`;
const cv = (id, h = 260) => `<canvas id="${id}" height="${h}" class="mt" style="width:100%;display:block;border-radius:12px;background:#0a2230;touch-action:none"></canvas>`;
export const SXH = {
  cookie: card('محاكاة: استخرج الزبيب دون أن تتلف الكعكة', `<p class="small" style="color:#a9cbd6;margin:0 0 8px">اختر الأداة ثم انقر على الكعكة. الأداة الدقيقة أبطأ لكنها لا تتلف الكعكة!</p><div class="row"><div class="seg" id="ckT"><button class="on" data-t="0">🪥 فرشاة وملقط دقيق</button><button data-t="1">🥄 ملعقة كبيرة</button></div><button class="btn ghost sm" id="ckR">كعكة جديدة</button></div>${cv('ckCv', 280)}<div class="small mt" id="ckOut" style="color:#dbeaf0"></div>`),
  cube: card('محاكاة: المسحوق أم المكعب؟', `<div class="row"><button class="btn teal sm" id="cbGo">ضع الحساء وحرّك ١٠ ثوانٍ</button><button class="btn ghost sm" id="cbR">إعادة</button></div>${cv('cbCv', 250)}<div class="small mt" id="cbOut" style="color:#dbeaf0">الكأس (أ): مسحوق · الكأس (ب): مكعب له الكتلة نفسها.</div>`),
  freeze: card('محاكاة: سجّل درجة حرارة السائل كل ٣٠ ثانية', `<div class="row"><button class="btn teal sm" id="fzGo">▶ ابدأ التبريد</button><button class="btn ghost sm" id="fzR">إعادة</button></div>${cv('fzCv', 260)}<div class="small mt" id="fzOut" style="color:#dbeaf0">سائل مجهول في أنبوب داخل حمام بارد.</div>`),
  ramp: card('محاكاة: ارتفاع المسار والمسافة', `<div class="ctl"><label>ارتفاع المسار</label><input type="range" id="rpH" min="2" max="12" value="5"><output id="rpHo"></output></div><div class="row"><div class="seg" id="rpM"><button class="on" data-m="1">كرة زجاجية</button><button data-m="2">كرة أثقل</button></div><button class="btn teal sm" id="rpGo">أطلق الكرة</button></div>${cv('rpCv', 240)}<div class="small mt" id="rpOut" style="color:#dbeaf0"></div>`),
  roads: card('محاكاة: شبكة الطرق والأوعية الدموية', `<p class="small" style="color:#a9cbd6;margin:0 0 8px">القلب نقطة الانطلاق. أرسل الشاحنات (خلايا الدم) إلى الأحياء، ثم أغلق طريقًا (انسداد شريان) ولاحظ ما يحدث.</p><div class="row"><button class="btn teal sm" id="rdGo">🚚 أرسل الإمدادات</button><button class="btn ghost sm" id="rdBlock">🚧 أغلق طريقًا / افتحه</button></div>${cv('rdCv', 260)}<div class="small mt" id="rdOut" style="color:#dbeaf0"></div>`),
  breathrate: card('محاكاة: عدّاد معدل التنفس', `<div class="row"><div class="seg" id="brM"><button class="on" data-m="0">راحة</button><button data-m="1">بعد نشاط رياضي</button></div><button class="btn teal sm" id="brGo">⏱ عُدّ ١٥ ثانية</button></div>${cv('brCv', 220)}<div class="small mt" id="brOut" style="color:#dbeaf0">اضغط «عُدّ» وراقب الصدر يرتفع وينخفض.</div>`),
};
export const SXI = {
  cookie({ $, $$, award, loop, canvasFit, AR }) {
    let tool = 0, R = [], dmg = 0, got = 0, crumbs = [];
    const reset = () => { R = Array.from({ length: 7 }, (_, i) => ({ a: i / 7 * 6.28 + Math.random() * .5, r: .25 + Math.random() * .6, dig: 0, out: 0, nut: i % 3 === 0 })); dmg = 0; got = 0; crumbs = []; $('#ckOut').textContent = 'استخرج ٧ قطع (زبيب ومكسرات).'; };
    reset(); $('#ckR').onclick = reset;
    $$('#ckT button').forEach(b => b.onclick = () => { tool = +b.dataset.t; $$('#ckT button').forEach(x => x.classList.toggle('on', x === b)); });
    const c = $('#ckCv'); let geo = null;
    c.addEventListener('pointerdown', e => { if (!geo) return; const r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      const it = R.find(q => !q.out && Math.hypot(geo.cx + Math.cos(q.a) * q.r * geo.R - x, geo.cy + Math.sin(q.a) * q.r * geo.R * .55 - y) < 22);
      if (tool === 1) { dmg += 1; for (let k = 0; k < 6; k++) crumbs.push([x + (Math.random() - .5) * 40, y + (Math.random() - .5) * 20]); if (it) { it.out = 1; got++; } }
      else if (it) { it.dig += .34; if (it.dig >= 1) { it.out = 1; got++; } }
      $('#ckOut').innerHTML = `استخرجتَ <b>${AR(got)}</b> من ٧ · تلف الكعكة: <b>${AR(Math.min(100, dmg * 12))}٪</b>` + (got === 7 ? (dmg < 2 ? ' — ممتاز! هكذا يعمل علماء الآثار: ببطء وعناية.' : ' — استخرجتها، لكنّ الأدوات الكبيرة أتلفت الكعكة كما تتلف المواقعَ الأثرية.') : '');
      if (got === 7 && dmg < 2) award('simx', 10); });
    loop(c, () => { const { ctx: g, w, h } = canvasFit(c); g.clearRect(0, 0, w, h); const cx = w / 2, cy = h / 2 + 10, Rr = Math.min(w * .38, 190); geo = { cx, cy, R: Rr };
      g.fillStyle = '#e8e2d6'; g.beginPath(); g.ellipse(cx, cy + 18, Rr * 1.12, Rr * .62, 0, 0, 7); g.fill();
      const gr = g.createRadialGradient(cx - 30, cy - 20, 10, cx, cy, Rr); gr.addColorStop(0, '#e0b070'); gr.addColorStop(1, '#a8712f'); g.fillStyle = gr; g.beginPath(); g.ellipse(cx, cy, Rr, Rr * .55, 0, 0, 7); g.fill();
      for (let k = 0; k < 60; k++) { g.fillStyle = 'rgba(120,80,30,.35)'; g.beginPath(); g.arc(cx + Math.cos(k * 2.4) * Rr * (k % 10) / 10, cy + Math.sin(k * 2.4) * Rr * .55 * (k % 10) / 10, 2, 0, 7); g.fill(); }
      crumbs.forEach(([x, y]) => { g.fillStyle = '#7a4f1e'; g.fillRect(x, y, 5, 4); });
      R.forEach(q => { const x = cx + Math.cos(q.a) * q.r * Rr, y = cy + Math.sin(q.a) * q.r * Rr * .55; if (q.out) return; g.fillStyle = q.nut ? '#c89a5a' : '#4a2040'; g.beginPath(); g.ellipse(x, y, 12, 8, q.a, 0, 7); g.fill(); if (q.dig) { g.strokeStyle = '#ffe36a'; g.lineWidth = 3; g.beginPath(); g.arc(x, y, 16, 0, q.dig * 6.28); g.stroke(); } });
      g.fillStyle = '#fff'; g.font = '700 13px Tajawal'; g.textAlign = 'right'; g.fillText('القطع المستخرجة: ' + AR(got), w - 12, 20); });
  },
  cube({ $, award, loop, canvasFit, AR }) {
    let t = -1;
    $('#cbGo').onclick = () => { t = 0; }; $('#cbR').onclick = () => { t = -1; $('#cbOut').textContent = 'الكأس (أ): مسحوق · الكأس (ب): مكعب له الكتلة نفسها.'; };
    const c = $('#cbCv');
    loop(c, dt => { const { ctx: g, w, h } = canvasFit(c); g.clearRect(0, 0, w, h); if (t >= 0 && t < 10) { t += dt * 2; if (t >= 10) { $('#cbOut').innerHTML = 'بعد ١٠ ثوانٍ: لون الكأس (أ) أغمق ولم يبقَ في قعرها إلا القليل، بينما بقي معظم المكعب في الكأس (ب). المسحوق جسيماته صغيرة مساحة سطحها المعرّضة للماء أكبر ← يذوب أسرع.'; award('simx', 10); } }
      const f = Math.max(0, Math.min(1, t / 10)); [[w * .28, 'أ: مسحوق', .92], [w * .72, 'ب: مكعب', .22]].forEach(([x, lab, k], i) => {
        g.strokeStyle = '#cfe'; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 80, 40); g.lineTo(x - 72, h - 30); g.lineTo(x + 72, h - 30); g.lineTo(x + 80, 40); g.stroke();
        g.fillStyle = `rgba(${180 + 40 * f * k},${150 - 30 * f * k},${60},${.15 + .6 * f * k})`; g.fillRect(x - 75, 80, 150, h - 112);
        const left = 1 - f * k; g.fillStyle = '#c98a2a'; if (i === 0) { for (let j = 0; j < 30 * left; j++) { g.beginPath(); g.arc(x - 60 + (j * 13) % 120, h - 36 - (j % 3) * 3, 3, 0, 7); g.fill(); } } else { const s = 40 * Math.sqrt(left); g.fillRect(x - s / 2, h - 32 - s, s, s); }
        g.fillStyle = '#fff'; g.font = '800 15px Tajawal'; g.textAlign = 'center'; g.fillText(lab, x, 28); });
      g.fillStyle = '#8fe3e0'; g.font = '800 14px Tajawal'; g.textAlign = 'center'; g.fillText('الزمن: ' + AR(Math.max(0, Math.round(t))) + ' ث', w / 2, h - 8); });
  },
  freeze({ $, award, loop, canvasFit, AR }) {
    let t = -1, pts = [];
    const T = s => s < 120 ? 40 - s * .25 : s < 300 ? 10 : 10 - (s - 300) * .12; // درجة تجمد السائل المجهول ≈ ١٠°س (للتوضيح)
    $('#fzGo').onclick = () => { t = 0; pts = []; }; $('#fzR').onclick = () => { t = -1; pts = []; $('#fzOut').textContent = 'سائل مجهول في أنبوب داخل حمام بارد.'; };
    const c = $('#fzCv');
    loop(c, dt => { const { ctx: g, w, h } = canvasFit(c); g.clearRect(0, 0, w, h); if (t >= 0 && t < 420) { t += dt * 30; if (pts.length < Math.floor(t / 30) + 1) pts.push([pts.length * 30, T(pts.length * 30)]); if (t >= 420) { $('#fzOut').innerHTML = 'لاحظ: ثبتت درجة الحرارة فترةً (ما بين الدقيقة ٢ والدقيقة ٥ تقريبًا) بينما تكوّنت بلورات صلبة — هذا هو التجمد. ثم عادت تنخفض بعد أن تجمّد السائل كله. <span class="tag enrich">قيم توضيحية</span>'; award('simx', 10); } }
      const X = s => 50 + s / 420 * (w - 200), Y = v => h - 30 - (v + 10) / 55 * (h - 50);
      g.strokeStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.moveTo(50, 10); g.lineTo(50, h - 30); g.lineTo(w - 150, h - 30); g.stroke();
      g.strokeStyle = '#8fe3e0'; g.lineWidth = 3; g.beginPath(); pts.forEach(([s, v], i) => i ? g.lineTo(X(s), Y(v)) : g.moveTo(X(s), Y(v))); g.stroke(); g.lineWidth = 1;
      pts.forEach(([s, v]) => { g.fillStyle = '#fff'; g.beginPath(); g.arc(X(s), Y(v), 3, 0, 7); g.fill(); });
      const cur = t < 0 ? 40 : T(Math.min(t, 420)), solid = t > 120 ? Math.min(1, (t - 120) / 180) : 0, tx = w - 90;
      g.fillStyle = '#9ec8ff'; g.globalAlpha = .3; g.fillRect(tx - 40, 30, 80, h - 70); g.globalAlpha = 1; g.strokeStyle = '#cfe'; g.strokeRect(tx - 14, 20, 28, h - 70);
      g.fillStyle = '#ffe9a8'; g.fillRect(tx - 12, 80, 24, h - 132); g.fillStyle = '#ffffff'; g.fillRect(tx - 12, h - 52 - solid * (h - 132), 24, solid * (h - 132));
      g.fillStyle = '#fff'; g.font = '800 15px Tajawal'; g.textAlign = 'center'; g.fillText(AR(cur.toFixed(1)) + '°س', tx, h - 8); g.textAlign = 'right'; g.fillText('الزمن: ' + AR(Math.max(0, Math.round(t))) + ' ث', w - 160, 20); });
  },
  ramp({ $, $$, award, loop, canvasFit, AR }) {
    let hgt = 5, m = 1, x = 0, run = false, res = [], ph = 0;
    const H = $('#rpH'); H.oninput = () => { hgt = +H.value; $('#rpHo').textContent = AR(hgt) + ' سم'; }; H.oninput();
    $$('#rpM button').forEach(b => b.onclick = () => { m = +b.dataset.m; $$('#rpM button').forEach(z => z.classList.toggle('on', z === b)); });
    $('#rpGo').onclick = () => { x = 0; ph = 0; run = true; };
    const c = $('#rpCv');
    loop(c, dt => { const { ctx: g, w, h } = canvasFit(c); g.clearRect(0, 0, w, h); const top = h - 50 - hgt * 10, L = 180, v = Math.sqrt(hgt) * 40, dist = Math.min(w - 260, 40 + hgt * 24);
      g.strokeStyle = '#d8b27a'; g.lineWidth = 6; g.beginPath(); g.moveTo(40, top); g.lineTo(40 + L, h - 50); g.lineTo(w - 20, h - 50); g.stroke(); g.fillStyle = '#8a6a48'; g.fillRect(20, top, 30, h - 50 - top);
      if (run) { ph += dt; if (ph < 1) x = ph * L; else { x = L + (ph - 1) * v * 2; if (x >= L + dist) { x = L + dist; run = false; res.push([hgt, m]); $('#rpOut').innerHTML = `الارتفاع ${AR(hgt)} سم ← قطعت الكرة مسافة ≈ <b>${AR(Math.round(dist / 4))} سم</b> بعد نهاية المسار. كلما زاد الارتفاع زادت طاقة الوضع فزادت الطاقة الحركية والمسافة.`; if (new Set(res.map(r => r[0])).size >= 3) award('simx', 10); } } }
      const bx = 40 + Math.min(x, L), by = x < L ? top + (h - 50 - top) * (x / L) : h - 50; g.fillStyle = m > 1 ? '#5d7380' : '#7fd0ff'; g.beginPath(); g.arc(x < L ? bx : 40 + x, by - (m > 1 ? 12 : 9), m > 1 ? 12 : 9, 0, 7); g.fill();
      g.fillStyle = '#fff'; g.font = '700 13px Tajawal'; g.textAlign = 'center'; g.fillText('طاقة وضع ← طاقة حركية', 40 + L / 2, top - 12); });
  },
  roads({ $, award, loop, canvasFit, AR }) {
    let blocked = false, trucks = [], seen = new Set();
    const D = [[.15, .2, 'حي الشمال'], [.85, .2, 'حي الشرق'], [.15, .8, 'حي الغرب'], [.85, .8, 'حي الجنوب']];
    $('#rdGo').onclick = () => { D.forEach((q, i) => trucks.push({ i, p: 0, back: false })); };
    $('#rdBlock').onclick = () => { blocked = !blocked; $('#rdOut').innerHTML = blocked ? 'أُغلق الطريق إلى حي الشرق (كانسداد شريان): لن تصل الإمدادات فيتضرر الحي، كما تتضرر عضلة القلب في الذبحة القلبية.' : 'فُتح الطريق.'; seen.add('b'); };
    const c = $('#rdCv');
    loop(c, dt => { const { ctx: g, w, h } = canvasFit(c); g.clearRect(0, 0, w, h); const cx = w / 2, cy = h / 2;
      D.forEach(([x, y, n], i) => { const X = x * w, Y = y * h; g.strokeStyle = blocked && i === 1 ? '#ff6a5a' : '#c84040'; g.lineWidth = 8; g.beginPath(); g.moveTo(cx, cy); g.lineTo(X, Y - 10); g.stroke(); g.strokeStyle = '#4060c8'; g.beginPath(); g.moveTo(X, Y + 10); g.lineTo(cx, cy + 8); g.stroke(); g.lineWidth = 1;
        g.fillStyle = blocked && i === 1 ? '#6a3a3a' : '#2f6a4a'; g.fillRect(X - 34, Y - 22, 68, 44); g.fillStyle = '#fff'; g.font = '700 12px Tajawal'; g.textAlign = 'center'; g.fillText(n, X, Y + 4); });
      if (blocked) { const X = cx + (D[1][0] * w - cx) * .5, Y = cy + (D[1][1] * h - cy) * .5; g.fillStyle = '#ffd24a'; g.fillRect(X - 14, Y - 14, 28, 28); g.fillStyle = '#000'; g.fillText('✕', X, Y + 5); }
      g.fillStyle = '#c8402c'; g.beginPath(); g.arc(cx, cy, 26, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = '800 13px Tajawal'; g.fillText('القلب', cx, cy + 5);
      trucks.forEach(t => { const [x, y] = D[t.i]; if (blocked && t.i === 1 && !t.back && t.p >= .45) { t.stuck = 1; } else t.p += dt * .5; if (t.p >= 1 && !t.back) { t.back = true; t.p = 0; seen.add(t.i); } const k = t.p, X = t.back ? x * w + (cx - x * w) * k : cx + (x * w - cx) * k, Y = t.back ? y * h + 10 + (cy - y * h) * k : cy + (y * h - 10 - cy) * k; g.fillStyle = t.back ? '#6a8aff' : '#ff6a6a'; g.beginPath(); g.arc(X, Y, 7, 0, 7); g.fill(); });
      trucks = trucks.filter(t => !(t.back && t.p >= 1)); if (seen.size >= 4 && seen.has('b')) award('simx', 10); });
  },
  breathrate({ $, $$, award, loop, canvasFit, AR }) {
    let mode = 0, t = -1, n = 0, ph = 0, res = {};
    $$('#brM button').forEach(b => b.onclick = () => { mode = +b.dataset.m; $$('#brM button').forEach(x => x.classList.toggle('on', x === b)); });
    $('#brGo').onclick = () => { t = 0; n = 0; ph = 0; };
    const c = $('#brCv');
    loop(c, dt => { const { ctx: g, w, h } = canvasFit(c); g.clearRect(0, 0, w, h); const rate = mode ? 32 : 15, f = rate / 60;
      if (t >= 0 && t < 15) { t += dt * 3; const before = Math.floor(ph); ph += dt * 3 * f; if (Math.floor(ph) > before) n++; if (t >= 15) { const m = n * 4; res[mode] = m; $('#brOut').innerHTML = `عددتَ ${AR(n)} أنفاس في ١٥ ثانية ← المعدل = ${AR(n)} × ٤ = <b>${AR(m)} نفَسًا/دقيقة</b>${res[0] && res[1] ? ` — بعد النشاط زاد المعدل من ${AR(res[0])} إلى ${AR(res[1])}: العضلات تحتاج إلى أكسجين أكثر.` : ''} <span class="tag enrich">قيم توضيحية</span>`; if (res[0] && res[1]) award('simx', 10); } }
      const s = Math.sin((t >= 0 ? ph : performance.now() / 1000 * f) * Math.PI * 2) * .5 + .5; g.fillStyle = '#e8828a'; g.beginPath(); g.ellipse(w / 2 - 50, h / 2, 40 + s * 12, 60 + s * 14, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(w / 2 + 50, h / 2, 40 + s * 12, 60 + s * 14, 0, 0, 7); g.fill();
      g.fillStyle = '#fff'; g.font = '800 15px Tajawal'; g.textAlign = 'center'; g.fillText(t >= 0 && t < 15 ? 'العدّ: ' + AR(n) + ' — الزمن ' + AR(Math.floor(t)) + ' ث' : 'جاهز', w / 2, 22); });
  },
};
