// Use the same rotated coordinates as the surveyed fronts and the jets.
// At the ends of the promenade fade into the paving of the adjoining squares.
export const antigonePaving = `
if(world.x>546.&&world.x<960.&&world.z> -248.&&world.z<107.){
  float x=world.x,z=world.z,u=e.x,v=abs(e.y);
  float m=max(abs(u),v);
  float rim=min(min(x-546.,960.-x),min(z+248.,107.-z));
  float strength=smoothstep(0.,16.,rim);
  vec2 p=e*vec2(1.48,2.24);
  float bed=z+101.61-.0836*(x-635.);
  float grit=hash(floor(world.xz*24.))-.5;
  float fleck=hash(floor(world.xz*4.))-.5;
  vec3 grass=vec3(.36,.427,.239)+.162*grit+.096*fleck+.023*sin(e.y*1.79+sin(.83*u));
  vec3 sand=vec3(.704,.636,.529)+.086*grit+.062*fleck;
  vec3 stone=vec3(.779,.72,.62);
  vec3 trim=vec3(.51,.468,.421);
  vec3 surface=vec3(.674,.617,.551);
  bool slab=true;
  if(z< -109.&&bed< -8.){
    // Drives to the three office courtyards and parking on Montmorency.
    float drive=min(abs(x-688.5),abs(x-866.2));
    bool yard=(z< -194.||drive<8.1||abs(z+181.)<4.||abs(z+134.)<4.);
    if(yard){
       slab=false;
       surface=vec3(.456,.44,.42)+.082*grit+.047*fleck;
       if(drive>7.6&&drive<8.1)surface+=.157;
       if(x>677.&&x<688.&&z< -138.&&z> -171.&&abs(mod(z+171.,2.88)-1.44)<.068)surface+=.27;
    }
    if((length((world.xz-vec2(699.,-174.))*vec2(1.,.47))<10.4)||
       (length((world.xz-vec2(780.,-191.))*vec2(.91,.79))<16.72)||
       (length(world.xz-vec2(826.,-166.))<10.5)||
       length(world.xz-vec2(732.5,-152.))<5.7){
       slab=false;
       surface=grass;
    }
    strength*=smoothstep(-249.,-211.,z)*smoothstep(548.,602.,x)*(1.-smoothstep(883.,922.,x));
  }else if(bed<17.&&x>615.){
    float w=abs(bed);
    bool walk=abs(x-706.)<3.1||abs(x-818.)<3.1||abs(x-860.)<3.6||x>901.;
    slab=walk||w<4.2||w>11.6;
    if(w<4.2) surface=vec3(.532,.509,.464);
    else if(!slab)surface=grass;
    else if(w<4.45||abs(w-11.73)<.16)surface=stone;
    if(x<632.)strength*=smoothstep(615.,632.,x);
  }else if(u< -74.){
    // Paul-Bec and the two broad steps of the Échelles.
    p=e*vec2(1.12,1.67);
    vec2 q=abs(mod(e+vec2(2.4,3.),vec2(4.8,6.))-vec2(2.4,3.));
    surface=vec3(.755,.69,.608);
    if(min(q.x,q.y)<.091||abs(v-7.35)<.203)surface=trim;
    if(v>34.&&u< -105.)strength*=1.-smoothstep(34.,57.,v);
    if(v>45.&&u> -105.&&e.y<0.&&x>608.&&z> -87.&&abs(v-57.)>1.28){
       slab=false;
       surface=grass;
    }
  }else if(u<81.){
    p=e*vec2(2.36,3.84);
    surface=vec3(.735,.654,.561);
    if(m<23.1)surface=stone;
    if(abs(m-11.35)<.108||abs(m-16.13)<.24||abs(m-22.)<.18)surface=vec3(.606,.457,.373);
    if(m<7.16)surface=trim;
    if(m<6.42){
       slab=false;
       surface=c;
    }else if((abs(abs(u)-25.45)<4.4&&v>4.4&&v<29.8)||(abs(v-25.45)<4.4&&abs(u)<29.8)){
       slab=false;
       surface=sand;
    }else if(m>31.&&abs(u)<30.&&v<57.){
       if(abs(abs(u)-5.36)<.16||abs(v-36.)<.18)surface=trim;
    }else if(inner>57.&&m>39.&&v>16.&&abs(u)>17.&&abs(v-35.)>2.2&&
             !(e.y< -23.&&u>57.)&&abs(u+64.)>1.57&&abs(v-57.)>1.28){
       slab=false;
       surface=grass;
    }
    if(abs(u)>31.&&v<4.37)surface=abs(v-4.14)<.205?trim:stone;
  }else{
    // Continue the stone strip through both openings. The rows of trees
    // occupy permeable beds interrupted at the lateral crossings.
    float lateral=min(abs(u-121.7),abs(u-176.1));
    if(v<4.23)surface=stone;
    else if(v<4.54||abs(v-16.62)<.23||abs(v-19.93)<.19)surface=trim;
    else if(v<16.52&&lateral>2.85&&u>106.){
      slab=false;
      surface=(v<6.32||v>14.3)?sand:grass*.93;
    }else if(v>36.){
      bool patio=v<57.||(e.y<0.&&u<124.)||abs(u-125.)<3.5||length(e-vec2(163.,-61.))<13.;
      if(!patio){
        slab=false;
        surface=grass;
      }
      if(e.y>0.)strength*=1.-smoothstep(41.,78.,v);
      if(e.y<0.&&u>214.)strength*=1.-smoothstep(218.,256.,u);
    }
    strength*=1.-smoothstep(231.,265.,u);
  }
  // Frenay curve. Continue the paving between the two rail beds,
  // following the tangent on the station side.
  if(x>592.&&x<640.&&z< -46.&&z> -108.){
    float middle=x>634.?bed:(z> -70.?x+.084*z-599.49:length(world.xz-vec2(634.,-70.))-28.89);
    if(abs(middle)<4.25){
      surface=vec3(.532,.509,.464);
      slab=true;
      strength=1.;
    }
  }
  if(slab){
    p.x+=.5*mod(floor(p.y),2.);
    vec2 seam=abs(fract(p)-.5);
    float fade=1.-smoothstep(.18,.81,max(fwidth(p.x),fwidth(p.y)));
    surface+=.082*(hash(floor(p))-.5)+.054*grit-.119*fade*smoothstep(.446,.495,max(seam.x,seam.y));
  }
  c=mix(c,surface,strength);
}
`
