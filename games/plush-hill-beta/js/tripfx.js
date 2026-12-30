// What the world looks like when you have eaten something you should not have. Seven of them, and no two alike.
// One extra pass over the finished picture. Changes are always eased in over several frames: nothing here flashes or strobes.
// Written for this game. Produced by Jack Orville Rose Jr
import * as THREE from 'three';
import { U, pass, blit } from './gfx.js';
const HEAD = `
uniform sampler2D uT,uP,uD,uNoise;uniform mat4 uIV;uniform vec3 uCam;uniform vec2 uPx;uniform float uK,uG,uTm,uAs,uB,uHold;
#define PI 3.14159265
float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 pal(float t,vec3 d){return .5+.5*cos(6.28318*(t+d));}
mat2 rot(float a){float s=sin(a),c=cos(a);return mat2(c,-s,s,c);}
vec4 N(vec2 p){return texture(uNoise,p);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h1(i),h1(i+vec2(1.,0.)),f.x),mix(h1(i+vec2(0.,1.)),h1(i+vec2(1.,1.)),f.x),f.y);}
vec2 warp(vec2 p){return vec2(vn(p)+.5*vn(p*2.1+7.),vn(p+31.7)+.5*vn(p*2.1+51.))/1.5-.5;}
vec2 mir(vec2 u){return abs(mod(u+1.,2.)-1.);}
vec3 T(vec2 u){return textureLod(uT,mir(u),0.).rgb;}
vec3 hue(vec3 c,float a){const vec3 k=vec3(.57735);float s=sin(a),q=cos(a);return max(c*q+cross(k,c)*s+k*dot(k,c)*(1.-q),0.);}
float lum(vec3 c){return dot(c,vec3(.25,.6,.15));}
vec3 satu(vec3 c,float s){return max(mix(vec3(lum(c)),c,s),0.);}
vec3 P(vec2 u,out float z){z=textureLod(uD,mir(u),0.).r;vec4 h=uIV*vec4(vec3(mir(u),z)*2.-1.,1.);return h.xyz/h.w;}
// flat coordinates on whatever surface is there
vec2 face(vec3 w,out vec3 n){n=normalize(cross(dFdx(w),dFdy(w))+1e-7);vec3 a=abs(n);return a.y>max(a.x,a.z)?w.xz:a.x>a.z?w.zy:w.xy;}
// one row of knitting after another
float knit(vec2 p,out vec2 id){p.x*=1.;id=floor(vec2(p.x,p.y));float x=fract(p.x)-.5,y=fract(p.y+abs(x)*1.25);id.y=floor(p.y+abs(x)*1.25);float s=smoothstep(.0,.22,y)*smoothstep(1.,.70,y)*smoothstep(.02,.12,abs(x))*smoothstep(.5,.40,abs(x));return s*(.72+.28*sin((y+x)*26.));}
// a button, sewn on, that would like a word: x is how much, yzw what color
vec4 button(vec2 p,float r,vec2 look,vec3 col){float d=length(p)/r;if(d>1.12)return vec4(0.);vec3 c=col*(.62+.5*smoothstep(1.,.80,d)-.32*smoothstep(.80,.72,d)*smoothstep(.60,.72,d));vec2 q=p/r-look*.16;q=abs(q)-.19;float h=smoothstep(.13,.09,length(q));c=mix(c,vec3(.015),h);c+=.35*smoothstep(.22,.0,length(p/r-vec2(-.42,.46)));return vec4(smoothstep(1.06,.98,d),c);}
`;
const MODE = [null,
  // 1  Hush Tea: everything breathes, and it turns out that everything is knitted
  `void main(){vec2 u=vUv,q=u-.5;float z;vec3 w=P(u,z);float sky=step(.99999,z),d=min(distance(w,uCam),160.);
 vec2 f=(warp(u*vec2(uAs,1.)*2.6+uTm*.10)+.6*warp(u*vec2(uAs,1.)*5.5-uTm*.13))*.040;float br=sin(uTm*.95-d*.30);vec2 v=u+uK*(f*(.6+uG)+q*br*.016*(.5+uG));
 vec3 c=T(v);vec2 e=q*(.004+.013*uG)*uK;c.r=T(v+e).r;c.b=T(v-e).b;w=P(v,z);sky=step(.99999,z);d=min(distance(w,uCam),160.);vec3 n;vec2 s=face(w,n),id;
 float far=1.-smoothstep(12.,40.,d),k=knit(s*vec2(3.3,4.2)+vec2(0.,uTm*.10),id),band=fract(id.y*.0909+floor(uTm*.05)*.0);vec3 yarn=pal(floor(band*4.)*.21+uTm*.012+.05*n.y,vec3(.02,.22,.45));yarn=mix(yarn,vec3(.96,.88,.70),step(.5,h1(floor(id/vec2(2.,1.)))));
 float L=lum(c);vec3 kc=yarn*(.10+1.45*sqrt(L)*.9)*(.28+.95*k);c=mix(c,kc,uK*uG*.86*far*(1.-sky));
 float iso=fract(L*5.+uTm*.11+d*.02),ln=smoothstep(.10,.0,abs(iso-.5));c+=pal(L*2.+uTm*.05,vec3(0.,.33,.67))*ln*.26*uK*(.35+uG);
 c=satu(c,1.+.75*uK);c=mix(c,hue(c,.9*sin(uTm*.13+d*.05+q.x*2.)),uK*(.35+.55*uG));
 if(sky>.5){vec3 r=normalize(w-uCam);float a=atan(r.x,r.z);vec2 h=vec2(a*3.,r.y*7.);float m=smoothstep(.02,.0,abs(fract(h.y+.25*sin(h.x*3.+uTm*.3))-.5)-.42);c=mix(c,c*(.75+.6*pal(floor(h.y+.25*sin(h.x*3.+uTm*.3)+.5)*.17+uTm*.02,vec3(.0,.18,.42))),uK*.75);}
 vec3 p=textureLod(uP,.5+q*(1.-.006*uK),0.).rgb;c=mix(c,max(c,p*.965),.62*uK);o=vec4(c,1.);}`,
  // 2  the Sorry Mushroom: it all has eyes, it is all very big, and it is all dripping
  `void main(){vec2 u=vUv,q=u-.5;float z;float dr=vn(vec2(u.x*11.,uTm*.10))*.7+.3*vn(vec2(u.x*27.,uTm*.13+9.));vec2 v=u;v.y+=uK*(.02+.10*uG)*pow(dr,2.)*smoothstep(0.,1.,u.y)*(.7+.3*sin(uTm*.4+u.x*9.));v+=uK*.012*vec2(sin(u.y*11.+uTm*.7),cos(u.x*9.-uTm*.6))*(.4+uG);
 float r=length(q*vec2(uAs,1.));v=mix(v,.5+(v-.5)*(1.-.22*uG*(1.-smoothstep(.0,.75,r))),uK);
 vec3 c=T(v);vec3 w=P(v,z);float sky=step(.99999,z),d=min(distance(w,uCam),200.);vec3 n;vec2 s=face(w,n);
 vec3 g=mix(vec3(.05,.02,.12),vec3(.20,.95,.42),smoothstep(.0,.5,lum(c)));g=mix(g,vec3(1.,.55,.95),smoothstep(.42,.95,lum(c)));float sw=.5+.5*sin(uTm*.10+vn(s*.22)*5.+d*.03);c=mix(c,mix(satu(c,2.1),g*(.5+c),.55*sw),uK*(.55+.45*uG));
 // the eyes: they come in slowly, a few at a time, and they look at you
 if(sky<.5&&d<46.){float sc=n.y>.7?1.15:1.9;vec2 a=s*sc,id=floor(a),fu=fract(a)-.5;float h=h1(id),on=smoothstep(h*.92+.04,h*.92+.12,uG*uK*.98);fu+=(vec2(h1(id+3.1),h1(id+7.7))-.5)*.34;float bl=smoothstep(.0,.035,abs(fract(uTm*.055+h*7.)-.5)-.0);vec2 lk=vec2(sin(uTm*.3+h*6.),cos(uTm*.23+h*9.))*.8;float R=.13+.17*h1(id+1.7);vec2 e=vec2(fu.x,fu.y/max(bl,.08));vec4 b=button(e,R*on+.0001,lk,mix(vec3(.92,.84,.66),pal(h*3.,vec3(0.,.2,.5)),step(.55,h1(id+5.5))));c=mix(c,b.yzw*(.18+1.1*smoothstep(.0,.5,lum(c)+.18)),b.x*on*(1.-smoothstep(26.,46.,d)));}
 if(sky>.5){vec3 y=normalize(w-uCam);vec2 e=vec2(atan(y.x,-y.z),y.y-.62)*vec2(1.,1.35);e.x-=.55;float op=uG*uK;float R=.42*op+.001;vec2 lid=vec2(e.x,e.y/max(.16+.84*smoothstep(.0,.05,abs(fract(uTm*.033)-.5)),.05));vec4 b=button(lid,R,vec2(sin(uTm*.2),-.8),vec3(.95,.55,.12));c=mix(c,b.yzw,b.x*op);c=mix(c,hue(satu(c,1.8),uTm*.09+y.y*2.),uK*.6*(1.-b.x));}
 vec3 p=textureLod(uP,.5+(rot(.0035*uG)*(q*vec2(uAs,1.)))/vec2(uAs,1.)*(1.-.012*uK),0.).rgb;c=mix(c,max(c,p*.955),.70*uK);o=vec4(c,1.);}`,
  // 3  Curtain Sage: the world is a curtain. It has pleats. It has a zipper. Somebody is on the other side of it
  `vec3 wall(vec2 p){p*=6.;vec2 id=floor(p),f=fract(p)-.5;f.x+=mod(id.y,2.)*.0;float a=atan(f.y,f.x),r=length(f);float fl=smoothstep(.40,.34,r*(1.+.25*cos(a*6.)));vec3 bg=mix(vec3(.50,.17,.05),vec3(.58,.23,.06),step(.5,fract(p.x*.5)));vec3 c=mix(bg,mix(vec3(.93,.60,.12),vec3(.40,.47,.13),mod(id.x+id.y,2.)),fl);c=mix(c,vec3(.95,.86,.62),smoothstep(.13,.10,r));return c;}
void main(){vec2 u=vUv,q=u-.5;float a=.16*sin(uTm*.12)*uK*(.3+uG);vec2 p=rot(a)*(q*vec2(uAs,1.));vec2 v=p/vec2(uAs,1.)+.5;
 float n=mix(3.,8.,.5+.5*sin(uTm*.045)),x=v.x*n+uTm*.09*uG,id=floor(x),f=fract(x),fo=abs(f-.5)*2.;float pl=uK*smoothstep(.12,.7,uG);
 vec2 s=vec2((id-uTm*.09*uG+mix(f,mod(id,2.)<1.?f*.62:1.-f*.62,1.))/n,v.y+.035*sin(id*2.1+uTm*.35)+.02*fo);vec2 g=mix(v+uK*.01*vec2(sin(v.y*14.+uTm),0.),s,pl);
 vec3 c=T(g);float z;vec3 w=P(g,z);float sky=step(.99999,z),d=min(distance(w,uCam),200.);
 float L=lum(c);vec3 se=mix(vec3(.10,.035,.02),vec3(.62,.22,.05),smoothstep(.03,.30,L));se=mix(se,vec3(.95,.66,.20),smoothstep(.25,.62,L));se=mix(se,vec3(1.,.95,.80),smoothstep(.6,1.,L));c=mix(c,mix(se,satu(c,1.5),.30),uK*(.5+.42*uG));
 vec3 nn;vec2 S=face(w,nn);float st=smoothstep(.42,.5,abs(fract((S.x+S.y)*.55+uTm*.05)-.5)*2.-.0);c=mix(c,c*mix(vec3(1.),vec3(.52,.42,.40),st),uK*uG*.8*(1.-sky)*(1.-smoothstep(20.,60.,d)));
 c*=mix(1.,.46+.74*sin(f*PI),pl*.85);
 // the zipper
 float za=.42+.3*sin(uTm*.05);vec2 zp=rot(za)*(p-vec2(.62*sin(uTm*.061),0.));float open=smoothstep(.25,.85,uG)*uK,run=1.25-2.5*fract(uTm*.021),gap=open*.42*smoothstep(run-.05,run+.75,zp.y);float ax=abs(zp.x)-gap;
 if(ax<0.){vec2 wp=zp*(1.+.5*uG)+vec2(uTm*.02,-uTm*.03);vec3 b=wall(wp);b*=.35+.65*smoothstep(0.,.10,-ax);c=mix(c,b,open);}
 float tw=.017;if(ax>0.&&ax<tw*2.4&&open>.01){float t=fract(zp.y*22.+(zp.x>0.?.5:0.)),te=smoothstep(.16,.24,t)*smoothstep(.84,.76,t)*step(ax,tw);vec3 m=mix(vec3(.16,.10,.05),vec3(.95,.80,.42)*(.55+.6*t),te);c=mix(c,m,open*smoothstep(tw*2.4,tw*2.1,ax));}
 {vec2 h=zp-vec2(0.,run-.02);float b=max(abs(h.x)-.022,abs(h.y)-.045);b=min(b,max(abs(h.x)-.010,abs(h.y+.10)-.07));c=mix(c,vec3(.98,.86,.50)*(.7+.4*sin(h.y*60.)),open*smoothstep(.004,.0,b));}
 vec3 e=textureLod(uP,u+vec2(.004*uK,0.),0.).rgb;c=mix(c,e,.46*uK);o=vec4(c,1.);}`,
  // 4  Attic Dust: up, out, and into the button box
  `vec3 deep(vec2 p){vec3 c=vec3(0.);vec2 z=p*1.35;float t=uTm*.05,m=1.;for(int i=0;i<7;i++){z=abs(z)/clamp(dot(z,z),.07,4.)-vec2(.86+.10*sin(t*1.3),.62+.12*cos(t));z*=rot(.35+t*.4);float l=length(z);m*=.80;c+=m*pal(l*.42+float(i)*.13+t,vec3(.0,.33,.60))*exp(-2.4*abs(sin(l*3.+uTm*.35)));}return c*c*.42;}
void main(){vec2 u=vUv,q=(u-.5)*vec2(uAs,1.);float r=length(q),g=uG*uK,a=atan(q.y,q.x)+uTm*.045;float sg=PI/mix(4.,6.,step(.5,fract(uTm*.004)));float b=abs(mod(a,2.*sg)-sg);vec2 k=r*vec2(cos(b),sin(b));
 float in_=.55*(1.-g)+.10;float km=uK*smoothstep(in_,in_+.28,r+.12*g);vec2 kk=k/vec2(uAs,1.)+.5+.10*vec2(sin(uTm*.07),cos(uTm*.09));vec2 v=mix(u,kk,km);v+=uK*.008*vec2(sin(q.y*30.+uTm*1.2),cos(q.x*30.-uTm))*(.3+g);
 vec3 c=T(v);vec2 e=normalize(q+1e-4)*.012*uK*(.3+g);c.r=T(v+e).r;c.b=T(v-e).b;c=satu(c,1.+1.2*uK);float L=lum(c);c=mix(c,pal(L*.9+uTm*.04+r*.5,vec3(.0,.30,.62))*(.12+1.3*L),uK*(.25+.45*g));
 vec3 h=deep(k*(2.2-1.0*sin(uTm*.06)));float hm=g*smoothstep(.16+.30*(1.-g),.55,r+.18*g);c=mix(c,h+c*.25,hm*.86);
 // rows and rows of buttons going down the hole
 float lr=log(r+.02)*2.6-uTm*.22,rg=floor(lr),an=a/PI*6.+mod(rg,2.)*.5;vec2 bc=vec2(fract(an)-.5,fract(lr)-.5);float ih=h1(vec2(floor(an),rg));vec4 bt=button(bc,.33,vec2(0.),pal(ih*1.3+uTm*.03,vec3(.0,.33,.66)));c=mix(c,bt.yzw*1.05,bt.x*smoothstep(.55,.95,g)*smoothstep(.10,.30,r)*.78);
 vec3 p=textureLod(uP,.5+(rot(.010*g)*q)/vec2(uAs,1.)*(1.-.018*uK*(.4+g)),0.).rgb;c=mix(c,max(c,p*.95),.66*uK);c=min(c,1.);o=vec4(c,1.);}`,
  // 5  the berry that looks back: the color goes, and then things are there
  `void main(){vec2 u=vUv,q=u-.5;float r=length(q*vec2(1.15,1.));vec2 o1=uK*vec2(.007+.012*uG,0.)*sin(uTm*.31),o2=uK*vec2(0.,.004)*cos(uTm*.23);vec2 sw=uK*warp(u*3.+uTm*.12)*.012;
 vec3 c=.5*(T(u+o1+o2+sw)+T(u-o1-o2+sw));float z;vec3 w=P(u,z);float sky=step(.99999,z),d=min(distance(w,uCam),120.);
 float L=lum(c),red=smoothstep(.06,.30,c.r-max(c.g,c.b)*1.15);vec3 m=vec3(L)*vec3(.92,1.,.96);m=mix(m,vec3(.85,.03,.02)*(L*2.2+.08),red);c=mix(c,m,uK*.94);c=mix(c,smoothstep(.02,.80,c),uK*.6);
 // it gets darker from the outside in, and it has fingers
 float an=atan(q.y,q.x),fg=vn(vec2(an*4.,r*3.-uTm*.13))*.6+vn(vec2(an*11.+3.,r*6.-uTm*.2))*.4;float dk=smoothstep(.20,.62,r+fg*.42*(.4+uG)-.18+.05*uB);c*=1.-uK*dk*(.55+.42*uG);
 c=mix(c,vec3(.150,.162,.158)*(.75+.5*vn(vec2(u.x*3.+uTm*.05,u.y*7.))),uK*uG*.90*smoothstep(13.,46.,d));
 float ln=smoothstep(.9985,1.,h1(vec2(floor(u.x*420.),floor(uTm*3.))));c+=ln*.05*uK;c+=(h1(gl_FragCoord.xy+fract(uTm)*71.)-.5)*.055*uK;
 vec3 p=textureLod(uP,u,0.).rgb;c=mix(c,p,uK*(.35+.55*uHold));o=vec4(max(c,0.),1.);}`,
  // 6  Harrow taffy: everything is new, everything is plastic, everything is on sale
  `void main(){vec2 u=vUv,q=u-.5;vec2 v=.5+q*(1.-.022*uB*uK);float z;vec3 w=P(v,z);float sky=step(.99999,z),d=min(distance(w,uCam),200.);vec3 c=T(v);
 vec2 px=uPx*1.6;float z1,z2;vec3 a1=P(v+vec2(px.x,0.),z1),a2=P(v+vec2(0.,px.y),z2);float dd=(abs(distance(a1,uCam)-d)+abs(distance(a2,uCam)-d))/(d*.05+.05);float L=lum(c),e=abs(lum(T(v+vec2(px.x,0.)))-lum(T(v-vec2(px.x,0.))))+abs(lum(T(v+vec2(0.,px.y)))-lum(T(v-vec2(0.,px.y))));float ink=clamp(smoothstep(.7,1.6,dd)*(1.-sky)+smoothstep(.16,.34,e)*(1.-smoothstep(12.,40.,d)),0.,1.);
 vec3 h=satu(c,2.6);h=mix(h,vec3(1.,.42,.66)*(.35+1.1*L),.24);float mx=max(h.r,max(h.g,h.b))+1e-3,lv=floor(sqrt(mx)*5.+.5)/5.;vec3 t=h/mx*lv*lv*1.25+.03;
 float ds=uPx.y*7.5;vec2 g=rot(.6)*(gl_FragCoord.xy*uPx*vec2(uAs,1.))/ds;float dot_=length(fract(g)-.5),fr=fract(sqrt(mx)*5.+.5);t*=1.-.20*smoothstep(fr*.62+.06,fr*.62,dot_);
 if(sky>.5){vec3 y=normalize(w-uCam);float ang=atan(y.x,y.z)*3.8197+uTm*.10;float st=smoothstep(.02,.0,abs(fract(ang+y.y*2.2)-.5)-.25);vec3 sk=mix(vec3(1.,.95,.88),mix(vec3(1.,.30,.46),vec3(.25,.80,.86),step(.5,fract(ang*.125))),st);t=mix(t,sk*(.35+.85*smoothstep(.0,.35,L)),.35+.6*uG);}
 // somebody has put the smile on everything
 if(sky<.5&&d<34.){vec3 n;vec2 s=face(w,n)*1.05,id=floor(s),f=fract(s)-.5;float hh=h1(id),on=step(hh,uG*.62)*uK*(1.-smoothstep(22.,34.,d));float R=length(f)/.30;float bd=smoothstep(1.,.95,R);vec2 k=f/.30;float ey=smoothstep(.15,.11,length(vec2(abs(k.x)-.33,k.y-.28)));float mo=smoothstep(.09,.05,abs(length(k-vec2(0.,.05))-.62))*step(k.y,-.10);vec3 sm=mix(vec3(1.,.82,.10),vec3(.05),max(ey,mo));t=mix(t,sm*(.30+.95*sqrt(L)),bd*on*.92);}
 t*=1.-ink*.92;c=mix(c,t,uK);vec3 p=textureLod(uP,u,0.).rgb;c=mix(c,p,.34*uK);o=vec4(c,1.);}`,
  // 7  the Bishop: the sky is a pond and you are at the bottom of it
  `void main(){vec2 u=vUv,q=(u-.5)*vec2(uAs,1.);float r=length(q),g=uG*uK;float wl=mix(1.35,.66+.05*sin(uTm*.17),smoothstep(.15,.85,g))+.012*sin(u.x*9.+uTm*.9)+.008*sin(u.x*23.-uTm*1.3);
 float rp=sin(r*34.-uTm*2.1)*exp(-r*2.4)*.010+sin(length(q-vec2(.4,.2))*40.-uTm*1.7)*.004;vec2 v=u+uK*(vec2(rp)*normalize(q+1e-4)+vec2(sin(u.y*8.+uTm*.5),cos(u.x*7.-uTm*.42))*.010*(.5+uG));float up=0.;if(u.y>wl){up=1.;v.y=2.*wl-u.y+.02*sin(u.x*30.+uTm*1.6)*(u.y-wl)*6.;v.x+=.015*sin(u.y*40.+uTm*1.1);}
 vec3 c=T(v);float z;vec3 w=P(v,z);float sky=step(.99999,z),d=min(distance(w,uCam),260.);float L=lum(c);
 vec3 aq=mix(vec3(.010,.012,.050),vec3(.02,.30,.42),smoothstep(.02,.35,L));aq=mix(aq,vec3(.42,.98,.86),smoothstep(.30,.95,L));c=mix(c,mix(aq,satu(c,1.6),.22),uK*(.55+.42*uG));
 // his voice goes out along the ground in rings
 if(sky<.5){float rr=d*.055-uTm*.20,rn=smoothstep(.10,.0,abs(fract(rr)-.5))*exp(-d*.012);c+=mix(vec3(.10,.95,.80),vec3(.75,.35,1.),.5+.5*sin(floor(rr)*2.1))*rn*(.30+.55*uG)*uK;vec3 n;vec2 s=face(w,n);float a1=vn(s*.85+uTm*.16),a2=vn(s*.95-uTm*.19+9.),ca=pow(clamp(1.-abs(a1-a2)*4.2,0.,1.),5.);c+=vec3(.30,.95,.90)*ca*(.10+.9*L)*uK*(.35+.5*uG)*(1.-smoothstep(18.,60.,d));float ct=smoothstep(.05,.0,abs(fract(w.y*.5)-.5)*2.-.0-.0);c+=vec3(.55,.25,.95)*ct*.10*g;}
 else{vec3 y=normalize(w-uCam);vec2 sp=vec2(atan(y.x,y.z)*9.,y.y*12.);vec2 id=floor(sp),f=fract(sp)-.5;float h=h1(id);float st=smoothstep(.10*h+.03,.0,length(f+(vec2(h1(id+2.),h1(id+4.))-.5)*.6));c+=mix(vec3(.4,1.,.9),vec3(.9,.6,1.),h)*st*g*step(.45,h)*(.6+.4*sin(uTm*.6+h*30.));}
 float sf=smoothstep(.012,.0,abs(u.y-wl));c+=vec3(.6,1.,.95)*sf*.5*uK;c*=1.-up*.16;c*=1.-uK*.55*smoothstep(.45,1.05,r);
 vec3 p=textureLod(uP,.5+(u-.5)*(1.+.004*uK),0.).rgb;c=mix(c,max(c*.92,p*.95),.60*uK);o=vec4(c,1.);}`];
