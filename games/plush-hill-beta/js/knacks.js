// What the knack is good for in the Beta: neat jobs, swinging in time, gathering without stopping, food that is just right, Tick's tricks, and odd things on the end of a line.
// Written for this game. Produced by Jack Orville Rose Jr
import { Knack } from './knack.js';
import { clamp, lerp } from './util.js';
const R = Math.random;
export const QUIPS = { 3: 'Three in a row. Somebody has been practicing.', 5: 'You used to need a grown-up for this.', 8: 'The trees have stopped to watch.', 12: 'Your stuffing is humming. Is that new?', 16: 'I am only a label, and I am frightened.', 20: 'Nobody can keep this up. Nobody SHOULD keep this up.', 30: 'We are going to have to tell somebody.' };
export const MISS = ['Nearly', 'A bit of a fumble', 'Paws', 'You looked at it too hard', 'That was the dog’s fault'];
// what can be on the end of a fishing line that is not a fish: what you are told, and what you get
export const ODD = [
  ['A boot. There is a fish in it. The fish is wearing the boot. You put him back. It is a good boot. It is his.', { button: 2 }],
  ['A smaller fishing pole. There is a smaller hook on it. There is a tug on the line. You put it down, slowly, and you do not look at it.', { rope: 2 }],
  ['A bottle, with a note in it. The note says HOW IS THE FISHING. You look around the whole of the lake.', { water: 1 }],
  ['An alarm clock. It is still going. It is right.', { iron: 1 }],
  ['An umbrella. You put it up. A great deal of lake falls out of it.', { cloth: 1, wire: 1 }],
  ['A tin of fish. You have cut out the middle man.', { beans: 1 }],
  ['Your other sock. You have never once lost a sock up here. It has your name in it.', { cloth: 1 }],
  ['A rubber duck. It squeaks. Something under the water squeaks back, and it is much bigger.', { button: 3 }],
  ['A tea cup. It is on a saucer. The tea is hot. You say thank you. Bubbles come up.', { tea: 1 }],
  ['A doorknob. You turn it, without thinking. Out in the middle of the lake something opens.', { iron: 2 }],
  ['A photograph, quite wet. It is of a bear, fishing, on this bank, from behind. He is wearing what you are wearing.', { button: 1 }],
  ['A sign. It says NO FISHING. You look at the pole. You look at the sign. You put the sign back where it was.', { plank: 1 }]
];
const MORE = [
  ['You go through it all again. You had missed a bit.', { fiber: 3, stick: 2 }], ['Something small has been here since. It has tidied. It has left you a biscuit, with a bite out of it, for safety.', { bread: 1 }], ['There is a note where the thing was. IOU ONE THING. There is a button with it.', { button: 3 }], ['It is all just as you left it, except that it has been dusted.', { cloth: 1 }], ['You find the bit that you dropped the last time. You thank yourself.', { match: 4 }], ['Right at the back, where your paw does not want to go. Your paw goes.', { iron: 1, wire: 1 }],
  ['Somebody has put a tin there for you. It has a bow on. The bow is made out of fur.', { beans: 1 }], ['You get a strong feeling that you are being let find this.', { jerky: 2 }], ['There is a list. It says BEAR LIKES: BEANS, STRING, BEING LEFT ALONE. The last one has been crossed out.', { rope: 1, beans: 1 }], ['Nothing. Then you turn round, and it is behind you, on the floor, with a ribbon on it.', { bandage: 1, cloth: 1 }], ['A mitten. It waves. It is only the wind. There is no wind.', { cloth: 1, button: 1 }], ['Berries, in a very small bowl, with a very small spoon. It would be rude not to.', { berries: 4 }], ['You find the draft. You find what was stopping the draft. You put it back quickly. It says “thank you.”', { fiber: 4 }], ['There is another you-shaped gap in the dust, next to yours.', { resin: 2 }]
];
// name, what you say, what he does (pose, seconds, spin), and what everybody makes of it
export const TRICKS = [
  ['speak', 'Speak', { p: 'sit', t: 2, bark: 2 }, 'He says “woof.” He says it the way you say “good evening.”'],
  ['spin', 'Spin', { p: 'stand', t: 1.6, spin: 6.283 * 2 }, 'He goes around twice, and then he has to look at a tree for a bit.'],
  ['dead', 'Play dead', { p: 'sleep', t: 5, cold: 1 }, 'He lies down, and he stops. He is extremely good at it. He is so good at it that the crickets stop too. You say his name. You say it again, not in a trick voice. One eye opens. He was not aware that he was meant to come back.'],
  ['bow', 'Take a bow', { p: 'sniff', t: 1.8 }, 'He bows. He has clearly done this in front of people.'],
  ['ghost', 'Hide', { p: 'stand', t: 3.2, gone: 1 }, 'There is no dog there. There is nothing to hide behind. Then there is a dog there. You clap, because you do not know what else to do.'],
  ['back', 'Walk backward', { p: 'stand', t: 2.2, back: 1 }, 'He walks backward for six feet with his eyes on yours. Do not teach him that one. You have taught him that one.'],
  ['sing', 'Sing', { p: 'sit', t: 3.2, howl: 1 }, 'It is two notes, up and then down. You did not teach him the tune.'],
  ['who', 'Who is a good boy', { p: 'sit', t: 2.6, point: 1 }, 'He looks behind you. He looks at somebody behind you, about four feet tall, and he wags. You do not turn round. It is a very good trick.']
];
export const Knacks = {
  setupKnack() { const G = this; this.knack = new Knack({ snd: this.snd, quips: QUIPS, miss: MISS, win: n => { G.s.mood = clamp(G.s.mood + .6, 0, 100); G.s.energy = clamp(G.s.energy + .8, 0, 100); if (n > (G.flags.neat || 0)) G.flags.neat = n; } }); this.gc = 0; this.gT = 0; this.beat = 0; },
  tapAct() { const a = this.act; if (!a) return; if (this.knack.hit(1 - a.t / a.T)) { a.neat = 1; a.t = 0; } },
  finishAct(a) { if (!a.neat) return a.f(); this.lucky = this.xp2 = 1; try { a.f(); } finally { this.lucky = this.xp2 = 0; } },
  // picking things up without stopping: every fifth one is a lucky one
  chain(k, n, kind) { if (this.free || !['mat', 'food', 'raw'].includes(kind) || this.ui.cur) return 0; const t = performance.now() / 1000; this.gc = t - this.gT < 5.5 ? this.gc + 1 : 1; this.gT = t; const c = this.gc; if (c > 1) this.snd.tn?.(.10, 520 * 2 ** (Math.min(c, 15) / 12), 520 * 2 ** (Math.min(c, 15) / 12), .045, { rev: .2 }); if (c % 5 === 0) { this.knack.pop(`${c} without stopping`, c === 5 ? 'One extra, for keeping at it' : c === 10 ? 'You are a hoover with ears' : c === 20 ? 'There is going to be no forest left' : ''); return 1; } return 0; },
  // swinging in time: press again just as the last swing comes round
  swingT(kind, dur, hit) { const P = this.pl, t = performance.now() / 1000; if (P.an > 0) { if (P.an > .55 && P.anK === kind) this.nextS = [kind, dur, hit]; else { this.beat = 0; this.nextS = null; } return false; } const good = t - (this.sT || 0) < .28; this.beat = good || this.nextS === 1 ? Math.min(9, this.beat + 1) : 0; this.nextS = null; return this.go_(kind, dur, hit); },
  go_(kind, dur, hit) { const b = this.beat, big = b >= 3 && b % 3 === 0; this.big = big; const ok = this.pl.swing(kind, dur * (1 - Math.min(b, 5) * .035), () => { hit(); if (big) { this.pl.trauma = Math.max(this.pl.trauma, .42); this.snd.thud(); } this.big = false; }); if (ok && b > 1) this.knack.pop(big ? 'THWACK' : `In time ×${b}`, big && b === 3 ? 'Swing just as the last one comes round. Every third one counts double' : ''); return ok; },
  swingUp() { const P = this.pl; if (P.an > 0) { this.wasS = 1; return; } if (this.wasS) { this.wasS = 0; this.sT = performance.now() / 1000; const n = this.nextS; if (n && n !== 1) { this.nextS = null; this.beat = Math.min(9, this.beat + 1); if (this.go_(...n)) setTimeout(() => this.snd.whoosh(), 120); } } },
  // somebody has been here since you looked
  again(q, add) { const T = this.places.took, t = Math.max(T[q.key] ?? 0, T[q.key + '~'] ?? 0); if (q.un || !q.give || this.cl.day - t < 4 || this.free) return; add(q.w, 2.9, [{ l: 'Have another look', t: 1.3, f: () => { T[q.key + '~'] = this.cl.day; const i = this.flags.more = ((this.flags.more ?? (R() * MORE.length | 0)) + 1) % MORE.length, [t2, g] = MORE[i]; for (const k in g) this.give(k, g[k]); this.pl.reach(.8); this.snd.pick(); this.note(t2, 'good'); } }], 1.3, .02); },
  odd() { const F = this.flags, L = ODD.map((_, i) => i).filter(i => !(F.odd || '').includes(String.fromCharCode(97 + i))); if (!L.length) { this.note('Weed. It is a very long piece. It keeps on coming, and then there is a tug, and it stops.', ''); this.give('fiber', 3); return; } const i = L[R() * L.length | 0], [t, g] = ODD[i]; F.odd = (F.odd || '') + String.fromCharCode(97 + i); this.ui.story('Not a fish', t); this.snd.splash(.7); this.snd.note(); for (const k in g) this.give(k, g[k]); this.s.mood = clamp(this.s.mood + 5, 0, 100); this.happened?.('Caught something that was not a fish'); },
  // ------------------------------------------------------------- Tick, who turns out to know all of these
  trickPrompt() { const F = this.flags, tk = this.tick; if (tk.down || tk.hurtV > 20 || tk.food < 8) return null; const n = F.tricks || 0, warm = (this.trk ||= 0) > U_() - 14; if (!warm) return null; const i = this.tN = (this.tN ?? 0) % Math.min(TRICKS.length, n + 1), T = TRICKS[i], nw = i >= n; if (nw && n >= TRICKS.length) return null; return nw ? { l: this.dogFood() ? `Teach Tick: ${T[1].toLowerCase()} (1 treat)` : `Teach Tick: ${T[1].toLowerCase()}. You need a treat`, no: !this.dogFood(), t: 1.2, f: () => this.teach(i) } : { l: `“${T[1]}${T[0] === 'who' ? '?' : '!'}”`, f: () => { this.doTrick(i); this.tN = i + 1; } }; },
  teach(i) { const tk = this.tick, F = this.flags, k = this.dogFood(); if (!k) return; this.take(k); tk.food = clamp(tk.food + 12, 0, 100); this.trk = U_(); if (!this.lucky && R() > .45 + tk.bond / 180) { this.note(['He gives you a paw. That is not what you asked for. You take it anyway.', 'He watches the treat. He has never watched anything like that.', 'He sits. He is sorry. He thought that was the one.', 'He does it perfectly, while you are getting the treat out.'][R() * 4 | 0]); tk.petT = 2; return; } F.tricks = Math.max(F.tricks || 0, i + 1); this.doTrick(i, 1); this.tN = 0; this.note(`Tick has learned: ${TRICKS[i][1].toLowerCase()}. ${F.tricks} of ${TRICKS.length}. You get the feeling that he knew it already, and was waiting to be asked.`, 'good'); this.snd.note(); if (F.tricks === TRICKS.length) this.happened?.('Taught Tick everything he already knew'); },
  doTrick(i, first) { const T = TRICKS[i], tk = this.tick, o = T[2]; tk.tr_ = { ...o, T: o.t, k: T[0], y0: tk.yaw }; tk.petT = 0; tk.bond = clamp(tk.bond + 1.5, 0, 100); this.trk = U_(); const p = this.pan(tk.pos); if (o.bark) this.snd.bark(o.bark, p); if (o.howl) { this.snd.tn(.5, 660, 880, .10, { a: .05, rev: 1.2, pan: p }); this.snd.tn(.7, 880, 660, .10, { at: .6, a: .05, rev: 1.2, pan: p }); } if (o.point) this.snd.whisper?.(-p, .4); const h = this.cl.day * 24 + this.cl.hour; if (h > (this.trH || -9) + .5) { this.trH = h; this.s.mood = clamp(this.s.mood + 8, 0, 100); } if (first || R() < .5) setTimeout(() => { if (this.mode === 'play' && !this.dead) this.note(T[3]); }, o.t * 700); }
};
const U_ = () => performance.now() / 1000;
// called by Tick himself, once a frame, while he is showing off
export function showOff(t, dt, P) { const o = t.tr_; o.t -= dt; t.want = 0; const k = 1 - o.t / o.T; if (o.spin) t.yaw = o.y0 + o.spin * k; if (o.back) { t.pos.x -= Math.sin(t.yaw) * dt * .9; t.pos.z -= Math.cos(t.yaw) * dt * .9; } if (o.gone) t.q.obj.visible = k < .12 || k > .88; if (o.t <= 0) { t.tr_ = null; t.q.obj.visible = true; } t.look_ = o.point ? { x: P.x * 2 - t.pos.x, y: P.y + 1.1, z: P.z * 2 - t.pos.z } : o.cold ? null : { x: P.x, y: P.y + 1.6, z: P.z }; return o.p; }
void lerp;
