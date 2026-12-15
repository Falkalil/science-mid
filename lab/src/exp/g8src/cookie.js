// ===== التجربة الاستهلالية: نموذج تنقيب عن الآثار (الكعكة) — الثاني المتوسط · ص ١٧ =====
const INC = [];   // قطع الزبيب والجوز داخل الكعكة
function makeCookie() {
  const tex = canvasTex(1024, 1024, (c, w, h) => { c.fillStyle = '#c8955a'; c.fillRect(0, 0, w, h); noise(c, w, h, 14000, '#8a5a2a', 0.08, 0.25, 2, 7); noise(c, w, h, 6000, '#e8c48a', 0.08, 0.25, 3, 8); for (let i = 0; i < 160; i++) { c.fillStyle = `rgba(${R(200, 240) | 0},${R(170, 200) | 0},${R(110, 140) | 0},.55)`; c.beginPath(); c.ellipse(R(0, w), R(0, h), R(8, 20), R(4, 9), R(0, 3), 0, 7); c.fill(); } });
  const g = new THREE.CylinderGeometry(6, 6.3, 1.6, 64, 2); const p = g.attributes.position; const v = V3(0, 0, 0);
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const r = Math.hypot(v.x, v.z); if (r > 0.1) { const k = 1 + 0.05 * Math.sin(Math.atan2(v.z, v.x) * 7) + 0.03 * Math.sin(Math.atan2(v.z, v.x) * 13); v.x *= k; v.z *= k; } if (v.y > 0) v.y += 0.15 * Math.sin(v.x * 1.3) * Math.cos(v.z * 1.1); p.setXYZ(i, v.x, v.y, v.z); }
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, std({ map: tex, roughness: 0.92, bumpMap: tex, bumpScale: 1.2 })); m.position.set(0, 1.25, 0); m.castShadow = m.receiveShadow = true; scene.add(m); return m;
}
function raisin() { const m = new THREE.Mesh(rockGeo(R(0, 9), 0.4, 3), std({ color: 0x3a1a26, roughness: 0.55 })); m.scale.set(0.45, 0.3, 0.38); m.castShadow = true; return m; }
function walnut() { const m = new THREE.Mesh(rockGeo(R(0, 9), 0.5, 3), std({ color: 0xb98a52, roughness: 0.75, map: canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#b98a52'; c.fillRect(0, 0, w, h); noise(c, w, h, 900, '#6a4520', 0.2, 0.5, 2, 5); }) })); m.scale.set(0.7, 0.4, 0.55); m.castShadow = true; return m; }
function crumbs(x, z, n) { for (let i = 0; i < n; i++) { const c = new THREE.Mesh(rockGeo(i, 0.4, 1), std({ color: 0xc8955a, roughness: 0.95 })); c.scale.setScalar(R(0.08, 0.2)); c.position.set(x + R(-1.2, 1.2), 0.62, z + R(-1.2, 1.2)); scene.add(c); } }
function tool(kind) {
  const g = new THREE.Group();
  if (kind === 'tweezers') { [-1, 1].forEach((s) => { const a = new THREE.Mesh(new RoundedBoxGeometry(4.5, 0.1, 0.35, 1, 0.04), steel); a.position.set(0, 0.25, s * 0.18); a.rotation.y = s * 0.05; g.add(a); }); }
  if (kind === 'pick') { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.02, 4.5, 8), steel); s.rotation.z = Math.PI / 2; const h = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 2.5, 12), std({ color: 0x2a6fd6, roughness: 0.5 })); h.rotation.z = Math.PI / 2; h.position.x = -3.4; g.add(s, h); }
  if (kind === 'brush') { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 4.5, 10), std({ color: 0xd94a2a, roughness: 0.5 })); s.rotation.z = Math.PI / 2; const b = new THREE.Mesh(new THREE.ConeGeometry(0.3, 1.2, 12), std({ color: 0x222222, roughness: 0.9 })); b.rotation.z = Math.PI / 2; b.position.x = 2.8; g.add(s, b); }
  g.position.y = 0.3; shadowAll(g); scene.add(g); return g;
}
function makeTray() {
  const g = new THREE.Group(); const t = new THREE.Mesh(new RoundedBoxGeometry(18, 0.5, 16, 2, 0.3), std({ color: 0xbfc5cc, metalness: 0.7, roughness: 0.35 })); t.position.y = 0.25;
  const towel = new THREE.Mesh(new THREE.BoxGeometry(16, 0.05, 14), std({ color: 0xf6f4ee, roughness: 0.95, map: canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#f6f4ee'; c.fillRect(0, 0, w, h); for (let i = 0; i < w; i += 8) { c.fillStyle = 'rgba(0,0,0,.05)'; c.fillRect(i, 0, 3, h); } }) })); towel.position.y = 0.53;
  g.add(t, towel); g.position.set(0, 0, 0); g.visible = false; shadowAll(g); scene.add(g); return g;
}
let damage = 0;
startLab({
  grade: 'الثاني المتوسط', term: 'الأول',
  short: 'نموذج تنقيب عن الآثار', title: 'نموذج تنقيب عن الآثار — استخراج القطع من الكعكة', page: 17,
  materials: ['كعكة من الشوفان فيها زبيب وقطع جوز', 'صينية كبيرة مفروشة بمنشفة ورقية', 'أدوات دقيقة: ملقط، إبرة تشريح، فرشاة صغيرة', 'ماء وصابون'],
  safety: 'لا آكلُ الكعكةَ أو أيَّ شيءٍ في المختبر، وأغسلُ يديَّ بالماءِ والصابونِ بعدَ الانتهاء.',
  hyp: {
    lead: 'عالِمُ الآثارِ يستخرجُ القطعَ القديمةَ من التربةِ دونَ أن يكسرَها. أتوقّع:',
    q: 'لاستخراجِ الزبيبِ والجوزِ دونَ إتلافِ الكعكة، الأفضلُ أن …',
    opts: [{ k: 'a', t: 'أعملَ ببطءٍ وبأدواتٍ دقيقةٍ من أعلى إلى أسفل' }, { k: 'b', t: 'أكسرَ الكعكةَ بسرعةٍ لأصلَ إلى القطع' }],
    good: 'a'
  },
  overview: [[0, 20, 26], [0, 1, 1]],
  build() {
    objs.tray = makeTray(); objs.cookie = makeCookie(); objs.cookie.position.set(-14, 1.25, 8); objs.cookie.scale.setScalar(0.6);
    const pos = [[-3, -2, 'r'], [2.5, -1.5, 'w'], [-1, 2.8, 'r'], [3, 2.6, 'r'], [0.2, 0, 'w'], [-3.6, 1.2, 'w']];
    pos.forEach(([x, z, k], i) => { const m = k === 'r' ? raisin() : walnut(); m.position.set(x, 1.6, z); m.visible = false; m.userData.k = k; scene.add(m); INC.push(m); });
    objs.tw = tool('tweezers'); objs.tw.position.set(12, 0.3, 6); objs.pick = tool('pick'); objs.pick.position.set(12, 0.3, 9); objs.br = tool('brush'); objs.br.position.set(12, 0.3, 12);
    objs.sink = new THREE.Group(); const basin = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3, 2, 32, 1, true), std({ color: 0xf2f4f7, roughness: 0.2, side: THREE.DoubleSide })); basin.position.y = 1; const wat = new THREE.Mesh(new THREE.CircleGeometry(3.4, 32), std({ color: 0x8ec9ea, roughness: 0.05, transparent: true, opacity: 0.7 })); wat.rotation.x = -Math.PI / 2; wat.position.y = 1.4; const soap = new THREE.Mesh(new RoundedBoxGeometry(2, 0.8, 1.2, 2, 0.3), std({ color: 0xf2a6c4, roughness: 0.3 })); soap.position.set(4.5, 0.4, 0); objs.sink.add(basin, wat, soap); objs.sink.position.set(-16, 0, -6); shadowAll(objs.sink); scene.add(objs.sink);
    objs.board = makeBoard(20, 10, [16, 0, -12], { rotY: -0.4 });
  },
  steps: [
    {
      title: 'إحضارُ الكعكة', text: 'أحضرُ كعكةً مصنوعةً من الشوفان، فيها قطعٌ من الجوزِ وحبّاتٌ من الزبيب.',
      hint: 'الكعكة', cam: [[-10, 12, 22], [-12, 1, 7]], target: () => objs.cookie,
      async run() { await tween(1200, (t) => (objs.cookie.rotation.y = t * 3)); addNote('١. النموذج', 'الكعكة تمثّل التربة، والزبيب والجوز يمثّلان القطع الأثرية المدفونة.'); },
      q: [{ p: 'في هذا النموذج، ماذا يمثّلُ الزبيبُ وقطعُ الجوز؟', o: ['القطعَ الأثريةَ (عظامًا وفخّارًا) المدفونةَ في التربة', 'التربةَ نفسَها', 'أدواتِ عالمِ الآثار'], a: 0, ex: 'الكعكةُ تمثّلُ التربةَ أو الصخر، والقطعُ داخلَها تمثّلُ الآثار.' }]
    },
    {
      title: 'وضعُ الكعكةِ على الصينية', text: 'أضعُ الكعكةَ على صينيّةٍ كبيرةٍ مفروشةٍ بمنشفةٍ ورقية، حتى لا تضيعَ أيُّ قطعةٍ صغيرة.',
      hint: 'الكعكة', cam: [[0, 16, 22], [0, 1, 1]], target: () => objs.cookie,
      async run() { objs.tray.visible = true; await carry(objs.cookie, [0, 1.25, 0], null, { h: 5, ms: 1000 }); await tween(500, (t) => objs.cookie.scale.setScalar(0.6 + 0.4 * t)); objs.cookie.position.y = 1.35; sfx('tap'); INC.forEach((m) => (m.visible = true)); INC.forEach((m) => { m.position.y = 2.3; }); }
    },
    {
      title: 'الاستخراجُ بعناية', text: 'أحاولُ استخراجَ حبّاتِ الزبيبِ وقطعِ الجوزِ بعنايةٍ دونَ أن أتلفَ الكعكة، مستعينًا بالأدواتِ الدقيقة: أكشفُ بالفرشاة، وأحرّرُ القطعةَ بالإبرة، وألتقطُها بالملقط.',
      hint: 'الفرشاة', cam: [[2, 14, 16], [0, 1.5, 0]], target: () => objs.br,
      async run() {
        const out = []; let n = 0;
        for (const m of INC) {
          const p = m.position.clone();
          await carry(objs.br, [p.x + 2.8, 2.6, p.z], [0, 0, 0.3], { h: 2, ms: 350 }); for (let k = 0; k < 3; k++) { await moveTo(objs.br, [p.x + 2.8 + (k % 2 ? 0.5 : -0.5), 2.4, p.z], 140); sfx('sand', 0.15); }
          await carry(objs.pick, [p.x + 2.4, 2.4, p.z], [0, 0, -0.3], { h: 2, ms: 300 }); sfx('tap');
          await carry(objs.tw, [p.x + 2.2, 2.5, p.z], null, { h: 2, ms: 300 });
          const dst = [7.5, 0.75, -5 + n * 1.6]; await Promise.all([carry(m, dst, null, { h: 3, ms: 600 }), carry(objs.tw, [dst[0] + 2.2, 1.6, dst[2]], null, { h: 3, ms: 600 })]); sfx('click');
          crumbs(p.x, p.z, 2); damage += 1; n++;
          out.push([AR2(n), m.userData.k === 'r' ? 'زبيب' : 'جوز', `(${AR2(Math.round(p.x + 6))}، ${AR2(Math.round(p.z + 6))})`, 'سليمة']);
          objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'سجلّ القطع المستخرجة', head: ['الرقم', 'القطعة', 'موقعها (س، ص)', 'حالتها'], rows: out, hl: n - 1 }));
        }
        for (const t of [objs.tw, objs.pick, objs.br]) await carry(t, [12, 0.3, t === objs.tw ? 6 : t === objs.pick ? 9 : 12], [0, 0, 0], { h: 2, ms: 300 });
        addNote('٣. الاستخراج', 'استُخرجت ٦ قطع سليمة (٣ زبيب و٣ جوز) مع تسجيل موقع كل قطعة، وتفتّت جزء صغير من الكعكة حول كل قطعة.');
      },
      q: [
        { p: 'لماذا سجّلنا موقعَ كلِّ قطعةٍ قبل استخراجِها؟', o: ['لأنّ موقعَ القطعةِ جزءٌ من الدليلِ العلميِّ ويُفقَدُ بعد نقلِها', 'لتزيينِ الجدول', 'لا فائدةَ من ذلك'], a: 0, ex: 'علماءُ الآثارِ يرسمونَ الخرائطَ ويصوّرونَ كلَّ قطعةٍ في مكانِها؛ لأنّ الموقعَ يكشفُ عمرَها وعلاقتَها بغيرِها.' },
        { p: 'ما الذي يشبهُ فيه استخراجُ الزبيبِ عملَ عالمِ الآثار؟', o: ['كلاهما يحتاجُ إلى صبرٍ وأدواتٍ دقيقةٍ وعملٍ بطيءٍ حتى لا تتلفَ القطع', 'كلاهما سريعٌ وسهل', 'لا تشابهَ بينهما'], a: 0, ex: 'لكنّ استخراجَ الآثارِ أصعب؛ فالقطعُ قديمةٌ وهشّةٌ وقد تكونُ مدفونةً عميقًا.' }
      ]
    },
    {
      title: 'غسلُ اليدين', text: 'بعدَ الانتهاءِ أغسلُ يديَّ بالماءِ والصابون، ولا آكلُ شيئًا من الكعكة.',
      hint: 'حوض الغسيل', cam: [[-12, 12, 12], [-16, 1, -6]], target: () => objs.sink,
      async run() { sfx('pour', 1.5); await wait(1500); addNote('٤. السلامة', 'غُسلت اليدان بالماء والصابون.'); }
    }
  ],
  concl: '<p>استخراجُ القطعِ من الكعكةِ <b>نموذجٌ</b> لعملِ علماءِ الآثار: نعملُ ببطءٍ، ونستعملُ <b>أدواتٍ دقيقة</b> (فرشاة، إبرة، ملقط)، ونسجّلُ <b>موقعَ كلِّ قطعة</b> قبل نقلِها. لكنّ التنقيبَ الحقيقيَّ أصعب؛ فالآثارُ قديمةٌ هشّةٌ مدفونةٌ في تربةٍ أو صخر، وأيُّ خطأٍ قد يُتلفُ دليلًا لا يُعوَّض.</p>',
  more: 'اكتبْ في دفترِ العلومِ عباراتٍ تقارنُ فيها بين استخراجِ الزبيبِ من الكعكة، واستخراجِ العظامِ والبقايا الفخّاريةِ من تربةِ الأرض.'
});