export class TripFX {
  constructor(E) { this.E = E; this.r = E.r; this.m = []; this.k = 0; this.a = null; this.i = 0; this.ps = []; this.hold = 0; }
  get on() { return this.k > .002 && this.ps[this.m_]; }
  mode(n) { this.m_ = n; if (!this.ps[n]) this.ps[n] = pass(HEAD + MODE[n], { uT: { value: null }, uP: { value: null }, uD: { value: null }, uNoise: U.uNoise, uIV: { value: new THREE.Matrix4() }, uCam: { value: new THREE.Vector3() }, uPx: { value: new THREE.Vector2() }, uK: { value: 0 }, uG: { value: 0 }, uTm: { value: 0 }, uAs: { value: 1 }, uB: { value: 0 }, uHold: { value: 0 } }); }
  warm(n) { this.mode(n); const t = this.size(8, 8); const u = this.ps[n].uniforms; u.uT.value = u.uP.value = this.a[1].texture; blit(this.r, this.ps[n], this.a[2]); this.r.setRenderTarget(null); void t; }
  size(W, H) { const k = Math.min(1, 1920 / Math.max(W, H)), w = Math.max(8, Math.round(W * k)), h = Math.max(8, Math.round(H * k)); if (this.a && this.a[0].width === W && this.a[1].width === w && this.a[0].height === H) return; this.a?.forEach(t => t.dispose()); const mk = (x, y) => new THREE.WebGLRenderTarget(x, y, { depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false }); this.a = [mk(W, H), mk(w, h), mk(w, h)]; for (const t of this.a) { this.r.setRenderTarget(t); this.r.clear(); } this.fresh = 1; }
  drop() { this.a?.forEach(t => t.dispose()); this.a = null; }
  // the finished picture goes into into(), and comes out of draw() a different picture
  into(W, H) { this.size(W, H); return this.a[0]; }
  draw(P, cam) { const u = this.ps[this.m_].uniforms, [s, a, b] = this.a; if (this.fresh) { this.fresh = 0; this.copy ||= pass('uniform sampler2D uT;void main(){o=vec4(textureLod(uT,vUv,0.).rgb,1.);}', { uT: { value: null } }); this.copy.uniforms.uT.value = s.texture; blit(this.r, this.copy, a); }
    u.uT.value = s.texture; u.uP.value = a.texture; u.uD.value = P.main.depthTexture; u.uIV.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).invert(); u.uCam.value.setFromMatrixPosition(cam.matrixWorld); u.uPx.value.set(1 / b.width, 1 / b.height); u.uAs.value = cam.aspect; u.uK.value = this.k; u.uG.value = this.g || 0; u.uTm.value = this.t || 0; u.uB.value = this.b || 0; u.uHold.value = this.hold; blit(this.r, this.ps[this.m_], b); this.copy ||= pass('uniform sampler2D uT;void main(){o=vec4(textureLod(uT,vUv,0.).rgb,1.);}', { uT: { value: null } }); this.copy.uniforms.uT.value = b.texture; blit(this.r, this.copy, this.out || null); this.a = [s, b, a]; }
}
// ------------------------------------------------------------------ the camcorder: a tape somebody found in a coffee can
// soft picture, colour that lags behind the light, tape noise, a bad tracking head, green night mode. It never flashes: the noise is fine grain and the bands are faint.
const TAPE = `uniform sampler2D uT,uP;uniform vec2 uPx;uniform float uTm,uAs,uN,uGl,uK,uLow;
float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float vn(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(vec2(i,3.)),h1(vec2(i+1.,3.)),f);}
vec3 T(vec2 u){return textureLod(uT,clamp(u,.001,.999),0.).rgb;}
void main(){vec2 u=vUv,q=u-.5;float L=480.,ln=floor(u.y*L),r2=dot(q*vec2(1.,.8),q*vec2(1.,.8));u=.5+q*(1.+uK*.055*r2*4.-uK*.012);
 float fr=floor(uTm*30.);float jit=(h1(vec2(ln,fr))-.5)*.0011*uK;float band=smoothstep(.045,.0,abs(fract(u.y*.5-uTm*.055)-.5)-.0);jit+=band*.0045*uK*(vn(ln*.4+uTm*30.)-.5);
 float gl=uGl*uK;float roll=gl*smoothstep(.55,1.,vn(u.y*7.+uTm*9.));jit+=roll*(.055*(vn(ln*.12+fr)-.5));u.y+=gl*.018*sin(uTm*40.)*.5;float hs=smoothstep(.020,.0,vUv.y)*uK;jit+=hs*(.03+.05*(h1(vec2(ln,fr+9.))-.5));u.x+=jit;
 float w=uPx.x*1.4*uK;vec3 c=vec3(0.);float y0=0.;for(int i=-3;i<=3;i++){vec3 s=T(u+vec2(float(i)*w*2.2+w*2.5,0.));c+=s;}c/=7.;for(int i=-1;i<=1;i++)y0+=dot(T(u+vec2(float(i)*w*.8,0.)),vec3(.299,.587,.114));y0/=3.;float ys=dot(T(u-vec2(w*2.2,0.)),vec3(.299,.587,.114));float y=y0+(y0-ys)*.32*uK;
 vec3 o0=T(u);float cy=dot(c,vec3(.299,.587,.114));vec3 v=y+(c-cy)*mix(1.,.86,uK);v=mix(o0,v,uK);
 float n=(h1(vec2(floor(vUv.x*720.),ln)+fract(uTm*7.31)*61.)-.5),lo=1.-smoothstep(.05,.45,y);v+=n*uK*(.045+.10*lo*uLow+.10*band);
 float dr=step(.99925,h1(vec2(ln,fr*1.7)))*step(h1(vec2(ln,fr+3.)),vUv.x)*step(vUv.x,h1(vec2(ln,fr+3.))+.10);v=mix(v,vec3(.72),dr*.45*uK);
 v*=1.-.075*uK*(.5+.5*cos(vUv.y*L*6.28318));v=mix(v,v*.93+vec3(.030,.030,.040),uK);v=mix(v,pow(max(v,0.),vec3(.94))*vec3(1.02,1.,.965),uK);
 if(uN>.001){float g=pow(clamp(dot(o0,vec3(.4,.5,.1))*2.1+.03,0.,1.),.72);g+=n*.15;float ce=1.-smoothstep(.10,.62,r2*2.6);vec3 nv=vec3(.18,1.,.36)*g*(.30+.95*ce)+vec3(.0,.02,.0);v=mix(v,nv,uN);}
 v*=1.-uK*.62*smoothstep(.12,.46,r2);v=mix(v,vec3(h1(vec2(floor(vUv.x*300.),ln+fr)))*.5,hs*.55);v=mix(v,textureLod(uP,vUv,0.).rgb,.16*uK);o=vec4(clamp(v,0.,1.),1.);}`;
