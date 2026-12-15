// ===== التجربة الاستهلالية: قياسُ درجةِ الحرارة — الثاني المتوسط ف٢ · ص ١٤٩ =====
const BOWLS = [{ n: 'بارد وثلج', T: 5, col: 0x5aa8e8, x: -10 }, { n: 'ماء فاتر', T: 30, col: 0x9fd4a8, x: 0 }, { n: 'ماء دافئ', T: 42, col: 0xe88a5a, x: 10 }];
function makeBowl(b) {
  const pts = []; for (let i = 0; i <= 14; i++) { const t = i / 14; pts.push(new THREE.Vector2(3.2 + 1.6 * Math.sin(t * 1.4), t * 3.4)); } pts.unshift(new THREE.Vector2(0, 0));
  const g = new THREE.Group(); const bowl = new THREE.Mesh(new THREE.LatheGeometry(pts, 48), glassMaterial(0xffffff, 0.06)); bowl.renderOrder = 5; g.add(bowl);
  const w = new THREE.Mesh(new THREE.CylinderGeometry(4.5, 3.3, 2.6, 40), new THREE.MeshPhysicalMaterial({ color: 0xbfe4f6, roughness: 0.05, transparent: true, opacity: 0.5, depthWrite: false })); w.position.y = 1.5; g.add(w);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(4.7, 0.15, 8, 48), std({ color: b.col, roughness: 0.4, emissive: b.col, emissiveIntensity: 0.3 })); ring.rotation.x = Math.PI / 2; ring.position.y = 3.45; g.add(ring);
  g.position.set(b.x, 0, 0); scene.add(g); blob(g, 5.5, 0.35, false); makeTag(b.n, { w: 4.8, h: 1.1, pos: [b.x, 0.3, 6], bg: '#' + new THREE.Color(b.col).getHexString(), fg: '#fff' });
  if (b.T > 40) { g.userData.steam = []; for (let i = 0; i < 8; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.6, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.15, depthWrite: false })); s.userData.o = R(0, 1); g.add(s); g.userData.steam.push(s); } }
  return g;
}
function makeHand(col) {
  const g = new THREE.Group(); const m = new THREE.MeshPhysicalMaterial({ color: 0xe0ac86, roughness: 0.55, sheen: 0.5 });
  const palm = new THREE.Mesh(new RoundedBoxGeometry(2.4, 0.9, 2.8, 3, 0.4), m); g.add(palm);
  [-0.85, -0.3, 0.25, 0.8].forEach((x, i) => { const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 1.5 + (i === 1 || i === 2 ? 0.3 : 0), 4, 8), m); f.rotation.x = Math.PI / 2; f.position.set(x, 0, -2.1); g.add(f); });
  const th = new THREE.Mesh(new THREE.CapsuleGeometry(0.27, 1.1, 4, 8), m); th.rotation.set(Math.PI / 2, 0, 0.9); th.position.set(1.5, 0, -0.6); g.add(th);
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.2, 6, 20), std({ color: col, roughness: 0.8 })); arm.rotation.x = Math.PI / 2; arm.position.z = 4.3; g.add(arm);
  g.userData.skin = m; shadowAll(g); scene.add(g); return g;
}
function makeThermometer() {
  const g = new THREE.Group(); const t = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 10, 12), glassMaterial(0xffffff, 0.3)); t.position.y = 5;
  const b = new THREE.Mesh(new THREE.SphereGeometry(0.3, 12, 8), std({ color: 0xd92626 })); b.position.y = 0.2; const cg = new THREE.CylinderGeometry(0.08, 0.08, 1, 8); cg.translate(0, 0.5, 0); const c = new THREE.Mesh(cg, std({ color: 0xd92626 })); c.position.y = 0.4; c.scale.y = 2.2;
  g.add(t, b, c); g.userData.col = c; g.position.set(16, 0.3, 8); g.rotation.z = Math.PI / 2; shadowAll(g); scene.add(g);
  const scr = lcdTex(['#11242b', '#0a171c'], '#ffcf6e'); scr.write('--', '°C'); const d = new THREE.Mesh(new THREE.PlaneGeometry(4, 1.8), new THREE.MeshBasicMaterial({ map: scr })); d.position.set(0, 13, -2); scene.add(d); g.userData.scr = scr; return g;
}
function feel(hand, warm) { const c0 = new THREE.Color(0xe0ac86), c1 = new THREE.Color(warm ? 0xf08a7a : 0xb8c8e8); return tween(900, (t) => hand.userData.skin.color.copy(c0).lerp(c1, t)); }
startLab({
  grade: 'الثاني المتوسط', term: 'الثاني',
  short: 'قياس درجة الحرارة', title: 'قياسُ درجةِ الحرارة — هل يصلحُ الإحساسُ لتحديدِ درجةِ الحرارةِ بدقّة؟', page: 149,
  materials: ['ثلاثة أحواض بلاستيكية صغيرة', 'ماء فاتر', 'ماء بارد وثلج مجروش', 'ماء دافئ', 'مقياس حرارة', 'ساعة إيقاف'],
  safety: 'أحرصُ ألّا يكونَ الماءُ ساخنًا جدًّا.',
  hyp: {
    lead: 'نُدركُ أنّ الحساءَ ساخنٌ بلمسِ الإناء. لكن هل تعطي الحواسُّ قياسًا دقيقًا؟ أتوقّع:',
    q: 'عند وضعِ اليدين معًا في الماءِ الفاترِ بعد الماءِ البارد والساخن فإنّهما …',
    opts: [{ k: 'a', t: 'تحسّانِ بإحساسينِ مختلفين مع أنّ الماءَ واحد' }, { k: 'b', t: 'تحسّانِ بالإحساسِ نفسِه تمامًا' }],
    good: 'a'
  },
  overview: [[0, 20, 30], [0, 2, 1]],
  build() {
    objs.bowls = BOWLS.map(makeBowl); objs.th = makeThermometer();
    objs.L = makeHand(0x2e86de); objs.L.position.set(-6, 1, 14); objs.R = makeHand(0x2e86de); objs.R.position.set(6, 1, 14); objs.R.scale.x = -1;
    objs.watch = makeStopwatch([-16, 0, 8]);
    objs.board = makeBoard(22, 10, [0, 0, -16]);
    lab.hooks.push((dt, T) => { const st = objs.bowls[2].userData.steam; st && st.forEach((s) => { const k = (T * 0.25 + s.userData.o) % 1; s.position.set(Math.sin(k * 9 + s.userData.o * 6) * 1.5, 3.5 + k * 6, Math.cos(k * 7) * 1.2); s.material.opacity = 0.18 * (1 - k); s.scale.setScalar(0.6 + k * 1.4); }); });
  },
  steps: [
    {
      title: 'تجهيزُ الأوعيةِ الثلاثة', text: 'أحضرُ ثلاثةَ أحواضٍ بلاستيكيةٍ صغيرة: أملأُ الأوّلَ بماءٍ فاتر، والثانيَ بماءٍ باردٍ وثلجٍ مجروش، والثالثَ بماءٍ دافئ، وأضعُ علامةً على كلِّ حوض.',
      hint: 'الأوعية', cam: [[0, 16, 24], [0, 2, 1]], target: () => objs.bowls[1], async run() { sfx('pour', 1.6); await wait(1400); }
    },
    {
      title: 'قياسُ درجةِ حرارةِ الماءِ الفاتر', text: 'أستخدمُ مقياسَ الحرارةِ لأقيسَ درجةَ حرارةِ الماءِ الفاتر، وأسجّلُها.',
      hint: 'مقياس الحرارة', cam: [[2, 14, 20], [2, 5, 0]], target: () => objs.th,
      async run() { await carry(objs.th, [0, 1, 0], [0, 0, 0], { h: 6, ms: 1000 }); await tween(1200, (t) => { objs.th.userData.col.scale.y = 2.2 + 1.6 * t; objs.th.userData.scr.write(String(Math.round(24 + 6 * t)), '°C'); }); sfx('beep');
        await carry(objs.th, [16, 0.3, 8], [0, 0, Math.PI / 2], { h: 6, ms: 900 }); addNote('٢. القياس', 'درجة حرارة الماء الفاتر بمقياس الحرارة: ٣٠ °س.'); }
    },
    {
      title: 'غمرُ اليدين دقيقة', text: 'أضعُ يدًا في الحوضِ البارد والأخرى في الحوضِ الدافئ مدّةَ دقيقة.', tip: 'أحرصُ ألّا يكونَ الماءُ ساخنًا جدًّا.',
      hint: 'اليدين', cam: [[0, 14, 26], [0, 3, 2]], target: () => objs.L,
      async run() { await Promise.all([carry(objs.L, [-10, 3.2, 2.2], [-1.2, 0, 0], { h: 4, ms: 1000 }), carry(objs.R, [10, 3.2, 2.2], [-1.2, 0, 0], { h: 4, ms: 1000 })]); sfx('drip');
        FF(true); await Promise.all([tween(2400, (t) => { objs.watch.set(t * 60, ''); ffSet(t, `${AR2(Math.round(t * 60))} ث`); }, lin), feel(objs.L, false), feel(objs.R, true)]); FF(false); sfx('beep'); }
    },
    {
      title: 'وضعُ اليدين معًا في الماءِ الفاتر', text: 'أنقلُ يديَّ معًا إلى الحوضِ الفاتر، وأسجّلُ إحساسي في كلِّ يد.',
      hint: 'اليدين', cam: [[0, 12, 20], [0, 3, 1]], target: () => objs.R,
      async run() { await Promise.all([carry(objs.L, [-1.6, 3.2, 2.2], [-1.2, 0, 0], { h: 4, ms: 900 }), carry(objs.R, [1.6, 3.2, 2.2], [-1.2, 0, 0], { h: 4, ms: 900 })]); sfx('drip');
        objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'الحواسّ مقابل أداة القياس', head: ['', 'اليد اليسرى (كانت في البارد)', 'اليد اليمنى (كانت في الساخن)', 'مقياس الحرارة'], rows: [['الماء الفاتر يبدو', 'دافئًا 🔥', 'باردًا ❄', '٣٠ °س']] }));
        addNote('٤. الإحساس', 'اليد التي كانت في الماء البارد أحسّت بالماء الفاتر دافئًا، والتي كانت في الساخن أحسّت به باردًا، مع أن حرارته ٣٠ °س لكلتيهما.'); },
      q: [
        { p: 'بمَ أحسّت اليدُ التي كانت في الماءِ البارد؟', o: ['أحسّت بأنّ الماءَ الفاترَ دافئ', 'أحسّت بأنّه بارد جدًّا', 'لم تحسّ بشيء'], a: 0, ex: 'الحواسُّ تقارنُ بما سبق؛ فاليدُ الباردةُ تكتسبُ حرارةً من الماءِ الفاتر فتشعرُ بالدفء.' },
        { p: 'لماذا لا يصلحُ الإحساسُ لتحديدِ درجةِ الحرارةِ بدقّة؟', o: ['لأنّ الإحساسَ يعتمدُ على اتجاهِ انتقالِ الطاقةِ الحراريةِ بين اليدِ والماء، لا على درجةِ الحرارةِ نفسِها', 'لأنّ اليدينِ متماثلتان', 'لأنّ الماءَ الفاترَ ليس له درجةُ حرارة'], a: 0, ex: 'اليدُ الباردةُ تكتسبُ طاقةً من الماءِ فتشعرُ بالدفء، واليدُ الدافئةُ تفقدُ طاقةً فتشعرُ بالبرودة.' }
      ]
    }
  ],
  concl: '<p>أحسّت اليدُ التي كانت في الماءِ البارد بأنّ الماءَ الفاترَ <b>دافئ</b>، وأحسّت الأخرى بأنّه <b>بارد</b>، مع أنّ <b>مقياسَ الحرارةِ</b> أعطى القيمةَ نفسَها (٣٠ °س). فالحواسُّ تعطي وصفًا <b>نسبيًّا</b> غيرَ دقيق، ولذلك يستخدمُ العلماءُ <b>أدواتِ القياس</b> للحصولِ على معلوماتٍ دقيقةٍ قابلةٍ للمقارنة.</p>',
  more: 'ابحثْ عن أنواعِ مقاييسِ الحرارة (الزئبقي، الكحولي، الرقمي، الأشعّة تحت الحمراء) وكيف يعملُ كلٌّ منها.'
});
