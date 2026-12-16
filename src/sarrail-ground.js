// The upper level is shared by the terrain, camera, trees and street
// furniture. Only the short, walled two-wheeler entrance leaves this plane.
export const joinZ = -154
export const ramp = { west: 68.39, east: 72.86, start: -144, portal: -119, end: -113 }
export const planeTree = [93.2, -118.9]

function ease(d) {
  const t = Math.min(1, Math.max(0, d))
  return t * t * (3 - 2 * t)
}

export function upperLevel(z) {
  return 35.78 - 0.008 * (z - joinZ)
}

export function plazaLevel(x, z, survey) {
  // Leave the surveyed tie to the Milhau slab at x=108 untouched.
  if (x <= 52 || x >= 108 || z <= -166 || z >= -74) return survey
  const weight = ease(Math.min((x - 52) / 18, (z + 166) / 12, (-74 - z) / 14))
  const edge = ease((x - 96) / 12) * ease((z + 154) / 20)
  const level = upperLevel(z) * (1 - edge) + 35.39 * edge
  return survey + weight * (level - survey)
}

export function rampLevel(z) {
  const s = z - ramp.start
  // Ease off the boulevard over four metres before the constant descent.
  return upperLevel(z) - 0.125 * (s < 4 ? (s * s) / 8 : s - 2)
}

// The cut stops inside the kerb by a few centimetres so a rounded mesh
// coordinate cannot expose an open seam between the ramp and the ground.
export const sarrailCut = `
 if(k==2.&&world.z>=${ramp.start}.&&world.z<${ramp.portal}.){
   float across=world.x+.155*world.z;
   if(across>${(ramp.west - 0.033).toFixed(3)}&&across<${(ramp.east + 0.033).toFixed(3)})discard;
 }
`

