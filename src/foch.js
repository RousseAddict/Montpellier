export const fochPaving = `
 if(k==2.&&world.x> -492.&&world.x< -235.&&world.z> -319.&&world.z< -259.){
   vec2 t=world.xz-vec2(-551.52,-308.91);
   float l=dot(t,vec2(.995678,.092866));
   float v=dot(t,vec2(-.092866,.995678))+.373*smoothstep(72.,115.,l);
   float av=abs(v);
   float extent=1.-smoothstep(6.9,9.62,av);
   float width=mix(2.127,3.203,smoothstep(72.,91.,l));
   float roadEnd=1.-smoothstep(276.,298.,l);
   float noise=hash(floor(world.xz*31.))-.5;
   vec2 q=vec2(l,v)*vec2(1.79,2.38);
   q.x+=.5*mod(floor(q.y),2.);
   vec2 edge=abs(fract(q)-.5);
   vec3 limestone=vec3(.752,.711,.641)+.069*(hash(floor(q))-.5)+.041*noise;
   limestone*=1.-.124*smoothstep(.441,.493,max(edge.x,edge.y))*(1.-smoothstep(.231,1.,fwidth(q.y)));
   vec3 paving=limestone;
   float curb=av-width;
   if(curb<.008) {
     vec3 tar=vec3(.343,.346,.347)+noise*.083+.017*hash(floor(t*6.));
     tar*=1.-.088*exp(-pow(abs(av-1.572)*1.84,2.));
     if(curb>-.186)tar*=.72;
     float arrow=sign(v)*(l-(l<135.?101.:l<212.?181.:261.));
     float across=abs(av-1.664);
     if(arrow> -1.44&&arrow<1.44&&across<max(.079,arrow>.303?(1.44-arrow)*.439:0.))
       tar=vec3(.736,.717,.687)+noise*.103;
     if(av<width-.245&&fract(v+.219)<.457&&(abs(l-91.)<1.46||abs(l-149.)<1.376||abs(l-212.)<1.37||abs(l-272.)<1.436))tar=vec3(.834,.817,.783)+noise*.043;
     paving=mix(limestone,tar,roadEnd);
   }
   if(abs(curb-.122)<.122)paving=limestone*1.106;
   if(abs(curb-.301)<.051||abs(av-5.21)<.055)paving*=.682;
   if(curb>0.&&abs(curb-1.657)<.191)paving*=1.073;
   float alpha=extent*smoothstep(68.,71.9,l)*(1.-smoothstep(291.,313.,l))*(1.-smoothstep(341.,590.,d));
   c=mix(c,paving,alpha);
 }
 if(k==2.&&world.x> -499.&&world.x< -401.&&world.z> -481.&&world.z< -404.){
   vec2 p=world.xz-vec2(-451.,-450.);
   float v=p.y-.302*p.x;
   float area=min(min(p.x+46.,49.-p.x),min(26.-v,v+15.));
   float lawn=hash(floor(world.xz*23.))-.5;
   float dust=hash(floor(world.xz*3.))-.5;
   float path=abs(v+3.+1.813*sin(p.x*.198));
   float beds=abs(p.x+8.31-.39*p.y);
   vec3 turf=mix(vec3(.352,.398,.222),vec3(.513,.509,.319),.5+.35*sin(p.x*.798+cos(p.y)));
   turf=mix(turf,vec3(.749,.659,.521),1.-smoothstep(.94,1.17,min(path,beds)));
   c=mix(c,turf+.087*lawn+.053*dust,smoothstep(.2,3.3,area));
 }
`
