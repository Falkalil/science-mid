// ===== أدوات مشتركة لمعمل المرحلة المتوسطة =====
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { scene, canvasTex, noise, glassMaterial, steel, blackPlastic, whitePaint, shadowAll, blob, lcdTex, V3, R, rnd } from './core.js';
export { RoundedBoxGeometry };

const std = (o) => new THREE.MeshStandardMaterial(o);
export const AR2 = (v) => String(v).replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]).replace('.', '٫');

// لوحة بيانات قائمة على الطاولة (سبّورة صغيرة) يُعاد رسمها
export function makeBoard(w = 22, h = 13, pos = [0, 0, -18], { stand = true, rotY = 0 } = {}) {
  const PX = 90; const cw = Math.round(w * PX / 2), ch = Math.round(h * PX / 2);
  const cv = document.createElement('canvas'); cv.width = cw; cv.height = ch;
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const g = new THREE.Group();
  const frame = new THREE.Mesh(new RoundedBoxGeometry(w + 1, h + 1, 0.6, 2, 0.2), std({ color: 0x9aa3ab, metalness: 0.6, roughness: 0.35 }));
  const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5 }));
  face.position.z = 0.31; g.add(frame, face);
  if (stand) {
    [-w / 2 + 1.5, w / 2 - 1.5].forEach((x) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.3, h / 2 + 2, 12), steel); leg.position.set(x, -h / 2 - 1 + 0.2, -0.6); g.add(leg);
      const foot = new THREE.Mesh(new RoundedBoxGeometry(1.2, 0.4, 5, 1, 0.15), blackPlastic); foot.position.set(x, -h - 1.8, -0.6); g.add(foot);
    });
    g.position.set(pos[0], pos[1] + h + 2, pos[2]);
  } else g.position.set(...pos);
  g.rotation.y = rotY; shadowAll(g); scene.add(g);
  const ctx = cv.getContext('2d');
  const draw = (fn) => {
    ctx.save(); ctx.fillStyle = '#fbfcfd'; ctx.fillRect(0, 0, cw, ch);
    ctx.direction = 'rtl'; fn(ctx, cw, ch); ctx.restore(); tex.needsUpdate = true;
  };
  draw((c, W, H) => { c.fillStyle = '#9aa7b3'; c.font = '700 34px Tajawal'; c.textAlign = 'center'; c.fillText('لوحة البيانات', W / 2, H / 2); });
  return { group: g, draw, cw, ch };
}

// جدول على اللوحة
export function drawTable(c, W, H, { title, head, rows, hl = -1, col = '#24529e' }) {
  c.textAlign = 'center'; c.textBaseline = 'middle';
  let y = 10;
  if (title) { c.fillStyle = col; c.fillRect(0, 0, W, 56); c.fillStyle = '#fff'; c.font = '800 30px Tajawal'; c.fillText(title, W / 2, 30); y = 62; }
  const n = head.length, cw = (W - 20) / n, rh = Math.min(52, (H - y - 10) / (rows.length + 1));
  const X = (i) => W - 10 - cw * (i + 0.5);
  c.fillStyle = '#e8eef7'; c.fillRect(10, y, W - 20, rh);
  c.fillStyle = '#1b2b45'; c.font = `800 ${Math.min(24, rh * 0.5)}px Tajawal`;
  head.forEach((h, i) => c.fillText(h, X(i), y + rh / 2 + 2));
  rows.forEach((r, j) => {
    const yy = y + rh * (j + 1);
    c.fillStyle = j === hl ? '#fff4d6' : (j % 2 ? '#f4f7fb' : '#ffffff'); c.fillRect(10, yy, W - 20, rh);
    c.fillStyle = '#22303f'; c.font = `700 ${Math.min(23, rh * 0.48)}px Tajawal`;
    r.forEach((v, i) => c.fillText(String(v), X(i), yy + rh / 2 + 2));
  });
  c.strokeStyle = '#c7d2df'; c.lineWidth = 2;
  for (let j = 0; j <= rows.length + 1; j++) { c.beginPath(); c.moveTo(10, y + rh * j); c.lineTo(W - 10, y + rh * j); c.stroke(); }
  for (let i = 0; i <= n; i++) { c.beginPath(); c.moveTo(10 + cw * i, y); c.lineTo(10 + cw * i, y + rh * (rows.length + 1)); c.stroke(); }
}

