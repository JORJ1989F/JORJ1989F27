// Plush Hill: Two Weeks. The layout of the whole map in one place: the city, the suburbs, the motorway, the country and the hills.
// Metres. x runs west to east, z runs north to south, and the middle of the map is 0, 0. Produced by Jack Orville Rose Jr
export const CITY = { x0: -900, x1: -300, z0: -760, z1: -200, y: 12, dx: 75, dz: 70 }; // avenues every 75 m, streets every 70 m
export const RIVER = [[[930, -700, 118, 3.0, .8, 14], [800, -560, 96, 3.6, .9, 15], [690, -400, 70, 4.2, 1.0, 16], [560, -250, 48, 5.0, 1.1, 18], [400, -120, 31, 6.0, 1.2, 20], [230, -10, 19, 7.0, 1.3, 22], [60, 90, 11, 8.0, 1.5, 24], [-140, 170, 6, 9.0, 1.7, 26], [-330, 215, 2.6, 10.5, 1.9, 28], [-500, 250, .5, 12, 2.1, 30], [-640, 262, .06, 13, 2.3, 30]]];
const R = (n, w, pts, o = {}) => Object.assign(pts, { n, w, ...o });
// n: name, w: half width, k: kind (street, road, lane, track)
export const ROADS = [
  R('Selvage Road', 4.2, [[-300, -410], [-240, -408], [-170, -396], [-90, -380], [-20, -350], [40, -300], [90, -230], [130, -150], [160, -80], [190, -46], [230, 40], [270, 120], [310, 190], [360, 250], [430, 290], [510, 310]], { k: 'road' }),
  R('Low Street', 3.2, [[-170, -396], [-176, -340], [-190, -285], [-176, -235], [-130, -205], [-70, -200], [-20, -225], [10, -270], [40, -300]], { k: 'lane' }),
  R('Bobbin Lane', 3.0, [[-190, -285], [-120, -292], [-60, -285], [-20, -350]], { k: 'lane' }),
  R('Harbour Road', 3.8, [[-600, -200], [-604, -140], [-620, -70], [-640, 10], [-630, 60], [-560, 90], [-460, 100], [-350, 100], [-240, 70], [-130, 10], [-30, -60], [60, -130], [130, -150]], { k: 'road' }),
  R('The hill road', 3.6, [[510, 310], [580, 340], [640, 390], [660, 450], [630, 510], [650, 570], [720, 600], [780, 640], [800, 700], [780, 760], [800, 820], [850, 860], [900, 880]], { k: 'road' }),
  R('Mill Lane', 3.0, [[-460, 100], [-470, 170], [-440, 320], [-400, 420], [-320, 480], [-200, 500], [-80, 470], [40, 420], [150, 330], [230, 240], [270, 120]], { k: 'lane' }),
  R('Barn track', 2.4, [[430, 290], [470, 200], [480, 100], [500, 10], [560, -60], [640, -110], [700, -180]], { k: 'track' }),
  R('North road', 3.4, [[-300, -690], [-200, -700], [-80, -690], [40, -640], [150, -600], [270, -590], [380, -620], [470, -600], [540, -520], [560, -420], [520, -330], [430, -250], [330, -190], [220, -160], [130, -150]], { k: 'road' })
];
export const MOTOR = { n: 'M1 Bias Motorway', w: 9, h: 8.2, pts: [[-300, -550], [-200, -560], [-90, -540], [10, -480], [90, -400], [150, -300], [180, -190], [190, -46], [180, 90], [150, 220], [120, 360], [100, 520], [90, 700], [90, 900], [100, 1010]] };
export const HILL = { x: 902, z: 884 }; // where the road gives up
// places with a name. r: how near counts as being there
export const PLACES = [
  { id: 'home', fp: [4.8, 4.2], n: '23 Low Street', x: -196, z: -258, rot: 1.45, r: 16, flat: 13, d: 'Home. Mind the ceiling.' },
  { id: 'office', n: 'Soft Goods Ltd', x: -637, z: -515, rot: 0, r: 26, d: 'Row nine. You were in soft goods.' },
  { id: 'square', n: 'Button Square', x: -562, z: -445, rot: 0, r: 30, d: 'The middle of the city, and the biggest button in the world.' },
  { id: 'shop', n: 'Corner Shop', x: -322, z: -397, rot: Math.PI, r: 12, d: 'Tins, batteries and gossip.' },
  { id: 'bank', n: 'The Thread Bank', x: -712, z: -375, rot: 0, r: 16, d: 'They have your house in a drawer.' },
  { id: 'mill', n: 'Wool District Mill', x: -412, z: 452, rot: .5, r: 40, flat: 38, d: 'Where the first moth was spotted. It was wearing it.' },
  { id: 'harbour', n: 'The harbour', x: -684, z: 146, rot: 0, r: 34, d: 'Boats, mostly felt.' },
  { id: 'under', n: 'Under the motorway', x: 186, z: -118, rot: .1, r: 26, flat: 20, d: 'Close to transport.' },
  { id: 'lot', n: 'Honest Stan’s Trucks', x: 268, z: 168, rot: -.7, r: 24, flat: 24, d: 'Good trucks. Bad trucks. Same price.' },
  { id: 'diner', fp: [6.6, 3.9], n: 'The Darning Egg', x: 352, z: 214, rot: .6, r: 18, flat: 16, d: 'Pie, and somebody to eat it near.' },
  { id: 'village', n: 'Little Hemming', x: 505, z: 318, rot: 0, r: 60, flat: 56, d: 'Population: 40. Medium: none.' },
  { id: 'barn', fp: [6.6, 8.6], n: 'Marjorie’s mother’s barn', x: 706, z: -196, rot: 2.4, r: 26, flat: 24, d: 'It has a lovely high ceiling.' },
  { id: 'reservoir', n: 'The reservoir', x: 560, z: -640, rot: 0, r: 40, d: 'Do not swim. You take on water.' },
  { id: 'chapel', n: 'St Bodkin’s', x: 60, z: -610, rot: .3, r: 18, flat: 16, d: 'Evensong, and a dry floor.' },
  { id: 'farm', n: 'Batting Farm', x: 20, z: 402, rot: -.4, r: 30, flat: 28, d: 'They grow stuffing.' },
  { id: 'radio', n: 'Hill Station 3', x: 690, z: 520, rot: 1.1, r: 18, flat: 13, d: 'A mast, and somebody listening.' },
  { id: 'washout', n: 'The washout', x: 902, z: 884, rot: 2.3, r: 22, flat: 12, d: 'The road stops here. The map says “stain.”' }
];
// what the shared engine still asks for, all of it a very long way away
const FAR = { id: 'far', x: 9e4, z: 9e4, rot: 0, y: 0, r: 1, pool: 1, wy: -99, clr: 0 };
export const SITES = PLACES.filter(p => p.flat).map(p => Object.assign(p, { clr: p.flat * .95, blend: 26, gr: 0 }));
export const site = id => PLACES.find(p => p.id === id) || FAR, gorge = () => null, GORGE = [], TOWN = [], DOMES = [], FLATS = [], RAIL = [], KETTLE = { x: 9e4, z: 9e4 }, GULLY = [], PASS = [], PASS2 = [], POOLS = [], FOOT = [], RUN = { x: 9e4, z: 9e4, heap: [9e4, 9e4], shack: [9e4, 9e4], pools: [], ditch: [], L: [] };
