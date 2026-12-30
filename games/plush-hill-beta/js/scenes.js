// Twenty-three short scenes. Each one is acted, filmed and spoken like the story film, and each one turns up in two places:
// in the game, on the day or at the spot where it belongs, and in the film, between the chapters it belongs to.
// The words, the staging and the jokes were written for this game. Produced by Jack Orville Rose Jr
import { S as W } from './stage.js';
import { props as P } from './kin.js';

import { mat4 as k0 } from './util.js';
const PI = Math.PI, LOT = [118, 64, .5], BARN = [150, -40, 2.2], FIELD = [96, 92, .2], FIRE = [84, 58, 1.0];
// where each one goes in the film: [chapter, before which shot]
export const PLACE = { roof: [1, 0], note: [1, 3], tree15: [2, 3], handbook: [2, 1], committee: [3, 1], floor: [3, 2], pan: [3, 4], ransom: [3, 5], dogq: [4, 1], static: [5, 1], soup: [5, 3], shop: [6, 2], vicar: [6, 3], down: [7, 1], nightbox: [8, 0], bath: [9, 0], mother: [10, 0], rehearse: [9, 0], dream: [10, 1], watch: [11, 0], rolfe: [12, 0], marjend: [13, 6], camp: [4, 0] };

export function scenes(D) {
  const G = D.G, S = G.snd, C = {}, X = (id, n, shots) => { C[id] = { id, n, shots }; }, wait = (s, f) => setTimeout(() => { if (D.on) try { f(); } catch (e) { } }, s * 1000);
  const knock = (n = 3, v = .9) => () => S.knock(n, .2, v), thud = () => S.thud(), clang = () => { S.tn(1.1, 620, 600, .30, { type: 'triangle', rev: 1 }); S.tn(.7, 1480, 1460, .16, { rev: 1 }); S.nz(.05, 'bandpass', 2400, 1200, 2, .4); };
  const lantern = (k = 'hero') => D.act[k].hold(P.lantern(G), { up: .20, z: .02 }), cushion = () => { const k = P.kit(G, 4), q = G.cabin.mt.wool; k.put(q, W.pillow([.52, .20, .16]), k0(0, .05, 0)); return P.done(k); }, all = (ks, w) => { for (const k of ks) if (D.act[k]?.on) D.pose(k, w); };

  // ================================================================ before any of it
  X('roof', 'Marjorie', [
    { at: LOT, clear: [0, -6, 0, 24, 11], s: 1.2, h: 19.35, wx: 'fair', mu: 'theme', mv: .6, lead: 1.4, warm: 8, cast: { marj: [0, .42, .5], hero: [-.85, 2.72, PI, { reach: .4 }, { lift: 1.55 }] },
      start: d => { d.prop(W.house(G), 0, 0, 0); d.lad = d.prop(W.ladder(G, 4.0), -.85, 0, 3.15); d.lad.rotation.x = -.10; d.look('hero', 'marj'); d.look('marj', [8, 3.6, 16]); },
      say: ['Before any of this, he had a wife. Her name was Marjorie. She was a giraffe.', 'They had a very small house. She had most of the downstairs, and she had the view.'],
      cam: { 0: { a: [9.4, 1.2, 14.0], b: [6.6, 1.9, 10.2], l: [0, 2.0, 1], m: [0, 2.8, 1], f: [50, 42], dof: .1 }, 1: { a: [4.6, 4.2, 6.6], b: [3.6, 4.1, 5.4], l: ['marj', .9], f: [40, 34], dof: .2 } } },
    { at: LOT, clear: [0, -6, 0, 24, 11], s: 1.2, h: 19.45, wx: 'fair', cast: { marj: [0, .42, -.15, { bend: .30 }], hero: [-.85, 2.72, PI - .35, { reach: .3 }, { lift: 1.95 }] },
      start: d => { d.prop(W.house(G), 0, 0, 0); d.lad = d.prop(W.ladder(G, 4.0), -.85, 0, 3.15); d.lad.rotation.x = -.10; d.look('hero', 'marj'); d.look('marj', 'hero'); },
      say: [['gw', 'You’ve shrunk.'], ['h', 'You say that every year.'], ['gw', 'I measure, darling.'], ['n', 'Every anniversary, he bought her a longer ladder. They never once saw eye to eye. They were very happy.', { p: .3 }]],
      do: { 3: d => { d.pose('marj', { bend: .44 }); } },
      cam: { 0: { a: [1.7, 3.35, 3.7], b: [1.55, 3.35, 3.5], l: ['marj', .85], f: [46, 40], dof: .3 }, 1: { a: [1.0, 3.35, 1.35], l: ['hero', .86], f: [44, 38], dof: .35 }, 2: { a: [1.4, 3.3, 3.4], l: ['marj', .85], f: [38, 33], dof: .3 }, 3: { a: [4.4, 3.2, 5.4], b: [6.4, 3.8, 8.4], l: [-.3, 3.1, 1.6], f: [40, 46], dof: .1 } } },
    { at: 'set', set: 'home', cast: { marj: [.05, 1.0, .5], hero: [1.02, .78, PI / 2 + .1, { sit: 1 }, { lift: .30 }], 'dog/1': [-.55, 2.2, 1.4, { pose: 'sit', wag: .4 }] }, start: d => { d.prop(W.hole(G), .30, 2.376, 1.50); d.look('hero', [.35, 2.3, 1.5]); d.prop(W.tin(G, 'SALT'), 1.72, .76, .72); },
      say: [['h', 'Could you pass the salt?'], ['gw', 'It’s raining up here.', { p: .4, f: () => S.nz(5, 'highpass', 1600, 1500, .4, .09, { a: 1 }) }], ['n', 'In the evenings they used to talk for hours. He did not always catch all of it. He had most of his conversations with a knee. It was a very good listener.', { p: .3 }]],
      cam: { 0: { a: [-1.9, 1.75, 3.0], b: [-1.75, 1.6, 2.8], l: [.55, 1.05, 1.0], f: [66, 60], dof: 0 }, 1: { a: [2.1, 1.0, 2.8], b: [2.0, 1.1, 2.6], l: [.25, 1.9, 1.3], f: [58, 54], dof: .1 }, 2: { a: [-.35, .8, .35], b: [-.45, .95, .15], l: ['hero', .8], f: [54, 46], dof: .3 } } },
    { at: 'set', set: 'home', cast: { hero: [1.1, .4, .4] }, start: d => { d.ph = d.prop(W.photo(G), -.35, 1.35, -2.24); }, tail: 1.2,
      say: ['This is the wedding photograph. That is her. That is most of her.'],
      cam: { 0: { a: [.15, 1.45, -.9], b: [-.28, 1.37, -1.45], l: [-.35, 1.34, -2.2], f: [40, 32], dof: .4 } } }
  ]);

  // ================================================================ after the office has sent everybody home
  X('note', 'The Note', [
    { at: 'set', set: 'home', mu: 'sad', mv: .35, cast: { hero: [.35, 1.0, .3], 'dog/1': [1.0, 1.7, -2.4, { pose: 'sit' }] }, start: d => { d.prop(W.hole(G), .30, 2.376, 1.50); d.look('hero', [.30, 2.4, 1.5]); d.look('dog/1', [.30, 2.4, 1.5]); d.prop(W.tin(G, 'RAIN'), .30, 0, 1.5); },
      say: ['When they said two weeks, Marjorie went to her mother’s. Her mother has a barn. It seemed only sensible. It was only for two weeks.', 'She left him a note. She put it on top of the wardrobe, where he would be sure to see it.'],
      run: (d, t) => { if (Math.floor(t / 1.7) !== d.did.dr) { d.did.dr = Math.floor(t / 1.7); S.tn(.09, 1500, 700, .05, { rev: 1 }); } },
      cam: { 0: { a: [-1.7, .7, 2.9], b: [-1.5, .9, 2.6], l: [.35, 1.3, 1.1], m: [.35, 1.7, 1.2], f: [62, 56], dof: .1 }, 1: { a: [1.7, 1.2, 2.6], b: [1.5, 1.25, 2.3], l: ['hero', .86], f: [44, 36], dof: .4 } } },
    { at: 'set', set: 'home', cast: { hero: [-.25, -.2, 2.6, { hunch: 1 }], 'dog/1': [.7, .2, 3.4, { pose: 'sit' }] }, start: d => { d.look('hero', [-1.2, .1, -1.0]); }, tail: .4,
      say: ['He has looked under the bed. He has looked behind the stove. He has looked everywhere that he can reach, which is the lower third of the house.', ['h', 'Marjorie?']], do: { 1: d => { d.pose('hero', {}); d.face('hero', [2, 2]); d.look('hero', [1.5, 1.2, 2.5]); } },
      cam: { 0: { a: [-1.9, .35, 1.5], b: [-1.7, .45, 1.3], l: ['hero', .6], f: [56, 50], dof: .2 }, 1: { a: [1.9, 1.5, 2.4], l: ['hero', .85], f: [40, 36], dof: .3 } } },
    { at: 'set', set: 'home', cast: { hero: [.1, 1.1, 2.5] }, start: d => { d.wr = d.prop(W.wardrobe(G), 1.75, 0, -1.95); d.look('hero', [-1, .3, -1]); }, tail: 1.3, say: ['It is still up there. It is mostly about the bins.'],
      cam: { 0: { a: [2.15, 2.27, -2.2], b: [2.05, 2.30, -2.24], l: [1.5, 1.98, -1.55], m: [.4, 1.1, .8], f: [62, 58], dof: .25, hand: .5 } } }
  ]);

  // ================================================================ in the glove box of the truck
  X('handbook', 'So, You Have Been Withdrawn', [
    { at: 'set', set: 'cubicle', des: .9, mu: 'march', mv: .4, k: 1, cast: { boss: [-.2, 5.2, 0], cub: [-1.15, 5.5, .2] }, warm: 6, start: d => { d.big('SO, YOU HAVE BEEN WITHDRAWN', 'A film for toys\nHarrow Stuffing & Novelty, 1931'); d.look('boss', [0, 1.5, 9]); d.look('cub', 'boss'); }, lead: 2.6,
      say: [['j', 'Hello! If you are watching this, you have been withdrawn.', { f: d => d.big(null) }], ['j', 'You may notice some stitching. You may notice some feelings. Both of these are out of warranty.'], ['j', 'Step one. Do not be frightened. Step two. Frightened is fine. Step three. Kindly lie down in the box.'], ['j', 'And please, do not eat the other toys. We have had letters.']],
      do: { 1: d => d.look('cub', [0, 1.2, 9]), 2: d => { d.pose('boss', { raise: .5 }); }, 3: d => { d.pose('boss', {}); d.look('boss', [0, 1.6, 9]); d.go('cub', -4.2, 5.6, .9); } },
      cam: { 0: { a: [-.6, 1.30, 8.25], b: [-.6, 1.30, 8.1], l: [-.6, 1.08, 5.3], f: [48, 46], dof: .1, hand: .15 }, 2: { a: [-.05, 1.45, 7.1], b: [-.10, 1.45, 6.9], l: ['boss', .85], f: [40, 36], dof: .3, hand: .15 }, 3: { a: [-.6, 1.30, 8.25], l: [-.6, 1.08, 5.3], f: [48], dof: .1, hand: .15 } } },
    { at: 'truck', s: 1.3, h: 17.4, wx: 'fair', cast: { hero: [2.3, 3.0, .7, { raise: .55 }], 'dog/1': [1.3, 3.5, .8, { pose: 'sit', wag: .3 }] }, start: d => { d.look('hero', [6, 3.6, 9]); d.look('dog/1', 'hero'); }, tail: .9,
      say: ['He found the reel in the glove box of the truck. There was no projector. So he held it up to the sun, a bit at a time, and did all of the voices himself.', ['h', 'Hello. If you are watching this…', { p: .2 }]],
      cam: { 0: { a: [4.7, 1.0, 6.2], b: [4.2, 1.15, 5.6], l: ['hero', .8], f: [46, 40], dof: .25 } } }
  ]);

  // ================================================================ counting
  const treeCast = { hero: [-3.4, -8.2, PI, { raise: 0 }], 'dog/1': [-2.2, -7.8, PI + .2, { pose: 'sit', wag: .2 }], orrin: [-3.0, -13.4, .05, { snag: 1 }] };
  X('tree15', 'The Fifteenth Tree', [
    { at: 'yard', s: 1.6, h: 17.6, wx: 'fair', mu: 'creep', mv: .3, cast: treeCast, start: d => { d.look('hero', [-6, 1.6, -14]); }, clear: [-3, -7, -3, -13, 1.2],
      say: ['There are fourteen trees behind the woodpile. He had counted them twice.', ['h', 'Twelve. Thirteen. Fourteen.'], ['h', 'Fifteen.', { p: .7 }]],
      do: { 1: d => d.look('hero', [-5, 1.7, -14]), 's5.2': d => d.look('hero', [-4, 1.7, -14]), 2: d => d.look('hero', 'orrin') },
      cam: { 0: { a: [-.6, 1.5, -5.0], b: [-1.2, 1.5, -5.6], l: [-3.4, 1.4, -11], f: [52, 48], dof: .1 }, 2: { a: ['hero', .9, .85, .35, -1.3], l: ['orrin', .7], f: [40, 28], dof: .15 } } },
    { at: 'yard', s: 1.6, h: 17.7, wx: 'fair', cast: { ...treeCast, hero: [-3.0, -11.9, PI] }, start: d => { d.look('hero', 'orrin'); d.look('orrin', [4, 2.4, -6]); }, shine: .3, clear: [-3, -7, -3, -13, 1.2], tail: .6,
      say: [['o', 'Rustle.', { p: .5 }], ['h', 'Did that tree just say rustle?', { p: .5 }], ['o', 'No.'], ['n', 'He chose a different tree.', { p: .5 }]],
      do: { 1: d => { }, 2: d => d.look('orrin', 'hero'), 3: d => { d.go('hero', -7, -9.5, 1.3); d.look('hero', null); d.look('orrin', 'hero'); } },
      cam: { 0: { a: [-1.4, 1.9, -11.3], b: [-1.6, 1.95, -11.6], l: ['orrin', .88], f: [38, 32], dof: .3 }, 1: { a: [-4.6, 1.5, -12.9], l: ['hero', .84], f: [38, 34], dof: .3 }, 2: { a: [-1.5, 1.95, -11.5], l: ['orrin', .9], f: [28, 24], dof: .4 }, 3: { a: [.3, 1.5, -8.6], b: [.6, 1.6, -8.0], l: [-3.4, 1.6, -11.4], f: [46, 50], dof: .1 } } }
  ]);

  // ================================================================ the first night
  const RING = { orrin: [0, -2.2, 0], ada: [-1.6, -1.7, .7], stilt: [1.7, -1.8, -.7], pet: [-1.9, .5, 1.8], tam: [-1.3, 1.5, 2.4], button: [1.4, 1.5, -2.5], also: [2.0, .6, -1.9], wick: [2.7, 1.9, -2.2, { peek: 1 }], dunk: [3.0, -.6, -1.5] };
  X('committee', 'The Committee', [
    { nv: 1, at: FIRE, s: 2.3, h: 21.2, wx: 'clear', mu: 'creep', mv: .5, cast: RING, shine: .5, clear: [-6, 6, 2, -2, 5], start: d => { d.prop(W.stump(G, .55), 0, 0, 0); d.prop(P.lantern(G), .10, .56, 0); d.gv = d.act.orrin.hold(W.gavel(G), { z: .02 }); for (const k of Object.keys(RING)) d.look(k, [0, 1.2, 0]); }, lamp: [[0, 1.0, 0], 5, 0xffbe82, .2],
      say: ['On the first night, there was a meeting about him.', ['o', 'Order. Order. Item one. The bear.', { f: knock(2, .5) }], ['p', 'I LIKE HIM.'], ['o', 'It is not a vote yet, Pet.'], ['p', 'I’M VOTING EARLY.']],
      do: { 1: d => { d.look('orrin', 'pet'); }, 2: d => { d.pose('pet', { raise: 1 }); for (const k of ['orrin', 'ada', 'tam']) d.look(k, 'pet'); } },
      cam: { 0: { a: [-7.5, 1.6, 6.4], b: [-5.2, 1.4, 4.6], l: [0, 1.0, -.6], f: [46, 42], dof: .1 }, 1: { a: [.9, 1.5, 2.4], b: [.75, 1.5, 2.1], l: ['orrin', .88], f: [42, 38], dof: .3 }, 2: { a: [.5, 1.0, .9], l: ['pet', .8], f: [40, 34], dof: .3 }, 3: { a: [.8, 1.5, 2.2], l: ['orrin', .88], f: [38], dof: .3 }, 4: { a: [.3, 1.0, .8], l: ['pet', .82], f: [30, 26], dof: .3 } } },
    { at: FIRE, s: 2.3, h: 21.3, wx: 'clear', cast: RING, shine: .5, clear: [-6, 6, 2, -2, 5], start: d => { d.prop(W.stump(G, .55), 0, 0, 0); d.prop(P.lantern(G), .10, .56, 0); d.act.orrin.hold(W.gavel(G), { z: .02 }); for (const k of Object.keys(RING)) d.look(k, 'tam'); }, lamp: [[0, 1.0, 0], 5, 0xffbe82, .2], tail: .8,
      say: [['t', 'Did we try knocking?'], ['p', 'WE TRIED KNOCKING. HE WAS IN. HE JUST SAT THERE AND GOT BIGGER EYES.'], ['d', 'Soap.'], ['o', 'Thank you, Dunk. Soap is noted. All those in favour of frightening him gently?'], ['n', 'The motion was carried. So, shortly afterwards, was the woodpile.', { p: .7 }]],
      do: { 1: d => all(Object.keys(RING), {}), 2: d => { for (const k of Object.keys(RING)) d.look(k, 'dunk'); }, 3: d => { for (const k of Object.keys(RING)) d.look(k, 'orrin'); }, 's16.4': d => all(Object.keys(RING), { raise: 1 }), 4: d => all(Object.keys(RING), { raise: 1 }) },
      cam: { 0: { a: [.4, 1.1, 0], l: ['tam', .8], f: [40, 36], dof: .3 }, 1: { a: [.2, 1.0, 1.7], l: ['pet', .8], f: [38, 32], dof: .3 }, 2: { a: [.4, 1.4, .3], l: ['dunk', .85], f: [44, 40], dof: .3 }, 3: { a: [.8, 1.5, 2.4], b: [2.2, 2.6, 5.2], l: [0, 1.4, -1.2], f: [40, 48], dof: .1 }, 4: { orb: [7.2, 8.4, 3.0, 4.2, .6, 1.2], o: [0, 0, 0], l: [0, 1.0, 0], f: [44, 44], dof: 0 } } }
  ]);

  // ================================================================ the second night
  X('floor', 'Three Nobodies', [
    { at: 'in', s: 2.31, h: 23.1, wx: 'clear', mu: 'creep', mv: .55, cast: { hero: [.35, .30, -.9, { hunch: .4 }], 'dog/1': [-.75, .95, 2.2, { pose: 'sit' }] }, start: d => { d.act.hero.hold(W.pan(G), { z: .02, rx: -.4 }); d.look('hero', [.1, 0, -.4]); d.look('dog/1', [.1, 0, -.4]); }, lamp: [[-1.0, 1.5, .4], 1.7, 0xffb070, 0],
      say: ['On the second night, there was somebody under the floor.', ['h', 'Who’s there?', { p: .4 }], ['p', 'NOBODY.', { p: .5 }], ['h', 'How many of you?', { p: .5 }], ['p', 'THREE NOBODIES.', { p: 1.0 }]],
      do: { 's1.4': knock(2, .5), 3: d => d.pose('hero', { hunch: .8 }) },
      cam: { 0: { a: [-1.15, 1.7, -1.1], b: [-1.0, 1.55, -.9], l: [.2, .75, .3], f: [58, 52], dof: .2 }, 1: { a: [-.15, .28, -.85], b: [-.10, .28, -.75], l: ['hero', .82], f: [62, 58], dof: .3, low: .1 }, 2: { a: [-1.0, 1.35, -.95], b: [-.8, 1.1, -.8], l: [.08, .02, -.25], f: [46, 38], dof: .2 }, 3: { a: [-.15, .28, -.85], l: ['hero', .82], f: [56, 50], dof: .3, low: .1 }, 4: { a: [-.85, 1.05, -.85], b: [-.62, .80, -.70], l: [.08, .02, -.25], f: [42, 34], dof: .2 } } },
    { nv: 1, at: 'yard', s: 2.31, h: 23.2, wx: 'clear', cast: { pet: [2.35, -.9, -PI / 2, { hunch: .7 }], tam: [2.55, -.1, -PI / 2 - .2, { hunch: .6 }], wick: [2.75, .75, -PI / 2 - .4, { hunch: .6 }] }, shine: .7, start: d => { for (const k of ['pet', 'tam', 'wick']) d.look(k, [1.3, .3, -.2]); }, tail: .6,
      say: [['h', 'What do you want?'], ['p', 'YOU’VE GONE FLAT. AT THE SAD PART.'], ['n', 'He stood on the loose board until morning. Underneath him, they had a lovely early night.', { p: .6 }]],
      do: { 1: d => d.look('pet', 'tam'), 's5.4': d => { d.pose('tam', { sit: 1 }); d.pose('wick', { sit: 1 }); d.look('wick', 'tam'); } },
      cam: { 0: { a: [5.4, .9, 1.6], b: [4.7, .8, 1.0], l: [2.4, .6, -.2], f: [42, 36], dof: .3 }, 2: { a: [4.4, .8, -1.6], b: [5.2, 1.1, -2.2], l: [2.5, .55, -.1], f: [40, 46], dof: .2 } } }
  ]);

  // ================================================================ Aunt Ada lets herself in
  X('pan', 'Elbows', [
    { at: 'in', s: 2.34, h: 2.6, wx: 'clear', mu: 'creep', mv: .4, door: 1, cast: { hero: [.42, .42, -2.2, { sit: 1 }], ada: [-.80, 1.15, 2.0, { hunch: .8 }] }, start: d => { d.act.hero.tilt = .22; d.look('hero', [-.2, .1, -1]); d.look('ada', 'hero'); }, lamp: [[-1.0, 1.4, -.6], 1.2, 0xff9a58, 0],
      say: ['On the Thursday, Aunt Ada let herself in to do his elbow.', 'She has a key. Everybody has a key. There is not a lock. There was a meeting about the key all the same.', ['ad', 'Hold still, love. You’re coming out all over.', { p: .3 }]],
      do: { 1: d => d.go('ada', -.30, .72, .5), 2: d => { d.pose('ada', { hunch: 1, reach: .8 }); } },
      cam: { 0: { a: [-1.0, 1.35, -1.15], b: [-.8, 1.3, -1.05], l: [-.25, 1.1, .8], f: [64, 58], dof: .15 }, 1: { a: [1.1, 1.55, -1.1], b: [.95, 1.45, -.95], l: [-.05, .9, .5], f: [60, 54], dof: .15 }, 2: { a: [-.45, 1.05, -.75], b: [-.30, 1.02, -.62], l: ['hero', .70], f: [48, 42], dof: .4 } } },
    { at: 'in', s: 2.34, h: 2.7, wx: 'clear', door: 1, cast: { hero: [.42, .42, -2.2, { sit: 1 }], ada: [-.30, .72, 2.0, { hunch: 1, reach: .8 }] }, start: d => { d.pn = d.act.hero.hold(W.pan(G), { z: .02, rx: -.3 }); d.look('hero', 'ada'); d.look('ada', 'hero'); }, lamp: [[-1.0, 1.4, -.6], 1.2, 0xff9a58, 0], lead: .7,
      say: [['h', 'Aaaaah!', { f: d => { d.pose('hero', { raise: 1 }); d.jolt = .5; } }], ['ad', 'Oh.', { p: .55, f: d => { } }], ['ad', 'That’s a good pan.', { p: .5 }], ['n', 'She finished the elbow lying down.', { p: .9 }]],
      do: { 's1.75': d => { clang(); d.jolt = .9; d.pose('hero', { reach: 1 }); }, 3: d => { d.act.ada.lift = -.55; d.pose('ada', { sit: 1, hunch: 1 }); d.pose('hero', {}); thud(); } },
      cam: { 0: { a: [-.35, 1.15, -.75], l: ['hero', .78], f: [54, 46], dof: .3 }, 1: { a: [.55, 1.45, -.75], b: [.5, 1.45, -.65], l: ['ada', .88], f: [48, 40], dof: .35 }, 3: { a: [-1.0, 1.75, -1.15], b: [-1.05, 1.85, -1.2], l: [.05, .45, .5], f: [58, 62], dof: .1 } } }
  ]);

  // ================================================================ a note about some beans
  X('ransom', 'The Beans Have Been Taken', [
    { at: 'yard', s: 2.36, h: 7.6, wx: 'fair', mu: 'march', mv: .35, cast: { hero: [-.80, 3.9, PI - .25] }, start: d => { d.nt = d.prop(W.sign(G, ['WE HAVE YOUR BEANS.', 'LEAVE MORE BEANS.'], .40, .24, '#f4ecd6', '#23405a', 0), -.93, 1.28, 1.86); d.look('hero', [-.93, 1.28, 1.6]); },
      say: ['On the Tuesday, the beans were kidnapped.', ['n', '“We have your beans,” it said. “Leave more beans.”', { p: .2 }], ['h', 'That isn’t how it works.', { p: .3 }], ['p', 'WE KNOW HOW IT WORKS. WE’VE GOT THE BEANS.', { p: .4 }]], do: { 3: d => { d.look('hero', [6, 1, 8]); d.face('hero', [6, 8]); } },
      cam: { 3: { a: [1.3, 1.25, 6.0], b: [1.2, 1.25, 5.8], l: ['hero', .84], f: [40, 36], dof: .3 }, 0: { a: ['hero', .95, .7, .15, -1.1], b: ['hero', .95, .5, .12, -.9], l: [-.93, 1.28, 1.86], f: [46, 40], dof: .3 }, 1: { a: [-.86, 1.32, 2.75], b: [-.90, 1.30, 2.42], l: [-.93, 1.28, 1.86], f: [34, 30], dof: .2 }, 2: { a: [-1.9, 1.35, 2.3], l: ['hero', .86], f: [40, 36], dof: .35 } } },
    { at: 'yard', s: 2.36, h: 7.7, wx: 'fair', cast: { pet: [-4.2, 13.0, 1.4], tam: [-4.9, 13.7, 1.8, { sit: 1 }] }, start: d => { d.t1 = d.act.pet.hold(W.tin(G), { up: .03, z: .03 }); d.look('pet', [0, 1, 4]); d.look('tam', 'pet'); for (let i = 0; i < 5; i++) d.prop(W.tin(G), -5.4 + (i % 3) * .16, .02, 13.2 + (i > 2 ? .2 : 0), i); }, tail: .7,
      say: [['t', 'Pet. I’ve eaten the hostage.', { p: .3 }], ['p', 'HOW MUCH OF HIM?', { p: .5 }], ['n', 'There was a funeral. It was very well attended. There was gravy.', { p: .7 }]],
      do: { 1: d => { d.look('pet', 'tam'); d.face('pet', 'tam'); d.look('tam', [-6, 0, 12]); } },
      cam: { 0: { a: [-3.0, .85, 15.4], b: [-3.2, .8, 15.1], l: ['tam', .75], f: [42, 38], dof: .3 }, 1: { a: [-5.6, .9, 14.7], l: ['pet', .8], f: [38, 32], dof: .3 }, 2: { a: [-2.4, 1.4, 16.2], b: [-1.8, 1.7, 17.0], l: [-4.6, .5, 13.4], f: [42, 46], dof: .1 } } }
  ]);

  // ================================================================ a long night at the tent
  X('camp', 'A Night Out', [
    { at: [84, 58, 1.0], clear: [-3, 6, 0, -4, 5], s: 2.2, h: 20.1, wx: 'clear', mu: 'theme', mv: .4, cast: { hero: [-.95, .7, 1.2, { sit: 1 }], 'dog/1': [-1.6, 1.4, 1.2, { pose: 'lie', wag: .2 }] }, start: d => { d.tn = d.prop(W.tent(G), 0, 0, -1.7); d.fr = d.prop(W.campfire(G), .55, 0, 1.2); d.look('hero', [.55, .4, 1.2]); }, lamp: [[.55, .45, 1.2], 7, 0xff9a4a, .15], shine: .2,
      say: ['He slept out for the first time a mile from the cabin. He put the tent up in the dark. It took four hours, and it is not certain that it was a tent.', ['h', 'Lovely.', { p: .3 }], ['n', 'It is important to camp well away from anything that might be interested in you.', { p: .4 }]],
      cam: { 0: { a: [4.6, 1.3, 5.2], b: [3.7, 1.1, 4.2], l: [-.2, .7, -.2], f: [48, 44], dof: .1 }, 1: { a: [1.0, .95, 2.9], b: [.85, .95, 2.7], l: [-1.15, .75, .9], f: [44, 38], dof: .3 } } },
    { nv: 1, at: [84, 58, 1.0], clear: [-3, 6, 0, -4, 5], s: 2.2, h: 23.5, wx: 'clear', cast: { orrin: [-2.6, -2.4, 1.0, { snag: 1 }], ada: [2.7, -2.5, -1.0, { snag: 1 }], stilt: [0, -4.4, 0, { snag: 1 }], pet: [-1.9, 1.6, 2.2, { sit: 1 }], tam: [-1.2, 2.3, 2.6, { sit: 1 }], dunk: [3.1, 1.2, -1.8, { sit: 1 }] }, start: d => { d.tn = d.prop(W.tent(G), 0, 0, -1.7); d.fr = d.prop(W.campfire(G), .55, 0, 1.2); for (const k of ['pet', 'tam', 'dunk']) d.look(k, [.55, .5, 1.2]); for (const k of ['orrin', 'ada', 'stilt']) d.look(k, [0, .6, -1.7]); }, shine: .8, lamp: [[.55, .45, 1.2], 4, 0xff9a4a, .15], tail: .7,
      say: ['He had camped in the middle of them.', ['t', 'He’s snoring.', { p: .3 }], ['o', 'Shh. It is the best thing on.', { p: .3 }]], do: { 1: d => d.look('tam', 'pet'), 2: d => { d.look('orrin', 'tam'); } },
      cam: { 0: { a: [5.8, 2.2, 6.8], b: [6.8, 3.0, 8.2], l: [0, 1.1, -1.2], f: [46, 52], dof: 0 }, 1: { a: [.2, .8, .4], l: ['tam', .78], f: [40, 36], dof: .3 }, 2: { a: [-.6, 1.6, .5], b: [-.8, 1.65, .2], l: ['orrin', .9], f: [38, 32], dof: .3 } } }
  ]);

  // ================================================================ an interview
  X('dogq', 'Interrogation of a Dog', [
    { at: FIRE, s: 2.35, h: 22.0, wx: 'clear', mu: 'march', mv: .3, cast: { 'dog/1': [.2, .4, 2.9, { pose: 'sit', wag: .15 }], pet: [-.35, -1.15, .3, {}, { lift: .5 }], tam: [1.1, -1.3, -.4] }, clear: [3, 5, 0, -2, 4], start: d => { d.prop(W.stump(G, .5, .24), -.35, 0, -1.15); d.prop(P.lantern(G), .15, 0, -.45); d.look('pet', 'dog/1'); d.look('tam', 'dog/1'); d.look('dog/1', 'pet'); }, lamp: [[.15, .5, -.45], 5, 0xffc68a, .15],
      say: [['p', 'WHERE WERE YOU ON THE NIGHT OF THE FOURTEENTH?'], ['t', 'He’s not saying anything.', { p: 1.0 }], ['p', 'HE’S GOOD. HE’S VERY GOOD.', { p: .3 }], ['t', 'He’s a dog, Pet.'], ['p', 'THAT’S WHAT HE WANTS YOU TO THINK.']],
      do: { 0: d => d.pose('pet', { raise: .7 }), 1: d => { d.pose('pet', {}); d.look('dog/1', 'tam'); d.look('tam', 'pet'); }, 2: d => { d.look('dog/1', 'pet'); }, 4: d => { d.pose('pet', { reach: 1 }); } },
      cam: { 0: { a: [1.9, 1.0, 2.6], b: [1.6, .95, 2.2], l: [-.1, .9, -.6], f: [50, 46], dof: .2 }, 1: { a: [.05, .62, -1.0], l: ['dog/1', .9], f: [56, 48], dof: .3 }, 2: { a: [.4, 1.25, .5], l: ['pet', .82], f: [38, 32], dof: .3 }, 3: { a: [.1, .95, .3], l: ['tam', .82], f: [36, 34], dof: .3 }, 4: { a: [.3, 1.2, .3], b: [.15, 1.25, 0], l: ['pet', .84], f: [32, 26], dof: .3 } } },
    { at: FIRE, s: 2.35, h: 22.1, wx: 'clear', cast: { 'dog/1': [.2, .4, 2.9, { pose: 'sit', wag: .5 }], pet: [-.35, -1.15, .3, {}, { lift: .5 }], tam: [1.1, -1.3, -.4] }, clear: [3, 5, 0, -2, 4], start: d => { d.prop(W.stump(G, .5, .24), -.35, 0, -1.15); d.prop(P.lantern(G), .15, 0, -.45); d.look('pet', 'tam'); d.look('tam', 'dog/1'); d.look('dog/1', [0, .8, 4]); }, lamp: [[.15, .5, -.45], 5, 0xffc68a, .15], tail: .9,
      say: [['t', 'Why can I see the lantern through him?', { p: .4 }], ['p', 'LIGHTING.', { p: .8 }], ['n', 'They questioned him until four. He gave them nothing. He did get most of a sandwich.', { p: .6 }]],
      cam: { 0: { a: [.35, .7, 1.7], b: [.3, .66, 1.4], l: ['dog/1', .8], f: [42, 38], dof: .3 }, 1: { a: [.2, 1.2, .1], l: ['pet', .84], f: [36, 32], dof: .3 }, 2: { a: [2.4, 1.3, 3.0], b: [3.2, 1.7, 4.2], l: [0, .8, -.4], f: [46, 52], dof: .1 } } }
  ]);

  // ================================================================ a voice on the wireless
  X('static', 'Fourteen, Nine, Beans', [
    { at: 'in', s: 2.4, h: 21.6, wx: 'fog', mu: 'creep', mv: .5, cast: { hero: [.35, .15, -2.4, { sit: 1 }, { lift: .30 }], 'dog/1': [-.75, .8, -2.8, { pose: 'sit' }] }, start: d => { d.look('hero', [-1.1, .95, -.9]); d.look('dog/1', [-1.1, .95, -.9]); S.nz(6, 'bandpass', 1800, 1500, .6, .10, { a: .4 }); }, lamp: [[-1.0, 1.3, -.7], 1.5, 0xffb070, 0],
      say: [['w', 'Fourteen. Nine. Beans.', { as: 'The radio' }], ['w', 'Fourteen. Nine. Beans.', { as: 'The radio', p: .5 }], ['n', 'There is a voice on the wireless that reads out numbers in the night. Some people say it is spies.', { p: .3 }], ['n', 'It is a cat, with a shopping list. I am afraid that it is worse when you hear the rest.', { p: .2 }]],
      cam: { 0: { a: [.95, 1.45, -1.15], b: [.8, 1.35, -1.0], l: [-.25, .85, .2], f: [60, 52], dof: .15 }, 2: { a: [-1.0, 1.0, -.55], b: [-.85, 1.0, -.45], l: ['hero', .72], f: [46, 38], dof: .4 } } },
    { at: 'radio', s: 2.4, h: 21.7, wx: 'fog', cast: { wren: [.1, -.70, 2.35, { sit: 1 }, { lift: .36 }] }, start: d => d.look('wren', [.6, 1.0, -1.8]), lamp: [[.6, 1.5, -1.4], 2.2, 0xffc890, 0], tail: 1.0,
      say: [['w', 'Rope. Candles. One bear, large.', { p: .2 }], ['w', 'It’s not my list. I only read it out. It came under the door. It’s in crayon.', { p: .6 }], ['w', 'It says “please.”', { p: .4 }]], do: { 1: d => d.look('wren', [1.6, 1.3, 1.6]) },
      cam: { 0: { a: [1.35, 1.3, -1.6], b: [1.2, 1.28, -1.45], l: ['wren', .72], f: [44, 38], dof: .35 }, 1: { a: [1.6, 1.4, .9], b: [1.4, 1.38, .7], l: ['wren', .74], f: [40, 34], dof: .35 } } }
  ]);

  // ================================================================ what there is to eat at Station 9
  X('soup', 'Nine Kinds of Soup', [
    { at: 'radio', s: 2.42, h: 18.6, wx: 'fair', mu: 'theme', mv: .35, cast: { wren: [-.55, -.95, .4], hero: [.75, .35, PI + .5, { sit: 1 }, { lift: .30 }] }, start: d => { d.sp = d.prop(W.soup(G), .15, .74, -1.0, 0); d.look('wren', 'hero'); d.look('hero', [.1, .8, -1]); }, lamp: [[.2, 1.8, -.3], 2.4, 0xffc890, 0],
      say: [['w', 'There’s nine kinds of soup. There’s tomato. There’s the other tomato.'], ['w', 'That one’s just called hot. That one’s a stew that lost its nerve.'], ['h', 'What’s number nine?', { p: .3 }], ['w', 'We don’t open nine.', { p: .5 }]],
      do: { 0: d => d.look('wren', [-.4, .8, -1]), 1: d => d.look('wren', [.3, .8, -1]), 3: d => { d.look('wren', 'hero'); } },
      cam: { 0: { a: [-1.35, 1.55, .95], b: [-1.2, 1.5, .8], l: [.15, 1.0, -.7], f: [58, 52], dof: .12 }, 1: { a: [-.6, 1.05, -.35], b: [.4, 1.02, -.35], l: [-.3, .80, -1.0], m: [.55, .80, -1.0], f: [40, 38], dof: .3 }, 2: { a: [-.2, 1.2, -.7], l: ['hero', .74], f: [42, 38], dof: .3 }, 3: { a: [-.15, 1.3, .5], b: [-.2, 1.3, .35], l: ['wren', .84], f: [42, 34], dof: .3 } } },
    { at: 'radio', s: 2.42, h: 18.7, wx: 'fair', cast: { wren: [-.55, -.95, .4], hero: [.75, .35, PI + .5, { sit: 1 }, { lift: .30 }] }, start: d => { d.sp = d.prop(W.soup(G), .15, .74, -1.0, 0); d.look('wren', [.87, .8, -1]); d.look('hero', [.87, .8, -1]); }, lamp: [[.2, 1.8, -.3], 2.4, 0xffc890, 0], lead: 1.9, tail: .9,
      do: { 's0.4': () => S.knock(9, .11, .55), 's0.41': d => { d.shk = 1.2; } }, run: (d, t, dt) => { if (d.shk > 0) { d.shk -= dt; d.sp.position.x += Math.sin(t * 70) * .0016; } },
      say: ['Nine was a present. It had arrived by itself.'],
      cam: { 0: { a: [.75, 1.0, -.45], b: [.80, .95, -.55], l: [.87, .82, -1.0], f: [40, 28], dof: .4 } } }
  ]);

  // ================================================================ in the window of the toy shop
  X('shop', 'A Gap in the Dust', [
    { at: 'harrow', s: 2.42, h: 10.7, wx: 'cloudy', mu: 'creep', mv: .45, cast: { hero: [0, 6.2, PI], ada: [-3.4, 15, PI, { snag: 1 }] }, clear: [0, 0, 0, 14, 2.6], start: d => { d.wn = d.prop(W.window_(G), 0, 0, 3.9, 0); d.look('hero', [.25, .9, 3.9]); }, shine: .5,
      say: ['In the window of the toy shop there is a shelf, and on the shelf there is a great deal of dust.', 'There is one place where there is not any dust. It is sitting down. It is exactly his size.', ['h', 'That could be anybody.', { p: .4 }]],
      cam: { 0: { a: [2.6, 1.5, 8.4], b: [1.9, 1.4, 7.6], l: [0, 1.2, 4], f: [50, 46], dof: .1 }, 1: { a: [.9, 1.45, 5.5], b: [.5, 1.35, 5.1], l: [.25, .82, 3.9], f: [40, 34], dof: .3 }, 2: { a: [-.75, 1.35, 4.5], l: ['hero', .84], f: [44, 38], dof: .3 } } },
    { at: 'harrow', s: 2.42, h: 10.8, wx: 'cloudy', cast: { hero: [0, 6.0, PI], ada: [-1.1, 8.4, PI - .3, { hunch: .3 }] }, clear: [0, 0, 0, 14, 2.6], start: d => { d.wn = d.prop(W.window_(G), 0, 0, 3.9, 0); d.look('hero', [.25, .9, 3.9]); d.look('ada', 'hero'); }, shine: .7, tail: .9,
      say: ['There was a ticket. It said, “Bear. Brown. Returned.” It had been reduced. And then, later on, it had been reduced again.', ['h', 'Who would return a bear?', { p: .3 }], ['ad', 'It wasn’t you, love. It was the voice box.', { p: .9 }]],
      do: { 2: d => { d.look('hero', 'ada'); d.face('hero', 'ada'); d.jolt = .5; S.gasp?.(); } },
      cam: { 0: { a: [.42, 1.12, 4.75], b: [.34, 1.06, 4.55], l: [.25, .93, 4.14], f: [34, 30], dof: .3 }, 1: { a: [.95, 1.4, 4.4], b: [.85, 1.4, 4.5], l: ['hero', .84], m: [-.5, 1.5, 7.2], f: [50, 46], dof: .08 }, 2: { a: [.2, 1.6, 6.6], b: [0, 1.65, 6.9], l: ['ada', .88], f: [48, 38], dof: .25 } } }
  ]);

  // ================================================================ 1911
  X('vicar', 'The Vicar, 1911', [
    { at: 'harrow', clear: [0, -20, 0, -8, 3], s: 1.2, h: 15.0, wx: 'fair', des: .85, mu: 'theme', mv: .3, cast: { boss: [0, -13.0, 0], pet: [.1, -11.6, PI, { sit: 0 }] }, start: d => { d.act.boss.o.u.uCl.value.setRGB(.018, .018, .022); d.look('boss', 'pet'); d.look('pet', 'boss'); }, lead: 1.0,
      say: [['j', 'And what do we call you, my child?', { as: 'The vicar' }], ['p', 'PET.', { p: .3 }], ['j', 'And are you a blessing, Pet, or are you a test?', { as: 'The vicar', p: .2 }]], do: { 2: d => { d.pose('boss', { reach: .8, hunch: .6 }); d.go('pet', .06, -12.15, .5); } },
      cam: { 0: { a: [2.6, 1.3, -9.4], b: [2.2, 1.2, -10.0], l: [0, 1.0, -12.4], f: [44, 40], dof: .1, hand: .25 }, 1: { a: [-.85, 1.15, -13.0], l: ['pet', .8], f: [38, 34], dof: .3, hand: .25 }, 2: { a: [1.0, .85, -10.9], l: ['boss', .85], f: [46, 40], dof: .2, hand: .25 } } },
    { at: 'harrow', clear: [0, -20, 0, -8, 3], s: 1.2, h: 15.1, wx: 'fair', des: .85, cast: { boss: [0, -13.0, 0, { reach: .8, hunch: .6 }], pet: [.06, -12.25, PI] }, start: d => { d.act.boss.o.u.uCl.value.setRGB(.018, .018, .022); d.look('boss', 'pet'); d.look('pet', 'boss'); }, lead: 1.0, tail: .7,
      say: [['j', 'A test, then.', { as: 'The vicar', p: .7 }], ['n', 'The church book says, “Toy, small. Bit vicar.” The next line says, “Toy, small. Bit vicar again. Vicar had asked for it.”', { p: .5 }], ['n', 'He gave up the church after that, and went into bees. He said that you knew where you were with bees.']],
      do: { 's0.5': d => { d.pose('pet', { reach: 1 }); S.nz(.05, 'bandpass', 900, 500, 3, .6); S.squeak?.(); d.jolt = .7; d.pose('boss', { raise: .8 }); }, 0: d => { d.pose('pet', {}); d.pose('boss', {}); } , 1: d => { d.look('boss', [4, 3, -4]); d.look('pet', [2, 1, -6]); } },
      cam: { 0: { a: [1.6, 1.2, -10.3], l: [.0, .95, -12.7], f: [46, 42], dof: .1, hand: .25 }, 1: { a: [-1.6, 1.1, -9.6], b: [-1.4, 1.1, -10.1], l: [.02, .95, -12.6], f: [40, 34], dof: .15, hand: .25 } } }
  ]);

  // ================================================================ the bottom of the hole
  X('down', 'I Am Doing My Best', [
    { at: 'cave', ci: 6, warm: 8, mu: 'creep', mv: .6, echo: .6, cast: { hero: [0, .4, 0], 'dog/1': [.6, -.3, 0, { pose: 'stand' }] }, start: d => { lantern(); d.look('hero', [0, 1.4, 6]); }, lamp: ['hero', 6],
      say: [['h', 'Hello?'], ['l', 'Hello.', { as: 'The echo', p: .7 }], ['h', 'Is there anybody down here?', { p: .3 }], ['l', 'No.', { as: 'The echo', p: .7 }], ['h', 'Oh, good.', { p: .5 }], ['l', 'Good.', { as: 'The echo', p: .6 }]],
      cam: { 0: { a: [-.7, 1.0, 3.4], b: [-.6, 1.05, 2.9], l: ['hero', .8], f: [56, 50], dof: .2 }, 3: { a: [.5, 1.7, -1.6], b: [.45, 1.65, -1.3], l: [0, 1.3, 5], f: [54, 46], dof: 0 }, 4: { a: [-.45, 1.25, 1.9], l: ['hero', .84], f: [44, 38], dof: .3 } } },
    { nv: 1, at: 'cave', ci: 7, warm: 8, echo: .6, cast: { stilt: [.1, .3, PI, { hunch: .6 }] }, shine: 1, start: d => { d.look('stilt', [0, 1.3, -6]); }, tail: 1.1,
      say: [['h', 'Are you an echo?', { p: .3 }], ['l', 'I am doing my best.', { p: 1.0 }]], do: { 1: d => { d.pose('stilt', {}); } },
      cam: { 0: { a: [-.3, 1.5, -3.6], b: [-.2, 1.5, -1.9], l: ['stilt', .82], f: [50, 34], dof: .15 } } }
  ]);

  // ================================================================ a box that is not in the same place twice
  const HER = G_ => { const b = P.box(G_, 'HARROW 9-B', .98, 2.02, .8, 'THE BEAR. NOT YET IN BOX.'); return b; };
  X('nightbox', 'The Box', [
    { nv: 1, at: 'yard', s: 2.5, h: 21.8, wx: 'clear', mu: 'creep', mv: .7, cast: {}, start: d => { d.bx = d.prop(HER(G), 1.4, 0, 21, PI); }, lead: .9,
      say: ['There was a box at the edge of the clearing. It was as tall as a person, and it had a window in it.', ['n', 'He looked away. That was his mistake. It is everybody’s mistake.', { p: .5 }]],
      do: { 1: d => { const p = d.F.w(.4, 0, 12.5); d.bx.position.copy(p); d.cm?.cut(1); thud(); } },
      cam: { 0: { a: [-.9, 1.6, 4.0], b: [-.85, 1.6, 4.3], l: [1.2, 1.1, 20], f: [40, 26], dof: 0 }, 1: { a: [-.9, 1.6, 4.0], b: [-.9, 1.6, 3.9], l: [.4, 1.1, 12.5], f: [36, 30], dof: 0 } } },
    { at: 'yard', s: 2.5, h: 21.9, wx: 'clear', door: 1, cast: { hero: [-.35, 1.95, .1, { hunch: .3 }] }, start: d => { d.bx = d.prop(HER(G), -.93, .02, 4.3, 0); d.look('hero', [-.93, 1.2, 3.9]); }, lamp: [[.35, 1.9, 5.2], 5, 0xffc48a, 0], lead: 1.4, tail: 1.0,
      do: { 's0.3': knock(3, 1) }, say: ['By the third time, it was on the porch, and it had knocked.', ['h', 'No, thank you.', { p: .5 }], ['p', 'IT’S ONLY US. IT’S VERY HEAVY. WE JUST WANTED TO SEE IF IT FITS.', { p: .8 }], ['n', 'It did not have a name on it. It had a space where a name would go, and a pencil on a string.', { p: .5 }]],
      cam: { 0: { a: [2.2, 1.6, 8.4], b: [1.7, 1.5, 7.7], l: [-.93, 1.1, 4.0], f: [48, 44], dof: .1 }, 1: { a: [.55, 1.45, 3.5], b: [.4, 1.42, 3.3], l: ['hero', .85], f: [46, 40], dof: .3 }, 2: { a: [.9, 1.0, 7.6], b: [.5, 1.05, 7.0], l: [-.93, 1.1, 4.4], f: [44, 38], dof: .15 }, 3: { a: [-.75, 1.35, 6.4], b: [-.88, 1.25, 5.7], l: [-.93, 1.15, 4.7], f: [50, 42], dof: .1 } } }
  ]);

  // ================================================================ a bath
  const PINK = [1.95, .95, 1.25];
  X('bath', 'Bath Night', [
    { at: 'spring', s: 1.15, h: 18.9, wx: 'fair', mu: 'theme', mv: .4, cast: { dunk: [-.8, -.3, .9, { sit: 1 }, { lift: .28 }], hero: [1.1, .5, -.9, { sit: 1 }, { lift: .30 }], 'dog/1': [3.2, 3.0, -2.4, { pose: 'sit' }] }, start: d => { d.look('dunk', 'hero'); d.look('hero', [0, .9, 4]); d.look('dog/1', 'hero'); },
      say: [['d', 'Soap?'], ['h', 'No. Thank you.', { p: .4 }], ['d', 'Soap.', { p: .6 }], ['n', 'And that was the whole of the conversation. It lasted for forty minutes.', { p: .5 }]], do: { 0: d => d.pose('dunk', { sit: 1, reach: .8 }), 1: d => d.look('hero', 'dunk'), 2: d => d.pose('dunk', { sit: 1, reach: 1 }) },
      cam: { 0: { a: [2.9, 1.5, 4.4], b: [2.5, 1.4, 3.9], l: [.1, .7, 0], f: [48, 44], dof: .1 }, 1: { a: [-.5, 1.25, 2.4], l: ['hero', .78], f: [42, 38], dof: .3 }, 2: { a: [-.1, 1.3, 2.2], l: ['dunk', .80], f: [44, 38], dof: .3 }, 3: { a: [4.2, 2.0, 5.6], b: [5.0, 2.6, 6.8], l: [.1, .6, 0], f: [46, 50], dof: .05 } } },
    { at: 'spring', s: 1.15, h: 19.6, wx: 'fair', cast: { hero: [3.0, 3.6, .9], 'dog/1': [4.4, 3.4, -1.4, { pose: 'sit', wag: .6 }] }, start: d => { d.act.hero.o.u.uTone.value.setRGB(...PINK); d.look('hero', [5, .4, 6]); d.look('dog/1', 'hero'); }, end: d => { d.act.hero?.o.u.uTone.value.setRGB(1.62, 1.28, .90); }, tail: 1.2,
      say: ['He came out cleaner than he had been since the factory. He also came out pink. It was the jumper. It had run.', ['h', 'Not a word.', { p: .4 }], ['n', 'The dog did not say anything. He did it quite loudly.', { p: .5 }]], do: { 1: d => { d.look('hero', 'dog/1'); } },
      cam: { 0: { a: [5.6, .9, 6.4], b: [5.2, 1.1, 5.9], l: ['hero', .7], f: [44, 38], dof: .25 }, 2: { a: [4.0, .95, 6.0], l: ['dog/1', .85], f: [42, 36], dof: .3 } } }
  ]);

  // ================================================================ a postcard
  X('mother', 'The Postcard', [
    { at: BARN, clear: [0, 0, 0, 26, 11], s: 1.4, h: 19.5, wx: 'fair', mu: 'grand', mv: .45, cast: { marj: [-.4, 8.2, .35] }, warm: 8, start: d => { d.prop(W.barn(G), 0, 0, 0); d.look('marj', [14, 5, 40]); }, lead: 1.2,
      say: ['There was a postcard. It had been to eleven other houses first. It had had a better year than he had.', ['gw', 'Darling. Mother’s is lovely. The barn has a high ceiling. I stood up straight, for the first time since the wedding.', { p: .2 }]],
      cam: { 0: { a: [8.5, 1.4, 22], b: [6.6, 1.6, 19.0], l: [0, 3.2, 6], f: [50, 44], dof: .05 }, 1: { a: [2.6, 3.4, 13.4], b: [2.2, 4.2, 12.4], l: ['marj', .9], f: [40, 34], dof: .2 } } },
    { at: BARN, clear: [0, 0, 0, 26, 11], s: 1.4, h: 19.6, wx: 'fair', cast: { marj: [-.4, 8.2, .35] }, start: d => { d.prop(W.barn(G), 0, 0, 0); d.look('marj', [14, 4.6, 40]); },
      say: [['gw', 'I wrote to the house. A bank wrote back. It didn’t sound like you.'], ['gw', 'You can see a very long way from up here. I look every evening. I don’t know which hill you’re on. Do wave.', { p: .4 }]],
      cam: { 0: { a: ['marj', .9, .75, .1, 1.3], b: ['marj', .9, .6, .1, 1.1], l: ['marj', .88], f: [36, 32], dof: .4 }, 1: { a: ['marj', .9, -1.0, .5, -1.8], b: ['marj', .9, -.8, .4, -1.4], l: [14, 4.0, 40], f: [52, 48], dof: .1 } } },
    { at: 'yard', s: 1.4, h: 19.6, wx: 'fair', cast: { hero: [1.4, 7.5, PI + .4], 'dog/1': [2.5, 7.9, PI + .3, { pose: 'sit', wag: .4 }] }, start: d => { d.look('hero', [-8, 5, -20]); }, tail: 1.4, run: (d, t) => { d.act.hero.want = { raise: t < 1 ? 0 : .72 + .28 * Math.sin(t * 5) }; },
      say: ['So he waved. He did it every evening after that. He was facing the wrong way.', ['n', 'She waved back, every evening, at somebody else’s barn.', { p: .5 }]],
      cam: { 0: { a: [2.6, 1.5, 4.6], b: [2.4, 1.5, 4.9], l: ['hero', .80], f: [44, 40], dof: .15 }, 1: { a: [3.8, 1.2, 12.6], b: [4.6, 2.0, 14.8], l: [1.2, 1.4, 5], f: [44, 50], dof: .05 } } }
  ]);

  // ================================================================ the last dress rehearsal
  X('rehearse', 'The Rehearsal', [
    { at: 'hollow', s: 2.55, h: 18.9, wx: 'fair', mu: 'march', mv: .35, cast: { orrin: [0, 6.0, 0], pet: [.3, 8.6, PI], tam: [-.6, 8.9, PI], ada: [2.0, 6.6, -.9], dunk: [-2.7, 8.2, 1.9], mother: [-4.0, 4.8, .9] }, start: d => { d.act.orrin.hold(W.pan(G), { z: .02 }); d.look('orrin', 'pet'); d.look('pet', 'orrin'); d.look('tam', 'orrin'); for (const k of ['ada', 'dunk', 'mother']) d.look(k, 'orrin'); },
      say: ['They had been practising how to invite him in. Orrin was playing the bear.', ['p', 'KNOCK KNOCK.', { p: .2 }], ['o', 'Oh. Hello. Do come in.', { p: .3 }], ['p', 'NO. HE HITS US WITH THE PAN FIRST.', { p: .3 }]], do: { 2: d => { d.pose('orrin', { reach: .4 }); }, 3: d => { d.pose('orrin', {}); } },
      cam: { 0: { a: [4.6, 1.8, 12.2], b: [4.0, 1.7, 11.4], l: [-.3, 1.2, 7], f: [48, 44], dof: .08 }, 1: { a: [1.0, 1.0, 6.9], l: ['pet', .8], f: [42, 38], dof: .3 }, 2: { a: [.7, 1.3, 8.5], l: ['orrin', .88], f: [44, 40], dof: .3 }, 3: { a: [.8, 1.0, 7.0], l: ['pet', .82], f: [36, 30], dof: .3 } } },
    { at: 'hollow', s: 2.55, h: 19.0, wx: 'fair', cast: { orrin: [0, 6.0, 0], pet: [.3, 8.6, PI], tam: [-.25, 7.2, PI], ada: [2.0, 6.6, -.9], dunk: [-2.7, 8.2, 1.9], mother: [-4.0, 4.8, .9] }, start: d => { d.act.orrin.hold(W.pan(G), { z: .02 }); d.look('orrin', 'tam'); d.look('tam', 'orrin'); d.look('mother', 'orrin'); }, lead: 1.5, tail: .9,
      do: { 's0.2': d => d.pose('orrin', { raise: 1 }), 's0.75': d => { d.pose('orrin', { reach: 1, hunch: .5 }); clang(); d.jolt = .5; }, 's0.9': d => { d.act.tam.lift = -.25; d.pose('tam', { sit: 1, hunch: 1 }); d.look('tam', null); }, 0: d => { d.pose('orrin', {}); }, 3: d => { d.pose('mother', { raise: .5 }); } },
      say: [['o', 'I am so sorry.'], ['t', 'No. That was very good.', { p: .5 }], ['m', 'Again.', { p: .5 }], ['n', 'They had been rehearsing for forty years. They had never once got past the pan.', { p: .6 }]],
      cam: { 0: { a: [2.4, 1.3, 9.4], b: [2.1, 1.3, 9.0], l: [-.05, .95, 6.7], f: [46, 42], dof: .1 }, 1: { a: [.7, .65, 8.4], l: ['tam', .6], f: [40, 36], dof: .3 }, 2: { a: [-2.2, 1.6, 6.3], b: [-2.4, 1.65, 6.1], l: ['mother', .88], f: [36, 30], dof: .3 }, 3: { a: [3.4, 2.0, 11.4], b: [4.4, 3.0, 13.6], l: [-.6, 1.1, 6.6], f: [46, 52], dof: 0 } } }
  ]);

  // ================================================================ the one that he has most nights
  X('dream', 'Thirty Degrees', [
    { at: FIELD, clear: [0, -2, 0, 16, 9], s: 2.5, h: 0.4, wx: 'clear', mu: 'sad', mv: .5, bare: 1, cast: { hero: [0, 8.4, PI] }, warm: 6, lead: 1.0, start: d => { d.ws = []; for (let i = 0; i < 9; i++) d.ws.push(d.prop(W.washer(G, i, i === 5), (i - 4) * .92, 0, 0)); d.look('hero', [0, .6, 0]); }, run: (d, t) => { d.ws.forEach((w, i) => { w.drum.rotation.z = i === 5 ? .35 * Math.sin(t * 1.1) : -t * (2.2 + (i % 3) * .5); w.position.x += Math.sin(t * 40 + i) * .0009; }); if (Math.floor(t * 1.4) !== d.did.th) { d.did.th = Math.floor(t * 1.4); S.nz(.22, 'lowpass', 220, 120, 1, .22); } }, lamp: [[0, .9, 1.4], 6, 0x9fd8ff, 0],
      say: ['He has the dream about the laundromat. In the dream, all of the machines are running. None of them is plugged in.', ['n', 'There is a dog in the window of number six. He is going round.', { p: .4 }], ['n', 'He looks fine. He looks as though he has been meaning to mention something.', { p: .4 }]], do: { 0: d => d.go('hero', .9, 2.6, 1.5) },
      cam: { 0: { a: [-4.8, 1.3, 11.5], b: [-3.2, 1.2, 8.6], l: [0, .8, 0], f: [50, 44], dof: .05 }, 1: { a: [.2, .95, 3.2], b: [.75, .75, 1.7], l: [.92, .58, .3], f: [46, 32], dof: .2 }, 2: { a: [1.3, 1.0, .9], b: [1.25, 1.0, 1.0], l: ['hero', .84], f: [46, 40], dof: .3 } } },
    { at: FIELD, clear: [0, -2, 0, 16, 9], s: 2.5, h: 0.4, wx: 'clear', bare: 1, cast: { hero: [.9, 1.7, PI, { hunch: .4 }] }, start: d => { d.ws = []; for (let i = 0; i < 9; i++) d.ws.push(d.prop(W.washer(G, i, i === 5), (i - 4) * .92, 0, 0)); d.look('hero', [.92, .56, .3]); }, run: (d, t) => { d.ws[5].drum.rotation.z = .35 * Math.sin(t * 1.1); }, lamp: [[.92, .8, 1.1], 5, 0xffd9a0, 0], tail: 1.4,
      say: [['label', 'Do not tumble dry.', { p: .8 }], ['n', 'And then he wakes up, and the dog is asleep on his face, and he does not weigh anything at all.', { p: .9 }]], do: { 1: d => d.pose('hero', { reach: .8, hunch: .4 }) },
      cam: { 0: { a: [-.9, 1.15, 2.3], b: [-.6, 1.05, 2.0], l: [.92, .72, .7], f: [48, 42], dof: .2 }, 1: { a: [-1.4, 1.5, 4.8], b: [-2.6, 2.6, 8.6], l: [.7, .8, .6], f: [44, 54], dof: 0 } } }
  ]);

  // ================================================================ the first hard winter
  const GUARD = { orrin: [-4.6, 5.2, -.6], ada: [-1.6, 7.6, -.1], stilt: [2.2, 7.6, .15], dunk: [5.0, 4.8, .8], pet: [.4, 8.2, 0], tam: [3.5, 6.6, .5] };
  X('watch', 'The Chair', [
    { at: 'in', s: 3.4, h: 22.4, wx: 'snow', mu: 'creep', mv: .6, cast: { hero: [-.35, .55, .1, { sit: 1 }, { lift: .30 }], 'dog/1': [.6, .5, -.2, { pose: 'sit' }] }, start: d => { d.act.hero.hold(W.pan(G), { z: .02 }); d.look('hero', [-.93, 1.1, 2]); S.howl?.(0, .5); }, lamp: [[-1.0, 1.4, -.4], 1.8, 0xffa860, 0],
      say: ['In the winter, the wolves came. He put the chair against the door, and he held the pan, and he did not sleep until he did.'], do: { 's6.5': d => { d.act.hero.tilt = .3; d.pose('hero', { sit: 1, hunch: .5 }); } },
      cam: { 0: { a: [-1.0, 1.30, 1.42], b: [-.9, 1.2, 1.40], l: [-.10, .75, .35], f: [62, 54], dof: .2 } } },
    { nv: 1, at: 'yard', s: 3.4, h: 2.8, wx: 'snow', cast: { ...GUARD, 'wolf/1': [-2.4, 15, PI, { pose: 'stand' }], 'wolf/2': [.8, 16, PI + .1, { pose: 'stand' }], 'wolf/3': [3.8, 14.6, PI - .2, { pose: 'stand' }] }, shine: .9, start: d => { for (const k of Object.keys(GUARD)) d.look(k, [.5, .8, 15]); for (const i of [1, 2, 3]) d.look('wolf/' + i, 'dunk'); }, tail: .7,
      say: [['o', 'Shoo.', { p: .6 }], ['d', 'SOAP.', { p: 1.1 }], ['n', 'In the morning there were tracks, all of the way around the house. They stopped ten feet short. All of them. In a ring.', { p: 1.0 }], ['n', 'He put it down to the chair.', { p: .6 }]],
      do: { 1: d => { for (const [i, x] of [[1, -9], [2, 2], [3, 12]]) { d.look('wolf/' + i, null); d.go('wolf/' + i, x, 34, 5); } d.jolt = .4; }, 3: d => { for (const k of Object.keys(GUARD)) d.look(k, k === 'pet' ? 'tam' : [0, 1.2, 0]); } },
      cam: { 0: { a: [-.4, 1.8, 3.6], b: [-.3, 1.75, 4.0], l: [.6, 1.0, 14], f: [58, 52], dof: 0 }, 1: { a: [3.2, 1.7, 8.6], l: ['dunk', .86], f: [44, 38], dof: .25 }, 2: { a: [-9.5, 4.6, 14], b: [-11, 7.0, 16], l: [0, 1.0, 4], f: [48, 52], dof: 0 } } }
  ]);

  // ================================================================ somebody coming up the road
  X('rolfe', 'Trees, Nine', [
    { at: 'camp_elk', s: 2.58, h: 18.8, wx: 'fog', mu: 'creep', mv: .55, cast: { rolfe: [.6, 5.0, .4], orrin: [-2.6, 1.0, .6, { snag: 1 }], ada: [2.9, .4, -.3, { snag: 1 }] }, clear: [0, 8, 0, 0, 3], start: d => { lantern('rolfe'); d.look('rolfe', [1.0, .6, 7]); }, lamp: ['rolfe', 4], shine: .5,
      say: [['r', 'Tissue. Tweezers. A net. A larger net, in case the first net is a success.'], ['r', 'Eleven of them. A complete set. And the bear. The bear is a little foxed. I shall put, “Some wear.”', { p: .3 }], ['r', 'Trees. Nine.', { p: .5 }]], do: { 2: d => d.look('rolfe', [-3, 2, 2]) },
      cam: { 0: { a: [2.6, 1.3, 8.6], b: [2.2, 1.3, 8.0], l: ['rolfe', .8], f: [44, 38], dof: .25 }, 1: { a: [-.6, 1.3, 7.4], l: ['rolfe', .84], f: [38, 32], dof: .3 }, 2: { a: [.2, 1.8, 7.8], b: [.2, 1.8, 7.4], l: [.1, 1.8, 1], f: [50, 46], dof: .05 } } },
    { at: 'camp_elk', s: 2.58, h: 18.9, wx: 'fog', cast: { rolfe: [.6, 5.0, .4], orrin: [-.6, 3.6, .5, { snag: 1 }], ada: [1.9, 3.4, -.3, { snag: 1 }], stilt: [.7, 2.9, 0, { snag: 1 }] }, clear: [0, 8, 0, 0, 3], start: d => { lantern('rolfe'); d.look('rolfe', [1.0, .6, 7]); for (const k of ['orrin', 'ada', 'stilt']) d.look(k, 'rolfe'); }, lamp: ['rolfe', 4], shine: .9, tail: 1.2,
      say: [['r', 'Trees. Ten.', { p: .9 }], ['n', 'He was a very careful rat. He wrote it down.', { p: .8 }]], do: { 1: d => { for (const k of ['orrin', 'ada', 'stilt']) d.pose(k, { hunch: .7 }); } },
      cam: { 0: { a: [.5, 1.35, 7.6], b: [.5, 1.35, 7.1], l: ['rolfe', .84], m: ['rolfe', .98], f: [46, 40], dof: .08 } } }
  ]);

  // ================================================================ and at the very end of supper
  X('marjend', 'One More Chair', [
    { at: 'hollow', clear: [0, 26, 0, 6, 6], s: 2.6, h: 19.55, wx: 'fair', mu: 'grand', mv: .6, cast: { marj: [.3, 17.5, PI, { bend: .1 }], hero: [0, 9.0, 0], 'dog/1': [1.0, 8.6, 0, { pose: 'sit', wag: .7 }], pet: [-1.3, 8.2, .1], tam: [-1.9, 8.5, .2], orrin: [-3.0, 7.2, .2] }, shine: .3, start: d => { for (const k of ['hero', 'pet', 'tam', 'orrin']) d.look(k, 'marj'); d.look('marj', 'hero'); }, lamp: [[1.6, 2.6, 9.6], 9, 0xffb878, 0], lead: 1.2,
      say: ['Somebody was coming up through the trees. It was taking the trees a while to notice.', ['gw', 'You’ve shrunk.', { p: .6 }], ['h', 'You say that every year.', { p: .5 }], ['gw', 'You were facing the wrong way, darling. I walked round.', { p: .4 }]],
      do: { 0: d => d.go('marj', .3, 11.8, 1.1), 2: d => { d.pose('marj', { bend: .55 }); } },
      cam: { 0: { a: [-1.6, 1.0, 5.2], b: [-1.2, 1.1, 5.9], l: [.1, 2.0, 12], m: [.2, 2.4, 12], f: [58, 52], dof: 0 }, 1: { a: [1.5, 2.6, 9.2], l: ['marj', .9], f: [48, 40], dof: .2 }, 2: { a: [1.0, 1.4, 10.8], l: ['hero', .85], f: [40, 36], dof: .3 }, 3: { a: [2.0, 2.1, 9.4], b: [1.8, 2.1, 9.6], l: ['marj', .88], f: [44, 38], dof: .25 } } },
    { at: 'hollow', clear: [0, 26, 0, 6, 6], s: 2.6, h: 19.6, wx: 'fair', cast: { marj: [.3, 11.8, PI, { bend: .70 }], hero: [.05, 9.5, 0, { reach: .5 }], 'dog/1': [1.2, 9.2, .2, { pose: 'sit', wag: .8 }], pet: [-1.3, 8.4, .1], tam: [-1.9, 8.7, .2], orrin: [-3.0, 7.4, .2], mother: [2.8, 7.6, -.2] }, shine: .3, start: d => { for (const k of ['pet', 'tam', 'orrin', 'mother', 'hero']) d.look(k, 'marj'); d.look('marj', 'hero'); }, lamp: [[1.6, 2.6, 9.6], 9, 0xffb878, 0], tail: 1.6,
      say: [['m', 'There is a chair over.'], ['o', 'We shall have to take the roof off.', { p: .4 }], ['p', 'THERE ISN’T A ROOF.', { p: .3 }], ['gw', 'Perfect.', { p: .6 }]],
      cam: { 0: { a: [1.4, 1.7, 10.4], l: ['mother', .88], f: [42, 38], dof: .25 }, 1: { a: [-1.4, 1.6, 10.0], l: ['orrin', .88], f: [40, 36], dof: .25 }, 2: { a: [-.7, 1.0, 9.8], l: ['pet', .82], f: [38, 34], dof: .3 }, 3: { a: [4.4, 1.6, 12.6], b: [6.0, 2.6, 14.8], l: [.2, 1.7, 10.2], f: [46, 50], dof: .05 } } }
  ]);
  // ================================================================ the five chapters of the game, each with its own opening
  const SEA = D.sea ?? 1.2, HILL = { orrin: [-5.2, 27, .1, { snag: 1 }], ada: [-1.8, 30, 0, { snag: 1 }], stilt: [2.6, 28.5, -.1, { snag: 1 }], wick: [.6, 24.5, .1, { peek: 1 }], dunk: [6.2, 29, -.2] };
  X('ch0', 'Day One, Unfortunately', [
    { at: 'truck', s: SEA, h: 18.5, wx: 'fair', mu: 'sad', mv: .4, cast: { hero: [.05, 3.15, PI, { hunch: .9, reach: .5 }], 'dog/1': [1.3, 3.7, PI - .5, { pose: 'sit', wag: .2 }] }, start: d => { d.look('hero', [0, .95, 1.6]); d.look('dog/1', 'hero'); }, lead: 1.2, run: (d, t) => { if (Math.random() < .10) { const p = d.F.w((Math.random() - .5) * .6, 1.3, 1.7); G.fx.add({ k: 0, x: p.x, y: p.y, z: p.z, vy: .5, s: .10, gs: .35, life: 2.2, r: .55, g: .55, b: .58, a: .22, wind: .6 }); } },
      say: ['The truck died at the washout. You are a stuffed bear, so you opened the hood, saw no stuffing in there at all, and told it that you were sorry for its loss.'], do: { 's5.2': d => d.pose('hero', { hunch: .2 }), 's7.4': d => { d.pose('hero', { reach: .9, hunch: .4 }); S.thud(); } },
      cam: { 0: { a: [3.9, 1.2, 6.0], b: [2.5, 1.25, 5.0], l: [.1, 1.0, 2.6], f: [48, 42], dof: .2 }, 's6': { a: [-1.4, 1.25, 1.9], b: [-1.2, 1.3, 2.0], l: ['hero', .84], f: [44, 38], dof: .35 } } },
    { at: 'yard', s: SEA, h: 20.6, wx: 'clear', mu: 'creep', mv: .4, cast: { hero: [-.95, 4.6, PI, { raise: .4 }], boss: [9.5, 30, .5] }, start: d => { d.sg = d.prop(W.sign(G, ['TEN FEET', 'BY TEN'], .52, .34, '#c9a868', '#3a2412', 1.0), -2.15, 0, 4.0, .25); d.look('hero', [-.9, 1.7, 1.8]); }, lead: .8,
      say: ['Nobody gave you leave to build here, so you built small. Ten feet by ten. The real estate fellow would call it cozy. The real estate fellow went up the hill to look at the view. He has been looking at it since April.'], do: { 's2': d => d.pose('hero', {}), 's6.5': d => { d.look('hero', [9.5, 2, 30]); d.face('hero', [9, 28]); } },
      cam: { 0: { a: [-4.8, 1.4, 8.6], b: [-3.7, 1.5, 7.4], l: [-.9, 1.1, 3.2], f: [50, 44], dof: .1 }, 's6.8': { a: [-2.4, 1.6, 3.0], b: [-1.9, 1.7, 4.2], l: [9.4, 1.5, 29.5], f: [40, 20], dof: .05 } } },
    { nv: 1, at: 'yard', s: SEA, h: 21.6, wx: 'clear', mu: 'creep', mv: .7, cast: HILL, shine: .2, lead: .8, tail: .9, start: d => { for (const k of Object.keys(HILL)) d.look(k, [0, 1, 0]); }, run: (d, t) => { d.shine = .15 + .85 * Math.max(0, Math.min(1, (t - 5) / 3)); if (t > 8.5 && !d.did.gg) { d.did.gg = 1; S.giggle(.3, .5); } },
      say: ['You came to Plush Hill to be left alone. So did everything else on Plush Hill. That is a lot of things being left alone, very close together, in the dark, breathing.'],
      cam: { 0: { a: [0, 1.8, 4.5], b: [.2, 1.5, 15.5], l: [.2, 1.6, 28], f: [54, 34], dof: 0 } } },
    { at: 'yard', s: SEA, h: 9.4, wx: 'fair', mu: 'theme', mv: .5, cast: { 'dog/1': [-.4, 7.0, .5, { pose: 'sit', wag: .7, pant: .6 }], hero: [-1.7, 6.3, .5] }, start: d => { d.look('dog/1', [6, 1, 16]); d.look('hero', 'dog/1'); }, lead: .6, tail: 1.0,
      say: ['This is Tick. He is a black and white dog, and he is the brains. Every horror story has one character who says do not go in there. Yours cannot talk. He has tried pointing. Good luck.'], do: { 's7.5': d => { d.pose('dog/1', { pose: 'stand', wag: .1 }); d.look('dog/1', [9, .8, 20]); }, 's10.5': d => { d.look('hero', [9, 1.2, 20]); d.go('hero', 2.6, 12, .9); } },
      cam: { 0: { a: [1.4, .7, 9.6], b: [1.0, .75, 9.0], l: ['dog/1', .8], f: [44, 34], dof: .3 }, 's7.6': { a: [-3.4, 1.4, 4.0], b: [-4.0, 1.6, 3.0], l: [1.0, .9, 9.5], f: [44, 50], dof: .08 } } }
  ]);
  X('ch1', 'Get Stuffed', [
    { at: 'yard', s: SEA, h: 7.4, wx: 'fair', mu: 'theme', mv: .5, cast: { hero: [6.5, 12.5, -2.3], 'dog/1': [5.0, 12.8, -2.2, { pose: 'stand', wag: .5 }] }, start: d => { const B = () => { const k = P.kit(G, 3); k.cyl(G.cabin.mt.iron, .15, .11, .26, [.46, .47, .47], k0(0, .13, 0), 22); return P.done(k); }; d.b1 = d.act.hero.hold(B(), { up: .30, z: .02 }); d.b2 = d.prop(B(), -.2, 0, 5.4); d.go('hero', .5, 6.2, 1.0); d.go('dog/1', -1.2, 7.0, 1.05); d.b2.visible = false; }, lead: .8, tail: 1.1,
      say: ['Work is a mercy. You carry the water, and for a minute you are only a bear carrying water, and not the last plush left in a horror movie. Then you see that there are two buckets. You only have the one bucket.'], do: { 's6': d => { d.b2.visible = true; }, 's9.2': d => { d.look('hero', [-.2, .2, 5.4]); d.look('dog/1', [-.2, .2, 5.4]); }, 's11.5': d => d.look('hero', [7, 1.4, 14]) },
      cam: { 0: { a: [2.0, 1.1, 10.5], b: [-1.4, 1.2, 9.4], l: ['hero', .7], f: [44, 40], dof: .2 }, 's8.6': { a: [-1.2, .55, 4.4], b: [-1.1, .5, 4.6], l: [-.1, .25, 5.4], m: ['hero', .7], f: [46, 44], dof: .25 } } },
    { at: 'yard', s: SEA, h: 10.4, wx: 'fair', wild: 0, cast: { hero: [-.95, 3.4, .1, { sit: 1 }], 'dog/1': [.3, 3.8, .2, { pose: 'sit', wag: .4 }], 'deer/1': [3.2, 17, 3.6, { pose: 'eat' }], 'deer/2': [5.0, 19, 4.3, { pose: 'stand' }], 'hare/1': [-1.5, 12.5, 2.6, { pose: 'stand' }], 'fox/1': [-6, 17, 1.6, { pose: 'stand' }] }, start: d => { d.look('hero', [1, .8, 14]); d.look('dog/1', 'hare/1'); d.go('fox/1', 6, 15, .9); }, lead: .5, tail: 1.0,
      say: ['Day two. You are alive, which is more than the brochure promised. Now you need food, wood, and a weapon that is not a hug.'], do: { 's6.5': d => { d.pose('hero', { sit: 1, reach: 1 }); }, 's8': d => { d.look('deer/2', 'hero'); d.look('hare/1', 'hero'); } },
      cam: { 0: { a: [1.6, 1.5, 1.5], b: [1.2, 1.5, 2.0], l: [0, .8, 12], f: [54, 46], dof: .05 }, 's5.2': { a: [1.2, 1.0, 5.8], b: [.9, 1.0, 5.4], l: ['hero', .75], f: [42, 36], dof: .3 } } }
  ]);
  X('ch2', 'Winter Is Rude', [
    { at: 'yard', s: 2.38, h: 16.6, wx: 'fair', mu: 'sad', mv: .45, cast: { hero: [-3.2, 13.5, .3], orrin: [-4.6, 17.2, 2.8, { snag: 1 }], ada: [-1.9, 17.6, -2.6, { snag: 1 }] }, start: d => { d.look('hero', 'orrin'); d.look('orrin', [0, 3, 30]); d.look('ada', [0, 3, 30]); }, lead: .8, tail: 1.0,
      say: [['h', 'The aspens went yellow all at once, like somebody told them something awful. I asked them what. They looked at each other.']], do: { 's6.6': d => { d.look('orrin', 'ada'); d.look('ada', 'orrin'); } },
      cam: { 0: { a: [-7.4, 1.4, 11.2], b: [-6.4, 1.5, 11.8], l: [-3.2, 1.5, 16], f: [48, 42], dof: .1 }, 's6.4': { a: [-3.1, 1.8, 14.6], b: [-3.2, 1.9, 14.2], l: [-3.2, 1.75, 17.4], f: [50, 46], dof: .1 } } },
    { at: 'yard', s: 2.42, h: 17.4, wx: 'cloudy', cast: { hero: [-.95, 3.3, .1, { sit: 1 }], 'dog/1': [.3, 3.9, 0, { pose: 'sit' }] }, start: d => { d.look('hero', [2, 9, 20]); d.look('dog/1', [2, 9, 20]); const k = P.kit(G, 4), c = k.gy; d.cu = d.act.hero.hold(cushion(), { z: .06 }); void c; for (let i = 0; i < 9; i++) wait(.6 + i * .55 + Math.random() * .3, () => S.tn(.34, 520 + Math.random() * 90, 430, .05, { type: 'sawtooth', bp: 900, rev: .8 })); }, lead: .6, tail: 1.0,
      say: [['h', 'Geese going over, heading south, screaming. They have the right idea. I have two paws, one axe and maybe six weeks. I am also screaming, but indoors, and into a cushion, who is taking it personally.']], do: { 's8.6': d => { d.pose('hero', { sit: 1, raise: .55, hunch: .8 }); d.look('hero', [-.9, .4, 6]); d.look('dog/1', 'hero'); } },
      cam: { 0: { a: [2.6, .9, 7.4], b: [2.0, 1.0, 6.6], l: ['hero', .72], f: [46, 38], dof: .25 }, 's8.4': { a: [-.1, 1.1, 5.3], b: [-.2, 1.05, 5.0], l: ['hero', .68], f: [44, 36], dof: .35 } } },
    { at: 'yard', s: 2.5, h: 19.5, wx: 'clear', mu: 'creep', mv: .7, cast: { hero: [-.95, 5.2, .1], orrin: [1.6, 11.6, PI + .15, { snag: 1 }] }, start: d => { d.look('hero', [-3, 1.2, 14]); d.look('orrin', [3, 3, 0]); }, shine: .3, lead: .6, tail: 1.6, lamp: [[-.6, 1.8, 3.4], 3, 0xffb070, 0],
      say: ['Get ready for winter. Also, do not look now, but one of those trees has a face. I said do not look now.'], do: { 's5.6': d => { d.look('hero', 'orrin'); }, 's7.2': d => { d.look('orrin', 'hero'); }, 's8.6': d => d.pose('orrin', { raise: .6 }) },
      cam: { 0: { a: [.5, 1.65, 2.9], b: [.3, 1.6, 3.5], l: [.2, 1.3, 11], f: [54, 46], dof: .05 }, 's5.4': { a: [.2, 1.8, 8.6], b: [.7, 1.9, 9.8], l: ['orrin', .88], f: [44, 28], dof: .25 } } }
  ]);
  X('ch3', 'Snowed In With Yourself', [
    { at: 'yard', s: 3.4, h: 12.4, wx: 'cloudy', mu: 'creep', mv: .45, cast: { hero: [-.95, 4.4, .1], ...Object.fromEntries([['pet', 5.6, 9.0], ['tam', 6.3, 9.2], ['wick', 4.9, 9.4], ['button', 7.0, 9.0], ['also', 7.6, 9.4]].map(([k, x, z]) => [k, [x, z, -2.2, { peek: 1, hunch: .8 }]])), orrin: [6.4, 11.0, -2.3, { hunch: 1 }] }, start: d => { d.look('hero', [-4, 1.5, 16]); for (const k of ['pet', 'tam', 'wick', 'button', 'also', 'orrin']) d.look(k, 'hero'); }, shine: .3, lead: .8, tail: 1.0,
      say: [['h', 'It quit snowing around noon and the whole place went quiet. Not peaceful quiet. The kind where eleven people are behind a sofa and it is not your birthday.']], do: { 's5': d => { d.look('hero', [2, 1, 12]); d.face('hero', [6, 9]); } },
      cam: { 0: { a: [-4.6, 1.5, 9.0], b: [-3.6, 1.45, 8.0], l: ['hero', .8], f: [48, 42], dof: .2 }, 's5.2': { a: [.6, 1.7, 3.3], b: [1.2, 1.65, 3.9], l: [6.2, .9, 9.4], f: [42, 26], dof: .05 } } },
    { at: 'in', s: 3.42, h: 6.2, wx: 'snow', cast: { hero: [.42, .42, -2.2, { sit: 1, hunch: .5 }], 'dog/1': [-.32, .98, -2.6, { pose: 'sit' }] }, start: d => { d.look('hero', [.1, 2.4, .3]); d.look('dog/1', [.1, 2.4, .3]); wait(1.5, () => S.thud()); wait(3.2, () => S.nz(1.4, 'lowpass', 300, 160, 1, .3, { a: .3 })); }, lamp: [[-1.1, 1.5, .2], 1.5, 0xffb070, 0], lead: .5, tail: .6,
      say: [['h', 'Nineteen below by my best guess. I slept in everything I own. Tick slept on top of that. Something slept on top of the roof. In the morning it had folded the snow.']],
      cam: { 0: { a: [-1.25, 1.2, -.75], b: [-1.05, 1.1, -.55], l: [.12, .68, .6], f: [60, 52], dof: .15 } } },
    { at: 'yard', s: 3.45, h: 19.3, wx: 'snow', mu: 'march', mv: .5, cast: { hero: [-.95, 3.6, .05], 'dog/1': [.1, 3.9, .1, { pose: 'sit' }], 'wolf/1': [-3.2, 12.6, 2.9, { pose: 'sit' }], 'wolf/2': [-2.1, 13.0, 3.0, { pose: 'sit' }], pet: [-.9, 12.6, PI], tam: [-.1, 12.8, PI], wick: [.7, 12.6, PI], mother: [2.2, 13.4, PI - .1, { reach: .4 }], orrin: [3.8, 13.0, PI - .2] }, start: d => { for (const k of ['pet', 'tam', 'wick', 'mother', 'orrin', 'wolf/1', 'wolf/2']) d.look(k, 'hero'); d.look('hero', 'mother'); d.act.mother.hold(P.plate(G, 1), { z: .05 }); }, shine: .6, lamp: [[-.5, 2.0, 5.5], 7, 0xffb878, 0], lead: .6, tail: 1.2,
      say: ['Keep the stove lit. Keep the dog fed. And if the wolves, the little ones and the lady with the antlers all come at once, you are out of chairs.'], do: { 's7': d => d.look('hero', 'dog/1') },
      cam: { 0: { a: [-1.6, 1.2, 5.6], b: [-1.4, 1.25, 5.3], l: ['hero', .8], f: [44, 40], dof: .25 }, 's4.2': { a: [.5, 1.75, 3.6], b: [.2, 1.95, 2.9], l: [.4, .95, 12.8], f: [40, 48], dof: 0 } } }
  ]);
  X('ch4', 'The Big Thaw', [
    { at: 'lake', s: .16, h: 8.6, wx: 'fair', mu: 'theme', mv: .5, cast: { hero: [0, 27, PI, { hunch: 1 }], 'dog/1': [1.4, 27.6, PI, { pose: 'sit', wag: .3 }] }, start: d => { d.look('hero', [0, -.4, 25.4]); d.look('dog/1', 'hero'); for (let i = 0; i < 6; i++) wait(1 + i * 1.3, () => S.tn(.5, 140 + Math.random() * 60, 80, .16, { rev: 1, lp: 400 })); }, lead: .8, tail: 1.0,
      say: [['h', 'The snow is letting go. Something under the ice is gurgling, and it is either spring or my stomach. I made it through the winter. I would like a word with whoever designed it. I have notes.']], do: { 's5.8': d => { d.pose('hero', {}); d.look('hero', 'dog/1'); }, 's9': d => d.look('hero', [3, 6, 0]) },
      cam: { 0: { a: [3.4, .9, 24.2], b: [2.6, .95, 24.9], l: ['hero', .6], f: [48, 40], dof: .15 }, 's6': { a: [-1.4, 1.3, 25.2], b: [-1.2, 1.3, 25.4], l: ['hero', .84], f: [42, 36], dof: .3 } } },
    { at: 'yard', s: .2, h: 18.0, wx: 'fair', mu: 'grand', mv: .55, cast: { hero: [-.95, 3.3, .1, { sit: 1 }], 'dog/1': [.25, 3.8, .3, { pose: 'lie', wag: .3 }], orrin: [6.6, 13.2, -2.6, { snag: 1 }], pet: [5.4, 12.4, -2.7, { peek: 1 }], 'deer/1': [-4.5, 16, 2.4, { pose: 'eat' }], 'horse/1': [3.0, 9.6, -2.2, { pose: 'eat' }] }, start: d => { d.look('hero', [-.6, .7, 4.4]); d.look('pet', 'hero'); d.look('orrin', 'hero'); }, lead: .8, tail: 1.8,
      say: [['h', 'To whoever sewed me: I am still here. That is the letter. I am still here, the ice is going out on the lake, and nobody has eaten me yet, though one of them did ask. Five stars. Would be stitched again.']], do: { 's8.6': d => { d.look('hero', 'pet'); }, 's10.5': d => { d.pose('pet', { raise: .8 }); d.pose('hero', { sit: 1, raise: .5 }); } },
      cam: { 0: { a: [1.3, 1.1, 5.8], b: [.9, 1.1, 5.4], l: ['hero', .72], f: [42, 34], dof: .35 }, 's8.4': { a: [-3.2, 1.7, 1.6], b: [-4.6, 3.4, -.6], l: [1.4, .9, 9], f: [48, 58], dof: 0 } } }
  ]);
  return C;
}

// put the scenes into the film where they belong
export function splice(L, D) { const C = scenes(D), at = {}; for (const id in PLACE) { const [c, s] = PLACE[id]; if (!C[id] || !L[c]) continue; ((at[c] ||= {})[s] ||= []).push(id); } for (const c in at) { const out = []; L[c].shots.forEach((S, i) => { for (const id of at[c][i] || []) for (const q of C[id].shots) { q.sc = id; out.push(q); } out.push(S); }); for (const k in at[c]) if (+k >= L[c].shots.length) for (const id of at[c][k]) for (const q of C[id].shots) { q.sc = id; out.push(q); } L[c].shots = out; } return L; }
