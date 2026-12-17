import { boulevardMaterials } from './boulevard-materials.js'
import { antigonePaving } from './antigone.js'
import { lowerStreet, pertuisanesPaving } from './pertuisanes.js'
import { guesclinPaving, guesclinWalls } from './du-guesclin.js'
import { modelParts } from './model-parts.js'
import { westFunctions, westPaving } from './west-paving.js'
import { midiMaterials } from './midi-materials.js'
import { sarrailCut, sarrailPaving } from './sarrail-ground.js'
import { drawSully, sullyMaterials } from './sully.js'
import { drawSarrail, sarrailMaterials, sarrailSubgrade } from './sarrail.js'
import { drawFabre, fabreMaterials, fabreSubgrade } from './fabre.js'
import { drawMidi, marksHeight } from './midi-atlas.js'
import { rotondeDetails } from './rotonde.js'
import { verdunNames } from './verdun-plan.js'
import { verdunGlass, verdunPaving } from './verdun.js'
import { fochPaving } from './foch.js'
import { rempartStone, squareBabote } from './babote.js'
import { hugoJunction, operaStone, rampCut } from './opera-ground.js'
import { institutions } from './institutions.js'
import { squareStone, wetStone, squareCuts } from './square-ground.js'
import { courtSubgrade } from '../scripts/corum-levels.mjs'
import { civic, civicGround } from './civic.js'
import { joffreGround } from './joffre.js'
import { magueloneGround, belaroiaPanels } from './maguelone.js'
import { lettering, stationRows } from './lettering.js'
import { stationMaterial, stationGround } from './saint-roch.js'
import { regions } from './regions.js'
import * as T from 'three'
import { gunzipSync } from 'fflate'
const asset = (name) => window.embedded?.[name] || 'assets/' + name
export { asset }
export async function binary(name) {
  if (window.embedded) {
    const src = asset(name + '.bin')
    const str = atob(src.slice(src.indexOf(',') + 1)),
      bytes = new Uint8Array(str.length)
    for (let i = 0; i < str.length; i++) bytes[i] = str.charCodeAt(i)
    return gunzipSync(bytes)
  }
  if (name === 'model') {
    const chunks = await Promise.all(
      modelParts.map(async (i) => {
        const r = await fetch(asset('model' + i + '.bin'))
        if (!r.ok) throw Error('model segment ' + i)
        return new Uint8Array(await r.arrayBuffer())
      }),
    )
    const archive = new Uint8Array(chunks.reduce((size, bytes) => size + bytes.length, 0))
    let offset = 0
    for (const bytes of chunks) {
      archive.set(bytes, offset)
      offset += bytes.length
    }
    return gunzipSync(archive)
  }
  const r = await fetch(asset(name + '.bin'))
  if (!r.ok) throw Error(name)
  return gunzipSync(new Uint8Array(await r.arrayBuffer()))
}
const vert = `
attribute vec2 ink;
varying vec4 paint;
varying vec3 world;
varying vec2 coord;
varying vec3 sunPos;
uniform mat4 sunMat;
void main(){
 vec4 p=modelMatrix*vec4(position,1.);
 world=p.xyz;
 coord=uv/512.;
 vec2 packedInk=mod(ink+65536.,65536.);
 paint=vec4(mod(packedInk.x,256.),floor(packedInk.x/256.),mod(packedInk.y,256.),floor(packedInk.y/256.));
 if(paint.w==22.)coord*=.03125;
 sunPos=(sunMat*p).xyz*.5+.5;
 gl_Position=projectionMatrix*viewMatrix*p;
}`
const frag = `
varying vec3 world,sunPos;
varying vec4 paint;
varying vec2 coord;
uniform sampler2D ortho0,ortho1,port0,port1,backdrop,ecusson,boulevard,opera,surfaces,trees,depthMap,marks,heritage,heightfield;
uniform vec3 sun,haze,fill,shine;
uniform sampler2D riverMirror,detailPhoto;
uniform vec2 focus;
uniform mat4 reflectedView;
uniform float mirrorY,reflectPass;
uniform float stepSize,night,range;
float hash(vec2 p){return fract(52.982*fract(dot(p, vec2(.06711056,.00583715))));}
 ${westFunctions}
vec3 overview(){
 vec2 p=vec2((world.x+900.)/1200.,(900.-world.z)/1800.);
 vec2 a=vec2((world.x+1996.)/8192.,(3597.-world.z)/6144.);
 if((world.x>=1500.||world.z>=450.)&&world.x>=750.&&world.x<=5250.&&world.z>=-450.&&world.z<=1950.){
   vec2 q=vec2((world.x-750.)/2250.,(1950.-world.z)/2400.);
   return q.x<=1.?texture2D(port0,q).rgb:texture2D(port1,q-vec2(1.,0.)).rgb;
 }
 if(p.x<0.||p.y<0.||p.y>1.||p.x>2.)return texture2D(backdrop,clamp(a,.001,.999)).rgb;
 return p.x<=1.?texture2D(ortho0,p).rgb:texture2D(ortho1,p-vec2(1.,0.)).rgb;
}
vec3 aerial(){
  vec2 tile=(world.xz-focus)/760.+.5;
  float edge=max(abs(tile.x-.5),abs(tile.y-.5));
  if(edge>=.5)return overview();
  vec4 fine=texture2D(detailPhoto,vec2(tile.x,1.-tile.y));
  return mix(overview(),fine.rgb,fine.a*(1.-smoothstep(.395,.495,edge)));
}
// Project the surveyed routes, kerbs and drainage onto the continuous terrain.
vec3 street(vec3 ground,vec2 p,float d){
 bool river=p.x>950.;
 vec2 q=(p-(river?vec2(1040.,-162.):vec2(-900.,-858.)))/(river?.38:.66);
 vec2 edge=min(q,vec2(1999.,1899.)-q);
 float region=smoothstep(2.,70.,min(edge.x,edge.y))*(1.-smoothstep(230.,535.,d));
 if(region<=0.)return ground;
 vec2 uv=(q+vec2(river?2000.5:.5,.5))/vec2(4000.,1900.);
 vec2 dist=(128.-255.*textureLod(heightfield,vec2(uv.x,1.-uv.y),0.).gb)/16.;
 float walk=dist.y,drive=dist.x;
 vec2 paving=vec2(.773*p.x-.635*p.y,.635*p.x+.773*p.y);
 bool old=p.x<66.&&p.x> -582.&&p.y<160.&&p.y> -705.;
 vec2 axis=p-vec2(-109.,-152.);
 vec2 loge=vec2(dot(axis,vec2(.755,.656)),dot(axis,vec2(-.656,.755)));
 bool shops=loge.x> -140.&&loge.x<116.&&abs(loge.y)<8.;
 if(old){
   paving=vec2(.996*p.x+.093*p.y,-.093*p.x+.996*p.y);
   if(shops)paving=loge;
 }
 if(river)paving=vec2(.996*p.x+.084*p.y,-.084*p.x+.996*p.y);
 vec2 block=paving*vec2(1.82,3.2);
 block.x+=.5*mod(floor(block.y),2.);
 float stone=hash(floor(block))-.5;
 vec2 gap=abs(fract(block)-.5);
 float joint=smoothstep(.461,.498,max(gap.x,gap.y));
 float fade=1.-smoothstep(.33,1.24,max(fwidth(block.x),fwidth(block.y)));
 float grit=hash(floor(p*27.))-.5;
 float grain=hash(floor(p*7.))-.5;
 float mineral=sin(p.x*1.43)+cos(p.y*1.73)+sin(.85*p.x+p.y*.77);
 vec3 slab=vec3(.594,.564,.518)+.011*mineral+.045*grain+.035*grit;
 slab+=fade*(.089*stone-.124*joint);
 float drainage=abs(walk+1.43);
 if(drainage<.145&&walk<0.)slab*=.774+.103*smoothstep(.037,.076,drainage);
 if(river)slab=mix(slab,vec3(.69,.637,.565)+.055*grain,.26);
 float core=1.-smoothstep(113.,189.,length(p-vec2(34.,-29.)));
 float grass=smoothstep(.017,.09,ground.g-ground.r)*smoothstep(.004,.105,ground.g-ground.b);
 vec3 turf=vec3(.326,.408,.208)+.026*mineral+.114*grain+.101*grit;
 if(old){
   float radius=length(p-vec2(-208.,-277.));
   float square=max(1.-smoothstep(20.,28.,radius),1.-smoothstep(20.,30.,length(p-vec2(-149.,-335.))));
   float apron=1.-smoothstep(105.,121.,length((p-vec2(-390.,-318.))*vec2(.56,1.)));
   core=max(core,max(max(square,apron),1.-smoothstep(304.,352.,length((p-vec2(-233.,-247.))*vec2(1.,.68)))));
   slab+=vec3(.087,.075,.061)+.018*mineral;
   if(shops||square>.05||apron>.56||length(p-vec2(-108.,-187.))<30.){
     drive=20.;
     grass=0.;
     core=1.;
     if(shops){
       float kerb=abs(abs(loge.y)-2.88);
       if(kerb<.23)slab*=kerb<.069?.64:1.11;
     }
   }
 }
 if(river){
   vec2 uv=paving-vec2(1448.,-53.);
   float quay=1.-smoothstep(119.,181.,max(max(-uv.x*.69,uv.x),abs(uv.y)));
   float upper=1.-smoothstep(13.,35.,max(abs(uv.x)-34.,abs(uv.y)-321.));
   core=max(core,max(quay,upper));
   if(quay>.5){
     float trim=abs(mod(uv.y+2.45,4.9)-2.45);
     if(abs(uv.x+23.8)<5.8||abs(uv.x-42.)<5.3)slab*=1.14;
     if(trim<.086||abs(uv.x+23.76)<.155||abs(uv.x-42.)<.174)slab*=.853;
     if(uv.x>36.&&uv.x<48.&&abs(uv.y)>43.&&abs(uv.y)<112.&&abs(uv.y)<77.){
        if(uv.x>40.&&uv.x<45.)slab=mix(slab,turf,.83);
     }
     if(uv.x< -37.4&&uv.x> -45.2&&abs(uv.y)>6.)slab=mix(slab,vec3(.63,.423,.352),.46);
     if(uv.x>49.&&uv.x<89.&&abs(uv.y)>45.)slab+=.041;
   }
 }
 if(length(p-vec2(-193.,-205.))<43.){core=1.;grass=0.;drive=20.;}
 if(length(p-vec2(-204.,248.))<32.){core=1.;grass=0.;if(p.y>223.)drive=22.;}
 float openSpace=max(core,(1.-smoothstep(2.08,6.83,min(drive,walk))));
 
 vec3 finish=mix(slab*.975,turf,grass*smoothstep(.5,3.,walk));
 vec3 result=mix(ground,finish,max(openSpace*.94,core*.99));
 if(drive<.22){
   vec3 asphalt=vec3(.328,.331,.329)+.054*grain+.077*grit+.007*mineral;
   float gutter=1.-smoothstep(.16,.26,abs(drive+.17));
   asphalt*=1.-gutter*.23;
   float kerb=1.-smoothstep(.056,.132,abs(drive-.026));
   asphalt=mix(asphalt,vec3(.765,.72,.669),kerb);
   if(abs(drive+.31)<.042&&drive<-.15)asphalt*=.68;
   result=mix(result,asphalt,1.-smoothstep(.133,.195,drive));
 }
 ${squareStone}
 return mix(ground,result,region);
}

float shade(vec3 n){
 float limit=max(abs(sunPos.x-.5),abs(sunPos.y-.5));
 if(stepSize==0.||limit>.5)return 1.;
 float sum=0.;
 float bias=.000055+stepSize*.55*range/1300.*min(3.,1./max(.1,abs(dot(n,sun))));
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
   vec2 st=sunPos.xy+vec2(float(i),float(j))*stepSize;
   sum+=step(sunPos.z-bias,texture2D(depthMap,st).r);
 }
 return mix(sum/9.,1.,smoothstep(.41,.5,limit));
}
vec3 repeatTile(sampler2D tex,vec2 uv,vec2 offset,vec2 size){
 return textureGrad(tex,offset+size*(.006+.988*fract(uv)),dFdx(uv)*size,dFdy(uv)*size).rgb;
}
void main(){
 vec3 dx=dFdx(world),dy=dFdy(world);
 vec3 n=normalize(cross(dx,dy));
 vec3 view=cameraPosition-world;
 float d=length(view);
 view/=d;
 float k=floor(paint.w+.5);
 vec3 c=paint.rgb/255.;
 float levels=0.;
 if(k>=42.&&k<246.&&(mod(k-42.,12.)<8.||mod(k-42.,12.)==11.)){
   levels=1.+floor((k-42.)/12.);
   k=10.+mod(k-42.,12.);
 }
 // Continue the Comédie grid over the structure up to the last full
 // transverse band. The material boundary is independent of the DEM.
 vec2 plaza=world.xz-vec2(24.,-19.1);
 float endCut=dot(plaza,vec2(.773,-.635))-155.4;
 float apronCut=max(endCut,dot(plaza,vec2(.635,.773))-11.38);
 float mallU=dot(world.xz-vec2(363.53,-55.3),vec2(.981433,.191804));
 if(k==6.&&mallU< -188.&&(apronCut<.34||dot(plaza,vec2(.635,.773))< -18.)) k=246.;
 float ao=1.;
 vec3 lightAdd=vec3(0.);
 if(reflectPass>.5&&(world.y<mirrorY+.01||k==31.))discard;
 ${rotondeDetails}
 ${squareCuts}
 ${rampCut}
 ${sarrailCut}
 ${fabreMaterials}
 ${midiMaterials}
 ${boulevardMaterials}
 if(k==218.||k==219.){
   vec4 mosaic=texture2D(marks,vec2(coord.x,(coord.y+1.)/6.));
   if(mosaic.a<.39)discard;
   c*=mosaic.rgb;
   if(k==218.)lightAdd+=c*(.14+night*.48);
 }
 ${sarrailMaterials}
 ${sullyMaterials}
 if(k==8.&&!sarrail){
    vec2 p=fract(coord);
    float x=abs(p.x-.5),y=abs(p.y-.5);
    float circle=abs(length((p-.5)*vec2(.64,1.))-.19);
    if(x<.445&&y<.433&&abs(x-.247)>.028&&circle>.025&&y>.026)discard;
    c*=.75+.29*smoothstep(.42,.49,x);
 }
 if(k==3.){
   vec3 leaf=texture2D(trees,coord).rgb;
   if(min(leaf.r,leaf.b)>.54||leaf.r>leaf.g*1.18)discard;
   c*=leaf*vec3(.86,.85,.96);
   n=vec3(0.,1.,0.);
   ao=.77+.23*fract(coord.y*2.);
 }
 float opacity=k==230. ? .53+.32*pow(1.-abs(dot(n,view)),2.) : 1.;
 if(k==32.){
   float grain=hash(gl_FragCoord.xy+floor(world.xz*30.));
   opacity=(.082+.21*grain)*(1.-smoothstep(.77,1.,coord.y));
   if(coord.x>0.)opacity*=.32+.67*sin(3.14159*coord.x);
   if(reflectPass>0.)opacity*=.44;
 }
 if(k==41.&&texture2D(marks,vec2(coord.x, (1.+2.*coord.y)/3.)).a<.38)discard;
 #ifdef SHADOW_ONLY
 gl_FragColor=vec4(1.);return;
 #endif
 if(k==255.){
   vec2 t=vec2(world.y*.752,world.x+world.z);
   c*=.79+.28*hash(floor(t*8.+sin(t.yx*42.)))+.22*hash(floor(t*3.));
 }else if(k==6.){
   vec2 a=world.xz-vec2(363.53,-55.3);
   vec2 t=vec2(dot(a,vec2(.981433,.191804)),dot(a,vec2(-.191804,.981433)));

   float crossfall=t.y+15.-14.*smoothstep(-193.,-137.,t.x);
   vec2 q=t*vec2(1.38,2.15);
   q.x+=mod(floor(q.y),2.)*.5;
   vec2 gap=abs(fract(q)-.5);
   float line=smoothstep(.462,.494,max(gap.x,gap.y))*(1.-smoothstep(23.,78.,d));
   float granite=hash(floor(q))-.5;
   float grain=(hash(floor(t*33.))-.5)*(1.-smoothstep(20.,82.,d));
   vec3 stone=vec3(.665,.643,.602)+granite*.052-.091*line;
   if(world.y<34.){
     stone=vec3(.718,.665,.582)+granite*.076-.074*line;
     if(abs(mod(t.x,4.1)-2.)<.11)stone*=.85;
     if(t.x> -70.&&t.x< -40.&&t.y>4.){
       vec2 pat=abs(mod(t-vec2(-49.25,9.8)+vec2(2.36,2.61),vec2(4.72,5.22))-vec2(2.36,2.61));
       if(pat.x>2.08||pat.y>2.34)stone*=vec3(.68,.6,.59);
       stone+=.042*sin(t.x*4.3+sin(t.y*5.1));
     }
   }else{
     vec3 pink=vec3(.652,.497,.464)+.018*sin(t.y*1.2)
          +.032*(hash(floor(t*.31))-.5)-.019*smoothstep(.481,.498,gap.x);
     float band=abs(crossfall+1.18);
     if(band<.49)stone+=.094;
     if(band<.06||abs(band-.56)<.043)stone*=.78;
     if(t.y< -6.||t.y>7.)pink=mix(pink,stone,.35);
     stone=mix(stone,pink,smoothstep(-147.,-123.,t.x));
     float joint=abs(mod(t.x+1.7,7.89)-3.945);
     stone*=1.-.238*(1.-smoothstep(.012,.039+fwidth(t.x)*.53,joint))/(1.+fwidth(t.x)*7.);
     if(t.x< -199.)stone=mix(stone,vec3(.74,.696,.641)+granite*.068-line*.102,smoothstep(199.,233.,-t.x));
     if(t.x> -197.&&t.x< -7.&&abs(crossfall-1.41)<.18)
       stone=vec3(.793,.754,.676)+.081*sin(crossfall*109.)*(1.-smoothstep(8.,39.,d));
     if(t.x> -30.&&t.y< -3.27&&world.y<35.3)stone=vec3(.747,.7,.625)+granite*.063-line*.091;
     if(t.x> -21.&&t.y<2.55)stone=mix(stone,vec3(.793,.734,.636)+granite*.059-line*.078,smoothstep(-21.,-13.,t.x));
   }
   c=stone+grain*.072;
 }else if(k==170.||k==171.){
   // Keep the reflection continuous across the sash. The long panes of
   // the shops face the tree-lined tram stop rather than the sky.
   bool shop=k==171.;
   vec3 r=reflect(-view,n);
   float seed=hash(floor(paint.rb));
   float angle=dot(r.xz,vec2(n.z,-n.x));
   float u=angle*10.+.017*sin(coord.x*31.+seed*9.);
   vec2 opposite=vec2(u+coord.x*.17,r.y*6.5+.023*cos(19.*coord.y));
   vec2 window=abs(fract(opposite)-.5);
   float shadow=(1.-smoothstep(.153,.19,window.x))*(1.-smoothstep(.265,.34,window.y));
   float roof=.19+.077*sin(floor(u*.184)*17.8)+.033*cos(u);
   float sky=smoothstep(roof-.021,roof+.026,r.y);
   vec3 houses=mix(vec3(.544,.50,.446)-vec3(.212,.179,.123)*shadow,vec3(.56,.696,.839),sky);
   float fold=sin(82.*coord.x+sin(7.*coord.y));
   vec3 inside=vec3(.193,.202,.211)+seed*.154+.039*fold;
   float side=min(coord.x,1.-coord.x);
   float edge=1.-smoothstep(.045,.147,side-.064*seed+.052*sin(4.2*coord.y));
   inside+=vec3(.26,.236,.194)*edge*(.86+fold*.25);
   float lit=step(.66,seed);
   if(shop){
     vec2 shelf=fract(coord*vec2(12.,5.));
     float detail=hash(floor(coord*vec2(12.,5.)));
     inside=vec3(.245,.222,.205)+.139*detail-.092*step(.92,shelf.y);
     inside+=vec3(.124,.101,.079)*step(.59,detail)*smoothstep(.06,.19,shelf.x);
     float canopy=sin(13.*r.x+2.*r.y)*.07+.078*hash(floor(r.xy*64.));
     houses=mix(vec3(.234,.319,.232)+canopy,houses,smoothstep(.082,.18,r.y+canopy));
     lit=.73;
   }
   float edgeLight=smoothstep(.01,.122,side)*smoothstep(.015,.157,1.-coord.y);
   c=mix(inside,houses,.445+.29*pow(1.-abs(dot(n,view)),2.))*(.74+.26*edgeLight);
   lightAdd+=lit*vec3(.92,.695,.432)*(.036+.775*night)*(.37+.54*edgeLight);
 }else if(k==206.){
   // Small, staggered slate courses on the two mansards along the tram.
   vec2 tile=coord*vec2(4.23,6.4);
   tile.x+=.5*mod(floor(tile.y),2.);
   vec2 edge=abs(fract(tile)-.5);
   float fade=1.-smoothstep(.17,.86,fwidth(tile.y));
   c*=1.+fade*(.167*(hash(floor(tile))-.5)-.245*smoothstep(.423,.49,max(edge.x,edge.y)));
   c+=vec3(.045,.059,.076)*max(0.,reflect(-view,n).y);
 }else if(k==249.||k==207.){
   vec2 pitch=abs(n.y)>.999?vec2(.99568,.09287):normalize(n.xz+vec2(.00001));
   vec2 tile=vec2(dot(world.xz,vec2(pitch.y,-pitch.x))*5.1,dot(world.xz,pitch)*2.72);
   float aa=1.-smoothstep(.28,.85,fwidth(tile.x));
   c*=1.+aa*(.062*cos(6.283*tile.x)-.082*smoothstep(.88,.995,fract(tile.y)));
   if(k==207.||(world.x>5.&&world.x<21.&&world.z>51.&&world.z<83.)||(world.x>34.&&world.x<246.&&world.z> -59.&&world.z<279.)||(world.x>113.&&world.x<330.&&world.z< -85.&&world.z> -211.)||(world.x> -280.&&world.x< -135.&&world.z> -406.&&world.z< -232.)){
     float clay=hash(floor(tile));
     float patina=hash(floor(world.xz*.83));
     float row=abs(fract(tile.x)-.5);
     c*=.937+.077*(patina-.5)+.119*(clay-.5);
     c*=1.+aa*(.108*cos(6.283*(tile.x-.24))-.113*smoothstep(.398,.49,row));
     c.g+=.038*(clay-.5);
   }
 }else if(k>=250.&&k<=254.){
   vec2 a=world.xz-vec2(-551.52,-308.91);
   vec2 st=vec2(dot(a,vec2(-.99568,-.09287)),dot(a,vec2(-.09287,.99568)));
   float wear=hash(floor(st*7.))-.5;
   if(k==250.){
     vec2 q=st*vec2(1.9,2.95);
     if(abs(n.y)<.65)q=vec2((abs(n.x)>.7?st.y:st.x)*.94,world.y*2.1);
     if(abs(world.x+268.46)<11.82&&world.z> -60.&&world.z< -19.&&abs(n.y)<.65){
       vec2 face=vec2(abs(n.x)>.7?world.z:world.x,world.y);
       q=face*vec2(1.34,2.85);
       float joints=min(abs(world.y-47.32),abs(world.y-57.28));
       float deposit=exp(-max(0.,joints-.22)*2.25);
       float runs=.51+.32*cos(4.5*face.x)+.154*sin(13.1*face.x+floor(q.y)*.26);
       c*=1.-.24*deposit*runs-.13*max(0.,1.-abs(world.y-36.9)*.48);
       c*=(1.+.137*(hash(floor(face*43.))-.5)+.062*(hash(floor(face*6.34))-.5));
     }
     q.x+=mod(floor(q.y),2.)*.5;
     vec2 border=abs(fract(q)-.5);
     float line=smoothstep(.457,.498,max(border.x,border.y));
     c*=.94+.11*hash(floor(q))-(sarrail?.085:.18)*line*(1.-smoothstep(.26,1.,fwidth(q.x)))+.024*wear;
     if(world.x>0.&&world.x<117.&&world.z< -321.&&world.z> -407.&&abs(n.y)<.67){
       vec2 wall=vec2(dot(world.xz,vec2(n.z,-n.x)),world.y);
       vec2 block=floor(wall*vec2(1.54,2.91));
       float patina=.13*hash(floor(wall*41.))+.058*hash(floor(wall*9.))+.074*hash(block);
       c*=.861+patina+.021*sin(7.*wall.x+cos(wall.y*.85));
       c*=1.-.153*exp(-abs(world.y-37.6)*1.64);
     }
     if(abs(n.y)<.67&&d<145.&&((world.x>34.&&world.x<246.&&world.z> -59.&&world.z<279.)||(world.x< -10.&&world.x> -95.&&world.z>7.&&world.z<112.)||(world.x< -163.&&world.x> -551.&&world.z< -309.&&world.z> -606.))){
       vec2 uv=vec2(dot(world.xz,vec2(n.z,-n.x)),world.y);
       float grain=hash(floor(uv*55.))-.5;
       float patina=hash(floor(uv*4.1))-.5;
       c*=.994+(.145*grain+.068*patina+.026*sin(uv.x*4.+cos(uv.y)))*(1.-smoothstep(40.,145.,d));
     }
   }else if(k==251.){
     c*=.952+.073*hash(floor(st*39.))+.049*wear;
     if(world.x< -660.&&world.x> -785.&&world.z> -505.&&world.z< -411.){
       vec2 paving=vec2(st.x,st.y)*vec2(.829,1.327);
       vec2 seam=abs(fract(paving)-.5);
       float fade=1.-smoothstep(.045,.62,fwidth(paving.x)+fwidth(paving.y));
       c*=.958+.083*hash(floor(paving))-.19*fade*smoothstep(.472,.5,max(seam.x,seam.y));
     }
   if(abs(st.y)>30.&&abs(st.y)<52.&&st.x>61.&&st.x<215.){
     float spots=sin(st.x*2.8+cos(3.*st.y))+cos(st.y*1.6+sin(2.*st.x));
     lightAdd+=vec3(.13,.116,.079)*smoothstep(.89,1.65,spots+.45*wear)*(1.-night);
   }
   }else if(k==252.){
     c*=.963+.105*hash(floor(st*28.))+.043*wear;
     if(st.x<31.)c*=1.-.089*exp(-pow(abs(abs(st.y)-.94)*3.,2.));
   }else if(k==253.){
     c*=.89+.12*hash(floor(st*29.))+.12*hash(floor(st*3.));
   }else{
     vec2 p=abs(n.y)>.65?st:vec2(abs(n.x)>.65?st.y:st.x,world.y);
     vec3 foliage=texture2D(trees,vec2(.25,.31)+.103*vec2(sin(p.x*1.1+.35*sin(p.y*2.)),cos(p.y*1.33+sin(p.x*.66)))).rgb;
     c*=.63+.74*foliage.g+.48*(hash(floor(p*11.))-.5)+.176*(hash(floor(p*2.91))-.5);
     if(world.z< -460.&&world.x< -500.){
       float speckle=hash(floor(p*29.7)+floor(p*5.22));
       c*=.919+.22*speckle;
     }else c*=.7+.3*smoothstep(54.,65.,world.y);
   }
 }else if(k==248.){
   vec2 edge=abs(coord-.5);
   float blade=fract(coord.y*26.);
   float inset=(1.-smoothstep(.36,.39,edge.x))*(1.-smoothstep(.436,.462,edge.y));
   c*=1.+inset*(.318*blade-.284)*(1.-smoothstep(.016,.055,fwidth(coord.y)));
   if(abs(edge.y-.39)<.019||edge.y<.017)c*=.79;
 }else if(k==247.){
   // Standing seam metal. Each pitch is projected independently so the ribs
   // run down its own slope, including the hips of the high stage house.
   vec2 sheet=coord*vec2(1.73,.352);
   float edge=abs(fract(sheet.x)-.5);
   float aa=1.-smoothstep(.22,1.1,fwidth(sheet.x));
   float seam=(.26*smoothstep(.429,.475,edge)-.49*smoothstep(.476,.499,edge))*aa;
   vec3 refl=reflect(-view,n);
   if(world.x> -214.&&world.x< -195.&&world.z< -306.&&world.z> -321.&&world.y>66.3){
     // The clock roof has individually modelled ribs. A second array of
     // procedural seams would cross them on all four tapered faces.
     c*=1.+.047*(hash(floor(world.xz*14.))-.5)+.018*sin(world.y*3.15);
   }else if(world.x>165.&&world.x<300.&&world.z< -445.){
     vec2 axis=world.xz-vec2(188.55,-457.02);
     vec2 slab=vec2(dot(axis,vec2(.98862,.15043)),dot(axis,vec2(-.15043,.98862)))/1.12;
     float joint=smoothstep(.469,.498,max(abs(fract(slab.x)-.5),abs(fract(slab.y)-.5)));
     c*=1.+.09*(hash(floor(slab))-.5)-.156*joint;
   }else c*=1.+seam+.092*(hash(floor(sheet))-.5)+.036*sin(sheet.x*5.5);
   c+=vec3(.059,.076,.104)*max(.0,refl.y);
   if(world.x> -195.||world.x< -214.||world.y<66.)c*=1.-.13*aa*step(.981,fract(sheet.y));
 }else if(k==246.||k==1.||k==2.){
    c=aerial();
    if(k==1.){
      if(abs(n.y)<.25)c=mix(c,vec3(.34,.365,.39),.55);
      c=mix(c,vec3(0.74,0.49,0.36),.092*smoothstep(.0,.12,c.r-c.b));
      c*=vec3(.954,.907,.868);
      if(world.x>540.&&world.x<1380.&&world.z>-142.&&world.z<176.){
        float fascia=1.-smoothstep(.49,.79,n.y);
        c=mix(c,vec3(.843,.796,.719)*(.945+.033*sin(world.y*15.)),fascia);
      }
      vec2 tile=abs(n.x)>abs(n.z)?world.zx:world.xz;
      if(c.r>c.b+.055&&world.x<260.){
       c=mix(c,vec3(.755,.502,.374),.38);
      }
      if(world.x<74.&&world.x> -586.&&world.z> -722.&&world.z<206.&&c.r>c.b+.052){
        vec2 clay=tile*vec2(5.39,3.22);
        float terracotta=.062*cos(6.283*clay.x)-.14*step(.933,fract(clay.y));
        float relief=terracotta*(1.-smoothstep(.23,.93,fwidth(clay.x)));
        c=mix(c,vec3(.729,.498,.373)+.081*(hash(floor(clay))-.5),.24)*(1.+relief);
      }
      vec3 grain=repeatTile(surfaces,tile/5.,vec2(0.,.5),vec2(.5));
      c*=mix(vec3(1.),.66+grain*.81,.72*(1.-smoothstep(70.,240.,d))*smoothstep(.02,.14,c.r-c.b));
    }else{
      c=street(c,world.xz,d);
      vec2 p=world.xz-vec2(24.,-19.1);
      vec2 r=vec2(dot(p,vec2(.773,-.635)),dot(p,vec2(.635,.773)));
      float width=smoothstep(-59.,-48.,r.x)*(1.-smoothstep(159.,177.,r.x));
      if(world.x>1200.&&world.x<1350.){
        vec2 q=world.xz-vec2(1340.,56.);
        vec2 v=vec2(dot(q,vec2(.997,.083)),dot(q,vec2(-.083,.997)));
        if(length(q)<100.&&length(q)>28.&&v.x< -9.&&abs(v.y)>5.&&abs(v.y)>.29*abs(v.x)){
          c=mix(c,vec3(.43,.535,.265)+.025*cos(v.x*.6),.94);
        }else if(v.x<0.&&v.x> -97.&&abs(v.y)<5.2){
          vec2 p=v*vec2(1.96,2.76);
          float joint=smoothstep(.455,.493,max(abs(fract(p.x)-.5),abs(fract(p.y)-.5)));
          c=vec3(.695,.626,.545)+.047*hash(floor(p))-.09*joint*(1.-smoothstep(31.,84.,d));
          if(abs(v.y)>4.63||fract(v.x/6.)<.042)c*=.799;
        }
      }
      // Ground treatment follows the former moat, the raised Triangle deck
      // and Bofill's separate 4.8 degree axis east of the shopping centre.
      vec2 a=world.xz-vec2(681.6,2.55);
      vec2 e=vec2(dot(a,vec2(.99647,.08394)),dot(a,vec2(-.08394,.99647)));
      vec2 mall=world.xz-vec2(363.53,-55.3);
      vec2 m=vec2(dot(mall,vec2(.98143,.1918)),dot(mall,vec2(-.1918,.98143)));
      vec2 t=e-vec2(315.7,-.86);
      float lib=length(vec2(e.x+102.,e.y)*vec2(1.,.88));
      float inner=length(e);
      float dth=length(t);
      bool garden=e.x>73.&&e.x<253.&&abs(e.y)<18.8;
      bool plaza=inner<52.3||dth<39.||lib<34.||(e.x>=-105.&&e.x<425.&&abs(e.y)<9.8);
      float triTop=-7.-max(0.,m.x+29.)*.63+min(0.,m.x+29.)*.28;
      bool triangle=m.x<4.&&m.x> -127.&&m.y<16.&&m.y>triTop;
      if(plaza||garden||triangle){
        vec2 uv=triangle?m:e;
        vec2 q=uv*vec2(1.84,2.36);
        q.x+=.5*mod(floor(q.y),2.);
        float line=max(abs(fract(q.x)-.5),abs(fract(q.y)-.5));
        float seam=smoothstep(.461,.498,line)*(1.-smoothstep(30.,104.,d));
        vec3 paving=vec3(.743,.671,.571)+.069*(hash(floor(q))-.5)-seam*.133;
        if(triangle){
           paving=mix(vec3(.711,.648,.58),vec3(.546,.402,.39),step(4.18,uv.y))-.105*seam+.038*hash(floor(q));
           if(uv.x< -25.)paving+=.102*step(.5,fract((uv.x-uv.y)/8.))+.082*smoothstep(25.,70.,-uv.x);
           if(abs(uv.y-4.18)<.35||abs(mod(uv.x+1.,7.)-3.5)<.16)paving*=1.13;
        }else{
           vec2 pat=abs(fract(e/6.)-.5);
           if(pat.x>.463||pat.y>.463)paving*=.86;
           if(inner<30.&&abs(e.y)<28.){
             float m=max(abs(e.x),abs(e.y));
             if(abs(m-7.6)<.25||abs(m-11.2)<.14||abs(m-16.2)<.28)paving=vec3(.487,.358,.293);
             if(m>16.8&&m<23.9)paving*=vec3(.858,.85,.844);
             if(m<6.27){
               float edge=max(abs(fract(e.x/1.23+.5)-.5),abs(fract(e.y/1.23+.5)-.5));
               paving=vec3(.345,.327,.303)+.062*hash(floor(e/1.23+.5));
               if(edge>.477)paving*=.61;
               lightAdd+=vec3(.109,.151,.154)*pow(1.-abs(view.y),1.6);
             }
             if(abs(m-6.23)<.095)paving=vec3(.281,.244,.205);
           }
           if(dth<24.){
             if(abs(dth-11.18)<.2||abs(dth-16.04)<.22)paving*=.61;
           }
           if(garden){
             float lawn=abs(e.y);
             if(lawn>4.8&&lawn<12.62&&abs(mod(e.x+1.,42.)-21.)>1.16)
              paving=vec3(.322,.424,.215)+.047*sin(e.x*1.24)+.087*hash(floor(e*17.));
             if(abs(lawn-4.8)<.15||abs(lawn-12.62)<.18)paving*=.72;
           }
        }
        float edge=triangle?min(m.x+127.,min(16.-m.y,m.y-triTop)):max(max(52.3-inner,39.-dth),max(34.-lib,max(garden?18.8-abs(e.y):-1.,9.8-abs(e.y))));
        c=mix(c,paving,smoothstep(.0,3.5,edge));
      }
      ${antigonePaving}
      // Keep the last courses intact where all three paving patterns meet.
      bool squareEnd=r.x>85.&&r.x<155.74&&r.y> -22.82&&r.y<11.38;
      if(width>0.&&abs(r.y)<54.){
        vec2 v=r*vec2(1.55,2.22);
        float fac=squareEnd?1.:width*smoothstep(-36.,-21.5,r.y)*(1.-smoothstep(30.,45.,r.y));
        vec2 st=abs(fract(v)-.5);
        float grout=smoothstep(.462,.492,max(st.x,st.y))*(1.-smoothstep(37.,115.,d));
        float pattern=hash(floor(v))-.5;
        float grain=hash(floor(r*43.))-.5;
        vec3 pav=vec3(.533,.535,.533)+.111*pattern-.105*grout;
        vec2 block=abs(mod(r+vec2(4.2,3.82),7.6)-3.8);
        float edge=max(block.x,block.y);
        if(edge>3.54)pav=vec3(.722,.722,.697)+.046*pattern-.068*grout;
        if(edge>3.42&&edge<3.54)pav=vec3(.426,.423,.41);
        if(abs(r.y+15.02)<.34||abs(r.y-11.38)<.34&&r.x>93.||abs(r.y-13.75)<.34&&r.x<=93.)pav=vec3(.858,.836,.762)-.08*grout;
        // The Place de l'Œuf tapers toward the Esplanade.
        float a=clamp((r.x+12.2)/56.5,0.,1.);
        float o=(length(vec2((r.x-16.05)/28.25,r.y/(13.61-6.18*a)))-1.)*12.;
        if(o<0.)pav=vec3(.785,.674,.555)+.088*pattern-.081*grout;
        if(abs(o)<.166)pav=vec3(.407,.37,.339);
        if(abs(o+.312)<.071||abs(o-.286)<.069)pav=vec3(.87,.819,.73);
        pav+=grain*.044+.012*sin(r.x*3.1+sin(r.y*2.7))+.019*(hash(floor(r*7.))-.5);
        c=mix(c,pav,fac);
      }
      if(apronCut>.34&&m.x> -237.&&m.x< -126.&&m.y> -53.&&m.y<43.){
        vec2 q=m*vec2(1.38,2.15);
        q.x+=mod(floor(q.y),2.)*.5;
        vec2 gap=abs(fract(q)-.5);
        float line=smoothstep(.462,.494,max(gap.x,gap.y))*(1.-smoothstep(23.,78.,d));
        vec3 walk=vec3(.672,.642,.588)+.073*(hash(floor(q))-.5)-.11*line;
        float apron=min(min(m.x+237.,-126.-m.x),min(m.y+53.,43.-m.y));
        float path=1.-smoothstep(1.3,5.7,abs(m.y+.3-(m.x+177.)*.405));
        if(world.y<32.9)walk*=.92-.18*path;
        c=mix(c,walk,.973*smoothstep(.0,8.,apron));
      }
      vec2 alley=world.xz-vec2(129.22,-146.);
      vec2 es=vec2(dot(alley,vec2(.98862,.15043)),dot(alley,vec2(-.15043,.98862)));
      if(es.y<34.&&es.y> -390.&&abs(es.x)<33.){
         vec2 p=es*vec2(1.65,2.05);
         float seam=max(abs(fract(p.x)-.5),abs(fract(p.y)-.5));
         vec3 tile=vec3(.679,.636,.571)+.058*hash(floor(p))-.117*smoothstep(.453,.499,seam)*(1.-smoothstep(25.,101.,d));
         float u=abs(es.x);
         float row=abs(mod(es.y+4.,8.)-4.);
         float forecourt=smoothstep(279.,305.,-es.y);
         float parterre=smoothstep(1.2,1.51,row)*(1.-smoothstep(2.42,2.63,abs(u-11.24)));
         if(es.y< -13.&&es.y> -307.){
           tile=mix(tile,vec3(.372,.445,.241)+.091*hash(floor(p*7.)),parterre);
           if(abs(u-8.5)<.14||abs(u-14.02)<.14||abs(u-1.04)<.12)tile*=.72;
           if(u>15.)tile+=.059;
         }
         if(forecourt>0.){
            if(abs(mod(es.y,5.)-2.5)<.17||abs(mod(es.x,5.)-2.5)<.17)tile-=.043;
            tile+=vec3(.084,.088,.101)*forecourt;
         }
         float wet=min(max(abs(es.x)-9.25,abs(es.y)-2.28),max(abs(es.x)-.81,abs(es.y+106.9)-105.1));
         float reflection=1.-smoothstep(-.022,.52,wet+.162*sin(es.x*2.)+.11*sin(es.y*7.));
         tile=mix(tile,tile*vec3(.433,.491,.561),reflection);
         float fade=smoothstep(-387.,-371.,es.y)*(1.-smoothstep(15.,33.,es.y))*(1.-smoothstep(20.+6.*forecourt,27.+5.*forecourt,u));
         if(!squareEnd)c=mix(c,tile,fade);
         lightAdd+=vec3(.15,.20,.238)*reflection*pow(1.-abs(view.y),1.6);
      }
      // Forecourts have their own stone courses. The plaza inlay stops
      // before the doorway of the former officers’ mess.
      vec2 ot=world.xz-vec2(169.27,-127.15);
      vec2 photo=world.xz-vec2(220.965,-218.16);
      vec2 jf=world.xz-vec2(378.16,-357.162);
      vec2 court=world.xz-vec2(376.55,-253.3);
      ${magueloneGround}
      ${stationGround}
      if(k==2.&&length(ot)<56.){
         vec2 t=vec2(dot(ot,vec2(.9866,.1633)),dot(ot,vec2(-.1633,.9866)));
         float w=min(min(t.x+15.,35.-t.x),min(7.5-t.y,t.y+34.));
         vec2 a=t*vec2(1.61,2.14);
         a.x+=.5*mod(floor(a.y),2.);
         vec3 tile=vec3(.72,.682,.624)+.071*(hash(floor(a))-.5)-.089*smoothstep(.459,.493,max(abs(fract(a.x)-.5),abs(fract(a.y)-.5)));
         c=mix(c,tile,smoothstep(0.,4.,w));
      }
      if(k==2.&&length(photo)<37.){
         vec2 t=vec2(dot(photo,vec2(.98862,.15043)),dot(photo,vec2(-.15043,.98862)));
         vec2 a=t*vec2(1.28,1.74);
         vec3 tile=vec3(.723,.676,.609)+.056*(hash(floor(a))-.5)-.092*smoothstep(.449,.495,max(abs(fract(a.x)-.5),abs(fract(a.y)-.5)));
         if(abs(mod(t.y+.17,6.32)-3.16)<.134||abs(mod(t.x+2.,6.)-3.)<.106)tile*=.837;
         c=mix(c,tile,smoothstep(0.,4.,min(min(7.-t.x,t.x+27.),17.1-abs(t.y))));
      }
      ${joffreGround}
      ${civicGround}
      ${pertuisanesPaving}
      ${guesclinPaving}
      if(k==2.&&length(court)<22.){
        vec2 a=court*1.3;
        c=vec3(.72,.675,.597)+.083*(hash(floor(a))-.5)-.092*smoothstep(.453,.49,max(abs(fract(a.x)-.5),abs(fract(a.y)-.5)));
        if(abs(length(court)-18.7)<.24)c*=.72;
      }
      if(k==246.&&m.x< -188.&&r.x>92.&&r.y> -22.82&&apronCut> -1.25&&apronCut<.36){
         vec2 v=r*vec2(1.55,2.22);
         float st=max(abs(fract(v.x)-.5),abs(fract(v.y)-.5));
         float joint=smoothstep(.462,.492,st)*(1.-smoothstep(37.,115.,d));
         vec3 paver=vec3(.533,.535,.533)+.111*(hash(floor(v))-.5)-.105*joint;
         if(abs(mod(r.x+4.2,7.6)-3.8)>3.54)paver=vec3(.722,.722,.697)-.068*joint;
         c=mix(c,paver,smoothstep(-1.25,-.49,apronCut));
      }
      ${sarrailPaving}
      ${verdunPaving}
      ${fochPaving}
      ${squareBabote}
      ${operaStone}
      ${hugoJunction}
      ${institutions}
    }
 }else if(k>=10.&&k<22.){
    vec3 tex;
    float v=clamp(coord.y,.001,.999);
    if(levels>0.){
      float row=min(v*levels,levels-.001);
      float layer=0.;
      float total=k==21.?6.:4.;
      if(row>=1.)layer=row>=levels-1.?total-1.:1.+mod(floor(row)-1.,total-2.);
      v=(layer+clamp(fract(row),.012,.988))/total;
    }
    if(k<18.)tex=repeatTile(ecusson,vec2(coord.x,v),vec2(mod(k-10.,4.)*.25,k<14.?.5:0.),vec2(.25,.5));
    else tex=repeatTile(boulevard,vec2(coord.x,v),vec2(mod(k,2.)*.5,k<20.?.5:0.),vec2(.5));
    c*=tex;
    ao=.75+.25*smoothstep(.0,.65,coord.y);
    float glass=(1.-smoothstep(.28,.49,tex.r))*(.85+.15*view.y);
    c+=glass*vec3(.028,.055,.079);
    lightAdd+=night*glass*vec3(.65,.39,.145)*step(.62,hash(floor(vec2(coord.x*5.,coord.y*4.))+floor(n.xz*271.)));
 }else if(k==22.){
   vec3 pixel=texture2D(opera,coord).rgb;
   float gray=dot(pixel,vec3(.30,.59,.11));
   c=mix(pixel,vec3(gray),.34)*vec3(1.056,1.048,1.086)+vec3(.083,.072,.064);
   if(world.z< -318.&&world.z> -410.&&world.x>65.&&world.x<120.){
     if(coord.x>.6046&&coord.x<.8364&&coord.y<.048&&min(pixel.r,min(pixel.b,pixel.g))>.77)c=vec3(.737,.682,.57);
     else if(pixel.g>pixel.r*1.09&&pixel.b<pixel.g*.86)c=pixel*1.22+vec3(.018,.031,.009);
     else c=mix(c,pixel*vec3(1.18,1.147,1.116),.54);
   }
   lightAdd+=c*(.064+.21*night);
 }
 else if(k==23.){
   vec2 mark=coord;
   // Both faces of the Du Guesclin shelter sign are visible from the new gallery.
   if(world.x>311.&&world.x<351.&&world.z>86.&&world.z<158.&&mark.x>.5&&dFdx(mark.x)<0.)mark.x=1.5-mark.x;
   c=texture2D(marks,mark*vec2(.5,1./3.)+vec2(0.,2./3.)).rgb;
 }
 ${civic}
 else if(k==50.){
   float u=dot(world.xz,vec2(-.694,.72));
   float v=world.y-34.67;
   float grid=abs(fract(v/3.045)-.5);
   float band=abs(fract(u/4.25)-.5);
   vec3 deck=mix(vec3(.146,.162,.173),vec3(.503,.486,.455),smoothstep(.411,.48,max(grid,band-.02)));
   vec2 module=vec2(u/.27,v/.134);
   module.x+=.5*mod(floor(module.y),2.);
   vec2 edge=abs(fract(module)-.5);
   float opacity=1.-smoothstep(.35,.49,max(edge.x,edge.y));
   float terracotta=.58+.17*sin(u*.312+v*.286)+.1*cos(v*.8);
   float screen=step(hash(floor(module)),terracotta)*opacity;
   c=mix(deck,c*(.87+.22*hash(floor(module)+1.)),mix(screen,.733*terracotta,smoothstep(38.,115.,d)));
   if(world.y<34.63)c=mix(deck,vec3(.215,.289,.32),.27);
 }
 else if(k==51.){
   float u=dot(world.xz,vec2(.72,.694));
   c*=.942+.038*hash(floor(world.xz*16.));
   if(world.y>52.95&&world.y<53.12)c*=1.-.104*smoothstep(.475,.496,abs(fract(u/2.5)-.5));
 }
 else if(k==41.){
   if(texture2D(marks,vec2(coord.x, (1.+2.*coord.y)/3.)).a<.39)discard;
   lightAdd+=c*(.24+night*.52);
 }
 ${wetStone}
 ${rempartStone}
 ${guesclinWalls}
 else if(k==25.){
  vec2 p=vec2(world.x+world.z,world.y);
  if(abs(n.y)<.6)p.x=abs(n.x)>.65?world.z:world.x;
  if((world.x>147.&&world.x<540.&&world.z< -116.)||(world.x>383.&&world.x<583.&&world.z< -56.&&world.z> -234.)||
     (world.x>545.&&world.x<929.&&world.z> -245.&&world.z<112.)){
     bool granite=world.z< -442.&&world.x<300.;
     float h=granite?1.12:.413;
     float row=floor((world.y-40.25)/h);
     float v=abs(fract((world.y-40.25)/h+.5)-.5)*h;
     float u=abs(fract(p.x/(h*1.87)+.5*mod(row,2.))-.5)*h;
     float line=1.-smoothstep(.007,.025+.37*fwidth(world.y),v);
     float joint=1.-smoothstep(.002,.019+.18*fwidth(p.x),u);
     float chip=hash(floor(p*64.))-.5;
     c*=1.+.052*(hash(floor(p/vec2(1.87*h,h)))-.5)+.128*chip*(1.-smoothstep(23.,75.,d));
     c*=1.-(granite?.45:.14)*line/(1.+.006*d)-.14*joint/(1.+.025*d);
     if(granite)lightAdd+=vec3(.038,.04,.049)*pow(1.-abs(dot(view,n)),2.);
  }else c*=repeatTile(heritage,p/9.,vec2(0.,.5),vec2(.5))*.87;
 }
 else if(k==26.||k==27.||k==28.)c=texture2D(heritage,(k==26.?vec2(.5):k==27.?vec2(0.,0.):vec2(.5,0.))+.004+.492*coord).rgb*.94;
 else if(k==30.){
   vec2 cell=floor(coord);
   vec3 r=reflect(-view,n);
   float random=hash(cell+floor(world.y*.042));
   float hor=r.y+.045+.035*sin(r.x*26.+r.z*3.);
   vec3 skyCol=mix(mix(vec3(.43,.575,.746),haze,.19),vec3(.135,.285,.496),smoothstep(.035,.53,hor));
   float window=step(.93,random);
   vec3 reflected=mix(vec3(.144,.192,.219),skyCol,smoothstep(-.04,.025,hor));
   c=.33*c+.69*reflected+random*.044+window*.133;
   if(world.x>181.&&world.x<349.&&world.z< -34.&&world.z> -132.){
      float shift=hash(cell*vec2(1.16,4.33));
      float cloud=.53+.12*sin(9.*r.x+2.*sin(17.*r.y))+.09*cos(14.*r.z+sin(37.*r.x));
      float refl=smoothstep(-.14,.12,hor);
      vec3 facing=mix(vec3(.173,.146,.138),vec3(.429,.496,.537),refl);
      facing+=.023*cos(76.*r.x+12.*r.z)+.053*shift+.37*(cloud-.56);
      c=mix(c*.64+facing*.36,facing*.82+vec3(.038,.032,.036),.72);
      c+=.085*pow(1.-abs(dot(n,view)),3.);
      vec2 pane=fract(coord);
      float curtain=smoothstep(.3,.68,shift);
      float blind=step(.555,shift)*(1.-smoothstep(.29,.338,pane.y));
      float vertical=.037*sin(99.*pane.x+shift*36.);
      if(world.y>41.&&abs(n.y)<.17){
         c+=curtain*vec3(.157,.143,.121)*(.8+vertical*4.)+.113*blind;
         c*=.988+.04*cos(6.28*pane.x);
      }else if(world.y<39.5&&abs(n.y)<.18){
         float interior=.052*cos(18.*r.x+3.*sin(r.z*18.))+.047*sin(10.*world.y);
         c=c*.78+vec3(.137,.101,.072)+interior;
         lightAdd+=(.17+.34*night)*vec3(.725,.448,.251)*step(.463,shift);
      }else if(abs(n.y)>.73){
         c=mix(c,vec3(.333,.331,.316)+.063*shift+.04*sin(23.*r.x+13.*r.y),.58);
      }
      window*=.33;
   }
   ${verdunGlass}
   if(world.x>1471.&&world.x<1513.&&abs(world.z-70.)<29.){
      float horizontal=smoothstep(-.25,.16,r.y+.068);
      float tint=hash(cell+vec2(42.87,90.39));
      vec3 skyline=mix(vec3(.137,.201,.245),vec3(.54,.663,.742),horizontal);
      float blind=(1.-step(tint,.84))*(1.-smoothstep(.26,.31,fract(coord.y)));
      c=mix(c,skyline,.39)+tint*.071+blind*.131;
      c*=.966+.055*cos(6.283*fract(coord.x));
      lightAdd+=night*step(.783,tint)*vec3(.273,.164,.096);
   }
   if(world.x>1489.&&world.x<1496.&&world.z>64.&&world.z<79.)c+=vec3(.18,.32,.4);
   if(world.x>351.&&world.x<371.&&world.z< -37.&&world.z> -60.){
      c=mix(c,vec3(.28,.39,.46),.42);
      c+=.059*sin(world.y*1.2)+.049*cos(world.x*2.4+world.z*3.6);
   }
   c*=.97-.23*(1.-smoothstep(.0,.13,fract(coord.y)));
   vec2 bar=abs(fract(coord)-.5);
   if(bar.x>.478||bar.y>.485)c=mix(c,vec3(.87,.82,.75),.52);
   lightAdd+=night*window*vec3(.68,.36,.126)+reflected*.14;
 }
 else if(k==31.){
   vec2 t=world.xz;
   float wave=sin(dot(t,vec2(18.,4.))+2.14*sin(t.y*3.))*.42+.39*sin(t.x*6.-t.y*1.9+.45*sin(t.y*6.4));
   wave+=.61*(hash(floor(t*vec2(27.,6.)))-.5);
   vec3 refl=haze;
   if(abs(world.y-mirrorY)<.11&&reflectPass<.5){
     vec4 reflected=reflectedView*vec4(world,1.);
     vec2 st=.5+.5*reflected.xy/reflected.w;
     refl=texture2D(riverMirror,clamp(st+vec2(.0018,.009)*wave,.001,.999)).rgb;
   }
   c=(world.x< -740.?vec3(.202,.293,.219):vec3(.129,.302,.282))+wave*.028;
   float weight=.25+.5*pow(1.-abs(view.y),2.);
   c*=1.-weight*.59;
   lightAdd=refl*weight*(1.-.6*night)+.07*smoothstep(.72,1.1,wave);
   n=vec3(0.,1.,0.);
 }
 else if(k==32.){
   c=vec3(.86,.94,1.);lightAdd=vec3(.196,.206,.23)*(1.-night*.8);
   n=vec3(0.,1.,0.);
 }
 else if(k>=37.&&k<=40.){
   // Stone bay, reveal, deep glazing, transoms and individual blinds.
   vec2 w=vec2(coord.x*4.,coord.y),id=floor(w),p=fract(w);
   float seed=hash(id+floor(world.xz*.003)*7.);
   vec2 size=vec2(k==38.?.76:k==39.?.77:k==40.?.69:.596,k==38.?.948:k>=39.?.877:.744);
   vec2 q=(p-.5)/size;
   float boxEdge=max(abs(q.x),abs(q.y));
   if(k==39.)boxEdge=max(boxEdge,length(vec2(q.x,max(0.,q.y-.197)*1.65)));
   float aa=clamp(fwidth(w.x)*.48+fwidth(w.y)*.29,.001,.085);
   c*=.947+.049*hash(floor(w*vec2(1.,3.)));
   vec2 grout=abs(fract(w*vec2(1.,3.))-.5);
   c*=1.-.18*smoothstep(.49-aa,.5,max(grout.x,grout.y))*(1.-smoothstep(.02,.055,aa));
   float frame=1.-smoothstep(.53-aa,.53+aa,boxEdge);
   float glass=1.-smoothstep(.463-aa,.463+aa,boxEdge);
   vec3 glassTint=mix(vec3(.117,.155,.179),vec3(.31,.408,.50),seed+.13*q.y);
   vec3 r=reflect(-view,n);
   glassTint=mix(glassTint,vec3(.443,.58,.688),.53*smoothstep(-.18,.06,r.y+.043*sin(r.x*49.)));
   if(q.y>.51-.63*max(0.,(seed-.72)*3.5)&&k!=39.)glassTint=mix(glassTint,vec3(.74,.695,.605),.71);
   glassTint*=.66+.34*smoothstep(0.,.105,.467-max(q.y,q.x));
   vec2 bars=abs(fract((q+.5)*vec2(k==38.?5.:3.,k>=39.?4.:3.))-.5);
   float grid=smoothstep(.461-aa*2.,.485+aa*2.,max(bars.x,bars.y));
   if(k==39.&&q.y>.196){
     grid=max(1.-smoothstep(.011,.025+aa,abs(q.y-.2)),smoothstep(.42,.5,abs(fract(atan(q.x,max(.001,(q.y-.2)*1.65))*2.228)-.5)));
   }
   vec3 metal=k==39.?vec3(.4,.414,.4):vec3(.844,.82,.75);
   vec3 inset=mix(glassTint,metal,grid*.84);
   vec3 surround=mix(c*.55,c*1.16,smoothstep(-.04,.04,-q.y-q.x*.29));
   c=mix(c,mix(surround,inset,glass),frame);
   lightAdd+=night*glass*step(.71,seed)*vec3(.815,.524,.217)*(1.-grid*.49);
 }
 else if(k==34.){
   vec3 r=reflect(-view,n);
   c=mix(vec3(.17,.297,.385),vec3(.58,.742,.845),smoothstep(-.73,1.32,r.y));
   if(abs(n.y)<.52){
     c=mix(c,vec3(.594,.693,.739),.48);
     float arch=world.y-1.23*cos(world.z*.365+1.3);
     c+=.095*step(.88,fract(arch*.48));
   }
   vec2 pane=abs(fract(coord)-.5);
   c+=.055*hash(floor(coord))+.041*sin(coord.y*2.3+coord.x*.64);
   c*=1.-.34*smoothstep(.476,.498,max(pane.x,pane.y));
   c+=.11*pow(abs(dot(sun,r)),6.)+.024*hash(floor(coord));
   lightAdd+=night*mix(vec3(.09,.56,.84),vec3(.83,.23,.71),.5+.5*sin(world.x*.043));
 }
 else if(k==36.){
   c=mix(c,aerial(),.19);
   c+=.065*(hash(floor(world.xz*3.2))-.5);
 }
 ${belaroiaPanels}
 else if(k==35.){
   vec2 p=vec2(dot(world.xz,vec2(.192,-.981)),world.y-35.28);
   if(abs(n.z)>abs(n.x))p.x=dot(world.xz,vec2(.981,.192));
   vec2 cell=p/vec2(1.52,2.32);
   float stepX=abs(fract(cell.x)-.5);
   float seam=max(stepX,abs(fract(cell.y)-.5));
   float mesh=sin(p.x*98.)*sin(p.y*94.);
   float sheen=dot(reflect(-view,n),normalize(vec3(-.42,.64,.34)));
   c=vec3(.673,.572,.399)+.031*hash(floor(cell))+.081*sheen;
   c+=.025*smoothstep(.39,.45,fract(.32*p.x-.19*p.y));
   c+=mesh*.12*(1.-smoothstep(5.,28.,d));
   c*=1.-.36*smoothstep(.489,.5,seam)*(1.-smoothstep(38.,145.,d));
   if(abs(fract(cell.y)-.5)>.489)c*=.68;
 }
 else if(k==33.){
    vec2 a=fract(vec2(dot(world.xz,abs(n.xz).yx),world.y)/vec2(1.07,3.4));
    c=mix(vec3(.108,.203,.266),vec3(.325,.427,.54),a.y);
    if(a.y<.13||a.x<.048)c*=.47;
    c+=.045*sin(42.*a.y);
 }
 else if(k==29.){
    vec2 tangential=abs(n.x)>abs(n.z)?vec2(-.192,.981):vec2(.981,.192);
    vec2 w=vec2(dot(world.xz,tangential),world.y)/vec2(1.55,3.15);
    vec2 r=fract(w);
    c=(r.y<.224||r.x<.059)?vec3(.675,.651,.60):mix(vec3(.164,.233,.278),vec3(.428,.505,.557),r.y)+.078*hash(floor(w));
    if(r.y<.048)c*=.64;
 }
 else if(k==7.){
   vec2 p=world.xz;
   float wave=sin(18.*p.x+2.*sin(11.*p.y))*.31+sin(p.y*29.+sin(9.*p.x))*.38;
   wave+=hash(floor(p*vec2(15.,43.)))*.64;
   float glint=smoothstep(.94,1.39,wave);
   c=mix(c*.57,vec3(.415,.557,.58),.38)+.053*wave;
   lightAdd=(vec3(.47,.68,.81)*pow(1.-abs(view.y),3.)*.43+.48*glint)*(1.-.83*night);
   if(p.x< -540.&&p.y< -490.){
     c=mix(c,vec3(.099,.233,.169),.42);
     lightAdd*=.61;
   }
 }
 else if(k==9.){${stationMaterial}
 c+=.135*pow(1.-abs(dot(view,n)),3.)+.04*sin(world.y*2.);}
 else if(k==5.||k==4.){c*=repeatTile(surfaces,coord,vec2(k==5.?.5:0.,.5),vec2(.5))*1.6;}
 else if(k==0.){c*=.975+.048*hash(floor(world.xz*31.+world.y*21.));}
 ${westPaving}
 // The garden occupies only the north-west terrain tiles. Their material
 // binds the garden plan in the unused façade atlas slot (16 texture units).
 if(k==2.&&world.x> -760.&&world.x< -440.&&world.z> -845.&&world.z< -445.){
   vec2 p=world.xz;
   vec4 garden=texture2D(opera,(p+vec2(760.,845.))/vec2(320.,400.)*vec2(1.,-1.)+vec2(0.,1.));
   float detail=1.-smoothstep(60.,195.,d);
   float grain=hash(floor(p*38.))-.5;
   float leaf=hash(floor(p*9.3))-.5;
   float herb=smoothstep(-.045,.045,garden.g-garden.r);
   vec2 r=vec2(p.x*.832+p.y*.555,p.y*.832-p.x*.555);
   float drift=sin(r.x*1.43+sin(p.y*.73))+cos(p.x*.85+sin(r.y*.461));
   float grit=hash(floor(r*15.21))-.5;
   vec3 planting=garden.rgb*(.982+drift*(.017+.042*herb)+.036*hash(floor(r*3.7)));
   planting+=detail*(grain*.161+leaf*(.05+.135*herb)+grit*.085);
   c=mix(c,planting,garden.a);
 }
 if(k==230.&&world.z< -700.&&world.x< -620.){
   float edge=pow(1.-abs(dot(view,n)),2.);
   vec3 ray=reflect(-view,n);
   float sky=smoothstep(-.19,.87,ray.y);
   float hazePane=.051*hash(floor(coord*vec2(1.,.7)));
   c=mix(vec3(.269,.427,.391),vec3(.676,.803,.82),sky)+hazePane;
   opacity=.21+sky*.17+.39*edge;
   lightAdd=vec3(.111,.129,.142)*(edge+.54*sky)*(1.-night);
 }
 if((k==246.||k==6.)&&mallU< -188.&&world.y>35.2&&dot(plaza,vec2(.635,.773))> -22.82&&abs(apronCut)<.52){
    float along=apronCut==endCut?dot(plaza,vec2(.635,.773)):endCut;
    float a=abs(apronCut);
    float aa=min(.09,.5*fwidth(apronCut));
    vec3 border=vec3(.83,.8,.734)+.047*(hash(vec2(floor(along/1.52),sign(apronCut)))-.5);
    float seam=min(abs(fract(along/1.52+.5)-.5)*1.52,min(a,abs(a-.345)));
    border*=1.-.29*(1.-smoothstep(.013,.034+aa,seam));
    c=mix(c,border,1.-smoothstep(.388-aa,.391+aa,a));
 }
 if(world.x>169.&&world.x<346.&&world.z< -40.&&world.z> -140.&&abs(n.y)<.24){
    if(k==0.&&c.r>.64&&c.g>.58){
        vec2 face=vec2(dot(world.xz,vec2(n.z,-n.x)),world.y);
        vec2 q=abs(fract(face/vec2(1.18,3.18))-.5);
        float line=smoothstep(.487,.499,max(q.x,q.y))*(1.-smoothstep(34.,92.,d));
        float stain=hash(floor(face*vec2(5.,.5)))*.037+.014*sin(face.x*7.1);
        c*=.966+stain-line*.073;
    }
    if(k==9.&&world.y>41.){
      vec3 r=reflect(-view,n);
      c+=.066+.077*smoothstep(-.11,.2,r.y)+.029*sin(24.*r.x+11.*r.z);
    }
 }
 if(k!=3.&&d<450.){
   vec2 p=world.xz+n.xz*1.18;
   float block=0.;
   for(int i=0;i<6;i++){
    float angle=float(i)*1.047;
    vec2 off=vec2(cos(angle),sin(angle));
    float rad=dot(n.xz,off)>.1?4.2:1.57;
    vec2 q=p+off*rad;
    float h=textureLod(heightfield,vec2(q.x+900.,1950.-q.y)/vec2(6000.,2850.),.4).r*127.5;
    block+=smoothstep(1.4,7.5,h-world.y);
   }
   ao*=1.-.052*block*(1.-smoothstep(140.,450.,d));
 }
 float direct=max(0.,dot(n,sun))*shade(n);
 if(k==1.&&abs(n.y)>.78&&world.x>290.){
   // Muted flat roof finish, with parapet shadows and maintenance seams.
   vec2 panel=abs(fract(world.xz*vec2(.3333,.5))-.5);
   float band=smoothstep(.485,.5,max(panel.x,panel.y))*(1.-smoothstep(54.,160.,d));
   c=mix(c,vec3(.627,.597,.543),.16)-.048*band;
 }
 if(k==1.&&world.x<280.&&c.r>c.b+.066&&d<350.){
   vec2 rt=world.xz;
   float ridge=dot(rt,normalize(vec2(-n.z,n.x)+.00001));
   float row=dot(rt,normalize(n.xz+.00001));
   float wave=cos(ridge*31.416);
   float seam=smoothstep(.87,.985,fract(row*2.72));
   c*=1.+(.106*wave-.128*seam)*(1.-smoothstep(.15,.59,fwidth(row)));
 }
 if(world.x>144.&&world.x<199.&&world.z> -130.&&world.z< -79.&&world.y<34.91){
    vec2 delta=world.xz-vec2(363.53,-55.3);
    float u=dot(delta,vec2(.981433,.191804)),v=dot(delta,vec2(-.191804,.981433));
    float limit=abs(u+202.47+.679*v);
    float shadeIn=smoothstep(-.8,14.,-v-6.9)*(1.-smoothstep(8.,10.,limit));
    // The entry stairs lie above the continuation of the underground alignment.
    float stair=u+179.2+.7045*(v+26.24);
    shadeIn*=1.-smoothstep(-3.4,-.08,stair);
    ao*=1.-.922*shadeIn;
    direct*=1.-shadeIn;
 }
 vec3 light=fill*(.91+.09*n.y)+shine*direct;
 vec3 color=c*light*ao+lightAdd;
 if(k==24.)color=mix(color,vec3(1.,.81,.46),night*.85);
 color=1.06*(color-.44)+.44;
 float fog=(1.-exp(-pow(d*.00125,1.47)))*(1.-.89*smoothstep(140.,620.,cameraPosition.y));
 fog=max(fog,smoothstep(1120.,2130.,d)*(1.-smoothstep(450.,1000.,cameraPosition.y)));
 fog=max(fog,smoothstep(180.,750.,d)*(1.-smoothstep(.12,.59,view.y))*0.87);
 if(world.x< -880.)fog=max(fog,smoothstep(880.,1150.,-world.x)*.74*(1.-smoothstep(125.,300.,cameraPosition.y)));
 color=mix(color,haze,min(max(fog,smoothstep(1120.,1460.,d)*(1.-smoothstep(400.,900.,cameraPosition.y))),.995));
 gl_FragColor=vec4(color,opacity);
}`
const presets = [
  [[0.68, 0.905, 0.49], [0.625, 0.685, 0.773], [0.63, 0.527, 0.403], [0.79, 0.856, 0.92], 0],
  [[0.88, 0.56, -0.22], [0.696, 0.706, 0.77], [0.58, 0.421, 0.285], [0.956, 0.847, 0.73], 0],
  [[-0.85, 0.46, 0.33], [0.638, 0.69, 0.791], [0.705, 0.449, 0.258], [0.972, 0.789, 0.645], 0.18],
  [[-0.25, 0.27, -0.89], [0.42, 0.49, 0.676], [0.28, 0.243, 0.235], [0.453, 0.54, 0.714], 1],
]
function labels(stations, relief) {
  const c = document.createElement('canvas')
  c.width = 1024
  c.height = 1024
  const ctx = c.getContext('2d')
  ctx.fillStyle = '#faf5df'
  ctx.fillRect(0, 0, 1024, 1024)
  ctx.save()
  ctx.translate(256, 256)
  for (let i = 0; i < 60; i++) {
    ctx.fillStyle = '#332f2a'
    ctx.fillRect(-2, -245, 4, i % 5 === 0 ? 18 : 9)
    if (i % 5 === 0) {
      ctx.textAlign = 'center'
      ctx.font = 'bold 58px Georgia'
      ctx.fillText(['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'][i / 5], 0, -163)
    }
    ctx.rotate(Math.PI / 30)
  }
  for (let a of [-1, 1.04]) {
    ctx.rotate(a)
    ctx.fillRect(-7, -157, 14, 182)
    ctx.rotate(-a)
  }
  ctx.restore()
  for (let [i, s] of [
    'COMÉDIE',
    'CAFÉ DU THÉÂTRE',
    'LA GRANDE BRASSERIE',
    'POLYGONE',
    'MONTPELLIER',
    'PHARMACIE',
    'OPÉRA COMÉDIE',
    'LE RICHE',
  ].entries()) {
    ctx.fillStyle = ['#142234', '#30415a', '#522328', '#382828', '#155d98', '#114338', '#49382e', '#24332f'][
      i
    ]
    ctx.fillRect(0, 512 + 64 * i, 1024, 64)
    ctx.fillStyle = '#ffe8b6'
    ctx.textAlign = 'center'
    ctx.font = 'bold 49px Georgia'
    ctx.fillText(s.split('').join(' '), 512, 561 + 64 * i, 1000)
  }
  for (let [i, station] of stations.entries()) {
    const y = (i * 1024) / stationRows
    ctx.fillStyle = '#10283c'
    ctx.fillRect(512, y, 512, 18)
    ctx.fillStyle = '#ffffff'
    ctx.textAlign = 'center'
    ctx.font = 'bold 16px Arial'
    ctx.fillText(station.name.toUpperCase(), 768, y + 15, 490)
  }
  const atlas = document.createElement('canvas')
  atlas.width = 2048
  atlas.height = marksHeight
  const ink = atlas.getContext('2d')
  ink.drawImage(c, 0, 0)
  ink.textAlign = 'center'
  ink.textBaseline = 'middle'
  const names = [
    'P O L Y G O N E',
    'Galeries',
    'Lafayette',
    'MONOPRIX',
    'fnac',
    'M A N G O',
    'LES  ÉCHELLES  DE  LA  VILLE',
    'MÉDIATHÈQUE  D’ANTIGONE  FEDERICO  FELLINI',
    'C & A',
    'PHARMACIE',
    'LE GRAND CAFÉ',
    'LES TROIS GRÂCES',
    'CAFÉ RICHE',
    '1   MOSSON',
    'LA COMÉDIE',
    'LE  YAM’S',
    '',
    '',
    '',
    '',
    '',
    '',
    '',
    '',
    'C A F É   D U   T H É Â T R E',
    'BRASSERIE',
    'RESTAURANT',
    'MONTPELLIER',
    'GLACIER',
    'CINÉMAS',
    'McDonald’s',
    'CAFÉ MARCEL',
    'Gaumont',
    'HALLES CASTELLANE',
    'SQUARE PLANCHON',
    'SAURAMPS',
    'LIBRAIRIE',
    'FLEURISTE',
    'HALLES LAISSAC',
    'Rue de la Loge',
    'l i b r a i r i e',
    'sauramps',
    'GALERIE COMMERCIALE',
    'LE TRIANGLE',
    'Häagen-Dazs',
    'SKECHERS',
    'LUNETTES POUR TOUS',
    'Générale d’Optique',
    'Marionnaud',
    'N O C I B É',
    'Le Régent',
    'BRASSERIE',
    'ibis hôtel',
    'OPTIQUE',
    'L A   G A L E R I E',
    'P A R F U M E R I E',
    'nostrum',
    'LES BUREAUX DU TRIANGLE',
    'OFFICE DE TOURISME',
    'PAVILLON POPULAIRE',
    'LE CORUM',
    'PALAIS DES CONGRÈS • OPÉRA BERLIOZ',
    'Montpellier Méditerranée Métropole',
    'OPÉRA DU CORUM',
    'CITÉ SCOLAIRE JOFFRE',
    'MUSÉE DE LA PHOTOGRAPHIE',
    'B E R L I O Z',
    'ACCUEIL',
    'MONTPELLIER SAINT-ROCH',
    'GARE DE MONTPELLIER',
    'SNCF',
    'RUE DE MAGUELONE',
    'HÔTEL',
    'SAINT-ROCH',
    'HÔTEL BELAROÏA',
    'PARIS-MONTPELLIER',
    'NOUVEAUTÉS',
    'GRANDS MAGASINS',
    'SOIERIES',
    'HÔTEL DE VILLE',
    'Liberté, Égalité, Fraternité',
    'OPÉRA BERLIOZ',
    'PALAIS DES CONGRÈS',
    '4   SAINT-ROCH',
    '4   PEYROU',
    'MONTPELLIER',
    'LE CORUM',
    'BILLETTERIE',
    '2   JACOU',
    '5   CLAPIERS',
    'PARKING COMÉDIE',
    'LA POSTE',
    'CRÉDIT AGRICOLE',
    'GIBERT JOSEPH',
    'LCL',
    'FLEURISTE',
    'P   FOCH',
    'SALLE MOLIÈRE',
    'OPÉRA COMÉDIE',
    'HÔTEL DE LA PRÉFECTURE',
    'BRASSERIE DU THÉÂTRE',
    'CRÉDIT LYONNAIS',
    'CAISSE D’ÉPARGNE',
    'MONTPELLIER ÉCHECS',
    'BARBER',
    'UTILE',
    'LE PETIT JARDIN',
    'BOSS',
    'SOULEÏADO',
    'IDÉAL AUDITION',
    'COFFEESHOP',
    'GODOT & FILS',
    'BOLSO',
    'ZADIG & VOLTAIRE',
    'CITYA',
    'PALATINE',
    'ZAPA',
    'LE CREUSET',
    'GÉRARD DAREL',
    'WEILL',
    'PHARMACIE PRINCIPALE',
    'ART MANGO CAFÉ',
    ...verdunNames,
  ]
  for (let i = 0; i < names.length; i++) {
    const [x, y, w, h] = lettering(i),
      script = i === 1 || i === 2
    ink.font = [56, 59, 60, 63, 64, 66, 75, 76, 77, 78].includes(i)
      ? 'bold 106px Georgia'
      : i >= 40
        ? [44, 48, 50].includes(i)
          ? 'italic 104px Georgia'
          : i === 45
            ? 'italic 900 110px Arial'
            : i === 40
              ? '93px Arial'
              : 'bold 100px Arial'
        : i === 32
          ? 'bold 116px Georgia'
          : script
            ? 'italic bold 107px Georgia'
            : i === 4
              ? 'bold italic 115px Arial'
              : i === 3 || i === 5 || i === 13
                ? 'bold 103px Arial'
                : 'bold 99px Georgia'
    if (i === 125 || i === 157) {
      const text = Array.from(names[i]),
        pitch = w / text.length
      for (let j = 0; j < text.length; j++) {
        ink.save()
        ink.translate(x + w - pitch * (j + 0.5), y + h / 2)
        ink.rotate(Math.PI / 2)
        ink.scale(h / 121, pitch / 100)
        ink.fillStyle = 'white'
        ink.fillText(text[j], 0, 0)
        ink.restore()
      }
      continue
    }
    const width = ink.measureText(names[i]).width
    if (!width) continue
    ink.save()
    ink.translate(x + w / 2, y + h * 0.53125)
    ink.scale((w * 0.96) / width, h / 128)
    ink.fillStyle = 'white'
    ink.fillText(names[i], 0, 0)
    ink.restore()
  }
  drawMidi(ink)
  drawFabre(ink)
  drawSarrail(ink)
  ink.drawImage(relief, 252, 2568)
  drawSully(ink)
  const result = new T.CanvasTexture(atlas)
  result.anisotropy = 6
  return result
}
export async function renderer(canvas, onLoad, stations, onInspect, invalidate) {
  const mobile = matchMedia('(max-width: 780px), (pointer: coarse)').matches
  const gl = new T.WebGLRenderer({
    canvas,
    antialias: !mobile,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: true,
  })
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(43, 1, 0.35, 5100)
  const sun = new T.OrthographicCamera(-130, 130, 130, -130, 0.1, 1300)
  let res = mobile ? 1536 : 3072
  const target = new T.WebGLRenderTarget(res, res, {
    depthTexture: new T.DepthTexture(res, res, T.UnsignedIntType),
  })
  const u = {
    marks: { value: null },
    depthMap: { value: null },
    sunMat: { value: new T.Matrix4() },
    stepSize: { value: 1 / res },
    range: { value: 260 },
    night: { value: 0 },
  }
  for (let k of ['sun', 'haze', 'fill', 'shine']) u[k] = { value: new T.Vector3() }
  const mirror = new T.WebGLRenderTarget(mobile ? 480 : 1024, mobile ? 384 : 700)
  const reflected = new T.PerspectiveCamera()
  u.riverMirror = { value: null }
  u.reflectedView = { value: new T.Matrix4() }
  u.mirrorY = { value: -10 }
  u.reflectPass = { value: 0 }
  let done = 0
  const tex = new T.TextureLoader()
  u.detailPhoto = { value: null }
  u.focus = { value: new T.Vector2(-10000, -10000) }
  let wanted = null
  function updateTile(x, z, dist) {
    if (mobile || onInspect || dist > 460 || window.compact) return
    const tile = regions.find(([a, b]) => Math.abs(a - x) <= 300 && Math.abs(b - z) <= 300)
    if (!tile || tile === wanted) return
    wanted = tile
    const [a, b, name] = tile
    canvas.dataset.tile = 'loading'
    tex.load(
      asset(name),
      (map) => {
        if (wanted !== tile) {
          map.dispose()
          return
        }
        u.detailPhoto.value?.dispose()
        map.anisotropy = 6
        u.detailPhoto.value = map
        u.focus.value.set(a, b)
        canvas.dataset.tile = 'ready'
        invalidate()
      },
      undefined,
      () => {
        canvas.dataset.tile = 'missing'
      },
    )
  }
  const textures = [
    'ortho0',
    'ortho1',
    'port0',
    'port1',
    'backdrop',
    'ecusson',
    'boulevard',
    'surfaces',
    'trees',
    'sky',
    'opera',
    'heritage',
    'heightfield',
    'garden',
  ]
  const [model, heights] = await Promise.all([
    binary('model'),
    binary('heights'),
    tex.loadAsync(asset('sarrail.webp')).then(map => {
      u.marks.value = labels(stations, map.image)
      map.dispose()
    }),
    ...textures.map(async (name) => {
      const map = await tex.loadAsync(asset(name + '.webp'))
      if (mobile && map.image.width > 2048) {
        const tmp = document.createElement('canvas')
        tmp.width = map.image.width / 2
        tmp.height = map.image.height / 2
        tmp.getContext('2d').drawImage(map.image, 0, 0, tmp.width, tmp.height)
        map.image = tmp
      }
      map.anisotropy = mobile ? 2 : 6
      u[name] = { value: map }
      onLoad(++done / 15)
    }),
  ])
  const grid = new Uint16Array(heights.buffer, heights.byteOffset, heights.byteLength / 2)
  function ground(x, z) {
    return (
      grid[
        Math.min(1425, Math.max(0, Math.round((z + 900) / 2))) * 3001 +
          Math.min(3000, Math.max(0, Math.round((x + 900) / 2)))
      ] / 100
    )
  }
  const sky = new T.Mesh(
    new T.SphereGeometry(3800, 40, 18),
    new T.ShaderMaterial({
      uniforms: u,
      side: T.BackSide,
      depthWrite: false,
      vertexShader:
        'varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `uniform sampler2D sky;uniform vec3 haze,sun;uniform float night;varying vec3 ray;
 void main(){vec3 v=normalize(ray);float h=clamp(v.y*1.22+.035,0.,1.);
 vec3 s=texture2D(sky,vec2(abs(atan(v.z,v.x))/3.14159,h)).rgb;
 s*=mix(vec3(1.),vec3(.32,.43,.68),night);
 gl_FragColor=vec4(mix(haze,s,smoothstep(.01,.16,h))+.21*pow(max(0.,dot(v,sun)),10.),1.);}`,
    }),
  )
  sky.renderOrder = 100
  sky.frustumCulled = false
  scene.add(sky)
  const params = { uniforms: u, vertexShader: vert, fragmentShader: frag, side: T.DoubleSide }
  const mat = new T.ShaderMaterial(params),
    shade = new T.ShaderMaterial({ ...params, defines: { SHADOW_ONLY: 1 }, colorWrite: false })
  const gardenGround = new T.ShaderMaterial({ ...params, uniforms: { ...u, opera: u.garden } })
  const spray = new T.ShaderMaterial({
    ...params,
    transparent: true,
    depthWrite: false,
    forceSinglePass: true,
  })
  const len = new DataView(model.buffer, model.byteOffset).getUint32(0, true)
  const groups = JSON.parse(new TextDecoder().decode(model.subarray(4, 4 + len)))
  const data = model
  let offset = data.byteOffset + 4 + len,
    tiles = []
  for (let [x, z, l, count, n] of groups) {
    const geo = new T.BufferGeometry()
    const coords = new T.InterleavedBuffer(new Int16Array(data.buffer, offset, n * 7), 7)

    geo.setAttribute('position', new T.InterleavedBufferAttribute(coords, 3, 0))
    geo.setAttribute('uv', new T.InterleavedBufferAttribute(coords, 2, 3))
    geo.setAttribute('ink', new T.InterleavedBufferAttribute(coords, 2, 5))
    offset += n * 14
    const index =
      n < 65536
        ? new Uint16Array(data.buffer, offset, count)
        : new Uint32Array(data.buffer.slice(offset, offset + count * 4))
    for (let i = 1; i < count; i++) index[i] += index[i - 1]
    geo.setIndex(new T.BufferAttribute(index, 1))
    offset += index.byteLength
    const mesh = new T.Mesh(geo, l === 3 ? spray : mat)
    mesh.scale.setScalar(0.01)
    mesh.position.set(x, 0, z)
    mesh.updateMatrix()
    mesh.matrixAutoUpdate = false
    mesh.userData.level = l
    tiles.push(mesh)
    scene.add(mesh)
  }
  onLoad(0.93)
  function land(x, z, w, h, step) {
    let col = Math.round(w / step),
      row = Math.round(h / step)
    let geo = new T.PlaneGeometry(w, h, col, row)
    geo.rotateX(-Math.PI / 2)
    let p = geo.attributes.position
    for (let i = 0; i < p.count; i++) {
      const u = x + p.getX(i),
        v = z + p.getZ(i)
      const grade = lowerStreet(u, v, ground(u, v))
      p.setY(i, sarrailSubgrade(u, v, fabreSubgrade(u, v, courtSubgrade(u, v, grade))))
    }
    geo.setAttribute('ink', new T.Int16BufferAttribute(new Int16Array(p.count * 2).fill(514), 2))
    const garden = x - w / 2 < -440 && x + w / 2 > -760 && z - h / 2 < -445 && z + h / 2 > -845
    let mesh = new T.Mesh(geo, garden ? gardenGround : mat)
    mesh.position.set(x, 0, z)
    scene.add(mesh)
  }
  for (let i = -900; i < 5100; i += 200)
    for (let j = -900; j < 1950; j += 150) {
      const center = i < 1500 && j < 750,
        river = i >= 900 && i < 2300 && j >= -300 && j <= 1200
      const outside = (i >= 1500 && j < -300) || (i < 700 && j >= 450)
      land(i + 100, j + 75, 200, 150, center || river ? 2 : outside ? 25 : 5)
    }
  land(-1900, 525, 2000, 2850, 15)
  land(6100, 525, 2000, 2850, 15)
  land(2100, -1900, 10000, 2000, 18)
  land(2100, 2950, 10000, 2000, 18)
  let prev = [],
    lastW,
    lastH
  const ray = new T.Raycaster()
  function pick(x, y) {
    ray.setFromCamera(new T.Vector2((2 * x) / innerWidth - 1, 1 - (2 * y) / innerHeight), camera)
    const hits = ray.intersectObjects(
      scene.children.filter((o) => o.visible && o !== sky && o.userData.level !== 2),
      false,
    )
    return hits[0]?.point
  }
  const blend = new T.Vector3()
  function draw(v, fast = false, fromLight = v[6], progress = 1) {
    const [x, z, h, dist, yaw, pitch, light] = v
    if (!fast) updateTile(x, z, dist)
    const [dr, fill, shine, haze, night] = presets[light]
    const dir = u.sun.value.fromArray(dr).normalize()
    u.fill.value.fromArray(fill)
    u.shine.value.fromArray(shine)
    u.haze.value.fromArray(haze)
    u.night.value = night
    let shadowKey = light
    if (fromLight !== light && progress < 1) {
      const [sun0, fill0, shine0, haze0, night0] = presets[fromLight]
      const t = progress * progress * (3 - 2 * progress)
      for (const [color, from] of [
        [u.fill, fill0],
        [u.shine, shine0],
        [u.haze, haze0],
      ]) {
        color.value.lerp(blend.fromArray(from), 1 - t)
      }
      dir.lerp(blend.fromArray(sun0).normalize(), 1 - t).normalize()
      u.night.value = night0 + (night - night0) * t
      // Limit expensive shadow-map refreshes during a change of daylight.
      shadowKey = 4 + (fromLight * 4 + light) * 16 + Math.floor(t * 16)
    }
    const a = (yaw * Math.PI) / 180,
      b = (pitch * Math.PI) / 180
    camera.position.set(
      x + Math.sin(a) * Math.cos(b) * dist,
      h + dist * Math.sin(b),
      z + Math.cos(a) * Math.cos(b) * dist,
    )
    camera.lookAt(x, h, z)
    sky.position.copy(camera.position)
    const scale =
      Math.min(devicePixelRatio, Math.sqrt((mobile ? 1.08e6 : 3.6e6) / (innerWidth * innerHeight))) *
      (fast ? 0.77 : 1)
    const w = Math.round(innerWidth * scale),
      r = Math.round(innerHeight * scale)
    if (lastW !== w || lastH !== r) {
      lastW = w
      lastH = r
      gl.setSize(w, r, false)
    }
    camera.aspect = w / r
    camera.fov = innerWidth < 700 ? 55 : 43
    camera.near = Math.min(5, Math.max(0.22, dist * 0.002))
    camera.updateProjectionMatrix()
    for (const o of tiles) {
      const l = o.userData.level,
        d = Math.hypot(o.position.x - x, o.position.z - z)
      o.visible =
        (l === 3 && d < 640) ||
        l === 0 ||
        (l === 1 && d < 540 + dist * 0.25 && dist < 850) ||
        (l === 2 && d < 218 && dist < 250)
    }
    let span = Math.max(
      190,
      Math.min(2250, Math.pow(1.45, Math.round(Math.log(dist * 2.4) / Math.log(1.45)))),
    )
    if (prev[2] !== span || prev[3] !== shadowKey || Math.hypot(x - prev[0], z - prev[1]) > span * 0.15) {
      prev = [x, z, span, shadowKey]
      u.range.value = span
      sun.left = sun.bottom = -span / 2
      sun.right = sun.top = span / 2
      sun.updateProjectionMatrix()
      sun.position.set(x, h, z).addScaledVector(dir, 650)
      sun.lookAt(x, h, z)
      sun.updateMatrixWorld()
      u.sunMat.value.multiplyMatrices(sun.projectionMatrix, sun.matrixWorldInverse)
      for (let o of tiles) if (o.userData.level === 3) o.visible = false
      sky.visible = false
      u.depthMap.value = null
      scene.overrideMaterial = shade
      gl.setRenderTarget(target)
      gl.render(scene, sun)
      gl.setRenderTarget(null)
      for (let o of tiles)
        if (o.userData.level === 3) o.visible = Math.hypot(o.position.x - x, o.position.z - z) < 640
      scene.overrideMaterial = null
      sky.visible = true
      u.depthMap.value = target.depthTexture
    }
    // Only one of these water bodies can be in the near field.
    const civicPool = Math.hypot(x - 1465, z - 1073) < 125,
      river = Math.hypot(x - 1455, z - 68) < 285,
      basin = Math.hypot(x - 1720, z - 944) < 218,
      peyrou = Math.hypot(x + 805, z + 332) < 143
    if ((river || basin || peyrou || civicPool) && dist < 370 && !fast) {
      const level = civicPool ? 9.986 : peyrou ? 54.104 : river ? 9.38 : 12.13
      u.mirrorY.value = level
      u.riverMirror.value = null
      u.reflectPass.value = 1
      reflected.copy(camera)
      reflected.position.y = 2 * level - camera.position.y
      reflected.up.set(0, -1, 0)
      reflected.lookAt(x, 2 * level - h, z)
      reflected.updateMatrixWorld()
      u.reflectedView.value.multiplyMatrices(reflected.projectionMatrix, reflected.matrixWorldInverse)
      gl.setRenderTarget(mirror)
      gl.render(scene, reflected)
      gl.setRenderTarget(null)
      u.reflectPass.value = 0
      u.riverMirror.value = mirror.texture
    } else u.mirrorY.value = -10
    // Keep the shadow cache independent of the interactive detail radius.
    // Distant ornamental meshes return on the settling frame.
    if (fast)
      for (const o of tiles) {
        const l = o.userData.level
        if (!o.visible || l === 0 || l === 3) continue
        const radius = l === 2 ? 120 : 300 + dist * 0.19
        if ((o.position.x - x) ** 2 + (o.position.z - z) ** 2 > radius * radius) o.visible = false
      }
    gl.render(scene, camera)
  }
  if (onInspect) onInspect({ gl, tiles, mat, u })
  return { ground, draw, pick, project: (x, y, z) => new T.Vector3(x, y, z).project(camera) }
}
