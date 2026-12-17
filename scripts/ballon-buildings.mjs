import { beam, frame, polygon, quad, post, tier, tri, lathe } from './mesh.mjs'
import { elevation, course, windowBay, panelDoor, balcony, wallLight } from './dressed-stone.mjs'
import { glass } from './heritage.mjs'
const chalk = 0xe3d8c4,
  stone = 0xcfc0aa,
  truss = 0xd5d1c5,
  steel = 0x505452
// CityGML wall index, bays and storeys above the basement. Leave the
// Frédéric-Mistral elevations on their original, higher street profile.
const returns = {
  B140264: [
    [0, 4, 5],
    [1, 4, 5],
  ],
  B140267: [[48, 5, 5]],
  B140274: [
    [368, 3, 1],
    [371, 4, 1],
    [382, 2, 2],
    [391, 4, 4],
  ],
  B140271: [[80, 4, 5]],
  B140263: [[76, 3, 5]],
  B140265: [[59, 4, 5]],
  B140262: [[7, 2, 5]],
}
function wall(rings, colour, base) {
  const r = rings[0],
    p = r[0],
    b = r.reduce((a, q) =>
      Math.hypot(a[0] - p[0], a[2] - p[2]) > Math.hypot(q[0] - p[0], q[2] - p[2]) ? a : q,
    )
  const a = Math.atan2(b[2] - p[2], b[0] - p[0])
  const adjusted = rings.map((path) => path.map(([x, y, z]) => [x, y < 31 ? base : y, z]))
  polygon(adjusted, ([x, y, z]) => [(x - p[0]) * Math.cos(a) + (z - p[2]) * Math.sin(a), y], colour, 25)
}
function back(f, n, rows, cap, y, seed) {
  const step = (cap - y - 0.65) / rows,
    pitch = f.w / n,
    b = f.box
  const paint = [0x708282, 0x9aaba1, 0x838883, 0x737f85, 0x667477][seed % 5]
  course(f, cap - 0.59)
  const ground = y < 36.1
  if (ground) {
    b(0, y - 0.32, 0.06, f.w, 0.29, 0.29, stone)
    b(0, y - 0.04, 0.09, f.w, 0.084, 0.36, chalk)
  }
  for (let i = 0; i < n; i++) {
    const u = pitch * (i + 0.5 - n / 2)
    if (ground) {
      if (i === n - 1) panelDoor(f, u, y - 3.46, 0.09, 1.6, 2.94, 0x465353)
      else windowBay(f, u, y - 2.84, 0.062, 1.25, 2.05, 'bars', 0x414749)
    }
    for (let j = 0; j < rows; j++) {
      const raised = j === 1 && rows > 3
      const base = y + j * step + (raised ? 0.18 : 0.53),
        w = Math.min(1.39, pitch * 0.48),
        h = step - (raised ? 0.72 : 1.15)
      tier(0)
      windowBay(f, u, base, 0.067, w, h, j === 1 ? 'cap' : 'plain', 0x40515a, 0xc5c0ad)
      tier(1)
      if (raised) balcony(f, u, base - 0.045, 0.15, w + 0.48)
      if (!raised && j > 0) {
        for (let side of [-1, 1]) {
          const closed = (i * 7 + j * 13 + seed) % 8 === 0
          const width = closed ? w * 0.5 - 0.014 : Math.min(0.45, pitch * 0.5 - w * 0.5 - 0.33)
          const x = u + side * (closed ? w * 0.25 : w * 0.5 + 0.31 + width * 0.5)
          b(x, base, closed ? 0.2 : 0.088, width, h, 0.061, paint)
          for (let k = 0; k < 3; k++)
            b(x, base + 0.067 + k * (h - 0.18) * 0.5, closed ? 0.242 : 0.13, width, 0.073, 0.033, 0xadb1a0)
        }
      }
    }
  }
  tier(1)
  if (ground) wallLight(f, f.w * 0.5 - 0.33, y - 0.89, 0.25)
  for (let s of [-1, 1]) {
    const u = s * (f.w * 0.5 - 0.105)
    post(...f.point(u, y - (ground ? 3.86 : 0), 0.137), 0.064, cap - y + (ground ? 3.7 : -0.17), 0x79766b, 6)
  }
  tier(0)
}
export function ballonFronts(id, faces) {
  if (id === 'B106853') return eastTerrace(faces)
  if (!returns[id]) return faces
  dormers(id, faces)
  const seed = Number(id.slice(-2))
  for (let [i, n, rows] of returns[id]) {
    const [type, rings] = faces[i],
      r = rings[0]
    if (type !== 'W') throw Error('Missing rear wall ' + id + ' ' + i)
    wall(rings, [0xc7b399, 0xc7b9a6, 0xd1b9a4, 0xd8c8b0][seed % 4], 26.7)
    const P = r[0],
      Q = r.reduce((a, q) =>
        Math.hypot(q[0] - P[0], q[2] - P[2]) > Math.hypot(a[0] - P[0], a[2] - P[2]) ? q : a,
      )
    const a = [Q[0], Q[2]],
      b = [P[0], P[2]]
    let f = elevation(a, b)
    if (i === 391) f = elevation([247.16, -133.94], [260.62, -141.62])
    const top = i === 7 ? 51.76 : Math.max(...r.map((v) => v[1]))
    const base =
      i === 391
        ? 36.13
        : i === 7
          ? 32.51
          : seed === 65
            ? 32.4
            : seed === 63
              ? 31.55
              : seed === 71
                ? 32.64
                : 31.97
    back(f, n, rows, top, base, seed)
    faces[i] = ['modelled', rings]
  }
  if (id === 'B140274') {
    const rim = faces.find(([k, [r]]) => k === 'R' && r[0][1] === 36.11)[1][0]
    for (let i = 0; i < rim.length; i++) {
      const a = rim[i],
        b = rim[(i + 1) % rim.length]
      const f = elevation([a[0], a[2]], [b[0], b[2]])
      f.box(0, 36.08, 0, f.w, 0.34, 0.22, stone)
      f.box(0, 36.42, 0, f.w + 0.04, 0.084, 0.29, chalk)
    }
    const annex = frame(263.3, -128.42, -0.52)
    for (let i = 0; i < 3; i++) {
      annex.box(-2.5 + i * 2.1, 36.1, 0, 1.58, 0.47, 3.34, truss)
      annex.box(-2.5 + i * 2.1, 36.57, 0, 1.33, 0.081, 3.11, 0x61767a, 30)
    }
  }
  return faces
}
// The two light roofs have different spans and elevations. Glazing bars,
// sheet laps, the deep cross beams and solid end returns follow each pitch.
function lantern(f, w, d, n, m, y, rise, glassRoof) {
  const p = f.point,
    b = f.box
  const col = glassRoof ? 0x73777a : 0xc2bcab
  for (let i = 0; i < n; i++) {
    const x = w * (i / n - 0.5),
      r = x + w / n
    for (let s of [0, 1]) {
      const u = s ? r : x
      const a = p(u, y, -d / 2),
        z = p(u, y, d / 2),
        h = p((r + x) / 2, y + rise, d / 2),
        k = p((r + x) / 2, y + rise, -d / 2)
      quad(a, z, h, k, glassRoof && i % 2 === 0 ? 0x7c8183 : col, glassRoof ? 86 : 247, i, 0, i + 1, m)
      if (glassRoof) {
        const centre = (u + (x + r) / 2) * 0.5
        b(centre, y + rise * 0.5 + 0.025, 0, 0.037, 0.045, d, 0xafb2b0)
      }
      for (let end of [-d / 2, d / 2]) tri(p(x, y, end), p(r, y, end), p((r + x) / 2, y + rise, end), truss)
      for (let j = 0; j <= m; j++) {
        const v = d * (j / m - 0.5)
        beam(p(u, y + 0.03, v), p((x + r) / 2, y + rise + 0.03, v), 0.041, truss, 4)
      }
    }
    b((r + x) / 2, y + rise - 0.01, 0, 0.074, 0.095, d + 0.18, truss)
    b(x, y - 0.15, 0, 0.147, 0.24, d + 0.18, truss)
  }
  for (let j = 0; j <= m; j += 2) b(0, y - 0.21, d * (j / m - 0.5), w + 0.15, 0.215, 0.14, steel)
  for (let s of [-1, 1]) {
    b((s * w) / 2, y - 0.13, 0, 0.17, 0.24, d + 0.16, truss)
    b(0, y - 0.14, (s * d) / 2, w + 0.18, 0.23, 0.16, truss)
  }
}
function fan(f, x, y, z) {
  f.box(x, y, z, 1.43, 0.68, 1.63, 0xbeb9ac)
  lathe(
    ...f.point(x, y + 0.68, z),
    [
      [0.604, 0],
      [0.604, 0.09],
      [0.519, 0.09],
      [0.519, 0.028],
      [0, 0.028, steel],
    ],
    truss,
    12,
  )
  tier(1)
  for (let j = -4; j <= 4; j++) f.box(x + j * 0.114, y + 0.77, z, 0.029, 0.035, 1.01, 0x909390)
  for (let j = 0; j < 6; j++) f.box(x, y + 0.12 + j * 0.074, z + 0.824, 1.21, 0.032, 0.043, steel)
  tier(0)
}
function vehicle(x, z, a, col) {
  const f = frame(x, z, a),
    p = f.point,
    b = f.box
  b(0, 32.42, 0, 1.84, 0.73, 4.25, col)
  b(0, 33.14, 0, 1.72, 0.084, 3.29, col)
  b(0, 33.78, -0.22, 1.58, 0.079, 1.97, col)
  for (let s of [-1, 1]) {
    quad(
      p(-0.827, 33.21, s * 1.615),
      p(0.827, 33.21, s * 1.615),
      p(0.782, 33.79, s * 0.984 - 0.22),
      p(-0.782, 33.79, s * 0.984 - 0.22),
      0x394348,
    )
    quad(
      p(0.84 * s, 33.21, -1.62),
      p(0.84 * s, 33.21, 1.62),
      p(0.78 * s, 33.79, 0.77),
      p(0.78 * s, 33.79, -1.21),
      0x3c4347,
    )
    b(s * 0.831, 33.19, -0.12, 0.057, 0.65, 0.089, col)
    for (let t of [-1, 1]) {
      beam(p(0.81 * s, 32.52, 1.33 * t), p(0.947 * s, 32.52, 1.33 * t), 0.313, 0x323134, 10)
      beam(p(0.945 * s, 32.52, 1.33 * t), p(0.961 * s, 32.52, 1.33 * t), 0.17, 0xaaa6a1, 10)
      b(s * 0.624, 32.89, t * 2.137, 0.427, 0.14, 0.044, t < 0 ? 0x892f2c : 0xe1decc)
    }
  }
}
function court() {
  const shelter = frame(301, -132.89, -0.156)
  lantern(shelter, 12.75, 15.72, 5, 8, 34.81, 0.28, true)
  for (let i of [-1, 1])
    for (let j = -2; j <= 2; j++) {
      shelter.box(i * 6.29, 32.18, j * 3.9, 0.142, 2.61, 0.169, truss)
      for (let s of [-1, 1])
        beam(
          shelter.point(i * 6.29, 34.1, j * 3.9),
          shelter.point(i * 5.65, 34.62, j * 3.9 + s * 0.024),
          0.055,
          truss,
        )
    }
  for (let i = -2; i <= 2; i++) shelter.box(0, 32.2, i * 3.89, 12, 0.023, 0.086, chalk)
  for (let [x, z, t, c] of [
    [310, -117.6, 0.14, 0x626562],
    [312.71, -117.46, -0.04, 0x413e41],
    [315.35, -117.28, -0.15, 0xe0dbd1],
    [317.91, -117, -0.13, 0xa7a6a1],
    [302, -126, 0.19, 0xbebcb3],
    [298.8, -131, 0.23, 0x483e3c],
  ])
    vehicle(x, z, t, c)
  for (let i = 0; i < 5; i++)
    frame(308.57 + 2.67 * i, -117.18 + 0.17 * i, -0.06).box(0, 32.197, 0, 0.087, 0.023, 4.92, chalk)
  const f = frame(323.6, -138.37, -0.161)
  lantern(f, 10.46, 10.21, 5, 4, 49.71, 0.49, false)
  for (let i of [-1, 1]) f.box(5.06 * i, 49.39, 0, 0.276, 0.36, 10.6, stone)
  const g = frame(322, -155.1, -0.161)
  for (let i of [-3, 0, 3]) fan(g, i, 49.87, 7.7)
  for (let i of [-4, 0, 4]) fan(g, 2.04, 49.87, i - 4.65)
  for (let i = 0; i < 3; i++) fan(f, 2.67 * i - 2.9, 46.56, 8.95)
  for (let i of [-1, 1]) g.box(-0.9 + i * 0.34, 49.93, 1.5, 0.55, 0.39, 11.3, 0xaca99f)
  const edge = [
    [296.26, -115.22],
    [307.6, -113.71],
    [312, -113.02],
    [315.4, -112.53],
    [320, -112.21],
    [323.6, -112.04],
    [327.2, -112.2],
    [333.7, -112.8],
    [331.87, -124.12],
  ]
  for (let i = 1; i < edge.length; i++) {
    const f = elevation(edge[i - 1], edge[i])
    const y = Math.max(32.41, 32.44 + 0.048 * (edge[i][0] - 307.6))
    f.box(0, 32.03, 0, f.w + 0.03, y - 31.87, 0.24, 0xb7aa95)
    f.box(0, y + 0.16, 0, f.w + 0.06, 0.094, 0.32, chalk)
    for (let h of [0.43, 0.74]) f.box(0, y + h, 0, f.w + 0.015, 0.046, 0.062, steel)
    let n = Math.ceil(f.w / 1.4)
    for (let j = 0; j <= n; j++) f.box(f.w * (j / n - 0.5), y + 0.17, 0, 0.043, 0.59, 0.054, steel)
  }
}
function offices(a, b, n, m, top) {
  const f = elevation(a, b),
    step = (top - 32.65) / m,
    pitch = f.w / n
  for (let i = 0; i < m; i++) {
    const y = 32.65 + i * step
    f.box(0, y - 0.22, 0.06, f.w, 0.26, 0.25, stone)
    f.box(0, y, 0.18, f.w, 0.087, 0.17, chalk)
    for (let j = 0; j < n; j++) {
      const x = pitch * (j + 0.5 - n * 0.5)
      const w = pitch * 0.738
      const h = step * 0.634
      f.box(x, y + 0.73, 0.044, w + 0.19, h + 0.15, 0.157, 0x655f5b)
      glass(f, x, y + 0.81, 0.137, w, h, 2, 1, 0x566372)
      f.box(x, y + 0.67, 0.118, w + 0.32, 0.124, 0.31, chalk)
      f.box(x, y + 0.76, 0.16, 0.056, h, 0.068, truss)
      f.box(x, y + h + 0.64, 0.15, w + 0.21, 0.23, 0.12, 0xbab3a3)
      tier(1)
      if ((i * 2 + j) % 5 === 2)
        for (let t = 0; t < 6; t++) f.box(x, y + h + 0.56 - t * 0.084, 0.164, w, 0.077, 0.079, truss)
      tier(0)
    }
  }
  for (let j = 0; j <= n; j++)
    f.box(pitch * (j - n * 0.5), 32.38, 0.073, j % 3 === 0 ? 0.29 : 0.147, top - 32.41, 0.239, chalk)
  f.box(0, top - 0.4, 0.11, f.w, 0.417, 0.376, stone)
  f.box(0, top, 0.09, f.w + 0.14, 0.14, 0.41, chalk)
}
function eastWing(faces) {
  for (let [t, rings] of faces) {
    const r = rings[0],
      hi = Math.max(...r.map((p) => p[1])),
      lo = Math.min(...r.map((p) => p[1]))
    if (t === 'G') continue
    if (t === 'W') {
      wall(rings, hi > 51 ? 0xcdb596 : hi < 33 ? 0xbba88f : 0xcac0b3, 26.28)
      continue
    }
    if (hi > 51 && hi - lo > 0.23) {
      polygon(rings, ([x, , z]) => [x, z], 0xc48160, 249)
      continue
    }
    if (hi === 32.19) {
      // Lower the corner under the ramp that cuts diagonally across the
      // original constant-height garage slab. Keep the court itself level.
      for (let pt of r) if (pt[0] < 299 && pt[2] < -140) pt[1] = 30.54 + (pt[0] - 292) * 0.182
    }
    polygon(
      rings,
      ([x, , z]) => [x, z],
      hi < 35 ? 0xb6aa98 : hi < 36 ? 0xd3c3a8 : 0xa8a398,
      hi < 35 ? 86 : hi < 36 ? 87 : 247,
      ([x, , z]) => [x - 320, z + 146],
    )
    if (hi > 44 && hi - lo < 0.11) {
      for (let i = 0; i < r.length; i++) {
        const a = r[i],
          b = r[(i + 1) % r.length],
          f = elevation([a[0], a[2]], [b[0], b[2]])
        f.box(0, hi - 0.06, 0, f.w + 0.045, 0.36, 0.185, stone)
        f.box(0, hi + 0.29, 0, f.w + 0.063, 0.079, 0.258, truss)
      }
    }
  }
  back(elevation([315.81, -186.81], [300.52, -182.42]), 5, 4, 53.23, 35.34, 61)
  back(elevation([325.17, -168.22], [322.93, -182.04]), 4, 5, 52.99, 32.26, 61)
  const corner = [
    [315.81, -186.81],
    [316.74, -187.06],
    [317.93, -187.14],
    [319.15, -186.92],
    [320.24, -186.49],
    [320.76, -186.16],
    [321.42, -185.69],
    [321.95, -185.14],
    [322.38, -184.44],
    [322.68, -183.43],
    [322.93, -182.04],
  ]
  for (let i = 1; i < corner.length; i++) {
    const f = elevation(corner[i], corner[i - 1])
    for (let y of [35.26, 39.48, 43.89, 48.18, 52.61]) f.box(0, y, 0.083, f.w + 0.058, 0.19, 0.32, chalk)
    f.box(0, 53, 0.085, f.w + 0.069, 0.18, 0.43, chalk)
  }
  for (let i of [1, 4, 7]) {
    const f = elevation(corner[i + 2], corner[i])
    for (let y of [35.97, 40.03, 44.44, 48.73]) {
      windowBay(f, 0, y, 0.192, 1.08, 3.01, 'cap', 0x3e5362)
      balcony(f, 0, y - 0.06, 0.47, 1.53)
    }
  }
  tier(0)
  offices([331.59, -133.43], [326, -167.81], 12, 5, 49.42)
  offices([332.19, -124.12], [330.7, -133.28], 3, 4, 46.6)
  offices([314.52, -153.83], [318.19, -131.22], 8, 5, 49.42)
  offices([315, -166.5], [316.99, -154.23], 4, 4, 46.26)
  offices([318.98, -131.35], [320.47, -122.19], 3, 4, 46.6)
  offices([320.47, -122.19], [323.32, -122.65], 1, 4, 46.6)
  offices([323.87, -121.77], [327.68, -122.39], 1, 4, 44.79)
  offices([327.68, -122.39], [329.73, -122.72], 1, 4, 46.6)
  offices([329.58, -123.67], [332.19, -124.12], 1, 4, 46.6)
  court()
}
function coveredBay(faces) {
  const ring = faces.find(([t]) => t === 'R')[1][0]
  const p = ([x, , z]) => [x, z]
  polygon([ring], p, 0x818475, 86)
  const underside = ring.map(([x, , z]) => [x, 33.43, z])
  polygon([underside], p, 0x746e64, 86)
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i],
      b = ring[(i + 1) % ring.length]
    const f = elevation(p(a), p(b))
    f.box(0, 33.42, 0, f.w + 0.096, 0.53, 0.182, stone)
    f.box(0, 33.94, 0, f.w + 0.12, 0.074, 0.216, chalk)
    if (a[0] > 357 && b[0] > 357) {
      f.box(0, 26.34, 0, f.w, 7.1, 0.47, 0x93917e, 25)
      for (let j = 0; j < 11; j++) f.box(0, 31.09 + j * 0.186, 0, f.w, 0.106, 0.59, truss)
    }
  }
  const f = frame(353.88, -165.53, -0.004)
  for (let i = -2; i <= 2; i++)
    for (let s of [-1, 1]) f.box(4.17 * s, 26.56, 5.66 * i, 0.45, 6.95, 0.561, stone, 25)
  f.box(0, 33.81, 14.5, 7.63, 0.06, 4.9, 0x637853)
  lantern(f, 10.4, 23, 4, 12, 34.04, 0.158, true)
}
export function ballonBuilding(id, faces) {
  if (id === 'B140275') eastWing(faces)
  else if (id === 'B106909') coveredBay(faces)
  else return false
  tier(0)
  return true
}

