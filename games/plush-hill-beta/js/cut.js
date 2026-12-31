// Cut screens: one short film for each of the five chapters, played by the toys in the real valley, inside a sewn frame.
// The words are the game's own. Produced by Jack Orville Rose Jr
import { Quad } from './animals.js';
import { INTRO, DIARY, LETTERS, CHAPTERS } from './story.js';
import { height, LAKE, CAB } from './world.js';
import { V, clamp, lerp, ss } from './util.js';
const D = DIARY.day.map(q => q[1]), NUM = ['One', 'Two', 'Three', 'Four', 'Five'], TINT = ['#7c2f3c', '#2f5f66', '#8a5a24', '#3a4a78', '#46603c'];
// a shot: s season, h hour, from/to = camera in cabin steps (x, height, z), see = where it looks, cast = [toy, x, z, facing, pose, speed]
const YARD = { a: [-1, 1.5, 14], b: [-.2, 1.7, 16], see: [0, -2.6, 40] }, HOME = { a: [-7.5, 1.6, 14.5], b: [-5.6, 1.9, 12.4], see: [-1.6, .75, 0] };
const FILM = [
  [{ site: 'truck', h: 18.6, l: INTRO[0] }, { ...HOME, h: 21.2, l: INTRO[1] }, { a: [0, 5.5, 15], b: [0, 8.5, 19], see: [0, 2, 60], h: 17.2, l: INTRO[2] }, { ...YARD, h: 9.5, l: INTRO[3], cast: [['dog', .5, 17.6, 3.0, 'sit']] }],
  [{ ...HOME, h: 7.4, l: D[11], cast: [['dog', -3.1, 8.4, 3.6, 'sit'], ['horse', 2.6, 9.5, 4.4, 'eat']] }, { ...YARD, h: 10.5, l: 'Day two. You are alive, which is more than the brochure promised. Now you need food, wood, and a weapon that is not a hug.', cast: [['deer', 2.6, 21, 3.6, 'eat'], ['deer', 4.2, 23, 4.4, 'stand'], ['hare', -.9, 17.4, 2.6, 'stand'], ['fox', -2.6, 21, 1.6, 'stand', .8]] }],
  [{ ...HOME, s: 2.38, h: 16.8, l: D[4], cast: [['dog', -2.9, 8.6, 3.5, 'sit']] }, { ...YARD, s: 2.42, h: 17.3, l: D[5], cast: [['elk', 3, 25, 4.6, 'stand', .8], ['raccoon', -1.2, 17.8, 2.9, 'sit'], ['bear', -4, 27, 1.7, 'stand', .9]] }, { ...YARD, s: 2.5, h: 19.4, l: 'Get ready for winter. Also, do not look now, but one of those trees has a face. I said do not look now.', cast: [['long', 1.0, 23, 3.1, 'stand']] }],
  [{ a: [0, 4.5, 15], b: [0, 6, 18], see: [0, 2, 60], s: 3.4, h: 12.5, l: D[6] }, { ...HOME, s: 3.42, h: 20.4, l: D[7], cast: [['dog', -2.9, 8.6, 3.4, 'lie']] }, { ...YARD, s: 3.45, h: 19.2, l: 'Keep the stove lit. Keep the dog fed. And if the wolves, the little ones and the lady with the antlers all come at once, you are out of chairs.', cast: [['wolf', -1.8, 19.4, 2.8, 'stand', .6], ['wolf', 1.6, 21, 3.4, 'crouch'], ['wolf', 3.4, 24, 3.7, 'howl'], ['little', -.2, 23, 3.1, 'hunch'], ['mother', .8, 26, 3.2, 'stand']] }],
  [{ ...YARD, s: .16, h: 8.4, l: D[0], cast: [['hare', -.6, 17.3, 2.7, 'stand'], ['deer', 3, 23, 3.8, 'eat']] }, { ...YARD, s: .2, h: 17.4, l: LETTERS[5][1], cast: [['dog', .4, 17.5, 3.0, 'sit'], ['horse', 2.8, 20.5, 4.2, 'stand']] }]];
