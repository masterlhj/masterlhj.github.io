// 큐피드 소녀가 주인공인 여덟 편의 짧은 3D 영화. 모든 움직임이 시간 t(초)만으로 정해진다.
import * as T from './three.module.min.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t, a, b) => { const u = clamp((t - a) / (b - a)); return u * u * (3 - 2 * u); };
const mix = (a, b, u) => a + (b - a) * u;
const V = (x, y, z) => new T.Vector3(x, y, z);
const rnd = i => { const x = Math.sin(i * 127.1 + 11.3) * 43758.5453; return x - Math.floor(x); };
function paint(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; }
const mat = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .6, envMapIntensity: .45, ...o });
const basic = (c, o = {}) => new T.MeshBasicMaterial({ color: c, ...o });
const add = (p, g, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); p.add(o); return o; };
const ball = (p, m, r, x, y, z, sx = 1, sy = 1, sz = 1, seg = 24) => { const o = add(p, new T.SphereGeometry(r, seg, Math.round(seg * .7)), m, x, y, z); o.scale.set(sx, sy, sz); return o; };
const limb = (p, m, r, a, b, r2 = r) => { const d = b.clone().sub(a), o = add(p, new T.CylinderGeometry(r2, r, d.length(), 16), m); o.position.copy(a).addScaledVector(d, .5); o.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); ball(p, m, r, a.x, a.y, a.z, 1, 1, 1, 14); ball(p, m, r2, b.x, b.y, b.z, 1, 1, 1, 14); return o; };
function heartShape(s = 1) { const h = new T.Shape(); h.moveTo(0, -.9 * s); h.bezierCurveTo(-.5 * s, -.5 * s, -s, -.1 * s, -s, .35 * s); h.bezierCurveTo(-s, .75 * s, -.7 * s, .95 * s, -.45 * s, .95 * s); h.bezierCurveTo(-.22 * s, .95 * s, -.07 * s, .8 * s, 0, .62 * s); h.bezierCurveTo(.07 * s, .8 * s, .22 * s, .95 * s, .45 * s, .95 * s); h.bezierCurveTo(.7 * s, .95 * s, s, .75 * s, s, .35 * s); h.bezierCurveTo(s, -.1 * s, .5 * s, -.5 * s, 0, -.9 * s); return h; }
const puffy = (shape, d, b, seg = 10) => new T.ExtrudeGeometry(shape, { depth: d, bevelEnabled: true, bevelThickness: b, bevelSize: b * .8, bevelSegments: 8, curveSegments: seg }).translate(0, 0, -d / 2);
const heartGeo = (s, d, b, seg) => puffy(heartShape(s), d, b, seg);
const starGeo = (r, d, b) => { const s = new T.Shape(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + Math.PI / 2, q = i % 2 ? r * .52 : r; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } s.closePath(); return puffy(s, d, b, 4); };

