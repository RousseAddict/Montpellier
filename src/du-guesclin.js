// Remove the construction-site imagery from exposed street and garden
// surfaces only. The station and viaduct have their own surface materials.
export const guesclinPaving = `
if(k==2.&&world.x>174.&&world.x<396.&&world.z> -26.&&world.z<235.){
 vec2 q=world.xz-vec2(309.9,85.9);
 float u=dot(q,vec2(.36142,-.9324)),v=dot(q,vec2(.9324,.36142));
 float cut=world.z-201.-.412*(world.x-286.);
 float weight=smoothstep(0.,8.,min(min(u+132.,96.-u),min(v+95.,37.-v)));
 weight=max(weight,smoothstep(0.,6.,min(min(16.-abs(cut),world.x-241.),359.-world.x)));
 weight=max(weight,smoothstep(0.,7.,min(min(u+123.,62.-u),min(v-14.,76.-v))));
 float grain=hash(floor(q*31.))-.5, fleck=hash(floor(q*1.375))-.5;
 vec3 sand=vec3(.664,.625,.566)+.079*grain+.035*fleck;
 vec3 planting=vec3(.34,.413,.231)+.134*grain+.079*fleck+.016*sin(u*1.76+sin(v));
 bool garden=(v< -5.&&v> -21.&&((u>19.&&u<45.)||(u> -16.6&&u< -4.3)))||
 (v>36.-max(0.,u*.225)&&v<49.-u*.043&&u> -104.&&abs(cut)>6.&&(u> -50.||u< -67.));
 c=mix(c,garden?planting:sand,weight);
}
`

// Horizontal joints in the local limestone are much finer than the panel
// joints of the white precast facade. Fade them before the mortar aliases.
export const guesclinWalls = `
 // Material 25 uses world-space stone. The spare UVs select local finishes.
 else if(k==25.&&coord.y< -51.5){
   bool blocks=coord.x<.5;
   vec2 p=vec2(dot(world.xz,vec2(-n.z,n.x)),world.y);
   vec2 block=blocks?vec2(.793,.386):vec2(2.913,1.51);
   vec2 q=(p-vec2(0.,38.35))/block;
   if(blocks)q.x+=.5*mod(floor(q.y),2.);
   vec2 radius=clamp(.61*fwidth(q),vec2(.001),vec2(.4));
   vec2 grout=vec2(1.)-smoothstep(vec2(.478)-radius,vec2(.492)+radius,abs(fract(q)-.5));
   float edge=1.-grout.x*grout.y;
   float weather=hash(floor(q))-.5;
   float grain=hash(floor(p*35.))-.5;
   float detail=1.-smoothstep(15.,83.,d);
   c*=1.+(blocks?.083:.032)*weather+detail*((blocks?.092:.051)*grain-(blocks?.105:.078)*edge);
   if(blocks){
     vec3 stone=repeatTile(heritage,p/10.1,vec2(0.,.5),vec2(.5));
     c*=mix(vec3(1.),stone*1.13,.35);
     c*=.871+.129*smoothstep(25.7,28.22,world.y);
   }
 }
`
