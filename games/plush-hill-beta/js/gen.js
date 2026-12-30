// Generate: everything is downloaded and drawn once before the film or the game begins, so nothing has to be fetched, built or compiled in the middle.
// Every scene is staged and rendered behind this screen at the size it will be shown, then the picture is tuned to run smoothly on this machine.
// Produced by Jack Orville Rose Jr
import { clamp } from './util.js';
const CSS = `#gen{position:fixed;inset:0;z-index:80;display:grid;place-content:center;justify-items:center;gap:14px;padding:24px;background:radial-gradient(circle at 50% 38%,#4a2f50,#1d1422 72%);color:#f8ecd4;text-align:center;font-family:Barlow,system-ui,sans-serif}
#gen h2{font:400 clamp(38px,6vw,92px)/1 Bagel,"Barlow Condensed",sans-serif;margin:0;color:#f8ecd4;text-shadow:0 .05em 0 #7c2230}#gen p{margin:0;font:500 clamp(17px,1.6vw,26px)/1.35 Barlow,sans-serif;min-height:1.4em}#gen small{font:400 clamp(15px,1.3vw,21px)/1.35 Kalam,cursive;color:#e6cfa8;min-height:1.4em}
#gen .t{width:min(640px,82vw);height:26px;border-radius:14px;background:#0006;border:3px dashed #f8ecd488;overflow:hidden}#gen .t i{display:block;height:100%;background:repeating-linear-gradient(60deg,#e9b93c 0 14px,#d99a2b 14px 28px);transform-origin:0 0;transform:scaleX(0);transition:transform .15s linear}
#gen b{font:700 clamp(24px,2.4vw,42px)/1 "Barlow Condensed",sans-serif}#gen div.b{display:flex;gap:12px;flex-wrap:wrap;justify-content:center;margin-top:8px}#gen button{border:0;border-radius:10px;padding:13px 24px;min-height:48px;font:600 20px/1 "Barlow Condensed",sans-serif;background:#ffffff22;color:inherit;cursor:pointer}#gen button.go{background:#c23a4a;font-size:27px;padding:17px 44px}#gen button:hover,#gen button:focus-visible{background:#ffffff40;outline:3px solid #f8ecd4}#gen button.go:hover,#gen button.go:focus-visible{background:#dc4c5c}`;
const LINES = ['Threading every needle.', 'Asking the trees to hold still. One of them already is.', 'Fluffing the bear.', 'Counting the buttons, twice.', 'Warming up the soup.', 'Ironing the lake.', 'Telling Tick it will not be long.', 'Laying forty feet of table.', 'Hiding things behind trees.', 'Winding the owls.'];
// the places, weathers and faces of the game, each drawn once before you walk in
export const world = D => {
  const G = D.G, L = [], add = (n, s) => L.push({ min: 1, say: [], n, ...s }), big = l => clamp((l.s.ext || l.s.r || 14) * .8, 9, 34);
  for (const [s, wx] of [[.4, 'fair'], [1.4, 'fair'], [2.4, 'cloudy'], [3.4, 'snow']]) for (const h of [10, 19.2, 22]) add('The yard, all year round', { at: 'yard', s, h, wx, cam: { 0: { a: [-7.5, 1.7, 14], l: [-1, 1.2, 0], f: [66], dof: 0 } } });
  for (const [wx, s] of [['rain', 1.3], ['storm', 1.3], ['fog', 2.4]]) add('The weather', { at: 'yard', s, h: 15, wx, cam: { 0: { a: [6, 1.7, 12], l: [0, 1.5, 40], f: [72], dof: 0 } } });
  for (const h of [11, 21]) for (const [a, l] of [[[1.4, 1.6, 1.5], [-.8, .7, -1]], [[-1.3, 1.6, -.9], [.8, .8, 1.2]]]) add('The cabin', { at: 'in', s: 2.3, h, cam: { 0: { a, l, f: [72], dof: 0 } } });
  const row = ks => Object.fromEntries(ks.map((k, i) => [k, [(i - (ks.length - 1) / 2) * 2.1, 14, Math.PI]])); for (const h of [11, 22]) { add('Everybody who lives here', { at: 'yard', s: 1.4, h, shine: .6, tools: 1, cast: row(['orrin', 'dunk', 'pet', 'mother', 'wren', 'rolfe', 'ansel']), cam: { 0: { a: [0, 1.7, 6], l: [0, 1.2, 14], f: [80], dof: .3 } } }); add('Everybody with four feet', { at: 'yard', s: 1.4, h, cast: Object.fromEntries(['dog', 'horse', 'deer', 'hare', 'elk', 'goat', 'fox', 'coyote', 'wolf', 'cougar', 'beaver', 'raccoon', 'skunk', 'bear'].filter(k => G.sp[k]).map((k, i) => [k + '/9', [(i % 7 - 3) * 2.1, 13 + (i / 7 | 0) * 3.4, 2.4]])), cam: { 0: { a: [0, 1.8, 5], l: [0, 1, 15], f: [84], dof: 0 } } }); }
  for (const id of Object.keys(G.places.by)) { const l = G.places.by[id], r = big(l); add(l.s.n || id, { at: id, s: 1.4, h: id === 'hollow' || id === 'bog' ? 20 : 11, wx: id === 'bog' ? 'fog' : 'fair', cam: { 0: { orb: [r, r, 2 + r * .22, 2 + r * .22, .6, .6], l: [0, 1.6, 0], f: [66], dof: 0 }, 's.5': { orb: [r, r, 2 + r * .22, 2 + r * .22, 3.6, 3.6], l: [0, 1.6, 0], f: [66], dof: 0 } } }); }
  for (const ci of [6, 14, 26]) add('Under the hill', { at: 'cave', ci, lamp: [[0, 1.5, 0], 8, 0xffc890, 0], cam: { 0: { a: [.3, 1.6, -1], l: [0, 1, 6], f: [70], dof: 0 } } });
  return [{ n: 'The valley', quiet: 1, shots: L }];
};

