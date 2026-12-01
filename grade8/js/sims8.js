// المحاكيات التفاعلية لدروس العلوم – الثاني المتوسط (تعمل دون إنترنت)
// كلُّ محاكاةٍ: SIMS[name](host, { award, AR })
const AR = s => String(s).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]).replace(/\./g, '٫');
const CSS = `
#lessonApp .xsim{background:linear-gradient(160deg,#0f3446,#0a2533);color:#dbeaf0;border-radius:18px;padding:14px;margin:12px 0;box-shadow:0 8px 24px rgba(10,40,55,.18)}
#lessonApp .xsim h4{margin:0 0 4px;color:#fff;font-size:18px;display:flex;align-items:center;gap:8px}
#lessonApp .xsim h4 .tg{font-size:12px;background:rgba(13,169,166,.2);color:#8fe3e0;border:1px solid rgba(13,169,166,.4);border-radius:99px;padding:1px 10px}
#lessonApp .xsim .en{font-size:12px;background:#f4efdc;color:#7a6a2c;border-radius:99px;padding:1px 10px;font-weight:800}
#lessonApp .xsim p.hint{margin:2px 0 8px;font-size:14px;color:#a9cbd6}
#lessonApp .xsim canvas,#lessonApp .xsim svg{width:100%;display:block;border-radius:12px;background:#071c26}
#lessonApp .xsim .ctl{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:8px 0}
#lessonApp .xsim .ctl label{font-weight:800;font-size:14px;min-width:90px}
#lessonApp .xsim .ctl output{font-weight:800;color:#8fe3e0;min-width:60px}
#lessonApp .xsim input[type=range]{flex:1;min-width:140px;accent-color:#0da9a6}
#lessonApp .xsim .seg{display:flex;gap:6px;flex-wrap:wrap}
#lessonApp .xsim .seg button,#lessonApp .xsim .sb{border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.06);color:#e6f2f5;border-radius:10px;padding:7px 12px;font:inherit;font-weight:800;font-size:14px;cursor:pointer}
#lessonApp .xsim .seg button.on,#lessonApp .xsim .sb.p{background:#0da9a6;border-color:#0da9a6;color:#fff}
#lessonApp .xsim .out{background:rgba(255,255,255,.06);border-radius:12px;padding:8px 12px;margin-top:8px;font-weight:700;line-height:1.8}
#lessonApp .xsim .out b{color:#c1b489}
#lessonApp .xsim .ok{color:#7ee0b4}#lessonApp .xsim .no{color:#ffb4a8}
#lessonApp .xsim .kv{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-top:8px}
#lessonApp .xsim .kv div{background:rgba(255,255,255,.06);border-radius:12px;padding:8px;text-align:center}#lessonApp .xsim .kv b{display:block;font-size:22px;color:#fff}
#lessonApp .xsim .seg{background:none;border:0;padding:0;border-radius:0}
#lessonApp .xsim .ctl label{color:#dbeaf0}
#lessonApp .xsim h4{font-size:18px}
`;
function box(host, title, hint, enrich) {
  if (!document.getElementById('simCSS')) { const s = document.createElement('style'); s.id = 'simCSS'; s.textContent = CSS; document.head.appendChild(s); }
  const d = document.createElement('div'); d.className = 'xsim';
  d.innerHTML = `<h4>🧪 ${title} <span class="tg">محاكاة تفاعلية</span>${enrich ? '<span class="en">إثراء</span>' : ''}</h4>${hint ? `<p class="hint">${hint}</p>` : ''}`;
  host.appendChild(d); return d;
}
function canvas(d, w = 800, h = 360) { const c = document.createElement('canvas'); c.width = w; c.height = h; d.appendChild(c); return [c, c.getContext('2d')]; }
// حلقةُ رسمٍ تتوقّفُ تلقائيًّا عند إزالةِ العنصر
function loop(el, f) { let t0 = performance.now(); const step = now => { if (!el.isConnected) return; f((now - t0) / 1000); requestAnimationFrame(step); }; requestAnimationFrame(step); }
const html = (d, s) => { d.insertAdjacentHTML('beforeend', s); return d.lastElementChild; };

export const SIMS = {};
const seg = (d, labels, on = 0) => html(d, `<div class="seg">${labels.map((l, i) => `<button data-k="${i}" class="${i === on ? 'on' : ''}">${l}</button>`).join('')}</div>`);
const segOn = (s, f) => s.querySelectorAll('button').forEach(b => b.onclick = () => { s.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); f(+b.dataset.k); });
const rng = (d, label, min, max, val, step = 1) => { const c = html(d, `<div class="ctl"><label>${label}</label><input type="range" min="${min}" max="${max}" value="${val}" step="${step}"><output></output></div>`); return [c.querySelector('input'), c.querySelector('output')]; };
const F = (n, d = 0) => AR((+n).toFixed(d));
const T = (g, s, x, y, c = '#fff', f = '800 18px Tajawal', a = 'center') => { g.fillStyle = c; g.font = f; g.textAlign = a; g.fillText(s, x, y); };

/* ═════════ الفصل الأول: طبيعة العلم ═════════ */
Object.assign(SIMS, {
  radar(host, api) {
    const d = box(host, 'المسح بالرادار قبل الحفر', 'حرّك الرادار فوق الموقع (اسحب أو انقر) لتكشف ما في الباطن، ثم احفر فقط حيث تظهر الإشارات القوية. كل حفرة عشوائية تضرّ الموقع!', true);
    const [c, g] = canvas(d, 800, 320); const out = html(d, '<div class="out">ابدأ بالمسح: حرّك المؤشر فوق الأرض.</div>');
    const ctl = html(d, '<div class="ctl"><div class="seg"><button class="on" data-m="0">📡 مسح بالرادار</button><button data-m="1">⛏️ حفر</button></div><button class="sb">↺ موقع جديد</button></div>');
    let mode = 0, items = [], scan = [], holes = [], found = 0, dmg = 0, mx = -99;
    const NAMES = ['قطعة فخار', 'رأس سهم حجري', 'موقد طبخ قديم', 'عظمة', 'أداة صيد', 'خرزة'];
    const reset = () => { items = Array.from({ length: 4 }, (_, i) => ({ x: 80 + Math.random() * 640, y: 150 + Math.random() * 140, n: NAMES[(i + Math.floor(Math.random() * 6)) % 6], f: 0 })); scan = []; holes = []; found = 0; dmg = 0; out.innerHTML = 'ابدأ بالمسح: حرّك المؤشر فوق الأرض.'; };
    reset(); ctl.querySelector('.sb').onclick = reset;
    ctl.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { mode = +b.dataset.m; ctl.querySelectorAll('[data-m]').forEach(x => x.classList.toggle('on', x === b)); });
    const pos = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 800, (e.clientY - r.top) / r.height * 320]; };
    c.addEventListener('pointermove', e => { const [x] = pos(e); mx = x; if (mode === 0) scan.push(x); });
    c.addEventListener('pointerdown', e => { const [x, y] = pos(e); mx = x; if (mode === 0) { scan.push(x); return; }
      if (y < 110) return; const it = items.find(i => !i.f && Math.hypot(i.x - x, i.y - y) < 40); holes.push([x, Math.max(130, y)]);
      if (it) { it.f = 1; found++; out.innerHTML = `✅ عثرتَ على <b>${it.n}</b>! صوّرها وارسم موقعها على الخريطة قبل نقلها. (${AR(found)} من ${AR(items.length)})`; if (found === items.length) { out.innerHTML += ` — أحسنت! ${dmg <= 2 ? 'تنقيبٌ دقيقٌ حافظ على الموقع.' : 'لكنّ الحفر العشوائي أضرّ بالموقع (' + AR(dmg) + ' حفرة بلا فائدة).'}`; api.award && api.award(2); } }
      else { dmg++; out.innerHTML = `⚠️ حفرة بلا آثار (${AR(dmg)}): الحفر دون مسحٍ يضرّ الموقع الأثري. استخدم الرادار أولًا.`; } });
    loop(c, t => { g.clearRect(0, 0, 800, 320); const sky = g.createLinearGradient(0, 0, 0, 110); sky.addColorStop(0, '#8fc6e8'); sky.addColorStop(1, '#e6d3a8'); g.fillStyle = sky; g.fillRect(0, 0, 800, 110);
      const gr = g.createLinearGradient(0, 110, 0, 320); gr.addColorStop(0, '#c9a46a'); gr.addColorStop(.5, '#a87d48'); gr.addColorStop(1, '#7a5530'); g.fillStyle = gr; g.fillRect(0, 110, 800, 210);
      g.strokeStyle = 'rgba(0,0,0,.12)'; for (let y = 150; y < 320; y += 40) { g.beginPath(); for (let x = 0; x <= 800; x += 20) g.lineTo(x, y + Math.sin(x / 60 + y) * 4); g.stroke(); }
      // ما كشفه الرادار
      const seen = new Set(scan.map(x => Math.round(x / 10)));
      seen.forEach(k => { const x = k * 10; items.forEach(i => { const s = Math.max(0, 1 - Math.abs(i.x - x) / 60); if (s > 0) { g.fillStyle = `rgba(255,${Math.round(220 - s * 180)},60,${.25 + s * .5})`; g.fillRect(x - 5, 112, 10, 14 + s * 26); } }); });
      holes.forEach(([x, y]) => { g.fillStyle = 'rgba(40,25,10,.7)'; g.beginPath(); g.ellipse(x, y, 26, 14, 0, 0, 7); g.fill(); });
      items.forEach(i => { if (i.f) { T(g, '🏺', i.x, i.y + 8, '#fff', '30px serif'); T(g, i.n, i.x, i.y + 32, '#fff', '700 14px Tajawal'); } });
      if (mx > 0 && mode === 0) { g.fillStyle = '#ffd24a'; g.fillRect(mx - 22, 84, 44, 22); g.fillStyle = '#333'; g.fillRect(mx - 3, 70, 6, 14); g.strokeStyle = 'rgba(255,210,74,.5)'; for (let k = 1; k < 4; k++) { g.beginPath(); g.arc(mx, 110, k * 22 + (t * 40 % 22), .15 * Math.PI, .85 * Math.PI); g.stroke(); } }
      T(g, mode ? 'وضع الحفر: انقر حيث أظهر الرادار إشارة قوية' : 'وضع المسح: الأعمدة البرتقالية = إشارات الرادار', 400, 24, '#0b2a38', '800 16px Tajawal'); });
  },
  plantwater(host, api) {
    const d = box(host, 'تجربة الري: متغير مستقل واحد', 'ثلاثة أصص متماثلة (الثوابت: نوع النبات، التربة، الإضاءة). غيّر عدد مرات الري لكل نبات ثم شغّل التجربة شهرًا وقارن النتائج.');
    const OPT = ['مرة واحدة عند البدء', 'مرة أسبوعيًّا', 'يوميًّا'];
    const ui = html(d, `<div class="ctl">${['أ', 'ب', 'ج'].map((n, i) => `<label>النبات (${n})</label><select data-i="${i}" style="font:inherit;font-weight:800;border-radius:10px;padding:5px">${OPT.map((o, k) => `<option value="${k}" ${k === [0, 2, 1][i] ? 'selected' : ''}>${o}</option>`).join('')}</select>`).join('')}<button class="sb p">▶ شغّل التجربة (٣٠ يومًا)</button></div>`);
    const [c, g] = canvas(d, 800, 300); const out = html(d, '<div class="out">المتغير المستقل: <b>عدد مرات الري</b> · المتغير التابع: <b>نمو النبات ولون أوراقه</b></div>');
    let day = 0, run = false; const sel = () => [...ui.querySelectorAll('select')].map(s => +s.value);
    const health = k => [.15, 1, .45][k]; // كما في نتائج الكتاب
    ui.querySelector('button').onclick = () => { day = 0; run = true; };
    loop(c, () => { if (run) { day = Math.min(30, day + .12); if (day >= 30) { run = false; const s = sel(); out.innerHTML = 'النتائج بعد شهر: ' + s.map((k, i) => `النبات (${['أ', 'ب', 'ج'][i]}) – ${OPT[k]}: <b>${['ذبول شديد لجميع الأوراق', 'نما جيدًا وأوراقه نضرة', 'ذبول معظم الأوراق'][k]}</b>`).join(' · ') + '. الاستنتاج: الري مرة أسبوعيًّا هو الأنسب لهذا النبات.'; api.award && api.award(2); } }
      g.clearRect(0, 0, 800, 300); const s = sel(), f = day / 30;
      s.forEach((k, i) => { const x = 650 - i * 250, h = 40 + 120 * (k === 1 ? f : .25 + .1 * f) , hl = health(k), wilt = (1 - hl) * f;
        g.fillStyle = '#b5652e'; g.beginPath(); g.moveTo(x - 50, 230); g.lineTo(x + 50, 230); g.lineTo(x + 38, 290); g.lineTo(x - 38, 290); g.fill(); g.fillStyle = '#5b3a1f'; g.fillRect(x - 50, 224, 100, 10);
        g.strokeStyle = `rgb(${60 + wilt * 120},${130 - wilt * 40},50)`; g.lineWidth = 6; g.beginPath(); g.moveTo(x, 225); g.quadraticCurveTo(x + wilt * 40, 225 - h / 2, x + wilt * 70, 225 - h + wilt * 50); g.stroke();
        const lc = `rgb(${Math.round(60 + wilt * 150)},${Math.round(160 - wilt * 60)},${Math.round(60 - wilt * 20)})`;
        for (let l = 0; l < 5; l++) { const t = .3 + l * .15, lx = x + wilt * 70 * t * t, ly = 225 - (h - wilt * 50) * t; g.fillStyle = lc; g.save(); g.translate(lx, ly); g.rotate((l % 2 ? 1 : -1) * (.6 + wilt) ); g.beginPath(); g.ellipse(l % 2 ? 18 : -18, 0, 18, 8, 0, 0, 7); g.fill(); g.restore(); }
        T(g, 'النبات (' + ['أ', 'ب', 'ج'][i] + ')', x, 22, '#fff', '800 17px Tajawal'); T(g, OPT[k], x, 44, '#8fe3e0', '700 14px Tajawal'); });
      T(g, 'اليوم ' + AR(Math.floor(day)), 400, 296, '#c1b489', '800 15px Tajawal'); });
  }
});

