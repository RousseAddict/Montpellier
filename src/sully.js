// Unused space under the arched relief in the existing marks atlas.
// Keep the lettering readable without adding a web font or another sampler.
export const sullyPlate = [384, 94, 188, 58]
export function drawSully(ctx) {
  const [x, y, w, h] = sullyPlate
  ctx.save()
  ctx.translate(x + w / 2, 2560 + y)
  ctx.fillStyle = '#f3eee3'
  ctx.fillRect(-w / 2, 0, w, h)
  ctx.fillStyle = '#253238'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = 'bold 14px Arial'
  ctx.fillText('MAISON DES RELATIONS', 0, 10, w - 6)
  ctx.fillText('INTERNATIONALES', 0, 26, w - 5)
  ctx.font = 'bold 18px Georgia'
  ctx.fillText('NELSON MANDELA', 0, 45, w - 6)
  ctx.restore()
}

// Project the gravel and brick edging directly on the raised terrace.
// t follows the bridge, q the rotated front of the hotel.
export const sullyGround = `
 if(t.y< -58.){
   vec2 delta=world.xz-vec2(92.58,-563.01);
   vec2 q=vec2(dot(delta,vec2(.93515,.35425)),dot(delta,vec2(-.35425,.93515)));
   float entry=streetSpan(t,vec2(-55.,-77.81),vec2(-81.,-78.61))-1.43;
   float walk=min(streetSpan(t,vec2(-81.,-78.61),vec2(-84.24,-82.15)),
                  streetSpan(t,vec2(-84.24,-82.15),vec2(-96.,-85.43)))-1.21;
   float court=max(abs(q.x-11.7)-12.76,abs(q.y+6.)-10.15);
   float terrace=max(abs(t.x+59.)-2.7,abs(t.y+81.)-20.);
   float courtPath=streetSpan(t,vec2(-78.9,-60.),vec2(-76.,-78.))-.91;
   float path=min(min(entry,walk),min(terrace,court));
   path=min(path,min(courtPath,streetSpan(t,vec2(-76.,-65.),vec2(-102.,-65.))-1.19));
   path=min(path,streetSpan(t,vec2(-102.,-65.),vec2(-105.,-87.))-.89);
   path=min(path,streetSpan(t,vec2(-76.,-65.),vec2(-60.,-65.))-.89);
   path=min(path,length(t-vec2(-76.,-77.98))-2.67);
   path=min(path,length(t-vec2(-78.9,-61.))-3.69);
   vec3 lawn=vec3(.391,.455,.214)+.096*loam+.137*grit+.056*sin(t.y*1.25+cos(t.x))*sin(t.x*1.4);
   float fine=hash(floor(t*12.1))-.5;
   vec3 gravel=vec3(.759,.694,.596)+.087*grit+.066*fine+.042*loam;
   if(terrace<0.){
     vec2 flag=abs(fract(t*vec2(.92,1.61))-.5);
     gravel-=.14*smoothstep(.46,.499,max(flag.x,flag.y));
   }
   if(court<0.){
     vec2 joint=abs(fract(q/4.51)-.5);
     if(max(joint.x,joint.y)>.482)gravel=vec3(.593,.334,.23)+.093*grit;
   }
   if(path> -.19&&path<0.)gravel=vec3(.641,.39,.288)+.078*grit+.072*fine;
   if(abs(path+.185)<.026||abs(path)<.044)gravel*=.63;
   c=mix(gravel,lawn,smoothstep(.0,.065,path));
 }
`

// The brick courses continue around corners. The four roof hips are
// aligned with the axes of the mansion, independently of the boulevard.
export const sullyMaterials = `
 if(k==172.){
   vec2 q=world.xz-vec2(92.58,-563.01);
   vec2 uv=vec2(dot(q,vec2(.93519,.35415)),dot(q,vec2(-.35415,.93519)));
   bool zinc=paint.b>paint.r;
   vec2 across=vec2(dot(n.xz,vec2(.93519,.35415)),dot(n.xz,vec2(-.35415,.93519)));
   bool front=abs(across.y)>abs(across.x);
   float s=front?uv.x:uv.y;
   float t=world.y-40.46;
   float grit=hash(floor(world.xz*41.+world.y*31.))-.5;
   if(zinc){
     float slope=abs(n.y)>.78?(front?uv.y:uv.x):t;
     vec2 slate=vec2(s*4.7,slope*6.8);
     slate.x+=.5*mod(floor(slate.y),2.);
     vec2 edge=abs(fract(slate)-.5);
     float seam=smoothstep(.422,.5,max(edge.x,edge.y));
     float aa=1.-smoothstep(.22,.85,max(fwidth(slate.x),fwidth(slate.y)));
     c*=.87+.26*hash(floor(slate))-.29*aa*seam+.11*grit;
     c+=vec3(.061,.07,.092)*pow(1.-abs(dot(n,view)),2.);
   }else{
     vec2 brick=vec2(s*4.1,t*12.4);
     brick.x+=.5*mod(floor(brick.y),2.);
     float mortar=smoothstep(.386,.457,abs(fract(brick.y)-.5));
     mortar=max(mortar,smoothstep(.444,.491,abs(fract(brick.x)-.5)));
     float aa=1.-smoothstep(.22,.94,max(fwidth(brick.x),fwidth(brick.y)));
     c=mix(c* (.89+.214*hash(floor(brick))),vec3(.86,.762,.631),.096+.41*aa*mortar);
     c*=1.+.108*grit+.047*(hash(floor(vec2(s,t)*6.6))-.5)-.22*exp(-max(0.,t-.19)*1.85);
     c*=1.-.21*exp(-abs(t-5.27)*4.)-.22*exp(-abs(t-10.17)*4.);
   }
 }
`