// Flat return of the block opposite the Triangle. Match the segmented
// outline at the two mechanical rooms instead of projecting the photograph
// of the taller roof down to the plinth.
function eastTerrace(faces) {
  for (const index of [9, 10, 11, 12, 13, 14]) {
    const [kind, rings] = faces[index]
    if (kind !== 'R') throw Error('Unexpected roof on B106853')
    polygon(rings, ([x, , z]) => [x, z], index === 9 ? 0x938981 : 0xb5aa99, 86)
    for (const ring of rings)
      for (let j = 0; j < ring.length; j++) {
        const [x, y, z] = ring[j],
          [u, , v] = ring[(j + 1) % ring.length]
        const f = elevation([x, z], [u, v])
        f.box(0, y - 0.08, 0, f.w + 0.022, 0.36, 0.22, stone)
        f.box(0, y + 0.28, 0, f.w + 0.046, 0.076, 0.276, chalk)
      }
    faces[index] = ['modelled', rings]
  }
  const roof = frame(402, -112, 0.198)
  for (let j = 0; j < 3; j++) fan(roof, -4.45, 58.87, -4 + j * 3.36)
  for (let j = 0; j < 2; j++) {
    roof.box(-2.71 + j * 0.71, 58.87, -0.19, 0.55, 0.49, 11.37, 0x999993)
    roof.box(4.5, 58.87, 12.13 + j * 2, 0.92, 0.47, 1.43, steel)
  }
  for (let i = -3; i <= 3; i++) roof.box(0.17, 58.87, 4.76 + i * 0.61, 5.69, 0.074, 0.058, 0x8f8d85)
  return faces
}

