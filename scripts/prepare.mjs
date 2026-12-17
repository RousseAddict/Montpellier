import { plazaLevel } from '../src/sarrail-ground.js'
import { southLevel } from './pertuisanes-levels.mjs'
import { campanLevel } from './campan-levels.mjs'
import { verdunLevel } from './verdun-levels.mjs'
import { poitevineLevel } from './poitevine-level.mjs'
import { gardenLevel } from './garden-layout.mjs'
import { pitotLevel } from './pitot-level.mjs'
import { courtyardLevel, fochLevel } from './old-town-levels.mjs'
import { schoolLevel } from './medecine-levels.mjs'
import { operaLevel } from './opera-levels.mjs'
import { gradeSquares } from './square-grades.mjs'
import { walkingLevel } from './grades.mjs'
import fs from 'node:fs'
import { gzipSync, gunzipSync } from 'node:zlib'
import sharp from 'sharp'
import { local, X, Y } from './coords.mjs'
import { contains, rings } from './bounds.mjs'
import { ground, top } from './elevation.mjs'
const data = (f) => JSON.parse(fs.readFileSync('.cache/' + f + '.json')).features
const merged = (n) => [...new Map([...data(n), ...data('port_' + n)].map((f) => [f.id, f])).values()]
const round = (a) => Math.round(a * 10) / 10
const xy = (p) => local(p).map(round)
const raw = fs.readFileSync('.cache/surfaces.ndjson', 'utf8').trim().split('\n').map(JSON.parse)
const roads = [],
  tram = [],
  addr = [],
  trees = [],
  bd = new Map(),
  streets = {}
for (let { geometry: g, properties: p } of merged('troncon_de_route')) {
  const line = g.coordinates.map(xy)
  const name = p.nom_voie_ban_gauche || p.nom_voie_ban_droite
  const pts = line.filter(([x, z]) => contains(x, z))
  if (!pts.length || !name || +p.position_par_rapport_au_sol < 0) continue
  ;(streets[name] ??= []).push(...pts)
}
for (let [n, points] of Object.entries(streets)) {
  const x = points.reduce((s, p) => s + p[0], 0) / points.length,
    z = points.reduce((s, p) => s + p[1], 0) / points.length
  const [a, b] = points.sort((i, j) => Math.hypot(i[0] - x, i[1] - z) - Math.hypot(j[0] - x, j[1] - z))[0]
  roads.push([n, Math.round(a), Math.round(b)])
}
for (let r of gunzipSync(fs.readFileSync('.cache/adr.gz')).toString().split('\n')) {
  if (!r.startsWith('34172_')) continue
  const f = r.split(';'),
    x = round(f[10] - X),
    z = round(Y - f[11])
  if (contains(x, z)) addr.push([f[2] + f[3] + ' ' + f[4], x, z])
}
for (let { geometry: g, properties: p } of merged('troncon_de_voie_ferree')) {
  if (p.nature !== 'Tramway' || +p.position_par_rapport_au_sol < 0) continue
  const l = g.coordinates.map(xy)
  if (l.some(([x, z]) => contains(x, z))) tram.push([p.nombre_de_voies, l])
}
for (let { geometry: g, properties: p } of data('trees')) {
  let [x, z] = xy(g.coordinates)
  if (!contains(x, z)) continue
  const elm = x > 10 && x < 160 && z > -110 && z < 18
  let heights = []
  for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) heights.push(top(x + i, z + j) - ground(x, z))
  let h = heights.sort((a, b) => a - b)[20]
  if (elm) h = 7.6
  else if (h < 3 || h > 26) h = 6.5
  trees.push([x, z, round(h), p.nom_commun || ''])
}
for (let name of fs
  .readdirSync('.cache')
  .filter((n) => (n.startsWith('bat3') || n === 'port_batiment.json') && n.endsWith('.json'))) {
  const src = JSON.parse(fs.readFileSync('.cache/' + name))
  if (src.numberMatched > src.numberReturned) throw Error(name + ' truncated')
  for (let f of src.features) {
    const line = f.geometry.coordinates[0][0].map(xy)
    if (line.length > 2 && contains(...line[0]))
      bd.set(f.id, [line, f.properties, f.id, f.geometry.coordinates[0].slice(1).map((r) => r.map(xy))])
  }
}
fs.writeFileSync('.cache/features.json', JSON.stringify({ tram, trees, bd: [...bd.values()] }))
const transit = JSON.parse(fs.readFileSync('.cache/transit.json'))
const meta = {
  addr,
  roads,
  rings,
  transit,
  stats: {
    buildings: raw.length,
    roads: roads.length,
    addresses: addr.length,
    trees: trees.length,
    check: bd.size,
    tram: tram.length,
  },
}
console.log(meta.stats)
fs.writeFileSync('assets/places.bin', gzipSync(JSON.stringify(meta)))
const grid = Buffer.alloc(3001 * 1426 * 2)
for (let j = 0; j <= 1425; j++)
  for (let i = 0; i <= 3000; i++) {
    let x = i * 2 - 900,
      z = j * 2 - 900,
      h = ground(x, z)
    // Smooth two returns inside a recessed entrance in the square.
    if (x >= 10 && x <= 14 && z >= -36 && z <= -30) h = (ground(8, z) + ground(16, z)) / 2
    // Bare-earth interpolation rounds off this vertical retaining wall. Cut
    // underneath the surveyed edge so terrain cannot obscure the stairs.
    if (x > 1464 && x < 1494 && z > 12 && z < 127) {
      let u = -(x - 1480.7) * 0.084 + (z - 70.28) * 0.9965,
        v = -(x - 1480.7) * 0.9965 - (z - 70.28) * 0.084
      if (Math.abs(u) < 49 && v > -3.3) h = 9.1
    }
    if (h === 0) h = ground(x - 4, z + 2) || ground(x + 4, z - 2) || 14
    h = walkingLevel(x, z, h)
    grid.writeUInt16LE(Math.round(h * 100), (j * 3001 + i) * 2)
  }
