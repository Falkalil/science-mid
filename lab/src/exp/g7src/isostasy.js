// ===== استقصاء من واقع الحياة (اصنع نموذجًا): توازن القشرة الأرضية — الأول المتوسط · ص ١٩٠–١٩١ =====
const CW = 35, CD = 15, CH = 10, WL0 = 6;      // الوعاء (سم) ومستوى الماء
const BT = 2, BS = 5, RHO = 0.6;               // قطعة الخشب: ٥×٥×٢ سم، كثافة ٠٫٦ غ/سم³
const BM = Math.round(BS * BS * BT * RHO);     // كتلة القطعة ≈ ٣٠ غ

function makeContainer() {
  const g = new THREE.Group();
  const walls = glassBox(CW, CH, CD, 0.08); walls.position.y = CH / 2 + 0.3;
  const lid = new THREE.Mesh(new THREE.BoxGeometry(CW + 0.3, 0.3, CD + 0.3), std({ color: 0xf2f4f6, roughness: 0.4, transparent: true, opacity: 0.9 })); lid.position.y = 0.15;
  const wm = new THREE.MeshPhysicalMaterial({ color: 0x2f8fc8, roughness: 0.08, transparent: true, opacity: 0.38, depthWrite: false });
  const water = new THREE.Mesh(new THREE.BoxGeometry(CW - 0.3, 1, CD - 0.3), wm); water.geometry.translate(0, 0.5, 0); water.position.y = 0.3; water.renderOrder = 2; water.visible = false;
  const surf = new THREE.Mesh(new THREE.PlaneGeometry(CW - 0.3, CD - 0.3), new THREE.MeshPhysicalMaterial({ color: 0x6fc0ea, roughness: 0.02, transparent: true, opacity: 0.5, depthWrite: false, clearcoat: 1 })); surf.rotation.x = -Math.PI / 2; surf.renderOrder = 3; surf.visible = false;
  const back = new THREE.Mesh(new THREE.PlaneGeometry(CW + 12, CH + 14), std({ color: 0x1c2a3e, roughness: 0.9 })); back.position.set(0, CH / 2 + 4, -CD / 2 - 4); back.receiveShadow = true;
  g.add(lid, water, surf, walls, back); scene.add(g); blob(g, 22, 0.35, false);
  const set = (y) => { water.visible = surf.visible = y > 0.35; water.scale.y = Math.max(0.01, y - 0.3); surf.position.y = y; };
  return { group: g, set, surf };
}
function woodTex() { return canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#d7a76a'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(120,70,30,.35)'; for (let i = 0; i < 26; i++) { c.lineWidth = R(1, 3); c.beginPath(); const y = R(0, h); c.moveTo(0, y); c.bezierCurveTo(w * 0.3, y + R(-8, 8), w * 0.7, y + R(-8, 8), w, y + R(-6, 6)); c.stroke(); } noise(c, w, h, 2000, '#7a4a20', 0.03, 0.08, 1, 2); }); }
function makeBlock(i) { const m = new THREE.Mesh(new RoundedBoxGeometry(BS, BT, BS, 2, 0.12), std({ map: woodTex(), roughness: 0.7 })); m.position.set(-24 + (i % 2) * 6, BT / 2 + Math.floor(i / 2) * BT, 10 - (i % 2) * 0); m.castShadow = m.receiveShadow = true; scene.add(m); return m; }
function makePitcher() {
  const g = new THREE.Group(); const pts = [[0, 0], [3, 0], [3.3, 1], [3.2, 9], [3.6, 10.5]].map((p) => new THREE.Vector2(...p));
  const b = new THREE.Mesh(new THREE.LatheGeometry(pts, 40), glassMaterial(0xffffff, 0.07)); b.renderOrder = 6;
  const w = new THREE.Mesh(new THREE.CylinderGeometry(3.0, 2.9, 7, 32), new THREE.MeshPhysicalMaterial({ color: 0x2f8fc8, transparent: true, opacity: 0.45, depthWrite: false })); w.position.y = 4;
  const hd = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.35, 10, 24, Math.PI), glassMaterial(0xffffff, 0.12)); hd.rotation.z = -Math.PI / 2; hd.position.set(3.4, 5.5, 0);
  g.add(w, b, hd); g.position.set(24, 0, 6); scene.add(g); blob(g, 4, 0.4, true); g.userData.w = w; return g;
}
function makeVRuler() {
  const r = makeRuler(15); r.rotation.set(0, 0, Math.PI / 2); r.rotation.y = 0; r.position.set(5.2, 7.8, 3); scene.add(r); r.visible = false; return r;
}

