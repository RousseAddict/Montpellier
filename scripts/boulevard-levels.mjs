import fs from 'node:fs'
import { gunzipSync } from 'node:zlib'

// During regeneration the new routes precede places.bin. A fresh checkout
// already carries those same routes in the published city archive.
const { routes } = fs.existsSync('.cache/transit.json')
  ? JSON.parse(fs.readFileSync('.cache/transit.json'))
  : JSON.parse(gunzipSync(fs.readFileSync('assets/places.bin'))).transit
const clip = (t) => Math.min(1, Math.max(0, t))
// Surveyed street levels along République, Jeu-de-Paume, Ledru-Rollin
// and Vialleton. The same cross section serves both tracks on the grade.
const nodes = [
  [65, 349, 25.98],
  [38, 337, 25.88],
  [3, 319, 25.75],
  [-58, 286, 26.14],
  [-102, 264, 26.55],
  [-122, 254, 26.95],
  [-143, 243, 27.59],
  [-181, 221, 27.93],
  [-219, 202, 27.96],
  [-254, 186, 28.05],
  [-276, 176, 28.18],
  [-311, 155, 28.65],
  [-349, 131, 29.23],
  [-386, 108, 29.88],
  [-409, 84, 30.31],
  [-434, 55, 30.71],
  [-461, 19, 31.53],
  [-486, -13, 32.81],
  [-498, -31, 33.19],
  [-510, -63, 34.18],
  [-537, -130, 38.26],
  [-554, -182, 41.88],
  [-561, -211, 43.17],
  [-564, -245, 43.72],
  [-566, -287, 44.03],
  [-563, -310, 44.34],
  [-559, -369, 45.17],
  [-557, -390, 45.33],
  [-554, -413, 44.49],
  [-552, -445, 42.71],
]
export function nearest(path, x, z) {
  let d = Infinity,
    hit
  for (let i = 1; i < path.length; i++) {
    const [a, b] = path[i - 1],
      [u, v] = path[i]
    if (Math.abs(x - a) > d + 5 || Math.abs(z - b) > d + 5) continue
    const dx = u - a,
      dz = v - b,
      t = clip(((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz || 1))
    const X = a + t * dx,
      Z = b + t * dz,
      D = Math.hypot(x - X, z - Z)
    if (D < d) {
      d = D
      hit = { x: X, z: Z, d, i, t }
    }
  }
  return hit
}
function corridor(n, accept, knots) {
  const tracks = routes
    .filter((r) => r.n === n)
    .map((r) => r.path.filter(([x, z]) => accept(x, z)))
    .filter((p) => p.length > 6)
  const [a, b] = tracks
  let path = []
  for (const [x, z] of a) {
    const hit = nearest(b, x, z)
    if (hit.d > 5.2 || hit.d < 2.4) continue
    const p = [(x + hit.x) / 2, (z + hit.z) / 2]
    if (!path.length || Math.hypot(p[0] - path.at(-1)[0], p[1] - path.at(-1)[1]) > 1.7) path.push(p)
  }
  // Smooth the offset through the flared mouths of the junctions.
  for (let k = 0; k < 2; k++)
    path = path.map((p, i) =>
      p.map((q, j) => q * 0.5 + 0.25 * ((path[i - 1] || p)[j] + (path[i + 1] || p)[j])),
    )
  const m = [0]
  for (let i = 1; i < path.length; i++)
    m.push(m[i - 1] + Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]))
  const at = ({ i, t }) => m[i - 1] + t * (m[i] - m[i - 1])
  const profile = knots.map(([x, z, y]) => [at(nearest(path, x, z)), y])
  const points = path.map(([x, z], i) => {
    const h = profile.findIndex(([s]) => s >= m[i])
    const before = path[i - 1] || path[i],
      after = path[i + 1] || path[i],
      angle = Math.atan2(after[1] - before[1], after[0] - before[0])
    const y =
      h < 0
        ? profile.at(-1)[1]
        : h === 0
          ? profile[0][1]
          : profile[h - 1][1] +
            ((profile[h][1] - profile[h - 1][1]) * (m[i] - profile[h - 1][0])) /
              (profile[h][0] - profile[h - 1][0])
    return { x, z, y, s: m[i], angle }
  })
  return { tracks, path, points, length: m.at(-1) }
}
export const west = corridor(4, (x, z) => x < 69 && z < 355 && z > -443 && z > -100 + x * 0.66, nodes)
const corum = corridor(4, (x, z) => x > 146 && x < 277 && z < -619, [
  [145, -633, 23.87],
  [166, -640, 22.29],
  [184, -650, 21.52],
  [206, -661, 21.33],
  [243, -682, 21.21],
  [276, -696, 21.19],
])
const beauxArts = corridor(2, (x, z) => x > 169 && x < 278 && z < -658 && z > -703, [
  [168, -683, 21.32],
  [193, -679, 21.24],
  [220, -686, 21.31],
  [256, -698, 21.18],
  [277, -687, 21.21],
])
export const corridors = [west, corum, beauxArts]
const cells = new Map()
const cell = (x, z) => Math.floor(x / 16) * 4096 + Math.floor(z / 16)
for (const r of corridors)
  for (const p of r.points) {
    for (let i = -1; i < 2; i++)
      for (let j = -1; j < 2; j++)
        cells.set(
          cell(p.x + 16 * i, p.z + 16 * j),
          new Set([...(cells.get(cell(p.x + 16 * i, p.z + 16 * j)) || []), r]),
        )
  }
export function streetProfile(x, z) {
  const list = cells.get(cell(x, z))
  if (!list) return
  let found
  for (const r of list) {
    const h = nearest(r.path, x, z)
    if (h.d > 13 || (found && h.d >= found.d)) continue
    const a = r.points[h.i - 1],
      b = r.points[h.i],
      t = h.t
    found = { d: h.d, s: a.s + t * (b.s - a.s), y: a.y + (b.y - a.y) * t, r }
  }
  return found
}
export function trackLevel(x, z, h) {
  const p = streetProfile(x, z)
  if (!p) return h
  const fade = clip(Math.min((12.6 - p.d) / 5, p.s / 10, (p.r.length - p.s) / 10))
  return h + (p.y - h) * fade * fade * (3 - 2 * fade)
}
