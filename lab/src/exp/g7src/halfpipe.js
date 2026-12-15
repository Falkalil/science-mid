// ===== التجربة الاستهلالية: نموذج الحركة على مسار نصف دائري — الأول المتوسط · ص ٤٣ =====
const L = 11, K = 0.075, Y0 = 3.2, G = 98;   // المسار y = Y0 + K x²
const yAt = (x) => Y0 + K * x * x, dy = (x) => 2 * K * x;

function makeTrack() {
  const N = 90, W = 6, pos = [], uv = [], idx = [];
  for (let i = 0; i <= N; i++) { const x = -L - 1 + (2 * L + 2) * i / N, y = yAt(x); [-W / 2, W / 2].forEach((z, j) => { pos.push(x, y, z); uv.push(i / N, j); }); }
  for (let i = 0; i < N; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const tex = canvasTex(1024, 128, (c, w, h) => { c.fillStyle = '#c9a26b'; c.fillRect(0, 0, w, h); noise(c, w, h, 9000, '#8a6a3e', 0.05, 0.15, 1, 2); c.strokeStyle = 'rgba(90,60,30,.35)'; c.lineWidth = 2; for (let x = 0; x < w; x += 16) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); } });
  const m = new THREE.Mesh(g, std({ map: tex, roughness: 0.85, side: THREE.DoubleSide })); m.castShadow = m.receiveShadow = true; scene.add(m);
  // جدران جانبية منخفضة تمنع خروج الكرة
  [-W / 2, W / 2].forEach((z) => { const pts = []; for (let i = 0; i <= 60; i++) { const x = -L - 1 + (2 * L + 2) * i / 60; pts.push(V3(x, yAt(x) + 0.35, z)); }
    const t = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, 0.18, 6), std({ color: 0xb08a55, roughness: 0.8 })); t.castShadow = true; scene.add(t); });
  m.visible = false; return m;
}

function makeMarble() {
  const g = new THREE.Group();
  const shell = new THREE.Mesh(new THREE.SphereGeometry(0.7, 32, 24), new THREE.MeshPhysicalMaterial({ color: 0xbfe4ff, roughness: 0.03, transparent: true, opacity: 0.45, clearcoat: 1, envMapIntensity: 1.4 }));
  const core = new THREE.Mesh(new THREE.TorusKnotGeometry(0.28, 0.09, 48, 8, 2, 3), std({ color: 0xe23b3b, roughness: 0.3 }));
  g.add(shell, core); g.position.set(18, 0.7, 10); shadowAll(g); scene.add(g); blob(g, 1.1, 0.4, true); g.userData.core = core; return g;
}

function makeFlag(col, txt) {
  const g = new THREE.Group(); const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.6, 8), steel); pole.position.y = 1.3;
  const f = makeTag(txt, { w: 2.6, h: 1, bg: col, fg: '#fff', pos: [1.35, 2.2, 0], parent: g, face: false }); g.add(pole); g.visible = false; scene.add(g); return g;
}

const sim = { on: false, x: 0, v: 0, vmax: 0, peaks: [], lastV: 0 };
function runMarble(x0, secs, onPeak) {
  sim.on = true; sim.x = x0; sim.v = 0; sim.vmax = 0; sim.peaks = []; sim.t = 0; sim.lastV = 0;
  return new Promise((res) => { sim.done = res; sim.dur = secs; sim.onPeak = onPeak; });
}
function hook(dt) {
  if (!sim.on) return;
  const sub = 8, h = dt / sub;
  for (let i = 0; i < sub; i++) {
    const s = dy(sim.x), a = (-G * s / (1 + s * s)) - 0.16 * sim.v;   // احتكاك بسيط
    sim.v += a * h; sim.x += sim.v * h / Math.sqrt(1 + s * s);
    if (Math.sign(sim.v) !== Math.sign(sim.lastV) && sim.lastV !== 0) { sim.peaks.push(sim.x); sim.onPeak && sim.onPeak(sim.x); }
    sim.lastV = sim.v;
  }
  sim.vmax = Math.max(sim.vmax, Math.abs(sim.v));
  const m = objs.marble; m.position.set(sim.x, yAt(sim.x) + 0.7, 0); m.userData.core.rotation.z -= sim.v * dt / 0.7; m.rotation.z -= sim.v * dt / 0.7;
  objs.speed.write(String(Math.round(Math.abs(sim.v) * 2)), 'cm/s');
  sim.t += dt; if (sim.t > sim.dur) { sim.on = false; sim.done(); }
}

async function place(x0) {
  await carry(objs.marble, [x0, yAt(x0) + 0.7, 0], null, { h: 4, ms: 900 }); sfx('tap'); await wait(300);
}

