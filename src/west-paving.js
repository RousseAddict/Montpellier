// Continuous paving in plan view. Distances are measured in the local
// Lambert-93 frame. Merge the road outlines before drawing a single curb.
export const westFunctions = `
float streetSpan(vec2 p,vec2 a,vec2 b){
  vec2 v=b-a;
  return length(p-a-v*clamp(dot(p-a,v)/dot(v,v),0.,1.));
}
vec2 roadAxis(vec2 p,vec2 a,vec2 dir){
  vec2 v=p-a;
  return vec2(dot(v,dir),dot(v,vec2(-dir.y,dir.x)));
}
// Round the inside of a turn without moving either straight curb.
float joinedRoads(float a,float b,float bend){
  float k=max(0.,bend-abs(a-b));
  return min(a,b)-.25*k*k/bend;
}
float crossingBars(vec2 uv,float w,float extent) {
  float stripe=abs(fract(uv.y*1.038+.5)-.5);
  float edge=max(abs(uv.x)-extent,abs(uv.y)-w);
  return (1.-smoothstep(-.015,.026,edge))*(1.-smoothstep(.223,.27,stripe));
}
vec3 streetSlabs(vec2 p,vec2 scale,vec3 stone,float fine){
  vec2 uv=p*scale;
  uv.x+=.5*mod(floor(uv.y),2.);
  vec2 edge=abs(fract(uv)-.5);
  float seam=smoothstep(.443,.496,max(edge.x,edge.y));
  return stone*(1.-.166*fine*seam)+.062*(hash(floor(uv))-.5)+.061*fine*(hash(floor(p*38.))-.5);
}
vec3 curbFinish(vec3 slab,float edge,vec2 p,float bars,float fine){
  float chip=hash(floor(p*42.))-.5;
  vec3 tar=vec3(.329,.328,.332)+fine*(.092*chip+.012*(hash(floor(p*vec2(1.7,3.41)))-.5));
  tar+=.026*(hash(floor(p*5.))-.5);
  tar=mix(tar,vec3(.887,.871,.815)+.07*chip,bars);
  if(edge>-.24&&edge<-.11)tar*=.714;
  float gutter=1.-smoothstep(.022,.046,abs(edge+.22));
  tar=mix(tar,vec3(.46,.451,.411),gutter*.74);
  vec3 c=mix(tar,slab,smoothstep(-.018,.034,edge));
  float upstand=1.-smoothstep(.086,.121,abs(edge-.083));
  c=mix(c,vec3(.812,.781,.707)+.054*chip,upstand*.93);
  if(abs(edge-.234)<.044)c*=.719;
  return c;
}
`