/* ---- 얼굴: 표정마다 한 장씩 그린다. 좌표는 얼굴 한가운데가 0, 가장자리가 ±1 ---- */
function face(mood) {
  return paint(768, 768, (g, S) => {
    g.fillStyle = '#f8bd98'; g.fillRect(0, 0, S, S); g.translate(S / 2, S / 2); g.scale(S / 2, S / 2); g.lineCap = 'round'; g.lineJoin = 'round';
    const mad = mood === 'mad', joy = mood === 'joy';
    for (const s of [-1, 1]) { const G = g.createRadialGradient(s * .56, .3, 0, s * .56, .3, .36); G.addColorStop(0, mad ? 'rgba(240,50,40,.85)' : 'rgba(243,88,62,.66)'); G.addColorStop(1, 'rgba(243,100,70,0)'); g.fillStyle = G; g.fillRect(-1, -1, 2, 2); }
    g.fillStyle = 'rgba(166,84,52,.55)'; for (let i = 0; i < 26; i++) { const s = i % 2 ? 1 : -1; g.beginPath(); g.arc(s * (.1 + .42 * rnd(i + 5)), .13 + .2 * rnd(i + 25), .007 + .008 * rnd(i + 45), 0, 7); g.fill(); }
    for (const s of [-1, 1]) {
      g.save(); g.translate(s * .4, .0); g.scale(s * 1.17, 1.17);
      const shut = joy || mood === 'blink' || mood === 'aim' && s < 0;
      if (shut) { g.strokeStyle = '#3a1d18'; g.lineWidth = .045; g.beginPath(); joy ? g.arc(0, .1, .19, Math.PI * 1.1, Math.PI * 1.9) : g.arc(0, -.08, .21, Math.PI * .13, Math.PI * .87); g.stroke(); g.lineWidth = .024; for (let i = 0; i < 5; i++) { const a = joy ? -.55 + i * .16 : .3 + i * .16, q = joy ? .19 : .21, o = joy ? .1 : -.08; g.beginPath(); g.moveTo(Math.cos(a) * q, o + Math.sin(a) * q); g.lineTo(Math.cos(a) * (q + .1), o + Math.sin(a) * (q + .1) - .01); g.stroke(); } }
      else {
        const G0 = g.createRadialGradient(0, -.02, .16, 0, -.02, .34); G0.addColorStop(0, 'rgba(150,70,45,.55)'); G0.addColorStop(1, 'rgba(190,95,60,0)'); g.fillStyle = G0; g.fillRect(-.4, -.4, .8, .8);
        g.save(); g.beginPath(); g.ellipse(0, 0, .245, .235, 0, 0, 7); g.fillStyle = '#fffdf8'; g.fill(); g.clip();
        const ix = -.03, iy = mad ? .03 : 0; let G = g.createRadialGradient(ix, iy + .05, .05, ix, iy, .185); G.addColorStop(0, '#9fb0a0'); G.addColorStop(.6, '#6d8c86'); G.addColorStop(.88, '#3f5f60'); G.addColorStop(1, '#1d3236'); g.fillStyle = G; g.beginPath(); g.arc(ix, iy, .18, 0, 7); g.fill();
        g.strokeStyle = 'rgba(235,240,215,.5)'; g.lineWidth = .008; for (let i = 0; i < 30; i++) { const a = i / 30 * 6.283; g.beginPath(); g.moveTo(ix + Math.cos(a) * .1, iy + Math.sin(a) * .1); g.lineTo(ix + Math.cos(a) * .16, iy + Math.sin(a) * .16); g.stroke(); }
        g.strokeStyle = '#ffc95a'; g.lineWidth = .02; for (let i = 0; i < 8; i++) { const a = .65 + i * .26; g.beginPath(); g.moveTo(ix + Math.cos(a) * .115, iy + Math.sin(a) * .115); g.lineTo(ix + Math.cos(a) * .155, iy + Math.sin(a) * .155); g.stroke(); }
        g.fillStyle = '#0a0d12'; g.beginPath(); g.arc(ix, iy, .105, 0, 7); g.fill();
        g.fillStyle = '#fff'; g.beginPath(); g.arc(ix - s * .05, iy - .065, .042, 0, 7); g.fill(); g.beginPath(); g.arc(ix + s * .055, iy + .04, .018, 0, 7); g.fill();
        g.fillStyle = 'rgba(60,20,15,.3)'; g.beginPath(); g.ellipse(0, -.24, .27, .1, 0, 0, 7); g.fill(); g.restore();
        if (mad) { g.fillStyle = '#f8bd98'; g.beginPath(); g.moveTo(-.3, -.3); g.lineTo(-.27, -.02); g.lineTo(.27, -.19); g.lineTo(.3, -.3); g.fill(); g.strokeStyle = '#2a130f'; g.lineWidth = .045; g.beginPath(); g.moveTo(-.24, -.03); g.lineTo(.27, -.19); g.stroke(); }
        else { g.strokeStyle = '#2a130f'; g.lineWidth = .05; g.beginPath(); g.ellipse(0, .0, .25, .24, 0, Math.PI * 1.06, Math.PI * 1.98); g.stroke(); }
        g.strokeStyle = 'rgba(70,30,22,.65)'; g.lineWidth = .014; g.beginPath(); g.ellipse(0, 0, .247, .237, 0, .1, Math.PI - .1); g.stroke();
        g.fillStyle = '#1d0c0a'; for (let i = 0; i < 9; i++) { const a = -1.75 + i * .2, q = .09 + .1 * i / 8, x = Math.cos(a), y = Math.sin(a); g.beginPath(); g.moveTo(x * .245 - y * .022, y * .235 + x * .022); g.quadraticCurveTo(x * (.26 + q * .6), y * (.25 + q * .6), x * (.25 + q) + .045, y * (.24 + q) - .035); g.quadraticCurveTo(x * (.27 + q * .5) + .02, y * (.26 + q * .5) + .02, x * .245 + y * .022, y * .235 - x * .022); g.fill(); }
      }
      // 눈썹
      g.fillStyle = '#6b3a22'; g.beginPath(); const u = mad ? [[-.27, -.2], [.0, -.36], [.27, -.44]] : mood === 'wow' ? [[-.2, -.5], [.05, -.54], [.3, -.4]] : [[-.2, -.4], [.05, -.42], [.3, -.3]], th = .062; g.moveTo(u[0][0], u[0][1] - th / 2); g.quadraticCurveTo(u[1][0], u[1][1] - th, u[2][0], u[2][1]); g.quadraticCurveTo(u[1][0], u[1][1] + th * .5, u[0][0], u[0][1] + th * .75); g.fill();
      g.restore();
    }
    // 입
    if (joy || mood === 'wow') { g.fillStyle = '#8d2430'; g.beginPath(); if (joy) { g.moveTo(-.17, .46); g.quadraticCurveTo(0, .5, .17, .46); g.quadraticCurveTo(.12, .66, 0, .66); g.quadraticCurveTo(-.12, .66, -.17, .46); } else g.ellipse(0, .53, .065, .08, 0, 0, 7); g.fill(); if (joy) { g.fillStyle = '#ff8b8b'; g.beginPath(); g.ellipse(0, .635, .075, .035, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(-.12, .478); g.quadraticCurveTo(0, .5, .12, .478); g.lineTo(.1, .51); g.quadraticCurveTo(0, .53, -.1, .51); g.fill(); } }
    else if (mad) { g.fillStyle = '#e8705f'; g.beginPath(); g.moveTo(-.12, .56); g.quadraticCurveTo(0, .42, .12, .56); g.quadraticCurveTo(0, .53, -.12, .56); g.fill(); g.strokeStyle = '#8d2f2a'; g.lineWidth = .022; g.beginPath(); g.moveTo(-.14, .57); g.quadraticCurveTo(0, .47, .14, .57); g.stroke(); }
    else { g.fillStyle = '#ee7d68'; g.beginPath(); g.moveTo(-.15, .475); g.bezierCurveTo(-.08, .43, -.03, .425, 0, .445); g.bezierCurveTo(.03, .425, .08, .43, .15, .475); g.bezierCurveTo(.08, .57, -.08, .57, -.15, .475); g.fill(); g.strokeStyle = '#a03d33'; g.lineWidth = .02; g.beginPath(); g.moveTo(-.2, .455); g.quadraticCurveTo(-.1, .5, 0, .49); g.quadraticCurveTo(.1, .5, .2, .455); g.stroke(); g.fillStyle = 'rgba(255,235,225,.6)'; g.beginPath(); g.ellipse(-.01, .525, .045, .011, 0, 0, 7); g.fill(); }
  });
}

/* ---- 주인공 ---- */
function makeGirl(miss) {
  const G = new T.Group(), skin = mat('#f8bd98', { roughness: .55, emissive: '#f8bd98', emissiveIntensity: .28 }), black = mat('#17151a', { roughness: .75 }), gold = mat('#ffc52e', { metalness: .95, roughness: .2, envMapIntensity: 1.3, emissive: '#8a5200', emissiveIntensity: .55 });
  const streak = paint(64, 256, (g, w, h) => { g.fillStyle = '#f2d193'; g.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { g.fillStyle = ['rgba(255,246,214,.55)', 'rgba(196,142,82,.26)', 'rgba(255,230,170,.5)', 'rgba(160,108,62,.17)'][i % 4]; g.fillRect(0, rnd(i) * h, w, 1 + 4 * rnd(i + 200)); } });
  const hair = ['#ffffff', '#fbeedb', '#fff6e6', '#f0d9bd'].map(c => mat(c, { map: streak, roughness: .55, envMapIntensity: .5, emissive: '#6a4420', emissiveIntensity: .28 }));
  const head = new T.Group(); head.position.y = .8; G.add(head);
  // 머리: 볼은 넓고 턱은 작게
  const hg = new T.SphereGeometry(.62, 48, 36), P = hg.attributes.position, uv = hg.attributes.uv;
  for (let i = 0; i < P.count; i++) { let x = P.getX(i), y = P.getY(i), z = P.getZ(i); const n = y / .62, z0 = z; if (n < 0) { const k = 1 + .1 * Math.sin(-n * Math.PI) - .22 * n * n; x *= k; z *= 1 - .08 * n * n; } y *= .93; P.setXYZ(i, x * 1.07, y, z * .95); uv.setXY(i, z0 > 0 ? clamp(x / 1.24 + .5, .02, .98) : (x > 0 ? .98 : .02), n * .5 + .5); }
  hg.computeVertexNormals(); const faces = {}; const fm = mat('#ffffff', { roughness: .55, emissive: '#ffffff', emissiveIntensity: .3 }); add(head, hg, fm);
  const setFace = n => { faces[n] ||= face(n); if (fm.map !== faces[n]) { fm.map = fm.emissiveMap = faces[n]; fm.needsUpdate = true; } };
  for (const n of miss ? ['calm', 'blink', 'aim', 'wow', 'mad'] : ['calm', 'blink', 'aim', 'wow', 'joy']) setFace(n); setFace('calm');
  ball(head, mat('#f79c7c', { roughness: .5 }), .088, 0, -.125, .6, 1.12, .82, .8); for (const s of [-1, 1]) ball(head, skin, .12, s * .66, -.08, -.02, .5, 1, .85);
  // 바람에 날리는 금발
  const cap = add(head, new T.SphereGeometry(.67, 36, 24, 0, Math.PI * 2, 0, Math.PI * .56), hair[1], 0, .03, -.04); cap.rotation.x = -.62; cap.scale.set(1.05, .955, 1);
  const locks = [], lock = (pts, r, k) => { const c = new T.CatmullRomCurve3(pts.map(p => V(...p))), n = 26, g = new T.TubeGeometry(c, n, r, 7), q = g.attributes.position, m = V(0, 0, 0); for (let i = 0; i <= n; i++) { c.getPointAt(i / n, m); const u = i / n, f = (.55 + .75 * Math.sin(Math.PI * Math.min(1, u * 1.25 + .12))) * (u > .78 ? Math.max(.03, 1 - (u - .78) / .22) : 1); for (let j = 0; j <= 7; j++) { const o = i * 8 + j; q.setXYZ(o, m.x + (q.getX(o) - m.x) * f, m.y + (q.getY(o) - m.y) * f, m.z + (q.getZ(o) - m.z) * f); } } g.computeVertexNormals(); const o = add(head, g, hair[k % 4]); locks.push(o); return o; };
  // 뒤와 옆: 물결치며 어깨 아래로
  for (let i = 0; i < 17; i++) { const a = 1.12 + i / 16 * (Math.PI * 2 - 2.24), s = Math.sin(a), c = Math.cos(a), w = (.05 + .04 * rnd(i)) * (i % 2 ? 1 : -1), L = .72 + .3 * rnd(i + 9), f = 1.02 + .14 * rnd(i + 19); lock([[s * .1, .6, c * .1 - .04], [s * .62, .42, c * .56 - .04], [s * .8, .02, c * .66 - .05], [s * .84 * f + w, -.36, c * .62 - .05], [s * .88 * f - w * 1.5, -.36 - L * .4, c * .6], [s * .84 * f + w * 1.5, -.36 - L * .74, c * .56], [s * .97 * f - w, -.36 - L, c * .52]], .15 + .03 * rnd(i + 29), i); }
  // 앞머리: 한쪽으로 크게 넘긴 가르마
  for (let i = 0; i < 4; i++) { const d = i * .075; lock([[.2, .64 - d * .2, .1 + d * .9], [-.1 - d * .3, .63 - d * .8, .36 + d * .4], [-.5 - d * .15, .5 - d * 1.1, .42], [-.79 - d * .1, .16 - d * .8, .28], [-.9 - i * .02, -.24, .2], [-.82 - i * .05, -.58, .24], [-1.0 - i * .03, -.92 - .07 * i, .16]], .135, i); }
  for (let i = 0; i < 4; i++) { const d = i * .07; lock([[.2, .64 - d * .2, .08 + d * .9], [.42 + d * .2, .57 - d * .8, .34 + d * .3], [.7, .32 - d, .3], [.85, .0, .22], [.92 + i * .02, -.32, .18], [.84 + i * .05, -.64, .22], [1.02 + i * .03, -.96 - .06 * i, .13]], .13, i + 1); }
  for (const [s, y, k] of [[-1, .28, 0], [-1, .05, 1], [1, .2, 2], [1, -.05, 3]]) lock([[s * .62, y + .16, .2], [s * .88, y, .16], [s * 1.02, y - .24, .1], [s * 1.0, y - .48, .1], [s * 1.18, y - .64, .06]], .05, k); // 바람에 날리는 가닥
  // 몸
  add(G, new T.LatheGeometry([[0, .27], [.15, .26], [.2, .2], [.215, .05], [.2, -.1], [.3, -.32], [.42, -.52], [.4, -.55], [0, -.47]].map(p => new T.Vector2(...p)), 32), black);
  limb(G, skin, .085, V(0, .2, 0), V(0, .36, .02)); for (const s of [-1, 1]) limb(G, black, .035, V(s * .14, .22, .06), V(s * .13, .3, -.02));
  const legs = [-1, 1].map(s => { const g = new T.Group(); g.position.set(s * .15, -.46, 0); limb(g, skin, .085, V(0, 0, 0), V(0, -.34, .02), .07); ball(g, black, .1, 0, -.42, .05, .95, .75, 1.45); G.add(g); return g; });
  // 날개
  const feather = mat('#ffffff', { roughness: .75, emissive: '#8a7a88', emissiveIntensity: .45 }), down = mat('#fff4ec', { roughness: .8, emissive: '#8a7078', emissiveIntensity: .45 });
  const wings = [-1, 1].map(s => { const g = new T.Group(); g.position.set(s * .1, .16, -.34); g.scale.x = s;
    // 위로 솟았다가 바깥으로 펼쳐지는 천사 날개: 긴 깃 위에 짧은 깃을 겹친다
    const bone = u => [.12 + 1.05 * u, .1 + .95 * Math.sin(u * 2.0) - .12 * u];
    for (let row = 0; row < 3; row++) for (let i = 0; i < 9 - row; i++) { const u = (i + .4) / (9 - row), [x, y] = bone(u), a = mix(-1.75, .12, u ** 1.3), L = [1.0, .68, .38][row] * (.62 + .5 * u), f = ball(g, row === 1 ? down : feather, 1, x + Math.cos(a) * L * .45, y + Math.sin(a) * L * .45, row * .045 + i * .004, L * .52, .125 - .012 * row, .035, 14); f.rotation.z = a; }
    for (let i = 0; i < 9; i++) { const [x, y] = bone(i / 8); ball(g, feather, .115 - .006 * i, x, y, .12, 1.1, 1, .7, 14); }
    G.add(g); return g; });
  // 팔 두 가지: 활을 당기는 팔 / 꽃을 든 팔
  const aimArms = new T.Group(), pull = new T.Group(), holdArms = new T.Group(); G.add(aimArms, holdArms); aimArms.add(pull);
  limb(aimArms, skin, .075, V(.25, .17, .02), V(.2, .1, .82), .06); ball(aimArms, skin, .095, .18, .1, .92);
  limb(pull, skin, .075, V(-.25, .17, 0), V(-.34, .08, .26), .065); limb(pull, skin, .065, V(-.34, .08, .26), V(.08, .1, .42), .055); ball(pull, skin, .09, .13, .1, .44);
  for (const s of [-1, 1]) { limb(holdArms, skin, .075, V(s * .25, .17, .02), V(s * .33, -.12, .22), .065); limb(holdArms, skin, .065, V(s * .33, -.12, .22), V(s * .08, .06, .46), .055); ball(holdArms, skin, .095, s * .075, .09, .5, .9, 1.05, .8); }
  const flower = new T.Group(); flower.position.set(0, .12, .56); holdArms.add(flower); limb(flower, mat('#4f7a46'), .014, V(0, -.05, 0), V(0, .2, 0)); const petals = []; const pm = mat('#ffd9a8', { roughness: .5, emissive: '#c56a30', emissiveIntensity: .25, side: T.DoubleSide });
  for (let i = 0; i < 6; i++) { const h = new T.Group(); h.position.set(0, .22, 0); h.rotation.z = i * Math.PI / 3; const f = ball(h, pm, .1, 0, .115, .015, .48, 1.1, .16); f.rotation.x = .3; flower.add(h); petals.push(h); } ball(flower, mat('#ffb347', { emissive: '#c86a10', emissiveIntensity: .5 }), .035, 0, .22, .03);
  // 활과 화살
  const bow = new T.Group(); bow.position.set(.18, .1, .93); aimArms.add(bow);
  add(bow, new T.TubeGeometry(new T.CatmullRomCurve3([[.92, -.42], [.78, -.36], [.5, -.02], [.18, .06], [0, 0], [-.18, .06], [-.5, -.02], [-.78, -.36], [-.92, -.42]].map(([y, z]) => V(0, y * .85, z))), 50, .033, 9), gold); for (const s of [-1, 1]) ball(bow, gold, .05, 0, s * .79, -.43);
  const sg = new T.BufferGeometry().setFromPoints([V(0, .78, -.42), V(0, 0, -.42), V(0, -.78, -.42)]); bow.add(new T.Line(sg, new T.LineBasicMaterial({ color: '#fff3c0' })));
  const nocked = makeArrow(gold); aimArms.add(nocked);
  // 뿔난 김
  const fume = miss ? Array.from({ length: 10 }, () => ball(head, basic('#fff', { transparent: true }), .14, 0, 0, 0, 1, 1, 1, 14)) : [];
  return { G, head, legs, wings, aimArms, holdArms, pull, flower, petals, bow, nocked, setFace, fume, gold, locks,
    draw(k, shot) { const back = -.42 - .34 * k + shot; sg.attributes.position.setZ(1, back); sg.attributes.position.needsUpdate = true; pull.position.z = .08 - .34 * k; nocked.position.set(.18, .1, .93 + back + 1.33); },
    mode(m) { aimArms.visible = m === 'bow'; holdArms.visible = m === 'flower'; } };
}
function makeArrow(gold) {
  const g = new T.Group(), shaft = add(g, new T.CylinderGeometry(.03, .03, 1.15, 12), gold, 0, 0, -.75); shaft.rotation.x = Math.PI / 2;
  const tip = add(g, heartGeo(.17, .05, .03), gold, 0, 0, -.16); tip.rotation.x = -Math.PI / 2; tip.scale.set(1, -1, 1); const fm = mat('#ff5a7d', { side: T.DoubleSide, emissive: '#70102c' });
  for (let i = 0; i < 3; i++) { const q = new T.Shape(); q.moveTo(0, 0); q.lineTo(.17, -.1); q.lineTo(.17, -.38); q.lineTo(0, -.3); const h = new T.Group(); h.rotation.z = i * 2.094; h.position.z = -1; add(h, new T.ShapeGeometry(q), fm).rotation.x = Math.PI / 2; g.add(h); }
  return g;
}

/* ================= 여덟 편의 짧은 영화 ================= */
const AIM = 2.1, SHOT = 3.7, HIT = 6.2, END = 9.6;
export const TITLES = ['', '벚꽃 그네', '노을 나룻배', '별똥별을 타고', '타로의 마술', '달빛 꽃잎', '학을 타고', '오색 용의 구슬', '방패연과 네 기둥'];
const lerpV = (a, b, u) => a.clone().lerp(b, clamp(u));
const sky = (...c) => paint(16, 512, (g, w, h) => { const k = g.createLinearGradient(0, 0, 0, h); c.forEach((x, i) => k.addColorStop(i / (c.length - 1), x)); g.fillStyle = k; g.fillRect(0, 0, w, h); });
const cloud = (p, m, x, y, z, k) => { const g = new T.Group(); for (const [a, b, c] of [[-.9, 0, .55], [-.25, .3, .75], [.5, .15, .62], [1.1, -.05, .45], [.1, -.15, .7]]) ball(g, m, c, a, b, 0, 1, .85, .8, 18); g.position.set(x, y, z); g.scale.setScalar(k); p.add(g); return g; };
const scatter = (p, geo, m, n) => { const o = new T.InstancedMesh(geo, m, n); o.frustumCulled = false; p.add(o); const d = new T.Object3D(); return f => { for (let i = 0; i < n; i++) { f(d, i); d.updateMatrix(); o.setMatrixAt(i, d.matrix); } o.instanceMatrix.needsUpdate = true; }; };

/* 장면마다: girl(t) 자리와 몸짓, heart 자리, path(k,miss) 화살 길, wide/last 카메라, 배경 update(t, 화살 진행) */
const FILMS = {
  1: (s, fx) => { // 벚꽃 그네: 하늘로 솟는 순간에 쏜다
    s.background = sky('#6fc0ff', '#bfe6ff', '#ffe3ec', '#ffd0dd');
    ball(s, mat('#86bf6c', { roughness: 1 }), 9, 0, -12.6, -2, 1.3, 1, 1, 48); ball(s, mat('#76b478', { roughness: 1 }), 7, -7, -10.6, -9, 1.3, 1, 1, 36); ball(s, mat('#9ccb7c', { roughness: 1 }), 7, 7.5, -10.9, -8, 1.3, 1, 1, 36);
    const bark = mat('#7a4a40', { roughness: .95 }), pink = ['#ffb3cb', '#ffc9da', '#ff9fbd', '#ffe0ea'].map(c => mat(c, { roughness: 1, emissive: '#8a3050', emissiveIntensity: .25 }));
    add(s, new T.TubeGeometry(new T.CatmullRomCurve3([V(3.3, -4.5, -2.2), V(2.9, -1, -2.3), V(2.7, 2, -2), V(1.6, 3.7, -1.2), V(-.4, 4.25, -.6), V(-2.6, 4.5, -.8)]), 50, .26, 10), bark); add(s, new T.TubeGeometry(new T.CatmullRomCurve3([V(2.8, 1.2, -2.1), V(3.6, 3, -2.6), V(4.6, 4.2, -3)]), 20, .16, 8), bark);
    for (let i = 0; i < 40; i++) { const u = rnd(i); ball(s, pink[i % 4], .42 + .4 * rnd(i + 40), mix(-3.6, 4.4, u), 4.7 + .9 * rnd(i + 80) - .35 * Math.abs(u - .4), -1.1 + 1.7 * (rnd(i + 120) - .6), 1, .85, 1, 14); }
    for (const [x, z] of [[-4.4, -8], [-2.4, -10], [4.8, -10]]) { limb(s, bark, .14, V(x, -4.4, z), V(x, -2.7, z)); for (let i = 0; i < 6; i++) ball(s, pink[i % 4], .85, x + 1.3 * (rnd(i + x) - .5), -2.1 + .9 * rnd(i + 7), z, 1, .9, 1, 14); }
    const c1 = cloud(s, mat('#ffffff', { roughness: 1, emissive: '#9fb8d8', emissiveIntensity: .35 }), -2.6, 2, -9, .9), c2 = cloud(s, c1.children[0].material, 3.2, .2, -11, 1);
    const petals = scatter(s, new T.CircleGeometry(.075, 6), basic('#ffb0c8', { side: T.DoubleSide }), 90), swing = new T.Group(), rope = mat('#e6cf9f'); swing.position.set(-.35, 4.2, -.5); s.add(swing);
    for (const x of [-.46, .46]) limb(swing, rope, .022, V(x, 0, 0), V(x, -3.05, 0)); add(swing, new T.BoxGeometry(1.15, .08, .42), mat('#b5764c'), 0, -3.05, 0);
    const ang = t => t < SHOT ? -.62 * Math.cos((t - .35) * 1.88) * (1 - .1 * smooth(t, 2, 3)) : mix(.6, 0, smooth(t, SHOT, 5.5)) + .4 * Math.sin((t - SHOT) * 2.1) * smooth(t, 4.5, 6);
    return { heart: V(.45, -1.75, .4), hs: .9, face: .12, wide: [V(-1.7, .6, 13), V(0, .75, 0)], mid: [V(1.1, 1.6, 10.6), V(0, .75, 0)],
      girl(t) { const a = -ang(t); swing.rotation.x = a; const d = V(0, -2.42, .02).applyAxisAngle(V(1, 0, 0), a).add(swing.position); return { p: d, r: [a * .8, 0, 0], sit: 1, kick: Math.sin(t * 1.88 + 1) * .5 }; },
      path: (k, m) => [V(1.5 * k, 2.2, 3.2), V(1.7 * k, .4, 2.4), V(.2, -.4, 3.4), V(-1.6 * k, -1.2, 2), V(-1.5 * k, -1.6, -1.2), V(.4, -1.1, -2.4), V(1.8 * k, -1.2, -.4), ...(m ? [V(1.3 * k, -.9, 1.7), V(.1, -.75, 1.9), V(-1.2 * k, .4, 1.3), V(-1.3, 2.6, .6), V(-1.55, 4.15, -.35)] : [V(1.7 * k, -1.7, 1.2), V(1.1, -1.85, 1.5)])],
      update(t) { petals((d, i) => { const f = (rnd(i) + t * (.05 + .05 * rnd(i + 5)) * (miss && t > HIT ? 1.4 : 1)) % 1; d.position.set(mix(-3.6, 3.6, rnd(i + 9)) + Math.sin(t * 1.3 + i) * .4, mix(5, -4, f), mix(-4, 4.5, rnd(i + 19))); d.rotation.set(t * 2 + i, t * 1.5 + i * 2, i); d.scale.set(1, .7, 1); }); c1.position.x = -2.6 + t * .06; c2.position.x = 3.2 - t * .05; },
      missLook: V(-1.2, 3.2, 0), missNear: 6.2, end: '나뭇가지에 콕!' }; },

  2: (s, fx) => { // 노을 나룻배: 김 고리를 뚫고
    s.background = sky('#e6536f', '#ff8a62', '#ffc173', '#ffe9b0');
    const sun = add(s, new T.CircleGeometry(3.1, 48), basic('#fff0b0'), .3, 1.7, -14); fx.halo(sun.position.clone().add(V(0, 0, -.5)), 13, '#ffcf80', .6);
    for (const [x, y, r, c, z] of [[-5.6, -2.2, 4.4, '#b45f84', -12.5], [5.4, -2.4, 4, '#a85680', -12.4], [-3.3, -2.6, 2.5, '#8a4274', -11], [3.9, -2.7, 2.3, '#7c3a6c', -10.8]]) { const m = add(s, new T.ConeGeometry(r, r * 1.05, 7), mat(c, { roughness: 1, flatShading: true }), x, y + r * .4, z); m.rotation.y = x; }
    const water = add(s, new T.PlaneGeometry(40, 40), mat('#ff9f7a', { roughness: .12, metalness: .35, envMapIntensity: 1.1, emissive: '#c4504a', emissiveIntensity: .35 }), 0, -2.75, -4); water.rotation.x = -Math.PI / 2;
    const glints = scatter(s, new T.PlaneGeometry(.5, .035), basic('#fff6cf', { transparent: true, opacity: .8 }), 60), rock = mat('#6d4660', { roughness: 1, flatShading: true }); for (let i = 0; i < 12; i++) { const m = i % 2 ? 1 : -1, o = add(s, new T.DodecahedronGeometry(.45 + .4 * rnd(i)), rock, m * (2.7 + .9 * rnd(i + 3)), -2.75, -6 + i * .75); o.scale.y = .65; o.rotation.y = i; }
    const tub = new T.Group(), wood = mat('#c98a52', { roughness: .75 }); s.add(tub); const side = add(tub, new T.CylinderGeometry(.92, .74, .74, 22, 1, true), wood, 0, 0, 0); side.material.side = T.DoubleSide; add(tub, new T.CylinderGeometry(.74, .74, .06, 22), wood, 0, -.33, 0); for (const y of [.2, -.2]) { const r = add(tub, new T.TorusGeometry(y > 0 ? .9 : .8, .035, 8, 36), fx.gold, 0, y, 0); r.rotation.x = Math.PI / 2; } add(tub, new T.TorusGeometry(.92, .045, 8, 36), mat('#dba46a'), 0, .37, 0).rotation.x = Math.PI / 2;
    const steam = Array.from({ length: 16 }, (_, i) => fx.puff('#fff4ea')), ring = add(s, new T.TorusGeometry(.62, .16, 12, 40), basic('#fff6ee', { transparent: true, opacity: .6 }), 0, 0, 0), drops = scatter(s, new T.SphereGeometry(.08, 10, 8), mat('#ffd9c4', { roughness: .1, emissive: '#c86a50', emissiveIntensity: .4 }), 34), duck = new T.Group(); s.add(duck); ball(duck, mat('#ffd23e'), .2, 0, 0, 0, 1.25, .8, 1); ball(duck, mat('#ffd23e'), .13, .17, .2, 0); ball(duck, mat('#ff8a2e'), .06, .3, .18, 0, 1.3, .5, 1); ball(duck, mat('#201010'), .022, .24, .24, .09); ball(duck, mat('#201010'), .022, .24, .24, -.09);
    let P, U = .42;
    return { heart: V(.72, .95, -.4), hs: .82, face: .25, wide: [V(1.2, .3, 13), V(0, -.1, 0)], mid: [V(-1.2, .2, 11.4), V(0, -.2, 0)],
      girl(t) { const x = mix(-3.4, -.75, smooth(t, 0, 2.4)), w = miss && t > HIT ? .22 * Math.exp(-(t - HIT) * .9) : .05, b = Math.sin(t * 1.9) * .06, z = -1.6; tub.position.set(x, -2.45 + b, z); tub.rotation.set(Math.sin(t * 1.5) * w * .7, 0, Math.sin(t * (miss && t > HIT ? 6 : 1.9)) * w); return { p: V(x, -1.62 + b, z), r: [0, 0, tub.rotation.z], sit: 0, kick: 0 }; },
      path: (k, m) => [V(1.2 * k, -.9, .6), V(1.6 * k, -.7, 2), V(0, -.4, 3), V(-1.6 * k, .3, 2), V(-1.7 * k, 1.6, -.4), V(-.4, 2.5, -2), V(1.2, 2.4, -1.8), V(1.9 * k, 1.5, -.6), ...(m ? [V(1.5 * k, 1.9, .9), V(.4, 1.9, 1.2), V(-.8, 1.1, 1.8), V(-1.2, -.8, 2.5), V(-1.25, -2.7, 2.7)] : [V(1.85 * k, .9, .7), V(1.45, .85, 1.0)])],
      setPath(p) { p.getPointAt(U, ring.position); const q = p.getTangentAt(U); ring.lookAt(ring.position.clone().add(q)); },
      update(t, e) { glints((d, i) => { d.position.set((rnd(i) - .5) * (2 + 7 * rnd(i + 5)) + .3, -2.73, mix(-12, 4, rnd(i + 9))); d.rotation.set(-Math.PI / 2, 0, 0); d.scale.set(.4 + Math.abs(Math.sin(t * 1.5 + i)) * 1.4, 1, 1); }); steam.forEach((p, i) => { const u = (rnd(i + 3) + t * .09) % 1; p.position.set((rnd(i) - .5) * 6, mix(-2.6, 1.6, u), mix(-6, 2.6, rnd(i + 11))); p.scale.setScalar(1.4 + 2.4 * u); p.material.opacity = .3 * Math.sin(u * Math.PI); });
        const o = clamp((e - U) * 7); ring.scale.setScalar(1 + o * 1.6 + .05 * Math.sin(t * 4)); ring.material.opacity = .62 * smooth(t, 2.6, 3.6) * (1 - o); duck.position.set(1.55 - t * .05, -2.62 + Math.sin(t * 2.2) * .05, 1.1); duck.rotation.set(0, Math.sin(t) * .3 + (t > HIT ? Math.sin((t - HIT) * 9) * .5 * Math.exp(-(t - HIT)) : 0), Math.sin(t * 2.2) * .1);
        const h = t - HIT; drops((d, i) => { const a = rnd(i) * 6.28, v = .4 + 1.1 * rnd(i + 5); d.position.set(-1.25 + Math.cos(a) * v * h, -2.7 + (2.6 + 2.4 * rnd(i + 8)) * h - 3.4 * h * h, 2.7 + Math.sin(a) * v * h); d.scale.setScalar(miss && h > 0 && d.position.y > -2.8 ? .6 + rnd(i + 2) : 0); }); },
      missLook: V(-.9, -1.9, 2.2), missNear: 6, end: '물에 퐁당!' }; },

  3: (s, fx) => { // 별똥별을 타고
    s.background = sky('#050622', '#141052', '#3a1a72', '#7a2f86'); fx.stars(420);
    const planet = ball(s, mat('#7f6be0', { roughness: .8, emissive: '#2a1a70', emissiveIntensity: .6 }), 2.1, 3.6, 3.6, -13), belt = add(s, new T.TorusGeometry(3.1, .2, 2, 60), mat('#ffcf8a', { emissive: '#8a5020', emissiveIntensity: .6 }), 3.6, 3.6, -13); belt.rotation.set(1.25, .3, 0); ball(s, mat('#ff9db5', { emissive: '#7a2040', emissiveIntensity: .5 }), .8, -4, -4.4, -10);
    const ride = new T.Group(), gem = add(ride, starGeo(.8, .18, .16), mat('#ffd84f', { emissive: '#c47a10', emissiveIntensity: .8, roughness: .3 })); gem.rotation.x = -Math.PI / 2 + .1; s.add(ride);
    const tail = Array.from({ length: 22 }, () => fx.puff('#ffd98a', true)), orb = add(s, new T.TorusGeometry(1.55, .03, 8, 80), basic('#ffe08a', { transparent: true, opacity: .8 })), moonlet = ball(s, mat('#d7cfe6', { roughness: 1 }), .55, -1.35, -3.6, 1.2); for (const [a, b, c, r] of [[.3, .3, .35, .13], [-.25, .1, .47, .1], [.05, -.25, .46, .12]]) ball(moonlet, mat('#b3a8c8'), r, a, b, c, 1, 1, .4);
    const at = t => t < SHOT ? V(mix(3.8, -.8, smooth(t, 0, 2.7)), mix(4.6, 1.3, smooth(t, 0, 2.7)) + Math.sin(t * 1.4) * .12, mix(-7, -.4, smooth(t, 0, 2.7))) : V(-.8 + Math.sin((t - SHOT) * .8) * .5, 1.3 + Math.sin(t * 1.4) * .12, -.4);
    return { heart: V(.2, -1.7, .3), hs: .95, face: .2, wide: [V(1.4, 1.2, 12), V(0, .6, 0)], mid: [V(-1.4, .6, 10.8), V(0, .2, 0)],
      girl(t) { const p = at(t), v = at(t + .08).sub(p), tilt = clamp(-v.x * 2.2, -.45, .45); ride.position.copy(p).add(V(0, -.72, 0)); ride.rotation.set(.1, t * .5 * (t < SHOT ? 1 : 1), tilt * .6); tail.forEach((m, i) => { const q = at(Math.max(0, t - i * .075)); m.position.set(q.x + (rnd(i) - .5) * .25 * i / 9, q.y - .75 + (rnd(i + 4) - .5) * .25 * i / 9, q.z - .1 * i); m.scale.setScalar(1.25 * (1 - i / 24)); m.material.opacity = .62 * (1 - i / 22); }); return { p, r: [0, 0, tilt * .6], sit: .35, kick: .1 }; },
      path: (k, m) => [V(1.3 * k, 1.2, 3), V(1.9 * k, -.4, 2), V(1.2 * k, -1.4, -1.8), V(-1.6 * k, -1.2, -1.6), V(-1.8 * k, -.7, 1.4), V(.1, -.3, 3.4), V(1.9 * k, -.8, 1), V(1.2 * k, -.6, -1.6), ...(m ? [V(-.6, -.45, -1.2), V(-1.7 * k, -.7, .6), V(-1.75 * k, -1.8, 1.9), V(-1.35, -3.05, 1.45)] : [V(-.8, -.5, -1.6), V(-1.75 * k, -.9, .6), V(-1.15, -1.35, 1.6)])],
      update(t) { planet.rotation.y = t * .1; orb.position.set(.2, -1.7, .3); orb.rotation.set(1.35 + Math.sin(t) * .1, t * .5, 0); moonlet.rotation.y = Math.sin(t) * .3; moonlet.position.x = -1.35 + (miss && t > HIT ? Math.sin((t - HIT) * 30) * .07 * Math.exp(-(t - HIT) * 3) : 0); },
      missLook: V(-1, -2.9, 1), missNear: 6.2, end: '꼬마 달에 콩!' }; },

  4: (s, fx) => { // 타로의 마술: 카드에서 튀어나와 촛불을 켠다
    s.background = sky('#1a0833', '#4a175c', '#6d2260'); const velvet = i => mat(i % 2 ? '#8f1f5a' : '#6a1248', { roughness: .85 });
    for (const m of [-1, 1]) for (let i = 0; i < 5; i++) add(s, new T.CylinderGeometry(.42, .5, 13, 14), velvet(i), m * (2.75 + i * .62), 0, -5 + .2 * (i % 2)); for (let i = -4; i <= 4; i++) { const o = ball(s, velvet(i + 9), .95, i * 1.35, 5.3, -4.4, 1, 1, .5); o.scale.y = 1.15; } const floor = add(s, new T.CylinderGeometry(7, 7, .3, 60), mat('#3d1150', { roughness: .6 }), 0, -3.55, -1); add(s, new T.TorusGeometry(4.4, .05, 8, 90), fx.gold, 0, -3.38, -1).rotation.x = Math.PI / 2;
    const card = new T.Group(); s.add(card); card.position.set(-.4, 1.05, -2.4); const back = paint(256, 400, (g, w, h) => { g.fillStyle = '#4f1b86'; g.fillRect(0, 0, w, h); g.translate(w / 2, h / 2); for (let i = 0; i < 24; i++) { g.fillStyle = i % 2 ? '#6a2aa8' : '#4a1880'; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 330, i / 24 * 6.283, (i + 1) / 24 * 6.283); g.fill(); } g.strokeStyle = g.fillStyle = '#ffd76a'; g.lineWidth = 8; g.beginPath(); g.arc(0, 0, 70, 0, 7); g.stroke(); g.save(); g.translate(0, 4); g.scale(38, 38); g.fill(new Path2D('M0,.9C-.5,.5-1,.1-1,-.35C-1,-.75-.7,-.95-.45,-.95C-.22,-.95-.07,-.8 0,-.62C.07,-.8 .22,-.95 .45,-.95C.7,-.95 1,-.75 1,-.35C1,.1 .5,.5 0,.9Z')); g.restore(); g.lineWidth = 12; g.strokeRect(-w / 2 + 12, -h / 2 + 12, w - 24, h - 24); });
    add(card, new T.BoxGeometry(2.5, 3.9, .08), [fx.gold, fx.gold, fx.gold, fx.gold, mat('#ffffff', { map: back }), mat('#ffffff', { map: back })]);
    const candles = [], flameG = new T.SphereGeometry(.11, 14, 10), wax = mat('#ffeed8', { emissive: '#7a4a30', emissiveIntensity: .35 }), stand = new T.Group(); s.add(stand); stand.position.set(.25, -2.75, .5); add(stand, new T.CylinderGeometry(.22, .5, .45, 24), fx.gold, 0, -.35, 0); add(stand, new T.CylinderGeometry(.46, .2, .18, 24), fx.gold, 0, -.05, 0);
    const deck = Array.from({ length: 9 }, (_, i) => add(s, new T.BoxGeometry(.5, .8, .02), [fx.gold, fx.gold, fx.gold, fx.gold, card.children[0].material[4], card.children[0].material[4]])), smoke = Array.from({ length: 12 }, () => fx.puff('#f4c8ff'));
    return { heart: V(.25, -1.65, .5), hs: .9, face: .2, wide: [V(1.1, .8, 12), V(0, .4, 0)], mid: [V(-1.2, .3, 10.9), V(0, .05, 0)],
      girl(t) { const j = smooth(t, .95, 1.75), hop = Math.sin(Math.PI * j) * .8; return { p: V(mix(-.4, -.7, j), mix(1.0, 1.25, j) + hop + Math.sin(t * 1.8) * .07 * j, mix(-2.55, -.2, j)), r: [0, (1 - j) * -2 * Math.PI, 0], sit: 0, kick: .15, scale: smooth(t, .85, 1.35) }; },
      path: (k, m) => [V(1.4 * k, 1.5, 2.2), V(1.8 * k, .3, .6), V(.4, -.4, -2.4), V(-1.6 * k, -.6, -1.2), V(-1.75 * k, -1.0, 1.4), V(-.2, -.6, 3.2), V(1.7 * k, -.4, 1.8), V(1.7 * k, -.5, -.8), ...(m ? [V(.5, -.5, -.3), V(-.9, -.3, .6), V(-1.8 * k, .7, -1.2), V(-.2, 2.3, -3.4), V(1.6, 2.0, -3.4), V(2.7, 1.6, -4.5)] : [V(1.0, -.2, -1.6), V(1.85 * k, -.6, .4), V(1.2, -1.3, 1.7)])],
      setPath(p) { for (const c of candles) s.remove(c.g); candles.length = 0; for (let i = 0; i < 7; i++) { const u = .1 + i * .115, q = p.getPointAt(u); if (q.z > 1 && Math.abs(q.x - .25) < 1.3) continue; const g = new T.Group(); g.position.set(q.x, q.y - .42, q.z); add(g, new T.CylinderGeometry(.13, .15, .62, 16), wax, 0, -.22, 0); add(g, new T.CylinderGeometry(.24, .2, .06, 20), fx.gold, 0, -.55, 0); const f = add(g, flameG, basic('#ffd35a'), 0, .22, 0), h = fx.puff('#ffb04a', true, g); h.position.y = .25; s.add(g); candles.push({ g, f, h, u }); } },
      update(t, e) { const op = smooth(t, .15, 1); card.rotation.y = op * Math.PI * 1.0 + Math.sin(t * .8) * .06; card.position.y = 1.05 + Math.sin(t * 1.2) * .06; card.scale.setScalar(1 + .08 * Math.sin(Math.PI * clamp((t - .8) / .6))); smoke.forEach((m, i) => { const u = clamp((t - .85) / 1.3), a = i / 12 * 6.28; m.position.set(-.4 + Math.cos(a) * (.4 + 1.9 * u), 1 + Math.sin(a) * (.5 + 1.9 * u), -1.6); m.scale.setScalar(.8 + 2 * u); m.material.opacity = t > .85 ? .6 * (1 - u) : 0; });
        for (const c of candles) { const on = clamp((e - c.u) * 30) * (miss && t > HIT + .2 ? Math.max(0, 1 - (t - HIT - .2) * 3) : 1), w = 1 + .15 * Math.sin(t * 21 + c.u * 50); c.f.scale.set(on, on * 2.1 * w, on); c.h.scale.setScalar(.01 + 1.7 * on * w); c.h.material.opacity = .8 * on; }
        deck.forEach((d, i) => { const a = t * .5 + i / 9 * 6.28; d.position.set(Math.cos(a) * 2.9, 2.6 + Math.sin(a * 2) * .5 + i * .06, -3 + Math.sin(a) * 1.2); d.rotation.set(Math.sin(t + i) * .3, t * 1.2 + i, .2); }); },
      missLook: V(2.35, 1.5, -4), missNear: 5, end: '커튼에 푹!' }; },

  5: (s, fx) => { // 달빛 꽃잎: 꽃을 불면 꽃잎이 화살이 된다
    s.background = sky('#03142c', '#0a3c5c', '#1f6f80', '#0a3048'); fx.stars(170, .5);
    const moon = add(s, new T.CircleGeometry(4.1, 64), basic('#ffffff', { map: paint(512, 512, (g, w) => { const k = g.createRadialGradient(190, 180, 20, 256, 256, 256); k.addColorStop(0, '#fffbe6'); k.addColorStop(1, '#f6dca0'); g.fillStyle = k; g.fillRect(0, 0, w, w); for (let i = 0; i < 17; i++) { g.fillStyle = 'rgba(205,165,105,.32)'; g.beginPath(); g.arc(rnd(i) * w, rnd(i + 20) * w, 14 + 42 * rnd(i + 40) ** 2, 0, 7); g.fill(); } }) }), 0, 1.75, -13); fx.halo(V(0, 1.75, -13.6), 17, '#bfeee6', .55);
    const water = add(s, new T.PlaneGeometry(50, 40), mat('#0f4a63', { roughness: .1, metalness: .5, envMapIntensity: .8, emissive: '#06324a', emissiveIntensity: .8 }), 0, -2.85, -4); water.rotation.x = -Math.PI / 2; const glints = scatter(s, new T.PlaneGeometry(.6, .035), basic('#fff0bd', { transparent: true, opacity: .7 }), 60);
    const leaf = mat('#2c9474', { roughness: .8, side: T.DoubleSide }), pad = (x, z, r) => { const o = add(s, new T.CircleGeometry(r, 36, .3, 5.8), leaf, x, -2.81, z); o.rotation.x = -Math.PI / 2; return o; }, lotus = (x, z, k) => { const g = new T.Group(); for (const [n, a, L, c] of [[8, 1.0, .5, '#ff8db4'], [7, .6, .55, '#ffb3cc'], [5, .25, .5, '#ffd6e2']]) for (let i = 0; i < n; i++) { const h = new T.Group(); h.rotation.y = i / n * 6.283 + a; const f = ball(h, mat(c, { emissive: '#a03060', emissiveIntensity: .3 }), 1, 0, L * .42, a * .28, .13, L * .5, .05, 12); f.rotation.x = a * .75; g.add(h); } g.position.set(x, -2.8, z); g.scale.setScalar(k); s.add(g); return g; };
    const mine = pad(-.55, -1.1, 1.05); for (const [x, z, r] of [[2, -3, .9], [-2.4, -4, .8], [1.9, 1.6, .75], [-2.2, 1.2, .7], [.5, -6, .8]]) pad(x, z, r); lotus(2, -3, 1.2); lotus(-2.5, -4, 1.1); lotus(1.95, 1.6, .9); const cup = lotus(-1.45, 2, 1.5), flies = Array.from({ length: 24 }, () => fx.puff('#fff0a0', true)), pet = scatter(s, new T.SphereGeometry(.1, 12, 8), mat('#ffd9a8', { emissive: '#ffae50', emissiveIntensity: .9 }), 6);
    return { heart: V(.72, .95, -.4), hs: .82, face: .0, flower: 1, wide: [V(0, -.4, 13), V(0, -.1, 0)], mid: [V(.6, .2, 11.6), V(0, -.2, 0)],
      girl(t) { const b = Math.sin(t * 1.5) * .03; return { p: V(-.55, -1.88 + b, -1.1), r: [0, mix(-.9, 0, smooth(t, .4, 1.8)), 0], sit: 0, kick: 0 }; },
      path: (k, m) => [V(-.3, -.9, 1.6), V(1.4 * k, -1.5, 2.6), V(1.9 * k, -1.8, .4), V(.3, -1.6, -3), V(-1.8 * k, -.9, -2.6), V(-2 * k, .6, .4), V(-.3, 1.5, 2.4), V(1.5 * k, 1.9, 1.3), ...(m ? [V(1.6 * k, 2.1, .2), V(.5, 1.95, .7), V(-.9, 1.0, 1.5), V(-1.5, -.8, 2), V(-1.45, -2.45, 2)] : [V(1.95 * k, 1.2, .7), V(1.45, .8, 1.0)])],
      update(t, e) { glints((d, i) => { d.position.set((rnd(i) - .5) * (1.5 + 6 * rnd(i + 5)), -2.82, mix(-12, 4, rnd(i + 9))); d.rotation.set(-Math.PI / 2, 0, 0); d.scale.set(.3 + 1.4 * Math.abs(Math.sin(t * 1.3 + i)), 1, 1); }); flies.forEach((f, i) => { f.position.set((rnd(i) - .5) * 5 + Math.sin(t * .8 + i) * .5, mix(-2.4, 2.6, rnd(i + 5)) + Math.sin(t * 1.1 + i * 2) * .3, mix(-5, 3, rnd(i + 9))); f.scale.setScalar(.34); f.material.opacity = Math.max(0, Math.sin(t * 2 + i * 1.7)); });
        const u = clamp((t - SHOT + .9) / .9); pet((d, i) => { const a = i / 6 * 6.283 + u * 5, r = Math.sin(u * Math.PI) * .55; d.position.set(-.55 + Math.cos(a) * r, -1.45 + Math.sin(a) * r + u * .1, -.4 + u * .7); d.rotation.z = a; d.scale.set(u > 0 && u < 1 ? .5 : 0, u > 0 && u < 1 ? 1.1 : 0, .2); });
        const h = t - HIT; if (miss) { cup.scale.set(1.5 * (1 - .35 * smooth(h, 0, .4)), 1.5 * (1 + .3 * smooth(h, 0, .4) + (h > 0 ? .12 * Math.sin(h * 14) * Math.exp(-h * 2) : 0)), 1.5 * (1 - .35 * smooth(h, 0, .4))); } },
      missLook: V(-1.0, -2.0, 1.6), missNear: 5.8, end: '연꽃이 꿀꺽!' }; },

  6: (s, fx) => { // 학을 타고: 구름 바다 위 해돋이
    s.background = sky('#e9b98f', '#f7d8b0', '#fbeed6', '#f6ecd8'); add(s, new T.CircleGeometry(2.7, 48), basic('#e9492f'), .5, 1.5, -14); fx.halo(V(.5, 1.5, -14.4), 12, '#ff9a5a', .55);
    const ink = ['#8d979e', '#5d6a72', '#3a444c'].map(c => mat(c, { roughness: 1 })), peak = (x, y, z, r, h, k) => { const o = add(s, new T.LatheGeometry([[0, 1], [.1, .95], [.2, .72], [.34, .5], [.46, .22], [.75, 0]].map(p => new T.Vector2(p[0] * r, p[1] * h)), 14), ink[k], x, y, z); o.rotation.y = x; o.scale.z = .7; return o; };
    for (const a of [[-3.4, -5, -11, 2.6, 6.6, 0], [3.6, -5, -11.5, 2.8, 7.4, 0], [-4.2, -5.2, -7.5, 2.2, 5.4, 1], [3.9, -5.4, -7, 2, 5, 1], [-1.75, -6, .4, 1.5, 3.5, 2]]) peak(...a);
    const pine = new T.Group(); pine.position.set(-1.7, -2.6, .45); s.add(pine); add(pine, new T.TubeGeometry(new T.CatmullRomCurve3([V(0, 0, 0), V(.12, .4, 0), V(-.06, .75, .05), V(.1, 1.1, 0)]), 16, .06, 8), mat('#4a3328', { roughness: 1 })); for (const [x, y, r] of [[.1, 1.2, .42], [-.32, .85, .36], [.42, .72, .34], [-.02, 1.45, .28]]) ball(pine, mat('#3f6b50', { roughness: 1 }), r, x, y, 0, 1.35, .42, 1, 16);
    const fog = mat('#fffaf0', { roughness: 1, emissive: '#c9b698', emissiveIntensity: .55 }), sea = Array.from({ length: 13 }, (_, i) => cloud(s, fog, (rnd(i) - .5) * 9, -4.3 - .5 * rnd(i + 3), mix(-7, 2.6, i / 12), .8 + .6 * rnd(i + 6)));
    const bird = new T.Group(), white = mat('#fffdf8', { roughness: .8, emissive: '#8a8078', emissiveIntensity: .35 }), dark = mat('#25252b', { roughness: .9 }); s.add(bird); ball(bird, white, .5, 0, 0, 0, .78, .62, 1.75);
    add(bird, new T.TubeGeometry(new T.CatmullRomCurve3([V(0, .05, .7), V(0, .22, 1.05), V(0, .18, 1.4), V(0, .42, 1.75)]), 20, .085, 10), dark); ball(bird, white, .15, 0, .46, 1.8, .9, .9, 1.15); ball(bird, mat('#e2302a'), .1, 0, .57, 1.8, 1, .55, 1.1); const bill = add(bird, new T.ConeGeometry(.045, .5, 10), mat('#c99a3a'), 0, .43, 2.12); bill.rotation.x = Math.PI / 2 + .1; for (const x of [-.12, .12]) ball(bird, dark, .022, x, .49, 1.86); for (const x of [-.12, .12]) limb(bird, dark, .025, V(x, -.12, -.7), V(x, -.2, -1.75)); ball(bird, dark, .26, 0, .02, -.95, .9, .5, 1.5);
    const sails = [-1, 1].map(m => { const g = new T.Group(); g.position.set(m * .25, .1, .1); g.scale.x = m; for (let i = 0; i < 9; i++) { const f = ball(g, i > 5 ? dark : white, 1, .35 + i * .17, 0, .1 - i * .04, .16, .035, .62 - .02 * i, 12); f.rotation.y = -.12 * i; } bird.add(g); return g; });
    const at = t => V(mix(-3.6, -.55, smooth(t, 0, 2.5)) + Math.sin(Math.max(0, t - SHOT) * .7) * .35, mix(-.6, .95, smooth(t, 0, 2.5)) + Math.sin(t * 1.7) * .13, mix(-5.5, -.7, smooth(t, 0, 2.5)));
    return { heart: V(.6, -1.55, .5), hs: .88, face: .2, wide: [V(1.6, .9, 12.6), V(0, .1, 0)], mid: [V(-1.3, .5, 11.2), V(0, -.1, 0)],
      girl(t) { const p = at(t), tilt = (1 - smooth(t, 1.2, 2.5)) * -.3, flap = Math.sin(t * 5.2); bird.position.copy(p).add(V(0, -.86, -.05)); bird.rotation.set(-.06 + .05 * flap, .3 + (1 - smooth(t, .8, 2.4)) * .7, tilt); sails.forEach((w, i) => { w.rotation.z = (i ? 1 : -1) * (.16 + .52 * flap); }); return { p, r: [0, 0, tilt * .5], sit: .8, kick: .12 }; },
      path: (k, m) => [V(1.4 * k, 1.3, 2.8), V(1.9 * k, -.2, 1.6), V(.9, -.9, -2.2), V(-1.6 * k, -.7, -1.8), V(-1.9 * k, -.2, 1.2), V(-.1, .1, 3.2), V(1.8 * k, -.1, 1.4), V(1.5 * k, -.4, -1), ...(m ? [V(.5, -.5, -.2), V(-.5, -.35, 1.1), V(-1.2, -.6, 1.4), V(-1.6, -1.5, .75)] : [V(.7, -.2, -1.3), V(1.95 * k, -.7, .5), V(1.55, -1.25, 1.7)])],
      update(t) { sea.forEach((c, i) => { c.position.x = (rnd(i) - .5) * 9 + Math.sin(t * .25 + i) * .4; }); pine.rotation.z = Math.sin(t * 1.2) * .03 + (miss && t > HIT ? Math.sin((t - HIT) * 24) * .14 * Math.exp(-(t - HIT) * 2.5) : 0); },
      missLook: V(-1.25, -1.6, .6), missNear: 6, end: '소나무에 콕!' }; },

  7: (s, fx) => { // 오색 용의 구슬: 화살이 다섯 구슬을 차례로 깨운다
    s.background = sky('#1d7c94', '#58b6b8', '#bfe8d6', '#f3f4dc'); const EC = ['#2fae62', '#f0402f', '#ffb42a', '#f4f6ff', '#2f62e0'];
    for (const [x, c, g] of [[-2.6, '#fdfdf2', '#ffffff'], [2.7, '#ee4a30', '#ff9a6a']]) { add(s, new T.CircleGeometry(.95, 40), basic(c), x, 3.6, -13); fx.halo(V(x, 3.6, -13.4), 5, g, .6); }
    for (const [x, r, h, c, z] of [[-4.6, 2.6, 5, '#2b8a68', -11], [4.6, 2.6, 5, '#2b8a68', -11.1], [-2.5, 2.5, 6.3, '#23787c', -11.8], [2.5, 2.5, 6.3, '#23787c', -11.9], [0, 2.9, 8, '#226796', -12.6]]) { const o = add(s, new T.LatheGeometry([[0, 1], [.16, .96], [.32, .8], [.5, .5], [.7, .2], [.9, 0]].map(p => new T.Vector2(p[0] * r, p[1] * h)), 24), mat(c, { roughness: 1 }), x, -5.4, z); o.scale.z = .35; }
    const tint = ['#ffffff', '#ffd9d6', '#fff0c4', '#d6f3df', '#d9e4ff'].map(c => mat(c, { roughness: 1, emissive: c, emissiveIntensity: .32 })), sea = Array.from({ length: 13 }, (_, i) => cloud(s, tint[i % 5], (rnd(i) - .5) * 9, -4.1 - .5 * rnd(i + 3), mix(-7, 2.6, i / 12), .8 + .55 * rnd(i + 6)));
    // 용: 구슬처럼 이은 몸통이 물결친다
    const jade = mat('#2fa98a', { roughness: .45 }), belly = mat('#ffe9a8', { roughness: .6 }), red = mat('#f0503a', { roughness: .7 }), eye = mat('#1a1216', { roughness: .2 }), N = 24, body = Array.from({ length: N }, (_, i) => { const g = new T.Group(), q = .4 * (1 - (i / N) ** 1.7) + .06; ball(g, jade, q, 0, 0, 0, 1, 1, 1.15, 18); ball(g, belly, q * .8, 0, -q * .34, 0, .85, .8, 1.1, 14); const f = add(g, new T.ConeGeometry(q * .3, q * .7, 6), red, 0, q * 1.02, 0); f.rotation.x = -.45; s.add(g); return g; });
    const head = new T.Group(); s.add(head); ball(head, jade, .52, 0, 0, 0, 1, .9, 1.05); ball(head, jade, .36, 0, -.1, .5, 1.05, .72, 1); ball(head, belly, .3, 0, -.26, .46, 1, .5, 1); for (const m of [-1, 1]) { ball(head, mat('#ffffff'), .16, m * .27, .24, .34); ball(head, eye, .09, m * .29, .26, .46); ball(head, eye, .035, m * .13, -.02, .85); const h = add(head, new T.ConeGeometry(.07, .6, 8), fx.gold, m * .24, .62, -.12); h.rotation.set(-.5, 0, -m * .3); add(head, new T.TubeGeometry(new T.CatmullRomCurve3([V(m * .2, -.08, .8), V(m * .55, .05, .95), V(m * .85, -.12, .7), V(m * 1.1, .02, .4)]), 18, .025, 6), fx.gold); for (let i = 0; i < 4; i++) ball(head, red, .17, m * (.34 + .06 * i), .22 - i * .17, -.34 - .05 * i, .8, 1, 1.5, 10); }
    const orbs = EC.map(c => { const g = new T.Group(), m = mat(c, { roughness: .15, emissive: c, emissiveIntensity: .3 }); ball(g, m, .24, 0, 0, 0); const h = fx.puff(c, true, g); s.add(g); return { g, m, h }; }), at = t => V(mix(3.4, -.55, smooth(t, 0, 2.5)) + Math.sin(Math.max(0, t - SHOT) * .7) * .3, mix(.1, 1.0, smooth(t, 0, 2.5)) + Math.sin(t * 1.7) * .12, mix(-6, -.7, smooth(t, 0, 2.5))), US = [.16, .3, .44, .58, .72];
    return { heart: V(.62, -1.75, .5), hs: .86, face: .2, wide: [V(1.4, .9, 12.8), V(0, .1, 0)], mid: [V(-1.3, .5, 11.3), V(0, -.1, 0)],
      girl(t) { const p = at(t); for (let i = 0; i < N; i++) { const u = i / (N - 1), b = body[i], x = p.x + 1.05 - u * 6.2 + u * u * 1.2, y = p.y - .92 + Math.sin(u * 8.5 - t * 3.1) * .38 * u * 1.3 - u * .5, z = p.z - .15 + Math.cos(u * 6 - t * 2) * .5 * u - u * 3.4; b.position.set(x, i < 7 ? mix(p.y - .92, y, i / 7) : y, z); b.rotation.set(0, .9, 0); } head.position.set(p.x + 1.5, p.y - .45 + Math.sin(t * 2) * .05, p.z + .3); head.rotation.set(.05 * Math.sin(t * 2.3), .42, .05 * Math.sin(t * 1.6)); return { p, r: [0, 0, Math.sin(t * 1.7) * .05], sit: .9, kick: .12 }; },
      path: (k, m) => [V(1.3 * k, 1.3, 2.8), V(1.95 * k, 0, 1.8), V(1.2, -.9, -1.8), V(-1.5 * k, -.8, -1.9), V(-1.9 * k, -.4, 1.2), V(-.2, -.1, 3.2), V(1.8 * k, -.2, 1.4), V(1.6 * k, -.5, -1), ...(m ? [V(.5, -.65, -.2), V(-.5, -.5, 1.1), V(-1.2, -1.1, 1.7), V(-1.5, -3.3, 1.9)] : [V(.8, -.4, -1.3), V(1.95 * k, -.9, .5), V(1.55, -1.45, 1.7)])],
      setPath(p) { orbs.forEach((o, i) => p.getPointAt(US[i], o.g.position)); },
      update(t, e) { sea.forEach((c, i) => { c.position.x = (rnd(i) - .5) * 9 + Math.sin(t * .25 + i) * .4; if (miss && t > HIT && i === 11) c.scale.setScalar(1 + .12 * Math.sin((t - HIT) * 12) * Math.exp(-(t - HIT) * 2)); }); orbs.forEach((o, i) => { const on = clamp((e - US[i]) * 26), b = Math.exp(-Math.max(0, e - US[i]) * 9) * on; o.g.scale.setScalar(1 + .06 * Math.sin(t * 3 + i) + b * .7); o.m.emissiveIntensity = .25 + .9 * on; o.h.scale.setScalar(.9 + 1.5 * on + 2.4 * b); o.h.material.opacity = .25 + .6 * on; }); },
      missLook: V(-1.15, -2.4, 1.7), missNear: 6, end: '구름에 쏙!' }; },
  8: (s, fx) => { // 방패연과 네 기둥: 화살이 네 계절의 나무를 차례로 피운다
    s.background = sky('#2a2f6e', '#7a5a9c', '#f0a08c', '#ffe0b4'); const sun = add(s, new T.CircleGeometry(1.5, 48), basic('#fff0c4'), .2, -.9, -14); fx.halo(V(.2, -.9, -14.4), 9, '#ffc27a', .7); fx.stars(110, .2);
    const hill = ['#8a6a9a', '#5e4a80', '#40376a'].map(c => mat(c, { roughness: 1 })); for (const [x, y, z, r, k] of [[-4, -7.4, -11, 4.6, 0], [4.4, -7.2, -11.5, 4.6, 0], [0, -8.2, -9, 4.6, 1], [-4.4, -8, -7, 3.6, 2], [4.6, -8.2, -7, 3.6, 2]]) ball(s, hill[k], r, x, y, z, 1.25, 1, .5, 36);
    const fog = mat('#ffe9dc', { roughness: 1, emissive: '#c98a80', emissiveIntensity: .45 }), sea = Array.from({ length: 11 }, (_, i) => cloud(s, fog, (rnd(i) - .5) * 9, -4.9 - .4 * rnd(i + 3), mix(-7, 2, i / 10), .8 + .5 * rnd(i + 6)));
    // 네 기둥 위의 네 계절
    const red = mat('#c23a2c', { roughness: .55 }), teal = mat('#1f8a78', { roughness: .6 }), stone = mat('#e9dcc8', { roughness: .95 }), bark = mat('#6a4438', { roughness: 1 }), grey = new T.Color('#9a93a6');
    const POS = [[1.85, -2.35, -.5], [1.7, -.25, -4.2], [-1.8, -.35, -3.9], [-1.65, -2.45, .8]], COL = [['#ff9fc0', '#ffc6d9'], ['#3fb45e', '#86d86a'], ['#f2622c', '#ffb02e'], ['#ffffff', '#d4e6ff']];
    const trees = POS.map((q, n) => { const [x, y, z] = q; add(s, new T.CylinderGeometry(.2, .22, 5, 20), red, x, y - 3.05, z); add(s, new T.CylinderGeometry(.31, .24, .2, 20), teal, x, y - .55, z); add(s, new T.CylinderGeometry(.25, .25, .07, 20), fx.gold, x, y - .72, z); add(s, new T.CylinderGeometry(.44, .36, .14, 24), stone, x, y - .39, z);
      const g = new T.Group(); g.position.set(x, y - .32, z); s.add(g); limb(g, bark, .055, V(0, 0, 0), V(.03, .42, 0)); limb(g, bark, .035, V(.02, .25, 0), V(.24, .5, .04)); limb(g, bark, .035, V(.02, .28, 0), V(-.22, .52, 0)); const ms = COL[n].map(c => mat('#9a93a6', { roughness: .9 })), puffs = [[0, .74, 0, .3], [.28, .58, .05, .23], [-.27, .6, .03, .24], [.12, .56, .22, .2], [-.1, .9, .02, .2], [.17, .86, -.06, .2]].map(([a, b, c, r], i) => ball(g, ms[i % 2], r, a, b, c, 1, .9, 1, 16));
      return { g, ms, puffs, u: 0, c: COL[n].map(k => new T.Color(k)), bits: scatter(s, n === 3 ? new T.SphereGeometry(.05, 8, 6) : new T.CircleGeometry(.075, 6), basic(COL[n][n === 3 ? 0 : 1], { side: T.DoubleSide }), 22) }; });
    // 방패연: 가운데 구멍과 태극
    const kite = new T.Group(); s.add(kite); const face = paint(300, 380, (g, w, h) => { g.fillStyle = '#fffaf0'; g.fillRect(0, 0, w, h); g.fillStyle = '#e23b35'; g.fillRect(0, 0, w, h * .2); g.fillStyle = '#2b55c4'; g.fillRect(0, h * .8, w, h * .2); g.translate(w / 2, h / 2); g.rotate(-.5); const r = 74; g.fillStyle = '#e23b35'; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.fillStyle = '#2b55c4'; g.beginPath(); g.arc(0, 0, r, 0, Math.PI); g.arc(-r / 2, 0, r / 2, Math.PI, 0, true); g.arc(r / 2, 0, r / 2, Math.PI, 0); g.fill(); });
    const edge = mat('#c99a5a'), sheet = mat('#ffffff', { map: face, roughness: .9, emissive: '#ffffff', emissiveMap: face, emissiveIntensity: .25 }); const board = add(kite, new T.BoxGeometry(1.75, 2.15, .05), [edge, edge, edge, edge, sheet, sheet]); board.rotation.x = -1.02; const tails = [-.7, 0, .7].map((x, j) => Array.from({ length: 12 }, () => ball(s, mat(['#e23b35', '#ffd24a', '#2b55c4'][j], { roughness: .8 }), .085, 0, 0, 0, 1, 1, .5, 8)));
    const at = t => V(mix(-3.4, -.5, smooth(t, 0, 2.5)) + Math.sin(Math.max(0, t - SHOT) * .7) * .3, mix(3.2, 1.05, smooth(t, 0, 2.5)) + Math.sin(t * 1.7) * .13, mix(-6, -.6, smooth(t, 0, 2.5)));
    return { heart: V(.42, -1.7, .7), hs: .84, chase: .5, face: .2, wide: [V(1.3, .8, 12.8), V(0, 0, 0)], mid: [V(-1.2, .5, 11.4), V(0, -.15, 0)],
      girl(t) { const p = at(t), tilt = Math.sin(t * 1.5) * .09 - .4 * (1 - smooth(t, 1.2, 2.5)); kite.position.copy(p).add(V(0, -.98, .02)); kite.rotation.set(.04 * Math.sin(t * 2.1), .12, tilt); tails.forEach((row, j) => row.forEach((b, i) => { const u = (i + 1) / 12; b.position.set(p.x + (j - 1) * .62 - u * .7, p.y - 1.45 - u * 1.1 + Math.sin(u * 7 - t * 5 + j) * .13 * u, p.z - .9 - u * 1.4); })); return { p, r: [0, 0, tilt * .7], sit: 0, kick: .1 }; },
      path: (k, m) => [V(1.4 * k, 1.2, 2.7), V(2.0 * k, -.5, 1.4), V(1.95, -1.05, -.5), V(2.1 * k, .2, -2.4), V(1.6, 1.0, -4.0), V(0, 1.5, -4.4), V(-1.7, .9, -3.7), V(-2.1 * k, -.3, -1.6), V(-1.75, -1.15, .7), V(-.5, -.7, 3), V(1.5 * k, -.5, 2.6), V(1.9 * k, -.4, .6), V(.8, -.35, -.9), ...(m ? [V(-.4, -.4, -.4), V(-1.2, -.7, .4), V(-1.6, -1.9, .95)] : [V(-.7, -.5, -.1), V(-1.0 * k, -.9, 1.3), V(-.2, -1.35, 2.1)])],
      setPath(p) { trees.forEach((o, n) => { let b = 9; for (let i = 0; i < 240; i++) { const d = p.getPointAt(i / 240).distanceTo(V(...POS[n]).add(V(0, .9, 0))); if (d < b - .02 && i / 240 < .8) { b = d; o.u = i / 240; } } }); },
      update(t, e) { sun.position.y = -.9 + t * .05; sea.forEach((c, i) => { c.position.x = (rnd(i) - .5) * 9 + Math.sin(t * .25 + i) * .4; });
        trees.forEach((o, n) => { const on = clamp((e - o.u + .045) * 22), pop = Math.sin(Math.PI * clamp((e - o.u + .045) * 8)) * .22, hitMe = miss && n === 3 && t > HIT ? Math.sin((t - HIT) * 22) * .16 * Math.exp(-(t - HIT) * 2.4) : 0; o.ms.forEach((m, i) => { m.color.copy(grey).lerp(o.c[i], on); m.emissive.copy(o.c[i]); m.emissiveIntensity = .28 * on; }); o.puffs.forEach(b => { b.userData.r ??= b.scale.clone(); b.scale.copy(b.userData.r).multiplyScalar(.55 + .5 * on + pop); }); o.g.rotation.z = Math.sin(t * 1.3 + n) * .03 + hitMe; o.g.scale.setScalar(1.25);
          o.bits((d, i) => { const f = (rnd(i + n * 30) + t * .22) % 1, w = miss && n === 3 && t > HIT ? 1.7 : 1; d.position.set(POS[n][0] + (rnd(i + 5 + n) - .5) * 1.5 * w + Math.sin(t * 1.6 + i) * .15, POS[n][1] + mix(.8, -1.7, f), POS[n][2] + (rnd(i + 9) - .5) * 1.3); d.rotation.set(t * 2 + i, t + i * 2, i); d.scale.setScalar(on * w * Math.sin(Math.PI * f)); }); }); },
      missLook: V(-1.15, -1.7, .9), missNear: 6, end: '눈꽃에 폭!' }; }
};
let miss = false; // 지금 트는 장면이 빗나가는 쪽인지

