import { sullyGround } from './sully.js'
// The three spare entries in each storey group are used for local finishes.
export const civic = `
 else if(k==52.||k==62.||k==63.){
   vec3 r=reflect(-view,n);
   vec2 q=fract(coord);
   float salt=hash(floor(coord));
   vec3 sky=mix(vec3(.12,.23,.32),vec3(.51,.677,.773),smoothstep(-.25,.34,r.y));
   float farEdge=.092+.072*sin(7.*r.x+2.13*r.z)+.059*hash(floor(r.xz*17.));
   vec3 front=mix(vec3(.117,.191,.234),vec3(.448,.446,.415),step(.62,fract(r.y*48.))*.25);
   sky=mix(front,sky,smoothstep(farEdge-.037,farEdge+.023,r.y));
   float shade=step(.79,salt)*step(1.-.47*salt,q.y);
   c=mix(c,sky,.46)+vec3(.094,.081,.073)*shade+.071*salt;
   // Two opposing glass fronts across the narrow parking court. Project
   // the hotel windows and the bank's tower into the facing panes.
   if(k==52.&&world.x>457.&&world.x<520.&&world.z>29.&&world.z<67.&&world.y<49.&&abs(n.y)<.08){
     mat2 axis=mat2(.980,-.198,.198,.980);
     vec2 local=axis*(world.xz-vec2(477.2,60.));
     vec2 ray=axis*r.xz;
     if(abs(ray.x)>.2&&abs(n.x)>.7){
       float t=((ray.x>0.?19.8:-2.1)-local.x)/ray.x;
       vec2 hit=vec2(local.y,world.y)+t*vec2(ray.y,r.y);
       if(t>1.&&t<61.&&hit.y>24.&&hit.y<(ray.x>0.?51.7:77.9)&&hit.x< -1.&&hit.x> -26.){
         vec2 grid=abs(fract(hit*vec2(ray.x>0.?.292:.553,.332))-.5);
         float window=1.-smoothstep(.224,.29,max(grid.x,grid.y));
         vec3 reflection=mix(vec3(.537,.51,.472),vec3(.139,.192,.227),window);
         c=mix(c,reflection,.44);
       }
     }
     c+=vec3(.055,.069,.081)*pow(1.-abs(dot(view,n)),2.);
   }
   if(k==62.){
      c=mix(c,vec3(.158,.213,.373),.46);
      float edge=pow(abs(coord.x/6.-1.),3.);
      float canopy=abs(fract(coord.x*3.)-.5);
      float y=clamp((world.y-22.7)/11.3,0.,1.);
      c*=.68+.22*y;
      lightAdd+=vec3(.017,.07,.428)*(.17+night)*(.48+.64*edge+.44*y);
      lightAdd+=vec3(.097,.157,.49)*smoothstep(.43,.5,canopy)*smoothstep(.71,1.,y);
      lightAdd+=vec3(.14,.24,.59)*pow(edge,5.)*(.51+.47*cos(3.14*y));
   }
   if(k==63.){
      c=mix(vec3(.462,.473,.469),sky,.26);
      float v=(world.y-17.414)/4.07;
      float glow=.23+.59*smoothstep(.08,.94,v);
      float mullion=abs(fract((coord.x-9.)/(1.34-.43*max(0.,v-.67)))-.5);
      c*=.78+.211*v;
      if(mullion>.476)glow*=.57;
      if(v>.668)glow+=.16*step(.82,fract(v*18.));
      if(abs(v-.414)<.018)glow+=.432;
      lightAdd+=vec3(.87,.78,.64)*(.248+.7*night+.066*salt)*glow;
   }
   c*=.84+.16*smoothstep(.0,.09,q.x);
   lightAdd+=.26*sky*(1.-.74*night);
   if(k==52.)lightAdd+=night*step(.85,salt)*vec3(.535,.417,.266);
 }
 else if(k==64.){
   vec2 a=world.xz-vec2(1413.63,1034.35);
   vec2 t=vec2(dot(a,vec2(.84512,-.53459)),dot(a,vec2(.53459,.84512)));
   vec2 q=t*vec2(1.29,2.08);
   q.x+=.5*mod(floor(q.y),2.);
   float line=max(abs(fract(q.x)-.5),abs(fract(q.y)-.5));
   float grain=hash(floor(t*53.));
   c+=.054*(hash(floor(q))-.5)+.084*(grain-.5);
   c*=1.-.15*smoothstep(.469,.497,line);
   if(t.y< -10.1&&abs(abs(t.x)-12.36)<.29)c*=.702;
 }
 else if(k==74.){
   float louver=fract(world.y*8.35);
   float line=1.-smoothstep(.18,.83,fwidth(world.y)*8.35);
   c*=.91+line*(.047+.6*louver-.432*step(.69,louver));
   lightAdd+=vec3(.053,.089,.128)*(.59+.419*abs(n.x));
 }
 else if(k==75.){
   vec2 q=fract(coord);
   c=mix(vec3(.121,.199,.295),vec3(.206,.331,.456),hash(floor(coord)));
   float edge=max(abs(q.x-.5),abs(q.y-.5));
   c+=.263*smoothstep(.468,.496,edge);
   c+=.041*step(.905,fract(q.y*5.));
   lightAdd+=.169*vec3(.35,.57,.86);
 }
 else if(k==76.){
   vec2 a=world.xz-vec2(1413.63,1034.35);
   vec2 axis=vec2(dot(a,vec2(.84512,-.53459)),dot(a,vec2(.53459,.84512)));
   vec2 p=abs(n.y)>.7?axis:vec2(abs(dot(n.xz,vec2(.84512,-.53459)))>.5?axis.y:axis.x,world.y-17.31);
   vec2 q=p/vec2(1.41,3.399);
   float r=hash(floor(q));
   c=mix(vec3(.354,.442,.531),vec3(.497,.613,.698),r);
   vec2 f=fract(q);
   if(abs(n.y)<.6){
      if(f.y>.4&&f.y<.954)c=vec3(.115,.194,.265)+.16*r;
      if(f.x<.042||f.y<.072)c*=.52;
      if(f.y>.38&&f.y<.404)c+=.28;
   }else c=vec3(.35,.438,.492)+.062*r;
   c*=1.-.27*smoothstep(.486,.498,max(abs(f.x-.5),abs(f.y-.5)));
   lightAdd+=.078*vec3(.81,.921,.982);
 }
 else if(k==87.&&coord.y< -61.5){
   // Two interlocking grids on place Vauban, diagonal chequers in
   // front of the council building. Phase is continuous across the kerbs.
   vec2 q=world.xz-vec2(466.,-192.);
   if(coord.x<.5){
     q=mat2(.992,.124,-.124,.992)*q;
     vec2 panel=abs(fract(q/8.4)-.5)*8.4;
     float line=min(abs(panel.x-.69),abs(panel.y-.69));
     float crossBand=min(panel.x,panel.y);
     float aa=min(.18,fwidth(q.x)+fwidth(q.y))*.5;
     c*=.72+.28*smoothstep(.105-aa,.155+aa,min(line,crossBand*.71));
   }else{
     q=mat2(.834,.552,-.552,.834)*q;
     c*=mix(.81,1.,mod(floor(q.x)+floor(q.y),2.));
   }
   vec2 st=q*(coord.x<.5?1.667:2.);
   vec2 e=abs(fract(st)-.5);
   c+=.073*(hash(floor(st))-.5)+.056*(hash(floor(q*23.))-.5);
   c*=1.-.21*smoothstep(.455,.5,max(e.x,e.y))*(1.-smoothstep(.2,.8,fwidth(st.x)));
 }
 else if(k==86.){
   c+=.068*(hash(floor(world.xz*12.))-.5)+.057*(hash(floor(world.xz*2.1))-.5);
 }
 else if(k==87.||k==88.){
   vec2 p=coord*vec2(2.,4.);
   p.x+=.5*mod(floor(p.y),2.);
   vec2 e=abs(fract(p)-.5);
   float grit=hash(floor(world.xz*31.));
   c+=.068*(hash(floor(p))-.5)+.082*(grit-.5);
   c*=1.-.19*smoothstep(.438,.498,max(e.x,e.y))*(1.-smoothstep(.23,.8,fwidth(p.y)));
   if(k==88.){
     float dotR=length(fract(coord*16.)-.5);
     c+=.102*(smoothstep(.23,.31,dotR)-.5);
   }
 }
 else if(k==98.||k==99.||k==110.||k==111.||k==112.||k==122.){
    vec2 uv=coord;
    vec2 a=fract(uv*vec2(.605,.968))-.5;
    vec2 t=vec2(abs(a.x),a.y);
    float r=length(a),s=atan(a.y,a.x);
    float swirl=length(t-vec2(.324,-.023));
    float wave=sin(10.*swirl+atan(t.y+.023,t.x-.324)*2.);
    float rays=sin(s*18.+r*12.);
    float pearl=length(fract(uv*vec2(9.,1.)+vec2(.5,.44))-.5);
    float motif=step(abs(r-.177-.035*rays),.014)+step(abs(swirl-.126-wave*.064),.022)+step(r,.085)+step(pearl,.044);
    float glitter=hash(floor(uv*73.));
    c=mix(vec3(.827,.669,.393),vec3(.333,.201,.121),(.58+.24*glitter)*min(1.,motif));
    c+=.172*(glitter-.5)+.087*cos(uv.y*8.);
    if(k>100.){
       bool spring=k==112.||k==122.;
       vec2 g=uv*vec2(1.38,1.67);
       g.x+=floor(g.y)*.5;
       vec2 m=fract(g)-.5;
       float d=length(m),v=atan(m.y,m.x);
       float mark=hash(floor(g));
       vec3 petals=mix(vec3(.99,.391,.133),vec3(.997,.862,.358),mark);
       if(spring){
         c=mix(vec3(.821,.183,.075),vec3(.927,.303,.105),mark);
         if(mark>.14&&d<.319+.096*cos(6.*v))c=d<.111?vec3(.69,.144,.119):petals;
         if(d<.038)c=vec3(.962,.829,.347);
       }else{
         c=mix(vec3(.187,.395,.337),vec3(.768,.799,.496),.5+.5*sin(uv.x*4.+uv.y*8.+cos(uv.x*3.)));
         if(mark>.42&&d<.306+.113*cos(8.*v))c=d<.081?vec3(.319,.242,.169):petals;
         if(mark<.42&&length(m*vec2(1.,.57))<.22)c=vec3(.476,.631,.621);
         c+=.16*cos(73.*d+3.*v)*smoothstep(.127,.387,d);
       }
    }
    if(k==99.||k==111.||k==122.){
       float glass=length(pow(abs(vec2(uv.x/1.006,(uv.y-1.98)/1.055)),vec2(2.45)));
       if((k==111.&&uv.y>.923)||glass<1.2||abs(uv.x)>1.05&&uv.y>1.15&&uv.y<2.766){
         vec3 r=reflect(-view,n);
         c=glass>1.&&abs(uv.x)<1.071?vec3(.062,.059,.071):mix(vec3(.052,.093,.106),vec3(.27,.392,.446),smoothstep(-.174,.58,r.y));
         if(uv.y>2.433&&uv.y<2.773)c*=.38;
       }
    }
 }
 else if(k==124.){
   vec2 a=world.xz-vec2(188.55,-457.02);
   vec2 t=vec2(dot(a,vec2(.98862,.15043)),dot(a,vec2(-.15043,.98862)));
   vec2 p=t*vec2(1.23,2.46);
   p.x+=.5*mod(floor(p.y),2.);
   float edge=max(abs(fract(p.x)-.5),abs(fract(p.y)-.5));
   float band=abs(mod(t.x-45.,7.42)-3.71);
   c+=.059*(hash(floor(p))-.5)+.072*(hash(floor(t*32.))-.5);
   c-=.115*smoothstep(.465,.492,edge)*(1.-smoothstep(.29,.82,fwidth(p.x)));
   if(band>3.59||abs(t.y+2.21)<.166)c*=.823;
   if(t.y>2.3){
     float pocket=min(abs(t.x-51.8),abs(t.x-64.2));
     float beds=min(3.88-pocket,4.-abs(mod(t.y+1.58,13.15)-6.58));
     c=mix(c,vec3(.42,.48,.257)+.101*(hash(floor(t*6.))-.5),smoothstep(0.,.13,beds));
   }
 }
 else if(k==123.){
   vec2 a=world.xz-vec2(188.55,-457.02);
   vec2 t=vec2(dot(a,vec2(.98862,.15043)),dot(a,vec2(-.15043,.98862)));
   float grit=hash(floor(t*35.))-.5;
   float loam=hash(floor(t*4.))-.5;
   float walk=min(abs(t.x+85.3),abs(t.y+26.4));
   vec2 border=abs(abs(t-vec2(-84.,10.))-vec2(13.,38.));
   if(abs(t.x+84.)<14.33&&abs(t.y-10.)<39.46)walk=min(walk,min(border.x,border.y));
   if(t.x> -84.&&t.y< -41.)walk=min(walk,abs(t.y+77.8+.041*(t.x+56.8)));
   vec3 turf=c*.862+.064*loam+.036*sin(1.8*t.x)*sin(t.y);
   float edge=smoothstep(.99,1.12,walk);
   c=mix(vec3(.781,.698,.569)+.038*loam,turf,edge)+.086*grit;
   if(walk>1.2&&walk<1.42)c*=.65;
   ${sullyGround}
 }
 else if(k==100.){
    vec2 q=abs(fract(coord)-.5);
    float edge=smoothstep(.463,.487,max(q.x,q.y));
    c=mix(c,vec3(.29,.396,.386),edge);
    opacity=.29+.54*edge+.14*abs(dot(view,n));
    lightAdd+=.15*vec3(.52,.79,.84);
 }
`

