// The whole story in fifteen short films of about ninety seconds each, cut from the story film and the new scenes.
// Each entry: [where the shot comes from, which shot, which of its lines are kept, changes]. Produced by Jack Orville Rose Jr
import { reel } from './reel.js';
import { scenes } from './scenes.js';
export const SHORTS = [
  ['Plush Hill', [[0, 0, [0, 1, 2]], [0, 1, [0, 1, 2]], [0, 2, [0, 1, 2]], ['committee', 0, [0, 1, 2, 3, 4]]]],
  ['Marjorie', [['roof', 0, [0, 1]], ['roof', 1, [0, 1, 2, 3]], ['roof', 2, [0, 1]], [1, 1, [0, 1, 2, 3]], ['note', 0, [0, 1]], ['note', 2, [0]], [1, 3, [2]]]],
  ['Close to Transport', [[1, 4, [0, 1, 2]], [1, 5, [0, 2, 3]], [1, 6, [1]], [1, 7, [0, 1]]]],
  ['A Light Sort of Dog', [[2, 0, [0, 1, 2, 3]], [2, 1, [0, 1]], [2, 2, [0, 1, 2]], ['dogq', 1, [0, 1]]]],
  ['Things That Knock', [[3, 0, [0, 1]], [3, 1, [0, 1, 2, 3, 4]], [3, 2, [0, 1, 2]], ['tree15', 0, [1, 2]], ['tree15', 1, [0, 1, 2, 3]], [3, 5, [0, 1, 2]]]],
  ['The Third Night', [[4, 0, [1]], [4, 1, [0, 1, 2, 3]], [4, 3, [0]], [4, 4, [0, 1, 2]], [4, 5, [0, 1]]]],
  ['Channel Nine', [[5, 1, [0, 1, 2]], [5, 2, [1]], [5, 3, [0, 1, 2, 3]], ['soup', 0, [0, 1, 2, 3]], ['soup', 1, [0]]]],
  ['Harrow', [[6, 0, [0, 1]], [6, 1, [0, 1]], [6, 2, [0, 1]], [6, 3, [0, 1]], [6, 4, [1]]]],
  ['The Bottom of the Gorge', [[7, 0, [0, 1]], ['down', 0, [0, 1, 2, 3, 4, 5]], [7, 1, [0]], [7, 2, [0, 2, 3, 4]], [7, 3, [0, 1]]]],
  ['Mint in Box', [[8, 0, [0]], [8, 1, [0, 1, 2, 3]], [8, 2, [0]], [8, 3, [1, 2, 3, 4]], [8, 4, [0, 1]]]],
  ['The Hollow', [['rehearse', 1, [1, 2]], [9, 0, [0, 1]], [9, 1, [0, 1]], [9, 2, [0, 1, 2, 3, 4, 5, 6]], [9, 3, [0, 1]], [9, 5, [0, 1]]]],
  ['Hand Wash Only', [[10, 1, [0, 1, 2, 3, 4]], [10, 2, [0, 1]], [10, 3, [1, 2]], [10, 4, [1, 2]], [10, 5, [0, 3]]]],
  ['The Ice', [[11, 0, [0, 1]], [11, 1, [0, 1]], [11, 2, [0, 1, 2]], ['watch', 0, [0]], ['watch', 1, [0, 1, 2, 3]]]],
  ['The Collector', [['rolfe', 1, [0, 1]], [12, 0, [3, 4, 5]], [12, 1, [3, 4]], [12, 2, [1]], [12, 3, [0, 1, 2]], [12, 4, [1, 2]], [12, 5, [0, 1, 2]]]],
  ['Two Notes', [[13, 0, [0, 3, 4]], [13, 4, [0, 1, 2]], [13, 7, [0, 1, 2, 3, 4, 5]], ['marjend', 1, [0, 1, 2, 3]], [13, 11, [0, 1]]]]
];
export function shorts(D) {
  const R = reel(D), Q = scenes(D), N = SHORTS.length; return SHORTS.map(([n, L], i) => { const shots = L.map(([a, s, keep], j) => { const src = (typeof a === 'number' ? R[a] : Q[a]).shots[s], first = j === 0, last = j === L.length - 1, q = { ...src, keep, sc: typeof a === 'string' ? a : undefined, L: undefined, sp: undefined, way: undefined, card: undefined, lead: first ? 3.1 : Math.min(src.lead ?? .55, src.do && Object.keys(src.do).some(k => /^s/.test(k)) ? 2 : .5), tail: last ? 2.6 : Math.min(src.tail ?? .4, .55), out: last ? 1.2 : .01 };
      if (first) { const st = src.start; q.start = d => { st?.(d); d.big(n, `Plush Hill, film ${i + 1} of ${N}\nProduced by Jack Orville Rose Jr`); }; const dd = { ...(src.do || {}) }; for (const k in dd) if (/^s/.test(k) && /big\(/.test(String(dd[k]))) delete dd[k]; q.do = { ...dd, 's2.75': d => d.big(null) }; }
      return q; }); return { n, k: `Film ${i + 1} of ${N}`, quiet: 1, short: 1, shots }; });
}
