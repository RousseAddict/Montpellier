// Preserve the measured inclination of the public spaces. Only change
// the finish, on the terrain surface, so there is no second pavement.
export const institutions = `
if(k==2.&&d<370.&&world.x> -555.&&world.x< -365.&&world.z> -622.&&world.z< -311.){
 vec2 w=world.xz;
 vec2 e=w+vec2(405.86,489.1);
 vec2 school=vec2(dot(e,vec2(.972047,.234787)),dot(e,vec2(-.234787,.972047)));
 vec2 y=w+vec2(454.418,537.562);
 vec2 yard=vec2(dot(y,vec2(.998016,.062958)),dot(y,vec2(-.062958,.998016)));
 vec2 b=w+vec2(517.24,333.73);
 vec2 palace=vec2(dot(b,vec2(.996174,.087388)),dot(b,vec2(-.087388,.996174)));
 float stone=-100.;
 vec2 rows=school;
 float joint=0.;
 vec3 tint=vec3(.731,.686,.609);
 if(abs(yard.x)<17.&&abs(yard.y)<13.){
   rows=yard;
   stone=min(17.-abs(yard.x),13.-abs(yard.y));
   joint=min(abs(abs(rows.x)-10.2),abs(abs(rows.y)-8.15));
   if(joint>.22)tint=vec3(.765,.708,.624);
 }else if(school.x<26.&&school.x> -101.&&school.y> -16.&&school.y<14.){
   stone=min(min(26.-school.x,school.x+101.),min(school.y+16.,14.-school.y));
   joint=abs(school.y+2.);
   if(rows.y>6.34&&rows.y<9.821)tint=vec3(.477,.452,.431);
   if(rows.y<2.&&rows.x< -34.)tint=vec3(.663,.61,.531);
 }else if(palace.x> -34.&&palace.x<41.&&palace.y<14.&&palace.y> -84.){
   rows=palace;
   stone=min(min(34.+rows.x,41.-rows.x),min(14.-rows.y,84.+rows.y));
   joint=min(abs(abs(rows.x)-13.99),abs(rows.y-9.5));
   if(rows.x>32.&&rows.x<39.)tint=vec3(.621,.577,.509);
 }
 vec2 henri=world.xz+vec2(527.65,511.35);
 float walk=dot(henri,vec2(.93285,.36025)),chain=dot(henri,vec2(.36025,-.93285));
 if(abs(walk)<11.8&&chain>0.&&chain<107.){
    rows=vec2(chain,walk);
    stone=min(min(chain,107.-chain),11.8-abs(walk));
    tint=abs(walk)<3.48?vec3(.385,.386,.391):vec3(.679,.644,.595);
    if(abs(abs(walk)-3.46)<.173)tint=vec3(.836,.787,.674);
    joint=abs(abs(walk)-3.797);
 }
 if(stone>0.){
   vec2 q=rows*vec2(1.21,2.09);
   q.x+=.5*mod(floor(q.y),2.);
   vec2 edge=abs(fract(q)-.5);
   float seam=smoothstep(.456,.497,max(edge.x,edge.y))*(1.-smoothstep(.21,.82,fwidth(q.y)));
   vec3 color=tint+.073*(hash(floor(q))-.5)-.121*seam+.047*(hash(floor(rows*17.))-.5);
   if(joint<.26)color-=joint<.09?.167:.086;
   c=mix(c,color,smoothstep(0.,2.3,stone)*(1.-smoothstep(249.,370.,d)));
 }
}`
