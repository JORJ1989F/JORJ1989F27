// The script of the story film: what is said, who stands where, and what the camera does about it.
// say: [who, line, {p: pause before, f: what happens on the line}]. A plain string is the narrator.
// cam: keyed by the line it starts on ('s2.5' is seconds). a to b is where the camera goes, l to m is what it looks at, f is the lens.
// Written for this game. Produced by Jack Orville Rose Jr
import { props as P } from './kin.js';

const PI = Math.PI;
export function reel(D) {
  const G = D.G, S = G.snd, C = [], X = (n, shots, o = {}) => C.push({ n, shots, ...o });
  const knock = (n = 3, v = .9) => () => S.knock(n, .2, v), giggle = (p = .3, v = .7) => () => S.giggle(p, v), wh = (w = 0, v = 1, p = 0) => () => D.whistle(w, v, p);
  const lantern = (k = 'hero') => D.act[k].hold(P.lantern(G), { up: .20, z: .02 });

  // ================================================================ Prologue
  X('Plush Hill', [
    { at: 'yard', s: 2.35, h: 20.7, wx: 'clear', mu: 'theme', mv: .8, lead: 5.6, tail: 1.2, warm: 8,
      say: ['High in the green hills, nine miles from the nearest road, there is a cabin.', 'It is ten feet long, and ten feet wide, and it has one door, and the door sticks.', ['n', 'In the cabin lives a bear.', { p: .5 }]],
      do: { 's0.8': d => d.big('Plush Hill', 'The whole story\nProduced by Jack Orville Rose Jr'), 's5.2': d => d.big(null) },
      cam: { 0: { a: [-26, 19, 44], b: [-7.5, 2.1, 15.5], l: [2, 9, -14], m: [-1.2, 1.35, 0], f: [58, 40], ease: 'io', dof: .15 } } },
    { at: 'in', s: 2.35, h: 20.7, wx: 'clear', cast: { hero: [.42, .42, -2.2, { sit: 1 }], 'dog/1': [-.32, .98, -2.6, { pose: 'sit' }] }, tail: 1.6, lamp: [[-1.1, 1.5, .2], 1.5, 0xffb070, 0],
      say: ['He is stuffed, which is not unusual. Most people are.', 'He has a stove, and a lantern, and eleven tins of beans, and a dog called Tick.', ['n', 'And he is being hunted.', { p: .6 }]],
      start: d => d.look('hero', [-1.05, .7, -1.1]), do: { 2: d => { knock(3, 1)(); setTimeout(() => { if (!d.on || !d.act.hero) return; d.look('hero', [-.93, 1.2, 1.9]); d.face('hero', [-.93, 1.9]); if (d.act['dog/1']) d.act['dog/1'].want = { pose: 'sit' }; }, 420); d.score('creep', 1, .6); } },
      cam: { 0: { a: [-1.25, 1.25, -.55], b: [-1.0, 1.05, -.35], l: [.12, .62, .6], f: [58, 50], dof: .2 }, 2: { a: [-1.3, 1.05, -.1], b: [-1.2, 1.02, .0], l: ['hero', .70], f: [50, 42], dof: .4 } } },
    { at: 'yard', s: 2.35, h: 20.9, wx: 'clear', cast: { orrin: [4.6, -9, .1, { snag: 1 }], stilt: [9.6, -12, -.2, { snag: 1 }], ada: [-6.5, -11, .3, { snag: 1 }], wick: [.55, 3.05, PI + .1, { peek: 1 }] }, shine: .7, tail: .9,
      say: ['Every night, something knocks. Something laughs. Something stands at the edge of the trees, and counts as a tree, until you count the trees.', ['n', 'This is a horror story. I ought to tell you that now, before anybody gets attached.', { p: .4 }], ['n', 'Nearly everybody in it is adorable.', { p: .5 }]],
      do: { 's2.6': giggle(-.5, .6), 1: d => { d.look('wick', [2.4, 1.0, 9]); } },
      cam: { 0: { a: [3, 1.5, 7], b: [4.8, 1.7, 1], l: [5.4, 2.2, -10], f: [40, 30], dof: .2 }, 1: { a: [3.4, 1.5, 7.2], b: [2.2, 1.2, 5.6], l: ['wick', .8], f: [38, 26] } } }
  ], { k: 'The whole story', quiet: 1 });

  // ================================================================ 1
  X('Two Weeks', [
    { at: 'set', set: 'cubicle', mu: 'march', mv: .45, cast: { clerk: [-1.35, 1.34, PI, { sit: 1 }, { lift: .34 }] }, warm: 6,
      say: ['He did not always live in the woods. He used to work in an office.', 'He was in soft goods. Well. He WAS soft goods. He worked in the department.', 'He had a chair, and a stapler, and a small photograph of a view.'],
      do: { 's1': () => { for (let i = 0; i < 26; i++) S.nz(.02, 'bandpass', 2600, 1800, 3, .05, { at: i * .16 + Math.random() * .05 }); } },
      cam: { 0: { a: [6.5, 5.2, 7.6], b: [2.6, 2.7, 4.4], l: [-2, .8, -.6], m: ['clerk', .8], f: [62, 46], dof: .1 }, 2: { a: [-2.35, 1.35, .15], b: [-2.15, 1.35, .30], l: ['clerk', .86], f: [44, 38], dof: .5 } } },
    { at: 'set', set: 'cubicle', cast: { clerk: [-1.35, 1.34, PI * .55, { sit: 1 }, { lift: .34 }], boss: [1.55, 1.9, [-1.35, 1.3]] }, start: d => { d.look('clerk', 'boss'); d.look('boss', 'clerk'); }, 
      say: [['j', 'It’s the moths, you see. They’ve been spotted in Wool.'], ['j', 'Everybody’s to go home. Only for two weeks.'], ['h', 'Two weeks?'], ['j', 'Two weeks. To slow the moths.'], ['n', 'Everybody took their coats. Nobody took their chair. That is the sort of thing you only think about afterwards.', { p: .3 }]],
      do: { 4: d => d.go('boss', 7, 2.3, 1.4) },
      cam: { 0: { a: [-2.5, 1.75, 2.5], b: [-2.35, 1.72, 2.45], l: ['boss', .86], f: [34, 31] }, 2: { a: [.55, 1.5, 2.35], b: [.4, 1.5, 2.25], l: ['clerk', .9], f: [34, 30] }, 3: { a: [-2.4, 1.72, 2.5], l: ['boss', .86], f: [30] }, 4: { a: [2.6, 3.6, 5.6], b: [4.4, 5.4, 8.0], l: ['clerk', .7], f: [48, 56], dof: 0 } } },
    { at: 'set', set: 'home', cast: { hero: [.95, .78, PI / 2 + .1, { sit: 1 }, { lift: .30 }], 'dog/1': [.1, .5, 1.0, { pose: 'lie' }] }, start: d => d.look('hero', [2.3, 1.25, 1.5]),
      say: ['It was not two weeks.', 'He worked from the bed, and then he worked from the table. And then one morning there was not any work, and he went on sitting at the table, in case.'],
      cam: { 0: { a: [2.25, 1.55, 2.85], b: [2.2, 1.4, 2.4], l: ['hero', .72], f: [54, 44], dof: .2 } } },
    { at: 'set', set: 'mail', mu: 'sad', mv: .4, cast: { hero: [1.15, 1.85, 1.9, {}], 'dog/1': [-.1, .9, .9, { pose: 'sit' }] }, start: d => d.look('hero', [2.3, 1.0, .9]), tail: .9,
      say: ['Letters came. He did not open them. If you do not open them, they have not happened. That is just science.', ['n', 'One of them had happened quite a lot.', { p: .3 }], ['n', 'In the spring, the bank gave the house away. They gave him away with it. “Donated” is the word that they use. It is a lovely word. You want to watch out for it.', { p: .3 }]],
      do: { 's1.2': () => S.page(), 's2.4': () => S.page(), 1: () => S.thud(), 2: d => d.look('hero', [2.0, 1.35, 3.1]) },
      cam: { 0: { a: [2.2, 1.6, .1], b: [2.15, 1.5, .55], l: [.8, .95, 1.75], f: [56, 48], dof: .2 }, 2: { a: [2.1, 1.35, 3.0], b: [1.95, 1.4, 2.75], l: ['hero', .88], f: [46, 36] } } },
    { at: 'set', set: 'bridge', cast: { hero: [-1.55, -.75, .9, { sit: 1 }], 'dog/1': [-2.3, -.2, 1.0, { pose: 'lie' }] }, tail: 1.6, start: d => d.look('hero', [.2, .9, 0]),
      say: ['So for a while he lived underneath a motorway, with a blanket, and a tin, and the rain going by on both sides like curtains.', ['n', 'And every night, when it had gone quiet, he whistled. He did not know why he did it. Two notes. Up, and then down.', { p: .3 }], ['n', 'Nobody answered. It was the wrong hill.', { p: 2.1 }]],
      do: { 's0.2': () => S.nz(9, 'highpass', 2400, 2300, .4, .10, { a: 1 }), 2: () => { } }, run: (d, t) => { const q = d.S.L[1]; if (t > q.e + .25 && !d.did.w) { d.did.w = 1; d.whistle(0, .9, 0); } },
      cam: { 0: { a: [4.6, 1.5, 4.4], b: [2.6, 1.2, 2.6], l: [-.6, .9, -.3], f: [52, 46], dof: .15 }, 1: { a: [1.0, 1.05, 1.9], b: [.35, 1.1, 1.05], l: ['hero', .84], f: [38, 30] } } },
    { at: 'set', set: 'yard', mu: 'march', mv: .5, cast: { hero: [2.35, 2.5, .55], 'dog/1': [1.25, 3.0, .6, { pose: 'sit', wag: .6 }] }, start: d => { d.look('hero', [3.6, 6.8, 5.4]); d.look('dog/1', [3.6, 6.4, 5.4]); }, tail: .7,
      say: [['g', 'Three hundred. And I’m not throwing in the spare.'], 'A giraffe sold him a truck. I am afraid that we cannot show you the giraffe. We did try. There was a great deal of giraffe.', ['h', 'Does it run?'], ['g', 'It runs AWAY, mostly.']],
      cam: { 0: { a: [3.7, 5.2, 5.6], b: [3.6, 4.7, 5.3], l: ['hero', .7], f: [40, 38], dof: .4 }, 1: { a: [6.0, 1.0, 6.0], b: [5.4, 1.0, 5.4], l: [1.2, 1.3, 1.4], m: [1.6, 1.5, 1.6], f: [50, 46], dof: .15 }, 2: { a: [3.5, 1.45, 4.5], l: ['hero', .86], f: [32, 29] }, 3: { a: [3.8, 5.6, 5.6], b: [3.8, 5.8, 5.7], l: ['hero', .7], f: [40] } } },
    { at: 'truck', s: 1.1, h: 19.2, wx: 'fair', mu: 'grand', mv: .5, cast: { hero: [2.2, 3.2, 2.7], 'dog/1': [3.1, 3.4, 2.8, { pose: 'stand', wag: .5 }] }, tail: .8,
      say: ['He filled it up with boards and beans, and he drove until the road gave up. And then he got out, and he walked, the way that you walk when you have done it before.', ['n', 'He told himself that he had picked the place off a map. It is not ON the map. He would remember that later.', { p: .2 }]],
      do: { 1: d => { d.go('hero', 8.5, -9, 1.2); d.go('dog/1', 9.6, -9, 1.3); } },
      cam: { 0: { a: [-5.6, 1.0, 9.2], b: [-3.2, 1.3, 8.4], l: [.8, 1.6, 1.0], f: [50, 44], dof: .1 }, 1: { a: [1.2, 1.4, 7.4], b: [1.2, 3.4, 8.6], l: ['hero', .8], f: [36, 32], dof: .2 } } },
    { at: 'yard', s: 1.25, h: 10.4, wx: 'fair', cast: { hero: [2.75, 6.1, PI], 'dog/1': [1.4, 6.6, 2.0, { pose: 'sit', wag: .4 }] }, tail: 1.0,
      say: ['He built a cabin that summer. He had spent years in small chairs, learning how to take up less room, and he was very good at it. So he built it ten feet by ten.', 'But he put the shelves up very high, and he could not have told you why. And he hit his head on the door every night, and he blamed the door.'],
      run: (d, t) => { const a = d.act.hero, k = (t % 1.9) / 1.9; a.want = k < .45 ? { raise: 1 } : k < .62 ? { reach: 1 } : {}; if (k > .5 && d.ax !== Math.floor(t / 1.9)) { d.ax = Math.floor(t / 1.9); if (t > 1) S.chop(1); } },
      cam: { 0: { orb: [15, 12, 5.4, 3.2, .75, .15], o: [0, 0, 2], l: [.4, 1.5, 1.5], f: [44, 40], dof: 0 }, 1: { a: [1.1, 1.6, 4.05], b: [1.35, 1.5, 4.15], l: ['hero', .80], f: [50, 42], dof: .3 } } }
  ]);

  // ================================================================ 2
  X('A Light Sort of Dog', [
    { at: 'yard', s: 1.3, h: 9.2, wx: 'fair', mu: 'theme', mv: .55, cast: { 'dog/1': [-2.4, 8.2, .3, { pose: 'sit', wag: .7, pant: .5 }], hero: [-3.6, 7.6, .3] }, start: d => { d.look('hero', 'dog/1'); d.look('dog/1', [-1.6, .7, 12]); }, 
      say: ['And he had Tick.', 'Tick is a black and white dog, and he is the best dog in the world. I know that everybody says that. The others are mistaken.', 'He is a very light dog. He does not leave any tracks in the snow. He has not finished a bowl of food in four years.', ['n', 'The bear thought that this was manners.', { p: .2 }]],
      do: { 1: () => S.bark(1, 0, .4), 3: d => { d.look('hero', [-1, 1.4, 12]); } },
      cam: { 0: { a: [-1.3, .45, 11.6], b: [-1.7, .5, 10.4], l: ['dog/1'], f: [34, 28], dof: .8 }, 2: { a: [-.2, .8, 11.6], b: [-.9, 1.0, 11.0], l: [-3.0, .75, 7.9], f: [40, 36], dof: .4 }, 3: { a: [-2.3, 1.45, 10.4], b: [-2.6, 1.45, 10.0], l: ['hero', .86], f: [30, 27] } } },
    { at: 'yard', s: 1.3, h: 18.4, wx: 'fair', cast: { hero: [-1.4, 5.6, .35], 'dog/1': [-.2, 6.2, .3, { pose: 'sit', wag: .7 }] }, tail: .8,
      say: ['Every evening, the bear throws a stick.', ['n', 'Tick watches it go. He watches it very hard. And the bear walks out across the grass, and he gets the stick, and he walks back, and he tells him that he is a good boy.', { p: .8 }]],
      do: { 's0.9': d => d.pose('hero', { raise: 1 }), 's1.9': d => { d.pose('hero', { reach: 1 }); S.whoosh(); d.look('dog/1', [2.2, .6, 16]); }, 's2.8': d => d.pose('hero', {}), 1: d => { d.go('hero', 2.2, 13.6, 1.5); }, 's10.5': d => { d.go('hero', .3, 7.4, 1.5); }, 's14.5': d => { d.look('hero', 'dog/1'); } },
      cam: { 0: { a: [3.8, 1.2, 12.8], b: [3.4, 1.2, 12.0], l: [-.6, 1.0, 5.8], f: [40, 38], dof: .2 }, 1: { a: [-3.4, .9, 4.2], b: [-3.8, 1.1, 3.6], l: [.4, .9, 9], m: [-.2, .8, 7.4], f: [42, 40], dof: .15 } } },
    { at: 'pine', s: 1.3, h: 19.0, wx: 'fair', cast: { 'dog/1': [.85, .2, .5, { pose: 'lie' }], hero: [-1.9, 1.5, .8] }, start: d => { d.look('hero', 'dog/1'); }, tail: .9,
      say: ['There is a little heap of stones under the big pine. The bear does not remember stacking it. He calls it “landscaping.”', 'Tick likes to lie down next to it, and sigh, and look at him, and sigh louder.', ['n', 'Tick has got something that he has been meaning to mention.', { p: .4 }], ['n', 'There has never been a good moment.', { p: .4 }]],
      do: { 1: () => S.whine(0), 2: d => d.look('dog/1', [2.6, .7, 5]) },
      cam: { 0: { a: [4.4, 1.7, 5.4], b: [3.2, 1.0, 4.2], l: [.1, .5, .1], f: [46, 40], dof: .2 }, 2: { a: [2.3, .5, 2.5], b: [1.9, .5, 1.9], l: ['dog/1'], f: [32, 25], dof: .9 } } }
  ]);

  // ================================================================ 3
  X('Things That Knock', [
    { at: 'yard', s: 2.2, h: 20.8, wx: 'clear', mu: 'creep', mv: .7, cast: { hero: [-.95, 4.4, .25], 'dog/1': [-1.9, 4.9, .3, { pose: 'stand' }], orrin: [7, 25, PI, { snag: 1 }], ada: [-8, 27, PI, { snag: 1 }] }, start: () => lantern(), lamp: ['hero', 6], keepTrees: null, tail: 1.0,
      say: ['The first night, something whistled, a long way off.', ['n', 'Two notes. Up, and then down. It was the whistle that he used for Tick. It was a little bit flat.', { p: 1.5 }]],
      run: (d, t) => { if (t > d.S.L[0].e + .2 && !d.did.w) { d.did.w = 1; d.whistle(.9, .5, .5); } }, do: { 1: d => { d.look('hero', [6, 1.5, 24]); d.look('dog/1', [6, 1, 24]); } },
      cam: { 0: { a: [2.6, 1.1, 10.6], b: [1.7, 1.2, 9.4], l: ['hero', .72], f: [42, 38], dof: .4 }, 1: { a: [-2.5, 2.1, 1.9], b: [-2.3, 2.0, 2.5], l: [1.8, 1.3, 14], f: [50, 44], dof: 0 } } },
    { at: 'yard', s: 2.2, h: 21.4, wx: 'clear', cast: { pet: [.45, 3.05, 2.2, { hunch: .3 }], tam: [1.35, 3.0, -2.3] }, shine: .6, start: d => { d.look('pet', [.9, 1.45, 1.9]); d.look('tam', [.9, 1.45, 1.9]); }, lead: .3, tail: .8,
      say: ['The second night, something knocked. So he did the sensible thing. He got underneath the blanket, and he pretended to be a blanket.', ['p', 'Is he IN?', { p: .4 }], ['t', 'He’s pretending to be a blanket.'], ['p', 'Is he any good?'], ['t', '…He’s quite good.', { p: .5 }]],
      do: { 's0.1': knock(3, 1), 1: d => { d.look('pet', 'tam'); d.face('pet', 1.25); }, 2: d => { d.look('tam', 'pet'); d.face('tam', -1.2); }, 4: d => { d.look('tam', [.9, 1.45, 1.9]); d.look('pet', [.9, 1.45, 1.9]); d.face('tam', PI + .3); d.face('pet', PI - .3); } },
      cam: { 0: { a: [4.6, 1.6, 8.4], b: [3.4, 1.3, 6.6], l: [.85, 1.0, 2.6], f: [40, 36], dof: .3 }, 1: { a: [1.72, 1.05, 4.35], b: [1.6, 1.05, 4.2], l: ['pet', .8], f: [38, 35] }, 2: { a: [.32, 1.08, 4.5], b: [.40, 1.08, 4.35], l: ['tam', .8], f: [38, 35] }, 4: { a: [.8, 1.0, 5.0], b: [.8, 1.0, 4.6], l: [.85, .85, 3.0], f: [34, 30] } } },
    { at: 'yard', s: 2.22, h: 8.0, wx: 'fair', mu: 'theme', mv: .5, cast: { hero: [-.75, 2.55, 1.2] }, start: d => { d.pl = d.prop(P.plate(G), .42, .02, 3.15, .4); d.look('hero', [.42, .1, 3.15]); }, tail: .7,
      say: ['In the morning there was a plate on the porch. There was a cloth on the plate, and a stone on the cloth, so that it would not blow away.', ['n', 'And there was a card.', { p: .2 }], ['p', '“Sorry about the nocking.”', { as: 'The card', p: .5 }]],
      do: { 1: d => { d.pl.visible = false; d.prop(P.plate(G, 1), .42, .02, 3.15); card(d, ['SORRY ABOUT', 'THE NOCKING.'], .80, 3.32, .25); d.pose('hero', { hunch: .8 }); S.page(); } },
      cam: { 0: { a: [2.7, 1.6, 6.4], b: [1.6, .8, 5.0], l: [.1, .7, 2.8], m: [.35, .35, 3.0], f: [44, 38], dof: .3 }, 1: { a: [1.05, .62, 4.55], b: [.95, .5, 4.25], l: [.66, .10, 3.24], f: [40, 34], dof: .5 } } },
    { at: 'in', s: 2.22, h: 8.3, wx: 'fair', cast: { hero: [.36, -.12, -.72] }, tail: .5, start: d => d.look('hero', [-.93, 1.3, 1.9]), lamp: [[-1.0, 1.7, 1.0], 1.6, 0xffc890, 0],
      say: ['He ate the biscuit standing up, with the door locked. It was an excellent biscuit. That is how it starts, in every book.'],
      do: { 's0.6': () => S.eat(), 's3.2': () => S.eat() }, run: (d, t) => { d.act.hero.want = { reach: .5 + .2 * Math.sin(t * 6) }; const a = d.act.hero; a.talkT = .1; a.amp = .25 + .25 * Math.sin(t * 9); },
      cam: { 0: { a: [-1.2, 1.45, 1.45], b: [-1.05, 1.42, 1.25], l: ['hero', .80], f: [50, 42], dof: .3 } } },
    { at: 'yard', s: 2.25, h: 17.8, wx: 'cloudy', mu: 'creep', mv: .55, cast: { orrin: [6.4, 1.2, .2, { snag: 1 }], hero: [2.6, 6.4, 2.6] }, start: d => { d.look('hero', [6.4, 2.2, 1.2]); d.act.orrin.lookAt = null; }, tail: .8,
      say: ['He began to count the trees behind the woodpile. There were fourteen. Some days, there were fifteen.', 'On the days when there were fifteen, the fifteenth one had its eyes shut, to help.', ['h', 'Good… evening.', { p: .5 }], ['o', 'Evening.', { p: 1.2 }], ['n', 'He went indoors, and he did not come out until Thursday.', { p: .6 }]],
      do: { 3: d => { d.look('orrin', 'hero'); d.act.orrin.tilt = .2; }, 4: d => { d.go('hero', -.9, 3.0, 5.5); S.gasp(); } },
      cam: { 0: { a: [.6, 1.7, 9.6], b: [1.2, 1.7, 8.8], l: ['hero', .86], m: [5.6, 1.8, 1.6], f: [38, 36], dof: .1 }, 2: { a: [4.6, 1.5, 4.6], b: [4.4, 1.5, 4.5], l: ['hero', .88], f: [34, 30] }, 3: { a: [4.4, 1.2, 5.2], b: [4.8, 1.1, 4.6], l: ['orrin', .88], f: [36, 28], roll: .05 }, 4: { a: [9.5, 3.2, 9.5], b: [9.8, 3.4, 9.8], l: [2.6, 1.2, 4.4], f: [40], dof: 0 } } },
    { at: [70, 40, .6], clear: [0, -9, 0, 46, 4.5], s: 2.25, h: 20.6, wx: 'clear', mu: 'chase', mv: .75, cast: { hero: [0, 0, 0], pet: [-1.4, -4.4, 0], tam: [.9, -5.4, 0], button: [-.3, -6.6, 0], also: [2.0, -7.2, 0] }, start: () => lantern(), lamp: ['hero', 7], shine: .7, tail: 1.0,
      say: ['It would be wrong to say that they chased him. He ran, and they happened to be going the same way, faster, laughing.', ['p', 'WAIT! You dropped your HAT!'], ['n', 'He did not hear that part. He was screaming.', { p: .2 }]],
      do: { 's0.1': d => { for (const [k, x] of [['hero', 0], ['pet', -1.4], ['tam', .9], ['button', -.3], ['also', 2.0]]) d.go(k, x * .6, 60, k === 'hero' ? 4.3 : 4.5); }, 's1': giggle(-.3, .8), 's2.4': giggle(.4, .8), 's4.6': giggle(0, .9), 2: () => S.scream(0, .35) },
      cam: { 0: { a: ['hero', .8, 1.5, .15, 3.6], l: ['hero', .75], f: [48, 44], sh: 2.2, soft: 9, dof: .2 }, 1: { a: ['pet', .8, -1.0, .1, 2.2], l: ['pet', .8], f: [44], sh: 2.4, soft: 10, dof: .3 }, 2: { a: ['hero', .8, -.4, -.05, 1.9], l: ['hero', .86], f: [46, 42], sh: 2.6, soft: 12, dof: .4 } } },
    { at: 'yard', s: 2.3, h: 7.6, wx: 'fair', mu: 'theme', mv: .5, cast: { hero: [-.75, 2.55, 1.0] }, start: d => { d.prop(P.plate(G, 1), .30, .02, 3.15); card(d, ['I AM PET. I LIVED', 'UNDER YOUR FLOOR.', 'YOU ARE LOW ON BEANS.'], .72, 3.32, .25, .36, .24); d.look('hero', [.6, .2, 3.3]); d.pose('hero', { hunch: .7 }); }, tail: .3,
      say: ['There were more plates. There was cake, from somebody called Pet, who had been living under his floor, and who wished him to know that he was low on beans.', ['n', 'He checked. He was low on beans.', { p: .2 }]],
      cam: { 0: { a: [1.6, 1.0, 5.2], b: [1.2, .7, 4.6], l: [.45, .25, 3.1], f: [40, 34], dof: .4 }, 1: { a: [1.3, 1.25, 3.5], l: ['hero', .84], f: [40, 37] } } },
    { at: 'yard', s: 2.33, h: 7.9, wx: 'fair', cast: { hero: [-.70, 2.6, 1.0], 'dog/1': [-1.5, 3.3, 1.2, { pose: 'sit' }] }, start: d => { d.prop(P.plate(G), .30, .02, 3.1); card(d, ['PLEASE TICK ONE.', '☐ I LIKE GRAVY', '☐ I LOVE GRAVY'], .74, 3.30, .25, .36, .24); d.look('hero', [.7, .2, 3.3]); d.look('dog/1', [.7, .1, 3.3]); }, tail: .8,
      say: ['There was a form to fill in. “Please tick one. I like gravy. I love gravy. And kindly write down how tall you are, sitting down.”', ['n', 'He decided that that one was for the coffin.', { p: .3 }]],
      do: { 1: d => d.look('hero', [1.6, 1.5, 7]) },
      cam: { 0: { a: [1.5, .9, 4.9], b: [1.25, .6, 4.45], l: [.62, .16, 3.2], f: [36, 30], dof: .5 }, 1: { a: [1.55, 1.35, 3.55], b: [1.4, 1.35, 3.5], l: ['hero', .84], f: [38, 34] } } }
  ]);

  // ================================================================ 4
  X('The Third Night', [
    { at: 'in', s: 2.34, h: 2.2, wx: 'clear', mu: 'creep', mv: .65, door: 1, cast: { hero: [.55, -.62, -.5, { sit: 1 }, { lift: .32 }] }, start: d => d.look('hero', [-.93, .6, 2.2]), tail: .8, lead: 1,
      say: ['On the third night he woke up, and his feet were cold.', ['n', 'The door was open. There was a warm place on the blankets, about the size of a dog. And it was going.', { p: .4 }]],
      cam: { 0: { a: [-1.2, 1.1, 1.1], b: [-.9, 1.1, .8], l: ['hero', .8], f: [46, 40], dof: .3 }, 1: { a: [-.35, 1.55, -1.25], b: [-.45, 1.45, -.75], l: [-.93, 1.0, 2.2], f: [60, 52], dof: 0 } } },
    { at: 'yard', s: 2.34, h: 2.3, wx: 'clear', door: 1, cast: { hero: [-.93, 2.7, .1], pet: [4.2, 15, 1.0], tam: [6.2, 18, 1.0], orrin: [9.5, 22, 1.0] }, start: () => { lantern(); D.look('hero', [5, 1, 18]); }, lamp: ['hero', 5], shine: .8, tail: 1.3, lead: 1.9,
      say: ['Out past the woodpile, somebody whistled. It was perfect. It was exactly his.', ['h', 'Tick?', { p: .4 }], ['p', 'SHHHH!', { p: 1.3 }], ['n', 'said a small voice, much louder than anybody else had said anything.']],
      do: { 's0.4': wh(0, .9, .5), 's0.2': d => { d.go('pet', 14, 30, 3.8); d.go('tam', 16, 32, 3.8); d.go('orrin', 20, 36, 2.8); }, 2: giggle(.6, .4) },
      cam: { 0: { a: [-2.6, 2.1, 1.7], b: [-2.4, 2.0, 2.3], l: [2.6, 1.2, 14], f: [50, 42], dof: 0 }, 1: { a: [.4, 1.35, 5.6], b: [.2, 1.35, 5.2], l: ['hero', .86], f: [34, 29] }, 3: { a: [-5, 2.2, 9], b: [-7, 4.4, 13], l: ['hero', .7], f: [44, 50], dof: 0 } }, echo: .25 },
    { at: 'pine', s: 2.36, h: 8.4, wx: 'fog', mu: 'sad', mv: .5, cast: { hero: [-.15, 1.35, PI] }, start: d => { G.tale.heap.visible = false; G.tale.open.visible = true; d.look('hero', [0, 0, 0]); d.pose('hero', { hunch: .6 }); }, tail: .7,
      say: ['In the morning he went to the big pine. The stones were thrown all about, and there was a hole. It was about the size of a mitten.', ['n', '“What an odd size for a hole,” he thought. And he pushed the dirt back in with his foot, and he did not think about it AT ALL.', { p: .3 }]],
      cam: { 0: { a: [1.7, 3.4, 2.7], b: [1.1, 2.6, 2.0], l: [0, .2, .2], f: [44, 40], dof: .2 }, 1: { a: [.9, .55, -1.7], b: [.7, .6, -1.4], l: ['hero', .84], f: [44, 38], dof: .5 } } },
    { at: [95, -80, 2.2], clear: [2.5, -5, 2.5, 24, 4], s: 2.36, h: 11, wx: 'cloudy', cast: { hero: [0, -4, 0] }, mu: 'march', mv: .45, tail: .4,
      say: ['They had left a trail. Kidnappers do. A piece of green blanket, on a thorn. One of his own spoons, polished, with three buttons next to it, like a tip.'],
      do: { 's0.1': d => d.go('hero', 0, 40, 1.7) },
      cam: { 0: { a: [4.2, 1.2, 2.5], b: [4.0, 1.4, 15], l: ['hero', .72], f: [44, 40], ease: 'lin', dof: .15 } } },
    { at: 'yard', at2: 1, s: 2.36, h: 12, wx: 'cloudy', cast: {}, start: d => { const t = G.tale, h = t.sg[3], a = t.ta; d.F = { ...d.F, x: h.x, z: h.z, rot: a, w: (x, u, z) => { const X = h.x + x * Math.cos(a) + z * Math.sin(a), Z = h.z - x * Math.sin(a) + z * Math.cos(a), p = h.clone(); p.set(X, d.gy(X, Z) + u, Z); return p; } }; d.put('hero', .22, .72, PI + .2); d.look('hero', [0, 2.0, 0]); }, keepTrees: [G.tale.tree], mu: 'creep', mv: .4, tail: .9,
      say: ['And on the bark of a tree, a pawprint. It was long. It was enormous. It was quite unnatural. He put his own paw up against it, to see.', ['n', 'It fitted.', { p: .9 }], ['h', 'Trees shrink.', { p: .8 }], ['n', 'he said, and he went on, rather quickly.']],
      do: { 's5.4': d => d.pose('hero', { raise: 1 }), 2: d => { d.pose('hero', {}); d.look('hero', [1.6, 1.6, 3]); }, 3: d => d.go('hero', 7, 6, 3.2) },
      cam: { 0: { a: [-2.5, 1.5, 2.9], b: [-2.0, 1.65, 2.3], l: [.1, 1.55, .3], f: [46, 42], dof: .2 }, 2: { a: [.9, 1.55, 3.0], l: ['hero', .86], f: [40, 37] }, 3: { a: [-2.6, 1.5, 4.4], l: [2.4, 1.2, 3], f: [48], dof: 0 } } },
    { at: 'camp', s: 2.37, h: 17.6, wx: 'fair', mu: 'theme', mv: .5, cast: { 'dog/1': [.15, .35, .25, { pose: 'lie', wag: .3 }], wick: [-.75, .75, .8, { sit: 1 }], ada: [1.6, -.2, -.7, { sit: 1 }] }, shine: .4, start: d => { d.look('wick', 'dog/1'); d.look('ada', 'dog/1'); }, tail: .6,
      say: ['He found him at dusk. He was lying on the bear’s own army blanket, with his chin on his feet. He had been washed, and dried, and brushed. Somebody had tried to give him a plait.', ['n', 'He looked like a dog who has had a lovely time, and who has decided not to say so.', { p: .2 }]],
      do: { 's4': d => S.pant?.(0) },
      cam: { 0: { a: [1.6, 2.6, 8.4], b: [.8, 1.1, 4.8], l: [0, .8, 0], m: [0, .5, .3], f: [46, 40], dof: .2 }, 1: { a: [.95, .5, 2.7], b: [.8, .5, 2.3], l: ['dog/1'], f: [34, 28], dof: .8 } } },
    { at: 'camp', s: 2.37, h: 17.9, wx: 'fair', cast: { 'dog/1': [.15, .35, .25, { pose: 'sit', wag: .6 }], hero: [.7, 4.6, PI] }, start: d => { d.look('hero', 'dog/1'); d.look('dog/1', 'hero'); }, tail: .8,
      say: [['h', 'Come on, then.', { p: .4 }], ['n', 'said the bear. And it came out wrong, so he had to say it again.'], ['h', 'Come on, then.', { p: .5 }]],
      do: { 's0.3': giggle(-.7, .4), 2: d => { d.act['dog/1'].want = { pose: 'stand', wag: .9 }; d.go('dog/1', .6, 3.8, 1.6); d.pose('hero', { hunch: .7 }); } },
      cam: { 0: { a: [-.5, 1.1, 1.7], b: [-.4, 1.15, 2.0], l: ['hero', .84], f: [38, 31] }, 2: { a: [3.6, 1.0, 3.6], b: [3.0, .9, 3.8], l: [.5, .8, 3.5], f: [42, 38], dof: .3 } } },
    { at: 'yard', s: 2.37, h: 19.9, wx: 'clear', mu: 'grand', mv: .4, cast: { hero: [-3, 24, PI], 'dog/1': [-2, 24.4, PI, { pose: 'stand', wag: .5 }], orrin: [-9, 34, 2.8], ada: [-5.6, 36, 2.9], pet: [-7.4, 33, 2.8], tam: [-4.2, 34, 2.9], wick: [-2.6, 35, 3.0], button: [-10.8, 33, 2.7] }, shine: .8, start: () => lantern(), lamp: ['hero', 5], tail: 1.6,
      say: ['They walked home in the dark, with nobody after them at all.', ['n', 'Which is the thing that he ought to have noticed.', { p: .5 }]],
      do: { 's0.1': d => { d.go('hero', -1.2, 6, 1.3); d.go('dog/1', -.4, 6, 1.35); }, 1: d => { d.pose('wick', { raise: .8 }); for (const k of ['orrin', 'ada', 'pet', 'tam', 'wick', 'button']) d.look(k, 'hero'); } },
      cam: { 0: { a: [1.6, 1.3, 12], b: [1.4, 1.4, 11], l: ['hero', .75], f: [40, 38], dof: .2 }, 1: { a: [-1.4, 1.8, 26], b: [-1.2, 2.2, 25], l: [-6, 1.6, 34], f: [46, 44], dof: 0 } } }
  ]);

  // ================================================================ 5
  X('Channel Nine', [
    { at: 'yard', s: 2.4, h: 8.2, wx: 'fair', mu: 'march', mv: .4, cast: { hero: [-.95, 4.6, PI] }, start: d => { G.saga.sack && (G.saga.sack.visible = true); d.look('hero', [-.93, 1.05, 1.96]); }, run: () => { if (G.saga.sack) G.saga.sack.visible = true; }, end: () => { if (G.saga.sack) G.saga.sack.visible = false; }, tail: .3,
      say: ['The next thing that was left at the cabin was not a plate. It was a sack, on the door handle. And in the sack there was a radio.'],
      do: { 's0.1': d => d.go('hero', -.95, 3.0, .9) },
      cam: { 0: { a: [1.2, 1.5, 6.6], b: [-.05, 1.45, 3.4], l: [-.93, 1.15, 2.2], f: [44, 46], dof: .2 } } },
    { at: 'in', s: 2.4, h: 19.6, wx: 'clear', mu: 'creep', mv: .3, cast: { hero: [.40, -.10, -.75, { reach: .55 }], 'dog/1': [-.55, -.25, -.5, { pose: 'sit' }] }, start: d => { d.act.hero.hold(P.radio(G), { up: .06, z: .05 }); d.look('hero', ['hero', .55, 0, 0, .5]); d.look('dog/1', 'hero'); }, lamp: [[-1.0, 1.65, 1.1], 2.0, 0xffc890, 0], lead: 1.6,
      say: [['w', 'Hello? If you’re the gentleman who’s always calling his dog, push the button, and say something.', { rad: 1 }], ['h', 'Who is this?', { p: .5 }], ['w', 'My name is Wren Calloway. I’m a cat, and a biologist. I was sent here to count birds, so you can imagine how that’s gone.', { rad: 1 }]],
      do: { 's0.3': () => S.static_(1.2, .8), 1: d => d.look('hero', [-1.0, 1.4, 1.2]), 2: d => { d.look('hero', ['hero', .55, 0, 0, .5]); S.static_(.4, .5); } },
      cam: { 0: { a: [-1.3, 1.35, 1.45], b: [-1.1, 1.3, 1.25], l: [.2, 1.0, -.05], f: [52, 44], dof: .3 }, 1: { a: [-.85, 1.5, 1.35], b: [-.8, 1.5, 1.3], l: ['hero', .86], f: [38, 35] }, 2: { a: [1.35, 1.35, 1.35], b: [1.15, 1.25, 1.15], l: [.25, .95, .0], f: [48, 40], dof: .4 } } },
    { at: 'radio', s: 2.4, h: 19.6, wx: 'clear', cast: { wren: [.1, -.70, 2.35, { sit: 1 }, { lift: .36 }] }, start: d => { d.look('wren', [.6, 1.0, -1.8]); }, lamp: [[1.7, 1.8, -.9], 3.4, 0xffc890, 0], shine: .15, tail: .5,
      say: [['w', 'I’m up at Station Nine, on the north ridge. I’ve watched your chimney for two years. I wasn’t going to bother you. A bear who builds that far from a road has his reasons. And he screams at owls.'], ['w', 'But they’ve started going down to look at you. The ones on the hill. You will have heard them.', { p: .4 }]],
      do: { 1: d => { d.look('wren', [1.8, 1.25, -.3]); } },
      cam: { 0: { a: [2.3, 1.45, -1.3], b: [1.75, 1.3, -1.3], l: ['wren', .80], f: [48, 40], dof: .3 }, 1: { a: [1.45, 1.25, -.75], b: [1.3, 1.25, -.75], l: ['wren', .84], f: [40, 35] } } },
    { at: 'radio', s: 2.4, h: 19.9, wx: 'clear', mu: 'creep', mv: .5, cast: { stilt: [.45, 3.05, PI + .5, { reach: .7 }], orrin: [5.6, 6.5, -2.4, { snag: 1 }] }, shine: .6, tail: 1,
      say: [['h', 'What ARE they?', { p: .2 }], ['w', 'Go to Harrow. It’s a town. It isn’t on your map, because somebody paid to have it taken off. Read the book in the church. And then call me back, and tell me that I’m not mad.', { rad: 1 }], ['w', 'I’d come myself. But there’s one of them holding my door shut. Very politely.', { rad: 1, p: .3 }], ['l', 'Sorry.', { p: .5 }]],
      do: { 3: d => { d.look('stilt', [1.4, 1.6, 8]); d.act.stilt.tilt = .2; } },
      cam: { 0: { a: [9.5, 5.2, 14], b: [5.2, 2.8, 10.4], l: [0, 2.4, 1], m: [.2, 1.7, 2.4], f: [48, 42], dof: .1 }, 2: { a: [3.2, 1.3, 7.4], b: [2.6, 1.4, 6.6], l: ['stilt', .7], f: [40, 36], dof: .2 }, 3: { a: [1.9, 1.9, 5.7], l: ['stilt', .9], f: [30] } } }
  ]);

  // ================================================================ 6
  X('Harrow', [
    { at: 'harrow', s: 2.42, h: 10.4, wx: 'fair', mu: 'grand', mv: .55, cast: { hero: [0, 18, PI], 'dog/1': [1.2, 18.4, PI, { pose: 'stand', wag: .3 }] }, tail: .6,
      say: ['Harrow was a toy town. I do not mean that it was small. I mean that it made toys.', 'Harrow Stuffing and Novelty. Bears, hares, mice, and a line of sheep that did not sell.'],
      do: { 's0.1': d => { d.go('hero', 0, -14, 1.15); d.go('dog/1', 1.2, -14, 1.2); } },
      cam: { 0: { a: [14, 21, 42], b: [4, 9, 32], l: [0, 2, -8], f: [52, 48], dof: 0 } } },
    { at: 'harrow', s: 2.42, h: 10.6, wx: 'fair', cast: { hero: [0, 2, PI], 'dog/1': [1.3, 2.6, PI, { pose: 'stand' }] }, tail: .5,
      say: ['In nineteen hundred and four, somebody worked out that you could save a cent a pound by putting glitter in the stuffing. And some of the glitter got into the well.', ['n', 'And you know about glitter.', { p: .4 }]],
      do: { 's0.1': d => { d.go('hero', 0, -21, 1.1); d.go('dog/1', 1.3, -21, 1.15); } },
      cam: { 0: { a: [-1.9, .5, 11], b: [-1.1, .5, 3.8], l: [0, 1.6, -6], m: ['hero', .8], f: [54, 44], dof: .1, low: .25 } } },
    { at: 'harrow', s: 2.42, h: 11, wx: 'fair', mu: 'creep', mv: .4, cast: { hero: [0, -32.35, PI, { hunch: .5 }] }, start: d => { d.look('hero', [0, 1.1, -33.6]); d.prop(P.book(G), 0, 1.16, -33.5); }, lamp: [[.5, 1.9, -32.6], 3.2, 0xffd9a0, 0], tail: .6,
      say: ['It was all in the church book. After that, everybody who was made in Harrow came out long. Or they came out little.', '“Orrin Teague, twenty-six inches, at birth. Pet Teague, nine.” And next to Pet, somebody had written, “Bit the vicar.”'],
      do: { 1: () => S.page() },
      cam: { 0: { a: [1.3, 2.7, -26.6], b: [.9, 2.0, -29.4], l: [0, 1.3, -33], f: [52, 44], dof: .1 }, 1: { a: [1.55, 1.5, -33.7], b: [1.35, 1.45, -33.55], l: ['hero', .80], f: [46, 38], dof: .4 } } },
    { at: 'harrow', s: 1.2, h: 20.2, wx: 'storm', mu: 'sad', mv: .5, des: .62, cast: { orrin: [-2.2, 5, .25], ada: [.2, 5.8, .1], pet: [-1.0, 6.2, .2], tam: [1.2, 6.6, 0], mother: [2.4, 4.8, -.15] }, start: d => { for (const k of ['orrin', 'ada', 'mother']) { d.act[k].hold(P.bag(G), { up: .32 }); } }, tail: .9,
      say: ['The company did not send a doctor. It sent dynamite, for the road.', ['n', 'And a coupon.', { p: 1.4 }], ['n', 'The book stops there. The town stops there. And everybody else decided that it meant that they had been discontinued.', { p: .3 }]],
      run: (d, t) => { if (t > d.S.L[0].e + .15 && !d.did.b) { d.did.b = 1; S.shot(0); S.thunder(.05); d.jolt = 1.4; G.cl.lightning = 1; for (const k of ['orrin', 'ada', 'pet', 'tam', 'mother']) d.look(k, [0, 6, 30]); } },
      cam: { 0: { a: [-3.6, 1.0, 13.4], b: [-2.8, 1.1, 12.2], l: [0, 1.4, 5.4], f: [44, 40], dof: .15 }, 2: { a: [1.4, 1.35, 9.2], b: [.6, 1.3, 8.8], l: ['tam', .8], m: ['pet', .85], f: [38, 33], dof: .4 } } },
    { at: 'yard', s: 1.25, h: 19.55, wx: 'fair', mu: 'grand', mv: .75, cast: {}, start: d => { ['mother', 'wick', 'orrin', 'pet', 'dunk', 'tam', 'ada', 'button', 'also', 'stilt'].forEach((k, i) => { d.put(k, -1 - i * 1.75, 32, PI / 2); d.go(k, 34 - i * 1.75, 32, .85); if (!['mother', 'wick', 'pet'].includes(k)) d.act[k].hold(P.bag(G), { up: .32 }); }); }, shine: .3, tail: 1.4,
      say: ['They had not been discontinued. They had gone up the hill.', 'They have been up there for a hundred and thirteen years. They have got a fire, and a very long table. And they are ever so good at being trees.'],
      cam: { 0: { a: [1, .8, 24.5], b: [6, 1.0, 23], l: [-1.5, 1.5, 32], m: [5, 1.6, 32], f: [44, 40], dof: .1 } } }
  ]);

  // ================================================================ 7
  X('The Bottom of the Gorge', [
    { at: 'bridge', s: 2.5, h: 16.4, wx: 'cloudy', mu: 'creep', mv: .5, deck: 60, cast: { hero: [0, -13, 0], 'dog/1': [.2, -14.4, 0, { pose: 'stand' }] }, tail: .5,
      say: [['w', 'There’s a thing that they make, for a fever. Willow bark. Grape root. Old man’s beard. And foxfire. Which only grows in one place, and you are not going to like it.', { rad: 1 }], ['n', 'He did not like it.', { p: .7 }]],
      do: { 's0.1': d => { d.go('hero', 0, 12, 1.0); d.go('dog/1', .2, 11, 1.0); } }, run: (d, t) => { if (Math.floor(t / 1.7) !== d.crk) { d.crk = Math.floor(t / 1.7); S.tn(.35, 260, 180, .05, { type: 'sawtooth', bp: 700, q: 6, vib: [13, 30], a: .06 }); } },
      cam: { 0: { a: [17, 26, -20], b: [11, 23.5, -11], l: [0, 19.5, -6], m: ['hero', .7], f: [52, 44], dof: 0 }, 1: { a: ['hero', .86, .75, .15, 1.9], l: ['hero', .84], f: [44, 38], soft: 8, dof: .4 } } },
    { at: 'cave', ci: 11, warm: 8, mu: 'creep', mv: .7, cast: { hero: [0, 1.2, 0], 'dog/1': [.55, .3, 0, { pose: 'stand' }] }, start: () => lantern(), lamp: ['hero', 9, 0xffc890], tail: .5,
      say: ['It was at the bottom of the gorge, inside the hill, in the dark, where it has never once been Tuesday.'],
      do: { 's0.1': d => { d.go('hero', 0, 6.5, .75); d.go('dog/1', .6, 5.8, .8); } },
      cam: { 0: { a: [.35, 1.9, -1.4], b: [.3, 1.8, .6], l: [0, 1.1, 6], f: [62, 56], dof: 0 } } },
    { at: 'cave', ci: 14, warm: 8, cast: { stilt: [.3, -2.4, 0, { reach: .6 }], hero: [0, 1.6, 0], 'dog/1': [.75, 1.2, 0, { pose: 'stand' }] }, start: d => { lantern(); d.look('dog/1', [.6, 1.2, 5]); }, lamp: ['hero', 8, 0xffc890], shine: .1, tail: .6,
      say: ['One of them lives down there. He has got no eyes to speak of. He is not angry with you. He just hears you.', 'So the bear walked very softly. He did not run. And, for the love of cotton, he did not whistle.', ['n', 'Tick sneezed.', { p: .4 }], ['l', '…Bless you.', { p: 1.5, as: 'The dark' }], ['n', 'He ran the rest of the way.', { p: .7 }]],
      do: { 's0.1': d => { d.go('hero', 0, 2.6, .25); d.go('stilt', .2, -1.0, .3); }, 's3': () => S.heart(1), 's4.1': () => S.heart(1), 's5.2': () => S.heart(1), 's6.4': () => S.heart(1.1), 's7.5': () => S.heart(1.2), 2: () => { }, 4: d => { S.scream(0, .4); d.go('hero', 0, 12, 5); d.go('dog/1', .7, 12, 5); d.score('chase', .3, .7); } },
      run: (d, t) => { if (t > d.S.L[2].e + .1 && !d.did.z) { d.did.z = 1; S.nz(.10, 'bandpass', 900, 1800, 1, .3, { a: .06 }); S.nz(.22, 'highpass', 2400, 1200, .8, .55, { at: .16, rev: 1.4 }); d.look('hero', [.3, 1.9, -2]); } },
      cam: { 0: { a: [.9, 1.45, 4.6], b: [.6, 1.4, 4.0], l: ['hero', .84], f: [48, 42], dof: .3 }, 1: { a: [-.9, .7, 4.0], b: [-.8, .75, 3.7], l: [.1, 1.5, .4], f: [50, 46], dof: .1 }, 2: { a: [1.2, .55, 2.9], l: ['dog/1'], f: [38, 35], dof: .5 }, 3: { a: [1.0, 1.55, 2.6], b: [.9, 1.6, 1.9], l: ['stilt', .9], f: [44, 34], dof: .3 }, 4: { a: [.35, 1.5, 1.0], l: [0, 1.0, 9], f: [62], dof: 0, sh: 2 } } },
    { at: 'in', s: 2.52, h: 18.8, wx: 'clear', mu: 'march', mv: .4, cast: { hero: [.32, .10, -2.2] }, start: d => { d.look('hero', [-1.05, .9, -1.1]); d.pose('hero', { reach: .5 }); }, lamp: [[-.95, 1.4, -.70], 2.2, 0x5dffb0, 0], tail: .7,
      say: ['He boiled it all up together. It smelled like a night light. He tasted it, to be sure.', ['n', 'He could see his own teeth until Sunday.', { p: .2 }]],
      do: { 's0.4': () => S.sizzle?.(.5), 1: d => d.look('hero', [-1.0, 1.5, .4]) },
      cam: { 0: { a: [-1.3, 1.6, .75], b: [-1.15, 1.5, .65], l: [-.15, .95, -.25], f: [58, 50], dof: .1 }, 1: { a: [-1.1, 1.5, -.30], b: [-.95, 1.48, -.22], l: ['hero', .84], f: [44, 38] } } }
  ]);

  // ================================================================ 8
  X('Mint in Box', [
    { at: 'radio', s: 2.55, h: 16.8, wx: 'fog', mu: 'creep', mv: .55, cast: { hero: [1.0, 14, PI], 'dog/1': [2.0, 14.4, PI, { pose: 'stand' }] }, tail: .5,
      say: ['When he got up to Station Nine, the door was open. And nobody was holding it.'],
      do: { 's0.1': d => { d.go('hero', .3, 6.4, 1.1); d.go('dog/1', 1.5, 7, 1.1); } },
      cam: { 0: { a: [-4.6, 3.8, 19], b: [-2.2, 1.7, 13.4], l: [.4, 2.4, 0], f: [50, 44], dof: 0 } } },
    { at: 'radio', s: 2.55, h: 16.9, wx: 'fog', cast: { hero: [-.1, 1.35, 1.4], ansel: [1.75, .55, -1.1, {}, { lift: .03 }] }, start: d => { d.bx = d.prop(P.box(G), 1.75, .0, .55, -1.1); d.look('hero', 'ansel'); d.act.ansel.lookAt = null; }, lamp: [[.2, 1.9, .3], 3.6, 0xffe0b0, 0], tail: 1.1,
      say: ['There was a bunk, with nobody in it. There was a cup, still warm. And there was a box.', ['h', '“Harrow, fourteen J. The boy. Factory sealed. Do not… bend.”', { p: .2 }], ['n', 'The bear bent down, and he looked in at the little window.', { p: .4 }], ['n', 'It blinked.', { p: 1.1 }]],
      do: { 1: d => d.go('hero', .35, .95, .5), 2: d => { d.pose('hero', { hunch: 1 }); d.look('hero', 'ansel'); }, 3: d => { d.act.hero.gone = true; d.look('ansel', [.4, 1.35, 1.2]); d.act.ansel.tilt = .22; S.tn(.10, 900, 1300, .06, { rev: .5 }); } },
      cam: { 0: { a: [-2.2, 1.7, -.6], b: [-1.5, 1.55, -.3], l: [.2, 1.0, 1.0], m: [1.5, 1.0, .6], f: [58, 50], dof: .1 }, 2: { a: [-.45, 1.25, -.2], b: [-.35, 1.25, -.25], l: [1.0, 1.25, .75], f: [46, 42], dof: .2 }, 3: { a: [.62, 1.25, 1.12], b: [.80, 1.22, 1.02], l: ['ansel', .82], f: [44, 34], dof: .4 } } },
    { at: 'harrow', s: 1.1, h: 9.5, wx: 'fair', des: .62, mu: 'sad', mv: .5, cast: { mother: [-1.5, 6.2, 1.1, { reach: 1 }], tam: [-2.5, 7.2, 1.2], boss: [3.2, 7.0, -1.5], ansel: [2.9, 8.7, .45] }, start: d => { d.prop(P.box(G), 2.9, 0, 8.7, .45); d.look('mother', 'ansel'); d.look('tam', 'ansel'); d.look('ansel', [4.6, 1.2, 12]); d.look('boss', [6, 1.4, 14]); }, tail: .7,
      say: ['In nineteen thirteen, the company had wanted a sample, for the World’s Fair. So they picked a boy, and they put him in a box, and they put the box on a train.', ['n', 'His mother got him back, once. And then a collector by the name of Rolfe came over the bridge, one night, with a gun case.', { p: .2 }]],
      cam: { 0: { a: [6.8, 1.5, 12.2], b: [5.6, 1.4, 11.6], l: [2.0, 1.1, 7.6], f: [42, 38], dof: .2 }, 1: { a: [2.0, 1.2, 9.6], b: [1.4, 1.25, 9.0], l: ['mother', .84], f: [38, 31], dof: .4 } } },
    { at: 'radio', s: 2.55, h: 19.2, wx: 'clear', mu: 'creep', mv: .35, cast: { hero: [-.1, -.55, 2.3, { sit: 1 }, { lift: .30 }], 'dog/1': [-1.2, -.2, 2.2, { pose: 'sit' }], ansel: [1.75, .75, -1.5, {}, { lift: .03 }] }, start: d => { d.prop(P.box(G), 1.75, 0, .75, -1.5); d.look('hero', [.4, 1.0, -1.8]); }, lamp: [[1.6, 1.85, -.9], 3.2, 0xffc890, 0], tail: .8,
      say: [['w', 'They’ve got me. It’s all right. They carried me down on a door. I was ill, you see, and that is what they DO with ill people. I’ve had nine kinds of soup.', { rad: 1 }], ['w', 'She wants the boy back. She’s wanted him back for a hundred and thirteen years. You could bring him to her.', { rad: 1, p: .3 }], ['w', 'Or there’s the big set, there on the desk. You could call the Recall. They’d come with lorries, and nets, and a very cheerful leaflet. For all of us.', { rad: 1, p: .4 }], ['w', 'Have you ever read your own label?', { rad: 1, p: .5 }], ['h', 'Nobody reads the label.', { p: .7 }]],
      do: { 's0.1': () => S.static_(.8, .6), 3: d => d.look('hero', [1.6, 1.3, -.6]) },
      cam: { 0: { a: [2.25, 1.5, -1.3], b: [1.7, 1.35, -1.3], l: ['hero', .78], f: [50, 42], dof: .3 }, 2: { a: [-1.0, 1.6, -.6], b: [-.75, 1.4, -.95], l: [.15, 1.0, -1.85], f: [52, 46], dof: .1 }, 3: { a: [1.35, 1.35, -.85], b: [1.15, 1.35, -.82], l: ['hero', .84], f: [42, 34] } } },
    { at: 'hollow', clear: [0, 41, 0, 12, 4.2], s: 2.56, h: 19.6, wx: 'clear', mu: 'grand', mv: .5, cast: { hero: [0, 38, PI], ansel: [0, 38.55, 0], 'dog/1': [1.3, 37.6, PI, { pose: 'stand' }], orrin: [-4.2, 30, 1.2, { snag: 1 }], ada: [4.6, 27, -1.3, { snag: 1 }], stilt: [-4.8, 23, 1.5, { snag: 1 }], pet: [3.4, 33, -1.0], wick: [-3.3, 34, 1.0], tam: [3.8, 22, -1.6] }, start: d => { d.bx = d.prop(P.box(G), 0, .25, 38.55, 0); lantern(); for (const k of ['orrin', 'ada', 'stilt', 'pet', 'wick', 'tam']) d.look(k, 'ansel'); d.act.ansel.lift = .28; }, lamp: ['hero', 6], shine: .7, tail: .7,
      run: d => { const h = d.act.hero, a = d.act.ansel, y = h.q.yaw, p = h.pos; a.pos.x = p.x - Math.sin(y) * .52; a.pos.z = p.z - Math.cos(y) * .52; a.q.yaw = y + PI; a.to = null; d.bx.position.set(a.pos.x, p.y + .25 + .02 * Math.sin(d.T * 7), a.pos.z); d.bx.rotation.y = y + PI; },
      say: ['So he picked it up. It weighed almost nothing. It was humming. He told it that it was going home, and the humming stopped.', ['n', 'And then it started again. Faster.', { p: .4 }]],
      do: { 's0.1': d => { d.go('hero', 0, 20, .95); d.go('dog/1', 1.3, 19, .95); }, 's1.5': () => [392, 440, 494, 440].forEach((f, i) => S.tn(.5, f, f, .05, { at: i * .5, a: .1, vib: [5, 4], lp: 900 })), 1: () => [392, 440, 494, 440, 392, 440, 494, 587].forEach((f, i) => S.tn(.24, f, f, .06, { at: .3 + i * .22, a: .04, vib: [5, 4], lp: 900 })) },
      cam: { 0: { a: ['hero', .8, 2.4, .5, 3.6], l: ['hero', .72], f: [46, 42], soft: 5, dof: .2 }, 1: { a: ['hero', .8, .5, .10, -2.5], l: ['ansel', .8], f: [40, 34], soft: 7, dof: .3 } } }
  ]);

  // ================================================================ 9
  const HOL = { orrin: [-5.0, 2.6, .9], ada: [-3.6, -.8, .6], stilt: [5.4, -.6, -.7], dunk: [-7.2, -1.6, .8], pet: [-2.6, 1.8, .5], tam: [2.3, .6, -.3], button: [3.4, 1.6, -.6], also: [4.2, 2.2, -.8], wick: [-3.4, 3.8, 1.0] };
  X('The Hollow', [
    { at: 'hollow', s: 2.57, h: 19.35, wx: 'fair', mu: 'grand', mv: .6, cast: { mother: [0, -1.05, 0, { sit: 1 }, { lift: .42 }], ...HOL, wren: [-4.2, 8.6, 1.6, { sit: 1 }] }, shine: .5, tail: .9, start: d => { for (const k in HOL) d.look(k, [0, 1.2, 15]); d.look('mother', [0, 1.2, 15]); },
      say: ['Nobody goes up to the Hollow.', ['n', 'Everybody in the Hollow would like to know why.', { p: .3 }]],
      cam: { 0: { a: [-1, 14, 29], b: [-.4, 4.2, 16.5], l: [0, 1, 1], f: [54, 46], dof: 0 } } },
    { at: 'hollow', s: 2.57, h: 19.4, wx: 'fair', mu: 'creep', mv: .4, cast: { mother: [0, -1.05, 0, { sit: 1 }, { lift: .42 }], ...HOL, hero: [.2, 9.4, PI], ansel: [1.25, 8.9, PI, {}, { lift: .03 }] }, shine: .4, start: d => { d.bx = d.prop(P.box(G), 1.25, 0, 8.9, PI); for (const k in HOL) d.look(k, 'ansel'); d.look('mother', 'hero'); d.look('hero', 'mother'); }, tail: 1.1,
      say: ['She got up. It took her a while. There was so much of her.', ['n', 'She did not look at his face. She looked at the box. And she held out her arms, side by side, with the palms up. The way that you would hold a child.', { p: .3 }], ['n', 'Or the way that you would hold the person who sold him.', { p: .4 }]],
      do: { 's0.2': d => { d.pose('mother', {}); }, 's1': d => { d.act.mother.lift = 0; d.go('mother', .35, 2.2, .7); }, 1: d => { d.look('mother', 'ansel'); }, 's7': d => d.pose('mother', { reach: 1 }), 2: d => d.look('mother', 'hero') }, run: (d, t) => { if (t < 1) d.act.mother.lift = .42 * (1 - t); },
      cam: { 0: { a: [-1.4, .65, 7.4], b: [-1.1, .6, 7.0], l: ['mother', .8], f: [48, 44], dof: .1, low: .3 }, 1: { a: [3.6, 1.5, 6.0], b: [3.2, 1.5, 6.2], l: [.6, 1.4, 4.6], f: [46, 42], dof: .15 }, 2: { a: [.0, 1.75, 8.3], b: [.1, 1.8, 7.6], l: ['mother', .87], f: [36, 28] } } },
    { at: 'hollow', s: 2.57, h: 19.5, wx: 'fair', mu: null, mf: .6, cast: { mother: [.35, 5.4, 0, { reach: .6 }], ...HOL, tam: [2.2, 5.6, 0], hero: [-.6, 9.6, PI - .3], ansel: [1.25, 8.9, PI, {}, { lift: .03 }] }, shine: .4, start: d => { d.bx = d.prop(P.box(G), 1.25, 0, 8.9, PI); for (const k in HOL) d.look(k, 'ansel'); d.look('mother', 'ansel'); d.look('hero', 'ansel'); }, tail: .5,
      say: ['So he cut the tape.', ['n', 'Somewhere, four states away, a collector fainted.', { p: .5 }], ['an', 'I have been AWAKE,', { p: 1.8 }], ['an', 'the WHOLE. TIME.', { p: .3 }], ['t', 'Ansel?', { p: .8 }], ['an', 'TAM! You got OLD!'], ['t', 'You got CREASED!']],
      do: { 's0.5': d => { S.slice(); }, 1: d => { d.bx.front.visible = false; d.bx.lid.visible = false; S.thud(); }, 's5.2': d => { d.act.ansel.lift = 0; d.go('ansel', 1.25, 7.55, .7); d.pose('ansel', {}); }, 4: d => { d.look('ansel', 'tam'); d.go('tam', 1.8, 6.7, 1.2); }, 5: d => d.pose('ansel', { reach: .9 }), 6: d => { d.pose('tam', { reach: 1 }); d.go('tam', 1.45, 7.05, 1.2); } },
      cam: { 0: { a: [-.6, 1.3, 6.4], b: [-.2, 1.3, 6.4], l: [.6, 1.2, 9.0], f: [48, 44], dof: .15 }, 2: { a: [1.0, .95, 5.5], b: [1.1, 1.0, 5.8], l: ['ansel', .84], f: [34, 29] }, 4: { a: [-.6, .9, 7.6], b: [-.4, .9, 7.5], l: ['tam', .82], f: [36, 34] }, 5: { a: [-1.2, .95, 6.6], b: [-1.0, .9, 6.8], l: [1.45, .85, 7.1], f: [40, 36], dof: .3 } } },
    { at: 'hollow', s: 2.57, h: 19.6, wx: 'fair', mu: 'party', mv: .95, mf: .5, lead: 1.4, cast: { mother: [-1.8, -.6, .4], ...Object.fromEntries(['ansel', 'tam', 'pet', 'orrin', 'button', 'ada', 'also', 'dunk', 'wick', 'stilt'].map((k, i) => [k, [Math.sin(-i * .42) * 3.3, 4.6 + Math.cos(-i * .42) * 3.3, 0]])), hero: [4.6, 8.4, -2.4] }, shine: .4, tail: 2.2,
      say: ['There was a silence. And then there was a conga line.', ['n', 'It went on for some time.', { p: 1.8 }]],
      run: (d, t) => { ['ansel', 'tam', 'pet', 'orrin', 'button', 'ada', 'also', 'dunk', 'wick', 'stilt'].forEach((k, i) => { const a = -i * .42 + t * .42, o = d.act[k], p = d.F.w(Math.sin(a) * 3.3, 0, 4.6 + Math.cos(a) * 3.3); o.pos.x = p.x; o.pos.z = p.z; o.to = null; o.q.yaw = d.F.rot + a + PI / 2; o.cur = 1.4; o.want = { reach: .85, raise: Math.max(0, Math.sin(t * 5.2 + i)) * .25 }; o.tilt = .28 * Math.sin(t * 5.2 + i * .6); o.faceY = null; }); const h = d.act.hero; h.tilt = .15 * Math.sin(t * 5.2); d.look('hero', 'pet'); },
      do: { 's1.2': giggle(.5, .7), 's3': giggle(-.5, .7), 's5': () => S.moan(.2, 1.6, .3), 's6.4': giggle(0, .8) },
      cam: { 0: { orb: [8.6, 7.4, 3.6, 2.4, .6, -.5], o: [0, 0, 4.6], l: [0, 1.0, 4.6], f: [46, 42], dof: 0 }, 1: { a: [1.2, .9, 12.0], b: [0, .8, 11.4], l: [0, 1.2, 7.4], f: [42, 38], dof: .1, low: .4 } } },
    { at: 'hollow', s: 2.57, h: 19.9, wx: 'clear', mu: 'theme', mv: .4, cast: { wren: [-3.0, 11.0, 1.0], hero: [-1.4, 11.8, -2.2], stilt: [-5.6, 9.6, 1.2] }, shine: .4, start: d => { d.look('wren', 'hero'); d.look('hero', 'wren'); d.act.stilt.hold(P.lantern(G), { up: .2 }); }, lamp: ['stilt', 6], tail: .5,
      say: [['w', 'Walk me home? Or don’t. I know the way. I’ve had the tour. Twice.'], ['w', 'There’s a gift shop.', { p: .5 }]],
      cam: { 0: { a: [-1.0, 1.4, 13.6], b: [-1.2, 1.4, 13.3], l: ['wren', .86], f: [36, 32] }, 1: { a: [-3.4, 1.45, 9.6], b: [-3.3, 1.45, 9.7], l: ['hero', .86], f: [34, 31] } } },
    { at: 'hollow', s: 2.57, h: 20.1, wx: 'clear', cast: { hero: [0, 12.4, PI], mother: [.1, 9.4, 0] }, shine: .4, start: d => { d.look('hero', 'mother'); d.look('mother', 'hero'); lantern(); }, lamp: ['hero', 6], tail: 1.3,
      say: ['And when it was all over, the Mother came across the grass. She turned over the bear’s ear, and she read his label. She read it twice.', ['n', 'Then she did up his top button, and she went in.', { p: .6 }], ['n', 'He thought that that was odd.', { p: .7 }]],
      do: { 's0.1': d => d.go('mother', .05, 11.35, .8), 's2.2': d => d.pose('mother', { reach: 1, hunch: .35 }), 1: d => d.pose('mother', { reach: .8 }), 's11': d => { d.pose('mother', {}); d.go('mother', .4, 2, 1.0); }, 2: d => d.look('hero', [.9, 1.5, 8.6]) },
      cam: { 0: { a: [2.7, 1.8, 12.8], b: [2.2, 1.75, 12.5], l: [0, 1.6, 11.9], f: [38, 34], dof: .3 }, 2: { a: [.8, 1.45, 10.0], b: [.7, 1.45, 10.2], l: ['hero', .87], f: [33, 29] } } }
  ]);

  // ================================================================ 10
  X('Hand Wash Only', [
    { at: 'yard', s: 2.6, h: 7.4, wx: 'fog', mu: 'sad', mv: .6, cast: { hero: [-.9, 2.5, .8], 'dog/1': [-1.0, 7.2, PI, { pose: 'sit', wag: 0 }] }, run: d => { G.tale.roll.visible = true; }, start: d => { d.look('hero', [.55, .1, 3.4]); d.look('dog/1', 'hero'); }, tail: .6,
      say: ['In the morning there was something on the porch. It was his army blanket. It had been folded square, the way that he folds it, but better.', ['n', 'She had got hers back. So she was giving him his.', { p: .5 }]],
      do: { 1: d => { d.go('hero', .1, 2.75, .6); d.pose('hero', { hunch: .8 }); } },
      cam: { 0: { a: [2.9, 1.2, 6.8], b: [1.8, .8, 5.2], l: [.05, .75, 2.9], f: [42, 38], dof: .3 } } },
    { at: 'yard', s: 2.6, h: 7.5, wx: 'fog', cast: { hero: [-.55, 2.72, .85, { sit: 1 }] }, start: d => { d.mt = d.prop(P.mitten(G), .22, .02, 3.32, .35); d.look('hero', [.22, .1, 3.32]); }, tail: 1.5,
      say: ['There was something in it. It weighed almost nothing at all.', ['n', 'It was a mitten. It was black and white. It had ears.', { p: .7 }], ['n', 'It had a very small, very surprised face.', { p: .6 }], ['n', 'And it had a label, in the side. Somebody had cleaned it, so that he could read it.', { p: .7 }], ['n', 'Hand wash only.', { p: 1.0 }]],
      cam: { 0: { a: [1.4, .8, 5.0], b: [1.0, .55, 4.5], l: [0, .55, 3.0], m: [.18, .2, 3.25], f: [40, 34], dof: .4 }, 1: { a: [.42, .20, 4.05], b: [.36, .17, 3.80], l: [.22, .10, 3.32], f: [30, 24], dof: .7, low: .05 }, 3: { a: [1.0, .42, 4.6], b: [.9, .45, 4.35], l: ['hero', .70], f: [44, 36] } } },
    { at: 'set', set: 'bridge', cast: { 'dog/1': [-1.9, .4, .9, { pose: 'sit', wag: .1 }] }, des: .35, mu: 'sad', mv: .6, start: d => d.look('dog/1', [.6, .8, 2.4]), tail: 1.3,
      say: ['It was four years ago. Tick had rolled in something. The bear had a pocket full of quarters, and he only wanted him to be warm, and clean.', ['n', 'So he used the hot cycle. And then he used the dryer.', { p: .5 }], ['n', 'He never read the label. Nobody reads the label.', { p: .8 }]],
      cam: { 0: { a: [1.0, .8, 3.0], b: [-.3, .6, 1.9], l: ['dog/1'], f: [40, 27], dof: .6 } } },
    { at: 'yard', s: 1.3, h: 18.4, wx: 'fair', des: .75, mu: null, mf: 2.5, cast: { hero: [-1.4, 5.6, .35] }, tail: 2.2, lead: .8,
      say: ['There was a tape, in his old camera. He wound it back, and he watched it.', ['n', 'There is no dog on the tape.', { p: 1.6 }], ['n', 'There is only a bear, in front of a cabin, throwing sticks for nobody, and telling them that they are a good boy.', { p: 1.0 }]],
      do: { 's0.9': d => d.pose('hero', { raise: 1 }), 's1.9': d => { d.pose('hero', { reach: 1 }); S.whoosh(); }, 's2.8': d => d.pose('hero', {}), 1: d => { d.go('hero', 2.2, 13.6, 1.5); }, 's12.2': d => { d.go('hero', .3, 7.4, 1.5); }, 's17': d => { d.look('hero', [-.2, .5, 6.2]); d.pose('hero', { hunch: .6 }); } },
      cam: { 0: { a: [3.8, 1.2, 12.8], b: [3.4, 1.2, 12.0], l: [-.6, 1.0, 5.8], f: [40, 38], dof: .2 }, 1: { a: [-3.4, .9, 4.2], b: [-3.8, 1.1, 3.6], l: [.4, .9, 9], m: [-.2, .8, 7.4], f: [42, 40], dof: .15 } } },
    { at: 'pine', s: 2.62, h: 17.9, wx: 'fair', mu: 'sad', mv: .65, cast: { hero: [-.95, .9, 2.3, { sit: 1 }] }, start: d => { d.look('hero', [0, .2, 0]); }, tail: 1.6,
      say: ['He put him back where he had been, with his nose towards the water. And he stacked the stones. He would remember stacking them, this time.', ['h', 'I’m sorry about the hot cycle.', { p: .9 }], ['n', 'And something with a cold nose leaned against the back of his knee.', { p: 1.8 }]],
      do: { 's8': d => { }, 2: d => { const a = d.put('dog/1', -2.9, 2.6, 2.2, { pose: 'stand', wag: .1 }); d.go('dog/1', -1.55, 1.15, .6); }, 's17': d => { d.act['dog/1'].want = { pose: 'sit', wag: .4 }; d.look('dog/1', 'hero'); d.look('hero', 'dog/1'); } },
      cam: { 0: { a: [3.4, 2.0, 4.6], b: [2.3, 1.2, 3.4], l: [-.5, .5, .4], f: [42, 36], dof: .2 }, 1: { a: [.95, .75, .0], b: [.85, .78, .1], l: ['hero', .80], f: [36, 32] }, 2: { a: [.8, .9, 4.2], b: [.3, .8, 3.8], l: [-1.2, .55, 1.0], f: [38, 34], dof: .3 } } },
    { at: 'pine', s: 2.62, h: 18.5, wx: 'fair', cast: { hero: [-.95, .9, .6, { sit: 1 }], 'dog/1': [-.2, 1.1, .5, { pose: 'sit', wag: .4 }] }, start: d => { d.look('hero', 'dog/1'); d.look('dog/1', [2, .9, 6]); }, tail: 1.4,
      say: ['Tick knew that he was a ghost. He had known for four years. He thought that the BEAR knew.', 'And by the time he saw that the bear did not, it was awkward. And then it was winter.', ['n', 'He had only been waiting for him to be all right.', { p: .6 }], ['n', 'He was not even cross about the dryer.', { p: .5 }]],
      do: { 2: d => { d.look('dog/1', 'hero'); }, 3: d => { d.act['dog/1'].want = { pose: 'sit', wag: .9 }; S.bark(1, 0, .25); } },
      cam: { 0: { a: [1.3, .7, 4.0], b: [.8, .65, 3.3], l: ['dog/1'], f: [36, 29], dof: .7 }, 2: { a: [1.6, 1.0, 5.0], b: [2.6, 2.2, 8.0], l: [-.6, .7, 1.0], f: [38, 40], dof: .15 } } }
  ]);

  // ================================================================ 11
  X('The Ice', [
    { at: 'lake', s: 3.35, h: 14.6, wx: 'snow', mu: 'sad', mv: .55, cast: { hero: [-1.2, 44, 0], 'horse/1': [1.1, 43.4, 0, { pose: 'stand' }], 'dog/1': [-3.0, 43, 0, { pose: 'stand', wag: .2 }] }, tail: .6,
      say: ['That winter, there was a mare. She had been standing in the road, with a halter on, and nobody on the other end of it. She had decided that he would do.', ['n', 'I will not be making a joke about the mare.', { p: .7 }]],
      do: { 's0.1': d => { d.go('hero', -1.2, 60, .95); d.go('horse/1', 1.1, 60, .95); d.go('dog/1', -3, 60, .95); } },
      cam: { 0: { a: [-5.4, 1.3, 55], b: [-4.6, 1.5, 58], l: [0, 1.1, 47], m: [0, 1.1, 51], f: [42, 40], dof: .1 } } },
    { at: 'lake', s: 3.35, h: 16.9, wx: 'snow', mu: null, mf: 3, cast: { hero: [0, 2.9, PI, { sit: 1 }], 'dog/1': [1.3, 3.3, PI, { pose: 'sit', wag: 0 }] }, start: d => { d.prop(P.hole(G), 0, .01, 0); d.look('hero', [0, 0, 0]); d.look('dog/1', [0, 0, 0]); }, tail: 1.6, lead: 1.4,
      say: ['The ice on that lake is a paw thick in the middle, and two claws thick where the spring comes in. It does not say so on the ice.', ['n', 'He pulled. He pulled until it was quite dark.', { p: 1.1 }]],
      do: { 's0.2': () => { S.snap?.(); S.tn(1.8, 180, 60, .10, { rev: 1.6 }); } },
      cam: { 0: { a: [9, 6.5, 12], b: [6, 4.2, 9], l: [0, .3, 1.2], f: [46, 42], dof: 0 }, 1: { a: [1.4, .6, -3.6], b: [1.1, .7, -3.0], l: ['hero', .8], f: [38, 32], dof: .4 } } },
    { at: 'yard', s: 3.36, h: 8.6, wx: 'fair', mu: 'theme', mv: .4, cast: { hero: [-.9, 2.55, .5], wick: [5.2, 13.5, -2.6, { peek: 1 }] }, run: () => { G.tale.bundle.visible = true; }, start: d => { d.look('hero', [-.1, .2, 3.45]); d.look('wick', 'hero'); }, shine: .3, tail: 1.6,
      say: ['In the morning, her blanket was on his porch, folded square, with her halter laid on the top of it. And somebody small had put a flower in the knot.', ['n', 'They had gone out onto that ice, in the night, in the dark, to bring her back to him. They are frightened of the ice.', { p: .5 }], ['n', 'It was the first time that he thought: oh.', { p: .8 }]],
      do: { 2: d => { d.look('hero', [5.2, 1, 13.5]); } },
      cam: { 0: { a: [-.1, 1.1, 6.3], b: [-.35, .75, 5.0], l: [-.35, .65, 3.0], f: [44, 40], dof: .3 }, 1: { a: [-2.2, 2.0, 2.0], b: [-2.1, 1.95, 2.2], l: [3.2, .9, 10], f: [44, 36], dof: 0 }, 2: { a: [-.3, 1.45, 5.2], b: [-.4, 1.45, 4.9], l: ['hero', .84], f: [36, 30] } } }
  ]);

  // ================================================================ 12
  const TB = [3.9, .6], seat = (d, k, i, s, up = 0) => { const q = d.tb.seat(i, s); const a = d.put(k, TB[0] + q[0], TB[1] + q[2], -s * PI / 2, { sit: 1 }, { lift: up }); return a; };
  const SIT = { pet: [2, -1, .34], tam: [3, -1, .34], orrin: [4, -1, -.18], button: [5, -1, .34], ada: [6, -1, -.10], wick: [7, -1, .34], stilt: [8, -1, -.2], ansel: [2, 1, .10], also: [4, 1, .34], dunk: [6, 1, -.05], wren: [8, 1, .22] };
  const feast = (d, L = SIT) => { d.tb = d.prop(P.table(G), TB[0], 0, TB[1]); for (const k in L) seat(d, k, ...L[k]); };
  X('The Collector', [
    { at: 'camp', at3: 1, s: .35, h: 15.6, wx: 'fair', mu: 'march', mv: .45, cast: {}, start: d => { d.F = d.frame_('camp_elk'); d.put('rolfe', 1.6, 2.2, .1); d.put('hero', 1.1, 5.4, PI); d.put('dog/1', 2.4, 5.8, PI, { pose: 'sit', wag: 0 }); d.look('rolfe', 'hero'); d.look('hero', 'rolfe'); d.look('dog/1', 'rolfe'); }, 
      say: ['And in the spring there came a rat, in two pairs of gloves.', ['r', 'Rolfe. You will have heard of me. It was all true, and I was younger.', { p: .2 }], ['r', 'I HAD the boy. Fourteen J. SEALED! And you OPENED him. I had to have a lie-down.'], ['r', 'But there are eleven more of them up there. A complete SET, sir. Do you know what a complete set FETCHES?', { p: .2 }], ['h', 'They’re not a set. They’re people.', { p: .3 }], ['r', '“People.” Oh, that is GOOD. I’ll put that in the catalogue.']],
      do: { 2: d => d.pose('rolfe', { raise: .4 }), 3: d => d.pose('rolfe', { reach: .4 }), 5: d => d.pose('rolfe', {}) },
      cam: { 0: { a: [5.2, 1.6, 8.8], b: [4.2, 1.4, 7.8], l: [1.4, 1.1, 3.4], f: [44, 40], dof: .15 }, 1: { a: [.5, 1.3, 5.2], b: [.7, 1.3, 4.9], l: ['rolfe', .82], f: [38, 32] }, 3: { a: [2.7, 1.15, 4.6], b: [2.5, 1.2, 4.4], l: ['rolfe', .82], f: [38, 32] }, 4: { a: [2.3, 1.45, 3.2], l: ['hero', .87], f: [34, 32] }, 5: { a: [.7, 1.3, 4.9], l: ['rolfe', .82], f: [33, 30] } } },
    { at: 'camp', at3: 1, s: .35, h: 18.6, wx: 'fair', mu: 'sad', mv: .4, cast: {}, start: d => { d.F = d.frame_('camp_elk'); d.put('rolfe', 1.6, 2.2, .1); d.put('hero', 1.1, 5.0, PI); d.look('rolfe', [2.6, .4, 3.0]); d.look('hero', 'rolfe'); }, tail: 1.2,
      say: [['r', 'I wouldn’t harm them. I would only KEEP them. On a shelf, with a light on. Where nobody could ever play with them again.'], ['n', 'He had his supper laid out, for one. It was a cracker, and a square of cheese, still in its wrapper. You could tell that he had been saving it.', { p: .4 }], ['n', 'And there were a great many things that the bear could have said. What he said was,', { p: .4 }], ['h', 'Have you eaten?', { p: .4 }], ['r', 'I… beg your pardon?', { p: 1.2 }]],
      do: { 3: d => d.act.hero.tilt = .12, 4: d => { d.look('rolfe', 'hero'); d.act.rolfe.tilt = -.12; } },
      cam: { 0: { a: [.6, 1.25, 4.6], b: [.9, 1.2, 4.2], l: ['rolfe', .82], f: [36, 28] }, 1: { a: [4.2, 1.9, 6.4], b: [3.8, 1.7, 6.0], l: [1.6, 1.0, 3.2], f: [42, 38], dof: .15 }, 3: { a: [2.1, 1.45, 3.0], b: [2.0, 1.45, 3.1], l: ['hero', .87], f: [32, 29] }, 4: { a: [.9, 1.2, 4.3], b: [1.0, 1.2, 4.1], l: ['rolfe', .82], f: [31, 25] } } },
    { at: 'hollow', s: .4, h: 19.3, wx: 'fair', mu: 'creep', mv: .3, cast: { mother: [3.9, -7.2, 0] }, start: d => { feast(d); seat(d, 'rolfe', 10, 1, .2); seat(d, 'hero', 10, -1, .12); for (const k in SIT) d.look(k, 'rolfe'); d.look('hero', 'rolfe'); d.look('rolfe', [3.2, .8, 5.4]); d.look('mother', 'rolfe'); }, shine: .4, tail: .6,
      say: ['So Rolfe sat down at the very end of the table, with his gloves on, and he did not touch anything. And all the way up both sides, they stopped talking.', ['n', 'The Mother got up. She walked the whole length of the table. She stopped behind his chair, and he shut his eyes. And she turned his ear over. And she read his label.', { p: .5 }]],
      do: { 's5': () => S.tn(.5, 2600, 2400, .06, { rev: 1 }), 1: d => { d.go('mother', 6.1, -4.5, 1.5); }, 's10.4': d => { d.go('mother', 5.75, 5.6, 1.5); }, 's17.4': d => { d.face('mother', 'rolfe'); d.pose('mother', { reach: .8, hunch: .5 }); } },
      cam: { 0: { a: [2.6, 3.2, 12.4], b: [3.4, 2.2, 10.2], l: [3.9, .9, 1], m: [4.1, .9, 4], f: [46, 42], dof: 0 }, 1: { a: [2.0, 1.7, 9.2], b: [2.6, 1.6, 8.6], l: ['rolfe', .8], m: ['rolfe', .95], f: [44, 38], dof: .15 } } },
    { at: 'hollow', s: .4, h: 19.5, wx: 'fair', mu: null, mf: 1, cast: { mother: [5.75, 5.6, -2.2, { reach: .6, hunch: .5 }] }, start: d => { feast(d); seat(d, 'rolfe', 10, 1, .2); seat(d, 'hero', 10, -1, .12); for (const k in SIT) d.look(k, 'rolfe'); d.look('hero', 'rolfe'); d.look('mother', 'rolfe'); d.look('rolfe', [3.9, 1.5, 9]); d.prop(P.card(G, ['HARROW STUFFING', '& NOVELTY CO.', 'LITTLE ONE. LOT 31.'], .20, .12, '#f3ead2', '#7c2f3c', '"Barlow Condensed", sans-serif'), 5.0, 1.30, 6.22, -.25); }, shine: .3, lamp: [[3.7, 1.9, 7.3], 3.0, 0xffc890, 0], tail: 1.0,
      say: ['“Harrow Stuffing and Novelty,” it said. “Little one. Lot thirty-one.”', ['r', 'That is a mistake. I am five foot two. I am a RAT.', { p: .9 }], ['r', 'I was always… very tall. For my age.', { p: 1.3 }]],
      do: { 1: d => { d.look('rolfe', 'mother'); d.act.rolfe.tilt = .1; }, 2: d => { d.look('rolfe', [3.9, .8, 6.6]); d.act.rolfe.tilt = -.12; } },
      cam: { 0: { a: [3.7, 1.35, 7.5], b: [3.9, 1.35, 7.2], l: [5.0, 1.32, 5.9], f: [36, 30], dof: .5 }, 1: { a: [3.1, 1.3, 7.2], b: [3.3, 1.3, 7.0], l: ['rolfe', .92], f: [36, 29] } } },
    { at: 'hollow', s: .4, h: 19.6, wx: 'fair', mu: 'grand', mv: .7, cast: { mother: [6.1, 5.0, -2.0] }, start: d => { const { pet, ...rest } = SIT; feast(d, rest); seat(d, 'rolfe', 10, 1, .2); seat(d, 'hero', 10, -1, .12); for (const k in rest) d.look(k, 'rolfe'); d.look('hero', 'rolfe'); d.look('mother', 'rolfe'); d.put('pet', 3.9, 1.6, 0, {}, { lift: .80 }); d.look('pet', 'rolfe'); d.look('rolfe', 'pet'); }, shine: .3, lamp: [[3.0, 2.2, 7.0], 3.6, 0xffc890, 0], tail: 1.5,
      say: ['And Pet climbed up onto the table. And she walked along it, in between the plates, until she was nose to nose with him.', ['p', 'You’re ENORMOUS!', { p: .5 }], ['p', 'You’re the biggest little one there has EVER BEEN!', { p: .3 }], ['n', 'He took his gloves off. There were two pairs. It took some time. And then he picked up a fork.', { p: 1.3 }]],
      do: { 's0.1': d => d.go('pet', 4.05, 5.1, .72), 1: d => { d.pose('pet', { raise: .9 }); }, 2: d => { d.pose('pet', { reach: 1 }); giggle(-.4, .5)(); }, 3: d => { d.pose('pet', {}); for (const k of ['button', 'also', 'tam', 'wick', 'ansel']) d.pose(k, { sit: 1, raise: .8 }); }, 's15': d => d.pose('rolfe', { sit: 1, reach: .7 }) },
      cam: { 0: { a: [4.0, 1.55, 8.4], b: [3.9, 1.6, 7.6], l: [4.0, 1.15, 3.4], m: ['pet', .72], f: [44, 40], dof: .2 }, 1: { a: [3.05, 1.6, 6.75], b: [3.2, 1.6, 6.55], l: [4.3, 1.25, 5.3], f: [42, 38], dof: .3 }, 3: { a: [2.6, 1.55, 7.9], b: [2.2, 2.4, 9.4], l: [4.6, 1.2, 5.6], m: [4.0, .9, 3.0], f: [38, 46], dof: .1 } } },
    { at: 'hollow', s: .4, h: 20.0, wx: 'clear', cast: {}, start: d => { feast(d); seat(d, 'rolfe', 10, 1, .2); seat(d, 'hero', 10, -1, .12); d.prop(P.book(G), 4.5, .82, 5.55, -PI / 2); d.look('rolfe', [4.5, .9, 5.55]); d.look('hero', [4.5, .9, 5.55]); d.pose('rolfe', { sit: 1, reach: .5 }); }, shine: .3, lamp: [[3.4, 1.9, 7.0], 3.0, 0xffc890, 0], tail: 1.4,
      say: ['After the pie, he got out his ledger. He turned to the last page, and he crossed something out, and he wrote something in.', ['r', '“One family. Complete. Slightly worn.”', { p: .5 }], ['r', '“Not for sale.”', { p: .6 }]],
      do: { 1: () => S.page() },
      cam: { 0: { a: [3.2, 1.6, 7.0], b: [3.5, 1.5, 6.7], l: [4.5, 1.1, 5.5], f: [44, 36], dof: .3 }, 2: { a: [3.3, 1.35, 6.9], b: [3.4, 1.35, 6.7], l: ['rolfe', .92], f: [32, 27] } } }
  ]);

  // ================================================================ 13
  X('Two Notes', [
    { at: 'yard', s: .55, h: 19.7, wx: 'fair', mu: 'theme', mv: .5, clear: [1.2, 34, 1.2, 4, 3], cast: { hero: [-.50, 4.1, 0], 'dog/1': [.6, 6.4, .1, { pose: 'sit', wag: .3 }], mother: [-.4, 19, PI, { reach: .9 }] }, shine: .4, start: d => { d.look('hero', 'mother'); d.look('mother', 'hero'); d.look('dog/1', 'mother'); }, tail: 1.4, lead: 1.0,
      say: ['There was one thing left. It had been standing at the edge of the trees since the first night.', ['n', 'Two notes. Up, and then down.', { p: 1.6 }], ['n', 'For three nights they had stood out there, and called. And he had thought that they were calling his dog.', { p: .6 }], ['n', 'They were calling him.', { p: .9 }], ['n', 'It was his name. He had given it to the dog, because it was the only one he had.', { p: 1.0 }]],
      run: (d, t) => { if (t > d.S.L[0].e + .3 && !d.did.w) { d.did.w = 1; d.whistle(0, 1, .2); } },
      cam: { 0: { a: [-1.75, 2.0, 2.2], b: [-1.6, 1.95, 2.6], l: [-.7, 1.4, 14], f: [44, 32], dof: 0 }, 2: { a: [-.2, 1.4, 15.4], b: [-.3, 1.5, 15.9], l: ['mother', .84], f: [36, 30], dof: .3 }, 3: { a: [.9, 1.45, 7.8], b: [.3, 1.45, 6.4], l: ['hero', .87], f: [36, 25], dof: .8 } } },
    { at: 'set', set: 'first', mu: 'grand', mv: .55, cast: { mother: [-.9, -1.9, .4, { sit: 1 }], cub: [-.1, -1.3, .5, { sit: 1 }], orrin: [-3.0, .2, 1.6, { sit: 1 }], ada: [2.7, -.9, -1.3, { sit: 1 }], pet: [2.0, .9, -2.0, { sit: 1 }], wick: [-1.9, 1.5, 2.5, { sit: 1 }] }, start: d => { d.look('mother', 'cub'); d.look('cub', 'mother'); for (const k of ['orrin', 'ada', 'pet', 'wick']) d.look(k, 'cub'); }, shine: .35, tail: .7,
      say: ['Because there had been a green hill, once. And he had been very small on it. And everybody was very tall, or very short, and it had seemed fine.', 'And somebody with long paws had taught him two notes. She gave it to him because he could reach it.', ['n', 'He was the most ordinary one that they had ever had. And she thought that that ought to be worth something, to somebody. She thought that he could have a shelf of his own.', { p: .3 }]],
      do: { 1: d => { d.look('cub', [0, 1.2, 3]); wh(.25, .35, 0)(); } },
      cam: { 0: { a: [4.2, 2.6, 4.8], b: [2.6, 1.7, 3.6], l: [-.3, .7, -.9], f: [52, 44], dof: .1 }, 1: { a: [1.1, .8, .9], b: [.8, .75, .5], l: ['cub', .8], f: [42, 34], dof: .5 }, 2: { a: [.95, .72, .75], b: [.75, .75, .5], l: ['mother', .72], f: [42, 35], dof: .4 } } },
    { at: 'yard', bare: 1, s: 1.0, h: 6.6, wx: 'fog', des: .4, mu: 'sad', mv: .5, cast: { cub: [0, 12, .1] }, start: d => { d.act.cub.hold(P.bag(G), { up: .32 }); d.look('cub', [0, .8, 30]); }, tail: 1.1,
      say: ['So she washed him, by hand. And she put him by the road, with his boots clean, the way that you do with somebody whom you want treated right.', ['n', 'And a lady from the county got down from a truck, and she asked him what his name was. So he told her. Two notes.', { p: .4 }], ['n', 'And she wrote down “Bear.”', { p: 1.9 }]],
      run: (d, t) => { if (t > d.S.L[1].e + .15 && !d.did.w) { d.did.w = 1; d.whistle(.1, .5, 0); } },
      cam: { 0: { a: [3.6, 1.0, 17.4], b: [2.4, .7, 15.6], l: ['cub', .7], f: [40, 34], dof: .4 }, 2: { a: [.8, .55, 14.2], b: [.6, .55, 13.8], l: ['cub', .84], f: [34, 27], dof: .7 } } },
    { at: 'yard', s: 2.2, h: 21.4, wx: 'clear', mu: 'march', mv: .5, cast: { pet: [.42, 2.95, PI], tam: [1.30, 2.9, PI], wick: [1.72, 3.1, PI, { peek: 1 }], button: [.88, 3.25, PI], orrin: [2.9, 5.0, -2.7] }, shine: .5, start: d => { d.act.pet.hold(P.plate(G), { up: .02 }); d.pose('pet', { reach: 1 }); }, tail: .7, lead: .6,
      say: ['The knocking was somebody dropping in. The face at the window was somebody seeing whether he was up. And the laughing was his cousins.', ['n', 'He had hit one of them with a pan.', { p: .4 }]],
      do: { 's0.2': knock(2, .8), 's3.5': giggle(.4, .7), 's5.5': giggle(-.4, .8), 1: d => { S.tn(.9, 740, 700, .12, { type: 'triangle', rev: .6 }); d.face('button', .1); d.look('button', [1.0, .95, 6]); d.act.button.tilt = .4; } },
      cam: { 0: { a: [.9, 1.7, 8.6], b: [1.0, 1.25, 6.4], l: [1.0, 1.0, 2.9], f: [42, 38], dof: .2 }, 1: { a: [1.0, .95, 5.5], b: [1.0, .95, 5.2], l: ['button', .82], f: [32, 29] } } },
    { at: 'yard', s: .55, h: 20.0, wx: 'clear', mu: 'grand', mv: .55, cast: { hero: [.6, 15.2, 0], mother: [.9, 17.2, PI], 'dog/1': [-.8, 15.4, .2, { pose: 'sit', wag: .7 }] }, shine: .4, start: d => { d.look('hero', 'mother'); d.look('mother', 'hero'); lantern(); }, lamp: ['hero', 7], tail: 1.6,
      say: ['Nobody had been hunting him. It was supper.', 'It had been supper every night, for forty years. She had kept a plate warm. And she had only ever wanted to ask him one thing.', ['m', 'What time do you call THIS?', { p: 1.1 }]],
      do: { 2: d => { d.pose('mother', { reach: .5, hunch: .3 }); } },
      cam: { 0: { a: [3.8, 1.6, 17.0], b: [3.2, 1.6, 16.5], l: [.75, 1.35, 16.2], f: [42, 38], dof: .2 }, 1: { a: [2.35, 1.5, 17.3], b: [1.95, 1.5, 16.9], l: ['hero', .84], f: [40, 32] }, 2: { a: [-.75, 1.6, 14.7], b: [-.5, 1.6, 15.0], l: ['mother', .80], f: [44, 36] } } },
    { at: 'yard', s: .55, h: 20.2, wx: 'clear', cast: { hero: [-.93, 3.0, 0, { hunch: .8 }] }, door: 1, start: d => d.look('hero', [0, 1.0, 9]), tail: .4,
      say: ['So he banked the stove. He left the door open. And then he stood up straight.', ['n', 'He had not done that in years. He did not hit his head. He knew how tall he was, now.', { p: .7 }]],
      run: (d, t) => { const a = d.act.hero, k = Math.min(1, Math.max(0, (t - d.S.L[0].e + .9) / 1.8)), e = k * k * (3 - 2 * k); a.want = { hunch: .8 * (1 - e) }; a.q.S = .74 + .17 * e; if (k > .5) d.look('hero', [0, 2.4, 14]); },
      end: d => { if (d.act.hero) d.act.hero.q.S = .74; },
      cam: { 0: { a: [1.1, .9, 7.0], b: [.7, 1.0, 6.2], l: [-.93, 1.2, 3.0], m: [-.93, 1.65, 3.0], f: [40, 36], dof: .3 } } },
    { at: 'hollow', clear: [0, 46, 0, 14, 4.5], s: .55, h: 20.4, wx: 'clear', mu: 'grand', mv: .8, cast: { mother: [-.8, 40, PI], grown: [.6, 40.2, PI], pet: [1.6, 39.4, PI], tam: [-2.0, 39.2, PI], orrin: [-3.0, 41.5, PI], ada: [2.8, 41.6, PI], wick: [1.7, 41.4, PI], button: [-1.4, 42, PI], also: [-.4, 42.4, PI], stilt: [3.6, 43.2, PI], dunk: [-1.6, 44.4, PI], 'dog/1': [.4, 36.6, PI, { pose: 'stand', wag: .8 }] }, shine: .5, start: d => { for (const k of ['orrin', 'ada', 'stilt']) d.act[k].hold(P.lantern(G), { up: .2 }); d.act.grown.want = {}; }, lamp: ['orrin', 9], tail: 1.0,
      say: ['It is a long way in the dark, and he did not put a foot wrong. He had never been up that road before. He knew where it turned.', ['n', 'Somebody took hold of his paw, and had to reach up to do it. Somebody else was wearing his hat. It looked better on them.', { p: .3 }]],
      do: { 's0.1': d => { for (const k in d.act) if (d.act[k].on) { const a = d.act[k], y = d.F.rot; const p = d.F.w(0, 0, 0); a.to = a.pos.clone(); a.to.x -= Math.sin(y) * 22; a.to.z -= Math.cos(y) * 22; a.speed = .95; } }, 's3': giggle(.3, .4) },
      cam: { 0: { a: [-.4, 1.5, 27], b: [-.2, 1.3, 25], l: [0, 1.4, 38], m: [0, 1.4, 31], f: [38, 40], dof: .1 }, 1: { a: ['grown', .8, -2.6, .2, 2.6], l: ['grown', .72], f: [42, 38], soft: 5, dof: .2 } } },
    { at: 'hollow', s: .55, h: 20.6, wx: 'clear', mu: 'grand', mv: .8, cast: {}, start: d => { feast(d, { ...SIT, rolfe: [10, 1, .2] }); seat(d, 'grown', 5, 1, -.06); seat(d, 'mother', 9, -1, .0); d.put('dog/1', 2.2, 1.0, PI / 2, { pose: 'sit', wag: .8 }); for (const k of [...Object.keys(SIT), 'rolfe', 'mother', 'dog/1']) d.look(k, 'grown'); d.look('grown', 'pet'); }, shine: .35, lamp: [[3.9, 2.7, 1.2], 6, 0xffc890, 0], tail: .6, warm: 6,
      say: ['There is a table. It is about forty feet long. None of the chairs are the same height. And there is one that is exactly his.', ['p', 'He CAME! I TOLD you he’d come!', { p: .4 }], ['o', 'You said that every night, Pet.'], ['p', 'And I was RIGHT!'], ['d', 'Soap.', { p: .6 }], ['all', 'Amen.', { p: .3 }]],
      do: { 1: d => { d.pose('pet', { sit: 1, raise: 1 }); }, 2: d => { d.look('orrin', ['pet', .9, 0, .3, .6]); }, 3: d => { d.pose('pet', { sit: 1 }); }, 4: d => { for (const k in SIT) if (k !== 'dunk') d.look(k, 'dunk'); d.look('dunk', [3.3, 1.5, 3.6]); d.look('grown', 'dunk'); } },
      cam: { 0: { a: [-3.8, 4.2, 9.4], b: [1.0, 2.2, 6.4], l: [3.9, .9, .6], f: [50, 44], dof: 0 }, 1: { a: [4.3, 1.55, -1.75], b: [4.2, 1.5, -1.85], l: ['pet', .9], f: [46, 42] }, 2: { a: [4.55, 2.0, -2.1], l: ['orrin', .78], f: [46, 43] }, 3: { a: [4.2, 1.5, -1.9], l: ['pet', .9], f: [42, 38] }, 4: { a: [3.6, 1.8, 3.1], b: [3.65, 1.75, 2.95], l: ['dunk', .80], f: [50, 46] }, 5: { a: [1.4, 1.9, 6.6], b: [1.2, 2.0, 6.8], l: [3.9, 1.0, .8], f: [44], dof: 0 } } },
    { at: 'hollow', s: .55, h: 20.7, wx: 'clear', cast: {}, start: d => { feast(d, { ...SIT, rolfe: [10, 1, .2] }); seat(d, 'grown', 5, 1, -.06); seat(d, 'mother', 9, -1, .0); d.put('dog/1', 5.7, .55, -PI / 2, { pose: 'sit', wag: .9 }); d.look('grown', 'ada'); d.look('dog/1', 'grown'); const n = [...Object.keys(SIT), 'rolfe', 'mother']; n.forEach((k, i) => d.look(k, n[(i + 3) % n.length])); }, run: (d, t) => { const n = [...Object.keys(SIT), 'rolfe', 'grown']; for (let i = 0; i < n.length; i++) { const a = d.act[n[i]]; if (!a?.on) continue; if (Math.sin(t * .9 + i * 2.4) > .55) { a.talkT = .1; a.amp = .3 + .3 * Math.sin(t * 13 + i); } a.want = { sit: 1, reach: .35 + .35 * Math.sin(t * 1.3 + i * 1.9) }; } }, shine: .35, lamp: [[3.9, 2.7, 1.2], 6, 0xffc890, 0], tail: 2.6, warm: 6, out: 1.0,
      say: ['Everybody was talking at once. Somebody passed the bread. He passed it on. And it came round again, because nobody had told it to stop.', ['n', 'And under the table, somebody leaned on his foot. He weighed almost nothing at all.', { p: .5 }]],
      do: { 's1': giggle(.4, .4), 's4': giggle(-.5, .4), 's8': giggle(.1, .4) },
      cam: { 0: { a: [2.5, 1.55, -1.4], b: [2.4, 1.6, 1.4], l: ['grown', .82], f: [44, 40], dof: .15 }, 1: { a: [7.4, 1.2, 1.9], b: [16, 14, 19], l: ['grown', .7], m: [2, 1.5, 0], f: [40, 48], dof: 0, ease: 'in' } } },
    { at: 'yard', s: 1.2, h: 9.0, wx: 'fair', mu: 'theme', mv: .6, stove: false, door: 1, cast: {}, tail: .7,
      say: ['In the summer, a man from the county found the cabin. Ten feet by ten, with a good roof on it. He saw how high up the shelves were, and he wondered who on earth it had been built for.', ['n', 'And then he heard somebody laugh. And he decided that he did not get paid enough.', { p: .3 }]],
      do: { 1: giggle(.5, .7) },
      cam: { 0: { orb: [11, 14, 1.8, 3.4, -.5, .1], o: [0, 0, 2], l: [0, 1.4, 1], f: [42, 40], dof: .1 } } },
    { at: 'pine', s: 1.2, h: 7.2, wx: 'fair', mu: 'theme', mv: .7, cast: {}, start: d => { d.stk = d.prop(stick(G), 1.0, .07, .9, .5); }, tail: 3.0, out: 1.2,
      say: ['Behind the big pine there is a little heap of stones, and a stick.', ['n', 'Every morning, the stick has moved.', { p: 1.0 }]],
      run: (d, t) => { const k = Math.min(1, Math.max(0, (t - d.S.L[1].e - .5) / 1.2)), e = k * k * (3 - 2 * k); d.stk.position.copy(d.F.w(1.0 + e * .45, .07, .9 + e * .5)); d.stk.rotation.y = d.F.rot + .5 + e * 1.1; if (k > 0 && !d.did.s) { d.did.s = 1; S.bark(1, .3, .16); } },
      cam: { 0: { a: [2.8, 1.2, 4.6], b: [1.9, .55, 3.2], l: [.6, .25, .5], f: [40, 32], dof: .4 } } },
    { at: 'yard', s: 2.35, h: 20.7, wx: 'clear', mu: 'theme', mv: .9, stove: true, cast: {}, lead: 7.5, tail: 5, out: 1.4,
      say: [['n', 'If you should hear a knock tonight, do answer it.', { p: 0 }], ['n', 'It is only supper.', { p: .5 }]],
      do: { 's0.8': d => d.big('Plush Hill', 'Produced by Jack Orville Rose Jr\n\nTold by a recorded British narrator, and played by the toys themselves'), 's7': d => { d.big(null); }, 's7.1': knock(3, .8) },
      cam: { 0: { a: [-7.5, 2.1, 15.5], b: [-26, 19, 44], l: [-1.2, 1.35, 0], m: [2, 9, -14], f: [40, 58], ease: 'in', dof: .1 } } }
  ]);
  return C;
}

function stick(G) { const k = P.kit(G); k.pole(new (G.pl.pos.constructor)(-.42, 0, 0), new (G.pl.pos.constructor)(.42, .02, .05), .030, G.E.field.mats.barkM, .9, 1.2, 7); return P.done(k); }
// a card, propped up so that it can be read
function card(d, L, x, z, ry, w, h) { const o = d.prop(P.card(d.G, L, w, h), x, .045, z, ry); o.rotation.order = 'YXZ'; o.rotation.x = -.5; return o; }
