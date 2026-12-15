// ===== التجربة الاستهلالية: القوى والحركة — الثالث المتوسط ف٢ · ص ١٠٥ =====
const LEN = 30, BOTTOM_X = -12, V0 = 1.6;
const trials = [{ n: 3, d: 0 }, { n: 2, d: 0 }, { n: 1, d: 0 }];
function rulers() { const g = new THREE.Group(); const m = std({ color: 0xd9b37a, roughness: 0.6, map: canvasTex(1024, 64, (c, w, h) => { c.fillStyle = '#e2c08a'; c.fillRect(0, 0, w, h); c.fillStyle = '#5a4020'; for (let i = 0; i <= 30; i++) { const x = i * w / 30; c.fillRect(x, 0, 2, i % 5 ? 14 : 26); } }) });
  [-0.55, 0.55].forEach((z) => { const r = new THREE.Mesh(new THREE.BoxGeometry(LEN, 0.25, 0.8), m); r.position.set(LEN / 2, 0, z); r.castShadow = true; g.add(r); }); g.position.set(BOTTOM_X, 0.12, 2); scene.add(g); return g; }
function setH(h) { objs.ang = Math.asin(h / LEN); objs.r.rotation.z = objs.ang; objs.books.forEach((b, i) => { b.visible = i < objs.nb; }); }
function marblePos(s) { const a = objs.ang; return V3(BOTTOM_X + Math.cos(a) * s, 0.12 + Math.sin(a) * s + 0.55, 2); }
startLab({
  grade: 'الثالث المتوسط', term: 'الثاني',
  short: 'القوى والحركة', title: 'القوى والحركة — كيف يؤثّرُ ميلُ السطحِ في حركةِ الكرة؟', page: 105,
  materials: ['ثلاثة كتب', 'مسطرتان خشبيتان', 'كرة زجاجية', 'شريط قياس'],
  safety: 'ألتقطُ الكرةَ الزجاجيةَ إذا سقطت حتى لا ينزلقَ عليها أحد.',
  hyp: {
    lead: 'ننقرُ الكرةَ بالقوّةِ نفسِها لتصعدَ سطحًا مائلًا، ونغيّرُ عددَ الكتب. أتوقّع:',
    q: 'أتوقّعُ أنّه كلّما زادَ ميلُ السطحِ فإنّ المسافةَ التي تصعدُها الكرةُ …',
    opts: [{ k: 'a', t: 'تقلّ' }, { k: 'b', t: 'تزداد' }],
    good: 'a'
  },
  overview: [[2, 12, 32], [2, 3, 0]],
  build() { objs.books = []; let y = 0; for (let i = 0; i < 3; i++) { const b = makeBooks(1, [BOTTOM_X + LEN * 0.97, y, 2], 0.05 * i); objs.books.push(b); y += b.userData.h; } objs.bookH = y / 3; objs.nb = 3;
    objs.r = rulers(); setH(y); objs.m = new THREE.Mesh(new THREE.SphereGeometry(0.55, 32, 20), new THREE.MeshPhysicalMaterial({ color: 0x5dade2, transmission: 0.6, roughness: 0.05, thickness: 1, clearcoat: 1 })); objs.m.castShadow = true; objs.m.position.copy(marblePos(0)); scene.add(objs.m);
    objs.mark = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.6, 2.4), new THREE.MeshBasicMaterial({ color: 0xe74c3c })); objs.mark.visible = false; scene.add(objs.mark); objs.board = makeBoard(20, 9, [4, 0, -12]); },
  steps: [0, 1, 2].map((k) => ({
    title: ['السطحُ المائلُ على ثلاثةِ كتب', 'باستخدامِ كتابين', 'باستخدامِ كتابٍ واحد'][k],
    text: k === 0 ? 'أسندُ مسطرتين متوازيتين إلى ثلاثةِ كتبٍ لأعملَ سطحًا مائلًا، وأضعُ الكرةَ الزجاجيةَ أسفلَ الفراغِ بينهما، ثم أنقرُها لترتفعَ إلى أعلى، وأقيسُ أعلى مسافةٍ تصلُ إليها.' : `أكرّرُ الخطوةَ السابقةَ بالنقرةِ نفسِها مستخدمًا ${k === 1 ? 'كتابين' : 'كتابًا واحدًا'}، وأقيسُ أعلى مسافة.`,
    hint: 'الكرة الزجاجية', cam: [[4, 10, 32], [4, 3, 2]], target: () => objs.m,
    async run() { objs.nb = 3 - k; setH(objs.bookH * objs.nb); objs.m.position.copy(marblePos(0)); objs.mark.visible = false; await wait(400); sfx('tap');
      const g = 9.8 * Math.sin(objs.ang), sMax = V0 * V0 / (2 * g) * 10; const tUp = Math.sqrt(2 * sMax / (g * 10)) ; let s = 0;
      await tween(tUp * 1400, (t) => { s = sMax * (1 - (1 - t) * (1 - t)); objs.m.position.copy(marblePos(s)); objs.m.rotation.z -= 0.2; }, lin);
      objs.mark.position.copy(marblePos(sMax)); objs.mark.position.y -= 0.4; objs.mark.rotation.z = objs.ang; objs.mark.visible = true; sfx('click'); trials[k].d = sMax;
      await tween(tUp * 1400, (t) => { objs.m.position.copy(marblePos(sMax * (1 - t * t))); objs.m.rotation.z += 0.2; }, lin);
      objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'أعلى مسافة تصعدها الكرة', head: ['عدد الكتب', 'الارتفاع (سم)', 'أعلى مسافة (سم)'], rows: trials.slice(0, k + 1).map((tr) => [AR2(tr.n), AR2((objs.bookH * tr.n * 1.0).toFixed(1)), AR2(tr.d.toFixed(1))]), hl: k }));
      if (k === 2) addNote('٣. النتيجة', 'كلّما قلّ عدد الكتب (قلّ الميل) صعدت الكرة مسافة أكبر بالنقرة نفسها.'); },
    q: k === 2 ? [
      { p: 'كيف يؤثّرُ ميلُ السطحِ في المسافةِ التي تصعدُها الكرة؟', o: ['كلّما زادَ الميلُ قلّت المسافة؛ لأنّ القوّةَ المعيقةَ (مركّبةَ الجاذبيةِ على السطح) تزداد', 'كلّما زادَ الميلُ زادت المسافة', 'لا يؤثّرُ الميل'], a: 0, ex: 'على السطحِ الأكثرِ ميلًا تكونُ القوّةُ المحصّلةُ المعاكسةُ للحركةِ أكبر، فتتباطأُ الكرةُ أسرعَ وتتوقّفُ بعد مسافةٍ أقصر.' },
      { p: 'لماذا عادت الكرةُ إلى أسفلِ السطحِ بعد توقّفِها؟', o: ['لأنّ قوّةَ الجاذبيةِ ما زالت تؤثّرُ فيها فتغيّرُ اتجاهَ حركتِها', 'لأنّ النقرةَ انعكست', 'لأنّ الكرةَ فقدت كتلتَها'], a: 0, ex: 'القوّةُ المحصّلةُ تغيّرُ سرعةَ الجسمِ واتجاهَ حركتِه (قانونُ نيوتن الثاني).' }
    ] : k === 0 ? [{ p: 'ما القوّةُ التي أبطأت الكرةَ أثناءَ صعودِها؟', o: ['الجاذبيةُ الأرضية (مع قليلٍ من الاحتكاك)', 'قوّةُ النقرِ فقط', 'المغناطيسية'], a: 0, ex: 'تؤثّرُ مركّبةُ الجاذبيةِ على امتدادِ السطحِ عكسَ اتجاهِ الصعود.' }] : undefined
  })),
  concl: '<p>بالنقرةِ نفسِها صعدت الكرةُ <b>مسافةً أقصر</b> عندما كانَ السطحُ <b>أكثرَ ميلًا</b>، و<b>مسافةً أطول</b> عندما قلَّ الميل. فالقوّةُ المحصّلةُ المؤثّرةُ في الكرةِ على امتدادِ السطحِ (مركّبةُ الجاذبية) تزدادُ بزيادةِ الميل، فتتباطأُ الكرةُ أسرع. وتصفُ <b>قوانينُ نيوتن</b> كيف تغيّرُ القوى حركةَ الأجسام: سرعتَها واتجاهَها.</p>',
  more: 'كرّرِ التجربةَ بنقرةٍ أقوى. كيف تتغيّرُ المسافاتُ؟ ولماذا؟'
});
