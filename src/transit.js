import { TramFront } from 'lucide'
export { TramFront }
const $ = (id) => document.getElementById(id)
export function tramLayer(data, engine, select) {
  const canvas = $('routeMap'),
    ctx = canvas.getContext('2d')
  const panel = $('transit'),
    list = $('stations'),
    group = $('lines')
  let line = 0
  const options = data.stations.map((s) => ({ ...s, type: 'Tram ' + s.lines.join(' · '), rank: 3 }))
  const colors = new Map(data.lines.map((r) => [r.n, r.color]))
  const project = (x, z) => {
    const p = engine.project(x, engine.ground(x, z) + 1, z)
    return [(0.5 + 0.5 * p.x) * innerWidth, (0.5 - 0.5 * p.y) * innerHeight, p.z]
  }
  function render() {
    if (panel.hidden) return
    const k = Math.min(2, devicePixelRatio)
    canvas.width = innerWidth * k
    canvas.height = innerHeight * k
    ctx.scale(k, k)
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    const active = data.routes.filter((r) => !line || r.n === line)
    const paths = active.map((r) => {
      let path = new Path2D(),
        pen = false
      for (let [x, z] of r.path) {
        let [u, v, w] = project(x, z)
        if (w > 1 || w < -1) {
          pen = false
          continue
        }
        if (pen) path.lineTo(u, v)
        else path.moveTo(u, v)
        pen = true
      }
      return [path, colors.get(r.n)]
    })
    for (let outer of [true, false])
      for (let [path, color] of paths) {
        ctx.lineWidth = outer ? 6 : 3.35
        ctx.strokeStyle = outer ? '#fff9' : color
        ctx.stroke(path)
      }
    ctx.font = '600 12px DM, sans-serif'
    const boxes = []
    for (let s of options) {
      if (line && !s.lines.includes(line)) continue
      let [x, y, z] = project(s.x, s.z)
      if (x < 5 || y < 5 || x > innerWidth - 5 || y > innerHeight - 5 || z < -1 || z > 1) continue
      ctx.beginPath()
      ctx.arc(x, y, 6.4, 0, Math.PI * 2)
      ctx.fillStyle = 'white'
      ctx.fill()
      ctx.strokeStyle = colors.get(line || s.lines[0])
      ctx.lineWidth = 3
      ctx.stroke()
      if (!$('pin').hidden && $('pin').textContent === s.name) continue
      const name = s.name.split(' - ')[0],
        width = ctx.measureText(name).width + 18
      let left = Math.max(4, Math.min(x - width / 2, innerWidth - width - 4))
      if (boxes.some(([l, r, v]) => Math.abs(v - y) < 28 && left < r && l < left + width)) continue
      boxes.push([left, left + width, y])
      ctx.beginPath()
      ctx.roundRect(left, y - 36, width, 22, 9)
      ctx.fillStyle = '#111d2aee'
      ctx.fill()
      ctx.fillStyle = 'white'
      ctx.fillText(name, left + 9, y - 21)
    }
  }
  function setLine(n) {
    line = n
    for (let [i, b] of Array.from(group.children).entries()) b.setAttribute('aria-pressed', String(i === n))
    list.replaceChildren(new Option('Choose a station', ''))
    for (let [i, p] of options.entries()) if (!n || p.lines.includes(n)) list.add(new Option(p.name, i))
    render()
  }
  for (let r of [{ n: 0 }, ...data.lines]) {
    let b = document.createElement('button')
    b.textContent = r.n || 'All'
    b.style.backgroundColor = r.color || '#334957'
    b.title = r.name || 'All lines'
    b.setAttribute('aria-label', r.n ? 'Line ' + r.n : 'All lines')
    if (r.n === 3) b.style.color = '#18242d'
    b.onclick = () => setLine(r.n)
    group.append(b)
  }
  list.onchange = () => {
    if (list.value !== '') select(options[Number(list.value)])
  }
  function toggle(on) {
    panel.hidden = canvas.hidden = !on
    $('tram').classList.toggle('active', on)
    $('tram').setAttribute('aria-pressed', String(on))
    if (on) setLine(line)
  }
  $('tram').onclick = () => toggle(panel.hidden)
  $('closeTram').onclick = () => toggle(false)
  return { options, render, toggle }
}
