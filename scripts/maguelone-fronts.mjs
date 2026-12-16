// Street baselines follow individual WallSurface edges, in the city grid.
import { frame, quad, polygon, post, beam, tier, g, pi, cos, sin, hyp, tint } from './mesh.mjs'
import { letters } from './signs.mjs'
const white = 0xefe5d3,
  stone = 0xd3c1a6,
  iron = 0x333739
const coatings = [0xe1d2b8, 0xe9dbbf, 0xe4d2b0, 0xe7d4b7, 0xe8dcc7]
const wood = [0x304946, 0x3b4444, 0x595c4c, 0x703e35, 0x404e54, 0x394b4d]
const louvres = [0x53645b, 0x837f6d, 0x788478, 0x737a80, 0x596666]
function line([x, z], [u, v]) {
  const w = hyp(x - u, z - v)
  const dir = Math.atan2(v - z, u - x)
  return { ...frame((x + u) / 2, (z + v) / 2, dir), w, dir }
}
function flat(f, u, y, z, w, h, c, m = 0, n = 1, v = 1) {
  const p = f.point
  quad(
    p(u - w / 2, y, z),
    p(u + w / 2, y, z),
    p(u + w / 2, y + h, z),
    p(u - w / 2, y + h, z),
    c,
    m,
    0,
    0,
    n,
    v,
  )
}
function plaque(f, x, y, z, w) {
  const b = f.box
  b(x, y, z, w, 0.592, 0.091, 0x1c425b)
  b(x, y + 0.026, z + 0.05, w - 0.068, 0.538, 0.028, 0xecdeb8)
  b(x, y + 0.059, z + 0.074, w - 0.123, 0.47, 0.023, 0x274964)
  letters(f, x, y + 0.108, z + 0.102, w - 0.217, 0.377, 71)
}
function boutique(f, u, w, h, col, id, awning = false) {
  const y = g(...f.p(u)) - 0.32,
    p = f.point,
    b = f.box
  const n = Math.max(2, Math.round(w / 1.94)),
    sw = w / n,
    cap = h - 0.72
  flat(f, u, y, 0.174, w, cap - y + 0.02, 0x694c3c, 30, n, 1)
  b(u, y, 0.213, w, 0.473, 0.214, col)
  b(u, cap, 0.194, w, 0.61, 0.283, col)
  b(u, cap + 0.592, 0.193, w + 0.034, 0.077, 0.384, tint(col, 1.27))
  b(u, cap - 0.095, 0.228, w, 0.088, 0.177, tint(col, 1.21))
  for (let i = 0; i <= n; i++) {
    let x = u - w * 0.5 + sw * i
    b(x, y, 0.192, 0.116, cap - y, 0.242, col)
    if (i === n) continue
    b(x + sw * 0.5, cap - 0.596, 0.212, sw, 0.084, 0.153, col)
    b(x + sw * 0.5, cap - 0.27, 0.19, sw * 0.262, 0.049, 0.033, 0xffdeac, 24)
    if (i === Math.floor(n / 2)) {
      flat(f, x + sw * 0.5, y, 0.226, sw - 0.122, cap - y - 0.627, 0x383c3d, 30, 2, 1)
      b(x + sw * 0.5, y, 0.244, 0.069, cap - y - 0.607, 0.084, col)
      for (let k of [-1, 1]) b(x + sw * 0.5 + k * 0.114, y + 1.173, 0.313, 0.049, 0.528, 0.064, 0xbcab7b)
    }
  }
  if (id) letters(f, u, cap + 0.043, 0.347, Math.min(w * 0.87, id === 30 ? 5.91 : 6.46), 0.496, id)
  else {
    for (let s of [-1, 1]) {
      b(u + s * w * 0.267, cap + 0.27, 0.341, w * 0.332, 0.041, 0.026, 0xcdaa7a)
      b(u + s * w * 0.267, cap + 0.18, 0.341, w * 0.332, 0.025, 0.026, 0xa89263)
    }
    b(u, cap + 0.129, 0.344, 0.248, 0.244, 0.037, 0xd8c597)
  }
  if (awning) {
    const front = 1.093 + 0.338 * Math.abs(sin(w + u)),
      stripes = awning === 2 ? 19 : 1
    for (let i = 0; i < stripes; i++) {
      const a = u + w * (i / stripes - 0.5),
        r = a + w / stripes
      let c = i % 2 ? 0xe8d4b3 : tint(col, 1.24)
      quad(
        p(a, cap - 0.031, 0.29),
        p(r, cap - 0.031, 0.29),
        p(r, cap - 0.33, front),
        p(a, cap - 0.33, front),
        c,
      )
      quad(
        p(a, cap - 0.33, front),
        p(r, cap - 0.33, front),
        p(r, cap - 0.487, front),
        p(a, cap - 0.487, front),
        tint(c, 0.87),
      )
    }
    for (let s of [-1, 1]) {
      const x = u + s * w * 0.445
      beam(p(x, cap - 0.641, 0.24), p(x, cap - 0.316, front - 0.081), 0.031, iron, 4)
    }
  }
}
function bay(f, u, y, w, h, seed, balcony) {
  const b = f.box,
    p = f.point
  const span = Math.min(1.582, w * 0.476),
    sill = balcony ? 0.057 : 0.336,
    height = h * 0.812 - sill
  const jamb = (u) => b(u, y + sill, 0.099, 0.127, height, 0.208, 0xeadbc2)
  flat(f, u, y + sill, 0.014, span + 0.2, height, 0x504b41)
  flat(f, u, y + sill + 0.059, 0.041, span - 0.056, height - 0.121, 0x24323c, 30, 2, 3)
  jamb(u - span * 0.5 - 0.067)
  jamb(u + span * 0.5 + 0.067)
  b(u, y + sill + 0.036, 0.078, 0.069, height - 0.071, 0.079, 0x847766)
  for (let i of [0.37, 0.73]) b(u, y + sill + height * i, 0.087, span, 0.054, 0.044, 0x948573)
  b(u, y + sill + height, 0.078, span + 0.43, 0.192, 0.266, white)
  b(u, y + sill + height + 0.181, 0.129, span + 0.556, 0.074, 0.349, stone)
  if (!balcony) b(u, y + sill - 0.093, 0.131, span + 0.359, 0.105, 0.399, white)
  const c = louvres[seed % louvres.length]
  for (let s of [-1, 1]) {
    const x = u + s * (span * 0.5 + 0.157)
    const mode = sin(seed * 5.4 + u * 8.47 + y * 0.335)
    const right = x + s * (mode < -0.827 ? -span * 0.454 : Math.min(0.623, w * 0.18))
    const z = 0.249 + 0.29 * Math.max(0, mode)
    quad(
      p(x, y + sill, 0.142),
      p(right, y + sill, z),
      p(right, y + sill + height, z),
      p(x, y + sill + height, 0.142),
      c,
      248,
    )
    quad(
      p(right, y + sill, z),
      p(right, y + sill, z - 0.082),
      p(right, y + sill + height, z - 0.082),
      p(right, y + sill + height, z),
      tint(c, 0.69),
    )
  }
  if (!balcony) {
    flat(f, u, y + sill, 0.292, span + 0.2, 0.683, iron, 8, 5, 1)
    b(u, y + sill + 0.675, 0.28, span + 0.26, 0.043, 0.064, iron)
  }
}
function upper(f, y, cap, count, floors, seed) {
  const b = f.box,
    w = f.w,
    h = (cap - y) / floors,
    d = w / count
  for (let j = 0; j < floors; j++) {
    const a = y + h * j,
      through = j === 0 || (j === floors - 1 && seed % 2 === 1)
    b(0, a - 0.181, 0.101, w, 0.146, 0.332, stone)
    b(0, a - 0.067, 0.108, w, 0.097, 0.404, white)
    if (through) {
      b(0, a - 0.112, 0.403, w - 0.076, 0.123, 0.945, white)
      flat(f, 0, a, 0.831, w - 0.083, 0.941, iron, 8, Math.min(62, Math.round(w / 0.315)))
      b(0, a + 0.924, 0.828, w - 0.067, 0.067, 0.09, iron)
      for (let i = 0; i <= count; i++) {
        const x = w * (i / count - 0.5) + (i === 0 ? 0.126 : i === count ? -0.126 : 0)
        b(x, a, 0.823, 0.072, 0.948, 0.077, iron)
        b(x, a - 0.349, 0.241, 0.227, 0.293, 0.489, stone)
        b(x, a - 0.265, 0.428, 0.26, 0.132, 0.437, white)
        if (i === 0 || i === count) b(x, a + 0.919, 0.414, 0.082, 0.064, 0.833, iron)
      }
    }
    for (let i = 0; i < count; i++) bay(f, (i + 0.5 - count * 0.5) * d, a, d, h, seed, through)
  }
  for (let [off, d, h] of [
    [-0.49, 0.382, 0.12],
    [-0.334, 0.521, 0.156],
    [-0.17, 0.684, 0.114],
  ])
    b(0, cap + off, d * 0.35, w, h, d, white)
  for (let k = 0; k < count * 5; k++)
    b(((k + 0.5 - count * 2.5) * d) / 5, cap - 0.416, 0.241, 0.17, 0.155, 0.231, stone)
  for (let s of [-1, 1]) {
    const edge = w * 0.5 - 0.18
    b(s * edge, y + 0.03, 0.044, 0.241, cap - y - 0.28, 0.163, stone)
    const [x, z] = f.p(s * (edge - 0.04), 0.269)
    post(x, g(x, z), z, 0.057, cap - g(x, z) - 0.2, 0x797365, 6)
  }
}
// Building ID, exterior baseline, number of bays, storeys and sign row.
const stationRows = [
  [107511, [108.64, 327.19], [110.32, 333.4], 2, 4, 30],
  [107511, [110.32, 333.4], [127.09, 341.02], 5, 4, 30],
  [107511, [127.09, 341.02], [134.63, 333.55], 3, 4, 30],
  [107323, [105.25, 316.45], [108.32, 327.28], 3, 4],
  [107410, [134.86, 333.79], [143.95, 325.09], 4, 5],
  [107252, [143.72, 324.86], [167.75, 301.9], 9, 4],
  [107373, [171.69, 297.88], [181.27, 288.84], 4, 4],
  [107494, [187.95, 282.26], [211.25, 260.63], 9, 4],
  [107384, [78.87, 222.08], [82.97, 236.26], 4, 5],
  [107487, [82.97, 236.26], [89.05, 257.26], 6, 5],
  [107314, [77.15, 216.12], [78.85, 222.08], 2, 5],
]
const cluster = new Set([107511, 107323, 107410, 107252, 107373, 107494, 107384, 107487, 107314, 107490])
function match(path, a, b) {
  return [a, b].every(([x, z]) => path.some(([u, , v]) => hyp(x - u, z - v) < 0.03))
}
export function stationFront(id, faces) {
  const key = Number(id.slice(1))
  if (!cluster.has(key)) return
  // Terracotta channel tiles replace the shadows of neighbouring buildings
  // burned into the aerial image, particularly in the narrow roof valleys.
  for (let j = faces.length - 1; j >= 0; j--) {
    const [type, rings] = faces[j],
      path = rings[0]
    if (type === 'R') {
      const h = path.map((q) => q[1])
      const flat = Math.max(...h) - Math.min(...h) < 0.17
      const tint = (key + j) % 4
      polygon(
        rings,
        ([x, , z]) => [x, z],
        flat ? 0xb4ada0 : [0xd48a65, 0xd69477, 0xc18465, 0xdf9879][tint],
        flat ? 251 : 249,
      )
      if (!flat)
        for (let k = 0; k < path.length; k++) {
          const [x, y, z] = path[k],
            [u, t, v] = path[(k + 1) % path.length]
          if (hyp(x - u, z - v) > 2 && Math.abs(y - t) < 0.04 && y > Math.min(...h) + 0.2)
            beam(path[k], path[(k + 1) % path.length], 0.109, 0xc8845d, 7)
        }
      faces.splice(j, 1)
      continue
    }
    if (type !== 'W') continue
    for (let [num, A, B, bays, floors, sign] of stationRows) {
      if (num !== key || !match(path, A, B)) continue
      const f = line(A, B),
        w = f.w
      const y = Math.max(g(...A), g(...B)),
        cap = Math.max(...path.map((v) => v[1]))
      const low = Math.min(...path.map((v) => v[1]))
      if (low > y + 1.5 || cap - low < 8) continue
      const retail = Math.min(4.61, (cap - y) / floors + 0.484)
      const dir = Math.abs(B[0] - A[0]) > Math.abs(B[1] - A[1]) ? 0 : 2
      const wall = rings.map((r) =>
        r.map(([x, h, z]) => [x, h < low + 0.2 ? Math.min(h, g(x, z) - 0.413) : h, z]),
      )
      polygon(wall, (p) => [p[dir], p[1]], coatings[num % coatings.length], 250)
      faces.splice(j, 1)
      tier(1)
      const n = Math.max(1, Math.round(w / 8.2))
      for (let k = 0; k < n; k++) {
        const x = w * ((k + 0.5) / n - 0.5)
        const id = sign === 30 && (k || bays !== 3) ? undefined : sign
        const col = sign === 30 ? 0x283d30 : wood[(k + num) % wood.length]
        boutique(f, x, w / n - 0.138, y + retail - 0.235, col, id, sign === 30 ? false : (key + k) % 3 === 1)
      }
      if (sign === 30 && bays === 5) {
        f.box(0, y + retail - 0.883, 0.397, w - 0.21, 0.653, 0.14, 0x223b31)
        letters(f, 0, y + retail - 0.843, 0.481, 6.88, 0.57, 30)
        for (let u of [-7.08, 7.08]) {
          const p = (x, t) => f.point(u + x, y + retail - 0.794 + 0.488 * t, 0.509)
          for (let k of [-1, 1])
            for (let j = 0; j < 9; j++) {
              const q = (i) => p(k * 0.17 + 0.173 * cos((i * pi) / 9), sin((i * pi) / 9))
              beam(q(j), q(j + 1), 0.044, 0xffc245, 4)
            }
        }
        plaque(f, -w * 0.5 + 1.28, y + retail + 0.412, 0.235, 2)
      }
      upper(f, y + retail, cap, bays, floors - 1, num)
      tier(0)
      break
    }
  }
}
const avenue = [
  null, // Monoprix, including the corner balcony, is built in midi.mjs.
  [[33.89, 64.07], [38.52, 80.17], 2, 3.86],
  [[38.64, 80.15], [43.29, 96.29], 2, 2.88],
  [[43.01, 96.31], [45.76, 106.03], 1, 3.51],
  [[45.83, 106.01], [50.28, 121.72], 2, 3.53],
  [[50.28, 121.72], [57.04, 145.57], 3, 3.61],
  [[56.96, 145.52], [61.44, 161.15], 2, 3.57],
  [[61.36, 161.18], [66, 177.12], 2, 3.68],
  [[66.23, 176.84], [71.71, 196.45], 2, 3.65],
  null, // 1 rue de Maguelone has its own stone bays and iron canopy. Keep the other shop indices.
  [[30.23, 112.75], [20.99, 80.14], 4, 3.33],
  [[55.42, 201.48], [44.67, 164.15], 4, 3.69],
  [[100.69, 301.28], [105.07, 316.5], 2, 3.68],
  [[76.17, 197.89], [88.03, 182.27], 2, 3.55],
  [[34.01, 196.3], [51.06, 204.99], 2, 3.51],
]
function corner(path, seed) {
  for (let j = 1; j < path.length; j++) {
    const f = line(path[j - 1], path[j])
    const w = f.w,
      y = 29.12
    flat(f, 0, y - 0.75, 0.04, w + 0.043, 3.67, 0x443f3a, 30, 1, 1)
    f.box(w / 2, y - 0.8, 0.055, 0.099, 3.72, 0.109, iron)
    f.box(0, y + 2.79, 0.102, w + 0.071, 0.791, 0.257, wood[seed])
    for (let h of [33.04, 37.1, 41.14, 45.2, 49.38]) {
      const first = h === 33.04 || h === 45.2
      const depth = first ? 0.72 : 0.247
      f.box(0, h - 0.185, depth * 0.382, w + depth * 0.54, 0.193, depth, stone)
      f.box(0, h - 0.052, depth * 0.54, w + depth * 0.625, 0.094, depth + 0.077, white)
      if (first) {
        flat(f, 0, h, 0.765, w + 0.481, 0.888, iron, 8, 4)
        f.box(0, h + 0.882, 0.765, w + 0.518, 0.073, 0.061, iron)
      }
    }
  }
  const f = line(path[1], path.at(-2))
  const v = seed === 2 ? 0.478 : 0.623
  const front = frame(...f.p(0, v), f.dir)
  for (let y of [33.04, 37.1, 41.14, 45.2]) bay(front, 0, y, 3.81, 4.03, seed, true)
}
export function avenueShops() {
  tier(1)
  for (const [i, front] of avenue.entries()) {
    if (!front) continue
    const [a, b, n, h] = front
    const f = line(a, b),
      width = f.w / n
    for (let k = 0; k < n; k++) {
      const u = (k + 0.5 - n / 2) * width
      const drug = i === 10 && (k === 1 || k === 2)
      const y = g(...f.p(u))
      boutique(
        f,
        u,
        width - 0.246,
        y + h,
        drug ? 0x255641 : wood[(i * 11 + k) % wood.length],
        drug ? 9 : undefined,
        !drug && i % 3 === 1 ? 2 : k === 1 && !drug,
      )
      if (drug) {
        const v = frame(...f.p(u + width * 0.41, 0.937), f.dir + pi / 2)
        f.box(u + width * 0.41, y + 2.828, 0.54, 0.093, 0.09, 1.096, iron)
        for (let [w, d] of [
          [1.11, 0.382],
          [0.382, 1.11],
        ]) {
          v.box(0, y + 2.81 - d * 0.5, 0, w, d, 0.204, 0x176240)
          for (let s of [-1, 1])
            v.box(0, y + 2.843 - d * 0.5, s * 0.112, w - 0.072, d - 0.071, 0.04, 0x4dd287, 24)
        }
      }
    }
    if (i === 8 || i === 11)
      plaque(f, (i === 8 ? 1 : -1) * (f.w / 2 - 1.331), g(...f.p(0)) + h + 0.53, 0.267, 2.132)
  }
  corner(
    [
      [71.71, 196.45],
      [72.14, 197.05],
      [72.58, 197.54],
      [73.07, 197.91],
      [73.73, 198.18],
      [74.55, 198.31],
      [75.48, 198.21],
      [76.17, 197.89],
    ],
    2,
  )
  corner(
    [
      [51.06, 204.99],
      [52.56, 205.23],
      [53.91, 204.86],
      [54.85, 204],
      [55.28, 203.09],
      [55.42, 201.48],
    ],
    1,
  )
  tier(0)
}