const stack = []; let level = 0.3;
function floatY(n) { const sub = n * BT * RHO; return { sub, above: n * BT - sub }; }
async function settle(n) {
  // ارتفاع الماء يزدادُ قليلًا بما أُزيح
  const { sub } = floatY(n), wl = WL0 + (n * BS * BS * sub / n || 0) * 0 + (BS * BS * sub) / ((CW - 0.3) * (CD - 0.3));
  const base0 = stack.length ? stack[0].position.y - BT / 2 : wl;
  const baseY = wl - sub;
  await tween(1100, (t) => { const k = 1 - Math.pow(1 - t, 3); const wob = Math.sin(t * 14) * (1 - t) * 0.35; const b = base0 + (baseY - base0) * k + wob; stack.forEach((m, i) => (m.position.y = b + BT / 2 + i * BT)); objs.c.set(level + (wl - level) * k); });
  level = wl; return { sub, above: n * BT - sub, wl };
}
const rows = [];
function drawRows(hl) { objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'زيادة كتلة الجسم الطافي ونقصانها', head: ['عدد القطع', 'الكتلة (غ)', 'الجزء المغمور (سم)', 'الجزء البارز (سم)'], rows, hl })); }
function rec(n, r) { rows.push([AR2(n), AR2(n * BM), AR2(r.sub.toFixed(1)), AR2(r.above.toFixed(1))]); drawRows(rows.length - 1); }

