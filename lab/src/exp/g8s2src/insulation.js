// ===== استقصاء من واقع الحياة (صمّم بنفسك): مقارنةُ الموادِّ العازلةِ للحرارة — الثاني المتوسط ف٢ · ص ١٦٦–١٦٨ =====
const CUPS = [{ n: 'ألومنيوم', col: 0xc8ced4, met: 1, k: 0.055 }, { n: 'زجاج', col: 0xe8f6ff, met: 0, k: 0.04, glass: true }, { n: 'ورق', col: 0xf6f2e8, met: 0, k: 0.03 }, { n: 'فلين (بوليسترين)', col: 0xffffff, met: 0, k: 0.012 }];
const TT = [0, 5, 10, 15, 20, 25, 30], ROOM = 25, T0 = 80;
const temp = (c, t) => ROOM + (T0 - ROOM) * Math.exp(-c.k * t);
const X = (i) => -9 + i * 6;
function cup(c, i) { let m; if (c.glass) m = (() => { const g = glassMaterial(0xe8f6ff, 0.08); g.envMapIntensity = 0.9; return g; })(); else m = std({ color: c.col, metalness: c.met, roughness: c.met ? 0.3 : 0.8 });
  const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.3, 4.2, 32, 1, true), m); b.position.y = 2.1; const bot = new THREE.Mesh(new THREE.CircleGeometry(1.3, 32), m); bot.rotation.x = -Math.PI / 2; bot.position.y = 0.05; g.add(b, bot);
  const w = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.32, 3.2, 28), new THREE.MeshPhysicalMaterial({ color: 0x8ec9ea, transparent: true, opacity: 0.6 })); w.position.y = 1.7; w.visible = false; g.add(w);
  const steam = []; for (let k = 0; k < 5; k++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.5, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false })); s.userData.o = k / 5; g.add(s); steam.push(s); }
  const scr = lcdTex(['#11242b', '#0a171c'], '#ffcf6e'); scr.write('--', '°C'); const d = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.15), new THREE.MeshBasicMaterial({ map: scr })); d.position.set(0, 5.6, 0); g.add(d);
  g.position.set(X(i), 0, 0); shadowAll(b); scene.add(g); makeTag(c.n, { w: 4.4, h: 1, pos: [X(i), 0.3, 3], bg: '#24529e', fg: '#fff' }); g.userData = { w, scr, steam, T: ROOM }; return g; }
