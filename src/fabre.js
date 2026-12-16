// The museum panels occupy the last 512 pixels of the shared lettering atlas.
// Keep the two historic banners independent of a particular exhibition.
export const museumPanels = {
  collection: [6, 5, 110, 500],
  fabre: [124, 5, 110, 500],
  cafe: [250, 170, 684, 164],
  museum: [250, 348, 684, 150],
  clock: [1538, 4, 504, 504],
}

export function drawFabre(ctx) {
  for (const [key, [x, y, w, h]] of Object.entries(museumPanels)) {
    ctx.save()
    ctx.translate(x + w / 2, 2560 + y)
    ctx.beginPath()
    ctx.rect(-w / 2, 0, w, h)
    ctx.clip()
    const text = (line, font, top, color = '#fff') => {
      ctx.fillStyle = color
      ctx.font = font
      ctx.fillText(line, 0, top, w * 0.95)
    }
    if (key === 'clock') {
      ctx.translate(0, h / 2)
      ctx.fillStyle = '#e9efed'
      ctx.beginPath()
      ctx.arc(0, 0, 246, 0, Math.PI * 2)
      ctx.fill()
      for (let j = 0; j < 60; j++) {
        ctx.fillStyle = '#263747'
        ctx.fillRect(-2, -245, 4, j % 5 ? 8 : 20)
        if (!(j % 5)) text(String(j ? j / 5 : 12), 'bold 60px Georgia', -181, '#204a70')
        ctx.rotate(Math.PI / 30)
      }
      for (const [a, length] of [
        [-1.15, 124],
        [1.04, 178],
      ]) {
        ctx.rotate(a)
        ctx.fillStyle = '#182737'
        ctx.fillRect(-7, -length, 14, length + 30)
        ctx.rotate(-a)
      }
    } else if (key === 'collection' || key === 'fabre') {
      const first = key === 'collection'
      const gradient = ctx.createLinearGradient(0, 0, 0, h)
      gradient.addColorStop(0, '#363956')
      gradient.addColorStop(0.5, first ? '#443556' : '#284272')
      gradient.addColorStop(1, '#967884')
      ctx.fillStyle = gradient
      ctx.fillRect(-55, 0, 110, h)
      ctx.fillStyle = '#f3eee7'
      ctx.fillRect(-55, 0, 110, 90)
      text('musée', 'bold 16px Arial', 26, '#a74052')
      text('fabre', 'bold 21px Arial', 42, '#953349')
      text('MONTPELLIER', '8px Arial', 63, '#31264c')
      text(first ? 'AU FIL DES' : 'En perpétuel', first ? '12px Arial' : 'italic 15px Georgia', 119)
      text(first ? 'COLLECTIONS' : 'mouvement', first ? 'bold 13px Arial' : 'italic 15px Georgia', 135)
      ctx.translate(first ? -14 : 21, 348)
      ctx.rotate(first ? 0.38 : -0.55)
      for (let i = 0; i < 72; i++) {
        ctx.strokeStyle = ['#dbc2ae', '#f3e4df', '#b79497', '#caafca'][i % 4]
        ctx.lineWidth = 0.7 + i * 0.014
        ctx.beginPath()
        ctx.moveTo(-130, -160 + 2 * i)
        ctx.bezierCurveTo(180, -30 - i * 2, -180, i, 80, 70 + i)
        ctx.stroke()
      }
      ctx.fillStyle = '#fff2'
      ctx.fillRect(-85, 62, 165, 180)
    } else if (key === 'cafe') text('insensé', '138px Arial', 82)
    else text('musée fabre', 'bold 103px Arial', 82)
    ctx.restore()
  }
}