gradeSquares(grid)
for (let x = -540; x <= -372; x += 2)
  for (let z = -612; z <= -470; z += 2) {
    const at = (z + 900) * 3001 + x + 900
    grid.writeUInt16LE(Math.round(100 * schoolLevel(x, z, grid.readUInt16LE(at) / 100)), at)
  }
for (let x = -238; x <= 8; x += 2)
  for (let z = -378; z <= 198; z += 2) {
    const at = (z + 900) * 3001 + x + 900
    grid.writeUInt16LE(Math.round(100 * operaLevel(x, z, grid.readUInt16LE(at) / 100)), at)
  }
for (const [xmin, xmax, zmin, zmax, adjust] of [
  [56, 236, -62, 266, verdunLevel],
  [52, 108, -166, -74, plazaLevel],
  [-490, -234, -320, -258, fochLevel],
  [-502, -398, -482, -404, courtyardLevel],
  [-168, -122, 164, 222, courtyardLevel],
  [-550, -438, -234, -150, poitevineLevel],
  [-724, -476, -750, -504, gardenLevel],
  [-778, -678, -502, -408, pitotLevel],
  [336, 592, 4, 160, southLevel],
  [160, 372, -32, 232, campanLevel],
])
  for (let x = xmin; x <= xmax; x += 2)
    for (let z = zmin; z <= zmax; z += 2) {
      const at = (z + 900) * 3001 + x + 900
      grid.writeUInt16LE(Math.round(100 * adjust(x, z, grid.readUInt16LE(at) / 100)), at)
    }
fs.writeFileSync('assets/heights.bin', gzipSync(grid))
if (!process.argv.includes('--grid'))
  for (let n = 0; n < 2; n++) {
    let items = []
    for (let j = 0; j < 4; j++)
      for (let i = 0; i < 2; i++)
        items.push({
          input: '.cache/tile' + (-900 + n * 1200 + i * 600) + '_' + (-900 + j * 450) + '.jpg',
          left: i * 3000,
          top: j * 2250,
        })
    const photo = await sharp({ create: { width: 6000, height: 9000, channels: 3, background: 'white' } })
      .composite(items)
      .removeAlpha()
      .png()
      .toBuffer()
    await sharp(photo)
      .resize(3640, 4095, { fit: 'fill' })
      .webp({ quality: 91, effort: 5 })
      .toFile('assets/ortho' + n + '.webp')
  }
if (!process.argv.includes('--grid'))
  await sharp('.cache/wide.jpg').resize(3072).webp({ quality: 80 }).toFile('assets/backdrop.webp')

if (!process.argv.includes('--grid'))
  for (let n = 0; n < 2; n++) {
    let items = []
    const w = n ? 960 : 1350,
      h = w * 0.8
    for (let j = 0; j < 4; j++)
      for (let i = 0; i < 3; i++) {
        const file = '.cache/port' + (750 + n * 2250 + i * 750) + '_' + (-450 + j * 600) + '.jpg'
        const input = await sharp(file).resize(w, h).png().toBuffer()
        items.push({ input, left: i * w, top: j * h })
      }
    const mosaic = await sharp({ create: { width: w * 3, height: h * 4, channels: 3, background: 'white' } })
      .composite(items)
      .removeAlpha()
      .png()
      .toBuffer()
    await sharp(mosaic)
      .resize(w * 3, Math.min(4095, h * 4), { fit: 'fill' })
      .webp({ quality: n ? 84 : 91, effort: 5 })
      .toFile('assets/port' + n + '.webp')
  }
