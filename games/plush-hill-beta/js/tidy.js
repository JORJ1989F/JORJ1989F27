// Small things that keep the toys looking solid: nobody stands inside anybody else, and everybody's feet are on the floor.
// Written for this game. Produced by Jack Orville Rose Jr
import * as THREE from 'three';
const R = Math.random;
// how long and how wide each of them is, nose to tail, at the ground
const LONG = { horse: [.62, .40], elk: [.62, .46], deer: [.40, .30], goat: [.34, .28], bear: [.55, .46], wolf: [.42, .28], cougar: [.44, .28], coyote: [.32, .22], fox: [.24, .16], dog: [.24, .17], hare: [.08, .12], raccoon: [.12, .13], skunk: [.12, .12], beaver: [.14, .16] };
const DONE = { a: [], k: [] };
export function spacing(G) { // two round bits to a body, front and back, pushed apart a little at a time
  const P = G.pl.pos, L = DONE.a; let n = 0; const put = (o, pos, yaw, l, r, w) => { const q = L[n] ||= {}; q.o = o; q.p = pos; q.s = Math.sin(yaw) * l; q.c = Math.cos(yaw) * l; q.r = r; q.w = w; q.l = l; n++; };
  for (const a of G.animals) if (!a.dead && !a.gone && a.q.obj.visible && Math.abs(a.pos.x - P.x) < 45 && Math.abs(a.pos.z - P.z) < 45 && a.st !== 'attack') { const d = LONG[a.kind]; if (d) put(a, a.pos, a.yaw, d[0], d[1], a.kind === 'bear' || a.kind === 'elk' ? .3 : 1); }
  const T = G.tick; if (T && !T.away && !T.on && !T.down && T.q.obj.visible) put(T, T.pos, T.yaw, .24, .17, 1.2); const M = G.mare; if (M && !M.gone && M.mode !== 'ride' && M.q.obj.visible) put(M, M.pos, M.yaw, .62, .40, .12);
  if (G.folk) for (const o of G.folk.L) if (o.on && !o.dead && !o.ghost && o.q.obj.visible && o.kind !== 'mother') put(o, o.pos, o.q.yaw, 0, o.kind === 'big' ? .5 : .3, .5);
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const a = L[i], b = L[j], dx = b.p.x - a.p.x, dz = b.p.z - a.p.z; if (Math.abs(dx) > 2.6 || Math.abs(dz) > 2.6 || Math.abs(a.p.y - b.p.y) > 1.6) continue; let ox = 0, oz = 0, m = 0; for (const s of a.l > .3 ? [-1, 0, 1] : [-1, 1]) for (const t of b.l > .3 ? [-1, 0, 1] : [-1, 1]) { const x = dx + b.s * t - a.s * s, z = dz + b.c * t - a.c * s, d = Math.hypot(x, z), q = (a.r + b.r) * .92 - d; if (q > m) { m = q; ox = d > 1e-3 ? x / d : R() - .5; oz = d > 1e-3 ? z / d : R() - .5; } }
    if (m <= 0) continue; const e = Math.min(m, .05), k = a.w / (a.w + b.w); a.p.x -= ox * e * k; a.p.z -= oz * e * k; b.p.x += ox * e * (1 - k); b.p.z += oz * e * (1 - k); }
}
// a soft dark patch under whatever is standing there, for when the finer shadows are turned off
export class Feet {
  constructor(scene, ground, n = 40) {
    this.g = ground; this.n = n; const S = 3, V = S * S, p = this.p = new Float32Array(n * V * 3), u = new Float32Array(n * V * 2), k = this.k = new Float32Array(n * V), ix = []; for (let i = 0; i < n; i++) { for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const o = i * V + y * S + x; u[o * 2] = x - 1; u[o * 2 + 1] = y - 1; } for (let y = 0; y < S - 1; y++) for (let x = 0; x < S - 1; x++) { const a = i * V + y * S + x; ix.push(a, a + S, a + 1, a + 1, a + S, a + S + 1); } }
    const g = this.geo = new THREE.BufferGeometry(); g.setAttribute('position', this.ap = new THREE.BufferAttribute(p, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('aU', new THREE.BufferAttribute(u, 2)); g.setAttribute('aK', this.ak = new THREE.BufferAttribute(k, 1).setUsage(THREE.DynamicDrawUsage)); g.setIndex(ix);
    const m = this.m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4, blending: THREE.CustomBlending, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, vertexShader: 'attribute vec2 aU;attribute float aK;varying vec2 u;varying float k;void main(){u=aU;k=aK;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;varying float k;void main(){float r=dot(u,u);if(r>1.)discard;float a=1.-r;a*=a;gl_FragColor=vec4(vec3(1.-k*a),1.);}' })); m.frustumCulled = false; m.renderOrder = 1; m.castShadow = m.receiveShadow = false; scene.add(m); this.i = 0;
  }
  begin() { this.i = 0; }
  put(x, z, y, yaw, l, w, k) { if (this.i >= this.n || k < .02) return; const o = this.i++ * 9, s = Math.sin(yaw), c = Math.cos(yaw); for (let j = 0; j < 9; j++) { const u = (j % 3 - 1) * w, v = ((j / 3 | 0) - 1) * l, X = x + c * u + s * v, Z = z - s * u + c * v, a = (o + j) * 3, g = this.g(X, Z, y); this.p[a] = X; this.p[a + 1] = (Math.abs(g - y) < .5 ? g : y) + .012; this.p[a + 2] = Z; this.k[o + j] = k; } }
  end() { this.geo.setDrawRange(0, this.i * 24); this.m.visible = this.i > 0; this.ap.needsUpdate = this.ak.needsUpdate = true; }
}
export function feet(G, F) { // under everybody near you
  const c = G.E.cam.position, fade = p => { const d = Math.hypot(p.x - c.x, p.z - c.z); return d > 42 ? 0 : 1 - Math.max(0, (d - 24) / 18); }; F.begin(); if (!G.flash?.set && !G.cave?.on) { const one = (p, yaw, l, w, k = .62) => { const f = fade(p); if (f > 0) F.put(p.x, p.z, p.y, yaw, l, w, k * f); };
    for (const a of G.animals) if (!a.gone && a.q.obj.visible) { const d = LONG[a.kind]; if (d) one(a.pos, a.yaw, (d[0] + d[1]) * 1.12, d[1] * 1.25); } const T = G.tick, M = G.mare; if (T.q.obj.visible && !G.pl.inside) one(T.pos, T.yaw, .46, .24); if (M.q.obj.visible && !M.gone) one(M.pos, M.yaw, 1.12, .52);
    for (const o of G.folk.L) if (o.on && o.q.obj.visible && !o.ghost) one(o.pos, o.q.yaw, o.kind === 'big' ? .7 : .40, o.kind === 'big' ? .75 : .42); } F.end();
}
// the same for a street full of people: L is a list of [who, how wide, how easily they are moved]. You do not move; they go round you
export function crowdApart(L, me) { for (let i = 0; i < L.length; i++) { const [a, ra, wa] = L[i]; for (let j = i + 1; j < L.length; j++) { const [b, rb, wb] = L[j], x = b.pos.x - a.pos.x, z = b.pos.z - a.pos.z, m = ra + rb; if (wa + wb <= 0 || Math.abs(x) > m || Math.abs(z) > m || Math.abs(a.pos.y - b.pos.y) > 1.5) continue; const d = Math.hypot(x, z); if (d >= m) continue; const e = Math.min(m - d, .05), nx = d > 1e-3 ? x / d : 1, nz = d > 1e-3 ? z / d : 0, k = wa / (wa + wb); a.pos.x -= nx * e * k; a.pos.z -= nz * e * k; b.pos.x += nx * e * (1 - k); b.pos.z += nz * e * (1 - k); } if (me && wa > 0) { const x = a.pos.x - me.x, z = a.pos.z - me.z, d = Math.hypot(x, z), m = ra + .32; if (d < m && d > 1e-3 && Math.abs(a.pos.y - me.y) < 1.5) { const e = Math.min(m - d, .06); a.pos.x += x / d * e; a.pos.z += z / d * e; } } } }
export const under = (F, cam, L, k = .62) => { F.begin(); for (const [o, l, w, yaw] of L) { const p = o.pos, d = Math.hypot(p.x - cam.x, p.z - cam.z); if (d < 40) F.put(p.x, p.z, p.y, yaw ?? o.yaw, l, w, k * (d < 24 ? 1 : 1 - (d - 24) / 16)); } F.end(); };