export const fabreMaterials = `
 if(k==134.){
   // Sandblasted glass panels. The outer ribs have different widths from
   // the inner diffusing sheets behind them.
   float ribs=coord.x*6.4;
   float fade=1.-smoothstep(.21,.94,fwidth(ribs));
   float bubbles=hash(floor(coord*vec2(79.,81.)))-.5;
   float line=.046*sin(ribs*6.28)+.051*(hash(vec2(floor(ribs),0.))-.5);
   float fresnel=pow(1.-abs(dot(view,n)),2.);
   c+=vec3(.044,.061,.082)*fresnel+(line+.132*bubbles)*fade;
   lightAdd+=vec3(1.,.93,.811)*(.07+.532*night)*(.915+.56*fade*line+.037*sin(world.y*1.24)+.051*cos(world.z*7.47));
 }else if(k==135.){
   // Five seven-metre modules. The narrow white stripes reduce to their
   // average coverage as the camera rises over the roofline.
   vec2 q=vec2(coord.x,mod(coord.y,7.))-3.5;
   float tile=floor(coord.y/7.);
   float dist=mod(tile,2.)>.5?abs(q.x)+abs(q.y):max(abs(q.x),abs(q.y));
   float stripe=3.5-dist;
   if(mod(tile,2.)>.5)stripe*=.707107;
   float band=min(stripe,.86-stripe);
   float pixel=max(.001,fwidth(stripe));
   float alpha=smoothstep(-pixel*.5,pixel*.5,band);
   float white=mix(.5,.5+.5*sin(36.53*stripe),1.-smoothstep(.044,.158,pixel));
   if(mod(tile,2.)>.5&&max(abs(q.x),abs(q.y))>3.27)white=.56;
   c=mix(c,vec3(.95,.936,.894),white*alpha);
   c*=.946+.1*hash(floor(coord*42.));
 }else if(k==136.){
   vec2 edge=abs(fract(coord)-.5);
   float bevel=smoothstep(.446,.5,max(edge.x,edge.y));
   vec3 r=reflect(-view,n);
   float pane=hash(floor(coord)+floor(world.xz*.12));
   float sky=smoothstep(-.5,.39,r.y+.1*cos(r.x*34.)+.044*pane);
   c*=.78+.36*sky+.24*pane-.35*bevel;
   c+=vec3(.052,.082,.124)*sky;
   if(abs(n.y)<.55){
     lightAdd+=vec3(.93,.736,.52)*night*(.07+.267*step(.56,hash(floor(world.xz*.37)+floor(world.y*.235))));
     c+=vec3(.043,.063,.07)*(.5+.43*cos(r.x*14.+r.y*29.));
   }else lightAdd+=vec3(.81,.882,.926)*night*.227;
 }else if(k==146.){
   // Foliage along the café parapet and the small trees in Cour Vien.
   vec2 q=(world.xz+world.y*vec2(.371,1.62))*vec2(28.7,26.3);
   float leaf=hash(floor(q+sin(q.yx)));
   float cluster=hash(floor(q*.14));
   c*=.71+.52*cluster+.59*(leaf-.5)+.15*sin(q.y+sin(q.x));
   c+=vec3(.034,.035,.005)*step(.62,leaf);
 }else if(k==147.){
   vec2 grid=abs(fract(coord)-.5);
   float fade=1.-smoothstep(.095,.62,max(fwidth(coord.x),fwidth(coord.y)));
   c*=1.+.08*(hash(floor(coord))-.5)-fade*.24*smoothstep(.48,.5,max(grid.x,grid.y));
 }else if(k==148.){
   c*=.95+.082*hash(floor(world.xz*46.))+.107*hash(floor(world.xz*3.65));
   c+=vec3(.009,.008,.006)*sin(world.x*1.43+world.z*.93);
   c*=.816+.36*hash(floor(world.xz*21.))+ .012*cos(world.x*3.126+cos(world.z)*2.832);
 }else if(k==158.){
   vec4 panel=texture2D(marks,vec2(coord.x,coord.y/6.));
   if(panel.a<.38)discard;
   c*=panel.rgb;
 }else if(k==159.){
   c*=.96+.087*hash(floor(coord*vec2(3.,1.)))+.058*sin(coord.x*64.+sin(coord.y*5.));
   c*=1.-.22*smoothstep(.443,.5,abs(fract(coord.x)-.5));
 }
`

// Only recess the terrain triangles beneath the measured court slabs.
// Keep the public walking surface unchanged outside the museum.
export function fabreSubgrade(x, z, h) {
  if (x < 74 || x > 123 || z < -408 || z > -359) return h
  const u = 0.07428 * (x - 78.45) - 0.997237 * (z + 383.95)
  const v = 0.997237 * (x - 78.45) + 0.07428 * (z + 383.95)
  if (u < -22 || u > 20.46 || v < -2.78 || v > 41.43) return h
  return Math.min(h, 37.48 + 0.0016 * v)
}
