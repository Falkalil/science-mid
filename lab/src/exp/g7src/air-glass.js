// ===== التجربة الاستهلالية: ملاحظة المادة (هل الكأس فارغة؟) — الأول المتوسط · ص ١٠٣ =====
const TX = 0, TZ = 0, TW = 16, TD = 12, TH = 13, WL = 10;   // الحوض ومستوى الماء
const CR = 2.2, CH = 7.5;

function makeTank() {
  const g = new THREE.Group();
  const walls = glassBox(TW, TH, TD, 0.08); walls.position.y = TH / 2;
  const base = new THREE.Mesh(new RoundedBoxGeometry(TW + 0.6, 0.5, TD + 0.6, 2, 0.2), std({ color: 0x2a3036, roughness: 0.5 })); base.position.y = 0.25;
  const wm = new THREE.MeshPhysicalMaterial({ color: 0x2f8fc8, roughness: 0.08, transparent: true, opacity: 0.42, depthWrite: false, clearcoat: 1 });
  const water = new THREE.Mesh(new THREE.BoxGeometry(TW - 0.3, 1, TD - 0.3), wm); water.geometry.translate(0, 0.5, 0); water.position.y = 0.5; water.scale.y = WL - 0.5; water.renderOrder = 2;
  const surf = new THREE.Mesh(new THREE.PlaneGeometry(TW - 0.3, TD - 0.3), new THREE.MeshPhysicalMaterial({ color: 0x6fc0ea, roughness: 0.02, transparent: true, opacity: 0.55, depthWrite: false, clearcoat: 1, envMapIntensity: 2 }));
  surf.rotation.x = -Math.PI / 2; surf.position.y = WL; surf.renderOrder = 3;
  const back = new THREE.Mesh(new THREE.PlaneGeometry(TW + 10, TH + 10), std({ color: 0x1c2a3e, roughness: 0.9 })); back.position.set(0, TH / 2 + 3, -TD / 2 - 3); back.receiveShadow = true;
  g.add(base, water, surf, walls, back); g.position.set(TX, 0, TZ); scene.add(g); blob(g, 11, 0.4, false);
  return { group: g, water, surf, setLevel: (y) => { water.scale.y = y - 0.5; surf.position.y = y; } };
}

function makeCup() {
  const pts = [[0, 0], [CR - 0.3, 0], [CR, 0.25], [CR + 0.25, CH], [CR + 0.08, CH], [CR - 0.15, 0.4], [0, 0.35]].map((p) => new THREE.Vector2(...p));
  const g = new THREE.Group(); const gm = glassMaterial(0xffffff, 0.04); gm.envMapIntensity = 0.9; const glass = new THREE.Mesh(new THREE.LatheGeometry(pts, 64), gm); glass.renderOrder = 7; g.add(glass);
  const pmat = std({ color: 0xffffff, roughness: 0.95 });
  const paper = new THREE.Mesh(new THREE.CylinderGeometry(CR - 0.25, CR - 0.25, 0.12, 40), pmat); paper.position.y = 0.45; paper.visible = false; g.add(paper);
  // جيب الهواء (يظهر فضّيًّا تحت الماء)
  const air = new THREE.Mesh(new THREE.CylinderGeometry(CR - 0.05, CR + 0.15, CH - 0.5, 48, 1, true), (() => { const m = glassMaterial(0xe8f6ff, 0.08); m.envMapIntensity = 1.2; return m; })()); air.position.y = (CH + 0.5) / 2; air.visible = false; air.renderOrder = 4; g.add(air);
  const inW = new THREE.Mesh(new THREE.CylinderGeometry(CR + 0.18, CR + 0.2, 1, 40), new THREE.MeshPhysicalMaterial({ color: 0x2f8fc8, transparent: true, opacity: 0.55, depthWrite: false })); inW.visible = false; g.add(inW);
  g.position.set(14, 0, 8); shadowAll(glass); scene.add(g); blob(g, 3, 0.4, true);
  return { group: g, paper, pmat, air, inW };
}