// رسم بياني خطّي على اللوحة
export function drawLines(c, W, H, { title, xs, series, ymax, ymin = 0, xl = '', yl = '' }) {
  c.direction = 'ltr';
  const L = 90, Rr = W - 30, T = title ? 70 : 30, B = H - 70;
  if (title) { c.fillStyle = '#24529e'; c.fillRect(0, 0, W, 56); c.fillStyle = '#fff'; c.font = '800 30px Tajawal'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(title, W / 2, 30); }
  c.strokeStyle = '#d5dde8'; c.lineWidth = 1.5; c.fillStyle = '#4a5a6e'; c.font = '700 20px Tajawal'; c.textAlign = 'right'; c.textBaseline = 'middle';
  for (let k = 0; k <= 4; k++) { const v = ymin + (ymax - ymin) * k / 4, y = B - (B - T) * k / 4; c.beginPath(); c.moveTo(L, y); c.lineTo(Rr, y); c.stroke(); c.fillText((v < 0 ? '−' : '') + AR2(Math.abs(Math.round(v))), L - 10, y); }
  c.textAlign = 'center';
  const X = (i) => L + (Rr - L) * (i / (xs.length - 1));
  xs.forEach((x, i) => c.fillText(AR2(x), X(i), B + 24));
  c.fillText(xl, (L + Rr) / 2, B + 54);
  c.save(); c.translate(26, (T + B) / 2); c.rotate(-Math.PI / 2); c.fillText(yl, 0, 0); c.restore();
  series.forEach((s) => {
    c.strokeStyle = s.col; c.lineWidth = 5; c.beginPath();
    s.v.forEach((v, i) => { const x = X(i), y = B - (B - T) * (v - ymin) / (ymax - ymin); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke();
    c.fillStyle = s.col; s.v.forEach((v, i) => { c.beginPath(); c.arc(X(i), B - (B - T) * (v - ymin) / (ymax - ymin), 6, 0, 7); c.fill(); });
  });
  c.font = '800 21px Tajawal'; let lx = Rr;
  c.textAlign = 'right';
  series.forEach((s) => { c.fillStyle = s.col; c.fillRect(lx - 22, T - 4, 18, 18); c.fillStyle = '#22303f'; c.fillText(s.name, lx - 30, T + 6); lx -= c.measureText(s.name).width + 60; });
}

// بطاقة نصّية ثلاثية الأبعاد (تسمية)
export function makeTag(text, { w = 6, h = 1.8, bg = '#ffffff', fg = '#1b2b45', pos = [0, 0, 0], parent = scene, face = true } = {}) {
  const tex = canvasTex(Math.round(w * 64), Math.round(h * 64), (c, W, H) => {
    c.fillStyle = bg; c.beginPath(); c.roundRect(0, 0, W, H, H * 0.25); c.fill();
    c.fillStyle = fg; c.font = `800 ${Math.round(H * 0.5)}px Tajawal`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.direction = 'rtl'; c.fillText(text, W / 2, H / 2 + 2);
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false }));
  m.position.set(...pos); if (face) m.rotation.x = -0.5; parent.add(m); return m;
}

// ساعة إيقاف رقمية
export function makeStopwatch(pos = [14, 0, 14]) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new RoundedBoxGeometry(4.2, 0.9, 5.2, 3, 0.4), std({ color: 0x1d2a3a, roughness: 0.45 }));
  body.position.y = 0.45;
  const scr = lcdTex(['#c9d6c1', '#a9b9a0'], '#1a2418'); scr.write('00:00', '');
  const face = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.6), new THREE.MeshBasicMaterial({ map: scr }));
  face.rotation.x = -Math.PI / 2; face.position.set(0, 0.92, -0.6);
  const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.5, 16), std({ color: 0xd0402b, roughness: 0.4 })); btn.position.set(0, 0.9, 1.6);
  g.add(body, face, btn); g.position.set(...pos); g.rotation.x = 0; shadowAll(g); scene.add(g); blob(g, 3, 0.4, false);
  return { group: g, scr, set: (sec, sub = '') => { const s = Math.max(0, sec); scr.write(`${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`, sub); } };
}

