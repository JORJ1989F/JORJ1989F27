// Short spoken lines during play: what the odd food says, and what the frights say. Recorded British voices, one file per set.
// Produced by Jack Orville Rose Jr
import { GV } from './gvoice.js';
export const lid = (w, t) => { let h = 5381; for (const c of w + '|' + t) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return h.toString(36); };
export class Say {
  constructor(snd) { this.snd = snd; this.b = {}; this.raw = {}; }
  async load(f) { if (this.b[f] || !this.snd.on) return this.b[f]; this.b[f] = 'wait'; try { const q = this.raw[`voice/${f}.mp3`] || await fetch(`voice/${f}.mp3`).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }); this.b[f] = await this.snd.ac.decodeAudioData(q.slice(0)); } catch (e) { this.b[f] = 'none'; } return this.b[f]; }
  len(w, t) { return GV[lid(w, t)]?.[2] || 1.2 + t.length * .062; }
  // o: pan, vol, rate, rev (how much echo), bus
  play(w, t, o = {}) { const S = this.snd, v = GV[lid(w, t)]; if (!S.on || !v) return 0; const b = this.b[v[0]]; if (!b || b === 'none') return 0; if (b === 'wait') return 0; const A = S.ac, n = A.createBufferSource(), k = o.rate || 1; n.buffer = b; n.playbackRate.value = k; const was = S.cur; S.cur = o.bus || 'folk'; n.connect(S.g(o.vol ?? 1.5, o.pan || 0, o.rev || 0)); S.cur = was; n.start(A.currentTime + (o.at || 0), v[1], v[2] + .05); return v[2] / k; }
}
