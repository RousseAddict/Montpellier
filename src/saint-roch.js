// Reserved negative UV ranges in material 9. The ETFE roof is a band of
// inflated cushions with sunshade slats visible through both faces.
export const stationMaterial = `
if(coord.y >= 31. && coord.x >= 4. && world.z>240. && world.z<590. && world.x<270.){
   // The shop fronts and the clock hall face different parts of the city.
   // Reflect a low skyline, clouds and glazing bars, then mix the shop lights.
   vec3 ray=reflect(-view,n);
   float id=hash(floor(coord)+floor(world.y*.05));
   float skyline=.081+.174*hash(floor(vec2(12.*ray.x,11.*ray.z)));
   float sky=smoothstep(skyline-.034,skyline+.052,ray.y);
   vec3 street=mix(vec3(.131,.148,.157),vec3(.428,.495,.53),sky);
   float panes=.5+.5*cos(54.*ray.x+88.*ray.z);
   float glow=smoothstep(.68,.88,id)*(1.-sky);
   vec3 col=street+.062*panes*(1.-sky)+.053*(id-.46)+.044*cos(ray.y*29.);
   float b=1.-abs(dot(view,n));
   c=.37*c+.67*col+.059*b*b;
   lightAdd+=(.111+.42*night)*glow*vec3(.8,.58,.342);
   lightAdd+=.05*vec3(.8,.882,.913)*panes;
}else if(coord.x < -8. && world.z>245. && world.z<590. && world.x<255.) {
   if(coord.y >= 0.) {
      float bay=fract(-coord.x);
      float edge=abs(2.*bay-1.);
      float t=coord.y;
      float pitch=t*6.85;
      float shade=.5+.5*cos(6.283185*pitch);
      float louver=(1.-smoothstep(.24,.89,fwidth(pitch)))*(shade-.5);
      vec3 reflected=reflect(-view,n);
      float sky=smoothstep(-.27,.68,reflected.y);
      float rib=smoothstep(.933,.98,edge)*(1.-smoothstep(.18,.5,fwidth(coord.x)));
      float print=hash(floor(vec2(coord.x*49.,t*21.)))-.5;
      float cap=1.-smoothstep(1.12,1.3,t);
      vec3 membrane=mix(vec3(.493,.575,.634),vec3(.788,.853,.883),sky);
      membrane=mix(membrane,vec3(.475,.582,.653),.4*cap);
      c=membrane+.27*louver+.044*print-.126*edge*edge+.19*rib;
      lightAdd+=vec3(.95,.963,.988)*(.112+.14*pow(1.-abs(dot(n,view)),2.));
      lightAdd+=night*vec3(.69,.472,.236)*(.51+.18*louver);
      float interior=1.-smoothstep(36.,42.,cameraPosition.y);
      lightAdd+=interior*vec3(.27,.241,.206)*(.6+.7*louver)*(1.-night);
      float strip=.5+.5*cos(6.283185*coord.x);
      lightAdd+=cap*interior*.1*strip;
   }else{
      vec2 st=vec2(-coord.x,-coord.y);
      vec2 br=abs(fract(st)-.5);
      float joint=smoothstep(.472,.499,max(br.x,br.y))*(1.-smoothstep(.22,.72,fwidth(st.x)));
      c*=.967+.069*hash(floor(st))-.163*joint+.057*(hash(floor(st*37.))-.5);
      vec2 rel=world.xz-vec2(122.,387.);
      float v=dot(rel,vec2(.704699,.709506))-31.41;
      float u=dot(rel,vec2(.709506,-.704699));
      // Soft projected shadows of the blades below the membrane.
      if(abs(v)<6.95&&u<45.9&&u> -148.2){
         float pitch=3.72*v+.38*u+.23*sin(.84*u);
         float blade=.5+.5*cos(6.283185*pitch);
         float light=.68+.32*cos(1.964*u+.91*v);
         light*=smoothstep(.07,.65,abs(sin(.22*u+.8*v)));
         float edge=1.-smoothstep(2.,6.48,abs(v+2.46));
         float windowPane=light*edge*(.52+(blade-.5)*(1.-smoothstep(.17,.61,fwidth(pitch))));
         lightAdd+=vec3(.271,.233,.18)*windowPane*(1.-night)+vec3(.097,.079,.066);
      }
   }
}
`

// Same ground as the trams. The paving meets the lower entrance and stairs
// on their actual slopes. The deck, railway and ramps are separate meshes.
export const stationGround = `
if(k==2.&&world.z>248.&&world.z<590.&&world.x> -44.&&world.x<264.){
 vec2 t=world.xz-vec2(122.,387.);
 float u=dot(t,vec2(.709506,-.704699));
 float v=dot(t,vec2(.704699,.709506));
 float edge=-10.+u*.03+max(0.,-130.-u)*.0278;
 float forecourt=min(min(v-edge,9.72-v),min(u+167.,141.-u));
 float grit=.067*(hash(floor(world.xz*50.))-.5);
 if(forecourt>-.91){
   vec2 p=vec2(u/.716,v/.456);
   p.x+=.5*mod(floor(p.y),2.);
   float detail=1.-smoothstep(.37,.97,fwidth(p.x));
   vec2 joint=abs(fract(p)-.5);
   float seam=smoothstep(.469,.498,max(joint.x,joint.y))*detail;
   vec3 paving=vec3(.678,.647,.611)+grit-.084*seam+.044*hash(floor(p));
   if(abs(v-edge-.28)<.06||abs(v+7.69)<.104)paving*=.78;
   if(u< -42.5){
     float grid=abs(fract((u+118.4)/8.031)-.5);
     if(grid>.483||abs(v+4.61)<.144)paving*=.85;
   }
   float border=min(abs(v+7.158),abs(v+7.24));
   if(u> -42.&&u<46.&&border<.027)paving*=.68;
   c=mix(c,paving,smoothstep(-.91,.35,forecourt));
 }
 float lane=min(min(u+160.,142.-u),min(v-52.,61.-v));
 if(lane>-.66){
   vec3 road=vec3(.294,.297,.304)+grit;
   if(v<55.55||v>59.46)road=vec3(.652,.62,.568)+grit;
   if(abs(v-55.55)<.117||abs(v-59.44)<.103)road+=.103;
   if(abs(v-59.09)<.086&&mod(u,3.43)<1.42)road+=.29;
   if(v>55.6&&v<59.34&&abs(u+34.)<2.1&&mod(v,.77)<.35)road+=.45;
   c=mix(c,road,smoothstep(-.66,.4,lane));
 }
}
`
