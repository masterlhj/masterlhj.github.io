// 에로스 3D 장면. 모든 움직임이 시간 t(초)만으로 정해진다.
import * as T from './three.module.min.js';

const FLY = 2.4, SHOT = 3.6, HIT = 6.0, END = 9.4;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t, a, b) => { const u = clamp((t - a) / (b - a)); return u * u * (3 - 2 * u); };
const V = (x, y, z) => new T.Vector3(x, y, z);
const rnd = i => { const x = Math.sin(i * 127.1 + 11.3) * 43758.5453; return x - Math.floor(x); };

function heartShape(s = 1) {
  const h = new T.Shape();
  h.moveTo(0, -.9 * s);
  h.bezierCurveTo(-.5 * s, -.5 * s, -s, -.1 * s, -s, .35 * s);
  h.bezierCurveTo(-s, .75 * s, -.7 * s, .95 * s, -.45 * s, .95 * s);
  h.bezierCurveTo(-.22 * s, .95 * s, -.07 * s, .8 * s, 0, .62 * s);
  h.bezierCurveTo(.07 * s, .8 * s, .22 * s, .95 * s, .45 * s, .95 * s);
  h.bezierCurveTo(.7 * s, .95 * s, s, .75 * s, s, .35 * s);
  h.bezierCurveTo(s, -.1 * s, .5 * s, -.5 * s, 0, -.9 * s);
  return h;
}
const heartGeo = (s, d, b, seg = 10) => new T.ExtrudeGeometry(heartShape(s), { depth: d, bevelEnabled: true, bevelThickness: b, bevelSize: b * .8, bevelSegments: 10, curveSegments: seg }).translate(0, 0, -d / 2);

function paint(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; }