/* ═════════ الفصل الثاني: المخاليط والمحاليل ═════════ */
Object.assign(SIMS, {
  polarity(host, api) {
    const d = box(host, 'نوع الرابطة من فرق الكهروسالبية', 'اختر الجزيء: نحسب الفرق في الكهروسالبية ثم نحدد نوع الرابطة (الجدول ٢). لاحظ أين يقع الزوج الإلكتروني.');
    const M = [['H₂', 'H', 'H', 2.2, 2.2], ['H₂O (O–H)', 'O', 'H', 3.44, 2.2], ['HCl', 'Cl', 'H', 3.16, 2.2], ['NaCl', 'Cl', 'Na', 3.16, 0.93], ['CH₄ (C–H)', 'C', 'H', 2.55, 2.2]];
    const s = seg(d, M.map(m => m[0])); const [c, g] = canvas(d, 800, 230); const out = html(d, '<div class="out"></div>'); let k = 0, seen = new Set([0]);
    const kind = x => x > 1.7 ? ['أيونية', '#ff8a6a'] : x >= .5 ? ['تساهمية قطبية', '#ffd24a'] : ['تساهمية غير قطبية', '#7ee0b4'];
    const upd = () => { const m = M[k], dx = Math.abs(m[3] - m[4]), [kn] = kind(dx); out.innerHTML = `${m[1]} = ${F(m[3], 2)} · ${m[2]} = ${F(m[4], 2)} ← الفرق = <b>${F(dx, 2)}</b> ← رابطة <b>${kn}</b>${dx > 1.7 ? ': انتقلت الإلكترونات وتكوّنت أيونات.' : dx >= .5 ? ': الزوج الإلكتروني أقرب إلى ' + m[1] + ' فيحمل شحنة جزئية سالبة.' : ': الزوج الإلكتروني في المنتصف.'} <span class="en">قيم HCl وNaCl وCH₄ إثراء</span>`; };
    segOn(s, i => { k = i; seen.add(i); upd(); if (seen.size >= 3) api.award && api.award(1); }); upd();
    loop(c, t => { g.clearRect(0, 0, 800, 230); const m = M[k], dx = Math.abs(m[3] - m[4]), [, col] = kind(dx), sh = Math.min(1, dx / 2.2);
      const ax = 270, bx = 530, cy = 110; [[ax, m[1], m[3]], [bx, m[2], m[4]]].forEach(([x, n, e], i) => { const r = 46 + (e - 2) * 10; const gr = g.createRadialGradient(x - 12, cy - 12, 5, x, cy, r); gr.addColorStop(0, '#fff'); gr.addColorStop(1, i ? '#7aa7d8' : '#e0574a'); g.fillStyle = gr; g.beginPath(); g.arc(x, cy, r, 0, 7); g.fill(); T(g, n, x, cy + 9, '#0b2a38', '800 26px Tajawal'); });
      const ex = 400 - sh * 110 + Math.sin(t * 3) * 6 * (1 - sh); g.fillStyle = col; for (const o of [-9, 9]) { g.beginPath(); g.arc(ex + o, cy - 60, 8, 0, 7); g.fill(); }
      T(g, 'الزوج الإلكتروني', ex, cy - 80, col, '700 14px Tajawal');
      if (dx >= .5) { T(g, dx > 1.7 ? '−' : 'δ−', ax, cy + 80, '#ff8a6a', '800 22px Tajawal'); T(g, dx > 1.7 ? '+' : 'δ+', bx, cy + 80, '#8fe3e0', '800 22px Tajawal'); }
      g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(100, 205, 600, 10); g.fillStyle = col; g.fillRect(100, 205, Math.min(600, dx / 3 * 600), 10); T(g, '٠', 100, 200, '#a9cbd6', '700 12px Tajawal'); T(g, '٠٫٥', 200, 200, '#a9cbd6', '700 12px Tajawal'); T(g, '١٫٧', 440, 200, '#a9cbd6', '700 12px Tajawal'); });
  },
  solubility(host, api) {
    const d = box(host, 'منحنيات الذائبية: مشبع أم غير مشبع؟', 'اختر المادة ودرجة الحرارة وكتلة المذاب في ١٠٠ جم ماء. هل يذوب كله؟ (القيم تقريبية للتوضيح)', true);
    const S = [['السكر', '#ffd24a', [179, 204, 238, 287, 362, 487]], ['نترات البوتاسيوم', '#ff8a6a', [13, 32, 64, 110, 169, 246]], ['كلوريد البوتاسيوم', '#8fe3e0', [28, 34, 40, 46, 51, 56]], ['كلوريد الصوديوم', '#b8a9ff', [35.7, 36, 36.6, 37.3, 38.4, 39.8]], ['ثاني أكسيد الكربون (غاز)', '#7ee0b4', [0.34, 0.17, 0.1, 0.06, 0.03, 0]]];
    const s = seg(d, S.map(x => x[0]), 1); const [tr, to] = rng(d, 'درجة الحرارة', 0, 100, 20), [mr, mo] = rng(d, 'كتلة المذاب', 0, 300, 50);
    const [c, g] = canvas(d, 800, 320); const out = html(d, '<div class="out"></div>'); let k = 1, aw = false;
    const sol = (k, T) => { const a = S[k][2], i = Math.min(4, Math.floor(T / 20)), f = (T - i * 20) / 20; return a[i] + (a[i + 1] - a[i]) * f; };
    const upd = () => { to.textContent = AR(tr.value) + '°س'; mo.textContent = AR(mr.value) + ' جم'; const sv = sol(k, +tr.value), m = +mr.value;
      out.innerHTML = `الذائبية عند ${AR(tr.value)}°س ≈ <b>${F(sv, sv < 1 ? 2 : 0)} جم/١٠٠ جم ماء</b> — ` + (m < sv * .97 ? `المحلول <b class="ok">غير مشبع</b>: يمكن إذابة ${F(sv - m)} جم إضافية.` : m <= sv * 1.03 ? `المحلول <b class="ok">مشبع</b> تمامًا.` : `المحلول <b class="no">مشبع</b> ويستقر ${F(m - sv)} جم غير ذائبة في القاع.`);
      if (!aw && m > sv) { aw = true; api.award && api.award(1); } };
    segOn(s, i => { k = i; mr.max = i === 4 ? 1 : i === 0 ? 500 : 300; mr.step = i === 4 ? .01 : 1; upd(); }); tr.oninput = mr.oninput = upd; upd();
    loop(c, () => { g.clearRect(0, 0, 800, 320); const X = t => 70 + t * 4.2, ymax = k === 4 ? .4 : k === 0 ? 500 : 260, Y = v => 280 - v / ymax * 250;
      g.strokeStyle = 'rgba(255,255,255,.15)'; g.lineWidth = 1; for (let t = 0; t <= 100; t += 20) { g.beginPath(); g.moveTo(X(t), 30); g.lineTo(X(t), 280); g.stroke(); T(g, AR(t), X(t), 300, '#a9cbd6', '700 12px Tajawal'); }
      for (let v = 0; v <= ymax; v += ymax / 5) { g.beginPath(); g.moveTo(70, Y(v)); g.lineTo(490, Y(v)); g.stroke(); T(g, F(v, ymax < 1 ? 2 : 0), 60, Y(v) + 4, '#a9cbd6', '700 12px Tajawal', 'right'); }
      S.forEach((sx, i) => { if ((k === 4) !== (i === 4)) return; g.strokeStyle = sx[1]; g.lineWidth = i === k ? 4 : 1.5; g.globalAlpha = i === k ? 1 : .4; g.beginPath(); for (let t = 0; t <= 100; t += 2) { const y = Y(sol(i, t)); t ? g.lineTo(X(t), y) : g.moveTo(X(t), y); } g.stroke(); g.globalAlpha = 1; });
      const px = X(+tr.value), py = Y(Math.min(+mr.value, ymax)); g.fillStyle = '#fff'; g.beginPath(); g.arc(px, py, 7, 0, 7); g.fill(); T(g, 'درجة الحرارة (°س)', 280, 318, '#dbeaf0', '700 13px Tajawal');
      // الكأس
      const sv = sol(k, +tr.value), m = +mr.value, ex = Math.max(0, m - sv); g.strokeStyle = '#cfe'; g.lineWidth = 3; g.strokeRect(560, 90, 180, 190); g.fillStyle = `rgba(80,160,230,${.25 + Math.min(.4, Math.min(m, sv) / Math.max(1, sv) * .4)})`; g.fillRect(562, 120, 176, 158);
      if (ex > 0) { g.fillStyle = S[k][1]; const hh = Math.min(60, 6 + ex / (k === 4 ? .02 : 4)); for (let i = 0; i < 40; i++) { g.beginPath(); g.arc(570 + (i * 37) % 160, 276 - (i * 13) % hh, 4, 0, 7); g.fill(); } }
      T(g, ex > 0 ? 'راسب غير ذائب' : 'كل المذاب ذائب', 650, 80, ex > 0 ? '#ffb4a8' : '#7ee0b4', '800 15px Tajawal'); });
  },
  dissolve(host, api) {
    const d = box(host, 'سباق الذوبان: ما الذي يسرّع الذوبان؟', 'غيّر حجم الحبيبات ودرجة الحرارة والتحريك، ثم أطلق السباق وقارن الزمن.');
    const s1 = seg(d, ['مكعب كامل', 'قطع صغيرة', 'مسحوق']); const s2 = seg(d, ['ماء بارد', 'ماء دافئ', 'ماء ساخن'], 1); const s3 = seg(d, ['دون تحريك', 'مع التحريك']);
    const go = html(d, '<div class="ctl"><button class="sb p">▶ أسقط المذاب</button></div>').querySelector('button');
    const [c, g] = canvas(d, 800, 260); const out = html(d, '<div class="out">اختر الظروف ثم اضغط «أسقط المذاب».</div>');
    let sz = 0, tp = 1, st = 0, left = 1, run = false, t = 0, P = [], best = new Set();
    segOn(s1, i => sz = i); segOn(s2, i => tp = i); segOn(s3, i => st = i);
    go.onclick = () => { run = true; t = 0; left = 1; const n = [1, 8, 60][sz]; P = Array.from({ length: n }, () => ({ x: 400 + (Math.random() - .5) * 120, y: 230 - Math.random() * 20, r: [34, 15, 5][sz] })); };
    loop(c, () => { g.clearRect(0, 0, 800, 260); const rate = [1, 3, 9][sz] * [.6, 1, 1.8][tp] * [1, 2.2][st] * .0018;
      if (run) { t += 1 / 60; left = Math.max(0, left - rate); if (!left) { run = false; const sec = t; out.innerHTML = `ذاب كل المذاب في <b>${F(sec, 1)} ثانية</b> (${['مكعب', 'قطع', 'مسحوق'][sz]}، ${['بارد', 'دافئ', 'ساخن'][tp]}، ${st ? 'مع التحريك' : 'دون تحريك'}). كلما زادت مساحة السطح والحرارة والتحريك زاد معدل الذوبان.`; best.add(sz * 10 + tp + st * 100); if (best.size >= 3) api.award && api.award(2); } }
      g.strokeStyle = '#cfe'; g.lineWidth = 3; g.beginPath(); g.moveTo(250, 30); g.lineTo(260, 250); g.lineTo(540, 250); g.lineTo(550, 30); g.stroke();
      g.fillStyle = `rgba(${[80, 90, 120][tp]},${[150, 160, 140][tp]},${[230, 220, 200][tp]},.3)`; g.fillRect(256, 60, 288, 188);
      g.fillStyle = `rgba(214,150,40,${(1 - left) * .55})`; g.fillRect(256, 60, 288, 188);
      P.forEach((p, i) => { const r = p.r * Math.sqrt(left); if (r < .5) return; if (st && run) { p.x += Math.sin(t * 6 + i) * 2; } p.x = Math.max(266, Math.min(534, p.x)); g.fillStyle = '#c98a2a'; g.beginPath(); sz ? g.arc(p.x, p.y + p.r - r, r, 0, 7) : g.rect(p.x - r, 248 - 2 * r, 2 * r, 2 * r); g.fill(); });
      if (st && run) { g.strokeStyle = '#ddd'; g.lineWidth = 5; g.beginPath(); g.moveTo(400 + Math.sin(t * 6) * 60, 10); g.lineTo(400 + Math.sin(t * 6) * 80, 200); g.stroke(); }
      T(g, 'المتبقي دون ذوبان: ' + AR(Math.round(left * 100)) + '٪', 670, 120, '#fff', '800 17px Tajawal'); T(g, 'الزمن: ' + F(t, 1) + ' ث', 670, 150, '#8fe3e0', '800 17px Tajawal'); });
  }
});
Object.assign(SIMS, {
  phscale(host, api) {
    const d = box(host, 'مقياس الرقم الهيدروجيني pH', 'اختر مادة لترى موقعها على المقياس ولون ورق تباع الشمس، ثم قارن بين مادتين: كل درجة تعني عشرة أضعاف! (قيم المواد تقريبية)');
    const M = [['حمض الهيدروكلوريك', 0], ['حمض المعدة', 1.5], ['عصير الليمون', 2], ['الخل', 3], ['الطماطم', 4.2], ['الحليب', 6.5], ['الماء النقي', 7], ['الدم', 7.4], ['صودا الخبز', 8.5], ['الصابون', 10], ['الأمونيا المنزلية', 11.5], ['منظف الأفران', 13], ['هيدروكسيد الصوديوم', 14]];
    const ui = html(d, `<div class="ctl"><label>المادة (أ)</label><select data-s="0">${M.map((m, i) => `<option value="${i}" ${i === 3 ? 'selected' : ''}>${m[0]}</option>`).join('')}</select><label>المادة (ب)</label><select data-s="1">${M.map((m, i) => `<option value="${i}" ${i === 6 ? 'selected' : ''}>${m[0]}</option>`).join('')}</select></div>`);
    ui.querySelectorAll('select').forEach(s => s.style.cssText = 'font:inherit;font-weight:800;border-radius:10px;padding:5px');
    const [c, g] = canvas(d, 800, 250); const out = html(d, '<div class="out"></div>'); let cnt = 0;
    const col = p => `hsl(${p < 7 ? p / 7 * 110 : 110 + (p - 7) / 7 * 160},80%,50%)`;
    const upd = () => { const [a, b] = [...ui.querySelectorAll('select')].map(s => M[+s.value]); const pa = a[1], pb = b[1], n = Math.abs(pa - pb), more = pa < pb ? a : b;
      const kind = p => p < 7 ? 'حمضي' : p > 7 ? 'قاعدي' : 'متعادل';
      out.innerHTML = `${a[0]}: pH ≈ <b>${F(pa, 1)}</b> (${kind(pa)}) · ${b[0]}: pH ≈ <b>${F(pb, 1)}</b> (${kind(pb)})<br>` + (n < .05 ? 'المادتان متساويتان في الحمضية.' : (pa < 7 || pb < 7 ? `<b>${more[0]}</b> أكثر حمضية بنحو ١٠<sup>${F(n, 1)}</sup> ≈ <b>${AR(Math.round(Math.pow(10, n)).toLocaleString('en'))}</b> مرة.` : `الفرق ${F(n, 1)} درجة ← ١٠<sup>${F(n, 1)}</sup> ≈ ${AR(Math.round(Math.pow(10, n)).toLocaleString('en'))} مرة في القاعدية.`));
      if (++cnt === 4) api.award && api.award(1); };
    ui.querySelectorAll('select').forEach(s => s.onchange = upd); upd();
    loop(c, () => { g.clearRect(0, 0, 800, 250); for (let p = 0; p < 14; p += .05) { g.fillStyle = col(p); g.fillRect(50 + p / 14 * 700, 90, 700 / 14 * .05 + 1, 40); }
      for (let p = 0; p <= 14; p++) T(g, AR(p), 50 + p / 14 * 700, 152, '#dbeaf0', '800 15px Tajawal');
      T(g, '← حمضي', 160, 80, '#ffb4a8', '800 16px Tajawal'); T(g, 'متعادل', 400, 80, '#7ee0b4', '800 16px Tajawal'); T(g, 'قاعدي →', 640, 80, '#9ec8ff', '800 16px Tajawal');
      [...ui.querySelectorAll('select')].forEach((s, i) => { const m = M[+s.value], x = 50 + m[1] / 14 * 700; g.fillStyle = '#fff'; g.beginPath(); g.moveTo(x, i ? 132 : 88); g.lineTo(x - 9, i ? 148 : 72); g.lineTo(x + 9, i ? 148 : 72); g.fill(); T(g, (i ? 'ب: ' : 'أ: ') + m[0], x, i ? 178 : 62, '#fff', '700 14px Tajawal');
        const litB = m[1] < 7 ? '#d9433a' : '#3d6fd0', litR = m[1] > 7 ? '#3d6fd0' : '#d9433a'; g.fillStyle = litB; g.fillRect(120 + i * 380, 200, 60, 34); g.fillStyle = litR; g.fillRect(190 + i * 380, 200, 60, 34); T(g, 'تباع الشمس: زرقاء / حمراء', 185 + i * 380, 196, '#a9cbd6', '700 12px Tajawal'); }); });
  },
  neutral(host, api) {
    const d = box(host, 'التعادل: أضف قاعدة إلى حمض', 'في الكأس حمض الهيدروكلوريك. أضف قطرات من هيدروكسيد الصوديوم بالتركيز نفسه وراقب الأيونات وقيمة pH. متى يصبح المحلول متعادلًا؟');
    const ui = html(d, '<div class="ctl"><button class="sb p" data-n="1">➕ أضف ١ مل قاعدة</button><button class="sb" data-n="5">➕ ٥ مل</button><button class="sb" data-n="0">↺ إعادة</button></div>');
    const [c, g] = canvas(d, 800, 280); const out = html(d, '<div class="out"></div>'); let v = 0, done = false; const A = 25;
    const pH = () => { const h = (A - v) / (A + v), o = (v - A) / (A + v); if (Math.abs(A - v) < .01) return 7; return h > 0 ? Math.max(0, -Math.log10(h * .1)) : Math.min(14, 14 + Math.log10(o * .1)); };
    ui.querySelectorAll('button').forEach(b => b.onclick = () => { const n = +b.dataset.n; v = n ? Math.min(50, v + n) : 0; if (!n) done = false; upd(); });
    const upd = () => { const p = pH(); out.innerHTML = `حجم القاعدة المضافة: <b>${AR(v)} مل</b> من ${AR(A)} مل حمض ← pH ≈ <b>${F(p, 1)}</b> — ${p < 6.9 ? 'ما زال حمضيًّا: أيونات H₃O⁺ أكثر.' : p > 7.1 ? 'أصبح قاعديًّا: أيونات OH⁻ زائدة.' : '<b class="ok">متعادل!</b> تفاعلت أعداد متساوية من H₃O⁺ وOH⁻ فتكوّن ماء، وبقي ملح كلوريد الصوديوم ذائبًا.'}`; if (!done && Math.abs(p - 7) < .2) { done = true; api.award && api.award(2); } };
    upd();
    loop(c, t => { g.clearRect(0, 0, 800, 280); const p = pH(), hcol = `hsl(${p < 7 ? p / 7 * 110 : 110 + (p - 7) / 7 * 160},70%,55%)`;
      g.strokeStyle = '#cfe'; g.lineWidth = 3; g.beginPath(); g.moveTo(200, 60); g.lineTo(210, 260); g.lineTo(490, 260); g.lineTo(500, 60); g.stroke(); g.fillStyle = hcol; g.globalAlpha = .35; g.fillRect(206, 110, 288, 148); g.globalAlpha = 1;
      const nh = Math.round(Math.max(0, A - v) / A * 14), no = Math.round(Math.max(0, v - A) / A * 14), nw = Math.round(Math.min(v, A) / A * 14);
      const dot = (n, cl, lab, off) => { for (let i = 0; i < n; i++) { const x = 225 + ((i * 53 + off) % 250), y = 125 + ((i * 37 + off * 3) % 120) + Math.sin(t * 2 + i) * 4; g.fillStyle = cl; g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); T(g, lab, x, y + 4, '#0b2a38', '800 9px Tajawal'); } };
      dot(nh, '#ff8a6a', 'H₃O⁺', 0); dot(no, '#9ec8ff', 'OH⁻', 17); dot(nw, '#e6f2f5', 'H₂O', 31);
      T(g, 'pH ≈ ' + F(p, 1), 640, 140, '#fff', '800 34px Tajawal'); g.fillStyle = '#5d7380'; g.fillRect(330, 0, 40, 40 - Math.min(40, v * .8)); T(g, 'NaOH', 350, 54, '#9ec8ff', '800 13px Tajawal'); });
  }
});

