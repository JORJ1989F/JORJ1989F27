// How the events in happenings.js take place on the hill: where people can stand, what they sound like, and who else is busy. Produced by Jack Orville Rose Jr
import { V, clamp } from './util.js';
import { height, waterDepth, lakeS } from './world.js';
import { U } from './gfx.js';
import { thing, HEAR } from './fright.js';
import { GV } from './gvoice.js';
import { EV } from './evoice.js';
import { I } from './game.js';
import { Happen } from './happen.js';
import { HAPPENINGS } from './happenings.js';
Object.assign(GV, EV);
const R = Math.random, TALL = { mower: .52, hoover: .72, boot: .6, chair: .85, coat: 1.25, clock: 1.36, wardrobe: 1.02, hand: .95, camera: 1.3, teapot: .7, sack: .7, trunk: .5, toaster: .5, jack: .9, jackshut: .5, phonebox: 1.4, sheet: 1.2, umbrella: 1, legs: .7, periscope: 1.2 };
// the same noises that the frights make, at a volume that you can live with
export const softly = (S, k = .42) => { const q = Object.create(S); q.tn = (d, a, b, v, o) => S.tn(d, a, b, v * k, o); q.nz = (d, t, a, b, w, v, o) => S.nz(d, t, a, b, w, v * k, o); return q; };
export function noise(S, n, a, pan, soft) { const q = soft; switch (n) { case 'knock': return S.knock(a[0] || 2, pan, .8); case 'breath': return S.breath(pan || .6, 1.1); case 'nz': return S.nz(.4, 'bandpass', 900, 420, 1.4, .3 * (a[0] || 1), { pan }); case 'splash': return S.splash(.5); case 'whine': return S.whine(pan); case 'growl': return S.growl(pan, 1); case 'heart': return S.heart(1.1); case 'whisper': return S.whisper(pan, 1); case 'stomp': return S.stomp(pan, 1); case 'moan': return S.moan(pan, .7, .8); case 'cans': return S.cans(pan, .8); case 'bark': return S.bark(2, pan); case 'chop': return S.chop(0); case 'rattle': return S.rattle(pan, 1); case 'musicbox': return [0, 4, 7, 12, 11, 7, 4, 0].forEach((m, i) => S.tn(.8, 1046 * 2 ** (m / 12), 1046 * 2 ** (m / 12), .07, { at: i * .21, rev: .8 })); } try { HEAR[n]?.(q, pan); } catch (e) { console.error(n, e); } }
export function things(G) {
  const S = G.snd, soft = softly(S), P = G.pl, C = G.cabin; let hv = null; const ice = () => U.uSnow.value.w > .55;
  const H = {
    snd: S, scene: G.E.scene, day: e => G.dayN() >= e.d && (e.c === 'away' ? !!G.tick.away : e.c === 'dog' ? !G.tick.away && !G.tick.down : true),
    P: () => ({ x: P.pos.x, y: P.pos.y, z: P.pos.z, yaw: P.yaw, eye: G.E.cam.position.y, moving: P.moving, crouch: P.crouch, lamp: G.lampOn || G.torch?.on }),
    where: () => { const h = G.cl.hour, o = { morn: h > 5 && h < 11, day: !G.night && h < 20, night: G.night, dusk: h > 16.4 && h < 21, winter: G.cl.y >= 3 || G.cl.snow > .3 }; if (P.inside) o.in = 1; else if (!G.works.under(P.pos)) { o.out = 1; if (Math.hypot(P.pos.x, P.pos.z) < 40) o.home = 1; if (G.folk.trees(P.pos.x, P.pos.z, 13).length > 3) o.woods = 1; const l = lakeS(P.pos.x, P.pos.z); if (l < 1.22) o.lake = 1; } return o; },
    at: k => { const l = G.places.by[k.slice(5)]; return l && !P.inside && !G.cave?.on && Math.hypot(l.s.x - P.pos.x, l.s.z - P.pos.z) < Math.max(9, Math.min(22, (l.s.r || 12))); },
    ground: (x, z) => P.inside ? P.pos.y : G.floorFor(x, z), spot: (k, n) => { const p = C.toW(n[0] || 0, 0, n[1] || 6); return [p.x, p.z]; },
    bad: (x, z) => { if (P.inside) { const [a, b] = C.local(x, z); return Math.abs(a) > 1.35 || Math.abs(b) > 1.35; } if (C.floorAt(x, z) !== null || G.works.under({ x, z }) || waterDepth(x, z) > .3 && !ice()) return true; const q = V(x, height(x, z), z); G.collide(q, .42); return Math.hypot(q.x - x, q.z - z) > .04; },
    make: l => thing(G, l), high: l => l[0] === '@' ? TALL[l.slice(1).split(' ')[0]] ?? 1 : 1.40, seen: p => G.trip.seen(p), note: t => G.note(t), card: (t, x) => { G.ui.story(t, x); S.page?.(); }, mood: n => { G.s.mood = clamp(G.s.mood + n, 0, 100); },
    give: o => { for (const k in o) if (I[k]) G.give(k, o[k]); }, noise: (n, a, p) => noise(S, n, a, p ? G.pan(p) : R() * 1.2 - .6, soft), say: (w, t, p) => { const d = p ? Math.hypot(p.x - P.pos.x, p.z - P.pos.z) : 0; return G.says.play(w, t, { pan: p ? G.pan(p) * .7 : 0, vol: clamp(1.75 - d * .05, .7, 1.7), rev: .14 }) || 0; },
    load: e => G.says.load('e' + Math.min(13, e.d)), boo: p => { if (G.set?.scares === 'off') { S.gasp(); return; } S.tn(.55, 92, 30, .8, { a: .002 }); S.nz(.16, 'lowpass', 2400, 300, .7, .8, { a: .001 }); HEAR.chord(softly(S, .8)); P.trauma = Math.min(1, Math.max(P.trauma, .7)); G.s.mood = clamp(G.s.mood - 1, 0, 100); void p; },
    clear: () => G.fright.clear() && !G.fright.cur && !G.kin.q.length && !(G.orrin?.sp > 0) && !G.folk.evt && !G.trip?.on && !G.wolves(), busy: () => !!G.ui.cur, paused: () => G.mode === 'play' && !!G.ui.cur, off: () => G.free || G.dead || G.cave?.on,
    done: (e, n) => { G.happened?.(e.t); if (n % 5 === 0 || n === HAPPENINGS.length) G.knack.pop(`${n} of ${HAPPENINGS.length}`, n === HAPPENINGS.length ? 'That is everything that can happen to a bear. Until tomorrow' : 'Things that have happened to you'); G.save(); }
  };
  const h = hv = new Happen(H, HAPPENINGS); let t = 0; const up = h.update.bind(h); h.update = (dt, play) => { if (play && (t -= dt) < 0) { t = 6; if (!G.free) S.on && G.says.load('e' + Math.min(13, G.dayN())); } up(dt, play); };
  h.targets = add => { const q = h.prompt(); if (!q) return; const c = G.E.cam.position, a = q.p && Math.hypot(q.p.x - c.x, q.p.z - c.z) < 7 ? q.p : V(c.x - Math.sin(P.yaw) * 1.3, c.y - .1, c.z - Math.cos(P.yaw) * 1.3), far = q.p && Math.hypot(q.p.x - c.x, q.p.z - c.z) > 7 && !P.inside; if (far) return; add(a, 8, q.L.map(x => ({ l: x.l, t: x.t, f: x.f })), 3, .22); };
  h.jobs = () => { const q = h.job(); if (!q) return []; return [{ t: q.t, h: q.g ? q.g.L.map((x, i) => `${i ? '{alt}' : '{use}'}: ${x.l}`).join('. ') + '.' : 'Something is going on. Watch, or go a bit closer.', at: q.at, j: h.n % 2 ? 'Be polite. It is always worse if you are not polite.' : 'I would like it noted that I advised against all of this.' }]; };
  h.journal = esc => { const L = HAPPENINGS.filter(e => h.a.s[e.i]); return L.length ? `<h3>Things that have happened, ${L.length} of ${HAPPENINGS.length}</h3><ul class="know">${L.slice().reverse().map(e => `<li><b>${esc(e.t)}.</b> ${esc(e.j)}</li>`).join('')}</ul>` : ''; };
  return h;
}
