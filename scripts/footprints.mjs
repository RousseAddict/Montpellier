import fs from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { local } from './coords.mjs'
import { contains } from './bounds.mjs'
import { top, ground } from './elevation.mjs'
const cache = (f) => fs.readFileSync('.cache/' + f)
const buildings = cache('surfaces.ndjson').toString().trim().split('\n').map(JSON.parse)
const bd = JSON.parse(cache('features.json')).bd
// One half-metre cell corresponds to a single elevation sample. Work on a
// common projected lattice, allowing several parcels to match one building.
const cols = 12000,
  rows = 5700
const raster = (paths, fn) => {
  const lines = paths.flatMap((r) => r.map(([x, z], i) => [x, z, ...r[(i + 1) % r.length]]))
  const zs = lines.map((p) => p[1])
  for (
    let j = Math.max(0, Math.ceil((900 + Math.min(...zs)) * 2));
    j < Math.min(rows, (900 + Math.max(...zs)) * 2);
    j++
  ) {
    const z = j * 0.5 - 900,
      cuts = []
    for (let [x, y, a, b] of lines) if (y > z != b > z) cuts.push(x + ((z - y) * (a - x)) / (b - y))
    cuts.sort((a, b) => a - b)
    for (let i = 1; i < cuts.length; i += 2) {
      const end = Math.min(cols, Math.ceil((900 + cuts[i]) * 2))
      for (let k = Math.max(0, Math.ceil((900 + cuts[i - 1]) * 2)); k < end; k++)
        fn(j * cols + k, k * 0.5 - 900, z)
    }
  }
}
const cad = new Uint8Array(cols * rows),
  ign = new Uint16Array(cols * rows),
  built = new Uint8Array(cols * rows)
const cadastral = JSON.parse(gunzipSync(cache('cadastre.json.gz'))).features
for (let f of cadastral)
  for (let rings of f.geometry.coordinates) {
    let [x, z] = local(rings[0][0])
    if (x < -1200 || z < -1100 || x > 5300 || z > 2100) continue
    raster(
      rings.map((r) => r.map(local)),
      (k) => (cad[k] = 1),
    )
  }
for (let [i, [p, , id, holes]] of bd.entries()) raster([p, ...holes], (k) => (ign[k] = i + 1))
const out = [],
  infill = []
function inspect(id, paths) {
  let cells = 0,
    observed = 0,
    cadastral = 0,
    sumX = 0,
    sumZ = 0,
    tall = 0,
    adjacent = 0
  const links = new Map()
  for (let path of paths)
    raster(path, (k, x, z) => {
      cells++
      sumX += x
      sumZ += z
      if (ign[k]) {
        observed++
        links.set(ign[k], (links.get(ign[k]) || 0) + 1)
      }
      if (cad[k]) cadastral++
      if (top(x, z) - ground(x, z) > 2.35) tall++
      if (built[k]) adjacent++
    })
  if (!cells) throw Error('empty geometry ' + id)
  const keys = [...links].sort((a, b) => b[1] - a[1])
  const source = bd[keys[0]?.[0] - 1]
  const ratio = (count) => Math.round((100 * count) / cells)
  return {
    id,
    x: +(sumX / cells).toFixed(2),
    z: +(sumZ / cells).toFixed(2),
    area: cells / 4,
    cadastre: ratio(cadastral),
    ign: ratio(observed),
    raised: ratio(tall),
    overlap: ratio(adjacent),
    match: source?.[2] || '',
    dominant: ratio(keys[0]?.[1] || 0),
    floors: source?.[1].nombre_d_etages || 0,
    nature: source?.[1].nature || '',
  }
}
for (let [id, f] of buildings) {
  const paths = f.filter((a) => a[0] === 'G').map((a) => a[1].map((r) => r.map(([x, , z]) => [x / 100, z / 100])))
  out.push(inspect(id, paths))
  for (let p of paths) raster(p, (k) => (built[k] = 1))
}
// Retain additions only with independent support. A survey roof projecting
// over the polygon is insufficient evidence on its own.
for (let [line, p, id, holes] of bd) {
  if (!p.hauteur || p.hauteur < 3.2 || line.length < 4) continue
  let cells = 0,
    hits = 0
  raster([line, ...holes], (k) => {
    cells++
    if (built[k]) hits++
  })
  if (cells < 100 || hits / cells > 0.07) continue
  const result = inspect(id, [[line, ...holes]])
  if (!contains(result.x, result.z) || result.raised < 64 || (result.cadastre < 16 && result.raised < 86)) continue
  if (Math.hypot(result.x - 24, result.z + 19) < 95) continue
  const levels = [],
    base = []
  raster([line, ...holes], (k, x, z) => {
    base.push(ground(x, z))
    levels.push(top(x, z))
  })
  const median = (a) => a.sort((a, b) => a - b)[Math.floor(a.length / 2)]
  let y = median(base),
    h = median(levels)
  if (h - y < 2.65 || Math.abs(p.hauteur - (h - y)) > Math.max(p.hauteur * 0.62, 6)) continue
  const eave = p.altitude_maximale_toit
  const roof = Math.abs(eave - h) < 1.75 ? eave : h
  let geo = [line, ...holes].map((r) => r.slice(0, -1).map(([x, z]) => [x, y, z].map((v) => Math.round(v * 100))))
  let upper = geo.map((r) => r.map(([x, , z]) => [x, Math.round(roof * 100), z]))
  let faces = [
    ['G', geo],
    ['R', upper],
  ]
  for (let [j, r] of geo.entries())
    for (let i = 0; i < r.length; i++) {
      const k = (i + 1) % r.length
      faces.push(['W', [[r[i], r[k], upper[j][k], upper[j][i]]]])
    }
  infill.push([id, faces])
  out.push(result)
  raster([line, ...holes], (k) => (built[k] = 1))
}
fs.writeFileSync('.cache/infill.ndjson', infill.map((b) => JSON.stringify(b)).join('\n') + '\n')
fs.writeFileSync('.cache/pass1.json', JSON.stringify(out))
const totals = out.filter((r) => r.ign >= 75 || r.cadastre >= 75)
console.log({
  checked: out.length,
  added: infill.length,
  areaCovered75: totals.length,
  weak: out.filter((r) => r.raised < 30).length,
})
console.log(
  'Weakest height support',
  out
    .filter((r) => r.area > 50 && r.raised < 30)
    .slice(0, 8)
    .map((r) => [r.id, r.cadastre, r.ign, r.raised, r.area]),
)