/* ═════════ الفصل الثالث: حالات المادة ═════════ */
Object.assign(SIMS, {
  particles(host, api) {
    const d = box(host, 'حرّك الجسيمات: صلب – سائل – غاز', 'غيّر درجة الحرارة (طاقة الجسيمات) وراقب كيف تتغير حركة الجسيمات وترتيبها وحالة المادة.');
    const [r, o] = rng(d, 'درجة الحرارة', 0, 100, 10); const [c, g] = canvas(d, 800, 300); const out = html(d, '<div class="out"></div>');
    const N = 48, P = Array.from({ length: N }, (_, i) => ({ hx: 330 + (i % 8) * 20, hy: 270 - Math.floor(i / 8) * 20, x: 0, y: 0, vx: Math.random() - .5, vy: Math.random() - .5 })); P.forEach(p => { p.x = p.hx; p.y = p.hy; }); const seen = new Set();
    const st = () => +r.value < 34 ? 0 : +r.value < 67 ? 1 : 2;
    const upd = () => { o.textContent = ['منخفضة', 'متوسطة', 'مرتفعة'][st()]; const s = st(); seen.add(s); out.innerHTML = ['<b>صلبة</b>: الجسيمات متراصّة تهتز في أماكنها؛ شكل ثابت وحجم ثابت.', '<b>سائلة</b>: الجسيمات متقاربة تنزلق بعضها فوق بعض؛ حجم ثابت وشكل الإناء.', '<b>غازية</b>: الجسيمات متباعدة سريعة تملأ الإناء كله؛ لا شكل ولا حجم ثابت.'][s]; if (seen.size === 3) api.award && api.award(1); };
    r.oninput = upd; upd();
    loop(c, t => { g.clearRect(0, 0, 800, 300); g.strokeStyle = '#cfe'; g.lineWidth = 3; g.strokeRect(220, 20, 360, 270); const s = st(), e = +r.value / 100;
      P.forEach((p, i) => { if (s === 0) { p.x += (p.hx - p.x) * .2; p.y += (p.hy - p.y) * .2; p.x += Math.sin(t * 30 + i) * (1 + e * 4); p.y += Math.cos(t * 27 + i) * (1 + e * 4); }
        else { const sp = s === 1 ? 1.6 + e * 2 : 3 + e * 6; if (s === 1) p.vy += .08; p.vx += (Math.random() - .5) * .5; p.vy += (Math.random() - .5) * .5; const v = Math.hypot(p.vx, p.vy) || 1; p.vx = p.vx / v * sp; p.vy = p.vy / v * sp; p.x += p.vx; p.y += p.vy;
          if (p.x < 232) { p.x = 232; p.vx = Math.abs(p.vx); } if (p.x > 568) { p.x = 568; p.vx = -Math.abs(p.vx); } if (p.y > 278) { p.y = 278; p.vy = -Math.abs(p.vy); } const top = s === 1 ? 170 : 32; if (p.y < top) { p.y = top; p.vy = Math.abs(p.vy); } }
        g.fillStyle = `hsl(${210 - e * 190},80%,60%)`; g.beginPath(); g.arc(p.x, p.y, 9, 0, 7); g.fill(); });
      T(g, ['صلب', 'سائل', 'غاز'][s], 700, 150, '#fff', '800 30px Tajawal'); });
  },
  viscosity(host, api) {
    const d = box(host, 'سباق السوائل: اللزوجة', 'اختر سائلين ودرجة الحرارة ثم أطلق كرتين في الأنبوبين. أيهما يصل أولًا؟ (قيم تقريبية للتوضيح)', true);
    const L = [['الماء', 1, '#7fc4ff'], ['الزيت', 60, '#e8c45a'], ['العسل', 600, '#d98c1a']]; const s1 = seg(d, L.map(x => x[0]), 0), s2 = seg(d, L.map(x => x[0]), 2); const [r, o] = rng(d, 'درجة الحرارة', 10, 60, 20);
    const go = html(d, '<div class="ctl"><button class="sb p">▶ أطلق الكرتين</button></div>').querySelector('button'); const [c, g] = canvas(d, 800, 300); const out = html(d, '<div class="out">اللزوجة مقاومة السائل للجريان؛ كلما زادت قلّت سرعة سقوط الكرة.</div>');
    let a = 0, b = 2, y = [0, 0], run = false; segOn(s1, i => a = i); segOn(s2, i => b = i); r.oninput = () => o.textContent = AR(r.value) + '°س'; r.oninput();
    go.onclick = () => { y = [0, 0]; run = true; };
    loop(c, () => { g.clearRect(0, 0, 800, 300); const k = Math.pow(.5, (+r.value - 20) / 15); [a, b].forEach((li, j) => { const x = 260 + j * 280, vis = L[li][1] * k; if (run && y[j] < 230) y[j] += 6 / Math.sqrt(vis); g.fillStyle = L[li][2]; g.globalAlpha = .55; g.fillRect(x - 40, 40, 80, 250); g.globalAlpha = 1; g.strokeStyle = '#cfe'; g.strokeRect(x - 40, 40, 80, 250); g.fillStyle = '#ddd'; g.beginPath(); g.arc(x, 55 + y[j], 14, 0, 7); g.fill(); T(g, L[li][0], x, 28, '#fff', '800 17px Tajawal'); });
      if (run && y[0] >= 230 && y[1] >= 230) { run = false; out.innerHTML = 'وصلت الكرتان. كلما زادت لزوجة السائل قلت سرعة جريانه، وتقل لزوجة كثير من السوائل بارتفاع درجة حرارتها.'; api.award && api.award(1); } });
  },
  thermal(host, api) {
    const d = box(host, 'الطاقة الحرارية أم درجة الحرارة؟', 'كأسان من الماء: غيّر كمية الماء ودرجة الحرارة لكل منهما. درجة الحرارة = متوسط طاقة الجسيمات، والطاقة الحرارية = مجموعها.');
    const [m1, o1] = rng(d, 'كمية الكأس (أ)', 1, 10, 3), [t1, p1] = rng(d, 'حرارة (أ)', 10, 90, 70), [m2, o2] = rng(d, 'كمية الكأس (ب)', 1, 10, 9), [t2, p2] = rng(d, 'حرارة (ب)', 10, 90, 40);
    const [c, g] = canvas(d, 800, 260); const out = html(d, '<div class="out"></div>'); let n = 0;
    const upd = () => { o1.textContent = AR(m1.value * 50) + ' مل'; o2.textContent = AR(m2.value * 50) + ' مل'; p1.textContent = AR(t1.value) + '°س'; p2.textContent = AR(t2.value) + '°س'; const E1 = m1.value * (+t1.value + 273), E2 = m2.value * (+t2.value + 273);
      out.innerHTML = `الأعلى درجة حرارة: <b>${+t1.value === +t2.value ? 'متساويتان' : +t1.value > +t2.value ? 'الكأس (أ)' : 'الكأس (ب)'}</b> · الأكبر طاقة حرارية: <b>${Math.abs(E1 - E2) < 1 ? 'متساويتان' : E1 > E2 ? 'الكأس (أ)' : 'الكأس (ب)'}</b>${+t1.value !== +t2.value ? ' · عند تلامسهما تنتقل الحرارة من ' + (+t1.value > +t2.value ? '(أ) إلى (ب)' : '(ب) إلى (أ)') : ''}`; if (++n === 6) api.award && api.award(1); };
    [m1, t1, m2, t2].forEach(x => x.oninput = upd); upd();
    loop(c, t => { g.clearRect(0, 0, 800, 260); [[m1, t1, 230, 'أ'], [m2, t2, 570, 'ب']].forEach(([m, tt, x, n]) => { const h = 20 + m.value * 20, sp = +tt.value / 25; g.strokeStyle = '#cfe'; g.lineWidth = 3; g.strokeRect(x - 80, 30, 160, 222); g.fillStyle = `hsla(${220 - tt.value * 2.2},70%,55%,.45)`; g.fillRect(x - 78, 250 - h, 156, h);
      for (let i = 0; i < m.value * 6; i++) { const px = x - 70 + ((i * 41 + t * 40 * sp * (i % 3 + 1)) % 140), py = 245 - ((i * 23 + Math.sin(t * sp * 3 + i) * 8) % h); g.fillStyle = '#fff'; g.beginPath(); g.arc(px, Math.max(252 - h, py), 3.5, 0, 7); g.fill(); } T(g, 'الكأس (' + n + ')', x, 22, '#fff', '800 16px Tajawal'); }); });
  },
  heatcurve(host, api) {
    const d = box(host, 'منحنى التسخين: من الجليد إلى البخار (الشكل ١٠)', 'اضغط «سخّن» وتابع درجة الحرارة: لاحظ المرحلتين الأفقيتين عند الانصهار والغليان. يمكنك أيضًا التبريد.');
    const ui = html(d, '<div class="ctl"><button class="sb p" data-v="1">🔥 سخّن</button><button class="sb" data-v="-1">❄️ برّد</button><button class="sb" data-v="0">⏸ إيقاف</button></div>');
    const [c, g] = canvas(d, 800, 300); const out = html(d, '<div class="out"></div>'); let E = 0, v = 0, aw = false;
    ui.querySelectorAll('button').forEach(b => b.onclick = () => v = +b.dataset.v);
    const T_ = e => e < 20 ? -20 + e : e < 60 ? 0 : e < 160 ? (e - 60) : e < 260 ? 100 : 100 + (e - 260) * .8; // طاقة → درجة حرارة
    const ph = e => e < 20 ? ['جليد يسخن', 'صلب'] : e < 60 ? ['انصهار: درجة الحرارة ثابتة عند ٠°س', 'صلب + سائل'] : e < 160 ? ['ماء سائل يسخن', 'سائل'] : e < 260 ? ['غليان: درجة الحرارة ثابتة عند ١٠٠°س', 'سائل + غاز'] : ['بخار يسخن', 'غاز'];
    loop(c, () => { E = Math.max(0, Math.min(300, E + v * .6)); g.clearRect(0, 0, 800, 300); const X = e => 60 + e * 2.3, Y = t => 260 - (t + 20) * 1.6;
      g.strokeStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.moveTo(60, 20); g.lineTo(60, 260); g.lineTo(760, 260); g.stroke(); [0, 100].forEach(t => { g.setLineDash([4, 4]); g.beginPath(); g.moveTo(60, Y(t)); g.lineTo(760, Y(t)); g.stroke(); g.setLineDash([]); T(g, AR(t) + '°س', 30, Y(t) + 5, '#a9cbd6', '700 13px Tajawal'); });
      g.strokeStyle = '#8fe3e0'; g.lineWidth = 3; g.beginPath(); for (let e = 0; e <= E; e += 1) { e ? g.lineTo(X(e), Y(T_(e))) : g.moveTo(X(e), Y(T_(e))); } g.stroke(); g.lineWidth = 1;
      g.fillStyle = '#fff'; g.beginPath(); g.arc(X(E), Y(T_(E)), 6, 0, 7); g.fill(); T(g, 'الطاقة الحرارية المضافة →', 600, 290, '#a9cbd6', '700 13px Tajawal'); T(g, 'درجة الحرارة', 60, 14, '#a9cbd6', '700 13px Tajawal');
      const p = ph(E); out.innerHTML = `${p[0]} — الحالة: <b>${p[1]}</b> — درجة الحرارة ≈ <b>${F(T_(E))}°س</b>${v < 0 ? ' (عند التبريد: تكثف ثم تجمد، وتطلق المادة الطاقة)' : ''}`; if (!aw && E >= 300) { aw = true; api.award && api.award(2); } });
  },
});

