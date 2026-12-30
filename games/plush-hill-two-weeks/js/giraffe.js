// Giraffes. Marjorie, her brother, and her mother. Produced by Jack Orville Rose Jr
import * as THREE from 'three';
import { V, clamp, lerp } from '../../plush-hill-beta/js/util.js';
import { skinGeo } from './load.js';
import { skinMat, furry } from '../../plush-hill-beta/js/skin.js';
export class Giraffe {
  constructor(G, S = .92) {
    const M = G.E.M, m = this.mat = skinMat(), mk = n => { const q = new THREE.Mesh(skinGeo(M[n], M.meta[n]), m); q.castShadow = q.receiveShadow = true; q.frustumCulled = false; return furry(q, 12); };
    this.S = S; this.H = 4.75; this.obj = new THREE.Group(); this.body = mk('gbody'); this.n = new THREE.Group(); this.n.position.set(0, 2.08, .62); this.n.add(mk('gneck')); this.h = new THREE.Group(); this.h.position.set(0, 2.17, .17); this.hm = mk('ghead'); this.h.add(this.hm); this.n.add(this.h); this.obj.add(this.body, this.n); this.obj.scale.setScalar(S); this.obj.rotation.order = 'YXZ';
    this.pos = this.obj.position; this.yaw = 0; this.w = {}; this.want = {}; this.bend = .06; this.t = Math.random() * 9; this.look = null; this.jaw = 0; this.jawW = 0; this.a = V(0, 0, 0); this.hy = this.hp = 0;
  }
  headPos(o) { this.obj.updateMatrixWorld(true); return this.h.localToWorld(o.set(0, .06, .22)); }
  // want: { bend: 0 straight to 1 all the way down, side: which way it leans }
  update(dt) {
    const t = this.t += dt, w = this.want || {}, e = 1 - Math.exp(-dt * 2.4); this.obj.rotation.y = this.yaw; this.bend += ((w.bend ?? .06) - this.bend) * e; this.side = lerp(this.side || 0, w.side || 0, e); this.n.rotation.set(this.bend * 1.35 + .018 * Math.sin(t * .8), 0, this.side + .014 * Math.sin(t * .53)); const br = 1 + .006 * Math.sin(t * 1.5); this.body.scale.set(br, 1, br);
    let y = .22 * Math.sin(t * .31), p = .05 * Math.sin(t * .43) - this.bend * .55; if (this.look) { this.obj.updateMatrixWorld(true); const q = this.n.worldToLocal(this.a.copy(this.look)).sub(this.h.position); y = clamp(Math.atan2(q.x, q.z), -1.5, 1.5); p = clamp(-Math.atan2(q.y, Math.hypot(q.x, q.z)), -.9, 1.35); } const k = 1 - Math.exp(-dt * 3.2); this.hy += (y - this.hy) * k; this.hp += (p - this.hp) * k; this.jaw += (this.jawW - this.jaw) * (1 - Math.exp(-dt * 16)); this.h.rotation.set(this.hp + this.jaw * .16 + .02 * Math.sin(t * 1.1), this.hy, .05 * Math.sin(t * .7), 'YXZ'); this.hm.scale.set(1, 1 + this.jaw * .05, 1);
  }
  setShells() { } drop() { this.obj.traverse(o => o.geometry?.dispose?.()); }
}
