import fs from 'node:fs'
import { execFileSync } from 'node:child_process'
import { local } from './coords.mjs'
import { contains } from './bounds.mjs'
const obj = (name) => JSON.parse(fs.readFileSync('.cache/' + name + 'Tram.json')).features
const gtfs = (name) =>
  execFileSync('unzip', ['-p', '.cache/tam.zip', name + '.txt'], { maxBuffer: 70e6, encoding: 'utf8' })
    .trim()
    .split(/\r?\n/)
    .slice(1)
const csv = (s) => s.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/).map((n) => n.replace(/^"|"$/g, ''))
const active = new Map()
for (let r of gtfs('trips')) {
  const [n, , id] = r.split(',')
  if (/^[1-5]$/.test(n)) active.set(id, +n)
}
const stops = new Map()
for (let row of gtfs('stops')) {
  let [id, , name, , lat, lon] = csv(row)
  const [x, z] = local([lon, lat])
  stops.set(id, { name, x, z, lines: new Set() })
}
for (let row of gtfs('stop_times')) {
  let [trip, , , stop] = row.split(',')
  if (active.has(trip)) stops.get(stop)?.lines.add(active.get(trip))
}
const lines = gtfs('routes')
  .map(csv)
  .filter((r) => r[3] === '0')
  .map(([n, , name, , , color]) => ({ n: +n, name, color: '#' + color }))
  .sort((a, b) => a.n - b.n)
const routes = []
const round = (x) => Math.round(x * 100) / 100
const distance = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1])
const edge = (x, z) =>
  contains(x, z) ||
  [
    [6, 0],
    [-6, 0],
    [0, 6],
    [0, -6],
  ].some(([a, b]) => contains(x + a, z + b))
for (let f of obj('Ligne')) {
  const ps = f.geometry.coordinates.map(local)
  const n = f.properties.num_exploitation
  let path = []
  function cut() {
    if (path.length > 1) routes.push({ n, path })
    path = []
  }
  for (let i = 1; i < ps.length; i++) {
    const a = ps[i - 1],
      b = ps[i],
      steps = Math.max(1, Math.ceil(distance(a, b) / 4))
    for (let j = 0; j < steps; j++) {
      const p = a.map((v, k) => round(v + ((b[k] - v) * j) / steps))
      if (!edge(...p)) {
        cut()
        continue
      }
      if (!path.length || distance(path.at(-1), p) > 0.3) path.push(p)
    }
  }
  cut()
}
const gt = [...stops.values()].filter((s) => s.lines.size)
const platforms = []
for (let f of obj('Arrets')) {
  let [x, z] = local(f.geometry.coordinates).map(round)
  if (!edge(x, z)) continue
  let p = f.properties
  let match = gt.map((s) => [distance([x, z], [s.x, s.z]), s]).sort(([a], [b]) => a - b)[0]
  const n = p.lignes_passantes.split(';').map(Number)
  const d = match[0]
  platforms.push({
    x,
    z,
    name: p.description,
    lines: n,
    gtfsDistance: round(d),
    gtfsLines: d < 48 ? [...match[1].lines] : [],
  })
}
const stations = []
for (let name of new Set(platforms.map((s) => s.name))) {
  const group = platforms.filter((s) => s.name === name)
  const lines = [...new Set(group.flatMap((p) => p.lines))].sort()
  const mid = (k) => round(group.reduce((a, b) => a + b[k], 0) / group.length)
  stations.push({ name, x: mid('x'), z: mid('z'), lines })
}
const objOut = { routes, platforms, stations, lines }
fs.writeFileSync('.cache/transit.json', JSON.stringify(objOut))
console.log(
  'routes',
  routes.length,
  'stops',
  platforms.length,
  stations.length,
  'GTFS match within 48m',
  platforms.filter((p) => p.gtfsDistance < 48).length,
)
console.log(stations.map((p) => [p.name, p.lines.join(''), p.x, p.z]))