/* ═════════ سلوك الموائع ═════════ */
Object.assign(SIMS, {
  pressure(host, api) {
    const d = box(host, 'حاسبة الضغط: الضغط = القوة ÷ المساحة', 'غيّر الوزن ومساحة التلامس: لاحظ مقدار انغراس القدم في الرمل. جرّب قيم الشكل ١٥: ٥٣٠ نيوتن على ٣٧ سم² ثم على ٣٣٥ سم².');
    const [f, fo] = rng(d, 'القوة (الوزن)', 100, 1000, 530, 10), [a, ao] = rng(d, 'المساحة', 10, 500, 37); const [c, g] = canvas(d, 800, 240); const out = html(d, '<div class="out"></div>'); let n = 0;
    const upd = () => { fo.textContent = AR(f.value) + ' نيوتن'; ao.textContent = AR(a.value) + ' سم²'; const P = f.value / a.value; out.innerHTML = `الضغط = ${AR(f.value)} ÷ ${AR(a.value)} = <b>${F(P, 1)} نيوتن/سم²</b> — ${P > 8 ? 'ضغط كبير: ينغرس في الرمل!' : P > 2 ? 'ضغط متوسط' : 'ضغط صغير: يتوزع الوزن على مساحة كبيرة'}`; if (++n === 5) api.award && api.award(1); };
    f.oninput = a.oninput = upd; upd();
    loop(c, () => { g.clearRect(0, 0, 800, 240); const P = f.value / a.value, w = 20 + a.value / 500 * 300, dep = Math.min(60, P * 4); g.fillStyle = '#d8b47a'; g.fillRect(0, 170, 800, 70); g.fillStyle = '#b08850'; g.fillRect(400 - w / 2, 170, w, dep);
      g.fillStyle = '#3d6fd0'; g.fillRect(400 - w / 2, 120 + dep, w, 50); T(g, '↓ ' + AR(f.value) + ' نيوتن', 400, 100 + dep, '#ffd24a', '800 18px Tajawal'); T(g, 'عمق الانغراس', 400 + w / 2 + 70, 190, '#fff', '700 13px Tajawal'); });
  },
  gaslaw(host, api) {
    const d = box(host, 'ضغط الغاز المحصور', 'حرّك المكبس لتغيير الحجم، أو غيّر درجة الحرارة، وراقب التصادمات بالجدران وقيمة الضغط (نسبيًّا).');
    const [v, vo] = rng(d, 'الحجم', 30, 100, 100), [t, to] = rng(d, 'درجة الحرارة', 0, 100, 25); const [c, g] = canvas(d, 800, 280); const out = html(d, '<div class="out"></div>');
    const P = Array.from({ length: 40 }, () => ({ x: Math.random(), y: Math.random(), a: Math.random() * 6.28 })); let hits = 0, rate = 0, n = 0;
    const upd = () => { vo.textContent = AR(v.value) + '٪'; to.textContent = AR(t.value) + '°س'; if (++n === 6) api.award && api.award(1); }; v.oninput = t.oninput = upd; upd();
    loop(c, () => { g.clearRect(0, 0, 800, 280); const W = 5 * v.value, sp = .004 + (+t.value + 273) / 373 * .008, x0 = 120; g.strokeStyle = '#cfe'; g.lineWidth = 4; g.strokeRect(x0, 30, 520, 220); g.fillStyle = '#5d7380'; g.fillRect(x0 + W, 30, 14, 220); g.fillRect(x0 + W + 14, 130, 120, 20);
      P.forEach(p => { p.x += Math.cos(p.a) * sp * 100 / v.value; p.y += Math.sin(p.a) * sp * 2.4; if (p.x < 0 || p.x > 1) { p.a = Math.PI - p.a; p.x = Math.max(0, Math.min(1, p.x)); hits++; } if (p.y < 0 || p.y > 1) { p.a = -p.a; p.y = Math.max(0, Math.min(1, p.y)); hits++; } g.fillStyle = `hsl(${200 - t.value * 1.8},80%,60%)`; g.beginPath(); g.arc(x0 + 8 + p.x * (W - 16), 38 + p.y * 204, 6, 0, 7); g.fill(); });
      rate = rate * .97 + hits * .03; hits = 0; const pr = (+t.value + 273) / 298 * 100 / v.value; out.innerHTML = `الضغط النسبي ≈ <b>${F(pr, 2)}</b> × الضغط الابتدائي — ${v.value < 100 ? 'نقص الحجم ← تصادمات أكثر ← ضغط أكبر (علاقة عكسية). ' : ''}${+t.value > 25 ? 'ارتفاع الحرارة ← جسيمات أسرع ← ضغط أكبر (علاقة طردية).' : ''}`;
      g.fillStyle = '#ffd24a'; g.fillRect(680, 250 - Math.min(200, pr * 60), 40, Math.min(200, pr * 60)); T(g, 'الضغط', 700, 270, '#ffd24a', '800 14px Tajawal'); });
  },
  buoyancy(host, api) {
    const d = box(host, 'يطفو أم ينغمر؟ قارن الكثافتين', 'اختر الجسم والسائل: الكثافة = الكتلة ÷ الحجم. إذا كانت كثافة الجسم أقل من كثافة السائل يطفو.');
    const O = [['خشب', 0.6, 30], ['ثلج', 0.92, 30], ['بلاستيك', 1.2, 20], ['ألومنيوم (١٣٫٥ جم، ٥٫٠ سم³)', 2.7, 5], ['حديد', 7.9, 10], ['زئبق (١٠٢ جم، ٧٫٤ سم³)', 13.8, 7.4]], LQ = [['ماء', 1.0, '#5fa8e8'], ['زيت', 0.9, '#e8c45a'], ['ماء مالح', 1.03, '#4f8fd0'], ['زئبق', 13.6, '#c0c4c8']];
    const s1 = seg(d, O.map(o => o[0])), s2 = seg(d, LQ.map(l => l[0])); const [c, g] = canvas(d, 800, 260); const out = html(d, '<div class="out"></div>'); let a = 0, b = 0, y = 0, seen = new Set();
    const upd = () => { const o = O[a], l = LQ[b]; seen.add(a + '' + b); out.innerHTML = `كثافة ${o[0].split(' (')[0]} ≈ <b>${F(o[1], 2)}</b> جم/سم³ · كثافة ${l[0]} ≈ <b>${F(l[1], 2)}</b> جم/سم³ ← ${o[1] < l[1] ? '<b class="ok">يطفو</b> (يغمر جزءًا منه حتى يزيح سائلًا وزنه يساوي وزنه)' : '<b class="no">ينغمر</b> (وزنه أكبر من قوة الطفو)'}`; if (seen.size >= 5) api.award && api.award(1); y = 0; };
    segOn(s1, i => { a = i; upd(); }); segOn(s2, i => { b = i; upd(); }); upd();
    loop(c, () => { g.clearRect(0, 0, 800, 260); const o = O[a], l = LQ[b], fl = o[1] < l[1], sub = Math.min(1, o[1] / l[1]); g.fillStyle = l[2]; g.globalAlpha = .55; g.fillRect(200, 90, 400, 160); g.globalAlpha = 1; g.strokeStyle = '#cfe'; g.lineWidth = 3; g.strokeRect(200, 30, 400, 220);
      const target = fl ? 90 - 60 + 60 * sub : 190; y += (target - y) * .05; g.fillStyle = '#b48a5a'; if (a >= 3) g.fillStyle = '#9aa4ad'; g.fillRect(370, y, 60, 60); T(g, o[0].split(' (')[0], 400, y + 36, '#0b2a38', '800 13px Tajawal');
      if (fl) { g.strokeStyle = '#7ee0b4'; g.lineWidth = 3; g.beginPath(); g.moveTo(450, y + 50); g.lineTo(450, y + 10); g.stroke(); T(g, 'قوة الطفو = الوزن', 520, y + 30, '#7ee0b4', '700 13px Tajawal'); } });
  },
  hydraulic(host, api) {
    const d = box(host, 'الرافعة الهيدروليكية (مبدأ باسكال)', 'أثّر بقوة على المكبس الصغير، وغيّر مساحة المكبس الكبير. الضغط ينتقل بالتساوي، والقوة = الضغط × المساحة. (قيم الشكل ٢٤: ٥٠٠ نيوتن، ١ م²، ٢٠ م²)');
    const [f, fo] = rng(d, 'القوة على المكبس الصغير (١ م²)', 100, 1000, 500, 50), [a, ao] = rng(d, 'مساحة المكبس الكبير', 1, 40, 20); const [c, g] = canvas(d, 800, 260); const out = html(d, '<div class="out"></div>'); let n = 0;
    const upd = () => { fo.textContent = AR(f.value) + ' نيوتن'; ao.textContent = AR(a.value) + ' م²'; const P = +f.value, F2 = P * a.value; out.innerHTML = `الضغط في السائل = ${AR(f.value)} ÷ ١ = <b>${AR(P)} نيوتن/م²</b> ← القوة على المكبس الكبير = ${AR(P)} × ${AR(a.value)} = <b>${AR(F2)} نيوتن</b>${F2 >= 10000 ? ' — تكفي لرفع السيارة!' : ''}`; if (++n === 4) api.award && api.award(1); };
    f.oninput = a.oninput = upd; upd();
    loop(c, () => { g.clearRect(0, 0, 800, 260); const lift = Math.min(50, f.value * a.value / 10000 * 30), wB = 60 + a.value * 6; g.fillStyle = '#c8402c'; g.globalAlpha = .6; g.fillRect(120, 120 + lift * .4, 50, 120); g.fillRect(120, 220, 450, 30); g.fillRect(520 - wB / 2 + 40, 120 - lift, wB, 130 + lift); g.globalAlpha = 1;
      g.fillStyle = '#5d7380'; g.fillRect(115, 110 + lift * .4, 60, 12); g.fillRect(520 - wB / 2 + 35, 108 - lift, wB + 10, 12); T(g, '🚗', 560, 100 - lift, '#fff', '60px serif'); T(g, '↓ ' + AR(f.value), 145, 100 + lift * .4, '#ffd24a', '800 16px Tajawal'); });
  },
});

