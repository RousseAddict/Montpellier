import { joinZ } from './sarrail-ground.js'

// This strip lies between the Fabre signs and the clock, in the last
// 512 pixels of the shared marks atlas. Heights are local to that strip.
const captions = {
  pathe: 'CINEMATOGRAPHE  PATHE',
  centre: 'CENTRE RABELAIS',
  tabac: 'TABAC',
  bank: 'MILLEIS  BANQUE',
  cafe: 'L’Esplanade',
  boris: 'Chez BORIS',
  restaurant: 'BISTROT  •  BAR À VIN  •  CAFÉ TERRASSE',
  sg: 'SG   COURTOIS',
  notaire: 'OFFICE NOTARIAL',
  cafe2: 'Café   •   Glacier',
  date: '1908',
  business: 'CAFÉ  •  RESTAURANT',
  poste: 'LA POSTE',
}
export const sarrailPanels = Object.fromEntries(
  Object.keys(captions).map((key, i) => [key, [952, 5 + 39 * i, 568, 35]]),
)
export function drawSarrail(ctx) {
  ctx.save()
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = '#fff'
  for (let [key, [x, y, w, h]] of Object.entries(sarrailPanels)) {
    const caption = captions[key]
    ctx.save()
    ctx.font =
      key === 'cafe' || key === 'boris'
        ? 'italic bold 35px Georgia'
        : key === 'pathe' || key === 'tabac'
          ? 'bold 34px Georgia'
          : 'bold 34px Arial'
    ctx.translate(x + w / 2, 2560 + y + h * 0.54)
    ctx.scale((w - 18) / ctx.measureText(caption).width, 0.93)
    ctx.fillText(caption, 0, 0)
    ctx.restore()
  }
  ctx.restore()
}

export function sarrailSubgrade(x, z, h) {
  const across = x + 0.155 * z
  // Recess the terrain under the splayed footway along the museum.
  // The retaining wall on rue Girard keeps the level of the upper garden.
  if (z >= -412 && z < -355 && across > 55 && across < 63) return Math.min(h, 37.42)
  if (z < -334 || z >= joinZ || across < 58 || across > 73.35) return h
  return Math.min(h, 37.021 - (326 + z) * 0.00794)
}

// Weathering follows the stone courses, not the camera. The ornamental
// metal is confined to the late nineteenth century and Art Nouveau plots.
export const sarrailMaterials = `
 // Match the narrower road and the aged paving at the En Barrat joint.
 if((k==86.||k==87.)&&world.x>85.&&world.x<99.&&world.z>= -612.01&&world.z< -604.){
   float weight=1.-smoothstep(-612.,-604.,world.z);
   vec3 lane=vec3(.31,.302,.293);
   vec3 walk=vec3(.599,.566,.526);
   c=mix(c,k==86.?lane:walk,weight);
 }
 if(k==160.){
   vec3 carving=texture2D(marks,vec2((252.+coord.x*512.)/2048.,(504.-coord.y*512.)/3072.)).rgb;
   c=clamp((carving*1.21+.074)*vec3(1.06,1.016,.95),.05,1.);
 }
 bool sarrail=world.z> -324. && world.z< -108. && world.x+.155*world.z>53. && world.x+.155*world.z<64.;
 if(sarrail && k==8.){
   vec2 q=abs(fract(coord)-.5);
   float curve=abs(length((q-vec2(.191,.218))*vec2(.762,1.))-.142);
   float bead=abs(length((q-vec2(.264,.218))*vec2(.842,1.))-.065);
   float rim=abs(length(q*vec2(.68,1.))-.135);
   float bar=min(min(.5-q.x,.5-q.y),abs(q.y-.401));
   bool classic=world.z> -212.&&world.z< -174.||world.z> -303.&&world.z< -286.;
   if(classic){
     if(curve>.021&&bead>.018&&rim>.018&&bar>.031&&q.x>.021)discard;
     if(rim<.02||bar<.018)c+=vec3(.156,.115,.071);
   }else if(world.z> -174.&&world.z< -144.){
     if(bar>.023&&abs(fract(coord.x*4.)-.5)>.074)discard;
   }else if(bar>.027&&q.x>.026&&abs(q.x-.268)>.02&&rim>.019)discard;
   c*=.73+.25*hash(floor(world.xy*22.));
 }
 if(sarrail&&k==250.&&abs(n.y)<.52){
   vec2 p=vec2(dot(world.xz,vec2(n.z,-n.x)),world.y);
   vec2 t=vec2(p.x+2.4*sin(p.y*.063),p.y);
   float grit=hash(floor(t*54.))-.5;
   float grain=hash(floor(t*9.3))-.5;
   float block=hash(floor(t*vec2(1.131,2.26)))-.5;
   float damp=exp(-max(world.y-36.6,0.)*1.16);
   float streak=.55+.22*sin(5.*p.x)+.21*sin(11.*t.x);
   c*=.987+.157*grit+.066*grain+.037*block+.034*sin(t.x*2.+cos(t.y*3.8))-.223*damp*streak;
 }
`

// Photographic reliefs fit in the unoccupied rectangle above the café
// lettering. Keep the atlas and the sampler budget unchanged on mobile.
export const sarrailReliefs = {
  crest: [0, 0, 120, 150],
  garland: [124, 0, 52, 150],
  console: [180, 0, 56, 150],
  stem: [240, 0, 28, 150],
  post: [272, 0, 28, 150],
  cartouche: [304, 0, 68, 125],
  arch: [376, 0, 300, 42],
  cornice: [376, 46, 204, 64],
  block: [584, 46, 96, 104],
}
