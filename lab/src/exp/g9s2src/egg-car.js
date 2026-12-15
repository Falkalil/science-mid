// ===== استقصاء من واقع الحياة (صمّم بنفسك): اختباراتُ الأمانِ في السيارات — الثالث المتوسط ف٢ · ص ٩٨–٩٩ =====
const RAMP_L = 16, ANG = 0.32, WALL_X = 14;
function car() {
  const g = new THREE.Group(); const foam = std({ color: 0xf8f8f4, roughness: 0.95 });
  const tray = new THREE.Mesh(new RoundedBoxGeometry(5, 0.5, 3, 2, 0.15), foam); tray.position.y = 1.1; g.add(tray);
  const strawM = std({ color: 0xe74c3c, roughness: 0.5 }); [-1.7, 1.7].forEach((x) => { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 3.6, 10), strawM); s.rotation.x = Math.PI / 2; s.position.set(x, 0.75, 0); g.add(s); [-1.75, 1.75].forEach((z) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.25, 24), std({ color: 0x34495e, roughness: 0.6 })); w.rotation.x = Math.PI / 2; w.position.set(x, 0.75, z); g.add(w); }); });
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.75, 1.4, 24, 1, true), std({ color: 0xffffff, roughness: 0.9, side: THREE.DoubleSide })); cup.position.set(0.3, 2.05, 0); cup.visible = false; g.add(cup);
  const belt = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.06, 2.2), std({ color: 0xf1c40f, roughness: 0.5 })); belt.position.set(0.3, 2.95, 0); belt.visible = false; g.add(belt);
  const egg = new THREE.Mesh(new THREE.SphereGeometry(0.6, 24, 16), std({ color: 0xff8fb1, roughness: 0.35 })); egg.scale.set(1, 1.3, 1); egg.position.set(0.3, 2.1, 0); egg.castShadow = true; scene.add(egg);
  g.userData = { cup, belt, egg }; shadowAll(g); scene.add(g); return g;
}
function place(g, x) { const onRamp = x < 0; const y = onRamp ? -x * Math.tan(ANG) : 0; g.position.set(x - 6, y, 0); g.rotation.z = onRamp ? -ANG : 0; }
async function test(safe) {
  const g = objs.car, egg = g.userData.egg; g.userData.cup.visible = safe; g.userData.belt.visible = safe;
  let x = -RAMP_L * Math.cos(ANG), v = 0; place(g, x); egg.position.copy(g.localToWorld(V3(0.3, 2.1, 0))); egg.rotation.set(0, 0, 0);
  FF(true); let t = 0; while (x < WALL_X - 2) { v += (x < 0 ? 9.8 * Math.sin(ANG) : -0.3) / 60; x += v / 60 * 2; place(g, x); egg.position.copy(g.localToWorld(V3(0.3, 2.1, 0))); egg.quaternion.copy(g.quaternion); t += 1 / 60; ffSet(Math.min(1, t / 3), `${AR2(v.toFixed(1))} م/ث`); await wait(16); }
  sfx('tap'); const sp = v; objs.lastV = sp; FF(false);
  if (safe) { await tween(300, (k) => { egg.position.x = g.localToWorld(V3(0.3, 2.1, 0)).x + Math.sin(k * Math.PI) * 0.3; }); return true; }
  const p0 = egg.position.clone(); await tween(900, (k) => { egg.position.set(p0.x + k * 3.2 * 0.9, p0.y + Math.sin(k * Math.PI) * 2.5 - k * (p0.y - 0.8), p0.z + k * 1.2); egg.rotation.z = -k * 6; }, lin); sfx('clink'); return false;
}
startLab({
  grade: 'الثالث المتوسط', term: 'الثاني', bookPages: [98, 99],
  short: 'اختبارات الأمان في السيارات', title: 'استقصاء: اختباراتُ الأمانِ في السيارات — كيف تحمي البيضةَ من أثرِ القصورِ الذاتيِّ عند التصادم؟', page: 98,
  materials: ['صينية خفيفة من البولسترين', 'كأس من البولسترين', 'ماصّتا عصير مختلفتا الحجم', 'دبابيس', 'لاصق', 'بيضة بلاستيكية'],
  safety: 'أوفّرُ لعينيّ الحمايةَ من الأجسامِ المتطايرة.',
  hyp: {
    lead: 'تنطلقُ سيارتي على منحدرٍ ثم تصطدمُ بحاجز. أتوقّع:',
    q: 'أتوقّعُ أنّ البيضةَ تبقى سليمةً في السيارةِ إذا …',
    opts: [{ k: 'a', t: 'ثبّتُّها داخلَ كأسٍ بحزامٍ لاصقٍ يمتصُّ الصدمة' }, { k: 'b', t: 'وضعتُها حرّةً فوق الصينية' }],
    good: 'a'
  },
  overview: [[2, 14, 32], [2, 3, 0]],
  build() { const ramp = new THREE.Mesh(new THREE.BoxGeometry(RAMP_L, 0.4, 5), std({ color: 0xb08a5a, roughness: 0.7 })); ramp.position.set(-6 - RAMP_L / 2 * Math.cos(ANG), RAMP_L / 2 * Math.sin(ANG) - 0.2, 0); ramp.rotation.z = -ANG; ramp.castShadow = true; scene.add(ramp);
    const track = new THREE.Mesh(new THREE.BoxGeometry(WALL_X + 1, 0.1, 5), std({ color: 0x95a5a6, roughness: 0.8 })); track.position.set(-6 + (WALL_X + 1) / 2, 0.05, 0); scene.add(track);
    const wall = new THREE.Mesh(new RoundedBoxGeometry(1.4, 4, 6, 2, 0.2), std({ color: 0xc0392b, roughness: 0.5 })); wall.position.set(WALL_X - 6 + 0.7 + 0.5, 2, 0); wall.castShadow = true; scene.add(wall); makeTag('حاجز التصادم', { w: 5, h: 1, pos: [WALL_X - 5, 5.2, 0], bg: '#c0392b', fg: '#fff' });
    objs.car = car(); place(objs.car, -RAMP_L * Math.cos(ANG)); objs.car.userData.egg.position.copy(objs.car.localToWorld(V3(0.3, 2.1, 0))); objs.board = makeBoard(24, 9, [2, 0, -12]); },
  steps: [
    { title: 'المحاولةُ الأولى: بيضةٌ غيرُ مثبّتة', text: 'أُطلقُ السيارةَ من أعلى المنحدرِ والبيضةُ موضوعةٌ فوقها دون تثبيت، وأراقبُ ما يحدثُ للبيضةِ عند الاصطدامِ بالحاجز.', hint: 'السيارة', cam: [[0, 13, 36], [1, 3, 0]], target: () => objs.car,
      async run() { await test(false); addNote('١. دون تثبيت', `اصطدمت السيارة بسرعة ${AR2(objs.lastV.toFixed(1))} م/ث، فتوقّفت فجأةً وانطلقت البيضة إلى الأمام واصطدمت بالحاجز.`); },
      q: [{ p: 'لماذا اندفعت البيضةُ إلى الأمامِ عندما توقّفت السيارةُ فجأة؟', o: ['بسببِ القصورِ الذاتي؛ فالجسمُ المتحرّكُ يبقى متحرّكًا ما لم تؤثّرْ فيه قوّة', 'لأنّ الحاجزَ جذبها', 'لأنّ البيضةَ أثقلُ من السيارة'], a: 0, ex: 'توقّفت السيارةُ بفعلِ قوّةِ الحاجز، أمّا البيضةُ فلم تؤثّرْ فيها قوّةٌ كافيةٌ لإيقافِها.' }] },
    { title: 'تحسينُ التصميم: كأسٌ وحزام', text: 'أحسّنُ التصميم: أثبّتُ كأسَ البولسترينِ على الصينيةِ وأضعُ البيضةَ داخلَها وأثبّتُها بشريطٍ لاصقٍ كحزامِ الأمان، ثم أكرّرُ الاختبارَ من الارتفاعِ نفسِه.', hint: 'السيارة', cam: [[0, 13, 36], [1, 3, 0]], target: () => objs.car,
      async run() { await test(true); objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'نتائج اختبار التصادم', head: ['التصميم', 'السرعة عند التصادم', 'حالة البيضة'], rows: [['بيضة غير مثبّتة', `${AR2(objs.lastV.toFixed(1))} م/ث`, 'اندفعت وسقطت'], ['كأس + حزام لاصق', `${AR2(objs.lastV.toFixed(1))} م/ث`, 'بقيت سليمة في مكانها']], hl: 1 })); },
      q: [
        { p: 'ما الذي وفّرَ أكبرَ حمايةٍ للبيضة؟', o: ['تثبيتُها بالحزامِ داخلَ الكأسِ الذي يمتصُّ جزءًا من الصدمة', 'زيادةُ سرعةِ السيارة', 'إزالةُ الكأس'], a: 0, ex: 'الحزامُ يؤثّرُ في البيضةِ بقوّةٍ توقفُها مع السيارة، والكأسُ الإسفنجيُّ يطيلُ زمنَ التوقّفِ فيقلُّ أثرُ الصدمة.' },
        { p: 'توقّعْ أثرَ تخفيضِ سرعةِ السيارةِ في سلامةِ البيضة.', o: ['كلّما قلّت السرعةُ قلَّ الزخمُ فيقلُّ أثرُ التصادمِ وتزدادُ السلامة', 'لا أثرَ للسرعة', 'تقلُّ السلامة'], a: 0, ex: 'الزخمُ = الكتلة × السرعة؛ فالسرعةُ الأقلُّ تعني قوّةَ تصادمٍ أصغر.' }
      ] }
  ],
  concl: '<p>عندما تتوقّفُ السيارةُ فجأةً يبقى الراكبُ (البيضة) متحرّكًا بسببِ <b>القصورِ الذاتي</b>. ووفّرَ <b>حزامُ الأمانِ</b> و<b>الكأسُ الماصُّ للصدمة</b> أكبرَ حماية؛ فالحزامُ يوقفُ الراكبَ مع السيارة، والمادّةُ الإسفنجيةُ تطيلُ زمنَ التوقّف. لذلك تُزوَّدُ السياراتُ بأحزمةِ الأمانِ والوسائدِ الهوائيةِ ومناطقَ تمتصُّ الصدمات، وتخفيضُ السرعةِ يقلّلُ الزخمَ وأثرَ التصادم.</p>',
  more: 'ابحثْ عن فكرةِ عملِ الوسادةِ الهوائيةِ في السيارة، وصمّمْ نموذجًا لها لسيارتِك.'
});