function makePaperSheet() {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(CR - 0.25, CR - 0.25, 0.08, 40), std({ color: 0xffffff, roughness: 0.95 })); m.position.set(9, 0.05, 12); m.castShadow = true; scene.add(m); return m;
}

let bubbles = null;
startLab({
  grade: 'الأول المتوسط', term: 'الأول',
  short: 'ملاحظة المادة: الهواء', title: 'ملاحظة المادة — هل الكأسُ الفارغةُ فارغةٌ فعلًا؟', page: 103,
  materials: ['ورقة نشّاف جافّة', 'كأس زجاجية', 'وعاء عميق مملوء بالماء'],
  safety: 'أتعاملُ مع الكأسِ الزجاجيةِ بحذر، وأمسحُ الماءَ المنسكبَ فورًا.',
  hyp: {
    lead: 'ألصقُ ورقةً جافّةً في قاعِ كأسٍ، ثم أقلبُ الكأسَ وأدفعُها رأسيًّا في الماء. ماذا تتوقّع؟',
    q: 'عندما أدفعُ الكأسَ المقلوبةَ رأسيًّا في الماء فإنّ الورقةَ …',
    opts: [{ k: 'a', t: 'تبقى جافّة' }, { k: 'b', t: 'تبتلُّ بالماء' }],
    good: 'a'
  },
  overview: [[6, 22, 40], [4, 6, 2]],
  build() {
    objs.tank = makeTank(); objs.cup = makeCup(); objs.sheet = makePaperSheet();
    objs.board = makeBoard(18, 9, [-20, 0, -8], { rotY: 0.5 });
    bubbles = new Particles(new THREE.SphereGeometry(0.22, 10, 8), glassMaterial(0xffffff, 0.3), 120);
    lab.hooks.push((dt) => bubbles.update(dt));
  },
  steps: [
    {
      title: 'إلصاقُ ورقةِ النشّافِ داخلَ الكأس', text: 'ألصقُ ورقةَ نشّافٍ جافّةً في قاعِ الكأسِ الزجاجيةِ من الداخل.',
      hint: 'ورقة النشّاف', cam: [[12, 12, 24], [12, 2, 9]], target: () => objs.sheet,
      async run() { const c = objs.cup.group.position; await carry(objs.sheet, [c.x, 3.5, c.z], null, { h: 6, ms: 900 }); await moveTo(objs.sheet, [c.x, 0.45, c.z], 500); objs.sheet.visible = false; objs.cup.paper.visible = true; sfx('foil', 0.3);
        addNote('١. الإعداد', 'ورقة نشّاف جافّة مثبّتة في قاع الكأس.'); }
    },
    {
      title: 'قلبُ الكأسِ ودفعُها في الماء', text: 'أقلبُ الكأسَ رأسًا على عقب، ثم أدفعُها رأسيًّا ببطءٍ في الماءِ إلى أقصى عمقٍ ممكن، وألاحظُ ما يحدثُ داخلَ الكأس.',
      hint: 'الكأس', cam: [[4, 12, 30], [0, 6, 0]], target: () => objs.cup.group,
      async run() {
        const cup = objs.cup; await carry(cup.group, [0, WL + CH + 2, 0], [Math.PI, 0, 0], { h: 6, ms: 1300 }); sfx('clink');
        cup.air.visible = true; cup.inW.visible = true;
        const top0 = WL + CH + 2, bot = 1.1 + CH;  // موضعُ قاعِ الكأسِ (في الأعلى بعد القلب)
        await tween(2600, (t) => {
          const y = top0 + (bot - top0) * t; cup.group.position.y = y; const rim = y - CH;     // فوهة الكأس
          const sub = Math.max(0, WL - rim); const rise = Math.min(sub, sub * 0.06);           // الهواء ينضغط قليلًا
          cup.inW.scale.y = Math.max(0.001, rise); cup.inW.position.y = CH - rise / 2; cup.inW.visible = sub > 0.05;
          cup.air.visible = sub > 0.05;
          objs.tank.setLevel(WL + 0.55 * Math.min(1, sub / CH));
        }, easeOut);
        sfx('pour', 0.8);
        addNote('٢. الملاحظة تحت الماء', 'دخل قليل جدًّا من الماء إلى فوهة الكأس، وبقي معظمها مشغولًا بالهواء (يظهر فضّيًّا لامعًا)، وارتفع مستوى الماء في الحوض قليلًا.');
      },
      q: [
        { p: 'لماذا لم يملأ الماءُ الكأسَ عند دفعِها في الحوض؟', o: ['لأنّ الكأسَ مملوءةٌ بالهواء، والهواءُ مادّةٌ تشغلُ حيّزًا', 'لأنّ الماءَ لا يدخلُ الزجاج', 'لأنّ الورقةَ تمنعُ الماء'], a: 0, ex: 'الهواءُ المحبوسُ في الكأسِ مادّةٌ تشغلُ حيّزًا، فلا يستطيعُ الماءُ أن يحلَّ محلَّه.' },
        { p: 'لماذا ارتفعَ مستوى الماءِ في الحوضِ قليلًا؟', o: ['لأنّ الكأسَ والهواءَ داخلَها أزاحا جزءًا من الماء', 'لأنّ الماءَ تمدّد', 'لأنّ الكأسَ أضافت ماءً'], a: 0, ex: 'الجسمُ المغمورُ (والهواءُ المحبوسُ فيه) يُزيحُ ماءً يساوي حجمَه المغمور.' }
      ]
    },
    {
      title: 'سحبُ الكأسِ وفحصُ الورقة', text: 'أسحبُ الكأسَ من الماءِ ببطءٍ وهي رأسيّة، ثم أُخرجُ الورقةَ وأفحصُها.',
      hint: 'الكأس', cam: [[10, 12, 26], [8, 5, 4]], target: () => objs.cup.group,
      async run() {
        const cup = objs.cup; const y0 = cup.group.position.y;
        await tween(1800, (t) => { const y = y0 + (WL + CH + 2 - y0) * t; cup.group.position.y = y; const sub = Math.max(0, WL - (y - CH)); cup.inW.scale.y = Math.max(0.001, sub * 0.06); cup.inW.position.y = CH - sub * 0.03; cup.inW.visible = cup.air.visible = sub > 0.05; objs.tank.setLevel(WL + 0.55 * Math.min(1, sub / CH)); });
        await carry(cup.group, [8, 0, 8], [0, 0, 0], { h: 2, ms: 1100 }); sfx('clink');
        objs.sheet.position.set(8, 3, 8); objs.sheet.visible = true; cup.paper.visible = false; await carry(objs.sheet, [8, 0.05, 13], null, { h: 3, ms: 800 });
        objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'النتيجة', head: ['المحاولة', 'حالة الورقة'], rows: [['دفع الكأس رأسيًّا', 'جافّة ✔']] }));
        addNote('٣. فحص الورقة', 'الورقة جافّة تمامًا.');
      },
      q: [{ p: 'هل كان يوجدُ شيءٌ في الكأسِ غيرُ الورقة؟ وما هو؟', o: ['نعم، الهواء', 'لا، كانت فارغةً تمامًا', 'نعم، بخارُ الماء فقط'], a: 0, ex: 'الكأسُ «الفارغة» مملوءةٌ بالهواء، والهواءُ مادّةٌ لها كتلةٌ وتشغلُ حيّزًا، فمنعَ الماءَ من الوصولِ إلى الورقة.' }]
    },
    {
      title: 'أستكشفُ أكثر: إمالةُ الكأسِ تحتَ الماء', text: 'أكرّرُ التجربةَ بورقةٍ جافّةٍ جديدة، لكن أُميلُ الكأسَ قليلًا وهي تحتَ الماء. ماذا يحدث؟',
      hint: 'الكأس', cam: [[4, 12, 30], [0, 6, 0]], target: () => objs.cup.group,
      async run() {
        const cup = objs.cup; cup.paper.visible = true; cup.pmat.color.set(0xffffff); objs.sheet.visible = false;
        await carry(cup.group, [0, WL + CH + 2, 0], [Math.PI, 0, 0], { h: 6, ms: 1100 });
        await tween(1600, (t) => { const y = WL + CH + 2 + (1.6 + CH - WL - CH - 2) * t; cup.group.position.y = y; const sub = Math.max(0, WL - (y - CH)); cup.inW.scale.y = Math.max(0.001, sub * 0.06); cup.inW.position.y = CH - sub * 0.03; cup.inW.visible = cup.air.visible = sub > 0.05; objs.tank.setLevel(WL + 0.55 * Math.min(1, sub / CH)); });
        await tween(800, (t) => (cup.group.rotation.z = 0.35 * t));
        sfx('pour', 2.2);
        const wp = cup.group.position;
        await tween(2400, (t) => {
          if (Math.random() < 0.5) bubbles.add({ pos: V3(wp.x - CR * 0.9 + R(-0.4, 0.4), WL - CH + 1.2, wp.z + R(-0.6, 0.6)), s: R(0.6, 1.4), step: (q, dt) => { q.pos.y += 9 * dt; q.pos.x += Math.sin(q.pos.y * 3) * 0.02; return q.pos.y < objs.tank.surf.position.y; } });
          cup.inW.scale.y = 0.4 + (CH - 0.8) * t; cup.inW.position.y = CH - cup.inW.scale.y / 2; cup.air.scale.y = Math.max(0.05, 1 - t); cup.air.position.y = 0.5 + (CH - 0.5) * (1 - t) / 2;
          cup.pmat.color.setRGB(1 - 0.35 * Math.max(0, t - 0.75) * 4, 1 - 0.25 * Math.max(0, t - 0.75) * 4, 1 - 0.1 * Math.max(0, t - 0.75) * 4);
          objs.tank.setLevel(WL + 0.55 - 0.45 * t);
        }, lin);
        cup.air.visible = false;
        objs.board.draw((c, W, H) => drawTable(c, W, H, { title: 'النتيجة', head: ['المحاولة', 'حالة الورقة'], rows: [['دفع الكأس رأسيًّا', 'جافّة ✔'], ['إمالة الكأس تحت الماء', 'مبتلّة ✘']], hl: 1 }));
        addNote('٤. إمالة الكأس', 'خرج الهواء على شكل فقاعات وصعد إلى السطح، فدخل الماء مكانه وابتلّت الورقة.');
      },
      q: [{ p: 'لماذا ابتلّت الورقةُ عند إمالةِ الكأس؟', o: ['لأنّ الهواءَ خرجَ على شكلِ فقاعاتٍ فحلَّ الماءُ محلَّه', 'لأنّ الكأسَ انكسرت', 'لأنّ الهواءَ تحوّلَ إلى ماء'], a: 0, ex: 'الفقاعاتُ دليلٌ على أنّ الهواءَ مادّةٌ تشغلُ حيّزًا؛ وعندما يخرجُ يدخلُ الماءُ إلى الحيّزِ الذي كان يشغلُه.' }]
    }
  ],
  concl: '<p>الكأسُ التي نظنُّها فارغةً مملوءةٌ في الحقيقةِ <b>بالهواء</b>. والهواءُ <b>مادّة</b>: له كتلةٌ ويشغلُ حيّزًا؛ لذلك منعَ الماءَ من دخولِ الكأسِ عند دفعِها رأسيًّا وبقيت الورقةُ جافّة. وعندما أملنا الكأسَ خرجَ الهواءُ فقاعاتٍ ودخلَ الماءُ مكانَه فابتلّت الورقة.</p>',
  more: 'انفخْ بالونًا وزِنْه قبلَ النفخِ وبعدَه بميزانٍ حسّاس. ماذا تستنتجُ عن كتلةِ الهواء؟'
});