// مجموعة كتب مكدّسة
export function makeBooks(n = 3, pos = [0, 0, 0], rotY = 0) {
  const cols = [0x8b2f2f, 0x2f5f8b, 0x2f7a4f, 0x8b6a2f, 0x5a3f8b];
  const g = new THREE.Group(); let y = 0;
  for (let i = 0; i < n; i++) {
    const th = R(1.3, 1.8), w = R(10.5, 12), d = R(7.5, 8.5);
    const cover = new THREE.Mesh(new RoundedBoxGeometry(w, th, d, 2, 0.15), std({ color: cols[i % cols.length], roughness: 0.6 }));
    const pages = new THREE.Mesh(new THREE.BoxGeometry(w - 0.4, th - 0.3, d - 0.2), std({ color: 0xf2ecdc, roughness: 0.9 }));
    pages.position.x = 0.25; cover.position.y = pages.position.y = y + th / 2;
    cover.rotation.y = pages.rotation.y = R(-0.06, 0.06); g.add(cover, pages); y += th;
  }
  g.position.set(...pos); g.rotation.y = rotY; g.userData.h = y; shadowAll(g); scene.add(g); blob(g, 7, 0.45, false);
  return g;
}

// أنبوب اختبار بسائل
export function makeTube({ liquid = 0xffffff, fill = 0, pos = [0, 0, 0] } = {}) {
  const g = new THREE.Group(); const H = 7, r = 0.75;
  const gmt = glassMaterial(0xffffff, 0.03); gmt.envMapIntensity = 0.9; const glass = new THREE.Mesh(new THREE.CylinderGeometry(r, r, H, 24, 1, true), gmt); glass.position.y = H / 2 + r;
  const bottom = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), glassMaterial(0xffffff, 0.06)); bottom.position.y = r;
  const rim = new THREE.Mesh(new THREE.TorusGeometry(r, 0.08, 8, 24), glassMaterial(0xffffff, 0.12)); rim.rotation.x = Math.PI / 2; rim.position.y = H + r;
  const lmat = new THREE.MeshPhysicalMaterial({ color: liquid, roughness: 0.15, transparent: true, opacity: 0.95 });
  const liq = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.9, r * 0.9, 1, 20), lmat);
  const lbot = new THREE.Mesh(new THREE.SphereGeometry(r * 0.9, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), lmat); lbot.position.y = r;
  g.add(glass, bottom, rim, liq, lbot);
  const setFill = (f) => { liq.visible = lbot.visible = f > 0.001; const hh = Math.max(0.01, f * (H - 1)); liq.scale.y = hh; liq.position.y = r + hh / 2; };
  setFill(fill); g.position.set(...pos); scene.add(g);
  return { group: g, lmat, setFill, top: H + r };
}

// حامل أنابيب
export function makeRack(n = 4, pos = [0, 0, 0], gap = 2.6) {
  const g = new THREE.Group(); const w = n * gap + 1.4;
  const mat = std({ color: 0xf2c94c, roughness: 0.45 });
  const top = new THREE.Mesh(new RoundedBoxGeometry(w, 0.4, 2.4, 1, 0.12), mat); top.position.y = 4.4;
  const mid = new THREE.Mesh(new RoundedBoxGeometry(w, 0.3, 2.4, 1, 0.1), mat); mid.position.y = 1.2;
  const base = new THREE.Mesh(new RoundedBoxGeometry(w, 0.4, 3.2, 1, 0.12), mat); base.position.y = 0.2;
  [-w / 2 + 0.3, w / 2 - 0.3].forEach((x) => { const s = new THREE.Mesh(new RoundedBoxGeometry(0.5, 4.6, 2.4, 1, 0.1), mat); s.position.set(x, 2.3, 0); g.add(s); });
  g.add(top, mid, base); g.position.set(...pos); shadowAll(g); scene.add(g); blob(g, w * 0.6, 0.35, false);
  const slot = (i) => V3(pos[0] - w / 2 + 0.7 + gap * (i + 0.5), pos[1] + 0.5, pos[2]);
  return { group: g, slot };
}

// طبق/صحن
export function makePlate(r = 4, pos = [0, 0, 0], col = 0xffffff) {
  const pts = []; for (let i = 0; i <= 12; i++) { const t = i / 12; pts.push(new THREE.Vector2(r * (0.55 + 0.45 * Math.pow(t, 0.6)), 0.05 + 0.6 * t * t)); }
  const m = new THREE.Mesh(new THREE.LatheGeometry(pts, 48), std({ color: col, roughness: 0.25, metalness: 0, side: THREE.DoubleSide }));
  const base = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.56, r * 0.5, 0.1, 40), std({ color: col, roughness: 0.3 }));
  base.position.y = 0.05; const g = new THREE.Group(); g.add(m, base); g.position.set(...pos); shadowAll(g); scene.add(g); blob(g, r * 1.1, 0.35, false); return g;
}