export class Gen {
  constructor(o) { Object.assign(this, o); this.on = false; this.done = {}; }
  open(title) {
    if (!this.css) { this.css = document.createElement('style'); this.css.textContent = CSS; document.head.append(this.css); } this.on = true; this.out = ''; const e = this.el = document.createElement('div'); e.id = 'gen'; e.innerHTML = '<h2></h2><p role="status"></p><div class="t"><i></i></div><b>0%</b><small></small><div class="b"><button data-g="skip">Start now</button><button data-g="stop">Cancel</button></div>'; e.children[0].textContent = title; document.body.append(e);
    e.addEventListener('click', ev => { const b = ev.target.closest('[data-g]'); if (b) { ev.stopPropagation(); this.press(b.dataset.g); } }); this.key = ev => { ev.stopImmediatePropagation(); if (ev.type === 'keydown' && ev.code === 'Escape') this.press('stop'); }; for (const n of ['keydown', 'keyup']) addEventListener(n, this.key, true); this.ln = Math.random() * LINES.length | 0; this.lt = 0;
  }
  press(k) { this.out = k; this.wait?.(k); }
  shut() { this.on = false; this.el?.remove(); this.el = null; for (const n of ['keydown', 'keyup']) removeEventListener(n, this.key, true); }
  say(p, t) { const e = this.el; if (!e) return; if (t) e.children[1].textContent = t; e.querySelector('i').style.transform = `scaleX(${clamp(p)})`; e.children[3].textContent = `${Math.round(clamp(p) * 100)}%`; const n = performance.now(); if (n > this.lt) { this.lt = n + 3600; e.children[4].textContent = LINES[this.ln++ % LINES.length]; } }
  // let the screen draw, and look at a controller
  rest() { for (const p of navigator.getGamepads?.() || []) if (p) { const b = p.buttons.map(q => q.pressed), w = this.gb || b; this.gb = b; if (b[1] && !w[1]) this.press('stop'); if ((b[0] && !w[0] || b[9] && !w[9]) && this.wait) this.press('go'); } return new Promise(f => { let d = 0; const g = () => { if (!d) { d = 1; f(); } }; requestAnimationFrame(g); setTimeout(g, 120); }); }
  // download: name a list of files, get their bytes back
  async files(L, keep, a, b, what) { let n = 0; const one = async f => { for (let k = 0; k < 3; k++) { try { const r = await fetch(f); if (!r.ok) throw 0; const q = await r.arrayBuffer(); if (keep) keep[f] = q; break; } catch (e) { await new Promise(r => setTimeout(r, 500)); } } n++; this.say(a + (b - a) * n / L.length, `Downloading ${what}: ${n} of ${L.length}`); }; const Q = L.filter(f => !keep?.[f]); n = L.length - Q.length; await Promise.all([0, 1, 2, 3].map(async () => { while (Q.length && !this.out) await one(Q.shift()); })); }
  // draw: every shot of a script, every camera in it
  async scenes(T, a, b) {
    const S = T.snd, was = S.on, all = T.C.reduce((n, c) => n + c.shots.length, 0); let n = 0; S.on = false; try { for (let c = 0; c < T.C.length && !this.out; c++) for (let s = 0; s < T.C[c].shots.length && !this.out; s++) { const q = T.C[c].shots[s]; T.c = c; T.s = s; this.say(a + (b - a) * n++ / all, `Drawing ${T.C[c].quiet && q.n ? q.n : `“${T.C[c].n}”`}: scene ${n} of ${all}`); await this.rest(); if (!T.on) return; T.once(); } } finally { T.finish(); T.hush(); T.mk = undefined; S.on = was; }
  }
  // tune: the largest picture that keeps up. Reading one dot back makes the graphics card finish, so the time is a true one
  async tune(T, ms, a, b) {
    const { E } = this, gl = E.r.getContext(), px = new Uint8Array(4), sync = () => { E.r.setRenderTarget(null); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); }; const K = [1, .9, .8, .7, .6, .5, .42, .35]; let i = Math.max(0, K.findIndex(k => k <= E.post.scale + .01)); T.c = this.busy?.[0] ?? 0; T.s = this.busy?.[1] ?? 0; T.begin();
    for (let n = 0; n < 4 && !this.out; n++) { E.post.scale = K[i]; E.resize(E.W, E.H); this.say(a + (b - a) * n / 4, `Finding the smoothest picture: ${E.post.w} by ${E.post.h}`); await this.rest(); for (let k = 0; k < 2; k++) T.still(.016); sync(); const t0 = performance.now(); for (let k = 0; k < 3; k++) { T.still(.016); sync(); } this.ms = (performance.now() - t0) / 3; if (this.ms <= ms || i === K.length - 1) break; const w = K[i] * Math.sqrt(ms / this.ms) * .98; let q = K.findIndex(k => k <= w); if (q < 0) q = K.length - 1; i = Math.max(i + 1, q); } E.post.scale = K[i]; E.resize(E.W, E.H); T.finish();
  }
  // a press of the button, so that the browser will let the game take the mouse
  ready(t) { const e = this.el; this.say(1, t); e.children[4].textContent = 'Everything is sewn on.'; e.querySelector('.b').innerHTML = '<button class="go" data-g="go">Play</button><button data-g="stop">Back</button>'; e.querySelector('.go').focus(); return new Promise(f => { this.wait = k => { this.wait = null; f(k); }; const tick = async () => { while (this.wait) await this.rest(); }; tick(); }); }
}
