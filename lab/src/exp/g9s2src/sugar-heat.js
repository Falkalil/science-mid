// ===== التجربة الاستهلالية: تعرّفُ التفاعلِ الكيميائي — الثالث المتوسط ف٢ · ص ٤٣ =====
function burner() { const g = new THREE.Group(); const base = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 2, 0.5, 28), std({ color: 0x2c3e50, metalness: 0.4, roughness: 0.4 })); base.position.y = 0.25; const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 5, 20), steel); tube.position.y = 2.9; g.add(base, tube);
  const fm = new THREE.MeshBasicMaterial({ color: 0x4f8cff, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }); const f = new THREE.Mesh(new THREE.ConeGeometry(0.45, 2.6, 20, 1, true), fm); f.position.y = 6.7; const fm2 = fm.clone(); fm2.color.set(0x9fd0ff); const f2 = new THREE.Mesh(new THREE.ConeGeometry(0.25, 1.3, 16, 1, true), fm2); f2.position.y = 6.1; g.add(f, f2); g.position.set(0, 0, 0); shadowAll(base); scene.add(g); g.userData = { fm, fm2, f }; return g; }
function holder() { const g = new THREE.Group(); const w = std({ color: 0xb08a5a, roughness: 0.7 }); const h = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 6, 12), w); h.rotation.z = Math.PI / 2; h.position.x = 3.6; const c = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.1, 8, 24), steel); c.rotation.x = Math.PI / 2; g.add(h, c); scene.add(g); return g; }
startLab({
  grade: 'الثالث المتوسط', term: 'الثاني',
  short: 'تعرّف التفاعل الكيميائي', title: 'تعرّفُ التفاعلِ الكيميائي — ماذا يحدثُ للسكّرِ عند تسخينه؟', page: 43,
  materials: ['٣ جم من السكر', 'أنبوب اختبار كبير', 'ماسك أنابيب', 'موقد (لهب)'],
  safety: 'لا ألمسُ أنبوبَ الاختبارِ لأنّه ساخن، ولا أوجّهُ فوهتَه نحوَ أحدٍ من زملائي، وأرتدي النظّارةَ الواقية.',
  hyp: {
    lead: 'نسخّنُ قليلًا من السكّرِ في أنبوبِ اختبار. أتوقّع:',
    q: 'أتوقّعُ أنّ المادّةَ في الأنبوبِ بعد التسخين …',
    opts: [{ k: 'a', t: 'تتحوّلُ إلى مادّةٍ جديدةٍ مختلفة' }, { k: 'b', t: 'تبقى سكّرًا كما هي' }],
    good: 'a'
  },
  overview: [[0, 10, 20], [0, 6, 0]],
  build() { objs.b = burner(); objs.tube = makeTube({ liquid: 0xfffaf0, fill: 0.12, pos: [7, 0, 4] }); objs.tube.lmat.opacity = 1; objs.tube.lmat.roughness = 0.9; objs.h = holder(); objs.h.position.set(7, 4.5, 4); objs.h.visible = false;
    objs.sugar = makeBottle({ r: 1.6, h: 4, cap: 0xffffff }); objs.sugar.position.set(-6, 0, 4); scene.add(objs.sugar); makeTag('سكّر', { w: 3, h: 1, pos: [-6, 5.4, 4] });
    objs.smoke = []; for (let i = 0; i < 8; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.5, 8, 6), new THREE.MeshBasicMaterial({ color: 0xdddddd, transparent: true, opacity: 0, depthWrite: false })); s.userData.o = i / 8; scene.add(s); objs.smoke.push(s); }
    lab.hooks.push((dt, T) => { const on = objs.b.userData.on || 0; objs.b.userData.fm.opacity = 0.55 * on; objs.b.userData.fm2.opacity = 0.7 * on; objs.b.userData.f.scale.y = 1 + Math.sin(T * 20) * 0.05; const sm = objs.smokeK || 0; const tp = objs.tube.group.position; objs.smoke.forEach((s) => { const k = (T * 0.4 + s.userData.o) % 1; s.position.set(tp.x + Math.sin(k * 7) * 0.5 - k * 1.5, tp.y + 8.5 + k * 4, tp.z); s.material.opacity = 0.35 * sm * (1 - k); s.scale.setScalar(0.6 + k * 1.5); }); }); },
  steps: [
    { title: 'وضعُ السكّرِ وإشعالُ اللهب', text: 'أضعُ ٣ جم من السكّرِ في أنبوبِ اختبارٍ كبير، ثم أُشعلُ اللهبَ بحذر.', hint: 'الموقد', cam: [[3, 9, 20], [2, 4, 2]], target: () => objs.b,
      async run() { sfx('sand', 0.8); await wait(400); sfx('click'); await tween(800, (t) => { objs.b.userData.on = t; }); } },
    { title: 'التسخينُ مدّةَ ٤٥ ثانية', text: 'أرفعُ الأنبوبَ بالماسكِ فوقَ اللهبِ مدّةَ ٤٥ ثانيةً أو حتى ألاحظَ تغيّرًا في السكّر، وأوجّهُ فوهتَه بعيدًا عن زملائي.', hint: 'أنبوب الاختبار', cam: [[9, 10, 22], [1, 6, 0]], target: () => objs.tube.group,
      async run() { objs.h.visible = true; const g = objs.tube.group; await moveTo(g, [0.6, 6.2, 0], 900, [0, 0, -0.45]); objs.h.position.set(0.6 + 1.6, 9.6, 0); objs.h.rotation.z = -0.45;
        const c = new THREE.Color(), A = new THREE.Color(0xfffaf0), B = new THREE.Color(0xc98a2e), Cc = new THREE.Color(0x1b120c); FF(true);
        await tween(4200, (t) => { ffSet(t, `${AR2(Math.round(t * 45))} ث`); if (t < 0.5) c.copy(A).lerp(B, t * 2); else c.copy(B).lerp(Cc, (t - 0.5) * 2); objs.tube.lmat.color.copy(c); objs.tube.lmat.roughness = t > 0.25 ? 0.2 : 0.9; objs.tube.setFill(0.12 + 0.12 * Math.sin(Math.min(1, t * 1.4) * Math.PI) * (t > 0.6 ? 1.6 : 1)); objs.smokeK = Math.min(1, t * 1.6); }, lin); FF(false);
        addNote('٢. الملاحظات', 'انصهر السكّر، ثم تغيّر لونه إلى البنّي فالأسود، وتصاعد بخارٌ ودخانٌ له رائحة، وظهرت قطرات ماء على جدار الأنبوب.'); } },
    { title: 'ملاحظةُ المادّةِ المتبقّية', text: 'أُطفئُ اللهب وأُبعدُ الأنبوبَ ليبرد، ثم ألاحظُ المادّةَ المتبقّيةَ فيه وأقارنُها بالسكّر.', hint: 'الموقد', cam: [[6, 9, 18], [4, 4, 2]], target: () => objs.b,
      async run() { await tween(600, (t) => { objs.b.userData.on = 1 - t; objs.smokeK = 1 - t; }); objs.h.visible = false; await moveTo(objs.tube.group, [7, 0, 4], 900, [0, 0, 0]); },
      q: [
        { p: 'هل بقيت في الأنبوبِ المادّةُ نفسُها (السكّر) بعد التسخين؟', o: ['لا؛ تكوّنت مادّةٌ جديدةٌ سوداءُ (كربون) وبخارُ ماء', 'نعم؛ السكّرُ نفسُه لكنّه ساخن', 'نعم؛ تغيّرَ لونُه فقط'], a: 0, ex: 'تحلّلَ السكّرُ بالحرارةِ إلى كربونٍ أسودَ وماء، فهذا تغيّرٌ كيميائي.' },
        { p: 'أيُّ ممّا يلي ليس دليلًا على حدوثِ تفاعلٍ كيميائي؟', o: ['تغيّرُ شكلِ المادّةِ مع بقائِها المادّةَ نفسَها', 'تغيّرُ اللون', 'انطلاقُ غازٍ أو رائحة'], a: 0, ex: 'تغيّرُ الشكلِ أو الحالةِ وحدَه تغيّرٌ فيزيائي؛ أمّا التغيّرُ الكيميائيُّ فينتجُ موادَّ جديدة.' }
      ] }
  ],
  concl: '<p>عند تسخينِ السكّرِ <b>انصهر</b> ثم <b>تغيّرَ لونُه</b> إلى البنّيِّ فالأسود، وتصاعدَ <b>بخارٌ ورائحة</b>، وبقيت في الأنبوبِ مادّةٌ سوداءُ هي <b>الكربون</b>. فالمادّةُ لم تبقَ نفسَها، بل تكوّنت موادُّ جديدة؛ وهذا هو <b>التفاعلُ الكيميائي</b>: تغيّرٌ تتحوّلُ فيه موادُّ متفاعلةٌ إلى موادَّ ناتجةٍ لها خصائصُ مختلفة.</p>',
  more: 'اذكرْ ثلاثةَ تفاعلاتٍ كيميائيةٍ تحدثُ في مطبخِ منزلِكم، وما الدليلُ على حدوثِ كلٍّ منها؟'
});