function build(renderer, no) {
  const scene = new T.Scene(), room = new T.Scene();
  for (const [x, y, z, w, h, c, k] of [[0, 6, 2, 8, 4, '#fff1d0', 5], [-7, 1, 3, 3, 7, '#ffc4d4', 3], [7, 2, 0, 3, 7, '#ffd27a', 4], [0, -6, 0, 9, 9, '#a05070', 1], [0, 0, 8, 3, 3, '#ffffff', 1.6]]) { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); room.add(m); }
  const pm = new T.PMREMGenerator(renderer); scene.environment = pm.fromScene(room, .03).texture; pm.dispose();
  const L = { 1: ['#fff6ee', '#b98a7a', '#fff2dc', '#ffd0e0'], 2: ['#ffe2c8', '#a8506a', '#ffd9a0', '#ff8a50'], 3: ['#d8d4ff', '#4a2a80', '#fff0d8', '#b08aff'], 4: ['#ffdcc8', '#5a2060', '#ffd9a0', '#ff70b0'], 5: ['#dff4ff', '#1f5060', '#fff0d0', '#9fe8ff'], 6: ['#fff2e0', '#a88a6a', '#ffe2c0', '#ffb08a'], 7: ['#f2fff8', '#5f9a90', '#fff2d0', '#a8f0e0'], 8: ['#fff0ea', '#7a5a86', '#ffe6c4', '#ffb0a0'] }[no];
  scene.add(new T.HemisphereLight(L[0], L[1], 1.45)); const key = new T.DirectionalLight(L[2], 2.1); key.position.set(3, 6, 7); scene.add(key); const rim = new T.DirectionalLight(L[3], 2.4); rim.position.set(-4, 3, -6); scene.add(rim);

  const soft = c => paint(128, 128, g => { const k = g.createRadialGradient(64, 64, 0, 64, 64, 64); c.forEach(([o, x]) => k.addColorStop(o, x)); g.fillStyle = k; g.fillRect(0, 0, 128, 128); });
  const glowTex = soft([[0, '#fff'], [.18, '#ffe9a0'], [.45, 'rgba(255,170,40,.35)'], [1, 'rgba(255,140,20,0)']]), mistTex = soft([[0, 'rgba(255,255,255,.9)'], [.5, 'rgba(255,255,255,.35)'], [1, 'rgba(255,255,255,0)']]);
  const girl = makeGirl(miss), gold = girl.gold;
  const fx = { gold, puff(c, glow, p = scene) { const s = new T.Sprite(new T.SpriteMaterial({ map: mistTex, color: c, transparent: true, depthWrite: false, blending: glow ? T.AdditiveBlending : T.NormalBlending })); p.add(s); return s; }, halo(p, z, c, o) { const s = this.puff(c, true); s.position.copy(p); s.scale.setScalar(z); s.material.opacity = o; return s; },
    stars(n, low = 1) { const a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([(rnd(i) - .5) * 26, (rnd(i + 999) - .5) * 26 + (1 - low) * 9, -16 + 4 * rnd(i + 1999)], i * 3); const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(a, 3)); scene.add(new T.Points(g, new T.PointsMaterial({ map: mistTex, size: .26, transparent: true, depthWrite: false, blending: T.AdditiveBlending, color: '#fff4dc' }))); } };
  const film = FILMS[no](scene, fx); scene.add(girl.G);
  const arrow = makeArrow(gold); arrow.scale.setScalar(1.3); scene.add(arrow);
  const love = new T.Group(); scene.add(love); love.add(new T.Mesh(heartGeo(1, .35, .34, 24), new T.MeshPhysicalMaterial({ color: '#f0123f', roughness: .5, clearcoat: .45, clearcoatRoughness: .4, envMapIntensity: .6, emissive: '#5c0018' })));
  const spr = () => { const s = new T.Sprite(new T.SpriteMaterial({ map: glowTex, blending: T.AdditiveBlending, depthWrite: false, transparent: true })); scene.add(s); return s; }, spark = spr(), flash = spr(), charge = spr();
  const rings = [0, 1, 2].map(() => add(scene, new T.TorusGeometry(1, .025, 8, 80), basic('#ffd45a', { transparent: true, blending: T.AdditiveBlending, depthWrite: false })));
  const bits = scatter(scene, heartGeo(.105, .035, .03, 6), gold, 46);

  const U = { uH: { value: 0 }, uT: { value: 0 }, uP: { value: 1 } }; let path, trail = [], dust, aspect = .5;
  const H = film.heart, hs = film.hs, YAW = film.flower ? 0 : .75, tmp = V(0, 0, 0), tan = V(0, 0, 0), o = new T.Object3D();
  function rig(t) { const g = film.girl(t); girl.G.position.copy(g.p); girl.G.scale.setScalar(g.scale ?? 1); return g; }
  function muzzle() { const g = film.girl(SHOT); return film.flower ? g.p.clone().add(V(0, .35, .75)) : V(.18, .1, 1.5).applyEuler(new T.Euler(g.r[0], YAW, g.r[2])).add(g.p); }
  function route(a) {
    aspect = a; for (const m of trail) { scene.remove(m); m.geometry.dispose(); m.material.dispose(); } if (dust) { scene.remove(dust); dust.geometry.dispose(); dust.material.dispose(); }
    const k = clamp(a / .52, .85, 1.9), hit = H.clone().add(V(.12, .12, .42)); path = new T.CatmullRomCurve3([muzzle(), ...film.path(k, miss), ...(miss ? [] : [hit])], false, 'centripetal'); path.arcLengthDivisions = 400; film.setPath?.(path);
    const tube = (r, frag, blend = T.AdditiveBlending) => { const m = new T.Mesh(new T.TubeGeometry(path, 420, r, 8), new T.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: blend, vertexShader: 'varying float u;varying float f;void main(){u=uv.x;vec4 p=modelViewMatrix*vec4(position,1.);f=abs(dot(normalize(normalMatrix*normal),normalize(-p.xyz)));gl_Position=projectionMatrix*p;}', fragmentShader: 'uniform float uH,uT,uP;varying float u;varying float f;void main(){float on=step(u,uH);float a=on*(.2+.8*smoothstep(uH-.5,uH,u));float w=.75+.25*sin(u*150.-uT*22.);' + frag + '}' })); m.frustumCulled = false; scene.add(m); trail.push(m); };
    trail = []; tube(.03, 'gl_FragColor=vec4(mix(vec3(1.,.72,.12),vec3(1.,.97,.72),smoothstep(uH-.3,uH,u)*w),min(1.,a*1.5)*uP);', T.NormalBlending); tube(.13, 'gl_FragColor=vec4(1.,.62,.02,a*w*pow(f,2.6)*.6*uP);'); tube(.3, 'gl_FragColor=vec4(1.,.45,.0,a*a*pow(f,3.)*.3*uP);');
    const n = 420, pos = new Float32Array(n * 3), sd = new Float32Array(n * 4), q = V(0, 0, 0); for (let i = 0; i < n; i++) { const u = rnd(i); path.getPointAt(u, q); pos.set([q.x, q.y, q.z], i * 3); sd.set([u, rnd(i + 900), rnd(i + 1800), rnd(i + 2700)], i * 4); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('s', new T.BufferAttribute(sd, 4));
    dust = new T.Points(g, new T.ShaderMaterial({ uniforms: { ...U, uS: { value: renderer.getPixelRatio() } }, transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexShader: 'attribute vec4 s;uniform float uH,uT,uS;varying float a;void main(){float g=(uH-s.x)*3.2;vec3 d=(s.yzw-.5)*(.25+1.1*clamp(g,0.,3.));d.y-=g*g*.12;a=step(0.,g)*exp(-g*.75)*(.55+.45*sin(uT*17.+s.y*60.));vec4 p=modelViewMatrix*vec4(position+d,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(60.*uS,uS*(26.+60.*s.z*s.z)/-p.z*1.6);}', fragmentShader: 'uniform float uP;varying float a;void main(){vec2 c=gl_PointCoord-.5;float r=length(c);float st=max(0.,1.-r*2.);float x=max(0.,.5-abs(c.x)*abs(c.y)*90.)*st;gl_FragColor=vec4(1.,.84,.4,(pow(st,3.)+x)*a*uP);}' })); dust.frustumCulled = false; scene.add(dust);
  }
  const prog = t => { const a = clamp((t - SHOT) / (HIT - SHOT)); return a < .7 ? a * 1.18 : mix(.826, 1, 1 - Math.max(0, 1 - (a - .7) / .3) ** 1.35); };
  const cam = new T.PerspectiveCamera(40, .5, .05, 80), look = V(0, 0, 0);
  function pose(t) {
    const h = t - HIT, live = t >= SHOT, e = live ? prog(t) : 0, after = smooth(t, HIT + .2, HIT + .7), draw = smooth(t, AIM + .15, SHOT - .2) * (live ? 0 : 1), aim = smooth(t, AIM - .5, AIM + .15) * (1 - after);
    // 주인공
    const g = rig(t), spin = !miss && h > .3 && !g.sit ? smooth(t, HIT + .6, HIT + 1.7) * Math.PI * 2 : 0, y = g.r[1] + aim * YAW + spin, joy = after * (miss ? 0 : 1), mad = after * (miss ? 1 : 0);
    girl.G.rotation.set(g.r[0], y + (film.flower ? 0 : joy * .15), g.r[2] + mad * Math.sin(t * 31) * .05); girl.G.position.y += joy * Math.abs(Math.sin(h * 5)) * (g.sit ? .05 : .2) + mad * Math.abs(Math.sin(h * 10)) * .06;
    girl.mode(film.flower && !(h > 0 && 0) ? 'flower' : 'bow'); girl.head.rotation.set(.04 * Math.sin(t * 1.3), -aim * YAW * (1 - .28) + (1 - aim) * .1 * Math.sin(t * .9), Math.sin(t * 1.7) * .045 + joy * Math.sin(t * 8) * .09 + mad * Math.sin(t * 26) * .05);
    girl.setFace(after > .4 ? (miss ? 'mad' : 'joy') : live ? (h > -.35 ? 'wow' : 'calm') : draw > .55 && !film.flower ? 'aim' : (t * .37 % 1) > .94 ? 'blink' : 'calm');
    const flap = Math.sin(t * (g.sit ? 7 : 12)) * .4; girl.wings.forEach((w, i) => { w.rotation.y = (i ? 1 : -1) * (.18 + flap * .75); w.rotation.z = (i ? 1 : -1) * (flap * .18 + .62 * Math.max(aim, mad)); }); girl.legs.forEach((l, i) => l.rotation.x = -g.sit * 1.35 + (g.kick || 0) * (i ? 1 : -1) * .5 + mad * Math.sin(t * 24 + i * Math.PI) * .5);
    girl.locks.forEach((l, i) => l.rotation.z = Math.sin(t * 2.1 + i * .35) * .022);
    girl.draw(draw, live ? Math.sin((t - SHOT) * 60) * .07 * Math.exp(-(t - SHOT) * 7) : 0); girl.nocked.visible = !live; girl.bow.rotation.z = -1.3 * Math.max(1 - aim, after) * (live && h < 0 ? 0 : 1);
    girl.petals.forEach((p, i) => p.scale.setScalar(film.flower ? 1 - smooth(t, SHOT - .95 + i * .06, SHOT - .8 + i * .06) + (joy ? smooth(t, HIT + .8 + i * .08, HIT + 1.1 + i * .08) : 0) : 1)); girl.fume.forEach((m, i) => { const sd = i % 2 ? 1 : -1, u = (t * 1.5 + (i >> 1) / 5) % 1; m.position.set(sd * (.75 + u * .75), .3 + u * .55, .1); m.scale.setScalar(Math.max(.001, mad * (.35 + u * 1.1))); m.material.opacity = .85 * (1 - u); });
    if (film.flower) charge.position.copy(g.p).add(V(0, .35, .75)); else charge.position.copy(girl.nocked.position).applyEuler(girl.G.rotation).add(girl.G.position); const cg = film.flower ? smooth(t, SHOT - .7, SHOT - .05) * (live ? Math.max(0, 1 - (t - SHOT) * 5) : 1) : draw; charge.scale.setScalar(.01 + 1.2 * cg * (1 + .12 * Math.sin(t * 30)));
    // 화살
    arrow.visible = spark.visible = live; path.getPointAt(e, tmp); path.getTangentAt(e, tan); arrow.position.copy(tmp); arrow.lookAt(tmp.x + tan.x, tmp.y + tan.y, tmp.z + tan.z);
    if (h < 0) arrow.rotateZ(t * 9); else { arrow.position.addScaledVector(tan, miss ? .35 : .5); arrow.rotateX(Math.sin(h * (miss ? 26 : 38)) * (miss ? .25 : .09) * Math.exp(-h * (miss ? 2.2 : 4))); }
    if (miss && no === 2 && h > 0) arrow.position.y -= Math.min(.35, h) - .12 * Math.sin(h * 5) * Math.exp(-h); spark.position.copy(tmp); spark.scale.setScalar(h < 0 ? 1.2 + .2 * Math.sin(t * 40) : Math.max(.01, 1.2 - h * 1.4));
    U.uH.value = live ? (h < 0 ? e : 1 + h * .32) : -1; U.uT.value = t; U.uP.value = 1 - smooth(t, END - 1.6, END - .2); for (const m of trail) m.visible = live; dust.visible = live;
    // 하트: 춤추다가, 명중하면 출렁 / 빗나가면 화살을 피해 숙인다
    const groove = miss ? 1 : 1 - smooth(t, HIT - .8, HIT - .25) + smooth(t, HIT + 1, HIT + 1.7), wig = Math.sin(t * 4.2) * .16 * groove, bt = Math.max(0, Math.sin(t * 5.2)) ** 6 * .05, w = !miss && h > 0 ? Math.sin(h * 15) * .22 * Math.exp(-h * 3.2) : 0, dk = miss && live && h < .4 ? Math.exp(-(tmp.distanceTo(tan.copy(H).add(V(0, .9, .6))) ** 2) * .9) * smooth(e, .5, .62) : 0;
    love.position.set(H.x + Math.sin(t * 4.2) * .08 * groove, H.y + Math.abs(Math.cos(t * 4.2)) * .1 * groove - dk * .4, H.z - (!miss && h > 0 ? Math.sin(Math.min(h * 7, Math.PI)) * .3 : 0)); love.scale.set(hs * (1 + bt + w + dk * .12), hs * (1 + bt - w * .7 - dk * .28), hs * (1 + bt)); love.rotation.set(-.04, Math.sin(t * .9) * .25 * (1 - smooth(t, HIT - .8, HIT)), wig + dk * -.25);
    if (!miss && h > 0) { const c = Math.cos(wig), s = Math.sin(wig), x = arrow.position.x - H.x, yy = arrow.position.y - H.y; arrow.position.x = love.position.x + x * c - yy * s; arrow.position.y = love.position.y + x * s + yy * c; arrow.quaternion.premultiply(o.quaternion.setFromAxisAngle(V(0, 0, 1), wig)); }
    flash.visible = !miss && h > 0 && h < 1.6; flash.position.set(H.x, H.y + .1, H.z + 1.1); flash.scale.setScalar(.01 + 7.5 * Math.min(1, h * 7)); flash.material.opacity = clamp(1.15 * Math.exp(-h * 2.6));
    rings.forEach((r, i) => { const u = (h - i * .22) / 1.3; r.visible = !miss && u > 0 && u < 1; r.position.set(H.x, H.y, H.z + .4); r.scale.setScalar(.6 + 3.4 * Math.sqrt(Math.max(0, u))); r.rotation.x = -.35 + i * .35; r.material.opacity = 1 - u; });
    bits((d, i) => { const an = rnd(i) * 6.283, sp = 1.2 + 2.6 * rnd(i + 60), z = rnd(i + 120), q = Math.max(0, h); d.position.set(H.x + Math.cos(an) * sp * (1 - Math.exp(-q * 1.6)) * .95, H.y + .2 + (Math.sin(an) * .8 + 1.1) * sp * (1 - Math.exp(-q * 1.5)) - q * q * .16, H.z + .5 + z * 2 * (1 - Math.exp(-q * 2))); d.rotation.set(q * (1 + z * 3), q * (2 + 3 * rnd(i + 200)), an * .2); d.scale.setScalar(miss || h <= 0 ? 0 : Math.min(1, q * 6) * (.6 + z) * (1 - smooth(t, END - 1.5, END - .2))); });
    film.update(t, e); love.visible = !(t >= AIM && !live) && !(miss && h >= 1.2);
    // 카메라: 전경 → 얼굴 클로즈업 → 화살 추격 → 순간 → 결말
    const hp = V(0, .62, 0).applyEuler(girl.G.rotation).add(girl.G.position), fy = girl.G.rotation.y + girl.head.rotation.y, near = clamp(.52 / aspect, .72, 1.15); cam.up.set(0, 1, 0); cam.fov = 40;
    if (t < AIM) { const u = t / AIM; cam.position.copy(lerpV(film.wide[0], film.wide[0].clone().multiplyScalar(.9), u)); look.copy(film.wide[1]); cam.position.z *= near; }
    else if (!live || film.chase && t < SHOT + .22) { const u = (t - AIM) / (SHOT - AIM), a = fy + film.face - .1 + .12 * u, d = mix(6.6, 5.5, u) * near; cam.position.set(hp.x + Math.sin(a) * d, hp.y + .12, hp.z + Math.cos(a) * d); look.set(hp.x, hp.y - .12, hp.z); }
    else if (h < -.95) { const c = film.chase ?? 1, q = path.getPointAt(Math.max(0, e - .11 * c)), r = path.getPointAt(Math.min(1, e + .07 * c)); cam.position.copy(q).addScaledVector(path.getTangentAt(Math.max(0, e - .11 * c)), -1.9).add(V(0, .75, .5)); look.copy(r); cam.up.set(Math.sin(t * 2.4) * .16, 1, 0); cam.fov = 58; }
    else if (h < (miss ? -.22 : 1.15)) { const u = (h + .95) / 2.1; cam.position.set(H.x + mix(1.9, -.7, u), H.y + mix(.9, .35, u), H.z + mix(7.6, 8.8, u) * near); look.copy(H).add(V(0, miss ? .35 : .1, 0)); if (!miss && h > 0) cam.position.add(V(Math.sin(h * 70), Math.cos(h * 61), 0).multiplyScalar(.1 * Math.exp(-h * 5))); }
    else if (miss && h < 1.2) { const u = (h + .22) / 1.42; cam.position.set(film.missLook.x + mix(1.1, .3, u), film.missLook.y + .7, film.missLook.z + film.missNear * near); look.copy(film.missLook); }
    else if (miss) { const u = (h - 1.2) / 2.2, d = mix(5.6, 6.6, u) * near, a = fy; cam.position.set(hp.x + Math.sin(a) * d, hp.y + .1, hp.z + Math.cos(a) * d); look.set(hp.x, hp.y - .25, hp.z); }
    else { const u = (h - 1.15) / 2.25; cam.position.copy(lerpV(film.mid[0].clone().multiplyScalar(.93), film.mid[0], u)); cam.position.z *= near; look.copy(film.mid[1]); }
    cam.lookAt(look); cam.updateProjectionMatrix();
  }
  return { scene, cam, route, pose, end: film.end };
}

