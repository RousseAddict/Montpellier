// The original 2 m grid carries the tram running heights on the ramp.
// Draw the lower road surface beneath the retaining walls independently.
export function lowerStreet(x, z, h) {
  if (x < 472 || x > 590) return h
  if (z < 64) {
    if (x < 481 || x > 498 || z < 42) return h
    const u = (x - 487.74) * 0.97782 + (z - 61.13) * 0.20944
    const v = (z - 61.13) * 0.97782 - (x - 487.74) * 0.20944
    if (Math.abs(u) < 4.28 && v > -14.91 && v < 1.37) return Math.min(h, 23.734 + v * 0.166)
    return h
  }
  if (z > 90) return h
  const blend = (a, b, t) => a + (b - a) * Math.max(0, Math.min(1, t))
  const road = x < 487 ? 23.56 + 0.012 * (487 - x) : Math.min(23.91, 23.57 + 0.016 * (x - 487))
  const north = blend(road, 23.96, (x - 513) / 8)
  const south = blend(24.28, 22.84, (x - 474) / 51)
  const street = blend(north, south, (z - 75) / 14)
  const east = blend(22.35, 21.64, (z - 68) / 21)
  const bank = blend(street, east, (x - 525) / 11)
  const cutting = blend(bank, Math.max(19.89, 19.95 + 0.101 * (z - 84)), (z - 69) / 11)
  const level = blend(bank, cutting, (9 - Math.abs(x - 532.77)) / 5)
  return blend(level, h, (x - 569) / 17)
}
export const pertuisanesPaving = `
if(k==2.&&world.x>336.&&world.x<591.&&world.z>5.&&world.z<159.){
  vec2 q=world.xz;
  float x=q.x,z=q.y;
  float border=min(min(x-336.,591.-x),min(z-5.,159.-z));
  float weight=smoothstep(0.,12.,border)*(1.-smoothstep(115.,149.,z));
  float grit=hash(floor(32.*q))-.5;
  float patina=hash(floor(q*1.33))-.5;
  vec2 tile=mat2(.98,-.198,.198,.98)*q;
  tile*=vec2(1.21,1.79);
  tile.x+=.5*mod(floor(tile.y),2.);
  vec2 seam=abs(fract(tile)-.5);
  float grout=smoothstep(.45,.492,max(seam.x,seam.y))*(1.-smoothstep(.27,.99,fwidth(tile.x)));
  vec3 stone=vec3(.717,.68,.623)+.056*(hash(floor(tile))-.5)+.079*grit-.107*grout;
  vec3 gritWalk=vec3(.544,.513,.48)+.097*grit+.037*patina;
  vec3 grass=vec3(.344,.409,.237)+.15*grit+.089*patina+.022*sin(.71*x+sin(z*1.1));
  float side=z-.67*(x-398.)-41.;
  bool verge=(x<374.-.32*(z-38.)&&z>34.&&x>353.-.3*(z-38.))
     ||(z>64.&&x>425.-.28*(z-65.)&&x<422.+(z-57.)*.66)
     ||(x>436.&&z>97.+.435*(x-464.))
     ||(x>456.&&z>85.+.296*(x-456.)&&z<93.+.526*(x-456.))
     ||(x>536.&&z>47.&&z<114.&&x<584.);
  vec3 surface=side>1.5||z>75.?gritWalk:stone;
  if(verge)surface=grass;
  if(x>421.&&x<459.&&z>48.&&z<76.&&side<3.)surface=gritWalk;
  if(z>73.&&x>519.&&x<537.&&abs(x-533.-.185*(z-84.))>4.6)surface=grass;
  if(length(q-vec2(535.1,121.61))<6.1)surface=grass;
  if(x>477.&&x<499.&&z<67.)surface=gritWalk;
  if(x>456.&&x<525.&&z>74.+.14*(x-466.)&&z<85.+.30*(x-456.))surface=grass;
  if(x>538.&&z<48.)weight*=1.-smoothstep(538.,552.,x);
  c=mix(c,surface,weight);
}
`
