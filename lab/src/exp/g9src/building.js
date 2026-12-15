// ===== التجربة الاستهلالية: شيّد بقوّة — الثالث المتوسط · ص ٤٩ =====
const S = 1.6;   // ضلع المكعّب الخشبي
function woodMat(i) { return std({ color: [0xd9a86a, 0xc99558, 0xe2b97e][i % 3], roughness: 0.7 }); }
let blocks = [], roof = null, bands = [];
function build(withBands) {
  blocks.forEach((b) => scene.remove(b.m)); blocks = []; bands.forEach((b) => scene.remove(b)); bands = []; if (roof) scene.remove(roof);
  const walls = [[-1, 0, 4, 'x'], [-1, 3, 4, 'x'], [-1, 0, 4, 'z'], [3, 0, 4, 'z']];
  for (let lv = 0; lv < 4; lv++) {
    for (let i = 0; i < 4; i++) { [[i, 0], [i, 3]].forEach(([x, z]) => add(x, lv, z)); }
    for (let k = 1; k < 3; k++) { add(0, lv, k); add(3, lv, k); }
  }
  function add(x, lv, z) { const m = new THREE.Mesh(new RoundedBoxGeometry(S * 0.98, S * 0.98, S * 0.98, 1, 0.06), woodMat(x + z + lv)); const p = V3((x - 1.5) * S, S / 2 + lv * S, (z - 1.5) * S); m.position.copy(p); m.castShadow = m.receiveShadow = true; scene.add(m); blocks.push({ m, p0: p.clone(), v: V3(0, 0, 0), w: V3(0, 0, 0), free: false, lv }); }
  roof = new THREE.Mesh(new RoundedBoxGeometry(S * 4.6, 0.25, S * 4.6, 1, 0.08), std({ color: 0xb08a55, roughness: 0.85 })); roof.position.set(0, S * 4 + 0.13, 0); roof.castShadow = true; scene.add(roof);
  if (withBands) { for (const y of [S * 1, S * 3]) { const b = new THREE.Mesh(new THREE.TorusGeometry(1, 0.08, 6, 4), std({ color: 0xc0392b, roughness: 0.5 })); b.scale.set(S * 2.95, S * 2.95, 1); b.rotation.set(Math.PI / 2, 0, Math.PI / 4); b.position.y = y; scene.add(b); bands.push(b); } }
}
async function shake(intensity, ms, glued) {
  const table = objs.table; let t0 = 0;
  await tween(ms, (k) => {
    const off = Math.sin(k * ms / 1000 * 2 * Math.PI * 3.2) * intensity * (k < 0.85 ? 1 : (1 - k) / 0.15);
    table.position.x = off;
    if (glued) { const sway = off * 0.06; blocks.forEach((b) => { b.m.position.set(b.p0.x + off + sway * b.lv, b.p0.y, b.p0.z); b.m.rotation.z = -sway * 0.02; }); roof.position.x = off + sway * 4; bands.forEach((bd) => (bd.position.x = off + sway * 2)); }
    else { blocks.forEach((b, i) => { const lag = b.lv * 0.18 + (i % 3) * 0.05; if (!b.free && k > 0.25 + lag * 0.6 && b.lv > 0) { b.free = true; b.v.set(R(-6, 6), R(0, 2), R(-6, 6)); b.w.set(R(-3, 3), R(-3, 3), R(-3, 3)); } if (!b.free) b.m.position.x = b.p0.x + off * (1 - b.lv * 0.12); });
      if (k > 0.3) { roof.userData.free = true; } }
  }, lin);
  table.position.x = 0;
}
startLab({
  grade: 'الثالث المتوسط', term: 'الأول',
  short: 'شيّد بقوّة', title: 'شيّد بقوّة — كيف نجعلُ المبنى يقاومُ الاهتزاز؟', page: 49,
  materials: ['مكعّبات خشبية', 'قطعة من الكرتون المقوّى (سقف)', 'أشرطة مطّاطية كبيرة', 'طاولة'],
  safety: 'أهزُّ الطاولةَ بلطف، وأبعدُ قدميّ عن المكعّباتِ المتساقطة.',
  hyp: {
    lead: 'تسبّبُ الزلازلُ اهتزازَ المباني. أتوقّعُ أنّ ربطَ أجزاءِ المبنى معًا بأشرطةٍ مطّاطية …',
    q: 'أتوقّعُ أنّ ربطَ أجزاءِ المبنى بأشرطةٍ مطّاطيةٍ مرنة …',
    opts: [{ k: 'a', t: 'يجعلُه يهتزُّ كتلةً واحدةً ويبقى متماسكًا' }, { k: 'b', t: 'لا يغيّرُ شيئًا في مقاومتِه للاهتزاز' }],
    good: 'a'
  },
  overview: [[8, 16, 26], [0, 4, 0]],
  build() {
    objs.table = new THREE.Group(); const top = new THREE.Mesh(new RoundedBoxGeometry(20, 0.6, 16, 2, 0.2), std({ color: 0x8a6a4a, roughness: 0.6 })); top.position.y = -0.3; objs.table.add(top); scene.add(objs.table); top.receiveShadow = true;
    lab.hooks.push((dt) => { blocks.forEach((b) => { if (!b.free) return; b.v.y -= 40 * dt; b.m.position.addScaledVector(b.v, dt); b.m.rotation.x += b.w.x * dt; b.m.rotation.z += b.w.z * dt; if (b.m.position.y < S / 2) { b.m.position.y = S / 2; b.v.multiplyScalar(0.3); b.v.y = Math.abs(b.v.y) * 0.2; b.w.multiplyScalar(0.5); } });
      if (roof && roof.userData.free) { roof.userData.vy = (roof.userData.vy || 0) - 40 * dt; roof.position.y = Math.max(0.6, roof.position.y + roof.userData.vy * dt); roof.rotation.z = Math.min(0.35, roof.rotation.z + dt * 0.8); } });
    objs.board = makeBoard(20, 9, [-16, 0, -12], { rotY: 0.5 });
  },
  steps: [
    {
      title: 'تشييدُ المبنى', text: 'أشيّدُ مبنًى من أربعةِ جدرانٍ مستخدمًا المكعّباتِ الخشبية، وأضعُ قطعةً من الكرتونِ المقوّى فوقَ الجدرانِ لتمثّلَ السقف.',
      hint: 'زر نفّذ', cam: [[6, 12, 20], [0, 3, 0]], target: () => objs.table,
      async run() { build(false); blocks.forEach((b) => (b.m.position.y = b.p0.y + 12)); roof.position.y += 12; for (let lv = 0; lv < 4; lv++) { await tween(350, (t) => blocks.filter((b) => b.lv === lv).forEach((b) => (b.m.position.y = b.p0.y + 12 * (1 - t)))); sfx('tap'); } await tween(400, (t) => (roof.position.y = S * 4 + 0.13 + 12 * (1 - t))); sfx('tap'); }
    },
    {
      title: 'هزُّ الطاولة بلطف', text: 'أهزُّ الطاولةَ التي عليها المبنى بلطف، وأصفُ ما حدث.',
      hint: 'الطاولة', cam: [[8, 12, 22], [0, 3, 0]], target: () => objs.table,
      async run() { sfx('sand', 2.5); await shake(0.7, 2600, false); await wait(800); objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'نتائج الهزّ', head: ['المبنى', 'ما حدث'], rows: [['بدون أشرطة', 'تفكّك وانهار ✘']] })); addNote('٢. بدون أشرطة', 'تفكّكت المكعّبات وسقط السقف وانهار المبنى.'); },
      q: [{ p: 'ماذا حدثَ للمبنى غيرِ المربوط؟', o: ['تفكّكت المكعّباتُ وانهارَ المبنى', 'بقي سليمًا تمامًا', 'ارتفعَ إلى أعلى'], a: 0, ex: 'كلُّ مكعّبٍ يتحرّكُ وحدَه لأنّه غيرُ مثبّتٍ بما حولَه، فتنفصلُ الجدرانُ وينهار.' }]
    },
    {
      title: 'إعادةُ البناءِ مع الأشرطةِ المطّاطية', text: 'أعيدُ إنشاءَ المبنى، وألفُّ شريطًا مطّاطيًّا كبيرًا حولَ كلِّ جدارٍ من المكعّبات، ثم ألفُّ شريطًا مطّاطيًّا آخرَ حولَ المبنى كلِّه.',
      hint: 'زر نفّذ', cam: [[6, 12, 20], [0, 3, 0]], target: () => objs.table,
      async run() { build(true); bands.forEach((b) => b.scale.multiplyScalar(1.6)); await tween(900, (t) => bands.forEach((b) => b.scale.set(S * 2.95 * (1.6 - 0.6 * t), S * 2.95 * (1.6 - 0.6 * t), 1))); sfx('click'); }
    },
    {
      title: 'هزُّ الطاولةِ مرّةً أخرى', text: 'أهزُّ الطاولةَ بلطفٍ مرّةً أخرى بالقوّةِ نفسِها، وأقارنُ.',
      hint: 'الطاولة', cam: [[8, 12, 22], [0, 3, 0]], target: () => objs.table,
      async run() { sfx('sand', 2.5); await shake(0.7, 2600, true); blocks.forEach((b) => b.m.position.copy(b.p0)); roof.position.set(0, S * 4 + 0.13, 0); bands.forEach((b) => (b.position.x = 0));
        objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'نتائج الهزّ', head: ['المبنى', 'ما حدث'], rows: [['بدون أشرطة', 'تفكّك وانهار ✘'], ['مربوط بأشرطة مطّاطية', 'اهتزّ كتلة واحدة وبقي متماسكًا ✔']], hl: 1 })); addNote('٤. مع الأشرطة', 'اهتزّ المبنى كتلة واحدة وبقي متماسكًا.'); },
      q: [
        { p: 'ما الفرقُ الذي لاحظتَه بين الحالتين؟', o: ['المربوطُ اهتزَّ كتلةً واحدةً وبقي متماسكًا، وغيرُ المربوطِ انهار', 'انهارا كلاهما', 'لم يهتزَّ أيٌّ منهما'], a: 0, ex: 'الأشرطةُ المرنةُ تربطُ الأجزاءَ فتوزّعُ قوى الاهتزازِ على المبنى كلِّه.' },
        { p: 'كيف نستفيدُ من ذلك عمليًّا في تشييدِ المباني؟', o: ['نربطُ أجزاءَ المبنى بحديدِ تسليحٍ ومواد مرنة ونستخدمُ أساساتٍ تمتصُّ الاهتزاز', 'نبني بمكعّباتٍ منفصلة', 'نجعلُ المبانيَ أثقلَ فقط'], a: 0, ex: 'المهندسونَ يصمّمونَ مبانيَ مقاومةً للزلازلِ تتحرّكُ ككتلةٍ مترابطةٍ دونَ أن تتفكّك.' }
      ]
    }
  ],
  concl: '<p>المبنى المكوّنُ من مكعّباتٍ منفصلةٍ <b>تفكّكَ وانهارَ</b> عند الاهتزاز، أمّا المبنى المربوطُ بأشرطةٍ مطّاطيةٍ فـ<b>اهتزَّ كتلةً واحدةً وبقي متماسكًا</b>. فربطُ أجزاءِ المبنى بموادَّ مرنةٍ قويّةٍ يزيدُ مقاومتَه للزلازل، وهذا ما يراعيه المهندسونَ في تصميمِ المباني في المناطقِ النشطةِ زلزاليًّا.</p>',
  more: 'ضعْ فرضيّةً توضّحُ عمليًّا كيف تستفيدُ من التحسيناتِ التي أجريتَها في تشييدِ المباني، ثم اقترحْ تحسينًا آخرَ واختبرْه.'
});
