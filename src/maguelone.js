// All the street surfaces share the same terrain vertices. Project the
// paving in the three directions of the tram junction on that surface.
export const magueloneGround = `
if(k==2.&&world.z>34.&&world.z<568.&&world.x> -116.&&world.x<281.){
  vec2 p=world.xz;
  vec2 m=p-vec2(5.43,0.);
  vec2 a=vec2(dot(m,vec2(.96278,-.27025)),dot(m,vec2(.27025,.96278)));
  vec2 r=p-vec2(0.,316.85);
  vec2 b=vec2(dot(r,vec2(-.4557,.8901)),dot(r,vec2(.8901,.4557)));
  vec2 t=p-vec2(122.,387.);
  vec2 s=vec2(dot(t,vec2(.68315,.73028)),dot(t,vec2(.73028,-.68315)));
  float edge=max(0.,-s.y-122.)*.027;
  float street=max(min(11.9-abs(a.x),342.-p.y),min(12.7-abs(b.x),101.-p.x));
  street=max(street,min(min(s.x+31.,-9.85+edge-s.x),min(155.-s.y,240.+s.y)));
  street=max(street,min(46.-length(p-vec2(99.,352.)),-9.85-s.x));
  // Bridge landing, with the pedestrian strip along rue Jules Ferry.
  float bridge=min(min(s.y-136.,188.-s.y),min(19.-s.x,25.+s.x));
  street=max(street,bridge);
  float pont=min(min(72.-s.x,s.x-12.),9.84-abs(s.y-156.+.134*max(0.,s.x-9.)));
  street=max(street,pont);
  street=max(street,min(min(399.-p.y,p.y-362.),6.35-abs(p.x+0.532*(p.y-371.)-69.)));
  street=max(street,min(min(-24.-s.x,s.x+73.),9.35-abs(s.y+53.-.121*s.x)));
  vec2 tc=p-vec2(99.46,278.43);
  float yard=min(16.17-abs(dot(tc,vec2(.2712,.9626))),16.+dot(tc,vec2(-.9626,.2712)));
  street=max(street,min(yard,6.-dot(tc,vec2(-.9626,.2712))));
  vec2 unit=(abs(a.x)<11.9&&p.y<342.)?a:(abs(b.x)<13.&&p.x<99.)?b:s;
  bool central=abs(a.x)<11.9&&p.y<342.;
  vec2 courses=unit*vec2(1.97,1.48);
  courses.y+=.5*mod(floor(courses.x),2.);
  vec2 e=abs(fract(courses)-.5);
  float fine=1.-smoothstep(.24,1.1,fwidth(courses.x));
  float joint=smoothstep(.449,.496,max(e.x,e.y))*fine;
  float grain=(hash(floor(p*50.))-.5)*.077;
  vec3 stone=vec3(.735,.701,.659)+grain+.079*(hash(floor(courses))-.5)-.102*joint;
  float border=min(abs(unit.x-4.24),abs(unit.x+3.62));
  if(central){
    if(a.x>3.6&&a.x<6.6) stone*=.83;
    if(border<.105||abs(abs(a.x)-7.94)<.1) stone*=.79;
    if(abs(mod(a.y-3.4,13.98)-7.)<.126&&a.x>3.6) stone*=.84;
  }
  if(s.x< -24.4&&s.x> -29.2&&s.y>51.&&s.y<135.)stone=vec3(.392,.388,.387)+grain;
  if(s.x> -12.6&&s.y> -161.&&s.y< -59.)stone*=1.057;
  if(abs(s.y+53.-.121*s.x)<3.48&&s.x< -24.&&s.x> -72.)stone=vec3(.403,.401,.393)+grain;
  if(abs(unit.x)<3.64)stone*=.877;
  if(s.x< -10.&&s.x> -24.&&s.y<132.&&s.y> -90.)stone+=vec3(.056,.046,.028);
  c=mix(c,stone,smoothstep(-1.,1.1,street)*smoothstep(34.,50.,p.y));
  if(p.x>7.&&p.x<106.&&p.y>225.&&p.y<360.){
    float fence=min(min(-a.x-7.62,-b.x-6.56),min((p.x-52.4+.459*(p.y-230.))*.91,p.y-233.));
    fence=min(fence,345.1-p.y);
    vec2 bowl=p-vec2(57.04,313.70);
    float farEdge=min(abs(length(bowl)-13.1)-1.56,
                      abs(length((p-vec2(57.6,282.8))*vec2(1.34,1.))-17.9)-1.72);
    float mainWalk=abs(p.x-60.+.048*(p.y-250.)-2.75*sin(.122*p.y))-1.94;
    mainWalk=max(mainWalk,p.y-301.);
    float gate=max(abs(p.x-70.-.58*(p.y-315.))-1.65,315.-p.y);
    float crosspath=max(abs(p.y-267.-.29*(p.x-51.))-1.8,abs(p.x-52.)-21.);
    float walk=min(min(min(gate,crosspath),mainWalk),min(farEdge,fence-2.6));
    vec3 gravel=vec3(.675,.597,.483)+1.6*grain+.042*(hash(floor(p*3.))-.5);
    vec3 green=vec3(.302,.37,.198)+1.25*grain+.054*hash(floor(p*9.))+.044*sin(.49*p.x)*cos(.7*p.y);
    vec3 garden=mix(gravel,green,smoothstep(-.15,.23,walk));
    if(abs(walk)<.097)garden*=.73;
    c=mix(c,garden,smoothstep(-.23,.04,fence));
  }
}
`

// The two backing walls use distinct materials. Sunlight reaches the glass
// through staggered perforations in the outer aluminium screens.
export const belaroiaPanels = `
else if(k==35.&&world.z>400.&&world.x<40.){
  vec2 cell=coord*vec2(4.,6.);
  cell.x+=.5*mod(floor(cell.y),2.);
  float rr=length(fract(cell)-.5);
  float cluster=.5+.27*cos(cell.x*1.2+world.y*.78)+.23*cos(cell.y*1.5);
  float aperture=.047+.329*smoothstep(.31,.79,cluster);
  if(world.y<47.72)aperture*=.06+.94*step(.66,cluster+.18*hash(floor(cell*.42)));
  else aperture*=.58+.47*step(.42,hash(floor(cell*.34)));
  vec2 rim=abs(fract(coord)-.5);
  float seam=max(rim.x,rim.y);
  float cut=1.-smoothstep(aperture-.028,aperture+.012,rr);
  float glint=.068*pow(1.-abs(dot(view,n)),2.);
  c*=.962+.056*hash(floor(coord))-.046*smoothstep(.464,.49,seam);
  c+=vec3(.073,.084,.09)*glint;
  vec2 axis=world.xz-vec2(-11.09,474.8);
  vec2 local=vec2(dot(axis,vec2(.72,-.694)),dot(axis,vec2(.694,.72)));
  if(local.x>5.&&local.x<34.&&local.y< -.25&&local.y> -19.&&world.y<48.){
    float lamp=smoothstep(34.,47.5,world.y)*(1.-smoothstep(10.,17.,abs(local.x-21.)));
    lightAdd+=vec3(.273,.107,.041)*lamp*(1.+night);
  }
  if(cut>.65&&seam<.478)discard;
  c*=1.-.214*cut;
}
`