export const westPaving = `
if((k==2.||k==87.) && world.x<75. && world.x> -591.){
  vec2 p=world.xz;
  float fine=1.-smoothstep(46.,168.,d);
  if(p.x> -226.&&p.x<69.&&p.y>184.&&p.y<487.){
    // Boulevard Victor Hugo crosses both rails before reaching the
    // Observatoire roadway on the Laissac side of the stop.
    vec2 rep=roadAxis(p,vec2(-139.,255.),vec2(.897,.442));
    vec2 across=roadAxis(p,vec2(-156.36,233.23),vec2(-.788,.616));
    float axis=streetSpan(p,vec2(-111.2,196.65),vec2(-134.26,220.62));
    axis=min(axis,streetSpan(p,vec2(-134.26,220.62),vec2(-145.1,225.9)));
    axis=min(axis,streetSpan(p,vec2(-145.1,225.9),vec2(-156.36,233.23)));
    axis=min(axis,streetSpan(p,vec2(-156.36,233.23),vec2(-164.24,240.07)));
    axis=min(axis,streetSpan(p,vec2(-164.24,240.07),vec2(-183.7,264.91)));
    axis=min(axis,streetSpan(p,vec2(-183.7,264.91),vec2(-190.,276.)));
    float hugo=axis-mix(3.14,2.56,smoothstep(-4.,10.,across.x));
    float parvis=streetSpan(p,vec2(-144.95,224.7),vec2(-168.2,212.7));
    float boulevard=streetSpan(p,vec2(-212.,215.),vec2(-164.24,240.07));
    float link=streetSpan(p,vec2(-164.24,240.07),vec2(-139.32,254.91));
    float alger=streetSpan(p,vec2(-139.32,254.91),vec2(-131.4,305.));
    float lane=streetSpan(p,vec2(-139.32,254.91),vec2(-129.,259.13));
    lane=min(lane,streetSpan(p,vec2(-129.,259.13),vec2(-74.,286.75)));
    lane=min(lane,streetSpan(p,vec2(-74.,286.75),vec2(15.32,331.)));
    float edge=joinedRoads(min(link,boulevard)-1.64,lane-1.53,1.53);
    edge=joinedRoads(edge,alger-1.62,3.33);
    edge=joinedRoads(edge,hugo,4.13);
    float mask=max(max(10.41-axis,7.28-alger),max(9.35-min(link,boulevard),8.17-lane));
    mask=max(mask,11.94-parvis);
    mask=min(mask,min(min(18.9-p.x,p.y-198.),min(p.x+213.,334.-p.y)));
    mask=min(mask,304.-p.y+max(0.,p.x+119.));
    if(mask>0.){
      vec2 uv=rep;
      if(p.x< -137.)uv=roadAxis(p,vec2(-164.24,240.07),vec2(.865,.502));
      if(hugo<edge+.014)uv=across;
      vec3 stone=streetSlabs(uv,vec2(1.47,2.28),vec3(.708,.666,.598),fine);
      vec2 north=roadAxis(p,vec2(-148.6,228.18),vec2(-.839,.544));
      vec2 south=roadAxis(p,vec2(-170.1,247.43),vec2(-.618,.786));
      float bars=max(crossingBars(north,2.82,1.18),crossingBars(south,2.34,1.38));
      bars=max(bars,crossingBars(roadAxis(p,vec2(-137.98,263.),vec2(.155,.988)),1.41,1.21));
      if(across.x< -20.&&abs(across.y)<.065&&mod(across.x,4.)<1.98)bars=1.;
      vec3 paved=curbFinish(stone,edge,p,bars,fine);
      // The junction is flush and paved through the track bed.
      float railOffset=dot(p-vec2(-156.36,233.23),vec2(-.478,.878));
      float apron=max(abs(railOffset)-3.884,hugo-.016);
      if(apron<.48){
        vec3 crossing=streetSlabs(across,vec2(2.,3.28),vec3(.553,.538,.496),fine);
        paved=mix(paved,crossing,1.-smoothstep(-.055,.055,apron));
      }
      if(k==87.&&apron>.07)mask=0.;
      if(p.x< -143.&&abs(railOffset)<4.02&&hugo>.05&&hugo<.27)paved=vec3(.746,.715,.637);
      // Fade only along the railway, never across the Victor Hugo approach.
      if(p.y>241.&&p.x> -139.&&rep.y< -4.3)mask=min(mask,rep.y+5.8);
      c=mix(c,paved,smoothstep(0.,2.82,mask));
    }
    // Pagézy, Levat, Durand and Jules Ferry. The southern arm continues
    // past the hotel. Keep the two sides of the elongated taxi island.
    if(p.x> -80.&&p.y>224.&&p.y<483.&&k==2.){
      vec2 node=vec2(-9.8,399.9);
      vec2 pg=roadAxis(p,node,vec2(.343,-.9393));
      float spine=min(streetSpan(p,vec2(-33.5,467.1),vec2(-25.5,441.3)),streetSpan(p,vec2(-25.5,441.3),vec2(-13.3,409.5)));
      spine=min(spine,streetSpan(p,vec2(-13.3,409.5),node));
      spine=min(spine,streetSpan(p,node,vec2(15.08,330.7)));
      float park=streetSpan(p,vec2(17.9,325.3),vec2(59.11,232.75));
      float ferry=min(streetSpan(p,node,vec2(.9,405.5)),streetSpan(p,vec2(.9,405.5),vec2(25.2,422.1)));
      ferry=min(ferry,streetSpan(p,vec2(25.2,422.1),vec2(30.07,425.15)));
      float back=min(streetSpan(p,vec2(-13.3,409.5),vec2(-8.5,410.3)),streetSpan(p,vec2(-8.5,410.3),vec2(-.6,414.2)));
      back=min(back,streetSpan(p,vec2(-.6,414.2),vec2(25.5,431.9)));
      // The U-turn closes the east end of the drop-off island.
      vec2 roundEnd=p-vec2(27.2,428.23);
      if(dot(roundEnd,vec2(.807,.59))>0.)back=min(back,abs(length(roundEnd)-4.136));
      float durand=streetSpan(p,node,vec2(-19.,391.36));
      durand=min(durand,streetSpan(p,vec2(-19.,391.36),vec2(-68.,357.83)));
      float levat=min(streetSpan(p,node,vec2(-23.4,403.9)),streetSpan(p,vec2(-23.4,403.9),vec2(-70.,422.56)));
      float ed=min(park-2.,spine-mix(2.23,1.72,smoothstep(-2.,14.,pg.x)));
      ed=joinedRoads(ed,joinedRoads(durand-1.64,levat-1.57,2.19),2.86);
      ed=joinedRoads(ed,min(ferry-2.51,back-2.16),3.65);
      float reach=max(max(9.16-spine,6.91-park),max(max(7.5-durand,7.24-levat),max(11.24-ferry,8.1-back)));
      reach=min(reach,min(p.y-232.,min(467.5-p.y,p.x+70.)));
      if(p.y>293.&&p.y<353.&&p.x> -8.){
        float rail=dot(p-vec2(17.61,325.89),vec2(-.463,.886));
        float access=streetSpan(p,vec2(15.4,331.),vec2(17.9,325.3))-1.69;
        if(rail>0.)ed=joinedRoads(ed,lane-1.53,3.37);
        ed=min(ed,access);
        reach=min(reach,abs(rail)-3.24);
      }
      if(reach>0.){
        vec2 line=roadAxis(p,node,vec2(.8385,.545));
        vec2 uv=ferry<spine||back<spine?line:pg;
        vec3 stone=streetSlabs(uv,vec2(1.71,2.43),vec3(.709,.676,.627),fine);
        float bars=max(crossingBars(pg-vec2(10.5,.021),1.59,1.47),crossingBars(pg-vec2(-16.,.28),1.99,1.43));
        bars=max(bars,crossingBars(roadAxis(p,vec2(-26.65,386.10),vec2(-.824,-.566)),1.47,1.29));
        bars=max(bars,crossingBars(roadAxis(p,vec2(-20.62,403.08),vec2(-.959,.282)),1.41,1.33));
        bars=max(bars,crossingBars(line-vec2(13.11,-1.085),2.27,1.32));
        bars=max(bars,crossingBars(pg-vec2(63.1,0.),1.56,1.36));
        if(line.x>18.&&line.x<40.&&abs(line.y+.76)<.072&&mod(line.x,4.52)<2.21)bars=1.;
        if(pg.x>15.&&pg.x<58.&&abs(pg.y+1.393)<.06&&mod(pg.x,3.4)<1.55)bars=1.;
        vec3 surface=curbFinish(stone,ed,p,bars,fine);
        c=mix(c,surface,smoothstep(0.,p.y>307.&&p.y<337.?0.59:2.61,reach));
      }
    }
  }
  if(p.x>10.&&p.x<24.&&abs(p.y-326.)<6.){
    vec2 track=roadAxis(p,vec2(17.9,326.07),vec2(.889,.4579));
    float inset=max(abs(track.x-track.y*.093)-1.781,abs(track.y)-3.89);
    if(inset<.104)c=mix(c,streetSlabs(track,vec2(2.12,3.),vec3(.55,.543,.495),fine),1.-smoothstep(-.031,.031,inset));
  }
  if(k==2.&&p.x< -16.&&p.y>425.&&p.y<464.){
    vec2 garden=roadAxis(p,vec2(-27.08,432.69),vec2(-.361,.9326));
    float inside=min(min(garden.x,29.-garden.x),min(garden.y-.326,21.-garden.y));
    if(inside>0.){
      vec3 greenery=vec3(.255,.341,.197)+.119*(hash(floor(p*25.))-.5);
      vec3 paving=streetSlabs(garden,vec2(1.73,2.84),vec3(.682,.613,.513),fine);
      c=mix(c,mix(paving,greenery,smoothstep(.052,.103,inside-1.46)),smoothstep(0.,.27,inside));
    }
  }
  if(k==2.&&p.x< -430.&&p.y> -298.&&p.y< -13.){
    vec2 pt=roadAxis(p,vec2(-549.,-160.),vec2(.84975,-.5272));
    float offset=pt.y-.12;
    if(pt.x>=0.&&pt.x<124.&&abs(offset)<6.8){
      vec3 course=streetSlabs(pt,vec2(2.74,4.46),vec3(.644,.601,.541),fine);
      vec3 margin=streetSlabs(pt,vec2(1.54,2.77),vec3(.751,.703,.626),fine);
      float curb=abs(offset)-1.348;
      course=mix(course,margin,smoothstep(-.015,.024,curb));
      if(abs(curb)<.125)course=vec3(.763,.709,.636);
      if(abs(curb+.211)<.071||abs(offset)<.059)course*=.677;
      if(abs(offset)<.201&&abs(mod(pt.x,9.41)-4.7)<.231)course=vec3(.302,.294,.261)+.102*step(.5,fract(pt.x*21.));
      float coverage=min(6.11-abs(offset),min(pt.x-4.,124.-pt.x));
      c=mix(c,course,smoothstep(0.,1.64,coverage));
    }
    vec2 garden=roadAxis(p,vec2(-542.,-170.),vec2(.8575,-.5145));
    float gardenWall=min(min(p.x+548.69-.153*(p.y+201.),-p.y-164.75-.637*(p.x+541.)),min(p.y+204.1+.184*(p.x+539.),-503.-p.x+.311*(p.y+200.)));
    if(gardenWall>0.){
      float path=min(abs(length((p-vec2(-527.,-193.))*vec2(.833,1.16))-9.91),abs(garden.y+11.23));
      vec3 bed=vec3(.251,.329,.173)+.07*sin(p.x*.72+cos(p.y*.391))+.094*(hash(floor(p*19.))-.5);
      vec3 sand=vec3(.698,.598,.453)+.091*(hash(floor(p*37.))-.5);
      c=mix(c,mix(bed,sand,1.-smoothstep(.87,1.072,path)),smoothstep(0.,.41,gardenWall));
    }
    float lr=streetSpan(p,vec2(-495.,-24.),vec2(-531.,-110.));
    lr=min(lr,streetSpan(p,vec2(-531.,-110.),vec2(-549.,-160.)));
    lr=min(lr,streetSpan(p,vec2(-549.,-160.),vec2(-561.,-214.)));
    lr=min(lr,streetSpan(p,vec2(-561.,-214.),vec2(-566.,-278.)));
    if(lr<14.&&lr>6.1){
      vec2 axis=roadAxis(p,vec2(-495.,-24.),p.y< -173.?vec2(-.099,-.995):vec2(-.365,-.931));
      vec3 border=streetSlabs(axis,vec2(1.97,3.87),vec3(.724,.685,.612),fine);
      c=mix(c,border,smoothstep(6.1,7.4,lr)*(1.-smoothstep(10.9,14.,lr))*smoothstep(-288.,-269.,p.y));
    }
  }
}
`
