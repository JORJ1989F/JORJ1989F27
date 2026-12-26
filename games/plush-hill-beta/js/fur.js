// The plush: deep shell fur in the manner of Seamrippers, shared by every animal, the hill people and your own paws.
// Produced by Jack Orville Rose Jr
export const FURV = `attribute vec4 aC,aG;varying vec3 vC,vRP;varying float vG,vH,vFL;uniform float uFurN;
#ifdef FUR
attribute float aSh;
#endif
`;
// strands: every cell of the cloth grows one, with its own length, lean and shade, gathered in tufts
export const FURF = `vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
vec3 plush(vec3 c,float dens,float curl){
 vec3 q=vRP*dens;q+=vec3(sin(q.y*.55+vH*4.),sin(q.z*.5+vH*3.6),sin(q.x*.6+vH*4.2))*vH*curl*.55;
 vec3 ce=floor(q),rn=h33(ce+31.),f=fract(q)-.5-(rn-.5)*.45;float d=length(f),L=.45+.55*rn.x,tuft=h33(floor(vRP*dens*.16)+7.).x;L*=.78+.3*tuft;
#ifdef FUR
 if(vFL<.0006||vH>L||d>.60*(1.-pow(vH/L,1.3)*.74))discard;
#endif
 float occ=mix(.42,1.16,pow(clamp(vH*1.05,0.,1.),.75));
 c*=occ*(.80+.36*rn.y)*(.88+.22*tuft);return mix(c,c*vec3(1.10,1.02,.90),rn.z*.6);}
`;
// light caught in the tips when the toy is seen edge-on or against the sun
export const FURL = `{float ndv=1.-abs(dot(normalize(vViewPosition),normal));vec3 rim=diffuseColor.rgb*(pow(ndv,2.4)*(.35+.65*vH))*(reflectedLight.indirectDiffuse*1.4+reflectedLight.directDiffuse*.9);reflectedLight.indirectDiffuse+=rim;}`;
// push a shell out along the skinned normal and let the tips fall
export const furPush = v => v.replace('#include <skinning_vertex>', `#include <skinning_vertex>
{vec3 nn=normalize(objectNormal),cb=aG.xyz;
#ifdef USE_SKINNING
cb=mat3(skinMatrix)*cb;
#endif
float L=aC.a*uFurN,h=aSh;transformed+=nn*L*h+(vec3(0.,-.30,0.)+cb*.35)*L*h*h;}`);