// On banks and ramps, use the terrain triangles directly. A second grid
// would produce a sawtooth along any oblique path or radial kerb.
export const civicGround = `
if(k==2.&&world.x>1350.&&world.z>953.&&world.z<1170.){
   vec2 a=world.xz-vec2(1413.63,1034.35);
   vec2 t=vec2(dot(a,vec2(.84512,-.53459)),dot(a,vec2(.53459,.84512)));
   float u=t.x,v=t.y;
   float grain=.089*(hash(floor(world.xz*24.))-.5);
   vec3 gravel=vec3(.739,.685,.584)+grain;
   vec3 lawn=vec3(.416,.489,.311)+grain+.043*(hash(floor(world.xz*3.))-.5);
   if(v> -92.&&v<125.&&u> -37.&&u<65.){
     float path=min(abs(u-29.+1.7*sin(v/11.))-2.15,min(abs(u-52.5-v*.107)-1.74,abs(v-14.-.21*u)-1.89));
     path=min(path,abs(v-39.+1.67*sin((u-28.)*.11))-1.7);
     path=min(path,abs(v-78.5+.046*(u-25.))-1.45);
     vec3 park=mix(gravel,lawn,smoothstep(-.15,.07,path));
     if(v>90.&&u<25.){
       float bed=max(abs(mod(u+1.,12.5)-6.25)-5.1,abs(mod(v-95.,6.)-3.)-1.92);
       park=mix(lawn,gravel,smoothstep(-.05,.08,max(bed,max(95.-v,v-112.))));
     }
     if(u< -25.||u<25.&&v<95.)park=gravel;
     if(v<0.&&u<25.)park=vec3(.71,.677,.627)+grain;
     c=mix(c,park,smoothstep(0.,7.,min(min(u+37.,65.-u),min(125.-v,v+92.))));
   }
}
if(k==2.&&world.z< -578.&&world.x>114.&&world.x<312.){
  vec2 a=world.xz-vec2(188.55,-457.02);
  vec2 t=vec2(dot(a,vec2(.98862,.15043)),dot(a,vec2(-.15043,.98862)));
  float u=t.x,v=t.y;
  float ramp=min(min(u+30.,-u-4.),min(-131.-v,v+211.));
  float apron=min(min(u+43.,65.-u),min(v+246.,-v-186.));
  float margin=max(ramp,apron);
  if(margin>0.){
    float grit=.065*(hash(floor(t*33.))-.5);
    vec2 tile=fract(t*vec2(1.25,2.5));
    float joints=smoothstep(.461,.497,max(abs(tile.x-.5),abs(tile.y-.5)));
    vec3 surface=vec3(.702,.657,.602)-.072*joints+grit;
    float drive=length(t-vec2(26.,-151.36))-50.74;
    if(abs(drive)<3.59&&u> -7.&&v< -185.)surface=vec3(.407,.406,.408)+grit+.28*smoothstep(3.29,3.42,abs(drive));
    if(u< -6.&&v> -196.&&abs(u+16.83)<2.37)surface*=.832;
    if(v> -192.&&v< -176.&&u< -22.)surface=vec3(.447,.501,.294)+grit;
    c=mix(c,surface,smoothstep(0.,5.,margin));
  }
}
if(k==2.&&world.x< -562.&&world.x> -621.&&world.z> -283.&&world.z< -176.){
   vec2 a=world.xz-vec2(-551.52,-308.91);
   float u=-dot(a,vec2(.99568,.09287)),v=dot(a,vec2(-.09287,.99568));
   float depth=min(min(u-13.,55.-u),min(v-36.,120.-v));
   float grit=.071*(hash(floor(a*34.))-.5);
   float d=abs(u-36.8);
   vec3 tile=d<3.62?vec3(.396,.4,.392):vec3(.76,.705,.613);
   if(d<3.62&&d>3.36)tile+=.271;
   if(u<30.&&u>22.9&&v>69.&&v<101.&&u<44.-v*.19)tile=vec3(.456,.532,.307);
   c=mix(c,tile+grit,smoothstep(0.,5.,depth));
}
if(k==2.&&world.z< -313.&&world.z> -671.&&world.x>47.&&world.x<279.){
  vec2 a=world.xz-vec2(188.55,-457.02);
  vec2 t=vec2(dot(a,vec2(.98862,.15043)),dot(a,vec2(-.15043,.98862)));
  float u=t.x,v=t.y;
  float grit=.085*(hash(floor(t*33.))-.5);
  vec3 gravel=vec3(.74,.665,.563)+grit+.036*(hash(floor(t*10.))-.5);
  vec3 leaf=vec3(.389,.453,.236)+.094*(hash(floor(t*5.))-.5)+grit;
  float margin=min(min(u+100.,-u-22.),min(v+173.+.23*(u+47.),-v-111.+.37*(u+42.)));
  if(margin>0.){
    // Allée des Potiers, fork at the two rows of cypress trees.
    float west=abs(v+146.-.279*(u+52.));
    float north=abs(u+53.+.56*(v+145.));
    float south=abs(u+53.-.42*(v+145.));
    float axis=min(u< -51.?west:100.,v< -145.?north:south);
    vec3 earth=mix(gravel,leaf,smoothstep(1.62,1.89,axis));
    if(axis>1.82&&axis<2.01) earth*=.68;
    c=mix(c,earth,smoothstep(0.,4.8,margin));
  }
  float end=min(min(u+45.9,-20.-u),min(v-17.,119.-v));
  if(end>0.){
    float grove=min(abs(u+41.78),abs(u+23.11));
    float gap=abs(mod(v+3.9,8.)-4.);
    vec3 surface=mix(gravel,leaf,(1.-smoothstep(1.93,2.12,grove))*smoothstep(1.,1.26,gap));
    if(abs(grove-2.3)<.118)surface*=.68;
    c=mix(c,surface,smoothstep(0.,5.,end));
  }
}
if(k==2.&&world.x>260.&&world.x<458.&&world.z< -572.&&world.z> -803.){
  vec2 a=world.xz-vec2(188.55,-457.02);
  vec2 t=vec2(dot(a,vec2(.98862,.15043)),dot(a,vec2(-.15043,.98862)));
  float u=t.x,v=t.y;
  float margin=min(min(u-108.,202.-u),min(-139.-v,225.+v));
  if(margin>0.){
   float avenue=abs(v+192.29-.083*(u-113.4));
   float street=abs(v+155.6-.113*(u-112.5));
   float cross=abs(u-115.+.14*(abs(v+173.)-10.));
   float yards=min(avenue-4.,min(street-3.1,cross-2.34));
   float grit=.067*(hash(floor(t*41.))-.5);
   vec3 pavement=vec3(.723,.669,.597)+grit;
   vec3 lawn=vec3(.46,.49,.286)+.095*(hash(floor(t*4.))-.5)+grit;
   vec3 tar=vec3(.397,.397,.4)+grit;
   float alley=abs(v+185.6-.096*(u-113.));
   vec3 ground=mix(mix(tar,pavement,smoothstep(-.12,0.,yards)),lawn,smoothstep(1.56,1.81,yards));
   if(yards>0.&&yards<.18)ground+=.15;
   if(alley<1.3&&yards>1.48)ground=mix(ground,pavement,1.-smoothstep(1.16,1.3,alley));
   float gate=mod(u-121.,15.);
   if(gate<2.3&&avenue>4.&&avenue<9.2)ground=mix(ground,pavement,.82);
   if(avenue<3.92&&avenue>3.66)ground+=.07;
   if(avenue<3.54&&u>119.&&u<122.3&&mod(avenue,1.)<.51)ground+=.34;
   if(avenue<.075&&mod(u,4.)<1.71)ground+=.35;
   float edge=min(margin, v+224.-.39*(u-167.));
   c=mix(c,ground,smoothstep(0.,6.,edge));
  }
}
if(k==2.&&world.x>168.&&world.x<340.&&world.z< -105.&&world.z> -249.){
  vec2 a=world.xz-vec2(212.,-134.);
  vec2 t=vec2(dot(a,vec2(.867819,-.49688)),dot(a,vec2(.49688,.867819)));
  float u=t.x,v=t.y;
  float garden=min(min(u+26.,121.-u),min(v+59.,-14.-v));
  float court=min(min(u-25.,111.-u),min(v-11.,68.-v));
  if(max(garden,court)>0.){
    float grain=.086*(hash(floor(t*32.))-.5)+.046*(hash(floor(t*2.7))-.5);
    vec3 gravel=vec3(.772,.707,.613)+grain;
    vec3 green=vec3(.427,.452,.253)+.11*(hash(floor(t*6.))-.5)+grain;
    if(garden>0.){
      float lawn=min(-v-36.1,abs(u-94.4)-4.);
      lawn=min(lawn,length(t-vec2(106.7,-37.97))-10.);
      float path=abs(u-54.-.44*(v+34.));
      lawn=min(lawn,path-2.);
      c=mix(c,mix(gravel,green,smoothstep(0.,.56,lawn)),smoothstep(0.,8.,garden));
    }
    if(court>0.){
      vec2 f=fract(t*vec2(1.4,2.61));
      vec3 paving=gravel*.91-.102*step(.962,max(f.x,f.y));
      float box=min(3.6-abs(v-36.),8.87-abs(u-82.));
      c=mix(c,mix(paving,green,smoothstep(0.,.18,box)),smoothstep(0.,7.,court));
    }
  }
}
if (k==2.&&world.x> -251.&&world.x< -138.&&world.z> -257.&&world.z< -151.){
  vec2 a=world.xz-vec2(-195.607,-203.934);
  vec2 t=vec2(dot(a,vec2(.751509,.659723)),dot(a,vec2(-.659723,.751509)));
  vec2 d=abs(t)-vec2(28.14,11.89);
  float mask=min(15.2-d.x,14.1-d.y);
  if(mask>0.){
    vec2 q=t*vec2(1.274,2.06);
    q.x+=.5*mod(floor(q.y),2.);
    vec2 e=abs(fract(q)-.5);
    float seam=smoothstep(.464,.499,max(e.x,e.y))*(1.-smoothstep(.31,.88,fwidth(q.y)));
    float noise=.066*(hash(floor(t*42.))-.5)+.086*(hash(floor(q))-.5);
    vec3 stone=vec3(.746,.688,.605)+noise-.153*seam;
    float drain=abs(max(d.x,d.y)-2.89);
    if(drain<.102) stone*=.48+.24*step(.5,fract((t.x+t.y)*11.));
    else if(drain<.31) stone*=.88;
    if(abs(max(d.x,d.y)-.68)<.103)stone+=.071;
    if(t.y>15.2&&t.y<17.65)stone+=.045;
    if(d.x<1.&&t.y< -17.64&&t.y> -22.53)stone=mix(stone,vec3(.435,.414,.394)+noise,.83);
    if(min(abs(t.y+17.64),abs(t.y+22.53))<.141&&d.x<1.)stone+=.112;
    c=mix(c,stone,smoothstep(.0,5.37,mask));
  }
}
`