// ميزان رقمي
export function makeScale(pos = [0, 0, 0]) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new RoundedBoxGeometry(8, 1.4, 8.5, 3, 0.4), std({ color: 0xe9ecef, roughness: 0.4 })); body.position.y = 0.7;
  const pan = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.2, 0.25, 40), steel); pan.position.set(0, 1.55, -0.6);
  const scr = lcdTex(['#1d2b22', '#0f1a13'], '#7dff9a'); scr.write('0.0', 'g');
  const face = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.4), new THREE.MeshBasicMaterial({ map: scr })); face.position.set(0, 0.75, 4.27);
  g.add(body, pan, face); g.position.set(...pos); shadowAll(g); scene.add(g); blob(g, 5.5, 0.4, false);
  return { group: g, scr, top: V3(pos[0], pos[1] + 1.7, pos[2] - 0.6) };
}

// كرة طين ملوّنة
export function clayMat(col) {
  const tex = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#' + new THREE.Color(col).getHexString(); c.fillRect(0, 0, w, h); noise(c, w, h, 3000, '#000', 0.03, 0.08, 1, 3); noise(c, w, h, 2000, '#fff', 0.03, 0.07, 1, 3); });
  return std({ map: tex, roughness: 0.8, color: 0xffffff });
}

// علامة الهدف: حلقة متوهّجة على الطاولة
export function makeRing(pos, r = 2, col = 0xffc861) {
  const m = new THREE.Mesh(new THREE.RingGeometry(r * 0.82, r, 48), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.0, toneMapped: false }));
  m.rotation.x = -Math.PI / 2; m.position.set(pos[0], (pos[1] || 0) + 0.03, pos[2]); scene.add(m); return m;
}

export { std };

// زجاج مسطّح لألواح الأحواض (بلا انعكاس أبيض كثيف) + حواف واضحة
export function flatGlass(op = 0.1) { return new THREE.MeshPhysicalMaterial({ color: 0xeef6ff, transparent: true, opacity: op, roughness: 0.05, metalness: 0, envMapIntensity: 0.5, depthWrite: false, side: THREE.DoubleSide, clearcoat: 0.4 }); }
export function glassBox(w, h, d, op = 0.1) {
  const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), flatGlass(op)); m.renderOrder = 6; g.add(m);
  const e = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w, h, d)), new THREE.LineBasicMaterial({ color: 0xcfe3f0, transparent: true, opacity: 0.9 })); g.add(e); return g;
}
// صخرة طبيعية ناعمة
export function rockGeo(seed = 1, amp = 0.22, det = 5) {
  const g = new THREE.IcosahedronGeometry(1, det); const p = g.attributes.position; const v = new THREE.Vector3();
  const f = (x, y, z) => Math.sin(x * 1.7 + seed) * Math.cos(y * 1.9 - seed * 0.7) + 0.6 * Math.sin(y * 2.3 + z * 1.6 + seed * 1.3) + 0.35 * Math.sin(x * 4.1 + z * 3.3 - seed) + 0.15 * Math.sin(x * 9 + y * 7 + z * 8);
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const n = f(v.x, v.y, v.z); v.multiplyScalar(1 + amp * n * 0.5); p.setXYZ(i, v.x, v.y, v.z); }
  g.computeVertexNormals(); return g;
}

// تلوين سائل الكأس (Beaker) تدريجيًّا: k من 0 إلى 1
export function tintBeaker(b, col, k) {
  const c = new THREE.Color(0xf2fbff).lerp(new THREE.Color(col), k);
  b.waterMat.color.copy(c); b.waterMat.attenuationColor.copy(new THREE.Color(0xd8f0ff).lerp(new THREE.Color(col), k)); b.waterMat.attenuationDistance = 40 - 36 * k;
}
// جسيمات عامّة سريعة: spray(pr, n, fn) حيث fn يعيد عنصرًا
export function partSys(geo, mat, max = 300) { return { geo, mat, max }; }
