// محاكيات الجزء الثاني (ب): الخلايا والحيوانات والبيئة والموارد — تعمل دون إنترنت
import { box, canvas, loop, html, ARX as AR } from './sims9.js';
import { rng, seg, aw } from './sims7s2a.js';
const quiz = (d, api, key, items, cats, intro) => {
  // مصنِّف بالضغط: items [[نص, فئة]]، cats [أسماء]
  const w = html(d, '<div class="out"></div>'); let i = 0, ok = 0;
  const bar = html(d, '<div class="seg" style="margin-top:8px"></div>');
  cats.forEach((c, k) => { const b = document.createElement('button'); b.textContent = c; b.onclick = () => ans(k); bar.appendChild(b); });
  const show = () => { w.innerHTML = i < items.length ? (intro || 'صنّف') + ': <b>' + items[i][0] + '</b>' : '✅ أنهيتَ التصنيف: ' + AR(ok) + ' من ' + AR(items.length); if (i >= items.length) { bar.innerHTML = '<button class="sb p">إعادة</button>'; bar.firstChild.onclick = () => { location.hash = location.hash; i = 0; ok = 0; bar.innerHTML = ''; cats.forEach((c, k) => { const b = document.createElement('button'); b.textContent = c; b.onclick = () => ans(k); bar.appendChild(b); }); show(); }; if (ok === items.length) aw(api, 1, key); } };
  const ans = k => { if (i >= items.length) return; const good = items[i][1] === k; if (good) ok++; w.innerHTML = (good ? '<span class="ok">صحيح ✓</span> ' : '<span class="no">الصحيح: ' + cats[items[i][1]] + '</span> ') + '— ' + (items[i][2] || ''); i++; setTimeout(show, 1300); };
  show();
};
const bg = (g, w, h, c) => { g.fillStyle = c; g.fillRect(0, 0, w, h); };
export const SIMS_B = {
  micro(host, api) {
    const d = box(host, 'قوة التكبير في المجهر المركب', 'اختر العدسة الشيئية وراقب تكبير الخلايا وضيق مجال الرؤية. (افتراض: العدسة العينية ×١٠)', true);
    const [c, g] = canvas(d, 800, 300); const out = html(d, '<div class="out"></div>'); let z = 4;
    seg(d, ['×٤', '×١٠', '×٤٠'], i => { z = [4, 10, 40][i]; out.innerHTML = 'التكبير الكلي = العينية ١٠ × الشيئية ' + AR(z) + ' = <b>' + AR(z * 10) + '</b>'; aw(api, 1, 'mi'); }, 0);
    loop(c, t => { bg(g, 800, 300, '#0a1a22'); g.save(); g.beginPath(); g.arc(400, 150, 140, 0, 7); g.clip(); bg(g, 800, 300, '#e8f3ea'); const s = z / 4 * 14;
      for (let x = -400; x < 400; x += s * 2.2) for (let y = -300; y < 300; y += s * 2.2) { const X = 400 + x + (y / s % 2 ? s : 0), Y = 150 + y; g.strokeStyle = '#2e7d4f'; g.lineWidth = Math.max(1, s / 10); g.strokeRect(X - s, Y - s, s * 2, s * 2); g.fillStyle = '#7bbf8e'; g.beginPath(); g.arc(X, Y, s * .35, 0, 7); g.fill(); }
      g.restore(); g.strokeStyle = '#555'; g.lineWidth = 6; g.beginPath(); g.arc(400, 150, 140, 0, 7); g.stroke(); });
  },
  photo(host, api) {
    const d = box(host, 'البناء الضوئي', 'غيّر شدة الضوء وكمية ثاني أكسيد الكربون وراقب إنتاج الأكسجين والغذاء.', true);
    const [c, g] = canvas(d, 800, 300); const L = rng(host, d, 'الضوء', 0, 10, 6), C = rng(host, d, 'CO₂', 0, 10, 6); const out = html(d, '<div class="out"></div>'); const B = [];
    loop(c, t => { const r = Math.min(+L.value, +C.value); bg(g, 800, 300, '#0a2a2f'); g.fillStyle = '#2d9a52'; g.beginPath(); g.ellipse(400, 190, 150, 60, 0, 0, 7); g.fill(); g.fillStyle = '#ffd43b'; g.beginPath(); g.arc(90, 60, 14 + +L.value * 2, 0, 7); g.fill();
      if (Math.random() < r / 12) B.push([380 + Math.random() * 40, 160]); g.fillStyle = '#bfefff'; B.forEach(b => { b[1] -= 1.5; g.beginPath(); g.arc(b[0], b[1], 5, 0, 7); g.fill(); }); while (B.length && B[0][1] < 40) B.shift();
      g.fillStyle = '#fff'; g.font = '800 18px Tajawal'; g.textAlign = 'center'; g.fillText('أكسجين ↑', 400, 30); g.fillText('ثاني أكسيد الكربون + ماء + ضوء ← غذاء + أكسجين', 400, 280);
      out.innerHTML = 'معدل البناء الضوئي <b>' + AR(r) + '/١٠</b> — يحدّه العامل الأقل: ' + (+L.value < +C.value ? 'الضوء' : +L.value > +C.value ? 'ثاني أكسيد الكربون' : 'كلاهما'); });
  },
  onion(host, api) {
    const d = box(host, 'خلايا البصل بالمجهر', 'أضف الصبغة لترى النواة. (التفصيل تقريبي)', true);
    const [c, g] = canvas(d, 800, 300); let st = false; const out = html(d, '<div class="out">بدون صبغة: حدود الخلايا واضحة والنواة شبه شفافة.</div>');
    seg(d, ['بدون صبغة', 'بصبغة اليود'], i => { st = i === 1; out.innerHTML = st ? 'بالصبغة تظهر <b>النواة</b> داكنة في كل خلية.' : 'بدون صبغة: حدود الخلايا واضحة والنواة شبه شفافة.'; aw(api, 1, 'on'); });
    loop(c, () => { bg(g, 800, 300, '#eef3e4'); for (let r = 0; r < 4; r++) for (let q = 0; q < 8; q++) { const x = 40 + q * 95 + (r % 2) * 40, y = 20 + r * 70; g.strokeStyle = '#8a9a5b'; g.lineWidth = 2; g.strokeRect(x, y, 85, 62); g.fillStyle = st ? '#6b3f8c' : 'rgba(140,150,110,.25)'; g.beginPath(); g.arc(x + 30 + (q % 3) * 12, y + 30, 8, 0, 7); g.fill(); } });
  },
  symmetry(host, api) {
    const d = box(host, 'أنواع التماثل', 'اختر شكلًا واضغط «اقطع» لترى هل تنتج نصفان متشابهان.', true);
    const [c, g] = canvas(d, 800, 300); const out = html(d, '<div class="out"></div>'); let k = 0, ang = 0, cut = false;
    const info = ['تماثل شعاعي: أي قطع يمر بالمركز يعطي نصفين متشابهين (قنديل البحر).', 'تماثل جانبي: خط واحد فقط يقسم الجسم نصفين متماثلين (الفراشة).', 'عدم تماثل: لا يوجد خط يقسمه إلى نصفين متماثلين (الإسفنج).'];
    seg(d, ['شعاعي', 'جانبي', 'غير متماثل'], i => { k = i; cut = false; out.innerHTML = info[i]; aw(api, 1, 'sy'); });
    html(d, '<div class="seg"><button class="sb p" id="sycut">اقطع</button></div>').firstChild.onclick = () => { cut = !cut; };
    loop(c, t => { bg(g, 800, 300, '#10303b'); g.save(); g.translate(400, 150); g.fillStyle = '#6fd0c8';
      if (k === 0) { for (let i = 0; i < 8; i++) { g.rotate(Math.PI / 4); g.beginPath(); g.ellipse(0, 70, 22, 60, 0, 0, 7); g.fill(); } g.beginPath(); g.arc(0, 0, 40, 0, 7); g.fill(); }
      else if (k === 1) { g.fillStyle = '#e59a52'; g.beginPath(); g.ellipse(-70, -20, 80, 50, .4, 0, 7); g.ellipse(70, -20, 80, 50, -.4, 0, 7); g.ellipse(-55, 50, 55, 38, -.3, 0, 7); g.ellipse(55, 50, 55, 38, .3, 0, 7); g.fill(); g.fillStyle = '#4a3016'; g.fillRect(-7, -60, 14, 140); }
      else { g.fillStyle = '#d8c58a'; g.beginPath(); g.moveTo(-90, 60); g.bezierCurveTo(-110, -30, -30, -90, 10, -50); g.bezierCurveTo(60, -100, 120, -20, 80, 60); g.closePath(); g.fill(); }
      g.restore(); if (cut) { const a = k === 0 ? t * .8 : k === 1 ? 0 : t * .8; g.strokeStyle = '#ff6b6b'; g.lineWidth = 4; g.setLineDash([10, 8]); g.beginPath(); g.moveTo(400 - Math.sin(a) * 140, 150 - Math.cos(a) * 140); g.lineTo(400 + Math.sin(a) * 140, 150 + Math.cos(a) * 140); g.stroke(); g.setLineDash([]); g.fillStyle = '#fff'; g.font = '800 18px Tajawal'; g.textAlign = 'center'; g.fillText(k === 2 ? 'النصفان غير متشابهين مهما قطعت' : k === 1 ? 'نصفان متشابهان فقط عند هذا الخط' : 'نصفان متشابهان بأي اتجاه', 400, 290); } });
  },
  spongeflow(host, api) {
    const d = box(host, 'تدفق الماء في الإسفنج', 'يدخل الماء من المسام الصغيرة وتحتجز الخلايا الطوقية الغذاء ثم يخرج من الفوهة العليا.');
    const [c, g] = canvas(d, 800, 320); const r = rng(host, d, 'سرعة التدفق', 1, 10, 4); const P = []; for (let i = 0; i < 60; i++) P.push([Math.random(), Math.random()]);
    loop(c, () => { bg(g, 800, 320, '#0b3b56'); g.fillStyle = '#e0c36a'; g.beginPath(); g.moveTo(300, 300); g.lineTo(300, 90); g.quadraticCurveTo(400, 30, 500, 90); g.lineTo(500, 300); g.closePath(); g.fill(); g.fillStyle = '#b9923a'; g.fillRect(360, 60, 80, 220);
      g.fillStyle = '#fff'; g.font = '700 16px Tajawal'; g.textAlign = 'center'; g.fillText('الفوهة', 400, 24); g.fillText('مسام', 250, 200); g.fillText('خلايا طوقية', 400, 300);
      P.forEach(p => { p[0] += +r.value * .0016; p[1] = p[1]; if (p[0] > 1) { p[0] = 0; p[1] = Math.random(); } const x = 60 + p[0] * 240; const inside = p[0] > .96 ? 1 : 0; let X = x, Y = 100 + p[1] * 180; if (p[0] > .75) { const q = (p[0] - .75) / .25; X = 300 + q * 100; Y = (100 + p[1] * 180) * (1 - q) + 180 * q - q * q * 150; } g.fillStyle = '#9fe0ff'; g.beginPath(); g.arc(X, Y, 3, 0, 7); g.fill(); }); });
  },
  metamorph(host, api) {
    const d = box(host, 'التحول الكامل وغير الكامل', 'اختر الحشرة وتقدّم بمراحل حياتها.');
    const out = html(d, '<div class="out"></div>'); let k = 0, s = 0; const [c, g] = canvas(d, 800, 200);
    const S = [['بيضة', 'يرقة', 'خادرة (شرنقة)', 'حشرة بالغة'], ['بيضة', 'حورية', 'حشرة بالغة']];
    const info = ['تحول كامل: أربع مراحل (الفراشة)، واليرقة لا تشبه البالغة.', 'تحول غير كامل: ثلاث مراحل (الجراد)، والحورية تشبه البالغة.'];
    const draw = () => { bg(g, 800, 200, '#10303b'); S[k].forEach((n, i) => { const x = 100 + i * (600 / (S[k].length - 1)); g.fillStyle = i <= s ? '#6fd0c8' : 'rgba(255,255,255,.15)'; g.beginPath(); g.arc(x, 90, 34, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = '800 16px Tajawal'; g.textAlign = 'center'; g.fillText(n, x, 160); }); out.innerHTML = '<b>' + info[k] + '</b>'; };
    seg(d, ['فراشة', 'جرادة'], i => { k = i; s = 0; draw(); });
    html(d, '<div class="seg"><button class="sb p">المرحلة التالية ←</button></div>').firstChild.onclick = () => { s = (s + 1) % S[k].length; draw(); aw(api, 1, 'me'); }; draw();
  },
  swimbladder(host, api) {
    const d = box(host, 'مثانة السباحة', 'غيّر كمية الغاز في مثانة السمكة وراقب طفوها أو غوصها.');
    const [c, g] = canvas(d, 800, 320); const r = rng(host, d, 'الغاز', 0, 10, 5); const out = html(d, '<div class="out"></div>'); let y = 160;
    loop(c, () => { const v = +r.value; y += (160 - (v - 5) * 22 - y) * .04; bg(g, 800, 320, '#0b4a6e'); g.fillStyle = '#e8b94c'; g.beginPath(); g.ellipse(400, y, 90, 36, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(490, y); g.lineTo(540, y - 26); g.lineTo(540, y + 26); g.fill(); g.fillStyle = 'rgba(255,255,255,.8)'; g.beginPath(); g.ellipse(400, y, 20 + v * 4, 10 + v * 1.6, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = '700 14px Tajawal'; g.fillText('مثانة السباحة', 360, y + 4);
      out.innerHTML = v > 6 ? 'غاز أكثر ← تقل الكثافة ← <b>تصعد</b> السمكة.' : v < 4 ? 'غاز أقل ← تزيد الكثافة ← <b>تغوص</b> السمكة.' : 'توازن: تبقى السمكة في عمقها.'; });
  },
  frogcycle(host, api) {
    const d = box(host, 'دورة حياة الضفدع', 'حرّك المنزلق لترى مراحل التحول من البيضة إلى الضفدع البالغ.');
    const [c, g] = canvas(d, 800, 260); const r = rng(host, d, 'الزمن', 0, 3, 0); const out = html(d, '<div class="out"></div>');
    const N = ['بيضة في الماء', 'شرغوف بخياشيم وذيل', 'ضفدع صغير (تنمو الأرجل ويقصر الذيل)', 'ضفدع بالغ برئتين يعيش على اليابسة والماء'];
    loop(c, () => { const s = Math.round(+r.value); bg(g, 800, 260, '#10303b'); g.fillStyle = '#7ec26b'; g.save(); g.translate(400, 130);
      if (s === 0) { g.fillStyle = '#cfe8cf'; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(-60 + (i % 3) * 60, -40 + Math.floor(i / 3) * 40, 16, 0, 7); g.fill(); g.fillStyle = '#233'; g.beginPath(); g.arc(-60 + (i % 3) * 60, -40 + Math.floor(i / 3) * 40, 5, 0, 7); g.fill(); g.fillStyle = '#cfe8cf'; } }
      else if (s === 1) { g.beginPath(); g.ellipse(0, 0, 50, 32, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(50, 0); g.lineTo(130, -12); g.lineTo(130, 12); g.fill(); }
      else if (s === 2) { g.beginPath(); g.ellipse(0, 0, 55, 36, 0, 0, 7); g.fill(); g.fillRect(-40, 30, 20, 40); g.fillRect(20, 30, 20, 40); g.beginPath(); g.moveTo(55, 0); g.lineTo(90, 0); g.lineTo(55, 8); g.fill(); }
      else { g.beginPath(); g.ellipse(0, 0, 75, 48, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(-60, 20); g.lineTo(-110, 70); g.lineTo(-70, 70); g.lineTo(-30, 40); g.fill(); g.beginPath(); g.moveTo(60, 20); g.lineTo(110, 70); g.lineTo(70, 70); g.lineTo(30, 40); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(35, -35, 12, 0, 7); g.fill(); }
      g.restore(); out.innerHTML = '<b>' + N[s] + '</b>'; if (s === 3) aw(api, 1, 'fr'); });
  },
  lift(host, api) {
    const d = box(host, 'قوة الرفع في جناح الطائر', 'غيّر زاوية الجناح وسرعة الهواء وراقب قوة الرفع. (نموذج مبسّط)', true);
    const [c, g] = canvas(d, 800, 300); const a = rng(host, d, 'زاوية الجناح', 0, 20, 8, 1, '°'), v = rng(host, d, 'سرعة الهواء', 1, 10, 5); const out = html(d, '<div class="out"></div>');
    loop(c, t => { const L = Math.min(20, (+a.value) * (+v.value) / 10 * 1.1) * (+a.value > 16 ? .5 : 1); bg(g, 800, 300, '#0b3550'); g.save(); g.translate(400, 150); g.rotate(-+a.value * Math.PI / 180); g.fillStyle = '#e8d9b0'; g.beginPath(); g.ellipse(0, 0, 150, 16, 0, 0, 7); g.fill(); g.restore();
      g.strokeStyle = 'rgba(160,230,255,.7)'; for (let i = 0; i < 7; i++) { const y = 60 + i * 30; g.beginPath(); for (let x = 0; x < 800; x += 10) { const dy = Math.exp(-Math.pow((x - 400) / 140, 2)) * -(+a.value) * (y < 150 ? 1.4 : .5); g.lineTo(x + ((t * +v.value * 60) % 20), y + dy); } g.stroke(); }
      g.strokeStyle = '#7ee0b4'; g.lineWidth = 5; g.beginPath(); g.moveTo(400, 150); g.lineTo(400, 150 - L * 5); g.stroke(); g.lineWidth = 1; out.innerHTML = 'قوة الرفع ≈ <b>' + AR(L.toFixed(1)) + '</b> وحدة' + (+a.value > 16 ? ' — الزاوية كبيرة: يضطرب الهواء ويقل الرفع.' : ''); });
  },
  teeth(host, api) {
    const d = box(host, 'أسنان الثدييات وغذاؤها', 'اختر نوع الغذاء لترى شكل الأسنان.', true);
    const [c, g] = canvas(d, 800, 240); const out = html(d, '<div class="out"></div>'); let k = 0;
    const I = ['آكلات اللحوم: أنياب حادة وقواطع لتمزيق اللحم (الأسد).', 'آكلات الأعشاب: قواطع لقطع النبات وأضراس عريضة للطحن (البقرة).', 'آكلات اللحوم والنبات: خليط من الأنواع (الإنسان).'];
    seg(d, ['لاحمة', 'عاشبة', 'قارتة'], i => { k = i; out.innerHTML = '<b>' + I[i].split(':')[0] + '</b>:' + I[i].split(':')[1]; aw(api, 1, 'te'); });
    loop(c, () => { bg(g, 800, 240, '#10303b'); g.fillStyle = '#f4efdc'; for (let i = 0; i < 12; i++) { const x = 130 + i * 50, mid = i > 3 && i < 8; g.beginPath(); if (k === 0) { if (mid) { g.moveTo(x, 60); g.lineTo(x + 18, 60); g.lineTo(x + 9, 150); } else { g.moveTo(x, 60); g.lineTo(x + 40, 60); g.lineTo(x + 20, 105); } } else if (k === 1) { if (mid) { g.rect(x, 60, 44, 40); } else { g.rect(x, 60, 44, 90); } } else { if (i === 5 || i === 6) { g.moveTo(x, 60); g.lineTo(x + 30, 60); g.lineTo(x + 15, 130); } else if (mid) { g.rect(x, 60, 40, 60); } else { g.moveTo(x, 60); g.lineTo(x + 40, 60); g.lineTo(x + 20, 100); } } g.fill(); } });
  },
  spine(host, api) {
    const d = box(host, 'العمود الفقري', 'حرّك المنزلق لثني السلسلة، ثم جرّب نموذجًا بلا فقرات.');
    const [c, g] = canvas(d, 800, 280); const r = rng(host, d, 'الانثناء', 0, 10, 0); let k = 0; const out = html(d, '<div class="out"></div>');
    seg(d, ['عمود فقري (فقرات)', 'قضيب صلب'], i => { k = i; aw(api, 1, 'sp'); });
    loop(c, () => { bg(g, 800, 280, '#10303b'); let x = 120, y = 140, a = 0; const b = +r.value * (k === 0 ? 3.2 : 0) * Math.PI / 180; for (let i = 0; i < 14; i++) { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = k === 0 ? '#f4efdc' : '#aab'; g.fillRect(0, -16, k === 0 ? 38 : 50, 32); if (k === 0) { g.fillStyle = '#10303b'; g.fillRect(36, -16, 3, 32); } g.restore(); x += Math.cos(a) * (k === 0 ? 40 : 50); y += Math.sin(a) * (k === 0 ? 40 : 50); a += b; }
      out.innerHTML = k === 0 ? 'الفقرات تسمح بالانثناء وتحمي الحبل العصبي بداخلها.' : 'القضيب الصلب لا ينثني.'; });
  },
  ecocomp(host, api) {
    const d = box(host, 'حيوي أم لاحيوي؟', 'صنّف مكونات النظام البيئي.');
    quiz(d, api, 'ec', [['أشعة الشمس', 1, 'من العوامل اللاحيوية.'], ['شجرة', 0, 'مخلوق حي.'], ['الماء', 1, 'غير حي.'], ['فطر', 0, 'مخلوق حي.'], ['التربة', 1, 'غير حية.'], ['بعوضة', 0, 'مخلوق حي.']], ['حيوي', 'لاحيوي']);
  },
  popgrowth(host, api) {
    const d = box(host, 'نمو الجماعة والعوامل المحددة', 'غيّر كمية الغذاء (عامل محدد) وراقب عدد الأرانب. (نموذج مبسّط)', true);
    const [c, g] = canvas(d, 800, 300); const F = rng(host, d, 'الغذاء', 1, 10, 5); const out = html(d, '<div class="out"></div>'); let n = 5, H = [];
    loop(c, () => { const K = +F.value * 20; n += .02 * n * (1 - n / K) * 3; n = Math.max(2, n); H.push(n); if (H.length > 400) H.shift(); bg(g, 800, 300, '#10303b'); g.strokeStyle = '#8fe3e0'; g.beginPath(); H.forEach((v, i) => g.lineTo(60 + i * 1.8, 280 - v * 1.3)); g.stroke(); g.setLineDash([6, 6]); g.strokeStyle = '#ffb4a8'; g.beginPath(); g.moveTo(60, 280 - K * 1.3); g.lineTo(780, 280 - K * 1.3); g.stroke(); g.setLineDash([]); g.fillStyle = '#fff'; g.font = '700 15px Tajawal'; g.fillText('الحد الأقصى', 80, 270 - K * 1.3);
      out.innerHTML = 'عدد الأرانب ≈ <b>' + AR(Math.round(n)) + '</b> — الجماعة لا تنمو بلا حدود؛ يحدّها الغذاء.'; });
  },
  foodweb(host, api) {
    const d = box(host, 'شبكة غذائية', 'اضغط على مخلوق لترى من يأكله ومن يأكل.');
    const [c, g] = canvas(d, 800, 320); const out = html(d, '<div class="out">اضغط على أي مخلوق.</div>');
    const N = [['الشمس', 400, 25, 'ش'], ['عشب', 150, 110, 'م'], ['نبات', 400, 110, 'م'], ['جندب', 150, 200, 'س'], ['أرنب', 400, 200, 'س'], ['قطة', 650, 290, 'ق'], ['طائر', 150, 290, 'ق'], ['فطر', 650, 110, 'ح']];
    const E = [[1, 3], [2, 3], [2, 4], [3, 6], [4, 5], [6, 5]]; let sel = -1;
    c.onclick = ev => { const r = c.getBoundingClientRect(), x = (ev.clientX - r.left) * 800 / r.width, y = (ev.clientY - r.top) * 320 / r.height; N.forEach((n, i) => { if (Math.hypot(n[1] - x, n[2] - y) < 36) sel = i; }); if (sel >= 0) { const eat = E.filter(e => e[1] === sel).map(e => N[e[0]][0]), eaten = E.filter(e => e[0] === sel).map(e => N[e[1]][0]); out.innerHTML = '<b>' + N[sel][0] + '</b> — يتغذى على: ' + (eat.join('، ') || 'تصنع غذاءها أو تتغذى على الميت') + ' | يأكله: ' + (eaten.join('، ') || 'لا أحد'); aw(api, 1, 'fw'); } };
    loop(c, () => { bg(g, 800, 320, '#0d3a2a'); g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 2; E.forEach(e => { g.beginPath(); g.moveTo(N[e[0]][1], N[e[0]][2]); g.lineTo(N[e[1]][1], N[e[1]][2]); g.stroke(); });
      N.forEach((n, i) => { g.fillStyle = i === sel ? '#ffd43b' : n[3] === 'م' || n[3] === 'ش' ? '#58b86a' : n[3] === 'ح' ? '#c08a5a' : '#6fd0c8'; g.beginPath(); g.arc(n[1], n[2], 30, 0, 7); g.fill(); g.fillStyle = '#042'; g.font = '800 15px Tajawal'; g.textAlign = 'center'; g.fillText(n[0], n[1], n[2] + 5); }); });
  },
  energymix(host, api) {
    const d = box(host, 'مصادر الطاقة', 'اضغط على مصدر لترى نسبته ونوعه (من الشكل ٦ في الكتاب).');
    const [c, g] = canvas(d, 800, 300); const out = html(d, '<div class="out"></div>'); let sel = 0;
    const S = [['نفط خام', 39, '#d98a2b', 'غير متجدد'], ['فحم', 22, '#555', 'غير متجدد'], ['غاز طبيعي', 23, '#e0463f', 'غير متجدد'], ['طاقة نووية', 8, '#e8d24a', 'يعتمد على خام لا يتجدد'], ['أخرى', 8, '#79c26b', 'تشمل مصادر أخرى']];
    seg(d, S.map(s => s[0]), i => { sel = i; out.innerHTML = '<b>' + S[i][0] + '</b>: ' + AR(S[i][1]) + '٪ من حاجتنا للطاقة — ' + S[i][3]; aw(api, 1, 'en'); });
    loop(c, () => { bg(g, 800, 300, '#10303b'); let a0 = -Math.PI / 2; S.forEach((s, i) => { const a1 = a0 + s[1] / 100 * 6.2832; g.fillStyle = s[2]; g.beginPath(); g.moveTo(400, 150); g.arc(400, 150, i === sel ? 130 : 115, a0, a1); g.fill(); a0 = a1; }); g.fillStyle = '#fff'; g.font = '800 16px Tajawal'; g.textAlign = 'center'; g.fillText('١٠٠٪ = حاجتنا من الطاقة', 400, 292); });
  },
  recycle(host, api) {
    const d = box(host, 'ترشيد أم إعادة استخدام أم تدوير؟', 'صنّف كل تصرف.');
    quiz(d, api, 'rc', [['إطفاء الأضواء غير الضرورية', 0, 'ترشيد استهلاك الطاقة.'], ['استخدام حقيبة قماش مرات عدة', 1, 'استعمال الشيء نفسه مرة أخرى.'], ['صهر الزجاج وصنع آنية جديدة', 2, 'تغيير الشكل.'], ['شراء منتج دون علبة', 0, 'يقلل الفضلات.'], ['استخدام ورق قديم في التغليف', 1, 'إعادة استخدام.'], ['تحويل بقايا الطعام إلى دبال', 2, 'تدوير بالتحلل.']], ['ترشيد', 'إعادة استخدام', 'تدوير']);
  }
};