/* ═════════ الفصل الرابع: الطاقة ═════════ */
Object.assign(SIMS, {
  kinetic(host, api) {
    const d = box(host, 'كرة البولنج والقوارير: الكتلة والسرعة', 'غيّر كتلة الكرة وسرعتها ثم دحرجها. كم قارورة تسقط؟ الطاقة الحركية تعتمد على الكتلة والسرعة.');
    const [m, mo] = rng(d, 'الكتلة', 1, 8, 4), [v, vo] = rng(d, 'السرعة', 1, 10, 5); const go = html(d, '<div class="ctl"><button class="sb p">🎳 دحرج الكرة</button></div>').querySelector('button');
    const [c, g] = canvas(d, 800, 220); const out = html(d, '<div class="out"></div>'); let x = 60, run = false, pins = [], tries = 0;
    const reset = () => { pins = Array.from({ length: 10 }, (_, i) => ({ x: 640 + Math.floor(i / 4) * 28 + (i % 4 > 2 ? 14 : 0), y: 70 + (i % 4) * 30, fall: 0 })); x = 60; };
    reset(); m.oninput = v.oninput = () => { mo.textContent = AR(m.value) + ' كجم'; vo.textContent = AR(v.value) + ' م/ث'; }; m.oninput();
    go.onclick = () => { reset(); run = true; };
    loop(c, () => { g.clearRect(0, 0, 800, 220); g.fillStyle = '#c9a46a'; g.fillRect(0, 40, 800, 150); const KE = .5 * m.value * v.value * v.value, n = Math.min(10, Math.round(KE / 20));
      if (run) { x += v.value * 1.6; if (x > 620) { run = false; pins.slice(0, n).forEach(p => p.fall = 1); tries++; out.innerHTML = `الطاقة الحركية = ½ × ${AR(m.value)} × ${AR(v.value)}² = <b>${F(KE)} جول</b> <span class="en">المعادلة إثراء</span> ← سقطت <b>${AR(n)}</b> قوارير. زد الكتلة أو السرعة لتُسقط أكثر.`; if (tries >= 3) api.award && api.award(1); } }
      pins.forEach(p => { g.save(); g.translate(p.x, p.y); g.rotate(p.fall * 1.3); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(0, 0, 7, 16, 0, 0, 7); g.fill(); g.fillStyle = '#c8402c'; g.fillRect(-7, -6, 14, 3); g.restore(); });
      g.fillStyle = '#1b2a40'; g.beginPath(); g.arc(Math.min(x, 620), 115, 10 + m.value * 2.5, 0, 7); g.fill(); });
  },
  energyball(host, api) {
    const d = box(host, 'قانون حفظ الطاقة: كرة مقذوفة إلى أعلى', 'اقذف الكرة وراقب تبادل طاقة الحركة وطاقة الوضع؛ المجموع ثابت (بإهمال مقاومة الهواء). فعّل الاحتكاك لترى تحوّل جزء منها إلى حرارة.');
    const ui = html(d, '<div class="ctl"><button class="sb p">⬆ اقذف الكرة</button><label><input type="checkbox"> مقاومة الهواء</label></div>'); const [c, g] = canvas(d, 800, 300); const out = html(d, '<div class="out"></div>');
    let h = 0, vy = 0, fly = false, heat = 0, done = false; const E0 = 100;
    ui.querySelector('button').onclick = () => { h = 0; vy = Math.sqrt(2 * 9.8 * 10); fly = true; heat = 0; };
    loop(c, () => { const fr = ui.querySelector('input').checked; if (fly) { const dt = 1 / 60; vy -= 9.8 * dt; if (fr) { const loss = .004 * vy * vy * Math.sign(vy); vy -= loss * dt * 10; } h += vy * dt; if (h <= 0) { h = 0; fly = false; if (!done) { done = true; api.award && api.award(1); } } }
      const PE = h / 10 * E0, KE = fly ? .5 * vy * vy / (9.8 * 10) * E0 : 0; heat = fly || h > 0 ? Math.max(0, E0 - PE - KE) : heat; g.clearRect(0, 0, 800, 300);
      g.fillStyle = '#3a6a3a'; g.fillRect(0, 270, 500, 30); const by = 260 - h * 22; g.fillStyle = '#ff8a3a'; g.beginPath(); g.arc(250, by, 14, 0, 7); g.fill();
      [['حركة', KE, '#8fe3e0'], ['وضع', PE, '#ffd24a'], ['حرارة', fr ? heat : 0, '#ff8a6a']].forEach(([n, val, col], i) => { const x = 560 + i * 75; g.fillStyle = col; g.fillRect(x, 270 - val * 2.3, 50, val * 2.3); T(g, n, x + 25, 292, col, '800 14px Tajawal'); });
      out.innerHTML = `طاقة الحركة: <b>${F(KE)}٪</b> · طاقة الوضع: <b>${F(PE)}٪</b>${fr ? ` · حرارية: <b>${F(heat)}٪</b>` : ''} · المجموع: <b>${F(KE + PE + (fr ? heat : 0))}٪</b> — ${h > 0 && Math.abs(vy) < .4 ? 'أقصى ارتفاع: طاقة الوضع أكبر ما يمكن!' : 'الطاقة الكلية ثابتة.'}`; });
  },
  powerplant(host, api) {
    const d = box(host, 'محطة توليد الكهرباء', 'اختر مصدر الطاقة وشغّل المحطة لتتبع سلسلة التحولات حتى المولد الكهربائي.');
    const SRC = [['نفط/غاز/فحم', ['كيميائية (الوقود)', 'حرارية (الماء)', 'حركية (البخار)', 'حركية (التوربين)', 'كهربائية (المولد)']], ['رياح', ['حركية (الرياح)', 'حركية (التوربين)', 'كهربائية (المولد)']], ['ماء جارٍ', ['وضع (ماء السد)', 'حركية (الماء)', 'حركية (التوربين)', 'كهربائية (المولد)']], ['نووية', ['نووية (الأنوية)', 'حرارية (الماء)', 'حركية (البخار)', 'حركية (التوربين)', 'كهربائية (المولد)']]];
    const s = seg(d, SRC.map(x => x[0])); const [c, g] = canvas(d, 800, 230); const out = html(d, '<div class="out"></div>'); let k = 0, seen = new Set([0]);
    const upd = () => { out.innerHTML = 'سلسلة التحولات: ' + SRC[k][1].map(x => `<b>${x}</b>`).join(' ← ') + (k === 1 || k === 2 ? ' — دون الحاجة إلى توليد بخار.' : ''); if (seen.size >= 3) api.award && api.award(1); };
    segOn(s, i => { k = i; seen.add(i); upd(); }); upd();
    loop(c, t => { g.clearRect(0, 0, 800, 230); const st = SRC[k][1], n = st.length, w = 760 / n; st.forEach((x, i) => { const cx = 20 + w * i + w / 2, on = ((t * .8) % (n + 1)) > i; g.fillStyle = on ? 'rgba(13,169,166,.35)' : 'rgba(255,255,255,.06)'; g.fillRect(cx - w / 2 + 6, 60, w - 12, 90); T(g, x.split(' (')[0], cx, 100, '#fff', '800 15px Tajawal'); T(g, '(' + x.split(' (')[1], cx, 125, '#8fe3e0', '700 13px Tajawal'); if (i < n - 1) T(g, '←', cx + w / 2, 110, '#ffd24a', '800 22px Tajawal'); });
      g.save(); g.translate(400, 190); g.rotate(t * 3); g.fillStyle = '#9ec8ff'; for (let b = 0; b < 4; b++) { g.rotate(Math.PI / 2); g.fillRect(0, -4, 28, 8); } g.restore(); T(g, 'التوربين', 450, 196, '#9ec8ff', '700 12px Tajawal'); });
  },
});

