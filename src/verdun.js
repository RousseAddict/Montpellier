import { streets } from './verdun-plan.js'

// Bake the short centreline segments as shader constants. The same projection
// drives the slope, the joints and the start and end of each stone band.
const n = (v) => v.toFixed(5)
const sections = streets
  .map(
    ({ a, b, c, s, l, chain, row, asphalt, halfWidth }) => `{
 vec2 p=world.xz-vec2(${n(a)},${n(b)});
 vec2 basis=vec2(${n(c)},${n(s)});
 vec2 st=vec2(dot(p,basis),dot(p,vec2(-basis.y,basis.x)));
 vec2 delta=st-vec2(clamp(st.x,0.,${n(l)}),0.);
 float d2=dot(delta,delta);
 if(d2<best){best=d2;local=st+vec2(${n(chain)},0.);flags=vec3(${n(row)},${asphalt ? '1.' : '0.'},${n(halfWidth)});}
}`,
  )
  .join('\n')
export const verdunPaving = `
 if(world.x>56.&&world.x<235.&&world.z> -62.&&world.z<272.&&d<510.){
   float best=81.;
   vec2 local=vec2(0.);
   vec3 flags=vec3(0.);
   ${sections}
   float radius=sqrt(best);
   if(radius<flags.z+1.4){
    float x=local.x,v=abs(local.y);
    float aa=1.-smoothstep(.26,1.03,fwidth(local.y)*2.);
    float gravel=hash(floor(world.xz*47.))-.5;
    float patina=hash(floor(world.xz*2.76))-.5;
    float side=flags.x==1.?2.21:flags.x==2.?2.56:2.824;
    float junction=min(min(distance(world.xz,vec2(77.34,40.29)),distance(world.xz,vec2(132.23,5.51))),distance(world.xz,vec2(129.92,135.89)));
    bool square=junction<4.27;
    vec2 tiles=local*(v<side?vec2(2.71,4.27):vec2(1.94,2.94));
    if(square)tiles=vec2(world.x*.843-world.z*.538,world.x*.538+world.z*.843)*vec2(1.965,2.77);
    tiles.x+=.5*mod(floor(tiles.y),2.);
    vec2 e=abs(fract(tiles)-.5);
    float cut=smoothstep(.435,.493,max(e.x,e.y));
    vec3 base=vec3(.717,.691,.627);
    if(flags.x==1.)base=vec3(.723,.668,.595);
    if(flags.x==2.)base=vec3(.665,.646,.604);
    if(v>side&&!square)base+=flags.x==2.?vec3(.035,-.081,-.074):vec3(.063,.052,.06);
    if(square)base=vec3(.782,.738,.651);
    vec3 stone=base+.079*gravel+.034*patina+.095*(hash(floor(tiles))-.5);
    stone*=1.-.202*cut*aa;
    if(!square){
     if(abs(v-side)<.157)stone=vec3(.845,.811,.729)+.05*gravel-.128*step(.963,fract(x))*aa;
     if(abs(v-side+.212)<.051)stone*=.62;
     if(v<.179&&flags.y==0.)stone*=.754+.068*step(.9,fract(x*5.));
     if(flags.y==1.&&v<side-.157)stone=vec3(.418,.421,.424)+gravel*.092+.053*patina;
     float grating=flags.y==1.?abs(v-side+.431):v;
     if(grating<.151&&mod(x+3.7,14.5)<.614)stone=vec3(.226+.152*step(.462,fract(x*19.)))+.033*gravel;
    }else if(junction>3.97)stone*=.784;
    float mixIn=(1.-smoothstep(flags.z-.45,flags.z+1.4,radius))*(1.-smoothstep(254.,269.,world.z));
    if(flags.x<.5)mixIn*=smoothstep(13.8,22.6,world.z);
    if(flags.x==2.||flags.x==3.)mixIn*=smoothstep(-3.,3.,x);
    c=mix(c,stone,mixIn*(1.-smoothstep(338.,505.,d)));
   }
 }
`

// Parallax across the opposite facade. Windows high up reflect more sky,
// while the shop windows pick up the dark lower floors and the lit transom.
export const verdunGlass = `
 if(world.x>38.&&world.x<237.&&world.z> -53.&&world.z<268.&&abs(n.y)<.12&&d<215.){
    vec2 along=vec2(n.z,-n.x);
    float tangent=dot(world.xz,along);
    float depth=7.8/max(.245,abs(dot(n,view)));
    vec2 facing=vec2(tangent+depth*dot(r.xz,along),world.y+depth*r.y);
    float grade=34.73-clamp((world.z-20.)*.028,0.,5.4)-clamp((world.x-122.)*.049,0.,5.)*(1.-smoothstep(0.,64.,world.z));
    vec2 opposite=abs(fract((facing-vec2(0.,grade))/vec2(3.19,3.78))-.5);
    float light=step(.255,opposite.x)+step(.318,opposite.y);
    float drift=hash(floor(vec2(tangent/3.28,(world.y-grade)/3.47)));
    vec2 pane=fract(coord);
    float rib=.5+.5*sin(pane.x*86.+drift*35.);
    float curtain=(1.-smoothstep(.09,.163,abs(pane.x-.5)))*step(.51,drift);
    vec3 veil=vec3(.219,.204,.157)*(.73+.34*rib)*curtain;
    float sky=smoothstep(14.5,18.8,facing.y-grade);
    vec3 stone=vec3(.155,.143,.121)*min(light,1.)+.039*drift;
    if(world.y<grade+3.86){
      float shelf=1.-smoothstep(.025,.055,abs(fract(world.y*1.599)-.5));
      float spot=1.-smoothstep(.014,.112,length((pane-vec2(.53,.741))*vec2(1.,1.5)));
      vec3 interior=vec3(.094,.072,.041)*(.47+shelf+hash(floor(vec2(8.*tangent,world.y*1.599))));
      c=.561*c+mix(stone*.69,skyCol*.58,sky)+interior;
      lightAdd+=vec3(.38,.264,.139)*(.9*spot+.16*drift+night*.26);
    }else{
      c=c*.718+mix(stone*.74,skyCol*.32,sky)+veil;
      c*=.984-.158*step(pane.y,.094);
    }
    window*=.52;
 }`
