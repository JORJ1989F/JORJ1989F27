// How the events in events.js take place in the city, on the road and under it: who is standing there, what they sound like, and when it is a good moment. One Too Many uses it as well.
// Produced by Jack Orville Rose Jr
import * as THREE from 'three';
import { V, clamp } from '../../plush-hill-beta/js/util.js';
import { Happen } from '../../plush-hill-beta/js/happen.js';
import { thing, HEAR } from '../../plush-hill-beta/js/fright.js';
import { TALL, softly, noise } from '../../plush-hill-beta/js/hapkit.js';
import { Person, Unstuffed, JUMP } from './people.js';
const R = Math.random, vid = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };
// somebody to stand there: p: one of the people, u: one with nothing in them, and the odd ones from the hill
export function maker(G, felt) {
  const no = { add() { }, remove() { } }, F = Object.create(G, { E: { value: { scene: no } }, ground: { value: () => 0 }, solids: { value: { push: () => false, ray: () => 1 } }, cabin: { value: { mt: { plain: felt } } } }), cam = { x: 0, z: 0 };
  return l => {
    const [k, ...o] = l.trim().split(/\s+/), get = n => o.find(q => q.startsWith(n + ':'))?.slice(n.length + 1), S = +(get('size') || 1);
    if (k[0] === 'p' && k[1] === ':') { const j = JUMP[+o[0] || 0] || JUMP[0], p = new Person(F, { kind: k.slice(2), coat: j, size: S, hat: get('hat') }), g = new THREE.Group(); p.yaw = 0; g.add(p.obj); g.userData.tick = (o, dt) => { const w = o.g.position, c = G.E.cam.position; cam.x = c.x - w.x; cam.z = c.z - w.z; p.sp = o.go ? o.go.s : 0; if (o.go) { p.ph += dt * p.sp * 1.2; } p.pose = o.p === 'sit' ? 'sit' : o.p === 'wave' ? 'wave' : 'stand'; if (o.talk > 0) p.talk = Math.min(1, p.talk + dt * 7); p.update(dt, cam); }; g.userData.h = 1.36 * S; return g; }
    if (k[0] === 'u' && k[1] === ':') { const u = new Unstuffed(F, k.slice(2)), g = new THREE.Group(); u.obj.rotation.set(0, 0, 0); u.obj.scale.setScalar(1.15 * S); g.add(u.obj); g.userData.tick = (o, dt) => { const t = u.t += dt, s = Math.sin(t * 5), w = o.go ? 1 : 0, T = o.talk > 0 ? 1 : 0; u.sp1.rotation.set(.22 + .10 * Math.sin(t * 1.1), .16 * Math.sin(t * .9), .12 * Math.sin(t * .8) + T * .06 * Math.sin(t * 11)); u.h.rotation.set(-.16 + .16 * Math.sin(t * 1.7), .28 * Math.sin(t * .7), .22 * Math.sin(t * 1.3)); u.legs.forEach((q, i) => { q.rotation.x = (i ? 1 : -1) * .5 * s * w; }); u.arms.forEach((a, i) => { a.rotation.x = -.25 - T * .8 + .12 * Math.sin(t * 2 + i); a.rotation.z = (i ? 1 : -1) * (.12 + .1 * Math.sin(t * 2 + i)); }); }; g.userData.h = 1.3 * S; return g; }
    const m = thing(F, o.filter(q => !q.startsWith('size:')).length || k[0] !== '@' ? [k.replace(/^c:/, 'c:'), ...o.filter(q => !q.startsWith('size:'))].join(' ') : k), g = new THREE.Group(); m.scale.setScalar(S); g.add(m); g.userData.h = (k[0] === '@' ? TALL[k.slice(1)] ?? 1 : 1.4) * S; return g;
  };
}
// the voices of an event. They are short, and they come out of whoever is speaking
export class Voices {
  constructor(G, EV) { this.G = G; this.EV = EV; }
  load(f) { if (f && this.G.snd.on) this.G.talk.file(f); }
  play(w, t, p) { const G = this.G, e = this.EV[vid(w + '|' + t)]; this.hush(); if (!e) return 0; if (!G.snd.on || G.set.mute) return e[2]; const k = this.k = {}; G.talk.file(e[0]).then(b => { if (!b || this.k !== k) return; const A = G.snd.ac, s = A.createBufferSource(), g = A.createGain(), d = p ? Math.hypot(p.x - G.P.pos.x, p.z - G.P.pos.z) : 0; s.buffer = b; g.gain.value = 1.35 * (G.set.vVoice ?? 1) * clamp(1.25 - d * .035, .5, 1.1); s.connect(g); let o = g; if (p && A.createStereoPanner) { const q = A.createStereoPanner(), a = Math.atan2(p.x - G.P.pos.x, p.z - G.P.pos.z) - G.P.yaw; q.pan.value = clamp(-Math.sin(a) * -.6, -.6, .6); g.connect(q); o = q; } o.connect(G.snd.out); s.start(0, Math.max(0, e[1] - .02), e[2] + .06); this.src = s; }); return e[2]; }
  hush() { this.k = null; try { this.src?.stop(); } catch (e) { } this.src = null; }
}
// what every one of these games tells the event engine. o holds the parts that are different
export function host(G, LIST, EV, o) {
  const S = G.snd, soft = softly(S), make = maker(G, o.felt), vo = new Voices(G, EV), P = () => G.P, highs = new Map(); let guided = null;
  const pan = p => { const a = Math.atan2(p.x - P().pos.x, p.z - P().pos.z) - P().yaw; return clamp(Math.sin(a) * -.9, -1, 1); };
  const H = {
    snd: S, scene: G.E.scene, tell: 'label', font: '"Barlow Condensed",Barlow,sans-serif', P: () => ({ x: P().pos.x, y: P().pos.y, z: P().pos.z, yaw: P().yaw, eye: G.E.cam.position.y, moving: P().moving, crouch: o.low?.() ?? P().crouch, lamp: G.light }),
    ground: (x, z) => G.ground(x, z, P().pos.y + .35), make: l => { const m = make(l); highs.set(l, m.userData.h); return m; }, high: l => highs.get(l.trim()) ?? 1.35,
    bad: (x, z) => { const q = { x, y: P().pos.y + .3, z }; return G.solids.push(q, .34) || G.solids.ray(P().pos.x, P().pos.z, x, z, P().pos.y + 1) < 1 || !!o.bad?.(x, z); },
    spot: (k, n, a) => o.spot?.(k, n, a) || [P().pos.x - Math.sin(P().yaw) * 3, P().pos.z - Math.cos(P().yaw) * 3],
    seen: p => { const c = G.E.cam.position, f = P().fwd, x = p.x - c.x, z = p.z - c.z, d = Math.hypot(x, z) || 1; return d < 60 && (x * f.x + z * f.z) / d > .62 && G.solids.ray(c.x, c.z, p.x, p.z, c.y) >= 1; },
    noise: (n, a, p) => noise(S, n, a, p ? pan(p) : R() * 1.2 - .6, soft), say: (w, t, p) => vo.play(w, t, p), hush: () => vo.hush(), load: e => { const f = new Set(e.b.flat(9).length && Object.values(EV).filter(() => 0)); void f; o.load?.(e, vo); },
    boo: () => { if (G.set.scares === 'off') { S.gasp?.(); return; } o.sting(); }, busy: () => G.cine || !!G.ui.cur || G.ui.carding || G.talk.busy(), paused: () => true, note: t => G.ui.toast(t), gap: () => o.gap?.() ?? 45 + R() * 35, ...o.H
  };
  const h = new Happen(H, LIST), stop = h.stop.bind(h), start = h.start.bind(h), step = h.step.bind(h), up = h.update.bind(h); void HEAR;
  h.start = e => { start(e); guided = e.i; S.note?.(); }; h.stop = () => { vo.hush(); stop(); if (guided) { guided = null; h.gk = null; o.unguide(); } };
  // your part in it: what the label says, and where the marker goes
  h.update = (dt, play) => { up(dt, play); if (!h.e) return; const g = h.g, k = h.e.i + '|' + (g ? g.L.map(q => q.l).join('|') : ''); if (guided && k !== h.gk) { h.gk = k; if (!h.e.bg) G.ui.guide(h.e.t, g ? g.L.map((q, i) => `${i ? G.ui.pad ? 'LB' : 'Q' : G.ui.pad ? 'A' : 'E'}: ${q.l}`).join('. ') : 'Something is going on. Watch, or go a bit closer.', 1); } };
  h.tgt = () => { const q = h.e && h.prompt(); if (!q) return null; const c = G.E.cam.position; if (q.p && Math.hypot(q.p.x - c.x, q.p.z - c.z) > 7.5) return null; if (o.look && q.p) { const f = P().fwd, x = q.p.x - c.x, z = q.p.z - c.z, d = Math.hypot(x, z) || 1; if (d > .7 && (x * f.x + z * f.z) / d < .3) return null; } const [a, b] = q.L, p = q.p || V(c.x, c.y, c.z); return { x: p.x, y: p.y, z: p.z, l: a.l, time: a.t, go: a.f, alt: b && { l: b.l, go: b.f }, hap: 1 }; };
  h.mark = () => h.e && h.job()?.at || null; h.vo = vo; void step;
  h.now = i => { const e = LIST.find(q => q.i === i); if (e && !h.e && !h.a.s[i]) h.start(e); };
  h.reset(); return h;
}