startLab({
  grade: 'الثاني المتوسط', term: 'الثاني', bookPages: [166, 167],
  short: 'المواد العازلة للحرارة', title: 'استقصاء: مقارنةُ الموادِّ العازلةِ للحرارة — أيُّ الأكوابِ يحافظُ على المشروبِ ساخنًا مدّةً أطول؟', page: 166,
  materials: ['مخبار مدرّج سعته ١٠٠ مل', 'مقياس حرارة كحولي', 'أكواب: ألومنيوم، زجاج، ورق، فلين (بوليسترين)', 'ساعة إيقاف', 'ماء ساخن'],
  safety: 'أحذرُ الماءَ الساخن، وأتعاملُ بحذرٍ مع الزجاج.',
  hyp: {
    lead: 'تُستخدمُ الأوعيةُ العازلةُ لتقليلِ انتقالِ الطاقةِ الحرارية. أكوّنُ فرضيّة:',
    q: 'أتوقّعُ أنّ الكوبَ الذي تنخفضُ فيه درجةُ حرارةِ الماءِ أبطأَ هو كوبُ …',
    opts: [{ k: 'a', t: 'الفلين (البوليسترين)' }, { k: 'b', t: 'الألومنيوم' }],
    good: 'a'
  },
  overview: [[0, 14, 26], [0, 4, 0]],
  build() { objs.cups = CUPS.map(cup); objs.kettle = makeBottle({ r: 2, h: 7, cap: 0xc0392b }); objs.kettle.position.set(14, 0, 4); scene.add(objs.kettle); objs.watch = makeStopwatch([14, 0, 10]); objs.board = makeBoard(26, 12, [0, 0, -14]);
    lab.hooks.push((dt, T) => objs.cups.forEach((g) => { const hot = (g.userData.T - ROOM) / (T0 - ROOM); g.userData.steam.forEach((s) => { const k = (T * 0.3 + s.userData.o) % 1; s.position.set(Math.sin(k * 8 + s.userData.o * 9) * 0.6, 4.3 + k * 4, Math.cos(k * 6) * 0.5); s.material.opacity = 0.25 * hot * (1 - k); s.scale.setScalar(0.5 + k); }); })); },
  steps: [
    { title: 'تصميمُ التجربةِ والضوابط', text: 'أعملُ خطّة: أضعُ الكمّيّةَ نفسَها من الماءِ الساخنِ (١٠٠ مل بدرجة ٨٠ °س) في كلِّ كوب، وأقيسُ درجةَ الحرارةِ كلَّ ٥ دقائقَ مدّةَ ٣٠ دقيقة في الغرفةِ نفسِها.', hint: 'إبريق الماء الساخن', cam: [[2, 12, 22], [2, 3, 0]], target: () => objs.kettle,
      async run() { const p0 = objs.kettle.position.clone(); for (let i = 0; i < 4; i++) { await carry(objs.kettle, [X(i) + 3.5, 8, 0], [0, 0, 1.6], { h: 2, ms: 500 }); sfx('pour', 0.8); objs.cups[i].userData.w.visible = true; objs.cups[i].userData.T = T0; objs.cups[i].userData.scr.write('80', '°C'); } await carry(objs.kettle, p0, [0, 0, 0], { h: 2, ms: 500 }); },
      q: [{ p: 'ما المتغيّرُ المستقلُّ في هذه التجربة؟', o: ['مادّةُ الكوب', 'كمّيّةُ الماء', 'درجةُ حرارةِ الغرفة'], a: 0, ex: 'نغيّرُ مادّةَ الكوبِ فقط، ونثبّتُ كمّيّةَ الماءِ ودرجةَ حرارتِه الابتدائيةَ وحرارةَ الغرفة.' }] },
    { title: 'القياسُ على فتراتٍ متساوية', text: 'أقيسُ درجةَ حرارةِ الماءِ في كلِّ كوبٍ كلَّ ٥ دقائق، وأدوّنُ ملاحظاتي، وأرسمُ شكلًا بيانيًّا واحدًا لجميعِ الأكواب.', hint: 'ساعة الإيقاف', cam: [[0, 14, 24], [0, 5, -4]], target: () => objs.watch.group,
      async run() { FF(true); await tween(4200, (t) => { const m = t * 30; objs.cups.forEach((g, i) => { g.userData.T = temp(CUPS[i], m); g.userData.scr.write(String(Math.round(g.userData.T)), '°C'); }); objs.watch.set(m * 60, ''); ffSet(t, `${AR2(Math.round(m))} د`); const n = Math.max(2, Math.floor(t * 6) + 1); objs.board.draw((c, W, H) => drawLines(c, W, H, { title: 'درجة حرارة الماء في الأكواب (°س)', xs: TT.slice(0, n), series: CUPS.map((cc, i) => ({ name: cc.n, col: ['#7f8c8d', '#3498db', '#e67e22', '#27ae60'][i], v: TT.slice(0, n).map((tt) => Math.round(temp(cc, tt))) })), ymax: 80, ymin: 20, xl: 'الزمن (دقيقة)', yl: '°س' })); }, lin); FF(false);
        addNote('٢. بعد ٣٠ دقيقة', CUPS.map((c) => `${c.n}: ${AR2(Math.round(temp(c, 30)))} °س`).join('، ')); },
      q: [
        { p: 'كيف تحدّدُ أفضلَ مادّةٍ عازلةٍ بالنظرِ إلى الرسمِ البيانيّ؟', o: ['المادّةُ التي ينحدرُ منحناها أقلَّ (هبوطُ درجةِ الحرارةِ أبطأ)', 'المادّةُ التي ينحدرُ منحناها بسرعة', 'المادّةُ ذاتُ اللونِ الأفتح'], a: 0, ex: 'كوبُ الفلينِ احتفظَ بالحرارةِ أطول، فمنحناه هو الأقلُّ انحدارًا.' },
        { p: 'لماذا يعتمدُ معدّلُ تغيّرِ درجةِ الحرارةِ على مادّةِ الكوب؟', o: ['لأنّ الموادَّ تختلفُ في توصيلِها للحرارة؛ فالفلزّاتُ موصلةٌ جيّدةٌ والفلينُ عازلٌ جيّد', 'لأنّ الماءَ مختلفٌ في كلِّ كوب', 'لا يعتمدُ عليها'], a: 0, ex: 'الفلينُ يحوي فقاعاتِ هواءٍ كثيرة، والهواءُ عازلٌ رديءُ التوصيلِ للحرارة.' }
      ] }
  ],
  concl: '<p>انخفضت درجةُ حرارةِ الماءِ أسرعَ في كوبِ <b>الألومنيوم</b> (موصلٌ جيّدٌ للحرارة)، وأبطأَ في كوبِ <b>الفلين (البوليسترين)</b> (عازلٌ جيّد)، وكانَ الزجاجُ والورقُ بينهما. فالموادُّ العازلةُ <b>تبطّئُ انتقالَ الطاقةِ الحرارية</b>، ولذلك تُصنعُ أكوابُ المشروباتِ الساخنةِ وحافظاتُ الحرارةِ منها.</p>',
  more: 'كيف تتغيّرُ النتائجُ لو غطّيتَ الأكوابَ بأغطية؟ صمّمْ تجربةً لاختبارِ ذلك.'
});
