// محاكيات الوحدة الثانية (المادة وتغيّراتها، الذرات والعناصر) — العلوم، الأول المتوسط
import { box, canvas, loop, html, ARX as AR } from './sims9.js';
const F = (n, d = 1) => AR((Math.round(n * 10 ** d) / 10 ** d).toFixed(d).replace(/\.0+$/, '').replace(/(\.\d*?)0+$/, '$1'));
const T = (g, s, x, y, o = {}) => { g.save(); g.fillStyle = o.c || '#e6f2f5'; g.font = `${o.w || 800} ${o.s || 18}px Tajawal`; g.textAlign = o.a || 'center'; g.direction = 'rtl'; g.fillText(s, x, y); g.restore(); };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); };
const dot = (g, x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
const once = (api, k, msg) => { const s = once.s ||= new Set(); if (!s.has(k)) { s.add(k); api.award && api.award(1, msg); } };
const seg = (ui, sel, b) => ui.querySelectorAll(sel).forEach(x => x.classList.toggle('on', x === b));

export const SIMS_B = {
  /* ── الكثافة (ص ٨٥) ── */
  density(host, api) {
    const d = box(host, 'الكثافة = الكتلة ÷ الحجم', 'غيّرِ الكتلةَ والحجم، واحسبِ الكثافة، ثم ضعِ الجسمَ في الماء (كثافتُه ١ جم/سم³).');
    const ui = html(d, '<div><div class="ctl"><label>الكتلة (جم)</label><input type="range" min="10" max="800" step="10" value="200" data-k="m"><output></output></div><div class="ctl"><label>الحجم (سم³)</label><input type="range" min="20" max="400" step="10" value="250" data-k="v"><output></output></div></div>');
    const [c, g] = canvas(d, 800, 250); const out = html(d, '<div class="out"></div>'); const R = {}; ui.querySelectorAll('input').forEach(r => R[r.dataset.k] = r); let y = 60;
    const upd = () => { R.m.nextElementSibling.textContent = AR(R.m.value) + ' جم'; R.v.nextElementSibling.textContent = AR(R.v.value) + ' سم³'; const D = R.m.value / R.v.value; out.innerHTML = `الكثافة = ${AR(R.m.value)} ÷ ${AR(R.v.value)} = <b>${F(D, 2)} جم/سم³</b> — ${D < 1 ? 'أقلُّ من كثافةِ الماء ⟸ <b>يطفو</b>' : D > 1 ? 'أكبرُ من كثافةِ الماء ⟸ <b>يغوص</b>' : 'تساوي كثافةَ الماء ⟸ يبقى معلّقًا'}`; if (D > 1) once(api, 'den', 'حسبتَ الكثافة'); };
    ui.oninput = () => { upd(); y = 60; }; upd();
    loop(c, () => { const W = 800, D = R.m.value / R.v.value, s = 30 + Math.cbrt(R.v.value) * 8; g.clearRect(0, 0, W, 250); g.fillStyle = 'rgba(80,160,230,.35)'; g.fillRect(250, 90, 300, 150); g.strokeStyle = '#a9cbd6'; g.lineWidth = 3; g.strokeRect(250, 30, 300, 210);
      const target = D < 1 ? 90 - s / 2 + s * D : D > 1 ? 238 - s / 2 : 165; y += (target - y) * .05; const sh = 40 + Math.min(1, D / 3) * 120 | 0;
      g.fillStyle = `rgb(${200 - sh / 2},${120 + sh / 3},${60 + sh / 4})`; rr(g, 400 - s / 2, y - s / 2, s, s, 6); g.fill(); T(g, 'ماء', 520, 115, { s: 14, c: '#bfe6ff' });
      T(g, F(D, 2) + ' جم/سم³', 130, 130, { s: 26, c: '#ffcf3a' }); T(g, 'كثافة الجسم', 130, 100, { s: 15 }); T(g, '١ جم/سم³', 670, 130, { s: 22, c: '#8fd0ff' }); T(g, 'كثافة الماء', 670, 100, { s: 15 }); });
  },

  /* ── حركة الدقائق (ص ٨٦–٨٧) ── */
  particles(host, api) {
    const d = box(host, 'حركةُ الدقائق في حالاتِ المادة', 'اخترِ الحالةَ وغيّرْ درجةَ الحرارة؛ لاحظْ حركةَ الدقائقِ والمسافاتِ بينها.');
    const ui = html(d, '<div><div class="seg"><button data-k="0" class="on">صلبة</button><button data-k="1">سائلة</button><button data-k="2">غازية</button></div><div class="ctl"><label>درجة الحرارة</label><input type="range" min="1" max="10" value="4"><output></output></div></div>');
    const [c, g] = canvas(d, 800, 280); const out = html(d, '<div class="out"></div>'); const r = ui.querySelector('input'); let k = 0, P = [], seen = new Set();
    const M = ['تهتزُّ الدقائقُ في أماكنِها وتبقى متقاربةً جدًّا ⟸ <b>شكلٌ وحجمٌ ثابتان</b>.', 'الدقائقُ متقاربةٌ لكنّها تنزلقُ بعضُها فوق بعض ⟸ <b>حجمٌ ثابت، والشكلُ يأخذُ شكلَ الوعاء</b>.', 'الدقائقُ متباعدةٌ وتتحرّكُ بسرعةٍ عالية ⟸ <b>تنتشرُ لتملأَ الوعاءَ كلَّه</b> (لا شكلَ ولا حجمَ ثابتين).'];
    const init = () => { P = []; for (let i = 0; i < 48; i++) { const col = i % 8, row = i / 8 | 0; P.push(k === 0 ? { hx: 300 + col * 26, hy: 250 - row * 26, x: 0, y: 0 } : k === 1 ? { x: 260 + Math.random() * 280, y: 160 + Math.random() * 100, vx: Math.random() - .5, vy: Math.random() - .5 } : { x: 220 + Math.random() * 360, y: 30 + Math.random() * 230, vx: Math.random() * 2 - 1, vy: Math.random() * 2 - 1 }); } out.innerHTML = M[k]; seen.add(k); if (seen.size === 3) once(api, 'part', 'قارنتَ حالاتِ المادة'); };
    ui.onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; k = +b.dataset.k; seg(ui, '[data-k]', b); init(); };
    r.oninput = () => r.nextElementSibling.textContent = r.value > 6 ? 'مرتفعة' : r.value < 4 ? 'منخفضة' : 'متوسطة'; r.oninput(); init();
    loop(c, t => { const W = 800, v = +r.value; g.clearRect(0, 0, W, 280); g.strokeStyle = '#a9cbd6'; g.lineWidth = 3; g.strokeRect(210, 20, 380, 252);
      P.forEach((p, i) => { if (k === 0) { p.x = p.hx + Math.sin(t * 20 + i) * v * .5; p.y = p.hy + Math.cos(t * 17 + i * 2) * v * .5; }
        else { const sp = v * (k === 1 ? .35 : 1); p.x += p.vx * sp; p.y += p.vy * sp; const top = k === 1 ? 140 : 30; if (p.x < 222 || p.x > 578) p.vx *= -1; if (p.y < top || p.y > 262) p.vy *= -1; p.x = Math.max(222, Math.min(578, p.x)); p.y = Math.max(top, Math.min(262, p.y)); if (k === 1) { p.vx += (Math.random() - .5) * .2; p.vy += (Math.random() - .5) * .2; const n = Math.hypot(p.vx, p.vy) || 1; p.vx /= n; p.vy /= n; } }
        dot(g, p.x, p.y, 11, ['#e8963a', '#3a9fe0', '#9fd0ff'][k]); }); });
  },

  /* ── منحنى التسخين (ص ٨٨–٨٩) ── */
  heatcurve(host, api) {
    const d = box(host, 'سخّنِ الجليد: درجتا الانصهارِ والغليان', 'اضغطْ «سخّن» وراقبْ درجةَ الحرارة: لماذا تثبتُ عند صفر°س وعند ١٠٠°س؟');
    const ui = html(d, '<div class="seg"><button class="sb p" data-go>🔥 سخّن</button><button class="sb" data-r>↺ إعادة</button></div>'); const [c, g] = canvas(d, 800, 300); const out = html(d, '<div class="out">جليدٌ عند −٢٠°س.</div>');
    // مراحل: تسخين الجليد، انصهار، تسخين الماء، غليان، تسخين البخار
    const S = [[0, -20, 0, 'تسخين الجليد'], [1, 0, 0, 'انصهار: صلب ⟵⟶ سائل'], [2, 0, 100, 'تسخين الماء السائل'], [3, 100, 100, 'غليان: سائل ⟵⟶ غاز'], [1, 100, 120, 'تسخين بخار الماء']];
    let on = false, q = 0; const tot = S.reduce((a, s) => a + s[0] + 1, 0);
    ui.onclick = e => { if (e.target.closest('[data-go]')) on = true; if (e.target.closest('[data-r]')) { on = false; q = 0; } };
    const at = q => { let a = 0; for (const s of S) { const L = s[0] + 1; if (q <= a + L) return [s, (q - a) / L, a]; a += L; } return [S[4], 1, tot]; };
    loop(c, () => { const W = 800; if (on) q = Math.min(tot, q + .012); g.clearRect(0, 0, W, 300); const gx = 80, gy = 260, gw = 640, gh = 220, Y = T0 => gy - (T0 + 20) / 140 * gh;
      g.strokeStyle = '#a9cbd6'; g.lineWidth = 2; g.beginPath(); g.moveTo(gx, gy - gh); g.lineTo(gx, gy); g.lineTo(gx + gw, gy); g.stroke(); [0, 100].forEach(v => { g.setLineDash([5, 5]); g.beginPath(); g.moveTo(gx, Y(v)); g.lineTo(gx + gw, Y(v)); g.stroke(); g.setLineDash([]); T(g, AR(v) + '°س', gx - 30, Y(v) + 5, { s: 14 }); });
      T(g, 'درجة الحرارة', gx + 10, gy - gh - 8, { s: 14, a: 'right' }); T(g, 'الزمن (الطاقة المكتسبة) ←', gx + gw - 60, gy + 24, { s: 14 });
      g.strokeStyle = '#ffcf3a'; g.lineWidth = 4; g.beginPath(); for (let x = 0; x <= q; x += .02) { const [s, f] = at(x); const Tm = s[1] + (s[2] - s[1]) * f; const px = gx + x / tot * gw; x ? g.lineTo(px, Y(Tm)) : g.moveTo(px, Y(Tm)); } g.stroke();
      const [s, f] = at(q), Tm = s[1] + (s[2] - s[1]) * f; dot(g, gx + q / tot * gw, Y(Tm), 7, '#fff');
      out.innerHTML = `${s[3]} — <b>${F(Tm, 0)}°س</b>` + (s[1] === s[2] ? ' — تثبتُ درجةُ الحرارةِ لأنّ الطاقةَ تُستهلَكُ في تغييرِ الحالة.' : ''); if (q >= tot) { on = false; once(api, 'hc', 'رسمتَ منحنى التسخين'); } });
  },

  /* ── الصدأ (ص ٩٤) ── */
  rusting(host, api) {
    const d = box(host, 'متى يصدأُ الحديد؟', 'ضعْ مسمارًا في كلِّ ظرف، ثم مرّرِ الأيام: الصدأُ يحتاجُ إلى الأكسجين والماء معًا.', true);
    const ui = html(d, '<div><div class="ctl"><label>الأيام</label><input type="range" min="0" max="14" value="0"><output></output></div></div>'); const [c, g] = canvas(d, 800, 270); const out = html(d, '<div class="out"></div>'); const r = ui.querySelector('input');
    const C = [['هواء جاف', 0], ['ماء بلا أكسجين', 0], ['هواء + ماء', 1], ['مسمار مدهون', 0]];
    r.oninput = () => { r.nextElementSibling.textContent = AR(r.value) + ' يوم'; out.innerHTML = +r.value ? 'صدئَ المسمارُ فقط حين توافرَ <b>الأكسجينُ والماءُ معًا</b> ⟸ يتكوّنُ <b>أكسيدُ الحديد (الصدأ)</b>: تغيّرٌ كيميائي. والدهانُ يمنعُ وصولَهما.' : 'مسامير جديدة لامعة.'; if (+r.value >= 10) once(api, 'rust', 'استنتجتَ شروطَ الصدأ'); }; r.oninput();
    loop(c, () => { const W = 800, D = +r.value; g.clearRect(0, 0, W, 270); C.forEach((cc, i) => { const x = 110 + i * 195; g.strokeStyle = '#a9cbd6'; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 55, 40); g.lineTo(x - 55, 210); g.lineTo(x + 55, 210); g.lineTo(x + 55, 40); g.stroke();
      if (i === 1 || i >= 2) { g.fillStyle = 'rgba(80,160,230,.35)'; g.fillRect(x - 53, i === 1 ? 70 : 140, 106, i === 1 ? 138 : 68); } if (i === 1) { g.fillStyle = 'rgba(230,200,60,.6)'; g.fillRect(x - 53, 60, 106, 12); }
      const rust = cc[1] ? Math.min(1, D / 10) : 0; g.fillStyle = i === 3 ? '#4a7ac0' : `rgb(${150 + rust * 30},${150 - rust * 80},${150 - rust * 120})`; g.fillRect(x - 5, 80, 10, 120); g.fillRect(x - 14, 76, 28, 8);
      if (rust) for (let k = 0; k < rust * 25; k++) dot(g, x - 6 + ((k * 7) % 13), 90 + (k * 37) % 110, 3, '#a0441c'); T(g, cc[0], x, 245, { s: 20 }); }); });
  },

  /* ── دلائل التغير الكيميائي (ص ٩٥–٩٦) ── */
  evidence(host, api) {
    const d = box(host, 'تغيّرٌ كيميائيٌّ أم فيزيائي؟', 'لكلِّ موقف: ابحثْ عن الدلائل (حرارة، ضوء، غاز، لون، رائحة، صوت) ثم صنّفْه.');
    const Q = [['🪵 احتراقُ الخشبِ في المدفأة', 1, 'حرارة وضوء ونواتج جديدة (رماد)'], ['🥗 خفقُ السلطةِ في الخلّاط', 0, 'تبدو مختلفةً لكن لم تتكوّنْ موادُّ جديدة'], ['🎂 خَبزُ الكعكة', 1, 'فقاعاتُ غاز، وتغيّرُ اللونِ والرائحة'], ['🧊 انصهارُ مكعّبِ جليد', 0, 'تغيّرٌ في الحالةِ فقط'], ['🍎 تحوّلُ لونِ التفاحةِ المقشّرةِ إلى البنّي', 1, 'تغيّرُ اللون بتفاعلِها مع أكسجينِ الهواء'], ['🥄 فقدانُ إناءِ الفضةِ بريقَه', 1, 'تفاعلُ الفضةِ مع موادَّ في الهواء'], ['📄 طيُّ ورقةٍ وتمزيقُها', 0, 'تغيّرٌ في الشكلِ والحجمِ فقط'], ['🍬 تسخينُ السكرِ حتى يصبحَ أسودَ', 1, 'مادةٌ جديدةٌ تختلفُ في لونِها وطعمِها']];
    let i = 0, sc = 0; const card = html(d, '<div class="out" style="font-size:20px;text-align:center;padding:16px"></div>'); const ui = html(d, '<div class="seg" style="justify-content:center"><button data-k="1">تغيّر كيميائي</button><button data-k="0">تغيّر فيزيائي</button></div>'); const out = html(d, '<div class="out"></div>');
    const show = () => card.textContent = Q[i][0];
    ui.onclick = e => { const b = e.target.closest('button'); if (!b || i >= Q.length) return; const ok = +b.dataset.k === Q[i][1]; if (ok) sc++; out.innerHTML = (ok ? '<span class="ok">✅ صحيح</span> — ' : '<span class="no">✗ ليس كذلك</span> — ') + Q[i][2]; i++; setTimeout(() => { if (i < Q.length) show(); else { card.textContent = '🏆 ' + AR(sc) + ' / ' + AR(Q.length); if (sc >= 6) once(api, 'evd', 'ميّزتَ دلائلَ التغيّر'); } }, 900); };
    show();
  },

  /* ── حفظ الكتلة (ص ٩٨ – ١٠٨) ── */
  masscons(host, api) {
    const d = box(host, 'قانونُ حفظِ الكتلة', 'زِنِ الدورقَ قبل التفاعلِ وبعده — مرّةً وهو مغلق، ومرّةً وهو مفتوح. ماذا تلاحظ؟');
    const ui = html(d, '<div class="seg"><button data-o="0" class="on">🔒 دورق مغلق</button><button data-o="1">🔓 دورق مفتوح</button><button class="sb p" data-go>⚗ اقلبِ الأنبوبَ (التفاعل)</button><button class="sb" data-r>↺</button></div>'); const [c, g] = canvas(d, 800, 280); const out = html(d, '<div class="out">الكتلةُ قبل التفاعل.</div>');
    let open = 0, t = -1, seen = new Set(); const m0 = 250.0, gas = 1.8;
    ui.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.o) { open = +b.dataset.o; seg(ui, '[data-o]', b); t = -1; } if (b.hasAttribute('data-go')) { t = 0; seen.add(open); } if (b.hasAttribute('data-r')) t = -1; };
    loop(c, () => { const W = 800; g.clearRect(0, 0, W, 280); if (t >= 0) t = Math.min(1, t + .006); const lost = open && t > 0 ? gas * t : 0, m = m0 - lost;
      g.fillStyle = '#3a4a54'; g.fillRect(250, 235, 300, 20); g.fillStyle = '#0b1a22'; rr(g, 330, 240, 140, 30, 6); g.fill(); T(g, F(m, 1) + ' جم', 400, 263, { s: 20, c: '#7ee0b4' });
      g.strokeStyle = '#cfe6ee'; g.lineWidth = 3; g.beginPath(); g.moveTo(370, 60); g.lineTo(370, 110); g.lineTo(300, 230); g.lineTo(500, 230); g.lineTo(430, 110); g.lineTo(430, 60); g.stroke();
      if (!open) { g.fillStyle = '#8a6a4a'; g.fillRect(364, 48, 72, 16); }
      const mix = t > 0 ? Math.min(1, t * 3) : 0; g.fillStyle = `rgba(${80 + mix * 140},${160 - mix * 40},${230 - mix * 170},.6)`; g.beginPath(); g.moveTo(330, 180); g.lineTo(470, 180); g.lineTo(500, 230); g.lineTo(300, 230); g.fill();
      g.save(); g.translate(400, 150); g.rotate(t >= 0 ? Math.min(1, t * 4) * 2.2 : 0); g.strokeStyle = '#fff'; g.strokeRect(-8, -40, 16, 60); g.fillStyle = 'rgba(240,200,60,.8)'; if (t < 0) g.fillRect(-7, -5, 14, 24); g.restore();
      if (t > 0 && t < 1) for (let k = 0; k < 8; k++) { const yy = 220 - ((t * 400 + k * 30) % 160); dot(g, 360 + k * 10, open ? yy - 40 : Math.max(120, yy), 4, 'rgba(255,255,255,.6)'); }
      if (t >= 1) { out.innerHTML = open ? `نقصتِ الكتلةُ إلى <b>${F(m, 1)} جم</b> لأنّ الغازَ الناتجَ خرجَ إلى الهواء — الكتلةُ لم تَفنَ بل غادرتِ الدورق.` : `الكتلةُ قبل التفاعلِ = بعدَه = <b>${F(m0, 1)} جم</b>: <b>المادةُ لا تفنى ولا تُستحدَث</b> (قانون حفظ الكتلة — لافوازييه).`; if (seen.size === 2) once(api, 'mc', 'تحقّقتَ من حفظِ الكتلة'); } });
  },

  /* ── تطور نموذج الذرة (ص ١٠٨–١١٠) ── */
  atommodels(host, api) {
    const d = box(host, 'تطوّرُ نموذجِ الذرّة', 'تنقّلْ بين النماذجِ بالترتيبِ الزمني، ولاحظْ ما أضافَه كلُّ عالِم.');
    const N = [['دالتون', 'كرةٌ مصمتةٌ لا تتجزّأ؛ ذرّاتُ العنصرِ الواحدِ متماثلة.'], ['طومسون', 'كرةٌ موجبةُ الشحنةِ تنتشرُ فيها الإلكتروناتُ السالبة (تجربةُ الأشعةِ المهبطية).'], ['رذرفورد', 'نواةٌ صغيرةٌ جدًّا موجبةٌ تتركّزُ فيها الكتلة، ومعظمُ الذرّةِ فراغ، والإلكتروناتُ حولَها.'], ['بور', 'الإلكتروناتُ تدورُ حولَ النواةِ في <b>مستوياتِ طاقةٍ</b> محدّدة.'], ['السحابة الإلكترونية', 'لا مساراتٌ محدّدة؛ منطقةٌ تزدادُ فيها <b>احتماليةُ</b> وجودِ الإلكترون قربَ النواة.']];
    const ui = html(d, `<div class="seg">${N.map((n, i) => `<button data-k="${i}"${i ? '' : ' class="on"'}>${AR(i + 1)}. ${n[0]}</button>`).join('')}</div>`); const [c, g] = canvas(d, 800, 300); const out = html(d, '<div class="out"></div>');
    let k = 0, seen = new Set([0]); const show = () => out.innerHTML = `<b>${N[k][0]}:</b> ${N[k][1]}`; show();
    ui.onclick = e => { const b = e.target.closest('button'); if (!b) return; k = +b.dataset.k; seg(ui, 'button', b); show(); seen.add(k); if (seen.size === 5) once(api, 'am', 'تتبّعتَ تطوّرَ النموذج'); };
    const rnd = Array.from({ length: 300 }, (_, i) => [Math.random() * 7, Math.abs((Math.random() + Math.random() + Math.random() - 1.5)) * 120]);
    loop(c, t => { const W = 800, cx = 400, cy = 150; g.clearRect(0, 0, W, 300);
      if (k === 0) { const gr = g.createRadialGradient(cx - 30, cy - 30, 10, cx, cy, 110); gr.addColorStop(0, '#b0b8c0'); gr.addColorStop(1, '#4a525a'); g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, 110, 0, 7); g.fill(); }
      else if (k === 1) { g.fillStyle = '#c0504a'; g.beginPath(); g.arc(cx, cy, 115, 0, 7); g.fill(); for (let i = 0; i < 14; i++) { const a = i * 2.4, rr2 = 25 + (i * 37) % 80; dot(g, cx + Math.cos(a) * rr2, cy + Math.sin(a) * rr2, 9, '#3a6fd8'); T(g, '−', cx + Math.cos(a) * rr2, cy + Math.sin(a) * rr2 + 6, { s: 16 }); } T(g, '+', cx + 60, cy - 70, { s: 22 }); T(g, '+', cx - 70, cy + 40, { s: 22 }); }
      else if (k === 2) { dot(g, cx, cy, 8, '#e0402a'); for (let i = 0; i < 6; i++) { const a = t * (1 + i * .2) + i; dot(g, cx + Math.cos(a) * (60 + i * 15), cy + Math.sin(a * 1.3) * (40 + i * 12), 5, '#3a8fe0'); } T(g, 'نواة', cx, cy - 16, { s: 13 }); T(g, 'فراغ', cx + 140, cy + 100, { s: 14, c: '#8fb6c2' }); }
      else if (k === 3) { dot(g, cx, cy, 14, '#e0402a'); [50, 85, 120].forEach((r0, i) => { g.strokeStyle = 'rgba(143,227,224,.5)'; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, r0, 0, 7); g.stroke(); for (let j = 0; j < [2, 8, 3][i]; j++) { const a = t * (1.6 - i * .4) + j * 6.283 / [2, 8, 3][i]; dot(g, cx + Math.cos(a) * r0, cy + Math.sin(a) * r0, 5, '#3a8fe0'); } }); T(g, 'مستويات الطاقة', cx + 190, cy - 100, { s: 14 }); }
      else { rnd.forEach(([a, r0], i) => { const aa = a + t * .3 * ((i % 5) - 2); dot(g, cx + Math.cos(aa) * r0, cy + Math.sin(aa) * r0, 2.2, 'rgba(120,180,255,.7)'); }); dot(g, cx, cy, 8, '#e0402a'); } });
  },

  /* ── الكتلة الذرية: متوسط النظائر (ص ١١٥) ── */
  avgmass(host, api) {
    const d = box(host, 'الكتلةُ الذرّية: متوسّطُ كتلِ النظائر', 'غيّرْ نسبةَ كلور-٣٥ في العيّنة، وراقبِ الكتلةَ الذرّيةَ المتوسطة. أين تصبحُ ٣٥٫٤٥ و.ك.ذ؟');
    const ui = html(d, '<div class="ctl"><label>نسبة كلور-٣٥</label><input type="range" min="0" max="100" step="0.1" value="50"><output></output></div>'); const [c, g] = canvas(d, 800, 220); const kv = html(d, '<div class="kv"></div>'); const r = ui.querySelector('input');
    const upd = () => { const p = +r.value / 100, A = p * 34.97 + (1 - p) * 36.97; r.nextElementSibling.textContent = F(p * 100, 1) + '٪'; kv.innerHTML = `<div><b>${F(p * 100, 1)}٪</b>كلور-٣٥ (٣٤٫٩٧)</div><div><b>${F(100 - p * 100, 1)}٪</b>كلور-٣٧ (٣٦٫٩٧)</div><div><b>${F(A, 2)}</b>الكتلة الذرية (و.ك.ذ)</div>`; if (Math.abs(A - 35.45) < .006) once(api, 'avg', 'وصلتَ إلى الكتلةِ الذرّيةِ للكلور'); };
    r.oninput = upd; upd();
    loop(c, () => { const W = 800, p = +r.value / 100; g.clearRect(0, 0, W, 220); for (let i = 0; i < 100; i++) { const x = 70 + (i % 25) * 27, y = 30 + (i / 25 | 0) * 30; dot(g, x, y, 11, i < Math.round(p * 100) ? '#7ee0b4' : '#c08ae0'); }
      const A = p * 34.97 + (1 - p) * 36.97, X = v => 100 + (v - 34.5) / 3 * 600; g.strokeStyle = '#a9cbd6'; g.lineWidth = 3; g.beginPath(); g.moveTo(100, 180); g.lineTo(700, 180); g.stroke(); [[34.97, 'Cl-35'], [36.97, 'Cl-37']].forEach(([v, s]) => { g.fillRect(X(v) - 1, 170, 3, 20); T(g, s, X(v), 210, { s: 13 }); });
      g.fillStyle = '#ffcf3a'; g.beginPath(); g.moveTo(X(A), 176); g.lineTo(X(A) - 9, 160); g.lineTo(X(A) + 9, 160); g.fill(); T(g, F(A, 2), X(A), 152, { s: 16, c: '#ffcf3a' }); });
  },

  /* ── الصيغ الكيميائية (ص ١٢٠) ── */
  formula(host, api) {
    const d = box(host, 'ابنِ الجزيء: الصيغةُ الكيميائية', 'أضفِ الذرّاتِ حتى يطابقَ الجزيءُ الصيغةَ المطلوبة. العددُ أسفلَ الرمزِ يدلُّ على عددِ الذرّات.');
    const Q = [['الماء', 'H₂O', { H: 2, O: 1 }], ['ثاني أكسيد الكربون', 'CO₂', { C: 1, O: 2 }], ['فوق أكسيد الهيدروجين', 'H₂O₂', { H: 2, O: 2 }], ['البروبان', 'C₃H₈', { C: 3, H: 8 }]];
    const col = { H: '#f2f2f2', O: '#e0402a', C: '#333' };
    const ui = html(d, '<div><div class="seg"><button data-a="H">+ H</button><button data-a="O">+ O</button><button data-a="C">+ C</button><button class="sb" data-r>↺ تفريغ</button><button class="sb p" data-n>التالي ⟵</button></div></div>'); const [c, g] = canvas(d, 800, 220); const out = html(d, '<div class="out"></div>');
    let i = 0, have = { H: 0, O: 0, C: 0 }, sc = 0;
    const chk = () => { const q = Q[i], ok = ['H', 'O', 'C'].every(e => (q[2][e] || 0) === have[e]); out.innerHTML = `المطلوب: <b>${q[0]} ${q[1]}</b> — لديك: H×${AR(have.H)}، O×${AR(have.O)}، C×${AR(have.C)} ${ok ? '<span class="ok">✅ مطابق!</span>' : ''}`; if (ok && !q.done) { q.done = 1; sc++; if (sc === Q.length) once(api, 'frm', 'بنيتَ الجزيئات'); } };
    ui.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.a) have[b.dataset.a] = Math.min(10, have[b.dataset.a] + 1); if (b.hasAttribute('data-r')) have = { H: 0, O: 0, C: 0 }; if (b.hasAttribute('data-n')) { i = (i + 1) % Q.length; have = { H: 0, O: 0, C: 0 }; } chk(); }; chk();
    loop(c, t => { const W = 800; g.clearRect(0, 0, W, 220); let n = 0; ['C', 'O', 'H'].forEach(e => { for (let k = 0; k < have[e]; k++) { const x = 140 + (n % 12) * 46, y = 70 + (n / 12 | 0) * 60 + Math.sin(t * 2 + n) * 3; dot(g, x, y, e === 'H' ? 15 : 22, col[e]); T(g, e, x, y + 6, { s: 15, c: e === 'H' ? '#222' : '#fff' }); n++; } }); T(g, Q[i][1], 400, 200, { s: 26, c: '#ffcf3a' }); });
  },

  /* ── فصل المخاليط (ص ١٢١–١٢٢) ── */
  mixsep(host, api) {
    const d = box(host, 'افصلِ المخلوط', 'لكلِّ مخلوط اخترْ الطريقةَ المناسبةَ للفصل؛ فمكوّناتُ المخلوطِ تحتفظُ بخواصِّها.');
    const Q = [['سكر + رمل', 1, 'أضفِ الماءَ فيذوبُ السكرُ فقط، ثم رشّحْ لفصلِ الرمل، وبخّرِ الماءَ ليبقى السكر.'], ['ماء البحر (ماء + ملح)', 2, 'التقطير: يُغلى الماءُ ويُجمَعُ بخارُه ليتكاثفَ ماءً نقيًّا ويبقى الملح.'], ['برادة حديد + رمل', 0, 'المغناطيسُ يجذبُ الحديدَ ولا يجذبُ الرمل (إثراء).'], ['ماء + رمل', 3, 'الترشيح: يمرُّ الماءُ عبرَ ورقِ الترشيحِ ويبقى الرملُ فوقه.']];
    const M = ['🧲 مغناطيس', '💧 إذابة ثم ترشيح ثم تبخير', '♨ تقطير', '🧻 ترشيح'];
    let i = 0, sc = 0; const card = html(d, '<div class="out" style="font-size:20px;text-align:center;padding:14px"></div>'); const ui = html(d, `<div class="seg" style="justify-content:center">${M.map((m, k) => `<button data-k="${k}">${m}</button>`).join('')}</div>`); const out = html(d, '<div class="out"></div>');
    const show = () => card.textContent = '🧪 ' + Q[i][0];
    ui.onclick = e => { const b = e.target.closest('button'); if (!b || i >= Q.length) return; const ok = +b.dataset.k === Q[i][1]; if (ok) sc++; out.innerHTML = (ok ? '<span class="ok">✅</span> ' : '<span class="no">✗ الأنسب: ' + M[Q[i][1]] + '</span> — ') + Q[i][2]; i++; setTimeout(() => { if (i < Q.length) show(); else { card.textContent = '🏆 ' + AR(sc) + ' / ' + AR(Q.length); if (sc >= 3) once(api, 'mix', 'فصلتَ المخاليط'); } }, 1200); };
    show();
  },
};