/* ═════════ الفصل الخامس: الدوران والمناعة ═════════ */
Object.assign(SIMS, {
  bloodtype(host, api) {
    const d = box(host, 'مختبر نقل الدم: هل الفصيلتان متوافقتان؟', 'اختر فصيلة المتبرع وفصيلة المستقبل (نظام ABO). تهاجم الأجسام المضادة في بلازما المستقبل مولّدات الضد الغريبة على خلايا المتبرع.');
    const G = { A: [['A'], ['B']], B: [['B'], ['A']], AB: [['A', 'B'], []], O: [[], ['A', 'B']] }, K = Object.keys(G);
    html(d, '<div class="small" style="color:#a9cbd6">المتبرّع:</div>'); const s1 = seg(d, K, 3); html(d, '<div class="small" style="color:#a9cbd6;margin-top:6px">المستقبِل:</div>'); const s2 = seg(d, K, 0);
    const [c, g] = canvas(d, 800, 240); const out = html(d, '<div class="out"></div>'); let a = 3, b = 0, seen = new Set();
    const ok = () => G[K[a]][0].every(x => !G[K[b]][1].includes(x));
    const upd = () => { const don = K[a], rec = K[b], bad = G[don][0].filter(x => G[rec][1].includes(x)); seen.add(a * 4 + b);
      out.innerHTML = `مولّدات الضد على خلايا المتبرع (${don}): <b>${G[don][0].join('، ') || 'لا يوجد'}</b> · الأجسام المضادة في بلازما المستقبل (${rec}): <b>${G[rec][1].map(x => 'مضاد ' + x).join('، ') || 'لا يوجد'}</b><br>${bad.length ? `<b class="no">غير متوافق ✘</b> — مضاد ${bad.join('، ')} يهاجم الخلايا فتتجمع وتتكوّن جلطات خطرة.` : '<b class="ok">متوافق ✔</b> — لا تهاجم الأجسام المضادة خلايا المتبرع.'}`; if (seen.size >= 6) api.award && api.award(2); };
    segOn(s1, i => { a = i; upd(); }); segOn(s2, i => { b = i; upd(); }); upd();
    loop(c, t => { g.clearRect(0, 0, 800, 240); const good = ok(); for (let i = 0; i < 14; i++) { const cl = good ? 0 : 1, x = good ? 120 + (i % 7) * 85 + Math.sin(t + i) * 6 : 330 + (i % 4) * 34 + Math.sin(t * 3 + i) * 2, y = good ? 70 + Math.floor(i / 7) * 90 + Math.cos(t + i) * 6 : 70 + Math.floor(i / 4) * 30;
        g.fillStyle = '#d6303a'; g.beginPath(); g.ellipse(x, y, 26, 26, 0, 0, 7); g.fill(); g.fillStyle = '#a81e28'; g.beginPath(); g.ellipse(x, y, 11, 11, 0, 0, 7); g.fill(); G[K[a]][0].forEach((m, k) => T(g, m, x - 14 + k * 28, y - 22, '#ffe36a', '800 13px Tajawal')); if (cl) { g.strokeStyle = '#ffe36a'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 30, y + 12); g.stroke(); } }
      T(g, ok() ? 'الخلايا متفرقة: توافق' : 'تجمّع الخلايا (تخثر): خطر!', 400, 225, ok() ? '#7ee0b4' : '#ffb4a8', '800 17px Tajawal'); });
  },
  heartflow(host, api) {
    const d = box(host, 'رحلة الدم في القلب والدورتين', 'اضغط «نبضة» لتتبع قطرة الدم خطوة خطوة: الأزرق فقير بالأكسجين، والأحمر غني بالأكسجين.');
    const ST = [['الأذين الأيمن', 'يدخل الدم الفقير بالأكسجين القادم من الجسم.', 330, 95, 0], ['البطين الأيمن', 'ينقبض فيضخ الدم إلى الرئتين.', 330, 175, 0], ['الرئتان', 'يتخلص الدم من ثاني أكسيد الكربون ويأخذ الأكسجين (الدورة الرئوية).', 400, 25, 1], ['الأذين الأيسر', 'يعود الدم الغني بالأكسجين من الرئتين.', 470, 95, 1], ['البطين الأيسر', 'أقوى الحجرات: يضخ الدم إلى جميع الجسم.', 470, 175, 1], ['أعضاء الجسم', 'يوصل الأكسجين والغذاء إلى الخلايا ويأخذ الفضلات (الدورة الجسمية) ثم يعود إلى الأذين الأيمن.', 400, 260, 0]];
    const go = html(d, '<div class="ctl"><button class="sb p">💓 نبضة (الخطوة التالية)</button></div>').querySelector('button'); const [c, g] = canvas(d, 800, 290); const out = html(d, '<div class="out">ابدأ من الأذين الأيمن.</div>'); let k = 0, p = 0, cnt = 0;
    go.onclick = () => { k = (k + 1) % ST.length; p = 0; out.innerHTML = `<b>${AR(k + 1)}. ${ST[k][0]}</b>: ${ST[k][1]}`; if (++cnt === 6) api.award && api.award(2); };
    loop(c, t => { g.clearRect(0, 0, 800, 290); const beat = 1 + Math.max(0, Math.sin(t * 6)) * .04; g.save(); g.translate(400, 140); g.scale(beat, beat); g.translate(-400, -140);
      g.fillStyle = '#5b2a8a'; g.globalAlpha = .25; g.fillRect(280, 60, 100, 160); g.fillStyle = '#c8402c'; g.fillRect(420, 60, 100, 160); g.globalAlpha = 1; g.strokeStyle = '#e6c8c8'; g.lineWidth = 3; g.strokeRect(280, 60, 240, 160); g.beginPath(); g.moveTo(400, 60); g.lineTo(400, 220); g.moveTo(280, 135); g.lineTo(520, 135); g.stroke(); g.restore();
      T(g, 'يمين', 250, 140, '#a9cbd6', '700 13px Tajawal'); T(g, 'يسار', 550, 140, '#a9cbd6', '700 13px Tajawal'); T(g, '🫁 الرئتان', 400, 22, '#9ec8ff', '800 15px Tajawal'); T(g, '🧍 أعضاء الجسم', 400, 284, '#ffd2a8', '800 15px Tajawal');
      ST.forEach((s, i) => { if (i < 2 || i === 3 || i === 4) T(g, s[0], s[2], s[3] - 18, '#fff', '700 12px Tajawal'); });
      p = Math.min(1, p + .03); const a = ST[(k + ST.length - 1) % ST.length], b = ST[k], x = a[2] + (b[2] - a[2]) * p, y = a[3] + (b[3] - a[3]) * p; g.fillStyle = b[4] ? '#ff3b3b' : '#3b6bff'; g.beginPath(); g.arc(x, y, 12, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 2; g.stroke(); });
  },
  immune(host, api) {
    const d = box(host, 'الاستجابة المناعية: المرة الأولى والثانية', 'أدخل مسبب المرض نفسه مرتين وقارن منحنى الأجسام المضادة: الاستجابة الثانية أسرع وأقوى بفضل الذاكرة المناعية.', true);
    const ui = html(d, '<div class="ctl"><button class="sb p" data-n="1">🦠 تعرّض أول</button><button class="sb" data-n="2">🦠 تعرّض ثانٍ</button><button class="sb" data-n="0">↺ إعادة</button></div>'); const [c, g] = canvas(d, 800, 260); const out = html(d, '<div class="out"></div>');
    let t = 0, e1 = -1, e2 = -1; ui.querySelectorAll('button').forEach(b => b.onclick = () => { const n = +b.dataset.n; if (!n) { t = 0; e1 = e2 = -1; out.textContent = ''; } else if (n === 1 && e1 < 0) e1 = t; else if (n === 2 && e1 >= 0 && e2 < 0) { e2 = t; } });
    const ab = x => { let v = 0; if (e1 >= 0 && x > e1) { const s = x - e1 - 7; v += s > 0 ? 30 * Math.exp(-((s - 8) ** 2) / 40) : 0; } if (e2 >= 0 && x > e2) { const s = x - e2 - 2; v += s > 0 ? 95 * Math.exp(-((s - 6) ** 2) / 60) : 0; } return v; };
    loop(c, () => { if (e1 >= 0) t = Math.min(80, t + .06); g.clearRect(0, 0, 800, 260); g.strokeStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.moveTo(50, 20); g.lineTo(50, 230); g.lineTo(780, 230); g.stroke();
      g.strokeStyle = '#7ee0b4'; g.lineWidth = 3; g.beginPath(); for (let x = 0; x <= t; x += .5) { const X = 50 + x * 9, Y = 230 - ab(x) * 2; x ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.stroke(); g.lineWidth = 1;
      [e1, e2].forEach((e, i) => { if (e >= 0) { g.strokeStyle = '#ff8a6a'; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(50 + e * 9, 20); g.lineTo(50 + e * 9, 230); g.stroke(); g.setLineDash([]); T(g, i ? 'تعرّض ثانٍ' : 'تعرّض أول', 50 + e * 9, 16, '#ff8a6a', '700 12px Tajawal'); } });
      T(g, 'الأجسام المضادة', 90, 40, '#a9cbd6', '700 12px Tajawal'); T(g, 'الزمن (أيام) →', 720, 250, '#a9cbd6', '700 12px Tajawal');
      if (e2 >= 0 && t > e2 + 12) { out.innerHTML = 'في التعرّض الثاني: ارتفعت الأجسام المضادة <b>أسرع وأكثر</b> لأن الجسم «تذكّر» مولّد الضد؛ وهذه فكرة <b>المناعة</b> و<b>التطعيم</b>.'; api.award && api.award(2); } else if (e1 >= 0) out.innerHTML = 'الاستجابة الأولى بطيئة: يحتاج الجسم إلى أيام ليتعرّف مولّد الضد وينتج الأجسام المضادة.'; });
  },
});

/* ═════════ الفصل السادس: الهضم والتنفس والإخراج ═════════ */
Object.assign(SIMS, {
  digestpath(host, api) {
    const d = box(host, 'رحلة اللقمة في القناة الهضمية', 'اضغط «التالي» لتتبع اللقمة: ما نوع الهضم في كل عضو؟ وما الذي يُمتص؟');
    const O = [['الفم', 'ميكانيكي (الأسنان واللسان) وكيميائي (إنزيم اللعاب يهضم النشا جزئيًّا)', '#e98a8a'], ['المريء', 'لا هضم: تنتقل اللقمة بالحركة الدودية', '#d77a6a'], ['المعدة', 'ميكانيكي (انقباض العضلات) وكيميائي (حمض الهيدروكلوريك والببسين للبروتينات) ← الكيموس', '#c9605a'], ['الأمعاء الدقيقة', 'معظم الهضم الكيميائي في الاثني عشر (عصارة البنكرياس والصفراء) ثم امتصاص الغذاء عبر الخملات', '#e8b25a'], ['الأمعاء الغليظة', 'امتصاص الماء؛ بكتيريا تصنع فيتامين ك وفيتامينات ب', '#b5845a'], ['المستقيم', 'تخزين الفضلات وإخراجها', '#8a6a4a']];
    const go = html(d, '<div class="ctl"><button class="sb p">▶ التالي</button></div>').querySelector('button'); const [c, g] = canvas(d, 800, 230); const out = html(d, '<div class="out">اللقمة في الفم.</div>'); let k = 0, x = 0, cnt = 0;
    const show = () => out.innerHTML = `<b>${O[k][0]}</b>: ${O[k][1]}`; show();
    go.onclick = () => { k = (k + 1) % O.length; show(); if (++cnt === O.length) api.award && api.award(1); };
    loop(c, t => { g.clearRect(0, 0, 800, 230); const W = 760 / O.length; O.forEach((o, i) => { const cx = 20 + W * i + W / 2; g.fillStyle = o[2]; g.globalAlpha = i === k ? 1 : .45; g.beginPath(); g.ellipse(cx, 110, W / 2 - 8, i === 2 ? 50 : i === 3 ? 26 : 34, 0, 0, 7); g.fill(); g.globalAlpha = 1; T(g, o[0], cx, 190, i === k ? '#fff' : '#a9cbd6', '800 14px Tajawal'); });
      const tx = 20 + W * k + W / 2; x += (tx - x) * .08; g.fillStyle = '#ffe36a'; g.beginPath(); g.arc(x + Math.sin(t * 8) * 3, 110, 10 - k, 0, 7); g.fill(); });
  },
  breathing(host, api) {
    const d = box(host, 'نموذج الحجاب الحاجز (الشهيق والزفير)', 'اسحب المنزلق: انقباض الحجاب الحاجز (إلى أسفل) يزيد حجم الصدر فيقل الضغط ويدخل الهواء.');
    const [r, o] = rng(d, 'الحجاب الحاجز', 0, 100, 0); const [c, g] = canvas(d, 800, 280); const out = html(d, '<div class="out"></div>'); let last = 0, flips = 0;
    const upd = () => { const v = +r.value; o.textContent = v > 50 ? 'منقبض (إلى أسفل)' : 'منبسط (إلى أعلى)'; out.innerHTML = v > 50 ? '<b>شهيق</b>: الحجاب الحاجز ينقبض وينزل، يزداد حجم التجويف الصدري ويقل الضغط فيندفع الهواء إلى الرئتين.' : '<b>زفير</b>: الحجاب الحاجز ينبسط ويرتفع، يقل الحجم ويزداد الضغط فيخرج الهواء.'; if ((v > 50) !== (last > 50)) { if (++flips === 4) api.award && api.award(1); } last = v; };
    r.oninput = upd; upd();
    loop(c, t => { g.clearRect(0, 0, 800, 280); const v = +r.value / 100, dy = 140 + v * 60, sc = .75 + v * .3; g.strokeStyle = '#cfe'; g.lineWidth = 3; g.beginPath(); g.moveTo(260, 30); g.lineTo(260, 250); g.moveTo(540, 30); g.lineTo(540, 250); g.stroke();
      g.strokeStyle = '#ddd'; g.beginPath(); g.moveTo(400, 0); g.lineTo(400, 60); g.lineTo(340, 90); g.moveTo(400, 60); g.lineTo(460, 90); g.stroke();
      [[340, 1], [460, -1]].forEach(([x]) => { g.fillStyle = '#e8828a'; g.beginPath(); g.ellipse(x, 120, 55 * sc, 70 * sc, 0, 0, 7); g.fill(); });
      g.strokeStyle = '#c8402c'; g.lineWidth = 8; g.beginPath(); g.moveTo(262, 230); g.quadraticCurveTo(400, 230 - (1 - v) * 90 - 0, 538, 230); g.stroke(); g.lineWidth = 1; T(g, 'الحجاب الحاجز', 400, 262, '#ff8a6a', '800 14px Tajawal');
      const ph = (t * 1.5) % 1; g.fillStyle = '#9ec8ff'; for (let i = 0; i < 3; i++) T(g, v > .5 ? '↓' : '↑', 400 + (i - 1) * 18, v > .5 ? 10 + ph * 40 : 50 - ph * 40, '#9ec8ff', '800 20px Tajawal');
      T(g, v > .5 ? 'شهيق' : 'زفير', 680, 140, '#fff', '800 30px Tajawal'); });
  },
  kidney(host, api) {
    const d = box(host, 'الترشيح في النفرون (مرحلتان)', 'اضغط «رشّح» لتتابع مكوّنات الدم: ما الذي يغادر الدم في الترشيح الأول؟ وما الذي يُعاد امتصاصه؟');
    const ITEM = [['خلايا الدم', '#d6303a', 0, 0], ['البروتينات', '#c98aff', 0, 0], ['الماء', '#5fa8e8', 1, 1], ['السكر', '#ffe36a', 1, 1], ['الأملاح', '#e6e6e6', 1, 1], ['الفضلات (اليوريا)', '#a87d48', 1, 0]];
    const ui = html(d, '<div class="ctl"><button class="sb p">▶ رشّح</button><button class="sb">↺</button></div>'); const [c, g] = canvas(d, 800, 270); const out = html(d, '<div class="out">الدم يدخل من الشريان الكلوي إلى الشعيرات في التركيب الكأسي.</div>'); let st = 0, p = 0;
    ui.querySelectorAll('button')[0].onclick = () => { st = Math.min(2, st + 1); p = 0; out.innerHTML = st === 1 ? '<b>الترشيح الأول</b>: يغادر الماء والسكر والأملاح والفضلات الدم إلى التركيب الكأسي، وتبقى خلايا الدم والبروتينات في الدم.' : '<b>الترشيح الثاني (إعادة الامتصاص)</b>: تعيد الشعيرات المحيطة بالقناة معظم الماء والسكر والأملاح إلى الدم، ويبقى في القناة البول: الفضلات والماء والأملاح الزائدة.'; if (st === 2) api.award && api.award(2); };
    ui.querySelectorAll('button')[1].onclick = () => { st = 0; p = 0; out.innerHTML = 'الدم يدخل من الشريان الكلوي إلى الشعيرات في التركيب الكأسي.'; };
    loop(c, t => { g.clearRect(0, 0, 800, 270); p = Math.min(1, p + .015); g.strokeStyle = '#d6303a'; g.lineWidth = 14; g.globalAlpha = .4; g.beginPath(); g.moveTo(30, 60); g.lineTo(770, 60); g.stroke(); g.strokeStyle = '#e8c45a'; g.beginPath(); g.moveTo(200, 200); g.lineTo(770, 200); g.stroke(); g.globalAlpha = 1; g.lineWidth = 1;
      g.strokeStyle = '#e8c45a'; g.lineWidth = 3; g.beginPath(); g.arc(150, 130, 60, -.6, 3.7); g.stroke(); g.lineWidth = 1; T(g, 'الدم', 60, 45, '#ff8a8a', '800 14px Tajawal'); T(g, 'التركيب الكأسي', 150, 135, '#e8c45a', '700 12px Tajawal'); T(g, 'القناة ← البول', 700, 230, '#e8c45a', '800 14px Tajawal');
      ITEM.forEach((it, i) => { const x0 = 60 + i * 40; let x = x0, y = 60;
        if (st >= 1 && it[2]) { x = 120 + i * 12; y = 60 + 120 * (st === 1 ? p : 1); } if (st === 2 && it[2]) { x = 260 + i * 70 + p * 60; y = it[3] ? 200 - 140 * p : 200; }
        if (st === 0) x = 60 + i * 40 + ((t * 60 + i * 30) % 120); g.fillStyle = it[1]; g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); T(g, it[0], 650, 92 + i * 15, it[1], '700 12px Tajawal', 'right'); }); });
  },
});
