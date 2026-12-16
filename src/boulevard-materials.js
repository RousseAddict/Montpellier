// Slots in the reserved gaps between the packed photo elevations.
// coord is in metres along each surveyed front, with a common vertical datum.
export const boulevardMaterials = `
 if(k==194.||k==195.||k==196.){
    vec2 st=coord;
    float age=sin(st.x*1.66+.25*sin(st.y*1.45))+cos(st.y*2.42+sin(st.x*3.05));
    float drip=pow(.5+.5*cos(st.x*16.+.19*sin(st.y+st.x)),5.)*sin(.77*st.y);
    float grain=(hash(floor(st*54.))-.5)*.102+(hash(floor(st*9.))-.5)*.058;
    float nearWall=1.-smoothstep(33.,127.,d);
    c*=.982+.022*age-.026*drip+nearWall*grain+.017*cos(st.x*.61+cos(st.y*.96))+.016*sin(st.x*6.7+sin(st.y*.81));
    if(k==195.){
       c*=1.+.019*cos(st.x*.63+cos(st.y*2.3))+.016*sin(st.x*6.63+sin(st.y*1.73));
    }else{
       vec2 block=st*(k==194.?vec2(.98,2.37):vec2(.78,2.04));
       vec2 pixel=fwidth(block);
       block.x+=.5*mod(floor(block.y),2.);
       vec2 uv=fract(block);
       vec2 joint=min(uv,1.-uv);
       vec2 aa=max(vec2(.003),pixel*.65);
       vec2 grout=1.-smoothstep(vec2(0.),vec2(.016,.029)+aa,joint);
       float beds=k==194.?max(grout.x,grout.y):max(.45*grout.x,grout.y);
       float face=hash(floor(block))-.5;
       float contrast=k==194.?.14:.31;
       c*=1.+.082*face+nearWall*(1.-smoothstep(.08,.44,pixel.y))*contrast*(.41*(1.-smoothstep(.02,.11,uv.y))-beds);
    }
 }
 // Each French window has one continuous reflection across its panes.
 if(k==183.||k==184.){
    vec2 uv=coord;
    float seed=hash(floor(paint.rg*13.));
    vec3 r=reflect(-view,n);
    float street=dot(r.xz,vec2(-n.z,n.x));
    float a=street*7.9+.016*sin(uv.x*44.)+.01*cos(uv.y*19.);
    vec2 across=vec2(a,r.y*8.7-.263);
    vec2 win=abs(fract(across)-.5);
    float glass=(1.-smoothstep(.147,.203,win.x))*(1.-smoothstep(.303,.39,win.y));
    float sky=smoothstep(.239,.34,r.y+.04*sin(a*2.2));
    float horizon=.39+.164*hash(floor(across))-.229*glass;
    vec3 reflected=mix(vec3(.926,.936,.987)*horizon,vec3(.565,.692,.847),sky);
    vec2 edge=min(uv,1.-uv);
    float curtain=1.-smoothstep(.089,.132,edge.x+.067*sin(uv.y*4.8)+.143*seed);
    float folds=.52+.14*cos(uv.x*62.)+.057*sin(uv.x*143.);
    float blind=step(.584,seed)*smoothstep(.43+seed*.315,.45+seed*.315,uv.y);
    vec3 room=vec3(.103,.132,.16)+.107*seed+vec3(.84,.789,.736)*(curtain*folds+.411*blind);
    float lit=step(.633,seed);
    float shade=.78+.18*seed-.17*pow(uv.y,4.);
    room*=shade;
    room+=.055*seed+.02*cos(uv.x*126.)*curtain;
    if(k==184.){
       float row=hash(floor(uv*vec2(13.,5.)));
       float shelf=smoothstep(.88,.93,fract(uv.y*5.));
       room=vec3(.171,.152,.134)*(.963+.56*row)+.055*shelf+.062*cos(uv.x*17.);
       lit=.79;
    }
    float occlusion=smoothstep(.01,.171,edge.x)*smoothstep(.01,.149,1.-uv.y);
    float fresnel=pow(1.-abs(dot(n,view)),3.);
    c=mix(room,reflected,.399+.321*fresnel)*(.662+.338*occlusion);
    lightAdd+=lit*vec3(.727,.493,.277)*(.042+night*.885)*(.44+.52*occlusion);
 }
 if(k==208.){
    vec2 p=fract(coord);
    float side=min(p.x,1.-p.x);
    float frameWidth=min(min(p.y,1.-p.y),abs(p.y-.44));
    float slat=world.y*15.;
    float fade=1.-smoothstep(.31,.92,fwidth(slat));
    float lip=fract(slat);
    float light=.79+.22*lip-.24*smoothstep(.78,1.,lip);
    float field=smoothstep(.05,.1,side)*smoothstep(.014,.033,frameWidth);
    c*=mix(1.08,mix(.891,light,fade),field);
    c*=.71+.29*smoothstep(.01,.046,side);
 }
 if(k==182.){
    vec2 r=abs(fract(coord)-.5);
    float vertical=min(abs(r.x-.46),abs(r.x-.411));
    float scroll=abs(length((r-vec2(.18,.158))*vec2(1.,1.43))-.164);
    float knot=abs(length(r*vec2(1.,1.59))-.116);
    float edge=min(min(vertical,abs(r.y-.409)),min(scroll,knot));
    if(edge>.025&&r.y<.467&&r.x>.023)discard;
    c*=.77+.36*step(.01,edge);
 }
`
