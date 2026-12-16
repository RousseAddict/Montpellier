import { polygon, beam, tier, post, frame, quad, tint, cos, sin } from './mesh.mjs'
import { windowBay, ivory, buff, both } from './dressed-stone.mjs'
// Pans selected against BD ORTHO. Do not sample the shadowed ground image
// through the pitched tiles. Zinc at the bank and the rotunda stays separate.
const clay = [0xc88562, 0xc68a6d, 0xc28264, 0xcc9072, 0xd29774, 0xc68666, 0xcf9069, 0xc38a6d]
export const roofInfill = new Set([
  'B140080',
  'B140087',
  'B140094',
  'B140100',
  'B140137',
  'B140115',
  'B140106',
  'B140132',
  'B140122',
  'B140110',
  'B140138',
  'B140112',
  'B140228',
  'B140204',
  'B140158',
  'B140154',
  'B140211',
  'B140203',
  'B140253',
  'B107442',
  'B107286',
  'B107376',
  'B107551',
  'B107567',
  'B139072',
  'B140075',
])
function gradient(r) {
  const [x, y, z] = r[0]
  let dx = 0,
    dz = 0,
    area = 0
  for (let i = 1; i < r.length - 1; i++) {
    const [u, v, w] = r[i],
      [a, b, c] = r[i + 1]
    const det = (u - x) * (c - z) - (w - z) * (a - x)
    if (Math.abs(det) <= area) continue
    dx = ((v - y) * (c - z) - (b - y) * (w - z)) / det
    dz = ((b - y) * (u - x) - (v - y) * (a - x)) / det
    area = Math.abs(det)
  }
  return [dx, dz]
}
export function finish(id, i, r) {
  const [dx, dz] = gradient(r),
    slope = Math.hypot(dx, dz)
  if (
    id === 'B140853' &&
    i >= 95 &&
    r.every(([x, y, z]) => y > 54.72 && Math.hypot(x - 65.7, z + 4.3) < 4.55)
  )
    return 'dome'
  if (
    id === 'B140230' ||
    (id === 'B140156' && slope > 0.07) ||
    (id === 'B140141' && r.every(([x, y, z]) => x + 0.63 * z < 126))
  )
    return 'zinc'
  if (id === 'B140072' || id === 'B107369' || id === 'B140207' || slope < 0.087) return 'flat'
  return 'clay'
}
// The bank dormers sit on the two actual eaves. Their planes are set back
// slightly to let the zinc apron continue uninterrupted below each sill.
function upperLights(a, b, count) {
  const [x, z] = a,
    [X, Z] = b,
    l = Math.hypot(X - x, Z - z)
  const f = frame((X + x) * 0.5, (Z + z) * 0.5, Math.atan2(Z - z, X - x))
  for (let j = 0; j < count; j++) {
    const u = ((j + 0.5) / count - 0.5) * l
    // The sill must clear the projected apron at its lowest point.
    f.box(u, 54.491, -0.657, 1.551, 1.85, 2.266, 0x535b68)
    f.box(u, 54.463, 0.359, 1.675, 0.144, 0.491, 0x8e969a)
    windowBay(f, u, 54.735, 0.497, 0.954, 1.439, 'arch', 0x394453, 0xa8b0ae)
    for (let s of both) {
      const q = (r, d) => f.point(u + s * r * 0.846, 56.657 - r * 0.365, d)
      quad(q(0, 0.627), q(1, 0.627), q(1, -1.907), q(0, -1.907), 0x485366)
      beam(q(0, 0.627), q(1, 0.627), 0.05, ivory)
    }
  }
}
// Coordinates in metres read from the aerial image. Clamp the base to the
// plane below each vent rather than the maximum height of its building.
const stacks = {
  B140080: [
    [31, 46],
    [30.3, 43.1],
    [35, 35],
  ],
  B140853: [
    [74.1, -9.5],
    [72.42, 4.5],
  ],
  B140103: [
    [63, 31.9],
    [56.84, 42.56],
  ],
  B140125: [
    [88.85, 22.01],
    [76.5, 16.1],
  ],
  B140113: [[86.96, -18.16]],
  B140164: [[125.73, -21.65]],
  B140199: [
    [134.33, -10.14],
    [140.21, -11.96],
  ],
  B140226: [
    [143.93, 10.18],
    [148.49, 12.15],
  ],
  B140165: [[159.53, 5.24]],
  B140149: [[97.58, 43.34]],
  B140135: [
    [114, 43.2],
    [118.7, 44.96],
  ],
  B140124: [[108.12, 68.28]],
  B140071: [[106.19, 121.63]],
  B140114: [[114, 85.23]],
  B140142: [[125.41, 92.34]],
  B140123: [[142.51, 126.32]],
  B107506: [[161.21, 164.75]],
  B107482: [[128.1, 167]],
  B107279: [[148.01, 184.04]],
}
function heightAt(x, z, roofs) {
  let top = -Infinity
  for (const [, [r]] of roofs) {
    let hit = false
    for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
      const [a, , b] = r[i],
        [c, , d] = r[j]
      if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) hit = !hit
    }
    if (hit) {
      const [u, y, v] = r[0],
        [dx, dz] = gradient(r)
      top = Math.max(top, y + (x - u) * dx + (z - v) * dz)
    }
  }
  return top
}
// Survey vertices along Boussairolles, place de la Comédie, the three
// facets of the round corner and Baudin. Carry the lower pitch over
// the projecting cornice with one shared gutter around the whole front.
const bankEaves = [
  [114.1, -24.1, -0.52, 0.39],
  [100.49, -42.23, -0.966, -0.174],
  [108.51, -47.28, -0.345, -0.572],
  [109.63, -47.85, -0.216, -0.646],
  [110.75, -48.07, -0.011, -0.683],
  [111.77, -47.94, 0.161, -0.658],
  [136.13, -39.12, 0.224, -0.617],
]
export function bankApron() {
  const rim = bankEaves.map(([x, z, dx, dz]) => [x + dx, 54.447, z + dz])
  for (let i = 0; i < rim.length - 1; i++) {
    const a = rim[i],
      b = rim[i + 1],
      at = (j, h, d) => [bankEaves[j][0] + d * bankEaves[j][2], h, bankEaves[j][1] + d * bankEaves[j][3]]
    quad(at(i, 54.39, 0), at(i + 1, 54.39, 0), at(i + 1, 54.39, 1), at(i, 54.39, 1), buff)
    quad(a, b, at(i + 1, 54.375, 1), at(i, 54.375, 1), 0x51606a)
    beam(a, b, 0.074, 0x7e8589, 8)
    for (const [y, s] of [
      [54.292, 0.84],
      [54.153, 0.732],
    ])
      beam(at(i, y, s), at(i + 1, y, s), 0.104, ivory, 8)
  }
  return rim
}
function bankPitches(faces) {
  const rim = bankApron()
  return faces.map(([k, paths], i) => {
    if (k === 'R' && i <= 50)
      return [
        k,
        paths.map((r) =>
          r.map((p) => {
            const j = bankEaves.findIndex(([x, z]) => p[0] === x && p[2] === z && p[1] < 55)
            return j < 0 ? p : rim[j]
          }),
        ),
      ]
    // Slope the cheeks of the small rooflight back from its existing
    // footprint. The rooflight and the main zinc pitches meet at the ridge.
    if (i === 58 || (i >= 22 && i <= 26))
      return [
        k,
        paths.map((r) =>
          r.map(([x, y, z]) => (y < 59.45 ? [x, y, z] : [x + 0.38 * (115 - x), y, z + 0.38 * (-38.44 - z)])),
        ),
      ]
    return [k, paths]
  })
}
export function southRoof(id, faces) {
  if (id === 'B140230') faces = bankPitches(faces)
  const seen = new Set()
  const clayColor = clay[Number(id.slice(1)) % clay.length]
  const roofs = faces.filter(([k]) => k === 'R')
  const out = faces.map(([kind, rings], i) => {
    const r = rings[0],
      high = Math.max(...r.map((p) => p[1])),
      low = Math.min(...r.map((p) => p[1]))
    if (kind === 'W' && low > 43 && high - low < 4.77) {
      // The sides of roof lanterns and chimneys cannot carry a strip of shops.
      const [x, , z] = r[0],
        [a, , b] = r.reduce((p, q) =>
          Math.hypot(p[0] - x, p[2] - z) > Math.hypot(q[0] - x, q[2] - z) ? p : q,
        )
      const shade = id === 'B140230' ? 0x565f6f : id === 'B140072' ? 0xb1ac9e : 0xd2be9d
      polygon(rings, ([u, y, v]) => [(u - x) * (a - x) + (v - z) * (b - z), y], shade, 251)
      return ['modelled', rings]
    }
    if (kind !== 'R') return [kind, rings]
    const type = finish(id, i, r)
    const [x, , z] = r[0],
      [dx, dz] = gradient(r)
    const a = Math.hypot(dx, dz) < 0.024 ? 0.58 : Math.atan2(dx, -dz)
    const uv = ([u, , v]) => [(u - x) * cos(a) + (v - z) * sin(a), (v - z) * cos(a) - (u - x) * sin(a)]
    if (id === 'B140230' && (i === 51 || (i >= 53 && i <= 58) || i === 60)) {
      const glass = i === 58 || (i >= 53 && i <= 56)
      polygon(rings, ([u, , v]) => [u, v], glass ? 0x839392 : 0xb8b2a5, glass ? 183 : 251, uv)
      for (let j = 0; j < r.length; j++) beam(r[j], r[(j + 1) % r.length], 0.064, 0xccc7b8, 6)
      if (i === 58)
        for (let j = 1; j < 6; j++) {
          const cut = (a, b) => r[a].map((p, n) => p + ((r[b][n] - p) * j) / 6)
          beam(cut(2, 1), cut(3, 4), 0.043, 0xe0d8c4, 5)
        }
      return ['modelled', rings]
    }
    if (type === 'zinc')
      polygon(rings, ([u, y, v]) => [u, v], id === 'B140141' ? 0x909599 : 0x596371, 247, uv)
    if (type === 'flat') polygon(rings, ([u, y, v]) => [u, v], id === 'B140072' ? 0xb9b5a9 : 0xb4a695, 86)
    if (type === 'clay') {
      polygon(rings, ([u, y, v]) => [u, v], clayColor, id === 'B140080' ? 207 : 249)
      tier(1)
      for (let k = 0; k < r.length; k++) {
        const p = r[k],
          q = r[(k + 1) % r.length],
          l = Math.hypot(q[0] - p[0], q[2] - p[2])
        if (l < 1.274 || high - low < 0.421) continue
        const key = [p.join(), q.join()].sort().join('|')
        if (seen.has(key)) continue
        const ridge = Math.min(p[1], q[1]) > high - 0.109,
          hip = Math.abs(p[1] - q[1]) > 1.1 && l > 3.5
        if (!ridge && !hip) continue
        seen.add(key)
        beam(p, q, ridge ? 0.122 : 0.079, tint(clayColor, ridge ? 1.113 : 1.036), 7)
      }
      tier(0)
    }
    return ['modelled', rings]
  })
  tier(1)
  if (id === 'B140230') {
    upperLights([100.49, -42.23], [114.1, -24.1], 6)
    upperLights([136.1, -39.1], [111.8, -47.9], 7)
    upperLights([108.51, -47.28], [100.49, -42.23], 3)
    upperLights([111.77, -47.94], [109.63, -47.85], 1)
    for (const [a, b] of [
      [
        [100.49, -42.23],
        [102.99, -41.82],
      ],
      [
        [108.51, -47.28],
        [109.4, -45.86],
      ],
      [
        [111.77, -47.94],
        [112.06, -46.13],
      ],
    ]) {
      const [x, z, dx, dz] = bankEaves.find(([x, z]) => x === a[0] && z === a[1])
      beam([x + dx, 54.45, z + dz], [b[0], 56.587, b[1]], 0.061, 0x9da4ac, 7)
    }
    for (const i of [36, 38, 48]) {
      const p = faces[i][1][0].filter(([, h]) => h > 56)
      beam(p[0], p[1], 0.061, 0x858e9a, 6)
    }
  }
  for (let [x, z] of stacks[id] || []) {
    const base = heightAt(x, z, roofs)
    if (!Number.isFinite(base)) continue
    const f = frame(x, z, 0.999)
    f.box(0, base - 0.334, 0, 0.752, 1.096, 0.49, 0xd7c5ac, 250)
    f.box(0, base + 0.754, 0, 0.868, 0.112, 0.581, buff)
    for (let j of both) {
      const [a, c] = f.p(0.196 * j)
      post(a, base + 0.856, c, 0.116, 0.384, 0x935136, 8, 0.101)
      post(a, base + 1.21, c, 0.127, 0.076, 0x713622, 8)
    }
  }
  tier(0)
  return out
}
