// ===== استقصاء من واقع الحياة (صمّم بنفسك): عمر النصف — الثالث المتوسط · ص ١٦٨–١٦٩ =====
const N0 = 100, LEFT = [100, 52, 27, 13, 7, 3];   // نتائج رمي القطع (عشوائية واقعية)
const theory = (n) => N0 / Math.pow(2, n);
let coins = [];
function makeCoinsMesh() {
  const face = canvasTex(256, 256, (c, w, h) => { const g = c.createRadialGradient(100, 100, 10, 128, 128, 128); g.addColorStop(0, '#f4f6f8'); g.addColorStop(1, '#9aa3ab'); c.fillStyle = g; c.beginPath(); c.arc(128, 128, 126, 0, 7); c.fill(); c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 6; c.beginPath(); c.arc(128, 128, 110, 0, 7); c.stroke(); c.fillStyle = 'rgba(40,40,40,.6)'; c.font = '800 90px Tajawal'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('ذ', 128, 128); });
  const tail = canvasTex(256, 256, (c, w, h) => { const g = c.createRadialGradient(100, 100, 10, 128, 128, 128); g.addColorStop(0, '#f0b48a'); g.addColorStop(1, '#a85a32'); c.fillStyle = g; c.beginPath(); c.arc(128, 128, 126, 0, 7); c.fill(); c.fillStyle = 'rgba(40,20,10,.6)'; c.font = '800 90px Tajawal'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('ت', 128, 128); });
  for (let i = 0; i < N0; i++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.14, 24), [std({ color: 0xc0c6cc, metalness: 0.9, roughness: 0.3 }), std({ map: face, metalness: 0.6, roughness: 0.35 }), std({ map: tail, metalness: 0.6, roughness: 0.35 })]); m.position.set(-11 + (i % 10) * 2.2, 0.17, -8 + Math.floor(i / 10) * 1.9); m.castShadow = true; scene.add(m); coins.push({ m, alive: true, up: true }); }
}
function makeMat() { const m = new THREE.Mesh(new RoundedBoxGeometry(26, 0.15, 22, 1, 0.06), std({ color: 0x1a1d22, roughness: 0.95 })); m.position.set(-1, 0.07, 1); m.receiveShadow = true; scene.add(m); }
function graph(n) { objs.board.draw((c, W, H) => drawLines(c, W, H, { title: 'عدد الذرّات (القطع) المتبقية بعد كل فترة عمر نصف', xs: [0, 1, 2, 3, 4, 5].slice(0, Math.max(2, n + 1)), series: [{ name: 'نتائج النموذج', col: '#e74c3c', v: LEFT.slice(0, Math.max(2, n + 1)) }, { name: 'العلاقة: ١٠٠ ÷ ٢ⁿ', col: '#2e86de', v: [0, 1, 2, 3, 4, 5].slice(0, Math.max(2, n + 1)).map(theory) }], ymax: 100, xl: 'عدد فترات عمر النصف', yl: 'العدد المتبقي' })); }
async function flipRound(r) {
  const alive = coins.filter((c) => c.alive); const keep = LEFT[r]; const idx = alive.map((_, i) => i).sort(() => Math.random() - 0.5); const decay = new Set(idx.slice(keep));
  sfx('clink'); await tween(1100, (t) => alive.forEach((c, i) => { c.m.position.y = 0.17 + Math.sin(t * Math.PI) * (3 + (i % 5) * 0.3); c.m.rotation.x = t * Math.PI * (decay.has(i) ? 5 : 4); }), lin);
  alive.forEach((c, i) => { c.m.position.y = 0.17; c.m.rotation.x = decay.has(i) ? Math.PI : 0; if (decay.has(i)) c.alive = false; }); sfx('tap'); await wait(500);
  const dead = alive.filter((_, i) => decay.has(i)); await tween(700, (t) => dead.forEach((c, k) => { c.m.position.x += (16 - c.m.position.x) * t * 0.25; c.m.position.z += (6 + (k % 6) - c.m.position.z) * t * 0.25; }));
  dead.forEach((c, k) => { c.m.position.set(15 + (k % 4) * 1.6, 0.17 + Math.floor(k / 40) * 0.15, 8 - (k % 40) * 0.0 - Math.floor((k % 40) / 4) * 1.6 + 6); c.m.scale.setScalar(0.9); });
}
startLab({
  grade: 'الثالث المتوسط', term: 'الأول', bookPages: [168, 169],
  short: 'عمر النصف', title: 'استقصاء: عمر النصف — نموذجٌ بالقطعِ النقديةِ لتحلّلِ النظائرِ المشعّة', page: 168,
  materials: ['١٠٠ قطعة نقدية', 'ورق رسم بياني', 'آلة حاسبة بيانية'],
  safety: 'أرمي القطعَ بلطفٍ فوقَ الطاولة، وأجمعُها كلَّها بعدَ الانتهاء.',
  hyp: {
    lead: 'كلُّ قطعةٍ نقديةٍ تمثّلُ ذرّةً من نظيرٍ مشعّ، وسقوطُها على الوجهِ «ذ» يعني أنّ الذرّةَ تحلّلت. أكوّنُ فرضيّة:',
    q: 'بعد كلِّ فترةِ عمرِ نصف، يبقى من الذرّاتِ غيرِ المتحلّلةِ …',
    opts: [{ k: 'a', t: 'نصفُها تقريبًا' }, { k: 'b', t: 'عددٌ ثابتٌ في كلِّ مرّة (مثل ٢٠ ذرّة)' }],
    good: 'a'
  },
  overview: [[0, 26, 26], [0, 0, 0]],
  build() { makeMat(); makeCoinsMesh(); makeTag('الذرّات المتحلّلة', { w: 5, h: 1.1, pos: [16.5, 0.3, 15.5], bg: '#7f8c8d', fg: '#fff' }); objs.board = makeBoard(26, 12, [0, 0, -18]); graph(0); },
  steps: [
    {
      title: 'تصميمُ النموذج', text: 'أفترضُ أنّ كلَّ قطعةٍ نقديةٍ تمثّلُ ذرّةً من نظيرٍ مشعّ، وأنّ سقوطَ القطعةِ على الوجهِ «ذ» يعني أنّ الذرّةَ تحلّلت. وكلُّ رميةٍ تمثّلُ فترةَ عمرِ نصفٍ واحدة.',
      hint: 'القطع النقدية', cam: [[0, 22, 18], [0, 0, -1]], target: () => coins[45].m, async run() { sfx('tap'); addNote('١. النموذج', 'قطعة = ذرّة مشعّة، الوجه «ذ» = تحلّل، رمية = فترة عمر نصف.'); },
      q: [{ p: 'ما الذي يمثّلُه عمرُ النصفِ الواحدُ في النموذج؟', o: ['رميةٌ واحدةٌ لجميعِ القطعِ المتبقية', 'قطعةٌ واحدة', 'الوجهُ «ت»'], a: 0, ex: 'عمرُ النصفِ هو الزمنُ اللازمُ لتحلّلِ نصفِ ذرّاتِ العيّنةِ المشعّة.' }]
    },
    {
      title: 'رميُ القطعِ وإزالةُ المتحلّلة', text: 'أرمي جميعَ القطع، وأُزيلُ التي سقطت على الوجهِ «ذ»، وأسجّلُ عددَ القطعِ المتبقية، ثم أكرّرُ الرميَ بالقطعِ المتبقيةِ خمسَ مرّات.',
      hint: 'القطع النقدية', cam: [[0, 24, 22], [1, 0, 0]], target: () => coins[0].m,
      async run() { for (let r = 1; r <= 5; r++) { await flipRound(r); graph(r); } addNote('٢. النتائج', `بعد كل رمية بقي: ${LEFT.map((v) => AR2(v)).join(' ← ')} قطعة.`); },
      q: [{ p: 'كم قطعةً بقيت تقريبًا بعد رميتين (فترتي عمرِ نصف)؟', o: ['نحو ٢٥ قطعة', 'نحو ٥٠ قطعة', 'لا شيء'], a: 0, ex: '١٠٠ ← ٥٠ ← ٢٥ تقريبًا؛ فكلُّ فترةٍ تُنقصُ العددَ إلى النصف.' }]
    },
    {
      title: 'تمثيلُ العلاقةِ بيانيًّا', text: 'أمثّلُ بياناتي بيانيًّا، وأقارنُها بالعلاقة: عددُ القطعِ المتبقية = عددُ القطعِ في البداية ÷ ٢ⁿ، حيث n عددُ فتراتِ عمرِ النصف، ثم أجدُ عددَ القطعِ المتبقيةِ بعد ٢٫٥ فترة.',
      hint: 'لوحة البيانات', cam: [[0, 20, 6], [0, 15, -18]], target: () => objs.board.group,
      async run() { graph(5); addNote('٣. العلاقة', 'نتائج النموذج قريبة من ١٠٠ ÷ ٢ⁿ؛ وبعد ٢٫٥ فترة يبقى نحو ١٨ قطعة (١٠٠ ÷ ٢^٢٫٥ ≈ ١٧٫٧).'); },
      q: [
        { p: 'هل يمكنُ لنموذجِك أن يتوقّعَ أيَّ الذرّاتِ ستتحلّلُ خلالَ فترةِ عمرِ نصفٍ واحدة؟', o: ['لا؛ فتحلّلُ الذرّةِ الواحدةِ عشوائيّ، لكن يمكنُ توقّعُ عددِ المتحلّلِ منها تقريبًا', 'نعم بدقّة', 'نعم، القطعُ اللامعةُ فقط'], a: 0, ex: 'لا نعرفُ أيَّ قطعةٍ ستسقطُ على «ذ»، لكنّ نصفَها تقريبًا سيسقط؛ وكذلك الذرّات.' },
        { p: 'لماذا اختلفت نتائجُ النموذجِ قليلًا عن العلاقةِ الرياضية؟', o: ['لأنّ الرميَ عشوائيٌّ؛ والفرقُ يقلُّ كلّما زادَ عددُ القطع', 'لأنّ العلاقةَ خاطئة', 'لأنّ القطعَ تغيّرت'], a: 0, ex: 'العيّناتُ الحقيقيةُ فيها أعدادٌ هائلةٌ من الذرّات، لذلك تتطابقُ مع العلاقةِ بدقّةٍ كبيرة.' }
      ]
    }
  ],
  concl: '<p>في كلِّ رميةٍ (فترةِ <b>عمرِ نصف</b>) تحلّلَ نحوُ <b>نصفِ</b> «الذرّات» المتبقية: ١٠٠ ← ٥٢ ← ٢٧ ← ١٣ ← ٧ ← ٣، وهذا قريبٌ من العلاقة <b>عدد المتبقي = عدد البداية ÷ ٢ⁿ</b>. ولا يمكنُ توقّعُ أيِّ ذرّةٍ ستتحلّل، لكن يمكنُ توقّعُ <b>كمّيّةِ</b> المادّةِ المتبقيةِ بعد عددٍ معيّنٍ من فتراتِ عمرِ النصف، وهذا ما يستخدمُه العلماءُ في تحديدِ أعمارِ الصخورِ والآثار.</p>',
  more: 'اعرضْ بياناتِك مرّةً أخرى باستخدامِ التمثيلِ بالأعمدة، وقارنْ نتائجَك بنتائجِ زملائك.'
});
