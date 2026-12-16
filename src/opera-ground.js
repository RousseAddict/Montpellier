import { streets, cx, sx, shift, rampLength, rampRadius } from './opera-plan.js'
const n = (x) => x.toFixed(7)
const coord = `
vec2 pm=world.xz+vec2(56.93,-123.5);
vec2 h=vec2(dot(pm,vec2(${n(cx)},${n(sx)})),dot(pm,vec2(-${n(sx)},${n(cx)})));
h.x-=(${n(shift(0))}+${n(shift(1) - shift(0))}*h.y);
`
export const rampCut = `
if(k==2.&&world.x> -103.&&world.x< -50.&&world.z>118.&&world.z<181.){
 ${coord}
 if(abs(h.x)<${n(rampRadius + 0.083)}&&h.y>-.09&&h.y<${n(rampLength)})discard;
}`
function routes() {
  return streets
    .flatMap(([name, r, path], i) =>
      path.slice(1).map(([x, z], j) => {
        const [a, b] = path[j],
          l = Math.hypot(x - a, z - b)
        return `{
 vec2 delta=world.xz-vec2(${n(a)},${n(b)});
 vec2 dir=vec2(${n((x - a) / l)},${n((z - b) / l)});
 float dist=length(delta-dir*clamp(dot(delta,dir),0.,${n(l)}));
 if(dist<edge){edge=dist;size=${n(r)};road=${i};axis=vec2(dot(delta,dir),dot(delta,vec2(-dir.y,dir.x)));}
 }`
      }),
    )
    .join('\n')
}
export const operaStone = `
if(k==2.&&d<420.&&world.x> -236.&&world.x<11.&&world.z>3.&&world.z<226.){
 ${coord}
 vec2 axis=vec2(0.);
 int road=0;
 float edge=99.,size=0.;
 ${routes()}
 vec2 mp=world.xz+vec2(62.,-81.);
 vec2 plaza=vec2(dot(mp,vec2(.760895,.649877)),dot(mp,vec2(-.649877,.760895)));
 float boxEdge=min(27.-abs(plaza.x),11.25-abs(plaza.y-9.5));
 float amount=max(smoothstep(-1.8,1.4,boxEdge),1.-smoothstep(size-.3,size+1.5,edge));
 bool bd=h.y> -10.&&h.y<80.&&abs(h.x)<9.1;
 if(bd)amount=max(amount,smoothstep(-10.,-6.,h.y)*(1.-smoothstep(76.,80.,h.y))*(1.-smoothstep(7.6,9.1,abs(h.x))));
 if(amount>0.){
 bool place=boxEdge>0.;
 vec2 uv=place?plaza:axis;
 vec2 blocks=uv*(place?vec2(1.22,1.89):vec2(2.64,1.72));
 blocks.x+=.5*mod(floor(blocks.y),2.);
 vec2 seams=abs(fract(blocks)-.5);
 float aa=1.-smoothstep(.19,.89,fwidth(blocks.y));
 float grit=hash(floor(world.xz*24.))-.5;
 float grain=(hash(floor(blocks))-.5)*.086+grit*.033;
 vec3 stone=vec3(.712,.667,.599)+grain;
 vec3 color=stone;
 if(place){
 vec2 pair=abs(mod(plaza-vec2(1.24,1.61),vec2(6.36,5.39))-vec2(3.18,2.695));
 float stripe=min(pair.x,pair.y);
 if(stripe<.28)color+=stripe<.196?.105:-.08;
 if(max(pair.x,pair.y)<.59)color=vec3(.526,.504,.467)+grain;
 if(abs(plaza.y-13.51)<.111)color-=.17;
 }else if(bd||road==4&&h.y> -12.||road==1&&world.x> -123.){
 float strip=bd?abs(h.x-5.36):edge, curb=bd?1.69:(road==1?1.79:3.467);
 if(strip<curb)color=vec3(.279,.282,.291)+.077*grit;
 if(abs(strip-curb)<.116)color=stone+.072;
 if(abs(strip-curb-.206)<.047)color=stone-.296;
 if(bd&&h.y<60.&&h.x<3.793)color=stone;
 if(road==4&&h.y>75.&&h.y<105.&&h.y<88.&&h.y>85.&&abs(h.x)<3.3&&fract(h.x)<.51)color=stone+.106;
 if(h.y> -15.&&h.y< -8.)color=mix(stone,color,smoothstep(-12.,-8.,h.y));
 }else{
 float curb=road==4?3.29:1.772;
 if(edge<.181||abs(edge-curb)<.133)color-=.128;
 if(abs(edge-curb-.219)<.113)color+=.08;
 if(edge<.029)color-=.171;
 }
 if(color.r>.46)color-=.119*aa*smoothstep(.459,.496,max(seams.x,seams.y));
 amount*=smoothstep(9.,20.,world.z)*(1.-smoothstep(192.,204.,world.z))*(1.-smoothstep(240.,420.,d));
 c=mix(c,color,amount);
 }
}`

