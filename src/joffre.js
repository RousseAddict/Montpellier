// Stone paving, resin paths, compacted gravel and planted strips all use
// the terrain mesh, so there is no second coplanar skin at their junctions.
export const joffreGround = `
if(k==2.&&length(jf)<246.){
  vec2 t=vec2(dot(jf,vec2(.9924448,-.1226901)),dot(jf,vec2(.1226901,.9924448)));
  float u=t.x, v=t.y, av=abs(v);
  float grit=hash(floor(t*31.))-.5;
  float noise=(hash(floor(t*5.))-.5)*.075+.112*grit;
  vec2 a=t*vec2(1.21,1.52);
  vec2 e=abs(fract(a)-.5);
  float seam=smoothstep(.45,.49,max(e.x,e.y))*(1.-smoothstep(35.,102.,d));
  vec3 paving=vec3(.756,.721,.658)+noise*.42+.044*(hash(floor(a))-.5)-.091*seam;
  vec3 sand=vec3(.696,.614,.504)+noise;
  vec3 grass=vec3(.375,.452,.234)+noise+.035*sin(.39*v+.24*sin(u))+.038*cos(u*.442);
  vec3 asphalt=vec3(.415,.41,.406)+.636*noise;
  float weight=0.;
  vec3 surface=c;
  if(u> -67.&&u<139.&&av<73.){
    if(u<1.){
      float band=abs(v+1.1*smoothstep(37.,58.,-u));
      float path=3.42+smoothstep(34.,49.,-u)*1.46;
      float loop=abs(length(vec2(u+41.4,v+1.)*vec2(1.,1.05))-14.4);
      float drive=min(loop,abs(abs(v+1.)-13.6)+max(0.,-u-41.));
      drive=min(drive, abs(u+4.)+max(0.,11.-av));
      surface=mix(grass,asphalt,1.-smoothstep(2.14,2.33,drive));
      if(abs(drive-2.15)<.116)surface=paving;
      if(u< -39.&&u> -54.&&band<10.4)surface=sand;
      if(u> -40.&&abs(u+20.8)<.72&&av<13.3)surface=sand;
      if(band<path||u> -2.1)surface=paving;
      if(abs(band-path)<.136)surface*=.68;
      if(u< -57.&&band<4.62)surface=paving;
      if(av>17.&&u< -11.)surface=mix(grass,c,.18);
      weight=smoothstep(0.,6.,min(u+67.,66.-av));
    }else{
      float bedEdge=min(min(u-30.,129.-u),min(av-5.2,43.-av));
      surface=av<4.75?paving:sand;
      if(abs(av-4.54)<.198)surface*=.73;
      if(bedEdge>0.){
        float crossPath=min(abs(u-83.),min(abs(u-54.),abs(u-111.)));
        surface=mix(sand,grass,smoothstep(0.,1.,min(min(crossPath-.966,abs(av-29.4)-1.26),bedEdge)));
        if(av<13.7||av>33.4)surface=mix(sand,surface,.27);
        if(crossPath<.879)surface=sand;
      }
      if(av>46.&&u>26.)surface=paving;
      weight=smoothstep(0.,5.,min(138.-u,60.-av));
    }
  }
  if(u< -92.&&u> -196.&&v> -97.&&v<101.){
    float w=abs(v+1.16+.018*max(0.,-u-114.));
    float path=abs(u+178.+.064*v);
    path=min(path,abs(u+109.+.012*v+7.*cos(v*.045)));
    path=min(path,abs(length((t-vec2(-144.,50.))*vec2(1.15,1.))-36.2));
    vec3 park=mix(grass,sand,1.-smoothstep(1.48,1.73,path));
    if(w<3.57)park=paving;
    if(abs(w-3.49)<.148)park*=.7;
    float blend=smoothstep(0.,10.,min(min(u+196.,-91.-u),90.-abs(v)));
    surface=mix(c,park,blend);
    weight=max(blend,1.-smoothstep(3.,6.,w));
  }
  if(u> -61.&&u<165.&&v< -50.&&v> -177.){
    float road=abs(u+42.2-.178*(v+136.));
    float drive=min(road,abs(v+134.85+.006*u));
    if(u>13.&&v< -75.)drive=min(drive,abs(u-23.4));
    vec3 north=grass;
    if(v< -139.7){
      // The bridge arrives at a footpath outside the curved coping.
      float edge=length(t-vec2(-28.3,-151.82));
      if(edge<16.6||abs(v+150.6-.22*(u+46.))<2.33)north=paving;
      if(abs(edge-15.86)<.144)north*=.77;
      if(u> -34.)north=paving;
      if(u>72.)north=asphalt;
    }else{
      north=paving;
      if(road<3.15||v< -131.||u>12.&&v< -75.||u> -32.&&u< -1.&&v> -108.)north=asphalt;
      if(road>3.18&&u< -32.5||u> -33.&&u<9.&&abs(v+107.4)<2.11)north=grass;
      if(drive<3.17)north=asphalt;
      if(abs(drive-3.18)<.149)north=paving;
      if(u> -30.&&u< -2.&&v> -107.&&v< -63.){
        float island=length(vec2((u+16.+.11*(v+91.))*.44,(v+91.)*.104));
        if(island<1.13)north=paving;
        if(island<1.)north=grass;
        if((abs(u+5.4)<2.32||abs(u+25.84-.211*(v+91.))<2.42)&&abs(mod(v,2.6)-1.3)<.067)north=paving;
      }
      if(u>9.&&u<20.&&v> -103.&&v< -67.)north=abs(u-16.2)<2.35?grass:paving;
      if(u>34.&&v> -82.&&v< -61.)north=abs(v+75.)<2.54&&u<133.?grass:paving;
      if(u>119.&&v> -124.&&v< -88.){
        north=asphalt;
        if(abs(mod(u,2.64)-1.32)<.064&&(abs(v+92.18)<2.4||abs(v+110.)<2.4))north=paving;
      }
      if(u>16.&&u<29.&&abs(v+79.3)<1.777&&abs(mod(u,1.03)-.515)<.245)north=paving;
    }
    float amount=smoothstep(0.,6.,min(min(-v-50.,v+177.),min(u+61.,165.-u)));
    surface=mix(surface,north,amount);
    weight=max(weight,amount);
  }
  if(u>116.&&u<225.&&v> -84.&&v<77.){
    vec3 yard=sand+.04;
    if(abs(v)<4.75||abs(u-138.9)<2.55||v>8.&&u>145.||u>148.&&v< -28.)yard=paving;
    if(abs(av-4.54)<.198||abs(abs(u-138.9)-2.58)<.146&&av>5.)yard*=.73;
    if(u>141.&&u<151.&&v>10.&&v<55.)yard=abs(u-145.9)<2.62?grass:paving;
    if(u>154.&&u<179.&&v< -30.&&v> -56.){
      yard=mix(paving,vec3(.864,.817,.743),.523);
      if(abs(u-167.23)<.129||abs(v+30.4)<.142)yard*=.78;
    }
    if(u>183.&&v< -5.)yard=paving;
    if(u>189.&&u<212.&&v< -13.&&v> -56.)yard=grass;
    if(u<136.&&v> -50.&&v<50.)yard=surface;
    float amount=smoothstep(0.,8.,min(min(u-116.,225.-u),min(v+84.,77.-v)));
    surface=mix(surface,yard,amount);
    weight=max(weight,amount);
  }
  if(v>54.&&v<91.&&u>24.&&u<141.){
    vec3 south=v<76.?paving:asphalt;
    if(abs(v-72.73)<2.42)south=grass;
    if(abs(v-79.74)<2.34&&abs(mod(u,2.56)-1.28)<.068)south=paving;
    float amount=smoothstep(0.,7.,min(min(u-24.,141.-u),min(v-54.,91.-v)));
    surface=mix(surface,south,amount);
    weight=max(weight,amount);
  }
  c=mix(c,surface,weight);
}
`