export class CamFX extends TripFX {
  constructor(E) { super(E); this.k = 1; this.n = 0; this.gl = 0; this.low = 0; this.tm = 0; this.show = true; }
  get on() { return this.show && this.k > .002; }
  into(W, H) { this.size(W, H); return this.inner?.on ? this.inner.into(W, H) : this.a[0]; }
  cut(v = 1) { this.gl = Math.max(this.gl, v); }
  tick(dt) { this.tm += dt; this.gl = Math.max(0, this.gl - dt * 3.2); }
  draw(P, cam) { if (this.inner?.on) { this.inner.out = this.a[0]; this.inner.draw(P, cam); this.inner.out = null; } this.pt ||= pass(TAPE, { uT: { value: null }, uP: { value: null }, uPx: { value: new THREE.Vector2() }, uTm: { value: 0 }, uAs: { value: 1 }, uN: { value: 0 }, uGl: { value: 0 }, uK: { value: 1 }, uLow: { value: 0 } }); this.copy ||= pass('uniform sampler2D uT;void main(){o=vec4(textureLod(uT,vUv,0.).rgb,1.);}', { uT: { value: null } }); const [s, a, b] = this.a, u = this.pt.uniforms; if (this.fresh) { this.fresh = 0; this.copy.uniforms.uT.value = s.texture; blit(this.r, this.copy, a); } u.uT.value = s.texture; u.uP.value = a.texture; u.uPx.value.set(1 / 1280, 1 / 720); u.uTm.value = this.tm; u.uN.value = this.n; u.uGl.value = this.gl; u.uK.value = this.k; u.uLow.value = this.low; blit(this.r, this.pt, b); this.copy.uniforms.uT.value = b.texture; blit(this.r, this.copy, null); this.a = [s, b, a]; void P; }
}
