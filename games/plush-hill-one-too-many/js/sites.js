// Plush Hill: One Too Many. Two maps. A: the Mere, a long time ago. B: the Drift, a long time from now. Produced by Jack Orville Rose Jr
// Metres. x runs west to east, z runs north to south, and the middle of each map is 0, 0
export const MAP = globalThis.PHMAP || 'A', A = MAP === 'A';
export const HOME = A ? { x: 0, z: 0 } : { x: 620, z: 560 }; // the middle of the lake, and of the island in it
export const CITY = { x0: -9e3, x1: -8990, z0: -9e3, z1: -8990, y: 0, dx: 75, dz: 70 }; // no city here
const HX = HOME.x, HZ = HOME.z;
export const RIVER = A ? [[[980, -980, 60, 1.2, .4, 9], [900, -880, 50, 1.3, .4, 9], [800, -840, 40, 1.4, .5, 10]]] : [[[980, -980, 60, 1.2, .4, 9], [930, -900, 50, 1.3, .4, 9], [860, -870, 40, 1.4, .5, 10]]];
const R = (n, w, pts, o = {}) => Object.assign(pts, { n, w, k: 'track', ...o });
export const ROADS = A ? [
  R('The causeway', 2.3, [[-6, 356], [4, 318], [0, 270], [-5, 226], [3, 180], [4, 130], [0, 88], [0, 52], [0, 30]]),
  R('Button Lane', 1.7, [[4, 318], [-60, 306], [-130, 312], [-196, 296], [-250, 262]]),
  R('Nobody’s Path', 1.3, [[-250, 262], [-300, 214], [-296, 158], [-336, 110], [-330, 58], [-352, 20]])
] : [
  R('The way down', 1.9, [[-640, -566], [-600, -548], [-560, -500], [-548, -440], [-500, -390], [-440, -350], [-392, -300]]),
  R('Between the beds', 1.8, [[-392, -300], [-330, -252], [-268, -204], [-200, -160], [-140, -104], [-70, -50]]),
  R('Haberdasher Street', 2.6, [[-70, -50], [-10, 0], [50, 44], [110, 92], [176, 132], [236, 190]]),
  R('The old motorway', 2.4, [[236, 190], [300, 236], [370, 250], [440, 290], [520, 320], [590, 336], [618, 330]]),
  R('The causeway', 2.3, [[618, 330], [620, 372], [616, 420], [622, 470], [638, 502], [658, 528], [664, 562], [654, 592], [636, 604], [621, 601], [620, 586], [620, 568]].map(([x, z]) => [HX * 2 - x, z]))
];
export const MOTOR = { n: '', w: 1, h: 0, pts: [[9e3, 9e3], [9060, 9e3], [9120, 9e3]] };
export const PLACES = A ? [
  { id: 'house', n: 'Threadneedle House', x: 0, z: -16, rot: 0, r: 30, flat: 38, blend: 16, y0: 4.6, d: 'A home for small things.' },
  { id: 'halt', n: 'Nether Halt', x: -4, z: 352, rot: Math.PI, r: 12, flat: 15, d: 'Parcels only.' },
  { id: 'buttons', n: 'The Button Field', x: -262, z: 252, rot: .6, r: 26, flat: 24, d: 'One for everybody who used to be here.' },
  { id: 'nobody', n: 'Where nobody is', x: -356, z: 12, rot: 1.2, r: 14, flat: 12, d: 'There is nobody in the wood.' }
] : [
  { id: 'cabin', n: 'The cabin', x: -640, z: -580, rot: .5, r: 14, flat: 12, d: 'Ten foot by ten foot, and most of it lint.' },
  { id: 'beds', n: 'The Beds', x: -230, z: -180, rot: 0, r: 60, flat: 176, blend: 70, d: 'Everybody has been put to bed.' },
  { id: 'marj', n: 'A very long bed', x: -372, z: -274, rot: .75, r: 14, flat: 11, blend: 18, d: 'You know who.' },
  { id: 'button', n: 'The Button', x: 74, z: 34, rot: .4, r: 22, flat: 16, blend: 26, d: 'It used to hold the city on.' },
  { id: 'shop', n: 'Haberdasher Street', x: 130, z: 104, rot: .7, r: 40, flat: 60, blend: 40, d: 'They only move when you are not looking.' },
  { id: 'reels', n: 'The fallen reels', x: 440, z: 288, rot: 0, r: 26, flat: 24, blend: 30, d: 'It was close to transport.' },
  { id: 'house', n: 'Threadneedle House', x: HX, z: HZ - 16, rot: 0, r: 30, flat: 38, blend: 16, y0: 4.6, d: 'Still here.' }
];
const FAR = { id: 'far', x: 9e4, z: 9e4, rot: 0, y: 0, r: 1, pool: 1, wy: -99, clr: 0 };
export const SITES = PLACES.filter(p => p.flat).map(p => Object.assign(p, { clr: p.flat * .95, blend: p.blend || 22, gr: 0 }));
export const site = id => PLACES.find(p => p.id === id) || FAR, gorge = () => null, GORGE = [], TOWN = [], DOMES = [], FLATS = [], RAIL = [], KETTLE = { x: 9e4, z: 9e4 }, GULLY = [], PASS = [], PASS2 = [], POOLS = [], FOOT = [], GEYSER = null, RUN = { x: 9e4, z: 9e4, heap: [9e4, 9e4], shack: [9e4, 9e4], pools: [], ditch: [], L: [] };