startLab({
  grade: 'الأول المتوسط', term: 'الأول', bookPages: [190, 191],
  short: 'توازن القشرة الأرضية', title: 'استقصاء: توازن القشرة الأرضية — ماذا يحدثُ للجسمِ الطافي عندما تزدادُ كتلتُه أو تنقص؟', page: 190,
  materials: ['ثلاث قطع خشبية أبعادها ٥ سم × ٥ سم × ٢ سم (وقطعة رابعة)', 'وعاء بلاستيكي أبعاده ١٠ سم × ٣٥ سم × ١٥ سم', 'ماء', 'قلم تخطيط', 'مسطرة'],
  safety: 'أمسحُ الماءَ المنسكبَ فورًا حتى لا ينزلقَ أحد.',
  hyp: {
    lead: 'ينصُّ مبدأُ توازنِ القشرةِ الأرضيةِ على أنّها تطفو فوقَ الستارِ الأكثرِ كثافة. أتوقّع:',
    q: 'عندما تزدادُ كتلةُ الجسمِ الطافي فإنّه …',
    opts: [{ k: 'a', t: 'ينغمرُ جزءٌ أكبرُ منه في الماء' }, { k: 'b', t: 'يرتفعُ ويقلُّ الجزءُ المغمورُ منه' }],
    good: 'a'
  },
  overview: [[0, 16, 40], [0, 5, 0]],
  build() {
    objs.c = makeContainer(); objs.c.set(0.3);
    objs.blocks = [0, 1, 2, 3].map(makeBlock);
    objs.pitcher = makePitcher(); objs.ruler = makeVRuler();
    objs.board = makeBoard(24, 11, [-26, 0, -12], { rotY: 0.45 });
  },
  steps: [
    {
      title: 'ملءُ الصندوقِ بالماء', text: 'أملأُ الصندوقَ (الوعاءَ البلاستيكيّ) بكميّةٍ مناسبةٍ من الماء، تكفي لتطفوَ القطعُ دونَ أن تلمسَ القاع.',
      hint: 'إبريق الماء', cam: [[6, 16, 40], [4, 5, 0]], target: () => objs.pitcher,
      async run() { const p = objs.pitcher, p0 = p.position.clone(); await carry(p, [14, 12, 0], [0, 0, 1.6], { h: 3, ms: 1000 }); sfx('pour', 2.2);
        await tween(2200, (t) => { objs.c.set(0.3 + (WL0 - 0.3) * t); p.userData.w.scale.y = Math.max(0.05, 1 - t * 0.8); }); await carry(p, p0, [0, 0, 0], { h: 3, ms: 900 }); level = WL0;
        addNote('١. الماء', `ارتفاع الماء في الوعاء ${AR2(WL0)} سم.`); }
    },
    {
      title: 'وضعُ القطعةِ الأولى في الماء', text: 'أضعُ القطعةَ الخشبيةَ الأولى في الماء، وألاحظُ ما يحدث، ثم أقيسُ بالمسطرةِ الجزءَ المغمورَ والجزءَ البارزَ منها وأسجّلُ البيانات.',
      hint: 'القطعة الخشبية', cam: [[3, 9, 22], [0, 5, 0]], target: () => objs.blocks[0],
      async run() { const b = objs.blocks[0]; await carry(b, [0, WL0 + 3, 0], [0, 0.2, 0], { h: 4, ms: 900 }); stack.push(b); sfx('drip'); const r = await settle(1); objs.ruler.visible = true; rec(1, r);
        addNote('٢. قطعة واحدة', `الجزء المغمور ${AR2(r.sub.toFixed(1))} سم، والبارز ${AR2(r.above.toFixed(1))} سم.`); },
      q: [{ p: 'لماذا طفت القطعةُ الخشبيةُ ولم تغرق؟', o: ['لأنّ كثافةَ الخشبِ أقلُّ من كثافةِ الماء', 'لأنّها خفيفةٌ جدًّا ولا كتلةَ لها', 'لأنّ الماءَ ساخن'], a: 0, ex: 'الجسمُ الأقلُّ كثافةً من السائلِ يطفو، وينغمرُ منه جزءٌ يتناسبُ مع كثافتِه (هنا نحو ٦٠٪).' }]
    },
    {
      title: 'زيادةُ الكتلة: إضافةُ القطعِ واحدةً تلو الأخرى', text: 'أزيدُ كتلةَ الجسمِ الطافي بوضعِ قطعةٍ ثانيةٍ ثم ثالثةٍ ثم رابعةٍ فوقَ الأولى، وأقيسُ في كلِّ مرّةٍ الجزءَ المغمورَ والجزءَ البارزَ وأسجّلُ البيانات.',
      hint: 'القطعة الثانية', cam: [[3, 10, 22], [0, 6, 0]], target: () => objs.blocks[1],
      async run() { for (let n = 2; n <= 4; n++) { const b = objs.blocks[n - 1]; const top = stack[stack.length - 1].position.y + BT; await carry(b, [0, top + 2, 0], [0, 0.2 * n, 0], { h: 4, ms: 800 }); await moveTo(b, [0, top, 0], 300); stack.push(b); sfx('tap'); const r = await settle(n); rec(n, r); }
        addNote('٣. زيادة الكتلة', 'كلما أضفنا قطعة غاص الجسم أكثر (زاد الجزء المغمور)، وزاد أيضًا الجزء البارز فوق الماء.'); },
      q: [
        { p: 'ماذا يحدثُ لحجمِ الجزءِ المغمورِ عندما تزدادُ كتلةُ الجسمِ الطافي؟', o: ['يزداد', 'يقلّ', 'يبقى كما هو'], a: 0, ex: 'من الجدول: ١٫٢ ← ٢٫٤ ← ٣٫٦ ← ٤٫٨ سم؛ فالجسمُ الأثقلُ يُزيحُ ماءً أكثر ليتوازن.' },
        { p: 'وماذا حدثَ للجزءِ البارزِ فوقَ الماء؟', o: ['ازدادَ أيضًا، لأنّ الارتفاعَ الكلّيَّ للجسمِ ازداد', 'اختفى تمامًا', 'قلّ'], a: 0, ex: 'الجزءُ البارزُ ازدادَ من ٠٫٨ إلى ٣٫٢ سم؛ تمامًا كما أنّ الجبالَ العاليةَ لها «جذورٌ» عميقةٌ في الستار.' }
      ]
    },
    {
      title: 'إنقاصُ الكتلة: إزالةُ القطع', text: 'أنقصُ كتلةَ الجسمِ الطافي بإزالةِ القطعةِ العلويةِ ثم التي تحتها، وألاحظُ ما يحدثُ للقطعِ الباقية.',
      hint: 'القطعة العلوية', cam: [[3, 10, 22], [0, 6, 0]], target: () => stack[stack.length - 1],
      async run() { for (let n = 3; n >= 2; n--) { const b = stack.pop(); await carry(b, [-24 + (n % 2) * 6, BT / 2, 10], [0, 0, 0], { h: 4, ms: 800 }); sfx('tap'); const r = await settle(n); rec(n, r); }
        addNote('٤. نقصان الكتلة', 'عند إزالة القطع ارتفعت القطع الباقية وقلّ الجزء المغمور منها.'); },
      q: [
        { p: 'ماذا حدثَ للقطعِ الباقيةِ عندما أنقصنا الكتلة؟', o: ['ارتفعت إلى أعلى وقلَّ الجزءُ المغمورُ منها', 'غاصت أكثر', 'لم تتحرّك'], a: 0, ex: 'الجسمُ الأخفُّ يحتاجُ إلى إزاحةِ ماءٍ أقلّ ليتوازن، فيرتفع.' },
        { p: 'كيف يشبهُ ذلك ما يحدثُ في الأرض عندما تُزيلُ عواملُ التعريةِ أجزاءً من الجبال؟', o: ['ترتفعُ القشرةُ ببطءٍ لتعويضِ الكتلةِ المُزالة (توازنُ القشرة)', 'تغوصُ القشرةُ أكثر', 'لا يحدثُ شيء'], a: 0, ex: 'كما ترتفعُ القطعُ الخشبيةُ عند إزالةِ بعضِها، ترتفعُ القشرةُ عندما تُزالُ عنها كتلٌ بالتعريةِ أو بذوبانِ الجليد.' }
      ]
    }
  ],
  concl: '<p>يطفو الجسمُ عندما يُزيحُ من الماءِ ما يساوي كتلتَه. وعندما <b>ازدادت الكتلة</b> انغمرَ جزءٌ أكبرُ من الجسمِ وازدادَ الجزءُ البارزُ أيضًا، وعندما <b>نقصت الكتلة</b> ارتفعَ الجسم. وبالطريقةِ نفسِها تطفو <b>القشرةُ الأرضيةُ</b> فوقَ الستارِ الأكثرِ كثافة: الجبالُ العاليةُ لها جذورٌ عميقة، وعندما تُزيلُ التعريةُ أجزاءً منها ترتفعُ القشرةُ ببطء، وهذا هو <b>توازنُ القشرةِ الأرضية</b>.</p>',
  more: 'اعملْ ملصقًا توضّحُ فيه ما تعلّمتَه عن توازنِ القشرةِ الأرضية، مستعينًا بنتائجِ جدولِك.'
});
