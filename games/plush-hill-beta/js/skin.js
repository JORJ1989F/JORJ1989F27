// Skin, gloves and sleeves for the first-person body. Region in aG.w: above .5 nail, 0 skin, below -.5 cloth (aG.xyz then says where on the sleeve).
import * as THREE from 'three';
import { patch } from './gfx.js';
import { FURV, FURF, FURL, furPush } from './fur.js';
import { furIndex } from './animals.js';
// what is on your arms and legs: colour, weave (0 wool plaid, 1 canvas, 2 nylon, 3 suede, 4 knit, 5 denim, 6 waffle cotton, 7 fur)
export const CLOTH = { longjohns: [[.50, .46, .38], 6], woolshirt: [[.30, .035, .028], 0], sweater: [[.40, .36, .28], 4], canvas: [[.235, .150, .070], 1], parka: [[.030, .055, .095], 2], coat: [[.20, .115, .055], 3], bearcoat: [[.085, .050, .030], 7], jeans: [[.050, .080, .145], 5], snowpants: [[.045, .048, .055], 2], buckskin: [[.30, .19, .095], 3], waders: [[.040, .048, .034], 2] };
export function skinMat(limb = 0) {
  const u = { uDirtL: { value: 0 }, uCold: { value: 0 }, uGlove: { value: 0 }, uSlv: { value: new THREE.Vector3(.235, .150, .070) }, uSlvP: { value: 1 }, uDens: { value: 420 }, uFurN: { value: 1 } };
  const mk = fur => { const m0 = new THREE.MeshStandardMaterial({ roughness: .55 }); if (fur) m0.defines = { ...m0.defines, FUR: 1 }; return patch(m0, { key: 'paw' + (fur ? 'S' : ''), snow: 0, uniforms: u, vpars: FURV.replace('varying float vG,vH,vFL','varying vec4 vG;varying float vH,vFL') + 'varying vec3 vR;', vmain: `vC=aC.rgb;vG=aG;vR=vRP=position;vFL=aC.a;vH=0.;
#ifdef FUR
vH=aSh;
#endif
`,
    fpars: `varying vec3 vC,vR,vRP;varying vec4 vG;varying float vH,vFL;uniform float uDens;` + FURF + `uniform float uDirtL,uCold,uGlove,uSlvP;uniform vec3 uSlv;float gH,gR_;
float n3(vec3 p,float s){return texture2D(uNoise,p.xy*s+p.z*s*.7).r*.5+texture2D(uNoise,p.yz*s*1.07+p.x*s*.6+.37).g*.5;}
vec3 bumpN(vec3 N,float h){vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition),a=cross(dy,N),b=cross(N,dx);float d=dot(dx,a);vec3 g=sign(d)*(dFdx(h)*a+dFdy(h)*b);return normalize(abs(d)*N-g);}`,
    fcolor: `{
#ifdef FUR
if(uGlove>.5||vG.w<-.5)discard;
#endif
float a=n3(vR,2.1),b=n3(vR,8.),c=n3(vR,27.);vec3 k=vC;gH=0.;gR_=.55;
if(vG.w<-.5){float A=atan(vG.y,vG.x)*.046,T=vG.z*.21,fw=1.-smoothstep(.0003,.0011,fwidth(T)+fwidth(A));vec3 q=uSlv;float sh=vC.r/.45,P=uSlvP;gR_=.95;
if(P<.5){float x=smoothstep(.46,.54,abs(fract(A/.052)-.5)*2.),y=smoothstep(.46,.54,abs(fract(T/.052)-.5)*2.);q=mix(uSlv*1.25,vec3(.012,.011,.012),(x+y)*.5);float w=sin((A+T)*2400.);q*=1.+.22*w*fw;gH=(w*.00012*fw+(c-.5)*.0011);}
else if(P<1.5){float w=sin(A*2900.)*sin(T*2900.);q*=.80+.42*b+.16*w*fw;q=mix(q,q*1.55+.02,smoothstep(.52,.74,a)*.55);gH=w*.00010*fw+(b-.5)*.0010;}
else if(P<2.5){q*=.85+.3*b;gR_=.42;float e=abs(fract(T/.060)-.5)*2.;gH=.0045*sqrt(max(0.,1.-e*e))+(b-.5)*.0012;q*=.55+.45*smoothstep(1.,.86,e);}
else if(P<3.5){q*=.62+.55*b+.25*(a-.5)+.2*(c-.5);gH=(c-.5)*.0014+(b-.5)*.0014;}
else if(P<4.5){float cx=fract(A/.0072)-.5,cy=fract(T/.0058+abs(cx)*.9)-.5;float l=smoothstep(.5,.12,abs(cy))*smoothstep(.52,.25,abs(cx));q*=.55+.65*l+.25*(b-.5);gH=l*.0014;}
else if(P<5.5){float w=sin((A*1.+T)*3600.);q*=.72+.5*c+.25*w*fw;q=mix(q,vec3(.20,.25,.33),smoothstep(.50,.72,a)*.5+.12);gH=w*.00009*fw+(c-.5)*.0006;}
else if(P<6.5){float w=max(abs(fract(A/.0042)-.5),abs(fract(T/.0042)-.5))*2.;q*=.78+.28*smoothstep(.55,.95,w)+.2*(b-.5);gH=smoothstep(.5,1.,w)*.0007;}
else{float s=texture2D(uNoise,vec2(A*16.,T*3.2)).r,s2=texture2D(uNoise,vec2(A*31.+.3,T*5.)).g;q*=.35+1.3*s*s2*1.9;gH=(s+s2)*.0035;}
k=q*sh;k=mix(k,vec3(.085,.062,.042),uDirtL*.55*smoothstep(.45,.8,a*.6+c*.5));}
else{float nail=smoothstep(.35,.7,vG.w);if(uGlove>.5){k=uGlove<1.5?vec3(.185,.105,.052)*(.62+.8*b+.3*(c-.5)):vec3(.27,.235,.19)*(.35+1.35*c*b*1.7);k*=clamp(dot(vC,vec3(.4))/.13,.45,1.15);gR_=uGlove<1.5?.62:.95;gH=(c-.5)*(uGlove<1.5?.0009:.004);}
else{k*=.94+.12*b;gR_=.93;float d=uDirtL*smoothstep(.62-.42*uDirtL,.92,a*.45+b*.35+c*.3);k=mix(k,k*vec3(.42,.34,.26),clamp(d,0.,1.)*.85);k=mix(k,vec3(.72,.76,.84),uCold*.45);if(vFL>.0006)k=plush(k,uDens,.7);else gH=(c-.5)*.0006;}}
diffuseColor.rgb=k;}`, fnormal: (fur ? '' : 'normal=bumpN(normal,gH);') + 'roughnessFactor=gR_;', flight: 'if(vFL>.0006&&uGlove<.5)' + FURL, post: (v, f) => [fur ? furPush(v) : v, f] }); };
  const m = mk(false); m.userData.u = u; m.userData.fur = mk(true); return m;
}
// dress it
export function dressMat(m, k, glove) { const u = m.userData.u, c = CLOTH[k] || CLOTH.longjohns; u.uSlv.value.set(...c[0]); u.uSlvP.value = c[1]; u.uGlove.value = glove === 'gloves' ? 1 : glove === 'mitts' ? 2 : 0; }
// the nap on your own paws: a stack of shells that follows whichever mesh it is given
export function furry(mesh, n = 16) {
  const fg = g => g.userData.fg ||= (() => { const f = new THREE.InstancedBufferGeometry(); f.index = furIndex(g); for (const k in g.attributes) f.setAttribute(k, g.attributes[k]); const a = new Float32Array(n); for (let i = 0; i < n; i++) a[i] = Math.pow((i + 1) / n, .85); f.setAttribute('aSh', new THREE.InstancedBufferAttribute(a, 1)); f.instanceCount = n; return f; })();
  const f = new THREE.Mesh(fg(mesh.geometry), mesh.material.userData.fur); f.frustumCulled = false; f.receiveShadow = true; mesh.add(f); mesh.userData.refur = () => { const g = fg(mesh.geometry); if (f.geometry !== g) f.geometry = g; }; return mesh;
}
