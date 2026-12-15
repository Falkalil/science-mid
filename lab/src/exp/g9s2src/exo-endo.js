// ===== استقصاء من واقع الحياة (صمّم بنفسك): تفاعلاتٌ طاردةٌ للحرارةِ أو ماصّةٌ لها — الثالث المتوسط ف٢ · ص ٦٤–٦٥ =====
const T0 = 22, TT = [0, 1, 2, 3, 4, 5];
const S = [{ n: 'كبد ١', col: 0x7b2a2a, d: 9.5, r: 1.1 }, { n: 'كبد ٢', col: 0x7b2a2a, d: 10.5, r: 1.1 }, { n: 'بطاطس ١', col: 0xe8d9a0, d: 2.5, r: 0.45 }, { n: 'بطاطس ٢', col: 0xe8d9a0, d: 3.5, r: 0.45 }];
const temp = (s, m) => T0 + s.d * (1 - Math.exp(-m * s.r));
const X = (i) => -6 + i * 4;
function bubbles(tube, rate) { const arr = []; for (let i = 0; i < 18; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.12 + Math.random() * 0.08, 8, 6), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0, roughness: 0.1 })); b.userData.o = Math.random(); tube.group.add(b); arr.push(b); } return { arr, rate }; }
startLab({
  grade: 'الثالث المتوسط', term: 'الثاني', bookPages: [64, 65],
  short: 'طاردة أو ماصّة للحرارة', title: 'استقصاء: هل تفاعلُ فوقِ أكسيدِ الهيدروجينِ مع الكبدِ والبطاطسِ طاردٌ للحرارةِ أم ماصٌّ لها؟', page: 64,
  materials: ['أنابيب اختبار وحامل', 'محلول فوق أكسيد الهيدروجين ٣٪', 'كبد دجاج', 'بطاطس', 'مقياس حرارة', 'ساعة إيقاف', 'مخبار مدرّج ٥٠ مل'],
  safety: 'قد يسبّبُ فوقُ أكسيدِ الهيدروجينِ تهيّجًا للجلدِ والعيون؛ أرتدي النظّارةَ والقفّاز، وأغسلُ يديّ بعد الانتهاء.',
  hyp: {
    lead: 'إذا ارتفعت درجةُ حرارةِ المحلولِ بعد التفاعلِ فالتفاعلُ طاردٌ للحرارة، وإذا انخفضت فهو ماصٌّ لها. أتوقّع:',
    q: 'أتوقّعُ أنّ تفاعلَ فوقِ أكسيدِ الهيدروجينِ مع الكبدِ والبطاطسِ …',
    opts: [{ k: 'a', t: 'طاردٌ للحرارة (ترتفعُ درجةُ الحرارة)' }, { k: 'b', t: 'ماصٌّ للحرارة (تنخفضُ درجةُ الحرارة)' }],
    good: 'a'
  },
  overview: [[0, 14, 32], [0, 5, -3]],
  build() { objs.rack = makeRack(4, [0, 0, 0], 4); objs.tubes = S.map((s, i) => { const t = makeTube({ liquid: 0xeaf6ff, fill: 0, pos: [X(i), 0.5, 0] }); t.lmat.opacity = 0.5; return t; });
    objs.scr = S.map((s, i) => { const sc = lcdTex(['#11242b', '#0a171c'], '#ffcf6e'); sc.write(String(T0), '°C'); const d = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.15), new THREE.MeshBasicMaterial({ map: sc })); d.position.set(X(i), 10.4, 0.6); scene.add(d); makeTag(s.n, { w: 3.4, h: 0.9, pos: [X(i), 6.6, 2], bg: i < 2 ? '#7b2a2a' : '#b8860b', fg: '#fff' }); return sc; });
    objs.bot = makeBottle({ r: 1.8, h: 6, cap: 0x8e44ad }); objs.bot.position.set(12, 0, 3); scene.add(objs.bot); makeTag('H₂O₂ ٣٪', { w: 3.6, h: 1, pos: [12, 7.6, 3] });
    objs.liver = new THREE.Mesh(lumpGeo(0.9, 0.3, 5, 20), std({ color: 0x7b2a2a, roughness: 0.4 })); objs.liver.position.set(-12, 0.5, 4); objs.pot = new THREE.Mesh(new RoundedBoxGeometry(1.4, 1.4, 1.4, 2, 0.2), std({ color: 0xe8d9a0, roughness: 0.7 })); objs.pot.position.set(-12, 0.7, 7); scene.add(objs.liver, objs.pot);
    objs.watch = makeStopwatch([-12, 0, -2]); objs.board = makeBoard(24, 11, [0, 0, -15]); objs.bub = [];
    lab.hooks.push((dt, T) => objs.bub.forEach((B) => B.arr.forEach((b) => { const k = (T * (0.4 + B.rate) + b.userData.o) % 1; b.position.set(Math.sin(b.userData.o * 40) * 0.4, 1 + k * 4.2, Math.cos(b.userData.o * 30) * 0.4); b.material.opacity = B.on ? 0.8 * (Math.random() < B.rate ? 1 : 0.35) : 0; }))); },
  steps: [
    { title: 'قياسُ درجةِ الحرارةِ الابتدائية', text: 'أضعُ ١٠ مل من محلولِ فوقِ أكسيدِ الهيدروجينِ في كلِّ أنبوب، وأقيسُ درجةَ حرارتِه الابتدائية. (العاملُ الضابط: الكمّيةُ ودرجةُ الحرارةِ الابتدائيةُ نفسُها في كلِّ الأنابيب.)', hint: 'زجاجة فوق أكسيد الهيدروجين', cam: [[2, 12, 26], [0, 6, 0]], target: () => objs.bot,
      async run() { const p0 = objs.bot.position.clone(); for (let i = 0; i < 4; i++) { await carry(objs.bot, [X(i) + 2.4, 11, 0], [0, 0, 1.5], { h: 3, ms: 450 }); sfx('pour', 0.6); await tween(400, (t) => objs.tubes[i].setFill(t * 0.5)); } await carry(objs.bot, p0, [0, 0, 0], { h: 3, ms: 500 }); addNote('١. البداية', `درجة الحرارة الابتدائية في جميع الأنابيب ${AR2(T0)} °س.`); },
      q: [{ p: 'ما المتغيّرُ المستقلُّ في هذا الاستقصاء؟', o: ['نوعُ المادّةِ المضافة (كبد أو بطاطس)', 'حجمُ أنبوبِ الاختبار', 'لونُ المحلول'], a: 0, ex: 'نغيّرُ المادّةَ المضافةَ ونقيسُ التغيّرَ في درجةِ الحرارة (المتغيّرُ التابع).' }] },
    { title: 'إضافةُ الكبدِ والبطاطس', text: 'أضيفُ قطعةً متساويةً من الكبدِ إلى أنبوبين، ومن البطاطسِ إلى الأنبوبين الآخرين (تكرارُ المحاولة)، وأقيسُ درجةَ الحرارةِ كلَّ دقيقةٍ مدّةَ ٥ دقائق.', hint: 'قطعة الكبد', cam: [[0, 12, 26], [0, 6, 0]], target: () => objs.liver,
      async run() { for (let i = 0; i < 4; i++) { const src = i < 2 ? objs.liver : objs.pot; const piece = src.clone(); piece.scale.setScalar(0.45); scene.add(piece); await carry(piece, [X(i), 9, 0], undefined, { h: 2, ms: 400 }); await moveTo(piece, [X(i), 1.6, 0], 400); sfx('drip'); const B = bubbles(objs.tubes[i], S[i].r * 0.6); B.on = true; objs.bub.push(B); }
        FF(true); await tween(4500, (t) => { const m = t * 5; S.forEach((s, i) => objs.scr[i].write(temp(s, m).toFixed(1), '°C')); objs.watch.set(m * 60, ''); ffSet(t, `${AR2(Math.round(m))} د`); const n = Math.max(2, Math.floor(t * 5) + 1);
          objs.board.draw((c, W, H) => drawLines(c, W, H, { title: 'درجة الحرارة (°س) مع الزمن', xs: TT.slice(0, n + 1), series: [{ name: 'متوسط الكبد', col: '#c0392b', v: TT.slice(0, n + 1).map((x) => +((temp(S[0], x) + temp(S[1], x)) / 2).toFixed(1)) }, { name: 'متوسط البطاطس', col: '#d4a017', v: TT.slice(0, n + 1).map((x) => +((temp(S[2], x) + temp(S[3], x)) / 2).toFixed(1)) }], ymax: 34, ymin: 20, xl: 'الزمن (دقيقة)', yl: '°س' })); }, lin); FF(false);
        const avg = (a, b) => ((temp(S[a], 5) + temp(S[b], 5)) / 2 - T0).toFixed(1); addNote('٢. بعد ٥ دقائق', `متوسط الارتفاع: الكبد +${avg(0, 1)} °س، البطاطس +${avg(2, 3)} °س، مع فقاقيع غاز (أكسجين) أكثر في الكبد.`); },
      q: [
        { p: 'ما الأدلّةُ على حدوثِ تفاعلٍ كيميائي؟', o: ['ظهورُ فقاقيعِ غازِ الأكسجين وارتفاعُ درجةِ الحرارة', 'تغيّرُ شكلِ الأنبوب', 'بقاءُ درجةِ الحرارةِ ثابتة'], a: 0, ex: 'انطلاقُ غازٍ وتغيّرُ درجةِ الحرارةِ من علاماتِ التفاعلِ الكيميائي.' },
        { p: 'هل التفاعلُ طاردٌ للحرارةِ أم ماصٌّ لها؟ ولماذا؟', o: ['طاردٌ للحرارة؛ لأنّ درجةَ حرارةِ المحلولِ ارتفعت', 'ماصٌّ للحرارة؛ لأنّ الفقاقيعَ ظهرت', 'لا يمكنُ الحكم'], a: 0, ex: 'انطلقت طاقةٌ حراريةٌ إلى المحلولِ فارتفعت درجةُ حرارتِه، وكانَ التفاعلُ مع الكبدِ أسرعَ وأكثرَ حرارةً لاحتوائِه على إنزيمِ الكتاليز بكمّيةٍ أكبر.' }
      ] }
  ],
  concl: '<p>ظهرت <b>فقاقيعُ غازِ الأكسجين</b> و<b>ارتفعت درجةُ الحرارة</b> في جميعِ الأنابيب، فتفاعلُ فوقِ أكسيدِ الهيدروجينِ مع الكبدِ والبطاطسِ <b>طاردٌ للحرارة</b>: تنطلقُ منه طاقةٌ إلى الوسطِ المحيط. وكانَ التفاعلُ مع <b>الكبدِ</b> أسرعَ وأكبرَ ارتفاعًا في درجةِ الحرارةِ من البطاطس. وتكرارُ المحاولةِ وأخذُ المتوسّطِ يجعلُ النتائجَ أكثرَ دقّة.</p>',
  more: 'صمّمْ تجربةً تختبرُ فيها أثرَ تقطيعِ الكبدِ إلى قطعٍ صغيرةٍ في سرعةِ التفاعل.'
});