function build(renderer, miss) {
  const scene = new T.Scene();
  scene.background = paint(16, 512, (g, w, h) => { const k = g.createLinearGradient(0, 0, 0, h); (miss ? ['#1c1440', '#4a2a66', '#b0668c'] : ['#2a0838', '#7d1348', '#ee5f78']).forEach((c, i) => k.addColorStop(i / 2, c)); g.fillStyle = k; g.fillRect(0, 0, w, h); });
  // 반사용 조명 상자
  const room = new T.Scene();
  for (const [x, y, z, w, h, c, k] of [[0, 6, 2, 8, 4, '#fff1d0', 5], [-7, 1, 3, 3, 7, '#ff9fc0', 3], [7, 2, 0, 3, 7, '#ffd27a', 4], [0, -6, 0, 9, 9, '#a01850', 1.2], [0, 0, 8, 3, 3, '#ffffff', 1.6]]) {
    const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); room.add(m);
  }
  const pm = new T.PMREMGenerator(renderer); scene.environment = pm.fromScene(room, .03).texture; pm.dispose();
  scene.add(new T.HemisphereLight('#ffe3ea', '#8a2050', 1.1));
  const key = new T.DirectionalLight('#fff0d2', 2.2); key.position.set(3, 6, 7); scene.add(key);
  const rim = new T.DirectionalLight('#ff7fb0', 2); rim.position.set(-5, 2, -5); scene.add(rim);

  const mat = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .55, envMapIntensity: .45, ...o });
  const skin = mat('#ffc9ab'), hair = mat('#e89a2e', { roughness: .4 }), cloth = mat('#fff8f2', { roughness: .8 }), feather = mat('#ffffff', { roughness: .7, emissive: '#5a2a40' });
  const gold = mat('#ffc52e', { metalness: .95, roughness: .2, envMapIntensity: 1.3, emissive: '#8a5200', emissiveIntensity: .55 });
  const ball = (m, r, x, y, z, sx = 1, sy = 1, sz = 1, p) => { const o = new T.Mesh(new T.SphereGeometry(r, 28, 20), m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); p?.add(o); return o; };
  const limb = (m, r, a, b, p) => { const d = b.clone().sub(a), o = new T.Mesh(new T.CapsuleGeometry(r, d.length(), 6, 14), m); o.position.copy(a).addScaledVector(d, .5); o.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); p.add(o); return o; };

  /* ---- 에로스: 얼굴은 +Z ---- */
  const eros = new T.Group(); scene.add(eros);
  const head = new T.Group(); head.position.y = .72; eros.add(head);
  ball(skin, .62, 0, 0, 0, 1.04, .96, .98, head);
  for (const s of [-1, 1]) {
    ball(skin, .13, s * .63, -.06, 0, .6, 1, 1, head);
    ball(mat('#3a1420', { roughness: .15, envMapIntensity: 1 }), .105, s * .225, .0, .555, .85, miss ? 1 : 1.2, .5, head);
    ball(new T.MeshBasicMaterial({ color: '#fff' }), .034, s * .225 + .035, .05, .615, 1, 1, .5, head);
    ball(mat(miss ? '#ff4a52' : '#ff8294', { roughness: .9 }), miss ? .17 : .115, s * .39, -.17, miss ? .43 : .465, 1, miss ? .8 : .62, .5, head);
    if (miss) { // 치켜뜬 눈썹과 작은 뿔
      limb(hair, .032, V(s * .09, .1, .63), V(s * .36, .235, .55), head);
      const h = new T.Mesh(new T.LatheGeometry([[0, .34], [.035, .27], [.08, .12], [.12, 0], [0, -.05]].map(q => new T.Vector2(...q)), 18), mat('#e3203f', { roughness: .25, envMapIntensity: .9 })); h.position.set(s * .34, .6, .16); h.rotation.set(.1, 0, -s * .42); head.add(h); continue;
    }
    const brow = new T.Mesh(new T.TorusGeometry(.09, .016, 8, 16, 1.7), hair); brow.position.set(s * .225, .13, .575); brow.rotation.z = .72; head.add(brow);
  }
  ball(skin, .055, 0, -.08, .62, 1, 1, 1, head);
  const smile = new T.Mesh(new T.TorusGeometry(.12, .02, 8, 20, 2.2), mat('#a3223c')); miss ? (smile.position.set(0, -.33, .55), smile.rotation.set(.3, 0, .47)) : (smile.position.set(0, -.14, .575), smile.rotation.set(.18, 0, Math.PI + .47)); head.add(smile);
  for (let i = 0; i < 46; i++) { // 곱슬머리
    const a = i * 2.39996, y = 1 - (i + .5) / 46 * 1.35, q = Math.sqrt(1 - y * y), x = Math.cos(a) * q, z = Math.sin(a) * q;
    if (z > .35 && y < .62) continue;
    ball(hair, .15 + .05 * rnd(i), x * .6, y * .58 + .05, z * .58 - .04, 1, 1, 1, head);
  }
  ball(hair, .13, .05, .52, .42, 1, 1, 1, head); ball(hair, .1, -.12, .47, .5, 1, 1, 1, head);
  const fume = miss ? Array.from({ length: 10 }, (_, i) => ball(new T.MeshBasicMaterial({ color: '#fff', transparent: true }), .15, 0, 0, 0, 1, 1, 1, head)) : [];
  const calmSkin = new T.Color('#ffc9ab'), madSkin = new T.Color('#ff8a74');
  const tunic = new T.Mesh(new T.LatheGeometry([[0, .32], [.17, .3], [.27, .2], [.33, .02], [.39, -.2], [.5, -.46], [.45, -.5], [0, -.44]].map(p => new T.Vector2(...p)), 32), cloth); eros.add(tunic);
  const belt = new T.Mesh(new T.TorusGeometry(.355, .04, 10, 32), gold); belt.rotation.x = Math.PI / 2; belt.position.y = -.07; eros.add(belt);
  const legs = [-1, 1].map(s => { const g = new T.Group(); g.position.set(s * .19, -.42, 0); limb(skin, .125, V(0, 0, 0), V(0, -.27, .02), g); ball(skin, .13, 0, -.42, .08, .95, .8, 1.35, g); eros.add(g); return g; });
  limb(skin, .095, V(.3, .14, .08), V(.2, .1, .82), eros); ball(skin, .12, .18, .1, .93, 1, 1, 1, eros);       // 활 든 팔
  const pull = new T.Group(); eros.add(pull); limb(skin, .095, V(-.3, .14, 0), V(-.3, .12, .28), pull); limb(skin, .09, V(-.3, .12, .28), V(.1, .1, .42), pull); ball(skin, .115, .14, .1, .44, 1, 1, 1, pull);
  // 날개
  const wings = [-1, 1].map(s => { const g = new T.Group(); g.position.set(s * .15, .16, -.28); g.scale.x = s;
    for (let row = 0; row < 2; row++) for (let i = 0; i < 6 - row; i++) { const a = 1.12 - i * .33, L = (row ? .5 : .86) * (1 - i * .07), f = ball(feather, 1, Math.cos(a) * L * .8 + .1, Math.sin(a) * L * .8, row * .07 - i * .012, L * .62, .15 - row * .02, .05, g); f.rotation.z = a; }
    ball(feather, .16, .1, .02, .04, 1.2, 1.2, .7, g); eros.add(g); return g; });
  // 활
  const bow = new T.Group(); bow.position.set(.18, .1, .93); eros.add(bow);
  const bowC = new T.CatmullRomCurve3([V(0, .92, -.42), V(0, .78, -.36), V(0, .5, -.02), V(0, .18, .06), V(0, 0, 0), V(0, -.18, .06), V(0, -.5, -.02), V(0, -.78, -.36), V(0, -.92, -.42)]);
  bow.add(new T.Mesh(new T.TubeGeometry(bowC, 60, .038, 10), gold)); for (const s of [-1, 1]) ball(gold, .06, 0, s * .93, -.43, 1, 1, 1, bow);
  const sg = new T.BufferGeometry().setFromPoints([V(0, .92, -.42), V(0, 0, -.42), V(0, -.92, -.42)]);
  bow.add(new T.Line(sg, new T.LineBasicMaterial({ color: '#fff3c0' })));

  /* ---- 화살: 앞은 +Z, 촉 끝이 원점 ---- */
  const makeArrow = () => { const g = new T.Group();
    const shaft = new T.Mesh(new T.CylinderGeometry(.03, .03, 1.15, 12), gold); shaft.rotation.x = Math.PI / 2; shaft.position.z = -.75; g.add(shaft);
    const tip = new T.Mesh(heartGeo(.17, .05, .03), gold); tip.rotation.set(-Math.PI / 2, 0, 0); tip.scale.y = -1; tip.position.z = -.16; tip.scale.set(1, -1, 1); g.add(tip);
    for (let i = 0; i < 3; i++) { const q = new T.Shape(); q.moveTo(0, 0); q.lineTo(.17, -.1); q.lineTo(.17, -.38); q.lineTo(0, -.3); const f = new T.Mesh(new T.ShapeGeometry(q), mat('#ff5a7d', { side: T.DoubleSide, emissive: '#70102c' })), h = new T.Group(); f.rotation.x = Math.PI / 2; h.rotation.z = i * 2.094; h.position.z = -1.0; h.add(f); g.add(h); }
    return g; };
  const nocked = makeArrow(); eros.add(nocked);
  const arrow = makeArrow(); arrow.scale.setScalar(1.35); scene.add(arrow);

  /* ---- 과녁 하트 ---- */
  const love = new T.Group(); scene.add(love);
  love.add(new T.Mesh(heartGeo(1, .35, .34, 24), new T.MeshPhysicalMaterial({ color: '#f0123f', roughness: .18, clearcoat: 1, clearcoatRoughness: .08, envMapIntensity: .9, emissive: '#5c0018' })));

  // 구름과 별
  const puff = mat(miss ? '#d9cdea' : '#ffd9e2', { roughness: 1, emissive: miss ? '#43305e' : '#7a2848', emissiveIntensity: .7 }), clouds = [];
  for (const [x, y, z, k] of [[-2.3, -4.1, -1, 1.25], [2.2, -4.3, -.6, 1.35], [0, -4.7, .2, 1.4], [-3, .3, -6, .9], [3.4, 1.9, -7, 1.1], [-2.6, 4.2, -7, .8]]) { const g = new T.Group(); for (const [a, b, c] of [[-.9, 0, .55], [-.25, .3, .75], [.5, .15, .62], [1.1, -.05, .45], [.1, -.15, .7]]) ball(puff, c, a, b, 0, 1, .85, .8, g); g.position.set(x, y, z); g.scale.setScalar(k); g.userData.x = x; scene.add(g); clouds.push(g); }

  const glowTex = paint(128, 128, (g, w) => { const k = g.createRadialGradient(64, 64, 0, 64, 64, 64); k.addColorStop(0, '#fff'); k.addColorStop(.18, '#ffe9a0'); k.addColorStop(.45, 'rgba(255,170,40,.35)'); k.addColorStop(1, 'rgba(255,140,20,0)'); g.fillStyle = k; g.fillRect(0, 0, w, w); });
  const glow = () => { const s = new T.Sprite(new T.SpriteMaterial({ map: glowTex, blending: T.AdditiveBlending, depthWrite: false, transparent: true })); scene.add(s); return s; };
  const spark = glow(), flash = glow(), charge = glow();
  const rings = [0, 1, 2].map(() => { const m = new T.Mesh(new T.TorusGeometry(1, .025, 8, 80), new T.MeshBasicMaterial({ color: '#ffd45a', transparent: true, blending: T.AdditiveBlending, depthWrite: false })); scene.add(m); return m; });
  const N = 46, bits = new T.InstancedMesh(miss ? new T.SphereGeometry(.13, 14, 10) : heartGeo(.105, .035, .03, 6), miss ? puff : gold, N); bits.frustumCulled = false; scene.add(bits);

  /* ---- 화면 비율에 맞춘 길 ---- */
  let path, trail = [], dust, flyPath; const HEART = V(0, -2.15, 0), HOVER = V(-.75, 1.75, 0), YAW = 1.0;
  const U = { uH: { value: 0 }, uT: { value: 0 }, uP: { value: 1 } };
  function route(aspect) {
    for (const m of trail) { scene.remove(m); m.geometry.dispose(); m.material.dispose(); } if (dust) { scene.remove(dust); dust.geometry.dispose(); dust.material.dispose(); }
    const k = clamp(aspect / .52, .85, 2.1); HOVER.x = -.72 * k;
    flyPath = new T.CatmullRomCurve3([V(3.4 * k, 4.6, -9), V(1.2 * k, 2.6, -5), V(-1.7 * k, .2, -3), V(-1.5 * k, -.6, 1.2), V(.7 * k, .3, 2), V(1.1 * k, 1.9, .5), HOVER.clone()], false, 'centripetal');
    const dir = V(Math.sin(YAW), 0, Math.cos(YAW)), p0 = HOVER.clone().add(V(.18, .1, 1.55).applyAxisAngle(V(0, 1, 0), YAW));
    const hit = miss ? V(-1.5, -3.42, .55) : HEART.clone().add(V(.1, .12, .42));
    path = new T.CatmullRomCurve3([p0, p0.clone().addScaledVector(dir, .55).add(V(0, .25, 0)), V(1.7 * k, 1.5, 1.6), V(.6 * k, -.1, 3), V(-1.6 * k, -.6, 1.6), V(-1.75 * k, -1.3, -1.6), V(.3 * k, -.5, -3), V(1.8 * k, -.1, -.6), ...(miss ? [V(1.35 * k, -.45, 1.5), V(.2 * k, -.72, 1.7), V(-1.1 * k, -1.2, 1.5), V(-1.5 * Math.min(k, 1.2), -2.3, 1), hit] : [V(1.8 * k, -.6, 1.3), V(1.1 * k, -1.2, 1.6), hit])], false, 'centripetal');
    const tube = (r, frag, blend = T.AdditiveBlending) => { const m = new T.Mesh(new T.TubeGeometry(path, 420, r, 10), new T.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: blend,
      vertexShader: 'varying float u;varying float f;void main(){u=uv.x;vec4 p=modelViewMatrix*vec4(position,1.);f=abs(dot(normalize(normalMatrix*normal),normalize(-p.xyz)));gl_Position=projectionMatrix*p;}',
      fragmentShader: 'uniform float uH,uT,uP;varying float u;varying float f;void main(){float on=step(u,uH);float a=on*(.22+.78*smoothstep(uH-.55,uH,u));float w=.75+.25*sin(u*150.-uT*22.);' + frag + '}' })); m.frustumCulled = false; scene.add(m); trail.push(m); };
    trail = []; tube(.034, 'gl_FragColor=vec4(mix(vec3(1.,.72,.12),vec3(1.,.97,.72),smoothstep(uH-.3,uH,u)*w),min(1.,a*1.5)*uP);', T.NormalBlending); tube(.15, 'gl_FragColor=vec4(1.,.62,.02,a*w*pow(f,2.6)*.6*uP);'); tube(.36, 'gl_FragColor=vec4(1.,.45,.0,a*a*pow(f,3.)*.3*uP);');
    const n = 520, pos = new Float32Array(n * 3), sd = new Float32Array(n * 4), q = V(0, 0, 0);
    for (let i = 0; i < n; i++) { const u = rnd(i); path.getPointAt(u, q); pos.set([q.x, q.y, q.z], i * 3); sd.set([u, rnd(i + 900), rnd(i + 1800), rnd(i + 2700)], i * 4); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('s', new T.BufferAttribute(sd, 4));
    dust = new T.Points(g, new T.ShaderMaterial({ uniforms: { ...U, uS: { value: renderer.getPixelRatio() } }, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
      vertexShader: 'attribute vec4 s;uniform float uH,uT,uS;varying float a;void main(){float g=(uH-s.x)*3.2;vec3 d=(s.yzw-.5)*(.25+1.1*clamp(g,0.,3.));d.y-=g*g*.12;a=step(0.,g)*exp(-g*.75)*(.55+.45*sin(uT*17.+s.y*60.));vec4 p=modelViewMatrix*vec4(position+d,1.);gl_Position=projectionMatrix*p;gl_PointSize=uS*(26.+60.*s.z*s.z)/-p.z*1.6;}',
      fragmentShader: 'uniform float uP;varying float a;void main(){vec2 c=gl_PointCoord-.5;float r=length(c);float st=max(0.,1.-r*2.);float x=max(0.,.5-abs(c.x)*abs(c.y)*90.)*st;gl_FragColor=vec4(1.,.84,.4,(pow(st,3.)+x)*a*uP);}' })); dust.frustumCulled = false; scene.add(dust);
  }

  const cam = new T.PerspectiveCamera(40, .5, .1, 60), p = V(0, 0, 0), q = V(0, 0, 0), o = new T.Object3D();
  function pose(t) {
    // 카메라: 살짝 돌며 입체감을 준다
    const sway = Math.sin(t * .55) * .9; cam.position.set(sway, .25 + Math.sin(t * .4) * .25, 12.2 - 1.1 * smooth(t, SHOT, HIT)); cam.lookAt(0, -.35, 0);
    // 에로스
    const f = 1 - (1 - clamp(t / FLY)) ** 2; flyPath.getPoint(f, p); flyPath.getPoint(Math.min(1, f + .01), q); const vx = f < .985 ? clamp((q.x - p.x) * 14, -1, 1) : 0;
    const aim = smooth(t, FLY - .3, FLY + .4), joy = smooth(t, HIT + .15, HIT + .5);
    eros.position.copy(p); eros.position.y += Math.sin(t * 3.2) * .08 + joy * Math.abs(Math.sin((t - HIT) * (miss ? 9 : 5))) * (miss ? .16 : .3); eros.position.x -= .12 * Math.exp(-Math.max(0, t - SHOT) * 5) * (t > SHOT ? 1 : 0);
    const spin = t > HIT && !miss ? smooth(t, HIT + .3, HIT + 1.4) * Math.PI * 2 : 0;
    eros.rotation.set(.1 * (1 - aim), (1 - aim) * vx * .9 + aim * (YAW - joy * (miss ? .92 : .75)) + spin, -vx * .3 * (1 - aim)); eros.scale.setScalar(1.02);
    head.rotation.set(0, aim * (1 - joy) * -.45, Math.sin(t * 2.1) * .06 + joy * Math.sin(t * 9) * .1);
    bow.rotation.z = -1.35 * Math.max(1 - aim, joy); // 쏘지 않을 때는 활을 눕혀 얼굴을 가리지 않는다
    if (miss) { // 씩씩거리기
      eros.rotation.z += joy * Math.sin(t * 31) * .07; head.rotation.z = joy * Math.sin(t * 26) * .07; skin.color.copy(calmSkin).lerp(madSkin, .25 + .75 * joy);
      fume.forEach((m, i) => { const sd = i % 2 ? 1 : -1, u = (t * 1.5 + (i >> 1) / 5) % 1, k = .35 * smooth(t, .4, 1) + .65 * joy; m.position.set(sd * (.7 + u * .75), .12 + u * .55 + Math.sin(u * 9 + i) * .04, 0); m.scale.setScalar(k * (.35 + u * 1.2)); m.material.opacity = .85 * (1 - u); });
    }
    const flap = Math.sin(t * (t < FLY ? 19 : 13)) * .5; wings.forEach((w, i) => { w.rotation.y = (i ? 1 : -1) * (.35 + flap); });
    legs.forEach((g, i) => { g.rotation.x = .35 + Math.sin(t * (miss && joy ? 24 : 5) + i * (miss && joy ? Math.PI : 2.4)) * (miss && joy ? .55 : .28); });
    const draw = smooth(t, FLY + .15, SHOT - .15) * (t < SHOT ? 1 : 0), back = -.42 - .34 * draw + (t > SHOT ? Math.sin((t - SHOT) * 60) * .07 * Math.exp(-(t - SHOT) * 7) : 0);
    sg.attributes.position.setZ(1, back); sg.attributes.position.needsUpdate = true; pull.position.z = .08 - .34 * draw; pull.position.y = 0;
    nocked.visible = t < SHOT; nocked.position.set(.18, .1, .93 + back + 1.33);
    charge.position.copy(nocked.position).applyEuler(eros.rotation).add(eros.position); charge.scale.setScalar(.2 + 1.5 * draw * (1 + .15 * Math.sin(t * 30))); charge.visible = draw > 0;
    // 화살과 금빛 곡선
    const a = clamp((t - SHOT) / (HIT - SHOT)), e = a * (.75 + .25 * a), live = t >= SHOT; arrow.visible = spark.visible = live;
    path.getPointAt(e, p); path.getTangentAt(e, q); arrow.position.copy(p); arrow.up.set(0, 1, 0); arrow.lookAt(p.x + q.x, p.y + q.y, p.z + q.z);
    if (t < HIT) arrow.rotateZ(t * 9); else { arrow.position.addScaledVector(q, miss ? .42 : .55); arrow.rotateX(Math.sin((t - HIT) * (miss ? 26 : 38)) * (miss ? .3 : .09) * Math.exp(-(t - HIT) * (miss ? 2.2 : 4))); }
    spark.position.copy(p); spark.scale.setScalar(t < HIT ? 1.5 + .25 * Math.sin(t * 40) : Math.max(.01, 1.5 - (t - HIT) * 1.2));
    U.uH.value = live ? (t < HIT ? e : 1 + (t - HIT) * .32) : -1; U.uT.value = t; U.uP.value = 1 - smooth(t, END - 1.4, END); for (const m of trail) m.visible = live; dust.visible = live;
    // 하트
    const h = t - HIT, beat = Math.max(0, Math.sin(t * 5.2)) ** 6 * .05, hitS = h > 0 && !miss ? Math.sin(h * 15) * .22 * Math.exp(-h * 3.2) : 0;
    love.position.copy(HEART); love.position.z -= h > 0 && !miss ? Math.sin(Math.min(h * 7, Math.PI)) * .3 : 0; love.scale.set(1.12 + beat + hitS, 1.12 + beat - hitS * .7, 1.12 + beat); love.rotation.set(-.05, Math.sin(t * .9) * .28 * (1 - smooth(t, HIT - .8, HIT)), 0);
    // 스윙 춤: 화살이 닿을 때만 잠시 멈췄다가, 꽂힌 화살과 함께 다시 춘다
    const groove = (1 - smooth(t, HIT - (miss ? 1.4 : .7), HIT - (miss ? 1.1 : .2))) + smooth(t, HIT + 1, HIT + 1.8), wig = Math.sin(t * 4.4) * .2 * groove;
    love.rotation.z = wig; love.position.x += Math.sin(t * 4.4) * .1 * groove; love.position.y += Math.abs(Math.cos(t * 4.4)) * .12 * groove;
    if (!miss && h > 0) { const c = Math.cos(wig), s = Math.sin(wig), x = arrow.position.x - HEART.x, y = arrow.position.y - HEART.y; arrow.position.x = love.position.x + x * c - y * s; arrow.position.y = love.position.y + x * s + y * c; arrow.quaternion.premultiply(o.quaternion.setFromAxisAngle(V(0, 0, 1), wig)); }
    if (miss) { // 하트는 고개를 숙여 피하고, 휴 하고 돌아온다
      const duck = smooth(t, HIT - 1.15, HIT - .75) * (1 - smooth(t, HIT + .25, HIT + .8)); love.position.y -= duck * .3; love.scale.y *= 1 - duck * .2; love.scale.x *= 1 + duck * .1; love.rotation.z += duck * -.22 + (h > .8 ? Math.sin((h - .8) * 8) * .12 * Math.exp(-(h - .8) * 2) : 0);
    }
    flash.visible = !miss && h > 0 && h < 1.6; flash.position.set(HEART.x, HEART.y + .1, 1.2); flash.scale.setScalar(.01 + 8.5 * Math.min(1, h * 7)); flash.material.opacity = clamp(1.15 * Math.exp(-h * 2.6));
    rings.forEach((r, i) => { const u = (h - i * .22) / 1.3; r.visible = !miss && u > 0 && u < 1; r.position.set(HEART.x, HEART.y, .5); r.scale.setScalar(.6 + 3.6 * Math.sqrt(Math.max(0, u))); r.rotation.x = -.35 + i * .35; r.material.opacity = 1 - u; });
    if (miss) { bits.visible = h > 0 && h < 1.2; for (let i = 0; i < N; i++) { const an = rnd(i) * 6.283, g = clamp(h / 1.2), d = (1 - (1 - g) ** 3) * (.3 + .7 * rnd(i + 60)); o.position.set(-1.5 + Math.cos(an) * d, -3.4 + Math.abs(Math.sin(an)) * d * .8, .6 + rnd(i + 120) * .5); o.rotation.set(0, 0, 0); o.scale.setScalar(i < 18 ? (1 - g) * (.7 + rnd(i + 9)) : 0); o.updateMatrix(); bits.setMatrixAt(i, o.matrix); } bits.instanceMatrix.needsUpdate = true; }
    else bits.visible = h > 0; if (!miss) for (let i = 0; i < N; i++) { const an = rnd(i) * 6.283, sp = 1.2 + 2.6 * rnd(i + 60), z = rnd(i + 120), g = Math.max(0, h); o.position.set(HEART.x + Math.cos(an) * sp * (1 - Math.exp(-g * 1.6)) * 1.1, HEART.y + .2 + (Math.sin(an) * .8 + 1.1) * sp * (1 - Math.exp(-g * 1.5)) - g * g * .16, .6 + z * 2.6 * (1 - Math.exp(-g * 2))); o.rotation.set(g * (1 + z * 3), g * (2 + 3 * rnd(i + 200)), an * .2); o.scale.setScalar(Math.min(1, g * 6) * (.6 + z) * (1 - smooth(t, END - 1.5, END - .2))); o.updateMatrix(); bits.setMatrixAt(i, o.matrix); } bits.instanceMatrix.needsUpdate = true;
    clouds.forEach((c, i) => { c.position.x = c.userData.x + Math.sin(t * .35 + i) * .22; });
  }
  return { scene, cam, route, pose };
}

