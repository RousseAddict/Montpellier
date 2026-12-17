import { frame, post, quad, polygon, record, tier, sin, cos, pi, beam, lathe, g, hyp } from './mesh.mjs'
import { uv, heading, parapet, terrace, court, deck, profile } from './triangle-levels.mjs'
import { person } from './landmarks.mjs'
import { letters } from './signs.mjs'
import { cafe } from './squares.mjs'

export const axis = frame(363.53, -55.3, heading)
const p = axis.point,
  zinc = 0x697073,
  edge = 0xcac6b7,
  dark = 0x353a3a,
  cream = 0xede7d6,
  gold = 0xb8aa91
export function segment([u, v], [x, z]) {
  const a = Math.atan2(z - v, x - u),
    length = hyp(z - v, x - u)
  return { ...frame(...axis.p((x + u) / 2, (v + z) / 2), heading + a), heading: heading + a, length }
}
function floor(path, y, col = 0xffffff, mat = 6) {
  polygon([path.map(([u, v]) => p(u, y, v))], ([x, y, z]) => [x, z], col, mat)
}
function border(f, h, glass = true) {
  const b = f.box,
    w = f.length,
    n = Math.ceil(w / 1.51)
  b(0, h - 0.03, 0, w, 0.21, 0.32, edge)
  if (glass) b(0, h + 0.16, 0, w, 0.827, 0.057, 0xa4b7b6, 9)
  else for (let dy of [0.24, 0.52, 0.8]) b(0, h + dy, 0, w, 0.036, 0.047, zinc)
  for (let i = 0; i < n; i++) b(w * (i / n - 0.5), h + 0.12, 0, 0.058, 1, 0.094, zinc)
  b(0, h + 0.98, 0, w, 0.055, 0.08, dark)
  b(0, h + 1.07, 0, w, 0.072, 0.095, 0xa4a59d)
}
function wall(path, low, top, guard = true) {
  for (let i = 1; i < path.length; i++) {
    const f = segment(path[i - 1], path[i]),
      w = f.length,
      b = f.box
    b(0, low, 0, w + 0.036, top - low - 0.1, 0.296, 0xbcb4a7)
    b(0, top - 0.23, 0, w + 0.068, 0.228, 0.409, edge)
    b(0, top - 0.36, 0, w, 0.096, 0.34, 0x73706a)
    if (guard) border(f, top)
    tier(1)
    for (let j = 0; j < Math.ceil(w / 1.92); j++)
      b(w * (j / Math.ceil(w / 1.92) - 0.5), low, 0, 0.025, top - low - 0.38, 0.312, 0x847d71)
    tier(0)
  }
}
function handrail(f, run, w, h, y, rows) {
  for (let t of rows) {
    const k = t * w,
      n = Math.ceil(run / 1.39)
    for (let i = 0; i <= n; i++) f.box(k, y + (i * h) / n - 0.14, (i * run) / n, 0.046, 1.118, 0.052, zinc)
    for (let dy of [0.45, 0.92]) beam(f.point(k, y + dy, 0), f.point(k, y + h + dy, run), 0.036, zinc, 7)
  }
}
function courtSteps() {
  const line = segment(terrace[0], terrace[1]),
    w = line.length - 5.2
  const h = deck - court,
    run = 6.48
  const f = frame(...line.p(-0.44, -run), line.heading)
  for (let i = 0; i < 19; i++) {
    f.box(
      0,
      court - 0.06,
      ((i + 0.5) * run) / 19,
      w,
      0.06 + ((i + 1) * h) / 19,
      run / 19 + 0.002,
      i % 2 ? 0xc2b9aa : 0xc7beae,
    )
    f.box(0, court + ((i + 1) * h) / 19 - 0.015, ((i + 0.06) * run) / 19, w, 0.024, 0.054, cream)
  }
  handrail(f, run, w, h, court, [-0.49, -0.16, 0.16, 0.49])
  for (let sign of [-1, 1]) {
    const margin = sign === 1 ? 3.04 : 2.16
    const u = (sign * w) / 2
    f.box(u + (sign * margin) / 2, 31.44, run / 2, margin, 3.95, run, 0xb8b0a6)
    planter(f, u + (sign * margin) / 2, deck, run / 2, margin - 0.24, run - 0.27)
    for (let j = -2; j <= 2; j++) foliage(f, u + (sign * margin) / 2, deck + 0.59, run / 2 + j * 1.05, 0.81)
    const rail = frame(...f.p(u + (sign * margin) / 2, 0.12), line.heading)
    border({ ...rail, length: margin }, deck, false)
    quad(
      f.point(u, court, 0),
      f.point(u, deck, run),
      f.point(u, deck + 0.24, run),
      f.point(u, court + 0.24, 0),
      edge,
    )
  }
}
export function foliage(f, u, y, v, r) {
  for (let i = 0; i < 4; i++) {
    let h = r * (0.63 + 0.17 * sin(i * 76 + u))
    lathe(
      ...f.point(u + r * 0.38 * cos(i * 1.6), y, v + r * 0.38 * sin(i * 1.6)),
      [
        [r * 0.245, 0],
        [r * 0.507, h * 0.63],
        [r * 0.37, h * 1.33],
        [0.02, h * 1.68],
      ],
      i % 2 ? 0x5c703c : 0x778343,
      6,
    )
  }
}
export function planter(f, u, y, v, w = 2.84, d = 1.27, tree = false) {
  const b = f.box
  b(u, y, v, w - 0.16, 0.56, d - 0.11, 0xa7a098)
  b(u, y + 0.49, v, w, 0.13, d, 0xe2dac8)
  b(u, y + 0.621, v, w - 0.17, 0.031, d - 0.16, 0x605444)
  for (let j = 0.35; j < w; j += 0.53) foliage(f, u + j - w * 0.5, y + 0.64, v, 0.48)
  if (!tree) return
  const point = (a, t, z) => f.point(u + a, y + t, v + z)
  tier(1)
  for (let k = 0; k < 21; k++)
    post(
      ...point(0.035 * sin(k * 0.24), 0.63 + k * 0.16, 0),
      0.168 - 0.0035 * k,
      0.164,
      k % 2 ? 0x6b5742 : 0x8b7150,
      7,
      0.131,
    )
  for (let i = 0; i < 23; i++) {
    const a = i * 2.4,
      len = 1.33 + 0.69 * sin(i * 17),
      drop = 0.8 + 0.79 * cos(i * 2.51)
    let prev
    for (let j = 0; j <= 7; j++) {
      const t = j / 7,
        r = t * len,
        h = 3.95 + 4 * t * (1 - t) * (0.6 + 0.382 * sin(7 * i)) + 0.55 * t - drop * t * t
      const tip = (s) => point(r * cos(a) - s * sin(a), h, r * sin(a) + s * cos(a)),
        w = 0.169 * sin(pi * t)
      if (prev) {
        quad(...prev, tip(w), tip(-w), i % 2 ? 0x6c8036 : 0x425f31)
        beam(tip(0), prev[0], 0.014, 0x919854, 3)
      }
      prev = [tip(-w), tip(w)]
    }
  }
  tier(0)
}
function entrance() {
  // CityGML stops at the east joint. Extend this slab to the curved
  // balustrade, leaving the rest of Place du Triangle on the lower level.
  const path = [
    uv(108, -134),
    uv(182, -134),
    [-175, -47],
    ...terrace,
    ...parapet.slice().reverse(),
    uv(108, -66),
  ]
  floor(path, deck)
  floor(path, 34.92, 0x888178, 0)
  wall(terrace.slice(1), 28, deck)
  wall(
    [
      [-173.92, -22.52],
      [-167.02, -21.65],
    ],
    31.12,
    deck,
    false,
  )
  courtSteps()
  const lower = [...terrace, [-132.1, -16], [-131.7, -31.65], [-145, -34], [-152, -35.1], [-160, -36.5]]
  floor(lower, court)
  // The quay continues through this wall, below the lower Sauramps terrace.
  wall(lower.slice(4, 7), 26.1, court, false)
  wall(lower.slice(6, 9), 31.83, court, false)
  wall(lower.slice(8), 26.1, court, false)
  // Leave a clear span over the two tracks, with a continuous edge beam.
  for (let i = 1; i < parapet.length; i++) {
    const a = parapet[i - 1],
      b = parapet[i]
    wall([a, b], i >= 8 && i <= 11 ? 34.81 : 28.34, deck)
  }
  for (let j = 0; j <= 6; j++) {
    const a = -203 + 3 * j
    const f = segment([a, -8.31], [a + 8, -23.89])
    f.box(0, 34.72, 0, f.length, 0.166, 0.229, 0x686766)
    if (j === 2 || j === 4) f.box(0, 34.667, 0, 10.17, 0.052, 0.173, 0xffecd2, 24)
  }
  for (let side of [-1, 1]) {
    // Portal returns converge on the actual tunnel, away from the rails.
    const v = side < 0 ? -6.91 : -8.83
    const f = segment([side < 0 ? -203 : -185, v], [side < 0 ? -189 : -174, -27])
    f.box(0, 28.4, 0, f.length, 6.43, 0.34, 0x847f75)
    for (let y of [30.28, 33.82]) f.box(0, y, 0, f.length, 0.127, 0.49, 0xc0b6a9)
  }
  // Planted crescent between walkway and retaining wall.
  for (let i = 1; i < 8; i++) {
    const a = parapet[i - 1],
      b = parapet[i],
      f = segment(a, b)
    const w = f.length,
      d = 1.17 + 1.36 * sin((i * pi) / 8)
    f.box(0, deck, -d * 0.5 - 0.19, w + 0.16, 0.36, d, 0xbfb4a4)
    f.box(0, deck + 0.36, -d * 0.5 - 0.19, w, 0.04, d - 0.24, 0x695444)
    for (let j = 0.4; j < w; j += 0.69) foliage(f, j - w / 2, deck + 0.37, -d * 0.58, 0.68 + 0.27 * sin(j))
  }
  // Plinth and bridge at the side access to the bookshop.
  const returns = [
    [-136.9, -9.98],
    [-136.9, -16.7],
    [-133.12, -16.7],
    [-133.12, -7.77],
  ]
  floor(returns, deck)
  wall(returns.slice(0, 2), court - 0.1, deck)
  for (let i = 0; i < 5; i++) {
    axis.box(-130.21, 34.4, -7.77 - 0.35 * i, 5.72, 0.99 - i * 0.166, 0.352, 0xb7b0a2)
  }
  handrail(frame(...axis.p(-130.21, -9.42), heading), 1.66, 5.5, 0.82, 34.57, [-0.487, 0.486])
  // Local lights with paired dish-shaped fixtures (photos 20193401264–65).
  for (let [x, z] of [
    [-198, -11.8],
    [-178, -10.28],
    [-158, -4.35],
    [-138, 4.18],
    [-112, -5.58],
    [-87, 3.61],
    [-63, -6.14],
    [-36, 7.26],
  ]) {
    post(...p(x, deck, z), 0.078, 5.72, zinc, 9, 0.046)
    for (let j = 0; j < 3; j++) {
      const dir = j * 2.094,
        tx = x + 0.49 * cos(dir),
        tz = z + 0.49 * sin(dir),
        y = deck + 4.75 + j * 0.32
      beam(p(x, y + 0.21, z), p(tx, y + 0.22, tz), 0.038, zinc)
      lathe(
        ...p(tx, y, tz),
        [
          [0.01, 0],
          [0.235, 0.084, 0xffedc8, 24],
          [0.312, 0.116],
          [0.205, 0.197],
          [0, 0.222],
        ],
        zinc,
        10,
      )
    }
  }
  // Benches run parallel to the parapet, leaving the guiding strip clear.
  for (let x of [-185, -171, -157]) {
    const v = profile(parapet, x)
    const seat = frame(...axis.p(x, v - 1.02), heading + (x === -185 ? 0.135 : 0.362))
    for (let i of [-1, 1]) seat.box(0.91 * i, deck, 0, 0.131, 0.41, 0.557, zinc)
    for (let j = -2; j <= 2; j++) seat.box(0, deck + 0.382, j * 0.114, 2.37, 0.077, 0.097, 0xa68055)
  }
  for (let x of [-176, -167.66, -162, -153.16])
    planter(axis, x, deck, profile(parapet, x) - 1.22, 3.34, 1.34)
  for (let [u, v] of [
    [-121, -7.92],
    [-101, -6.65],
    [-80, -6.49],
    [-56, -6.66],
    [-39, -7.21],
  ])
    planter(axis, u, deck, v, 2.41, 2.21, true)
  for (let x of [-158, -153.9, -149.8]) planter(axis, x, court, -29.7, 3.28, 1.15)
  planter(axis, -145.14, court, -28.81, 2.84, 2.08, true)
  planter(axis, -163.98, court, -27.72, 1.81, 1.52, true)
  for (let u of [-176, -164, -150]) {
    const z = profile(parapet, u)
    const h = g(...axis.p(u, z + 3.5))
    for (let x = -4.1; x < 4.8; x += 1.85)
      foliage(axis, u + x, h - 0.22, z + 2.06, 1.27 + 0.54 * sin(x * 2))
  }
  // Light and shadow at the mouth of the covered section.
  for (let i = 0; i < 3; i++) {
    const u = -193.8 + 3.06 * i,
      v = -12.23 - i * 5
    const frame = segment([u - 7.5, v], [u + 8.4, v])
    frame.box(0, 34.63, 0, frame.length, 0.22, 0.31, 0x5c5851)
  }

  for (let i = 0; i < 3; i++) {
    const x = -195.62 + 3.09 * i,
      z = -12.28 - 4 * i
    axis.box(x, 34.56, z, 1.34, 0.105, 0.224, 0xe1c68a, 24)
  }
  cafe(...axis.p(-158, -24.19), heading, 3, 2, 0xece2d4, 3.42)
  cafe(...axis.p(-149, -19.79), heading, 2, 2, 0xc9a69a, 2.81)
}
// A single run of stone, folded along two mitres. Each tread shares its
// vertices with the riser below it, including the diagonal side returns.
function steps(start, finish, high, low, n) {
  const mix = (i, t) => start[i].map((x, j) => x + (finish[i][j] - x) * t)
  for (let j = 0; j < n; j++) {
    const h = high - ((high - low) * j) / n,
      next = high - ((high - low) * (j + 1)) / n
    for (let i = 1; i < start.length; i++) {
      const at = (k, l, y) => {
        const [x, z] = mix(k, l / n)
        return p(x, y, z)
      }
      const a = at(i - 1, j + 1, h),
        b = at(i, j + 1, h)
      quad(at(i - 1, j, h), at(i, j, h), b, a, j % 2 ? 0xc8bba7 : 0xcbbfac)
      quad(a, b, at(i, j + 1, next), at(i - 1, j + 1, next), 0x978d7d)
      beam(a, b, 0.021, cream, 4)
    }
  }
}
function rail(a, b, y, h) {
  const f = segment(a, b),
    w = f.length,
    n = Math.ceil(w / 1.42)
  for (let j = 0; j <= n; j++)
    post(...f.point(w * (j / n - 0.5), y + ((h - y) * j) / n - 0.12, 0), 0.033, 1.06, zinc, 7)
  for (let v of [0.46, 0.93]) beam(f.point(-w / 2, y + v, 0), f.point(w / 2, h + v, 0), 0.038, zinc, 7)
}
function pagezy() {
  // The high landing, intermediate apron and lower walk are visible in
  // Inventaire 20193401282 and 20193401292. The road passes below the east spur.
  const top = [
    [-29.45, -14],
    [-22.1, -3.27],
    [-6, -3.27],
    [-3.1, -7.24],
  ]
  const toe = [
    [-26.83, -15.4],
    [-20.16, -6.13],
    [-6.22, -6.13],
    [-3.04, -9.84],
  ]
  const mid = 34.27,
    bottom = 32.8
  steps(top, toe, deck, mid, 7)
  rail(top[1], toe[1], deck, mid)
  const a = [toe[0], [-21.64, -20.71], [-7, -20.71], [-0.5, -15.43]]
  const b = [
    [-29.45, -17.9],
    [-24.7, -25.16],
    [-7.37, -25.16],
    [1, -19.84],
  ]
  floor([...toe, [-0.5, -15.43], a[2], a[1]], mid)
  steps(a, b, mid, bottom, 9)
  rail(a[1], b[1], mid, bottom)
  rail([-12, -20.71], [-12.18, -25.16], mid, bottom)
  const edgePath = [
    b[3],
    [0.47, -25],
    [-6.2, -29.25],
    uv(382, -82),
    uv(382, -86),
    [-9.22, -34.22],
    [-12.18, -32.92],
    [-25.4, -32.92],
    [-33, -36.61],
  ]
  const landing = [...b, ...edgePath.slice(1), [-34.1, -24]]
  floor(landing, bottom)
  floor(landing, bottom - 0.49, 0x92897a, 0)
  wall(edgePath.slice(0, 4), bottom - 0.53, bottom, false)
  wall(edgePath.slice(4), bottom - 0.53, bottom, false)
  for (let i of [1, 2, 3, 5, 6, 7, 8]) border(segment(edgePath[i - 1], edgePath[i]), bottom, false)
  for (let x of [-4, 9.2]) axis.box(x, 25.18, -31.76, 0.87, 7.18, 3.41, 0xaaa69b)
  for (let v of [-30.12, -31.76, -33.39]) axis.box(2, 32.06, v, 21.9, 0.26, 0.43, 0x8b8173)
  // Side cheeks, under the projecting lift shaft and the gold facade.
  for (let [path, y] of [
    [[top[0], toe[0], b[0], [-34.1, -24]], mid],
    [[top[3], toe[3], a[3], b[3]], mid],
  ])
    wall(path, 31.25, y, false)
  floor([top[3], toe[3], a[3], [3, -17], [4, -5], [2, 0.3]], deck)
  wall([top[3], toe[3], a[3]], mid, deck, false)
  const corner = segment([-29.46, -14], [-22.1, -3.27])
  corner.box(0, 32.2, -0.07, corner.length, 3.18, 0.2, edge)
  // A narrow landing along the doors of the tower.
  floor([[-36, -19], [-30.75, -13.27], [-29.45, -14], b[0], [-34.1, -24]], bottom)
  // Ribbed containers and agaves are beside the steps, off the walking line.
  planter(axis, -6.71, mid, -11.22, 2.37, 4.71)
  planter(axis, -7.94, mid, -15.06, 2.26, 2.32)
  for (let i = 0; i < 6; i++) {
    const u = -6.29 - 0.5 * (i % 2) - (i > 3 ? 1.07 : 0),
      v = -10.2 - 2.45 * Math.floor(i / 2)
    for (let k = 0; k < 22; k++) {
      const angle = k * 2.399 + i,
        h = 1.22 - 0.034 * k,
        r = 0.24 + 0.032 * k
      const q = (t, d, y) => p(u + r * d * cos(angle + t), mid + 0.51 + y, v + r * d * sin(angle + t))
      quad(
        q(0, 0, 0),
        q(0.14, 0.59, h * 0.73),
        q(0, 1, h),
        q(-0.14, 0.59, h * 0.73),
        [0x68774c, 0x697b67, 0x819278][k % 3],
      )
    }
  }
  for (let i = 0; i < 6; i++) {
    const u = -11.31 - 2.22 * i
    for (let x of [-0.34, 0.34]) post(...p(u + x, bottom - 0.03, -27.64), 0.036, 0.86, zinc, 8)
    beam(p(u - 0.34, bottom + 0.81, -27.64), p(u + 0.34, bottom + 0.81, -27.64), 0.043, zinc)
  }
}
function escalators() {
  const low = 29.81,
    b = axis.box
  const notch = [
    [-71.36, 14.14],
    [-67.42, 5.54],
    [-41.49, 5.8],
    [-39.46, 11],
  ]
  floor(
    [
      [-71.4, 15.1],
      [-71.4, 4],
      [-39.32, 4],
      [-39.32, 17],
    ],
    low,
  )
  wall(notch, 29.3, deck, false)
  border(segment(notch[1], notch[2]), deck, false)
  // Two narrow moving flights to the west, leaving an open shopping court.
  const run = 10.52,
    hi = -67.42,
    lo = hi + run,
    v = 9.72
  for (let j = 0; j < 2; j++) {
    const z = v + (j - 0.5) * 1.41
    for (let i = 0; i < 32; i++) {
      const x = hi + ((i + 0.5) * run) / 32,
        y = deck - ((deck - low) * i) / 32
      b(x, low - 0.04, z, run / 32 + 0.002, y - low + 0.04, 1.36, 0x515356)
      b(x, y - 0.035, z, run / 32, 0.036, 1.31, 0x92989a)
      b(x + 0.133, y, z, 0.046, 0.013, 1.29, 0xc9ba74)
    }
    for (let x of [hi - 0.54, lo + 0.54]) {
      const y = x < hi ? deck : low
      b(x, y - 0.12, z, 1.08, 0.14, 1.34, 0x7d8081)
      for (let k = -4; k <= 4; k++) b(x, y + 0.02, z + k * 0.14, 1.08, 0.011, 0.03, dark)
    }
  }
  for (let z of [v - 1.44, v, v + 1.44]) {
    let line = [
      [hi - 0.89, deck],
      [hi, deck],
      [lo, low],
      [lo + 0.94, low],
    ]
    for (let i = 1; i < line.length; i++) {
      let q = (k, y) => p(line[k][0], line[k][1] + y, z)
      quad(q(i - 1, 0), q(i, 0), q(i, 0.85), q(i - 1, 0.85), 0x8c9fa4, 9)
      for (let h of [0.1, 0.81, 0.92])
        beam(q(i - 1, h), q(i, h), h === 0.92 ? 0.075 : 0.042, h === 0.92 ? dark : zinc, 7)
    }
    for (let [x, y] of [line[0], line[3]]) post(...p(x, y, z), 0.073, 0.91, dark, 8)
  }
  // Galleries behind the landing, return on the east and the upper cornice.
  wall(
    [
      [-67.42, 5.54],
      [-67.42, 14.57],
    ],
    low - 0.1,
    deck,
    false,
  )
  wall(
    [
      [-41.49, 5.8],
      [-41.49, 14.57],
    ],
    low - 0.1,
    deck,
    false,
  )
  const back = [
    [-71.36, 14.14],
    [-67.42, 14.14],
    [-41.49, 14.14],
    [-40.61, 14.14],
    [-42.53, 18.21],
    [-52.56, 22.2],
  ]
  floor(back, deck)
  wall([back[0], back[5], back[4]], deck, 38.81, false)
  border(segment([-67.42, 14.19], [-41.49, 14.19]), deck, false)
  border(segment([-41.49, 14.19], [-41.49, 5.81]), deck, false)
  for (let z of [14.53, 5.39]) {
    b(-54.46, low - 0.21, z, 25.97, 5.42, 0.31, 0xaea394)
    b(-54.46, deck - 0.88, z === 14.53 ? 13.94 : 6.02, 25.96, 0.81, 1.94, cream)
    b(-54.46, deck - 0.93, z === 14.53 ? 13.07 : 6.94, 25.96, 0.071, 0.19, edge)
    for (let j = 0; j < 10; j++)
      b(-66.04 + 2.57 * j, deck - 0.891, z === 14.53 ? 13.29 : 6.72, 0.91, 0.028, 0.12, 0xffe9c6, 24)
  }
  b(-42.08, deck - 0.88, 10.14, 1.23, 0.81, 8.62, cream)
  for (let u of [-64.76, -60.94, -55.41, -46.06]) planter(axis, u, deck, 5.85, 2.51, 0.71)
  planter(axis, -48.75, low, 9.92, 2.13, 2.36, true)
  for (let s of [-1, 1]) {
    const f = frame(...axis.p(-48.75 + s * 1.05, 9.92), heading - (s * pi) / 2)
    for (let k = -18; k <= 18; k++)
      beam(f.point(k * 0.063, low, 0.13), f.point(k * 0.06, low + 1.06, -0.137), 0.033, edge, 5)
    f.box(0, low + 1.04, -0.127, 2.32, 0.066, 0.179, cream)
  }
  for (let z of [8.35, 11.49]) planter(axis, -48.75, low, z, 0.74, 0.74)
  floor([notch[0], notch[1], [-67.42, 14.57], [-71.6, 14.56]], deck)
  floor([notch[2], notch[3], [-36, 11], [-37, 14.55], [-41.49, 14.55]], deck)
}
export function milhau() {
  entrance()
  pagezy()
  record('B106865')
  escalators()
  record()
  floor(
    [
      [-133.13, -7.79],
      [-127.44, -7.49],
      [-125.48, -13.93],
      [-39, -14.6],
      [-29.45, -14],
      [-22.1, -3.27],
      [-6, -3.27],
      [-3.1, -7.24],
      [2, 0.3],
      [2, 21],
      [-24, 20],
      [-41.49, 13.87],
      [-41.49, 5.8],
      [-67.42, 5.54],
      [-71.42, 14.33],
      [-102, 6.37],
      [-131.11, 3.25],
      [-133.15, 8.14],
    ],
    deck,
  )
  tier(2)
  for (let j = 0; j < 77; j++) {
    const u = -212 + j * 2.66,
      t = Math.min(1, Math.max(0, (u + 186) / 39))
    const v = -15 + 14 * t + sin(j * 1.827) * 3.06 + cos(j * 45.78) * 0.53
    person(...axis.p(u, v), deck, true)
    if (!(j % 4)) person(...axis.p(u + 0.45, v + 0.73), deck, true)
  }
  for (let i = 0; i < 11; i++) person(...axis.p(-165 + i * 1.84, -26.82 + 1.1 * sin(i * 3.8)), court, true)
  tier(0)
}
