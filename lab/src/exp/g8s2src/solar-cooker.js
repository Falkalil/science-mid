// ===== استقصاء من واقع الحياة (صمّم بنفسك): الطبخُ بالطاقةِ الشمسية — الثاني المتوسط ف٢ · ص ١٣٨–١٣٩ =====
const TIMES = [0, 10, 20, 30, 40, 50, 60];
const A = [30, 42, 53, 62, 69, 74, 78], B = [30, 36, 41, 45, 48, 50, 52];
function makeCooker(x, reflect) {
  const g = new THREE.Group(); const box = new THREE.Mesh(new RoundedBoxGeometry(6, 3.5, 6, 2, 0.15), std({ color: 0xc9a26b, roughness: 0.9 })); box.position.y = 1.75; g.add(box);
  const inner = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.1, 5.2), std({ color: reflect ? 0xd6dade : 0x8a6a4a, metalness: reflect ? 0.9 : 0, roughness: reflect ? 0.25 : 0.9 })); inner.position.y = 3.5; g.add(inner);
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.2, 1.4, 28), std({ color: 0x111214, roughness: 0.5 })); pot.position.y = 4.2; g.add(pot);
  const wrap = new THREE.Mesh(new THREE.BoxGeometry(5.4, 2.2, 5.4), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.18, roughness: 0.1, depthWrite: false })); wrap.position.y = 4.6; g.add(wrap);
  if (reflect) { [[0, -3, 0], [0, 3, Math.PI], [-3, 0, Math.PI / 2], [3, 0, -Math.PI / 2]].forEach(([dx, dz, r]) => { const f = new THREE.Mesh(new THREE.PlaneGeometry(6, 4), std({ color: 0xe8ecf0, metalness: 1, roughness: 0.15, side: THREE.DoubleSide })); const piv = new THREE.Group(); piv.position.set(dx, 3.5, dz); piv.rotation.y = r; f.position.set(0, 2, -0.0); f.rotation.x = 0.55; f.position.z = -1.1; piv.add(f); g.add(piv); }); }
  const scr = lcdTex(['#11242b', '#0a171c'], '#ffcf6e'); scr.write('30', '°C'); const d = new THREE.Mesh(new THREE.PlaneGeometry(3, 1.3), new THREE.MeshBasicMaterial({ map: scr })); d.position.set(0, 1.8, 3.05); g.add(d);
  g.position.set(x, 0, 0); shadowAll(g); scene.add(g); g.userData = { scr, pot }; g.visible = false; return g;
}
startLab({
  grade: 'الثاني المتوسط', term: 'الثاني', bookPages: [138, 139],
  short: 'الطبخ بالطاقة الشمسية', title: 'استقصاء: الطبخُ بالطاقةِ الشمسية — صمّمْ طبّاخًا شمسيًّا واختبرْ فاعليتَه', page: 138,
  materials: ['لوح إعلانات', 'صندوق كرتوني', 'ورق ألومنيوم', 'علّاقة ملابس معدنية', 'كيس بلاستيك شفّاف', 'وعاء طبخ أسود', 'مقياس حرارة'],
  safety: 'أنتبهُ عند قصِّ الموادّ. يصبحُ الطبّاخُ ساخنًا، فأستخدمُ القفّازاتِ العازلةَ عند حملِ الأجسامِ الساخنة.',
  hyp: {
    lead: 'أصمّمُ طبّاخًا شمسيًّا. أكوّنُ فرضيّة:',
    q: 'أتوقّعُ أنّ الطبّاخَ الأكثرَ فاعليةً هو الذي …',
    opts: [{ k: 'a', t: 'فيه عاكساتٌ من الألومنيوم ووعاءٌ أسودُ مغطّى بغطاءٍ شفّاف' }, { k: 'b', t: 'صندوقٌ كرتونيٌّ بلا عاكسات' }],
    good: 'a'
  },
  overview: [[0, 18, 28], [0, 3, 0]],
  build() { objs.ca = makeCooker(-6, true); objs.cb = makeCooker(6, false); makeTag('تصميمي: عاكسات ألومنيوم', { w: 7, h: 1.1, pos: [-6, 0.3, 5], bg: '#24529e', fg: '#fff' }); makeTag('تصميم زميلي: بلا عاكسات', { w: 7, h: 1.1, pos: [6, 0.3, 5], bg: '#7f8c8d', fg: '#fff' });
    objs.sun = new THREE.Mesh(new THREE.SphereGeometry(2.2, 24, 16), new THREE.MeshBasicMaterial({ color: 0xffd34a, toneMapped: false })); objs.sun.position.set(-14, 26, -20); scene.add(objs.sun); objs.watch = makeStopwatch([0, 0, 9]); objs.board = makeBoard(24, 11, [16, 0, -12], { rotY: -0.5 }); },
  steps: [
    { title: 'تصميمُ الطبّاخِ وصنعُه', text: 'أصمّمُ طبّاخًا شمسيًّا: صندوقًا كرتونيًّا مبطّنًا بالألومنيوم، وعاكساتٍ تركّزُ ضوءَ الشمس، ووعاءً أسودَ يمتصُّ الحرارة، وكيسًا شفّافًا يحبسُ الهواءَ الساخن. وأصنعُ أيضًا تصميمَ زميلي للمقارنة.', hint: 'زر نفّذ', cam: [[0, 14, 24], [0, 3, 0]], target: () => objs.watch.group,
      async run() { for (const c of [objs.ca, objs.cb]) { c.visible = true; c.scale.setScalar(0.01); await tween(800, (t) => c.scale.setScalar(Math.max(0.01, t)), easeOut); sfx('foil', 0.5); } },
      q: [{ p: 'لماذا نستخدمُ وعاءً أسودَ اللون؟', o: ['لأنّ اللونَ الأسودَ يمتصُّ الضوءَ ويحوّلُه إلى طاقةٍ حراريةٍ أكثرَ من الألوانِ الفاتحة', 'لأنّه أجمل', 'لأنّه يعكسُ الضوء'], a: 0, ex: 'الأسطحُ الداكنةُ تمتصُّ معظمَ الأشعّة، والفاتحةُ واللامعةُ تعكسُها.' }] },
    { title: 'قياسُ الفاعلية', text: 'أضعُ الطبّاخينِ في الشمسِ في الوقتِ نفسِه، وفي كلِّ وعاءٍ الكمّيّةُ نفسُها من الماء، وأقيسُ درجةَ حرارةِ الماءِ كلَّ ١٠ دقائقَ مدّةَ ساعة.', hint: 'ساعة الإيقاف', cam: [[0, 16, 26], [0, 4, 0]], target: () => objs.watch.group,
      async run() { const rows = []; FF(true); for (let i = 1; i < TIMES.length; i++) { await tween(700, (t) => { const a = A[i - 1] + (A[i] - A[i - 1]) * t, b = B[i - 1] + (B[i] - B[i - 1]) * t; objs.ca.userData.scr.write(String(Math.round(a)), '°C'); objs.cb.userData.scr.write(String(Math.round(b)), '°C'); objs.ca.userData.pot.material.emissive.setRGB((a - 30) / 160, 0, 0); ffSet((i - 1 + t) / 6, `${AR2(TIMES[i])} دقيقة`); objs.watch.set(TIMES[i - 1] * 60 + 600 * t, ''); }, lin); sfx('tap'); }
        FF(false); objs.board.draw((c, W, H) => drawLines(c, W, H, { title: 'درجة حرارة الماء في الطبّاخين (°س)', xs: TIMES, series: [{ name: 'بعاكسات', col: '#e67e22', v: A }, { name: 'بلا عاكسات', col: '#7f8c8d', v: B }], ymax: 80, xl: 'الزمن (دقيقة)', yl: '°س' })); addNote('٢. النتائج', 'بعد ساعة: الطبّاخ بالعاكسات ٧٨ °س، وبلا عاكسات ٥٢ °س.'); },
      q: [
        { p: 'أيُّ التصميمينِ أكثرُ فاعلية؟ وكيف يمكنُ تحسينُه؟', o: ['المزوّدُ بالعاكسات؛ ويتحسّنُ بعاكساتٍ أكبرَ وعزلٍ أفضلَ وتوجيهِه نحوَ الشمس', 'الذي بلا عاكسات', 'لا فرقَ بينهما'], a: 0, ex: 'العاكساتُ تركّزُ ضوءًا أكثرَ على الوعاء، والعزلُ يقلّلُ فقدَ الحرارة.' },
        { p: 'لماذا يكونُ الطبّاخُ الشمسيُّ أكثرَ فائدةً في بعضِ مناطقِ العالم؟', o: ['في المناطقِ المشمسةِ التي يقلُّ فيها الخشبُ والوقود، فيوفّرُها ويحمي الغابات', 'في المناطقِ الغائمةِ دائمًا', 'في القطبين فقط'], a: 0, ex: 'الطاقةُ الشمسيةُ موردٌ متجدّدٌ ونظيف، وتقلّلُ قطعَ الأشجار.' }
      ] }
  ],
  concl: '<p>رفعَ <b>الطبّاخُ الشمسيُّ</b> المزوّدُ بعاكساتِ الألومنيومِ ووعاءٍ أسودَ مغطّى درجةَ حرارةِ الماءِ إلى نحو <b>٧٨ °س</b> خلالَ ساعة، بينما وصلَ التصميمُ بلا عاكساتٍ إلى ٥٢ °س فقط. فـ<b>تركيزُ أشعّةِ الشمس</b> و<b>امتصاصُها</b> و<b>منعُ فقدِ الحرارة</b> يزيدُ الفاعلية، ويمكنُ بالطاقةِ الشمسيةِ طهيُ الطعامِ دونَ قطعِ الأشجار.</p>',
  more: 'هل تعتقدُ أنّ نتائجَك ستختلفُ إذا جرّبتَ الطبّاخَ في يومٍ غائم؟ صمّمْ تجربةً لاختبارِ ذلك.'
});
