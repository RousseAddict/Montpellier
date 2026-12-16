export const rempartStone = `
 else if(k==244.){
   vec2 uv=abs(n.y)>.85?world.xz:vec2(dot(world.xz,vec2(n.z,-n.x)),world.y);
   float old=1.-smoothstep(40.,43.4,world.y);
   float mottling=hash(floor(uv*3.))-.5;
   vec2 q=uv*vec2(.986,2.323);
   q.y+=.024*old*mottling;
   float row=hash(vec2(floor(q.y),1.));
   q.x=q.x*(.844+.48*row)+row*14.;
   float joint=smoothstep(.458,.498,max(abs(fract(q.x)-.5),abs(fract(q.y)-.5)));
   float fleck=hash(floor(uv*51.))-.5;
   float grain=hash(floor(uv*21.))-.5;
   float scale=1.-smoothstep(32.,130.,d);
   vec3 patina=repeatTile(heritage,uv/6.,vec2(0.,.5),vec2(.5));
   c*=mix(vec3(1.11),patina*1.26,.38+.137*old);
   c*=1.+(.11+.163*old)*(hash(floor(q))-.5)+(.195*fleck+.212*grain+.132*mottling)*scale;
   c*=1.-.237*joint*(1.-smoothstep(.32,1.23,fwidth(q.y)));
   c*=1.-.159*exp(-abs(world.y-41.84)*1.3)-.229*exp(-abs(world.y-27.8)*1.7);
 }
`
export const squareBabote = `
 if(k==2.&&world.x> -174.&&world.x< -120.&&world.z>166.&&world.z<225.){
    vec2 a=world.xz-vec2(-146.23,210.);
    vec2 t=vec2(dot(a,vec2(.972514,-.232843)),dot(a,vec2(.232843,.972514)));
    vec2 b=world.xz-vec2(-144.,193.);
    vec2 q=vec2(dot(b,vec2(.83205,.5547)),dot(b,vec2(-.5547,.83205)));
    float margin=min(12.9-abs(q.x),min(q.y+23.,8.-q.y));
    float entry=min(18.-abs(t.x),min(t.y+14.,7.4-t.y));
    float walk=abs(t.x-.24);
    float alpha=smoothstep(-1.4,.1,max(entry,margin));
    bool path=t.y> -11.&&walk<1.892;
    vec2 m=path?t*vec2(6.35,7.1):q*vec2(1.419,2.216);
    m.x+=mod(floor(m.y),2.)*.5;
    vec2 j=abs(fract(m)-.5);
    vec3 stone=(path?vec3(.498,.472,.45):vec3(.722,.674,.616))+.091*(hash(floor(m))-.5)+.046*(hash(floor(a*28.))-.5);
    if(abs(walk-1.94)<.094&&t.y> -11.)stone*=.717;
    if(t.y< -10.&&abs(abs(q.x)-2.06)<.19)stone*=.787;
    stone*=1.-.196*smoothstep(.442,.483,max(j.x,j.y))*(1.-smoothstep(.23,1.,fwidth(m.y)));
    c=mix(c,stone,alpha);
 }
`
