// 206 and 220 are unassigned slots between the packed facade styles.
// Use wall UVs instead of a world-space cutoff for the two adjoining fronts.
export const midiMaterials = `
 if(k==206.){
    vec2 stone=coord*vec2(.96,2.23);
    stone.x+=.5*mod(floor(stone.y),2.);
    vec2 edge=abs(fract(stone)-.5);
    float joint=smoothstep(.462,.499,max(edge.x,edge.y));
    float face=hash(floor(stone));
    float fleck=hash(floor(coord*63.))-.5;
    float grain=hash(floor(coord*14.))-.5;
    float stain=.04*sin(coord.y*.94+sin(coord.x*3.2))+.021*cos(coord.x*11.4+cos(coord.y));
    float fine=1.-smoothstep(32.,126.,d);
    c*=.972+.074*face+stain+fine*(.125*fleck+.061*grain-.118*joint);
    c*=1.-.135*smoothstep(.73,1.,fract((world.y-37.5)*.255))*(1.-smoothstep(46.,49.,world.y));
 }
 if(k==220.){
    vec2 uv=fract(coord);
    vec3 r=reflect(-view,n);
    float seed=hash(floor(coord));
    float upwards=smoothstep(-.19,.16,r.y+.061*sin(17.*r.x)+.043*sin(14.*r.z));
    float across=dot(r.xz,vec2(n.z,-n.x));
    vec2 opposite=fract(vec2(across*7.1,r.y*5.6)-.14);
    vec2 aperture=smoothstep(vec2(.18,.126),vec2(.22,.153),min(opposite,1.-opposite));
    float farWindow=aperture.x*aperture.y;
    vec3 sky=mix(vec3(.243,.221,.206)-.091*farWindow,vec3(.326,.41,.512),upwards);
    float selvedge=(1.-smoothstep(.08,.44,uv.x))*step(.3,seed);
    float fabric=.64+.15*sin(68.*uv.x+seed*9.)+.075*sin(166.*uv.x+seed);
    float recess=smoothstep(.014,.136,min(uv.x,1.-uv.x))*smoothstep(.022,.11,1.-uv.y);
    vec3 room=vec3(.121,.145,.168)+.102*seed+selvedge*fabric*vec3(.39,.349,.301);
    room+=.083*step(.742,seed)*fabric;
    if(world.y<37.58){
       // Warm light through the shop, behind the reflection of the street.
       float shop=step(21.,world.x);
       float rail=fract(world.y*2.91);
       float shelves=smoothstep(.86,.92,rail);
       float goods=hash(floor(vec2(uv.x*13.,world.y*2.91)));
       float stocked=shop*(.079*goods+.053*shelves)*smoothstep(.004,.112,uv.y)*(1.-smoothstep(.66,.689,uv.y));
       float pendant=1.-smoothstep(.012,.048,length(vec2(.58,1.8)*(uv-vec2(.41,.848))));
       room=vec3(.086,.108,.106)+vec3(.946,.777,.534)*stocked+.047*seed;
       room+=.144*step(.8,uv.y)*vec3(.6,.72,.7);
       lightAdd+=(pendant*(.38+.53*night)+stocked*(.297+.76*night))*vec3(.97,.741,.435);
    }else lightAdd+=night*step(.691,seed)*vec3(.52,.362,.178)*recess;
    c=mix(room,sky,.55+.26*pow(1.-abs(dot(n,view)),2.));
    c=(c+.07*paint.rgb/255.)*(.73+.27*recess);
 }
`
