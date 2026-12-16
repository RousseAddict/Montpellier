import { sites } from './square-sites.js'

// Only the terrain is cut, including in the shadow pass. The pavement, walls
// and treads in martyrs.mjs close these three openings.
export const squareCuts = `
if(k==2. && world.x > -241. && world.x < -180. && world.z> -296. && world.z< -242.){
  vec2 d=world.xz+vec2(210.,272.);
  vec2 a=vec2(dot(d,vec2(.659983,-.75128)),dot(d,vec2(.75128,.659983)));
  if(abs(a.x)<10.47&&a.y> -13.97&&a.y<13.23)discard;
  if(a.x> -16.29&&a.x< -13.13&&a.y> -11.96&&a.y< -5.86)discard;
  d=world.xz+vec2(234.66,265.9);
  vec2 r=vec2(dot(d,vec2(.753123,.657879)),dot(d,vec2(-.657879,.753123)));
  if(abs(r.y)<2.53&&r.x>0.&&r.x<18.67)discard;
}`
const num = (x) => x.toFixed(5)
function patch(q) {
  return `{
    vec2 loc=p-vec2(${num(q.x)},${num(q.z)});
    vec2 column=vec2(${num(q.c)},${num(q.s)});
    vec2 axis=vec2(dot(loc,column),dot(loc,column.yx*vec2(-1.,1.)));
    vec2 edge=vec2(${num(q.w)},${num(q.d)})-abs(axis);
    float margin=min(edge.x,edge.y);
    if(margin>insideEdge){
      insideEdge=margin;
      sq=axis;
      mode=${num(q.mode)};
    }
  }`
}
// Divide the uniform list into strips so distant squares do not contribute
// fragment work to the rest of the city.
let strips = ''
for (let j = -630; j < 240; j += 90) {
  const selected = sites.filter(
    (q) => q.mode > 1 && q.z + Math.hypot(q.w, q.d) + 7 > j && q.z - Math.hypot(q.w, q.d) - 7 < j + 90,
  )
  if (selected.length) strips += `if(p.y>=${num(j)}&&p.y<${num(j + 90)}){${selected.map(patch).join('\n')}}\n`
}
export const squareStone = `
if(p.x> -528. && p.x<37. && p.y> -610. && p.y<215.){
  float insideEdge=-7.,mode=0.;
  vec2 sq=vec2(0.);
  ${strips}
  if(insideEdge> -6.){
    float t=smoothstep(-6.,1.9,insideEdge);
    vec2 block=sq*vec2(2.2,3.5);
    if(mode==3.)block=sq*vec2(1.48,2.34);
    if(mode==4.)block=vec2(dot(sq,vec2(.585,-.811)),dot(sq,vec2(.811,.585)))*vec2(5.01,6.23);
    block.x+=.5*mod(floor(block.y),2.);
    float stone=hash(floor(block))-.5;
    vec2 gap=abs(fract(block)-.5);
    float edge=max(gap.x,gap.y);
    float aa=1.-smoothstep(.3,1.28,max(fwidth(block.x),fwidth(block.y)));
    float joint=smoothstep(.438,.49,edge);
    float grain=hash(floor(p*10.))-.5;
    float wear=sin(.88*p.y+.147*p.x)+cos(p.x*1.447+.536*p.y);
    vec3 plaza=vec3(.681,.632,.56)+.01*wear+.028*grain;
    float border=abs(insideEdge-1.1);
    if(mode==4.){
      plaza=vec3(.619,.586,.543)+.016*wear+.057*grain;
      float r=abs(sq.y+4.81);
      if(abs(r-5.6)<.175)plaza+=.083;
      if(abs(r-5.21)<.076)plaza*=.718;
      stone*=1.53;
    }else{
      if(mode==2.)plaza=vec3(.634,.591,.537)+.012*wear+.056*grain;
      if(mode==5.)plaza=vec3(.719,.657,.553)+.043*grain+.009*wear;
      if(mode==3.){
         if(abs(mod(sq.x+2.04,4.08)-2.04)<.17 || abs(mod(sq.y+2.04,4.08)-2.04)<.17)plaza+=.083;
         if(abs(abs(sq.x)-4.82)<.047)plaza*=.73;
      }
      if(border<.33)plaza+=.071;
      if(abs(border-.33)<.06)plaza*=.67;
    }
    plaza+=aa*(.134*stone-.129*joint);
    result=mix(result,plaza,t);
  }
}`
export const wetStone = `
 else if(k==243.){
  vec2 p=world.xz+vec2(210.,272.);
  vec2 a=vec2(dot(p,vec2(.659983,-.75128)),dot(p,vec2(.75128,.659983)));
  vec2 tile=a*vec2(5.14,6.25);
  tile.x+=.5*mod(floor(tile.y),2.);
  float aa=1.-smoothstep(.32,1.18,max(fwidth(tile.x),fwidth(tile.y)));
  float grain=hash(floor(p*38.))-.5;
  float strength=1.-smoothstep(8.2,10.46,abs(a.x));
  vec2 gap=abs(fract(tile)-.5);
  float line=smoothstep(.426,.497,max(gap.x,gap.y));
  float body=hash(floor(tile))-.5;
  float ripple=.5+.23*sin(17.11*a.x+4.1*sin(a.y*8.1))+.27*cos(15.*a.y+1.74*cos(a.x*21.));
  c=mix(vec3(.616,.592,.553),vec3(.346,.335,.308),strength)+aa*(.16*body-.085*line)+grain*.06;
  float angle=pow(1.-abs(view.y),2.4);
  c+=strength*vec3(.093,.127,.155)*(.36+.46*ripple+1.36*angle);
  lightAdd+=strength*(.7+.37*ripple)*vec3(.142,.099,.048)*night;
 }`
