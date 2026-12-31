// When the new scenes play in your own game. Some belong to a night, in order, one after another; some belong to a place, the first time you find it.
// A scene waits until nothing is after you, plays, and puts you back exactly where you were. Produced by Jack Orville Rose Jr
const D2 = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), night = h => h > 20.4 || h < 4, eve = h => h > 17.4 && h < 21, morn = h => h > 6 && h < 10.5, day = h => h > 7 && h < 19;
const home = (G, r = 70) => D2(G.pl.pos, G.cabin.toW(0, 0, 0)) < r;
// the ones that go in order: [name, from which day, what time, anything else]. Only the next one can play
const LINE = [
  ['committee', 1, night], ['note', 2, morn, G => home(G, 60)], ['floor', 2, night, G => home(G, 40)], ['tree15', 3, day, G => home(G, 80) && !G.pl.inside], ['ransom', 4, morn, G => home(G, 60)], ['pan', 5, night, G => home(G, 60)], ['dogq', 6, night], ['static', 7, night, G => home(G, 60)],
  ['mother', 8, eve], ['nightbox', 9, night, G => home(G, 50)], ['dream', 11, night, G => G.pl.inside], ['rehearse', 13, eve]
];
// the ones that wait for you somewhere: [name, place, how near, anything else]
const SPOT = [
  ['handbook', 'truck', 14], ['bath', 'spring', 16], ['soup', 'radio', 13, G => (G.saga?.f?.station || 0) || G.dayN() > 2], ['shop', 'harrow', 26, G => day(G.cl.hour)], ['vicar', 'harrow', 40, G => G.shows.seen.shop && G.shows.seen.shop !== G.cl.day], ['down', 'tube', 15],
  ['rolfe', null, 0, G => (G.kin?.a?.r || 0) >= 1 && eve(G.cl.hour)], ['watch', null, 0, G => Math.floor(((G.cl.season % 4) + 4) % 4) === 3 && night(G.cl.hour) && home(G, 60)], ['camp', null, 0, G => night(G.cl.hour) && !home(G, 130) && !G.pl.inside && !!G.works?.under?.(G.pl.pos)], ['marjend', 'hollow', 70, G => G.kin?.a?.sd === G.cl.day && G.saga?.end === 'trade' && G.cl.hour > 18]
];
export const EVERY = ['roof', ...LINE.map(q => q[0]), ...SPOT.map(q => q[0])];
export class Shows {
  constructor(G) { this.G = G; G.shows = this; this.reset(); }
  reset(d) { this.seen = { ...(d || {}) }; this.cool = 40; this.t = 2; }
  pack() { return this.seen; }
  // nothing is after you, nothing is on the screen, and you are standing on something
  ok(calm) { const G = this.G, P = G.pl; if (G.mode !== 'play' || G.free || G.dead || G.sleeping || G.ui.cur || G.flash?.on || G.cave?.on || G.trip?.on || G.fright?.on || G.act || G.line || P.ride || P.climb || P.wd > .5 || G.placing) return false; const near = o => D2(o.pos, P.pos) < 32; return !G.animals.some(a => a.st === 'attack' && !a.dead && near(a)) && (calm || !G.folk.live().some(o => near(o) && !o.ghost)); }
  next() { const G = this.G, h = G.cl.hour, n = G.dayN(); for (const [id, p, r, f] of SPOT) { if (this.seen[id]) continue; const l = p && G.places.by[p]; if (p && (!l || D2(l.s, G.pl.pos) > r + (l.r || 0) * .3)) continue; if (!f || f(G)) return id; } const L = LINE.find(q => !this.seen[q[0]]); if (L && this.late !== n + (h > 12 ? .5 : 0) && n >= L[1] && L[2](h) && (!L[3] || L[3](G))) return L[0]; return null; }
  update(dt) { this.cool -= dt; if ((this.t -= dt) > 0) return; this.t = 1.2; if (this.cool > 0 || this.G.hap?.e || this.G.set?.scenes === 'off' || this.G.set?.scenes === false || !this.G.ui.cb?.scene) return; const id = this.next(); if (id && this.ok(id === 'marjend')) this.go(id); }
  go(id) { const G = this.G; this.seen[id] = G.cl.day || .5; this.cool = 200; if (LINE.some(q => q[0] === id)) this.late = G.dayN() + (G.cl.hour > 12 ? .5 : 0); G.ui.cb.scene(id); }
}