// Independent ribbons meet at Diderot. Keep the surface lane when the
// rendered cutting ends, even where a cross street is nearer than the axis.
export const hugoJunction = `
 if(k==2.&&world.x> -140.&&world.x< -47.&&world.z>108.&&world.z<225.){
  ${coord}
  float v=h.y,u=h.x;
  if(v> -10.&&v<124.&&abs(u)<13.){
   float reach=smoothstep(-10.,-5.,v)*(1.-smoothstep(115.,124.,v));
   float surface=abs(u-5.36+.061*smoothstep(56.,74.,v)+4.229*smoothstep(74.,79.,v))-1.625;
   float toCentre=smoothstep(61.,78.,v);
   float centre=1.07-.91*smoothstep(75.,102.,v)-.98*smoothstep(102.,111.,v)-3.54*smoothstep(109.,125.,v);
   float left=centre-mix(4.37,3.28,toCentre),right=centre+mix(2.22,3.28,toCentre);
   float mainRoad=max(max(left-u,u-right),60.95-v);
   float branch=max(surface,v-79.);
   float feed=max(abs(v-78.18+.037*u)-1.79,u-.74);
   float border=min(min(mainRoad,branch),feed);
   float fleck=hash(floor(world.xz*32.))-.5;
   vec3 tar=vec3(.264,.268,.281)+.051*fleck+.017*hash(floor(world.xz*6.));
   float curb=1.-smoothstep(.08,.13,abs(border));
   if(v>60.92&&v<77.82&&u>left&&u<right){
     float limit=mix(0.,.73,toCentre);
     if(u<limit)tar=mix(vec3(.572,.319,.264)+.048*fleck,tar,smoothstep(74.,78.,v));
     if(abs(u-limit)<.09||abs(u-(limit+left)*.5)<.05&&mod(v-.24,3.)<1.46)tar=vec3(.905,.871,.792);
     if(v<61.5)curb=0.;
   }
   if(abs(v-85.)<1.48&&abs(u-centre)<3.12&&fract((u-centre)*1.083+.25)<.51)tar=vec3(.888,.873,.836)+.037*fleck;
   if(abs(u+4.21)<1.34&&abs(v-78.32)<1.48&&fract(v*1.135)<.52)tar=vec3(.888,.873,.835);
   if(v>89.&&v<116.&&abs(u-centre)<.059&&mod(v,4.54)<1.65)tar=vec3(.886,.871,.817);
   if(v>60.94&&v<71.3&&abs(u-3.55)<.072)tar=vec3(.921,.886,.816);
   vec2 t=h*vec2(1.78,2.415);
   t.x+=.5*mod(floor(t.y),2.);
   vec3 slab=vec3(.689,.646,.596)+.054*(hash(floor(t))-.5);
   slab*=1.-.105*smoothstep(.454,.492,max(abs(fract(t.x)-.5),abs(fract(t.y)-.5)));
   vec3 mixRoad=mix(tar,slab,smoothstep(-.014,.037,border));
   mixRoad=mix(mixRoad,vec3(.768,.739,.688),curb*.91);
   if(abs(border-.183)<.056)mixRoad*=.633;
   if(v>-.08&&v<60.95&&abs(u)<3.69)reach=0.;
   c=mix(c,mixRoad,reach*(1.-smoothstep(1.28,3.42,border))*(1.-smoothstep(335.,440.,d)));
  }
 }
`
