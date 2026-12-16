// Three unused slots in the packed facade material range. The two pierced
// guards also discard fragments in the shadow pass.
export const rotondeDetails = `
 if(k==242.){
   vec2 t=abs(fract(coord)-.5);
   float aa=clamp(fwidth(coord.x)*.232,.010,.022);
   float flower=abs(length((t-vec2(.24,.186))*vec2(.93,1.055))-.187);
   float curl=abs(length(t-vec2(.291,.139))-.101);
   float loop=abs(length(t-vec2(.105,.294))-.091);
   float stem=abs(t.x-.126-.093*sin(t.y*14.2));
   float rivet=abs(length(t-vec2(.49,.383))-.045);
   if(min(min(min(flower,curl),min(loop,stem)),rivet)>aa && t.x<.489 && t.y<.439 && length(t)>.053)discard;
   c+=.061+.034*cos(coord.y*63.);
 }else if(k==231.){
   vec2 t=abs(fract(coord)-.5);
   float finial=abs(length(vec2(t.x*.191,t.y-.317))-.048);
   float spindle=.076+.05*step(.238,t.y)+.102*smoothstep(.321,.451,t.y);
   if(t.x>spindle&&t.y<.424&&finial>.011)discard;
   c+=.035+.037*cos(t.x*8.);
 }else if(k==232.){
   vec2 offset=world.xz-vec2(9.43,55.59);
   float run=abs(offset.y)<4.1?atan(offset.x,-offset.y)*4.02:dot(offset,vec2(.196,.981));
   vec2 uv=vec2(run,world.y-33.);
   vec2 course=uv*vec2(.946,2.263);
   course.x+=mod(floor(course.y),2.)*.5;
   float joint=smoothstep(.465,.495,max(abs(fract(course.x)-.5),abs(fract(course.y)-.5)));
   vec3 patina=repeatTile(heritage,uv/7.23,vec2(0.,.5),vec2(.5));
   float ripple=hash(floor(uv*36.))-.5;
   float shade=min(abs(world.y-41.81),min(abs(world.y-37.97),abs(world.y-46.72)));
   c*=mix(vec3(1.08),patina*1.26,.31);
   c*=.963+.073*(hash(floor(course))-.5)+.123*ripple*(1.-smoothstep(25.,95.,d));
   c*=1.-.134*joint*(1.-smoothstep(.154,.62,fwidth(course.y)))-.24*exp(-shade*1.52);
 }else if(k==230.){
   vec3 reflected=reflect(-view,n);
   float corrugated=cos(coord.x*69.115)*(1.-smoothstep(.016,.11,fwidth(coord.x)));
   float edge=abs(2.*fract(coord.x)-1.);
   c=mix(c,vec3(.424,.518,.612),.22)+.05*corrugated+.051*reflected.z;
   c*=.78+.25*coord.y-.23*smoothstep(.897,.982,edge);
   lightAdd+=vec3(.11,.135,.155)*(1.-abs(dot(n,view)));
 }
`