// The street side has shallow arcs. The courtyard side has straight
// gables, surveyed from the lintel down. Start both profiles at the sill.
function dormers(id, faces) {
  const roofs = {
    B140267: { windows: [1, 4, 7], stacks: [40, 76] },
    B140271: { windows: [1, 4, 7, 13, 25, 27, 30], stacks: [60, 65, 73, 97] },
    B140263: { windows: [1, 4, 15, 21, 24, 27, 30], stacks: [49, 51, 56] },
    B140265: { windows: [0, 4, 7, 14, 16, 19, 22], stacks: [48] },
  }
  if (!roofs[id]) return
  for (const i of roofs[id].windows) {
    const [type, [ring]] = faces[i]
    const n = ring.length / 2
    const r = ring[0][1] > ring[n][1] ? [...ring.slice(n), ...ring.slice(0, n)] : ring
    if (type !== 'W' || r[n][1] - r[0][1] < 1.5) throw Error('Unexpected dormer on ' + id)
    const a = r[0],
      b = r[n - 1],
      f = elevation([a[0], a[2]], [b[0], b[2]])
    const width = f.w - 0.39,
      y = a[1] + 0.17,
      h = r[n][1] - y - 0.14
    const count = f.w > 2.5 ? 4 : 2
    glass(f, 0, y, 0.068, width, h, count, 2, 0x323f47)
    for (let j = 0; j <= count; j++)
      f.box((j / count - 0.5) * width, y, 0.104, j === count / 2 ? 0.092 : 0.054, h, 0.065, truss)
    for (let k of [0, 0.55, 1]) f.box(0, y + k * h, 0.119, width, 0.06, 0.09, truss)
    for (let s of [-1, 1]) f.box(s * (width / 2 + 0.087), a[1], 0.075, 0.164, h + 0.4, 0.182, chalk)
    f.box(0, y - 0.19, 0.098, f.w + 0.18, 0.159, 0.314, stone)
    f.box(0, y - 0.055, 0.11, f.w + 0.22, 0.075, 0.4, chalk)
    for (let k = n + 1; k < r.length; k++) {
      const p = r[k - 1],
        q = r[k]
      beam(p, q, 0.12, chalk, 6)
      beam([p[0], p[1] + 0.13, p[2]], [q[0], q[1] + 0.13, q[2]], 0.062, 0x827d74, 5)
    }
    for (let z of [0.18, 0.56]) f.box(0, y + z, 0.28, width + 0.2, 0.035, 0.051, steel)
    for (let j = 0; j <= 8; j++) f.box(width * (j / 8 - 0.5), y + 0.032, 0.272, 0.027, 0.53, 0.034, steel)
  }
  // Each chimney cap is a pair of roof facets sharing one short ridge.
  for (const i of roofs[id].stacks) {
    const [a, b] = [...faces[i][1][0]].sort((p, q) => q[1] - p[1])
    const f = elevation([a[0], a[2]], [b[0], b[2]])
    f.box(0, a[1] - 0.14, 0, f.w + 0.16, 0.16, 0.71, stone)
    for (const u of [-0.23, 0.23]) {
      const [x, z] = f.p(u * f.w, 0)
      post(x, a[1], z, 0.132, 0.37, 0x9c5a40, 10)
      post(x, a[1] + 0.315, z, 0.16, 0.094, 0xbc7956, 10)
      post(x, a[1] + 0.405, z, 0.106, 0.012, 0x45322a, 10)
    }
  }
}