/** box 안에서 장면을 튼다. still이 숫자면 그 순간만 그린다. 돌려주는 함수를 부르면 멈춘다. */
export function play(box, { miss = false, still = null, onHit = () => {}, onEnd = () => {} } = {}) {
  const r = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  r.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); box.prepend(r.domElement);
  const w = build(r, miss); let raf = 0, t = 0, last = 0, hit = false, dead = false;
  const size = () => { const W = box.clientWidth, H = box.clientHeight; if (!W || !H) return; r.setSize(W, H); w.cam.aspect = W / H; w.cam.updateProjectionMatrix(); w.route(W / H); if (still !== null) { w.pose(still); r.render(w.scene, w.cam); } };
  size(); const ro = new ResizeObserver(size); ro.observe(box);
  const stop = () => { if (dead) return; dead = true; cancelAnimationFrame(raf); clearTimeout(hold); ro.disconnect(); w.scene.traverse(o => { o.geometry?.dispose(); o.material?.dispose?.(); }); w.scene.environment?.dispose(); r.dispose(); r.forceContextLoss(); r.domElement.remove(); };
  let hold = 0;
  if (still !== null) { onHit(); hold = setTimeout(onEnd, 3500); return stop; }
  w.pose(0); r.compile(w.scene, w.cam);
  const frame = n => { t += last ? Math.min(.05, (n - last) / 1000) : 0; last = n; if (!hit && t >= HIT) { hit = true; onHit(); } if (t >= END) { onEnd(); return; } w.pose(t); r.render(w.scene, w.cam); raf = requestAnimationFrame(frame); };
  raf = requestAnimationFrame(frame);
  return stop;
}