const FOLK = ['long', 'big', 'little', 'mother'];
export class Film {
  constructor(G, ui) { this.G = G; this.ui = ui; ui.film = this; this.next = null; this.cast = []; ui.p_cut = () => this.html(); }
  queue(n) { if (this.G.free) return; this.next = n; }
  // only when nothing is after you and nothing else is on the screen
  ready() { const G = this.G; if (this.next === null || this.ui.cur || G.mode !== 'play' || G.dead || G.sleeping || G.flash?.on || G.cave?.on || G.pl.ride || G.line) return false; const P = G.pl.pos, near = o => Math.hypot(o.pos.x - P.x, o.pos.z - P.z) < 45; return !G.folk.live().some(near) && !G.animals.some(a => a.st === 'attack' && !a.dead && near(a)); }
  poll() { if (this.ready()) { const n = this.next; this.next = null; this.play(n); } }
  play(n, then) {
    if (this.G.set?.scenes !== false && this.ui.cb?.scene && !this.G.free) return this.ui.cb.scene('ch' + n, then);
    const G = this.G, E = G.E, cl = G.cl; this.n = n; this.i = -1; this.then = then; this.keep = {}; for (const k of Object.keys(cl)) { const v = cl[k]; if (typeof v !== 'object' && typeof v !== 'function') this.keep[k] = v; else if (Array.isArray(v) && v.every(q => typeof q === 'number')) this.keep[k] = v.slice(); }
    this.vis = [G.tick, G.mare, ...G.animals, ...G.folk.L].map(o => [o.q.obj, o.q.obj.visible]); for (const [o] of this.vis) o.visible = false; for (const a of G.animals) if (a.ant) { this.vis.push([a.ant, a.ant.visible]); a.ant.visible = false; } this.vm = G.pl.vm.visible; G.pl.vm.visible = false; this.on = true; document.body.classList.add('film'); this.ui.once = () => this.stop(); this.step();
  }
  clear() { for (const o of this.cast) { if (o.one) { o.one.q.obj.visible = false; o.one.pos.copy(o.p0); o.one.q.want = {}; } else { this.G.E.scene.remove(o.q.obj); o.q.fg.dispose(); } } this.cast = []; }
  add(k, x, z, yaw, pose = 'stand', sp = 0) {
    const G = this.G, w = G.cabin.toW(x, 0, z), rot = CAB.rot; let q, one; if (FOLK.includes(k)) { if (G.set?.folk === false || G.set?.folk === 'false') return; one = G.folk.L.find(o => o.kind === k && !o.on && !this.cast.some(c => c.one === o)); if (!one) return; q = one.q; one.u.uFade.value = 0; q.want = pose === 'stand' ? {} : { [pose]: 1 }; q.sp = 0; } else { q = new Quad(G.sp[k], { elk: 1.4, fox: .54, raccoon: .44, goat: .86, bear: 1.12 }[k] || 1); G.E.scene.add(q.obj); q.pose = pose; q.speed = sp; }
    const o = { q, one, sp, p0: q.pos.clone() }; q.pos.set(w.x, height(w.x, w.z), w.z); q.yaw = rot + yaw; q.obj.visible = true; q.setShells(G.E.q.shells); this.cast.push(o); for (let i = 0; i < 12; i++) q.update(.1, null); return o;
  }
  sky(s, h) { const cl = this.G.cl; if (s !== undefined) { cl.season = s; cl.extra = 0; } cl.hour = h; cl.freeWx = 'fair'; cl.freeAur = undefined; for (let i = 0; i < 40; i++) cl.step(0, .5, this.G.E.cam.position); this.G.E.primeSky(); this.G.E.post.t = 0; }
  step() {
    const G = this.G; this.i++; this.t = 0; this.c = 0; this.hold = 0; this.clear(); const L = FILM[this.n], S = L[this.i]; if (this.i > L.length) { this.ui.close(); return; }
    if (S) { this.S = S; const P = (q, p) => { const w = G.cabin.toW(q[0], 0, q[2]); return p.set(w.x, height(w.x, w.z) + q[1], w.z); }; this.A = V(0, 0, 0); this.B = V(0, 0, 0); this.C = V(0, 0, 0); if (S.site) { const s = G.places.by[S.site].pos; this.C.set(s.x, height(s.x, s.z) + 1, s.z); let b = null; const T = G.E.trees; for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283, x = s.x + Math.sin(a) * 13, z = s.z + Math.cos(a) * 13; let n = Math.abs(height(x, z) - s.y) * .6; for (let t = 0; t < T.n; t++) if (Math.hypot(T.x[t] - (x + s.x) / 2, T.z[t] - (z + s.z) / 2) < 6) n++; if (!b || n < b[0]) b = [n, a]; } for (const [v, r, o] of [[this.A, 13, -.05], [this.B, 11.5, .05]]) { const x = s.x + Math.sin(b[1] + o) * r, z = s.z + Math.cos(b[1] + o) * r; v.set(x, height(x, z) + 2, z); } } else { P(S.a, this.A); P(S.b, this.B); P(S.see, this.C); }
      this.shoot(0); this.sky(S.s, S.h); for (const c of S.cast || []) this.add(...c); G.E.field.update(G.E.cam.position, true); G.snd.page(); }
    else G.snd.note(); this.ui.open('cut'); if (S) this.ui.G.snd.on;
  }
  tap() { const S = FILM[this.n][this.i]; if (S && this.c < S.l.length) { this.c = S.l.length; this.draw(); } else this.step(); }
  shoot(k) { const c = this.G.E.cam; c.position.lerpVectors(this.A, this.B, k); c.position.y = Math.max(c.position.y, height(c.position.x, c.position.z) + .5); c.up.set(0, 1, 0); c.lookAt(this.C); if (c.fov !== 50) { c.fov = 50; c.updateProjectionMatrix(); } c.updateMatrixWorld(); }
  frame(dt) {
    if (!this.on) return; this.t += dt; const G = this.G, S = FILM[this.n][this.i]; this.shoot(ss(0, 1, this.t / 11)); for (const o of this.cast) { const q = o.q; if (o.sp) { q.pos.x += Math.sin(q.yaw) * o.sp * dt; q.pos.z += Math.cos(q.yaw) * o.sp * dt; q.pos.y = height(q.pos.x, q.pos.z); } if (o.one) { q.look = G.E.cam.position; o.one.u.uShine.value = .5; } q.update(dt, (x, z) => height(x, z)); }
    if (S) { const b = this.c | 0; this.c = Math.min(S.l.length, this.c + dt * 42); if ((this.c | 0) !== b && (this.c | 0) % 5 === 0) G.snd.tn(.03, 420 + Math.random() * 60, 380, .025, { type: 'triangle' }); if (this.c >= S.l.length) this.hold += dt; this.draw(); if (this.hold > 4.5) this.step(); } else if (this.t > 5) this.step();
  }
  draw() { const S = FILM[this.n][this.i], e = this.ui.el.querySelector('.say span'); if (S && e) e.innerHTML = S.l.slice(0, this.c | 0) + `<i>${S.l.slice(this.c | 0)}</i>`; }
  html() {
    const S = FILM[this.n][this.i], c = CHAPTERS[this.n], b = `<footer><button class="big" data-a="cutnext">Next</button><button class="big q" data-a="close">Skip</button></footer>`;
    if (S) return `<section class="reel ${this.i % 2 ? 'r' : ''}"><div class="mat"></div><div class="edge"></div><p class="say"><span></span></p>${b}</section>`;
    return `<section class="reel card5" style="--c:${TINT[this.n]}"><div class="mat"></div><div class="patch"><svg viewBox="0 0 800 360" preserveAspectRatio="none" aria-hidden="true"><rect x="14" y="14" width="772" height="332" rx="26" pathLength="100"/></svg><h3>Chapter ${NUM[this.n]}</h3><h2>${c.t}</h2><p>${c.d}</p><i class="bt" style="left:4%;top:9%"></i><i class="bt" style="right:4%;top:9%"></i><i class="bt" style="left:4%;bottom:9%"></i><i class="bt" style="right:4%;bottom:9%"></i></div>${b}</section>`;
  }
  stop() { const G = this.G, cl = G.cl; this.on = false; this.clear(); for (const k in this.keep) cl[k] = Array.isArray(this.keep[k]) ? this.keep[k].slice() : this.keep[k]; for (let i = 0; i < 3; i++) cl.step(0, .01, G.pl.pos); G.E.primeSky(); G.E.post.t = 0; for (const [o, v] of this.vis) o.visible = v; G.pl.vm.visible = this.vm; document.body.classList.remove('film'); G.E.field.lp.x = 1e9; const f = this.then; this.then = null; f?.(); }
  // the title screen has company
  title(on) { this.clear(); if (this.G?.mare) this.G.mare.hide = !!on; if (!on) return; for (const c of [['horse', 1.9, 10.2, 4.2, 'eat'], ['hare', -3.9, 9.9, 3.9, 'stand'], ['fox', -.4, 9.9, 3.4, 'sit'], ['raccoon', .9, 8.8, 3.6, 'sit'], ['deer', 5.6, 6.5, 4.0, 'stand'], ['long', 7.6, -3.5, 3.7, 'stand']]) this.add(...c); }
  titleFrame(dt) { for (const o of this.cast) { if (o.one) { o.q.look = this.G.E.cam.position; o.one.u.uShine.value = .35; } o.q.obj.visible = true; o.q.update(dt, (x, z) => height(x, z)); } }
}
