import { walkingSurface } from './terrace-levels.mjs'
import fs from 'node:fs'
import { sites, margin } from '../src/square-sites.js'
import { g as soil } from './mesh.mjs'
import { surfaces } from './survey.mjs'
import { occupied } from './martyrs.mjs'
import { nearBasin } from './place-water.mjs'

// Count each surveyed volume once per search area. A boundary can cross the
// search box even when neither end of the wall is in it. Sample every metre.
const g = (x, z) => walkingSurface(x, z, soil(x, z))
const reports = new Map(JSON.parse(fs.readFileSync('.cache/pass3.json')).rows.map((r) => [r.id, r]))
const specific = [
  [
    'B142758',
    'B138293',
    'B142760',
    'B136807',
    'B136613',
    'B136796',
    'B137074',
    'B136609',
    'B137159',
    'B136981',
  ],
  ['B142760'],
  ['B142758'],
  [],
  [],
  [],
  [],
  [],
  ['B137071'],
]
specific[15] = ['B138222', 'B139043', 'B139045', 'B138306']
specific[21] = ['B140050', 'B139989']
specific[14] = ['B139063']
specific[sites.findIndex((q) => q.name === 'Babote')] = [
  'B139952',
  'B139970',
  'B139984',
  'B139999',
  'B140000',
  'B140028',
  'B140033',
]
const fronts = JSON.parse(fs.readFileSync('.cache/frontages.json'))
const revised = new Set(),
  surveyed = new Set(),
  issues = new Set()
const records = sites.map((q, i) => {
  const changes = new Set([...(specific[i] || []), ...fronts[i].map(([id]) => id)])
  return { q, changes, ids: new Set(changes), lots: [] }
})
for (const [id, faces] of surfaces()) {
  for (const [kind, rings] of faces) {
    if (kind !== 'G') continue
    const all = rings.flat()
    const [l, r, t, b] = [0, 2].flatMap((i) => [
      Math.min(...all.map((p) => p[i])),
      Math.max(...all.map((p) => p[i])),
    ])
    for (const { q, ids, lots } of records) {
      const a = Math.hypot(q.w, q.d) + 5
      if (l > q.x + a || r < q.x - a || t > q.z + a || b < q.z - a) continue
      lots.push({ l, r, t, b, rings })
      if (
        !ids.has(id) &&
        rings.some((ring) =>
          ring.some(([x, , z], i) => {
            const [u, , v] = ring[(i + 1) % ring.length]
            const n = Math.max(1, Math.ceil(Math.hypot(u - x, v - z)))
            for (let k = 0; k < n; k++)
              if (margin(q, x + ((u - x) * k) / n, z + ((v - z) * k) / n) >= -4) return true
            return false
          }),
        )
      )
        ids.add(id)
    }
  }
}
function inside({ l, r, t, b, rings }, x, z) {
  if (x < l || x > r || z < t || z > b) return false
  let flip = false
  for (const ring of rings)
    for (let i = 0; i < ring.length; i++) {
      const [u, , v] = ring[i],
        [a, , c] = ring[(i + 1) % ring.length]
      if (v > z !== c > z && x < ((a - u) * (z - v)) / (c - v) + u) flip = !flip
    }
  return flip
}
const rows = [
  [
    'Lieu',
    'Centre E Lambert 93 (m)',
    'Centre N Lambert 93 (m)',
    'Sol',
    'Échantillons de pente',
    'Pente P90 (%)',
    'Variation maximale sur 2 m, murs inclus (%)',
    'Bâtiments proches',
    'Bâtiments avec intervention',
    'Bâtiments signalés au contrôle général',
    'Identifiants proches',
    'Identifiants avec intervention',
    'Identifiants signalés',
  ],
]
for (const { q, ids, changes, lots } of records) {
  const open = (x, z) =>
    margin(q, x, z) > 0.1 && !lots.some((b) => inside(b, x, z)) && !occupied(x, z) && !nearBasin(x, z)
  const h = Math.ceil(Math.hypot(q.w, q.d))
  const slopes = []
  for (let z = q.z - h; z <= q.z + h; z++)
    for (let x = q.x - h; x <= q.x + h; x++) {
      if (!open(x, z) || !open(x + 1, z) || !open(x, z + 1) || !open(x - 1, z) || !open(x, z - 1)) continue
      slopes.push(50 * Math.hypot(g(x + 1, z) - g(x - 1, z), g(x, z + 1) - g(x, z - 1)))
    }
  slopes.sort((a, b) => a - b)
  if (!slopes.length || !ids.size) throw Error(q.name + ' has insufficient samples')
  for (const id of ids) {
    const r = reports.get(id)
    if (!r || !r.finalCount || !r.pixels?.every((n) => n > 0)) throw Error('Missing review ' + id)
    surveyed.add(id)
  }
  for (const id of changes) revised.add(id)
  const flagged = [...ids].filter((id) => reports.get(id).flags.length)
  for (const id of flagged) issues.add(id)
  const list = (s) => [...s].sort().join(' ')
  rows.push([
    q.name,
    771000 + q.x,
    6279200 - q.z,
    !q.mode ? 'contrôle' : q.mode === 1 ? 'relief' : 'relief et pavage',
    slopes.length,
    slopes[Math.floor(slopes.length * 0.9)].toFixed(1),
    slopes.at(-1).toFixed(1),
    ids.size,
    changes.size,
    flagged.length,
    list(ids),
    list(changes),
    list(flagged),
  ])
}
fs.writeFileSync('Montpellier-places.csv', '\ufeff' + rows.map((row) => row.join(';')).join('\r\n') + '\r\n')
console.log({
  squares: sites.length,
  graded: sites.filter((q) => q.mode).length,
  paved: sites.filter((q) => q.mode > 1).length,
  surveyed: surveyed.size,
  revised: revised.size,
  flagged: issues.size,
  samples: rows.slice(1).reduce((n, row) => n + row[4], 0),
})