/** box 안에서 no번 영화를 튼다. still이 숫자면 그 순간만 그린다. 돌려주는 함수를 부르면 멈춘다. */
export function play(box, { stage = 1, miss: m = false, still = null, onHit = () => {}, onEnd = () => {} } = {}) {
  miss = m; const r = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); r.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); box.prepend(r.domElement);
  const w = build(r, FILMS[stage] ? stage : 1); let raf = 0, t = 0, last = 0, hit = false, dead = false, hold = 0;
  const size = () => { const W = box.clientWidth, H = box.clientHeight; if (!W || !H) return; r.setSize(W, H); w.cam.aspect = W / H; w.cam.updateProjectionMatrix(); w.route(W / H); if (still !== null) { w.pose(still); r.render(w.scene, w.cam); } };
  size(); const ro = new ResizeObserver(size); ro.observe(box);
  const stop = () => { if (dead) return; dead = true; cancelAnimationFrame(raf); clearTimeout(hold); ro.disconnect(); const seen = new Set(); w.scene.traverse(o => { o.geometry?.dispose(); for (const x of [o.material].flat()) if (x && !seen.has(x)) { seen.add(x); x.map?.dispose(); x.dispose(); } }); w.scene.background?.dispose?.(); w.scene.environment?.dispose(); r.dispose(); r.forceContextLoss(); r.domElement.remove(); };
  if (still !== null) { onHit(w.end); hold = setTimeout(onEnd, 3500); return stop; }
  w.pose(0); r.compile(w.scene, w.cam);
  const frame = n => { t += last ? Math.min(.05, (n - last) / 1000) : 0; last = n; if (!hit && t >= HIT) { hit = true; onHit(w.end); } if (t >= END) { onEnd(); return; } w.pose(t); r.render(w.scene, w.cam); raf = requestAnimationFrame(frame); };
  raf = requestAnimationFrame(frame); return stop;
}