startLab({
  grade: 'الأول المتوسط', term: 'الأول',
  short: 'الحركة على مسار نصف دائري', title: 'نموذج الحركة على مسار نصف دائري', page: 43,
  materials: ['ورقة سميكة أو قطعة كرتون', 'مجموعتان من الكتب', 'كرة زجاجية'],
  safety: 'أُبقي الكرةَ الزجاجيةَ على المسار، وألتقطُها إن سقطتْ حتى لا ينزلقَ عليها أحد.',
  hyp: {
    lead: 'المتزلّجُ يندفعُ إلى أسفلِ أحدِ جانبَي نصفِ الأنبوب ثم يصعدُ الجانبَ الآخر. ماذا تتوقّعُ للكرةِ الزجاجية؟',
    q: 'كلّما بدأت الكرةُ الحركةَ من نقطةٍ أعلى فإنّها …',
    opts: [{ k: 'a', t: 'تصلُ إلى ارتفاعٍ أعلى في الجانبِ الآخر' }, { k: 'b', t: 'تصلُ إلى الارتفاعِ نفسِه مهما كانت نقطةُ البدء' }],
    good: 'a'
  },
  overview: [[0, 18, 46], [0, 6, 0]],
  build() {
    objs.booksL = makeBooks(5, [-L - 5.5, 0, 0], 0.03); objs.booksR = makeBooks(5, [L + 5.5, 0, 0], -0.04);
    objs.track = makeTrack();
    objs.card = new THREE.Mesh(new RoundedBoxGeometry(24, 0.3, 6, 1, 0.1), std({ color: 0xc9a26b, roughness: 0.85 })); objs.card.position.set(0, 0.15, 12); shadowAll(objs.card); scene.add(objs.card);
    objs.marble = makeMarble();
    const scr = lcdTex(['#11242b', '#0a171c'], '#ffcf6e'); scr.write('0', 'cm/s'); objs.speed = scr;
    const d = new THREE.Group(); const fr = new THREE.Mesh(new RoundedBoxGeometry(6, 2.8, 0.5, 2, 0.12), blackPlastic); const fc = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 2.3), new THREE.MeshBasicMaterial({ map: scr })); fc.position.z = 0.26; d.add(fr, fc);
    const st = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 4, 8), steel); st.position.y = -3.2; d.add(st); d.position.set(0, 13, -6); scene.add(d);
    makeTag('السرعة', { w: 3, h: 1, pos: [0, 15, -5.7], face: false, bg: '#1b2b45', fg: '#ffc861' });
    objs.fA = makeFlag('#e67e22', 'أ'); objs.fB = makeFlag('#2e86de', 'ب');
    objs.board = makeBoard(20, 10, [22, 0, -12], { rotY: -0.5 });
    lab.hooks.push(hook);
  },
  steps: [
    {
      title: 'بناءُ نموذجِ نصفِ الأنبوب', text: 'أستعملُ قطعةَ كرتونٍ لعملِ مسارٍ على هيئةِ حرف U بين مجموعتينِ من الكتب، ليكونَ نموذجًا لنصفِ أنبوب. والكرةُ الزجاجيةُ نموذجٌ للوحِ التزلّج.',
      hint: 'قطعة الكرتون', cam: [[0, 16, 38], [0, 4, 3]], target: () => objs.card,
      async run() {
        await moveTo(objs.card, [0, 6, 0], 900); sfx('foil', 0.5);
        objs.track.visible = true; objs.track.scale.y = 0.02;
        await Promise.all([tween(900, (t) => { objs.card.scale.set(1 - t * 0.98, 1, 1); objs.track.scale.y = Math.max(0.02, t); })]);
        objs.card.visible = false;
        addNote('١. النموذج', 'مسار كرتوني على هيئة حرف U مثبّت بين مجموعتين من الكتب.');
      }
    },
    {
      title: 'الإفلاتُ قربَ قاعِ المنحنى', text: 'أُفلتُ الكرةَ الزجاجيةَ عند نقطةٍ قريبةٍ من قاعِ المنحنى، وأراقبُ حركتَها: إلى أيِّ ارتفاعٍ تصل؟ وأين تكونُ سرعتُها أكبرَ ما يمكن؟',
      hint: 'الكرة الزجاجية', cam: [[0, 14, 34], [0, 6, 0]], target: () => objs.marble,
      async run() {
        await place(-5); objs.fA.position.set(-5, yAt(-5) + 0.2, -3.2); objs.fA.visible = true;
        let first = null; await runMarble(-5, 6, (x) => { if (first === null && x > 0) { first = x; objs.fB.position.set(x, yAt(x) + 0.2, -3.2); objs.fB.visible = true; sfx('tap'); } });
        sim.r1 = { h0: 2 * (yAt(-5) - Y0), h1: 2 * (yAt(first) - Y0), v: sim.vmax * 2 };
        objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'نتائج الإفلات', head: ['نقطة البدء', 'ارتفاع البدء', 'أقصى ارتفاع مقابل', 'أكبر سرعة'], rows: [['قرب القاع', AR2(sim.r1.h0.toFixed(1)) + ' سم', AR2(sim.r1.h1.toFixed(1)) + ' سم', AR2(Math.round(sim.r1.v)) + ' سم/ث']] }));
        addNote('٢. قرب القاع', `بدأت الكرة من ارتفاع ${AR2(sim.r1.h0.toFixed(1))} سم وصعدت إلى ${AR2(sim.r1.h1.toFixed(1))} سم في الجانب الآخر؛ أكبر سرعة عند القاع.`);
      },
      q: [{ p: 'أين كانت سرعةُ الكرةِ أكبرَ ما يمكن؟', o: ['عند قاعِ المنحنى', 'عند نقطةِ الإفلات', 'عند أعلى نقطةٍ في الجانبِ الآخر'], a: 0, ex: 'تتسارعُ الكرةُ وهي تنزلُ بفعلِ الجاذبية، فتبلغُ أكبرَ سرعةٍ عند القاع، ثم تتباطأُ وهي تصعد.' }]
    },
    {
      title: 'الإفلاتُ قربَ حافّةِ المنحنى', text: 'أُفلتُ الكرةَ الزجاجيةَ عند نقطةٍ قربَ حافّةِ المنحنى، وأراقبُ الحركة، ثم أقارنُها بحركتِها في الخطوةِ السابقة.',
      hint: 'الكرة الزجاجية', cam: [[0, 15, 36], [0, 7, 0]], target: () => objs.marble,
      async run() {
        objs.fB.visible = false; await place(-10.3); objs.fA.position.set(-10.3, yAt(-10.3) + 0.2, -3.2);
        let first = null; await runMarble(-10.3, 6, (x) => { if (first === null && x > 0) { first = x; objs.fB.position.set(x, yAt(x) + 0.2, -3.2); objs.fB.visible = true; sfx('tap'); } });
        const r2 = { h0: 2 * (yAt(-10.3) - Y0), h1: 2 * (yAt(first) - Y0), v: sim.vmax * 2 };
        objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'نتائج الإفلات', head: ['نقطة البدء', 'ارتفاع البدء', 'أقصى ارتفاع مقابل', 'أكبر سرعة'], hl: 1, rows: [['قرب القاع', AR2(sim.r1.h0.toFixed(1)) + ' سم', AR2(sim.r1.h1.toFixed(1)) + ' سم', AR2(Math.round(sim.r1.v)) + ' سم/ث'], ['قرب الحافّة', AR2(r2.h0.toFixed(1)) + ' سم', AR2(r2.h1.toFixed(1)) + ' سم', AR2(Math.round(r2.v)) + ' سم/ث']] }));
        addNote('٣. قرب الحافّة', `بدأت من ارتفاع ${AR2(r2.h0.toFixed(1))} سم وصعدت إلى ${AR2(r2.h1.toFixed(1))} سم تقريبًا، وكانت سرعتها عند القاع أكبر.`);
      },
      q: [
        { p: 'كيف أثّرت نقطةُ بدءِ الحركةِ في الارتفاعِ الذي تصلُ إليه الكرةُ في الجانبِ الآخر؟', o: ['كلّما كانت نقطةُ البدءِ أعلى وصلت الكرةُ إلى ارتفاعٍ أعلى', 'لم تؤثّر', 'كلّما كانت أعلى وصلت إلى ارتفاعٍ أقلّ'], a: 0, ex: 'تكتسبُ الكرةُ من الارتفاعِ الأعلى سرعةً أكبرَ عند القاع، فتصعدُ في الجانبِ الآخرِ إلى ارتفاعٍ أعلى.' },
        { p: 'لماذا تصلُ الكرةُ إلى ارتفاعٍ أقلَّ قليلًا من ارتفاعِ البدء؟', o: ['بسببِ الاحتكاكِ ومقاومةِ الهواء', 'لأنّ الجاذبيةَ تختفي', 'لأنّ الكرةَ تفقدُ كتلتَها'], a: 0, ex: 'الاحتكاكُ بين الكرةِ والمسارِ ومقاومةُ الهواءِ يُبطئانِ الكرةَ قليلًا في كلِّ مرّة، فيقلُّ الارتفاعُ تدريجيًّا حتى تستقرَّ في القاع.' }
      ]
    }
  ],
  concl: '<p>تسحبُ <b>الجاذبيةُ</b> الكرةَ إلى أسفل، فتتسارعُ وهي تنزلُ وتبلغُ <b>أكبرَ سرعةٍ عند القاع</b>، ثم تتباطأُ وهي تصعدُ الجانبَ الآخر. وكلّما بدأت الحركةُ من نقطةٍ أعلى وصلت الكرةُ إلى ارتفاعٍ أعلى في الجانبِ الآخر، لكنّه أقلُّ قليلًا من ارتفاعِ البدءِ بسببِ <b>الاحتكاك</b>.</p>',
  more: 'جرّبْ مسارًا أشدَّ انحدارًا أو كرةً أثقل. هل يتغيّرُ الارتفاعُ الذي تصلُ إليه الكرة؟'
});