// Project the Bruyas apron and the service street onto the upper plane.
// The last complete 7.60 m course closes the checkerboard on the diagonal.
export const sarrailPaving = `
 // Continue the grass squares and the compacted path under the plane trees
 // as far as the existing beds of the Esplanade.
 if(k==2.&&world.z< -154.&&world.z> -372.){
   float u=world.x+.155*world.z;
   if(u>72.4&&u<93.){
     float t=world.z-.15136*(u-74.8);
     float row=abs(mod(t+3.4,8.)-4.);
     float edge=max(abs(u-75.44)-2.53,row-3.09);
     float grain=hash(floor(world.xz*28.))-.5;
     float fleck=hash(floor(world.xz*7.9))-.5;
     vec3 grass=vec3(.337,.383,.218)+.144*grain+.075*fleck;
     grass*=1.-.35*exp(-.85*length(vec2(u-74.78,row)));
     vec3 sand=vec3(.652,.592,.518)+.082*grain+.056*fleck;
     float frame=min(abs(u-72.79),abs(u-78.16));
     vec3 walk=mix(sand,grass,1.-smoothstep(-.039,.039,edge));
     walk-=.144*(1.-smoothstep(.072,.115,frame));
     float mask=smoothstep(-371.,-348.,world.z)*(1.-smoothstep(-170.,-154.,world.z));
     c=mix(c,walk,mask*(1.-smoothstep(81.,93.,u)));
   }
 }
 if((k==2.||k==246.)&&world.x>46.&&world.x<163.&&world.z> -173.&&r.y< -19.){
   float u=world.x+.155*world.z;
   float v=world.z-.15136*(u-65.76);
   float w=smoothstep(46.,65.,world.x)*(1.-smoothstep(106.,124.,world.x));
   w=max(w,smoothstep(102.,107.,world.x)*smoothstep(-28.,-23.6,r.y)*(1.-smoothstep(155.4,155.74,r.x)));
   w*=smoothstep(-173.,-155.,world.z);
   float noise=hash(floor(world.xz*34.))-.5;
   float tooth=hash(floor(world.xz*21.)+floor(world.zx*7.)*.841)-.5;
   float band=r.y+22.82;
   float aa=clamp(fwidth(band)*.48,.006,.11);
   vec2 tile=vec2(u,v)*vec2(1.58,2.72);
   tile.x+=.5*mod(floor(tile.y),2.);
   vec2 joint=abs(fract(tile)-.5);
   float line=smoothstep(.453,.498,max(joint.x,joint.y))*(1.-smoothstep(.23,.82,fwidth(tile.y)));
   float grain=.058*(hash(floor(tile))-.5)+.03*noise+.032*tooth-.081*line;
   vec3 stone=vec3(.628,.604,.562)+grain;
   float walk=smoothstep(-114.,-109.,v);
   vec3 pavement=mix(vec3(.693,.614,.554),vec3(.624,.597,.551),walk)+grain;
   if(u<63.555)stone=pavement;
   if(u>=68.25){
     float row=abs(mod(v+3.8,7.6)-3.8);
     if(row<.137&&v< -113.)stone+=.079;
     if(abs(u-74.78)<.146||abs(u-79.11)<.117)stone-=.064*(1.-smoothstep(-114.,-110.,v));
     // Fan the approach out from the raised crossing towards the two lanes.
     if(world.z<=${ramp.start}.&&world.z>${joinZ}.){
       float e=smoothstep(-154.,-146.,world.z);
       float edge=abs(u-mix(70.34,70.625,e))-mix(2.3,2.235,e);
       stone=mix(stone,vec3(.459,.443,.417)+.064*tooth,e*(1.-smoothstep(-.01,.02,edge)));
       if(abs(edge-.098)<.091)stone+=.104*e;
     }
   }
   // The old carriageway ends at a transverse grated drain. Beyond it
   // the cut stone runs continuously back to the Gaumont entrance.
   float kerb=abs(u-65.7635)-2.2085;
   float stop=v+110.14;
   vec2 corner=vec2(kerb,stop)+.786;
   float street=min(max(corner.x,corner.y),0.)+length(max(corner,0.))-.786;
   float fine=clamp(fwidth(street)*.55,.006,.082);
   vec3 asphalt=vec3(.417,.401,.392)+.042*noise+.081*tooth;
   asphalt+=.054*smoothstep(-.268,-.242,street);
   if(stop>-.22)asphalt=vec3(.227,.228,.214)+.106*step(.51,fract(u*11.));
   float border=min(abs(street+.038),abs(street-.216));
   vec3 coping=vec3(.811,.764,.694)+.047*(hash(floor(vec2(u,v)/1.225))-.5)-.14*(1.-smoothstep(.005,.016+fine,border));
   float course=kerb>stop?v:u;
   if(min(corner.x,corner.y)>0.)course=atan(corner.x,corner.y)*3.12;
   if(abs(fract(course/1.225)-.5)>.483)coping-=.092;
   stone=mix(stone,coping,1.-smoothstep(.205-fine,.205+fine,street));
   stone=mix(stone,asphalt,1.-smoothstep(-fine,fine,street));
   if(world.z<${joinZ}.&&u<72.641)w*=smoothstep(-159.,-155.,world.z);
   if(world.z>${joinZ}.&&world.z< -116.&&u>68.&&u<79.){
     vec2 delta=world.xz-vec2(${planeTree[0]},${planeTree[1]});
     float edge=max(max(${ramp.west - 0.34}-u,u-${(ramp.east + 0.34).toFixed(2)}),max(${ramp.start}.-world.z,world.z- ${(ramp.portal + 0.34).toFixed(2)}));
     stone*=1.-.19*exp(-max(0.,edge)*5.)-.18*exp(-max(0.,length(delta)-1.2)*4.);
   }
   if(abs(band)<.402)stone=vec3(.798,.772,.712)+.047*(hash(floor(r/1.52))-.5)-.062*line;
   if(abs(band+.43)<.058)stone=vec3(.396,.393,.37);
   c=mix(c,stone,w*(1.-smoothstep(.23-aa,.23+aa,band)));
 }
`
