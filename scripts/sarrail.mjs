import { g, quad, tri, polygon, beam, post, lathe, tier, tint, pi, sin, cos } from './mesh.mjs'
import {
  elevation,
  both,
  balcony,
  windowBay,
  column,
  course,
  panelDoor,
  pediment,
  iron,
  buff,
  ivory,
  reveal,
} from './dressed-stone.mjs'
import { sash, volute, bow, dormer, slateOrTile, rosette } from './charles-amans.mjs'
import { boulevardSurface, streetHeight, location, kerb } from './bonne-nouvelle.mjs'
import { sarrailAccess } from './sarrail-access.mjs'
import { sarrailPanels, sarrailReliefs } from '../src/sarrail.js'

// Surveyed street edges run south to north. Numbers are CityGML face
// indices, not plot numbers. Two models share the auditorium facade.
const plots = {
  B140310: [78, 79],
  B140330: [23, 46],
  B140322: [27],
  B140321: [37],
  B140325: [22],
  B140308: [5, 8, 20],
  B140316: [2],
  B140323: [12],
  B140302: [54, 71],
  B140283: [7],
  B140297: [36],
  B140278: [123, 124, 125, 126, 127],
  B140304: [106],
  B140282: [92, 95],
}
const chalk = 0xe8dac2,
  stone = 0xd8c5a6,
  shadow = 0x887665,
  trim = 0xbab7a6,
  steel = 0x303436,
  grey = 0x797b79,
  burgundy = 0x562624
const axes = (n, w, u = 0) => Array.from({ length: n }, (_, i) => u + w * ((i + 0.5) / n - 0.5))
const frame = (x, z, X, Z) => Object.assign(elevation([x, z], [X, Z]), { glassMaterial: 170 })
function front(f, u, y, v, w, h, c, m = 0, n = 1, t = 1) {
  const p = f.point,
    l = u - w * 0.5,
    r = u + w * 0.5
  quad(p(l, y, v), p(r, y, v), p(r, y + h, v), p(l, y + h, v), c, m, 0, 0, n, t)
}
function label(f, key, u, y, v, w, h, col = ivory) {
  const [x, t, a, b] = sarrailPanels[key],
    p = f.point,
    l = u - w / 2,
    r = u + w / 2
  quad(
    p(l, y, v),
    p(r, y, v),
    p(r, y + h, v),
    p(l, y + h, v),
    col,
    158,
    (x + 2) / 2048,
    1 - (t + b - 1) / 512,
    (x + a - 2) / 2048,
    1 - (t + 1) / 512,
  )
}
function cornice(f, h, rich = true) {
  course(f, h - 0.49, f.w, 0, 0, rich)
  if (rich) {
    f.box(0, h - 0.97, 0.054, f.w, 0.297, 0.198, stone, 250)
    f.box(0, h - 1.04, 0.118, f.w, 0.091, 0.293, ivory)
    for (let x of axes(Math.round(f.w / 0.87), f.w)) f.box(x, h - 0.842, 0.13, 0.218, 0.324, 0.348, buff)
  }
}
function base(f, ground, top, c = stone, blocks = true) {
  tier(0)
  front(f, 0, ground - 1.05, 0, f.w, top - ground + 1.05, c, 250)
  tier(1)
  f.box(0, ground - 0.36, 0.025, f.w, 0.708, 0.12, tint(c, 0.77), 250)
  if (blocks)
    for (let y = ground + 0.37; y < ground + 3.45; y += 0.416) front(f, 0, y, 0.02, f.w, 0.024, 0x96846d)
}
function pier(f, u, y, H, w = 0.62) {
  const b = f.box
  b(u, y, 0.083, w, H, 0.235, stone, 250)
  for (let x of axes(5, w * 0.85, u)) b(x, y + 0.24, 0.199, 0.047, H - 0.53, 0.024, 0xb7a48b)
  for (let dy of [0, 0.152, H - 0.24, H - 0.132]) b(u, y + dy, 0.125, w + 0.17, 0.127, 0.355, ivory)
  for (let s of both) volute(f, u, y + H - 0.526, 0.293, s, 0.255)
}
function balusters(f, u, y, v, w, h = 0.88) {
  const b = f.box
  b(u, y, v, w, 0.13, 0.29, buff)
  b(u, y + h - 0.128, v, w, 0.128, 0.314, ivory)
  tier(2)
  for (let x of axes(Math.round(w / 0.262), w, u)) {
    lathe(
      ...f.point(x, y + 0.105, v),
      [
        [0.096, 0],
        [0.096, 0.066],
        [0.059, 0.119],
        [0.086, h * 0.297],
        [0.044, h * 0.531],
        [0.08, h - 0.263],
        [0.089, h - 0.207],
      ],
      chalk,
      7,
    )
  }
  tier(1)
}
function run(f, u, y, w, d, xs) {
  const b = f.box
  b(u, y - 0.236, d * 0.5 - 0.05, w, 0.238, d + 0.174, buff, 250)
  b(u, y - 0.101, d * 0.5, w + 0.11, 0.112, d + 0.136, ivory)
  for (let x of xs) {
    b(x, y - 0.874, 0.12, 0.252, 0.681, 0.252, buff)
    b(x, y - 0.391, d * 0.46, 0.321, 0.17, d * 0.903, ivory)
    beam(f.point(x, y - 0.832, 0.126), f.point(x, y - 0.347, d * 0.78), 0.115, stone, 7)
  }
  if (w > 28) for (let s of both) balcony(f, u + (s * w) / 4, y, d, w * 0.5 - 0.084)
  else balcony(f, u, y, d, w - 0.144)
}
function fan(f, x, y, v, r, rise, c = 0x3b454a, trim = ivory) {
  const p = f.point
  for (let i = 0; i < 20; i++) {
    const end = (j) => p(x + r * cos((pi * j) / 20), y + rise * sin((pi * j) / 20), v)
    tri(p(x, y, v), end(i), end(i + 1), c)
    if (i % 4 === 2) beam(p(x, y, v + 0.022), end(i), 0.023, trim, 4)
  }
  bow(f, x, y, v + 0.052, r, rise, reveal, 0.067)
  bow(f, x, y, v + 0.136, r + 0.066, rise + 0.066, trim, 0.195)
  f.box(x, y + rise - 0.06, v + 0.121, 0.215, 0.388, 0.217, buff)
}
function panel(f, x, y, v, w, h, join = steel, n = 2, mat = 170) {
  const b = f.box
  front(f, x, y, v, w, h, 0x556479, mat)
  for (let i = 0; i <= n; i++) b(x + w * (i / n - 0.5), y, v + 0.023, 0.064, h, 0.081, join)
  for (let a of [0, h * 0.748, h - 0.067]) b(x, y + a, v + 0.027, w, 0.071, 0.089, join)
}
function shutter(f, u, y, v, w, h, paint) {
  const b = f.box
  front(f, u, y, v, w, h, 0x34393a)
  for (let x of axes(4, w - 0.035, u)) {
    b(x, y + 0.046, v + 0.032, w / 4 - 0.044, h - 0.084, 0.061, paint)
    tier(2)
    for (let d = 0.19; d < h - 0.08; d += 0.105)
      front(f, x, y + d, v + 0.073, w / 4 - 0.101, 0.02, tint(paint, 0.69))
    tier(1)
  }
}
function quoins(f, y, H) {
  for (let s of both) {
    const n = Math.round((H - y) / 0.435)
    for (let t = 0; t < n; t++)
      f.box(
        s * (f.w / 2 - 0.296),
        y + ((H - y) * t) / n,
        0.057,
        0.596,
        (H - y) / n - 0.023,
        0.189,
        chalk,
        250,
      )
  }
}
// Cabrières-Sabatier. The gallery is open to rue Montpellieret as well
// as to the Esplanade. The original roof includes the gallery ceiling.
function cabrieres() {
  const f = frame(107.38, -302.47, 110.63, -322.91),
    a = frame(110.63, -322.91, 91.76, -320.78)
  const b = f.box
  for (let side of [f, a]) {
    const k = side === f,
      box = side.box,
      xs = k ? axes(6, 18.74) : [-7.75, -4.43, -1.12, 2.32, 5.62, 8.045]
    base(side, 36.93, 44.572, 0xe5d6b9, false)
    quoins(side, 37.04, 49.31)
    for (let u of xs) {
      const w = k ? 1.58 : 1.365
      front(side, u, 38.213, 0.052, w, 0.742, 0x2d2b29)
      fan(side, u, 38.955, 0.049, w / 2, 0.206, 0x302f2d, stone)
      for (let r of axes(8, w, u)) box(r, 38.228, 0.087, 0.036, 0.796, 0.046, 0x58524b)
      box(u, 40.27, 0.042, w + 0.391, 3.38, 0.098, buff)
      shutter(side, u, 40.401, 0.113, w, 3.156, 0x7e8884)
      balusters(side, u, 40.344, 0.254, w + 0.085, 0.678)
      bow(side, u, 43.563, 0.182, w / 2 + 0.07, 0.198, chalk, 0.116)
      rosette(side, u, 43.774, 0.242, 0.189)
      if (!k && u > -6) {
        shutter(side, u, 45.063, 0.049, w, 3.49, 0x919890)
        box(u, 48.54, 0.089, w + 0.375, 0.173, 0.202, ivory)
        rosette(side, u, 48.744, 0.215, 0.183)
      }
    }
    box(0, 39.692, 0.046, side.w, 0.17, 0.189, shadow)
    box(0, 39.851, 0.092, side.w, 0.174, 0.282, ivory)
    box(0, 44.363, 0.083, side.w, 0.202, 0.226, reveal)
    box(0, 44.543, 0.101, side.w, 0.131, 0.325, ivory)
    cornice(side, 49.601, false)
    for (let x of axes(Math.round(side.w / 0.44), side.w)) box(x, 48.947, 0.116, 0.183, 0.176, 0.239, ivory)
  }
  tier(0)
  b(0, 44.347, -1.65, f.w, 0.265, 3.37, buff)
  b(0, 48.947, -1.491, f.w, 0.648, 3.138, stone)
  front(f, 0, 44.54, -3.065, f.w, 5.065, 0xb7a78d, 250)
  front(a, 1.46, 44.55, 0, a.w - 2.92, 5.05, 0xe6d7bc, 250)
  tier(1)
  for (let x of axes(5, 15.57)) {
    sash(f, x, 44.684, -3.033, 1.58, 3.39, trim, 3)
    pediment(f, x, 48.203, -2.883, 2, 0.387)
  }
  balusters(f, 0, 44.642, 0.048, 19.46, 0.783)
  balusters(a, -7.943, 44.642, 0.038, 2.985, 0.783)
  for (let x of axes(6, 18.69)) {
    b(x, 44.588, 0.03, 0.681, 0.815, 0.59, stone)
    column(f, x, 45.36, -0.077, 3.677, 0.244)
    tier(2)
    for (let j = 0; j < 10; j++) {
      let a = (pi * j) / 9
      beam(
        f.point(x + 0.243 * cos(a), 45.667, -0.077 + 0.243 * sin(a)),
        f.point(x + 0.206 * cos(a), 48.624, -0.077 + 0.206 * sin(a)),
        0.019,
        0xa9977d,
        4,
      )
    }
    tier(1)
  }
  b(f.w / 2 - 0.323, 44.472, -0.24, 0.676, 4.69, 0.63, chalk, 250)
  b(-f.w / 2 + 0.342, 44.472, -0.24, 0.685, 4.69, 0.63, chalk, 250)
  // Vertical museum flag on the corner.
  for (let y of [40.122, 43.838]) b(9.51, y, 0.61, 0.058, 0.066, 1.33, steel)
  const flag = Object.assign(elevation(f.p(9.51, 1.21), f.p(9.51, 0.23)), { glassMaterial: 170 })
  for (let side of [flag, elevation(f.p(9.51, 0.23), f.p(9.51, 1.21))]) {
    front(side, 0, 40.178, 0.024, 0.981, 3.662, 0x972433)
    for (let j = 0; j < 4; j++) front(side, 0, 43.1 - j * 0.109, 0.046, 0.694 - 0.047 * j, 0.039, ivory)
    front(side, 0, 40.422, 0.048, 0.853, 1.782, 0xc68456, 159, 6, 1)
  }
}

// Hôtel Granier, elevation by Cassan. Continuous piano nobile and
// individual upper balconies. The attic is 28 cm behind the main wall.
function granier() {
  const f = frame(104.87, -286.5, 107.38, -302.47),
    b = f.box
  const xs = axes(4, 15.435)
  base(f, 36.84, 52.12, 0xdcc8a8, false)
  quoins(f, 36.883, 51.319)
  for (let [i, x] of xs.entries()) {
    const door = i === 3
    const w = door ? 2.593 : 1.905
    if (door) panelDoor(f, x, 36.861, 0.069, w, 3.787, 0x413329)
    else {
      b(x, 37.622, 0.059, 2.36, 3.321, 0.143, chalk, 250)
      shutter(f, x, 37.952, 0.139, w, 2.724, 0x938f80)
      b(x, 37.792, 0.111, 2.281, 0.164, 0.314, ivory)
    }
    fan(f, x, 40.659, 0.141, w / 2, door ? 1.165 : 0.946, door ? 0x45352b : 0x88867c)
    bow(f, x, 40.669, 0.29, 1.461, 1.356, buff, 0.147)
    for (let [y, h] of [
      [43.137, 2.883],
      [47.606, 2.738],
    ])
      sash(f, x, y, 0.066, 1.524, h, 0xbab5a1, i)
    pediment(f, x, 46.285, 0.174, 2.033, 0.415)
    run(f, x, 47.619, 2.345, 0.886, [x - 0.756, x + 0.756])
    b(x, 50.452, 0.127, 2.02, 0.14, 0.287, ivory)
    b(x, 50.598, 0.103, 2.328, 0.117, 0.39, buff)
    rosette(f, x, 50.82, 0.272, 0.196)
    if (i !== 3) {
      const u = x + 1.929
      pier(f, u, 43.133, 8.02, 0.576)
      b(u, 37.267, 0.1, 0.954, 2.692, 0.192, buff)
      b(u, 37.465, 0.21, 0.703, 2.306, 0.071, stone)
      for (let s of both) volute(f, u, 41.427, 0.315, s, 0.38)
      carving(f, 'console', u, 41.329, 0.403, 0.756, 1.571)
      carving(f, 'console', u, 50.037, 0.383, 0.821, 1.191)
    }
  }
  run(f, 0, 43.115, 15.751, 1.092, axes(5, 19.012))
  cornice(f, 52.121)
  const loft = frame(104.59, -286.57, 107.1, -302.52)
  front(loft, 0, 52.112, 0, loft.w, 2.87, 0xd8c6a9, 250)
  for (let x of xs) {
    sash(loft, x, 52.592, 0.03, 1.253, 1.711, trim, 2)
    const roof = frame(...loft.p(x - 1, -0.373), ...loft.p(x + 1, -0.373))
    roof.box(0, 55.092, -0.274, 1.309, 1.432, 1.184, 0x606775)
    panel(roof, 0, 55.257, 0.338, 0.951, 1.059, grey, 2)
    fan(roof, 0, 56.316, 0.339, 0.491, 0.254, 0x555865, 0xa19c91)
    roof.box(0, 55.189, 0.32, 1.422, 0.116, 0.364, 0xbbb6ab)
    roof.box(0, 56.396, -0.164, 1.263, 0.176, 1.024, grey)
  }
  course(loft, 54.441)
}
function thirtyOne(f) {
  const b = f.box,
    xs = axes(5, 11.341)
  base(f, 36.75, 53.91, 0xece7db)
  for (let [i, x] of xs.entries()) {
    if (!i || i === 4) panelDoor(f, x, 36.712, 0.076, 1.278, 2.843, steel)
    else panel(f, x, 37.397, 0.053, 1.316, 2.365, steel, 1, 171)
    for (let [j, y] of [40.57, 44.47, 48.274].entries()) {
      panel(f, x, y, 0.051, 1.043, 2.484, steel)
      if ((j + i) % 3 === 0) shutter(f, x, y + 1.232, 0.135, 1.08, 1.32, 0x736f61)
    }
    front(f, x, 51.91, 0.036, 0.806, 1.086, 0x46494a, 170)
  }
  for (let y of [40.565, 44.464, 48.263]) {
    run(f, 0, y, 12, 1.348, axes(6, 13.554))
    for (let x of axes(6, 13.554)) {
      for (let j = 0; j < 7; j++)
        b(x, y - 1.174 + j * 0.134, 0.13 + 0.077 * j, 0.183, 0.131, 0.235 + j * 0.15, ivory)
    }
  }
  for (let x of axes(12, 11.62)) b(x, 52.768, 0.232, 0.127, 0.81, 0.527, ivory)
  b(0, 53.622, 0.249, f.w, 0.16, 0.785, ivory)
  b(0, 53.775, 0.201, f.w, 0.157, 0.707, grey)
  b(0, 51.379, 0.073, f.w, 0.134, 0.239, buff)
}
function sphere(f, u, y, v, r, col) {
  lathe(
    ...f.point(u, y, v),
    Array.from({ length: 9 }, (_, j) => [r * sin((j * pi) / 8), -r * cos((j * pi) / 8)]),
    col,
    11,
  )
}
// Map detail panels into the blank space above the café legend. Store
// local texel coordinates to preserve one-pixel precision in the mesh.
function reliefUv(key, u, v) {
  const [x, y, w, h] = sarrailReliefs[key]
  return [(x + 1.5 + u * (w - 3)) / 512, (y + 1.5 + v * (h - 3)) / 512]
}
function carving(f, key, x, y, v, w, h) {
  const p = f.point,
    l = x - w / 2,
    r = x + w / 2
  const [a, b] = reliefUv(key, 0, 1),
    [c, d] = reliefUv(key, 1, 0)
  quad(p(l, y, v), p(r, y, v), p(r, y + h, v), p(l, y + h, v), ivory, 160, a, b, c, d)
}
function rooster(f) {
  // Project onto a convex pediment, with additional depth over the
  // tail, chest, globe, foliage and console. Clip to the curved coping.
  const count = 48
  const point = (j, i) => {
    const t = i / count
    const span =
      t < 0.234 ? Math.sqrt(1 - (1 - t / 0.234) ** 2) * 1.161 : t < 0.893 ? 1.615 : 1.615 - (t - 0.893) * 8.8
    const x = span * ((2 * j) / count - 1),
      y = 49.86 - t * 4.786
    const pad = (u, h, w, l) => Math.max(0, 1 - ((x - u) / w) ** 2 - ((y - h) / l) ** 2)
    const v =
      0.279 +
      0.268 * pad(0, 47.62, 0.47, 0.743) +
      0.165 * pad(0.45, 47.72, 0.49, 0.395) +
      0.111 * pad(-0.108, 48.19, 0.192, 0.414) +
      0.224 * pad(0, 46.85, 0.327, 0.232) +
      0.327 * pad(0.019, 46.266, 0.672, 0.579) +
      0.133 * pad(Math.abs(x), 45.651, 1.339, 0.562)
    return [f.point(x, y, v), reliefUv('crest', 0.5 + x / 3.244, t)]
  }
  for (let i = 0; i < count; i++)
    for (let j = 0; j < count; j++) {
      let [a, A] = point(j, i),
        [b, B] = point(j + 1, i),
        [c, C] = point(j + 1, i + 1),
        [d, D] = point(j, i + 1)
      tri(a, b, c, chalk, 160, A, B, C)
      tri(a, c, d, chalk, 160, A, C, D)
      if (j === 0 || j === count - 1) {
        const u = j === 0 ? a : b,
          v = j === 0 ? d : c
        quad(u, v, [v[0] - 0.167, v[1], v[2] - 0.028], [u[0] - 0.167, u[1], u[2] - 0.028], buff)
      }
    }
  carving(f, 'cartouche', 0, 44.469, 0.421, 0.538, 0.732)
}
function pathe() {
  const f = frame(100.49, -258.02, 103.18, -274.49),
    b = f.box,
    p = f.point
  base(f, 36.646, 46.447, 0xd4c2a1, false)
  // The frontispiece rises above the two pitched roof planes.
  tier(0)
  b(0, 46.032, -0.138, f.w, 1.216, 0.398, 0xd5c5a6, 250)
  b(0, 46.883, -0.031, 4.186, 1.877, 0.504, stone, 250)
  b(0, 48.679, -0.031, 2.283, 0.331, 0.525, stone)
  tier(1)
  for (let i = 0; i < 22; i++) {
    const q = (j, v) => p(1.186 * cos((j * pi) / 22), 48.766 + 1.098 * sin((j * pi) / 22), v)
    tri(p(0, 48.766, 0.219), q(i, 0.219), q(i + 1, 0.219), stone, 250)
    quad(q(i, 0.219), q(i + 1, 0.219), q(i + 1, -0.291), q(i, -0.291), buff)
    beam(q(i, 0.229), q(i + 1, 0.229), 0.098, shadow, 6)
  }
  for (let s of both) {
    b(5.128 * s, 47.048, 0.092, 6.26, 0.194, 0.324, ivory)
    b(5.128 * s, 47.926, 0.085, 6.26, 0.218, 0.333, stone)
    for (let x of axes(11, 6.28, 5.128 * s)) b(x, 47.242, 0.039, 0.282, 0.684, 0.384, chalk)
    for (let x of axes(13, 5.801, 4.986 * s)) b(x, 46.377, 0.092, 0.206, 0.275, 0.31, ivory)
    b(s * 5.118, 46.63, 0.065, 6.26, 0.313, 0.423, buff)
    b(s * 1.772, 46.747, 0.225, 0.56, 2.075, 0.503, stone)
    b(s * 1.772, 48.755, 0.26, 0.823, 0.143, 0.636, ivory)
    carving(f, 'cornice', s * 5.104, 46.141, 0.294, 6.117, 0.854)
    carving(f, 'block', s * 6.877, 42.523, 0.052, 1.742, 3.502)
    for (let x of [s * 1.787]) {
      lathe(
        ...p(x, 48.793, 0.115),
        [
          [0.121, 0],
          [0.106, 0.28],
          [0.078, 0.35],
          [0.121, 0.488],
          [0.059, 1.039],
          [0.089, 1.167],
          [0, 1.325],
        ],
        shadow,
        9,
      )
    }
    for (let x of [s * 1.77, s * 7.201]) {
      const y = Math.abs(x) > 3 ? 41.565 : 48.295
      beam(p(x, y, 0.153), p(x, y + 0.613, 1.043), 0.051, iron)
      beam(p(x, y + 0.632, 0.111), p(x, y + 0.632, 1.075), 0.05, iron)
      beam(p(x, y + 0.627, 1.045), p(x, y - 0.364, 1.045), 0.047, iron)
      sphere(f, x, y - 0.525, 1.045, 0.257, 0xffe8b3)
    }
    for (let x of [s * 4.514, s * 1.461]) {
      b(x, 40.553, 0.115, 0.201, 0.574, 0.296, stone)
      rosette(f, x, 40.995, 0.314, 0.106)
      b(x, 41.008, 0.119, 0.331, 0.133, 0.363, chalk)
    }
    b(1.57 * s, 42.693, 0.081, 0.433, 1.945, 0.238, buff)
    carving(f, 'garland', 1.57 * s, 42.616, 0.224, 0.613, 2.061)
    for (let x of [s * 4.514, s * 1.461]) carving(f, 'console', x, 40.143, 0.372, 0.448, 1.05)
    b(7.908 * s, 36.556, 0.067, 0.473, 10.682, 0.159, stone, 250)
    b(6.891 * s, 39.534, 0.134, 1.226, 0.151, 0.416, buff, 250)
    b(6.891 * s, 39.447, 0.199, 1.297, 0.096, 0.415, shadow)
    for (let d of both) b(6.891 * s + d * 0.84, 39.79, 0.074, 0.064, 6.164, 0.167, stone, 250)
    for (let y of [37.3, 41.067, 45.664]) b(7.659 * s, y, 0.231, 0.156, 0.083, 0.196, shadow)
    post(...p(7.661 * s, 36.645, 0.17), 0.061, 9.783, grey, 8)
  }
  // Elliptical frieze, continuing down both jambs with square keys.
  const at = (a, r, v) => p((5.463 + r) * cos(a), 42.555 + (3.294 + r) * sin(a), v)
  for (let j = 0; j < 48; j++) {
    const a = (pi * j) / 48,
      d = (pi * (j + 1)) / 48
    quad(
      at(a, -0.222, 0.138),
      at(d, -0.222, 0.138),
      at(d, 0.222, 0.138),
      at(a, 0.222, 0.138),
      j % 4 ? 0xbca888 : buff,
      250,
    )
    for (let r of [-0.239, 0.239]) beam(at(a, r, 0.163), at(d, r, 0.163), 0.062, chalk)
    tier(2)
    const [u, v] = reliefUv('arch', (j % 24) / 24, 1),
      [U, V] = reliefUv('arch', ((j % 24) + 1) / 24, 0)
    quad(
      at(a, -0.211, 0.177),
      at(d, -0.211, 0.177),
      at(d, 0.211, 0.177),
      at(a, 0.211, 0.177),
      stone,
      160,
      u,
      v,
      U,
      V,
    )
    tier(1)
  }
  for (let s of both) {
    b(s * 5.463, 36.664, 0.047, 0.492, 5.891, 0.191, 0xc1ad91, 250)
    for (let x of [-0.239, 0.239]) b(s * 5.463 + x, 36.644, 0.143, 0.093, 5.942, 0.105, chalk)
    for (let j = 0; j < 2; j++)
      carving(f, s > 0 ? 'post' : 'stem', 5.463 * s, 36.664 + j * 2.946, 0.174, 0.392, 2.946)
  }
  for (let x of [-3.074, 0, 3.074]) {
    const h = x ? 1.299 : 1.742
    panelDoor(f, x, 36.651, 0.076, 2.072, 3.845, burgundy)
    for (let dx of [-0.499, 0.499]) {
      panel(f, x + dx, 37.617, 0.216, 0.839, 1.738, burgundy, 1, 170)
      front(f, x + dx, 39.637, 0.22, 0.8, 0.503, 0x35434b, 170)
      label(f, 'centre', x + dx, 38.213, 0.277, 0.695, 0.086)
    }
    b(x, 40.52, 0.106, 2.247, 0.103, 0.257, shadow)
    front(f, x, 42.306, 0.067, 1.884, h, 0x3c4b57, 170)
    fan(f, x, 42.306 + h, 0.066, 0.942, 0.384, 0x424950, buff)
    b(x, 42.29, 0.142, 0.145, h + 0.392, 0.163, stone)
  }
  b(0, 41.131, 0.087, 9.17, 0.583, 0.188, chalk, 250)
  label(f, 'pathe', 0, 41.175, 0.467, 7.926, 0.484, 0x695f51)
  b(0, 41.068, 0.167, 9.228, 0.083, 0.21, buff)
  beam(p(0, 40.923, 0.15), p(0, 41.006, 1.111), 0.047, iron)
  sphere(f, 0, 40.687, 1.107, 0.22, 0xffefcb)
  beam(p(0, 41.71, 0.222), p(0, 43.462, 0.721), 0.023, iron)
  for (let i = 0; i < 3; i++) {
    let t = i * 0.208
    quad(
      p(t, 42.577, 0.565),
      p(t + 0.208, 42.561, 0.614),
      p(t + 0.208, 43.403, 0.769),
      p(t, 43.421, 0.721),
      [0x244b78, 0xf6f0df, 0xc33833][i],
    )
  }
  b(0, 44.48, 0.184, 0.404, 0.658, 0.351, buff)
  rooster(f)
}

function awning(f, x, w, y, key, c) {
  const p = f.point
  for (let s of both)
    beam(
      p(x + s * (w / 2 - 0.043), y - 0.862, 0.1),
      p(x + s * (w / 2 - 0.043), y - 0.638, 1.783),
      0.026,
      steel,
    )
  quad(
    p(x - w / 2, y, 0.158),
    p(x + w / 2, y, 0.158),
    p(x + w / 2, y - 0.617, 1.843),
    p(x - w / 2, y - 0.617, 1.843),
    c,
  )
  f.box(x, y - 0.919, 1.832, w, 0.309, 0.042, 0x352a2c)
  label(f, key, x, y - 0.863, 1.879, w * 0.87, 0.198)
}
function shops() {
  for (let [f, tabac, h] of [
    [frame(99.41, -247.11, 100.45, -252.78), false, 43.326],
    [frame(99.52, -252.85, 100.49, -258.02), true, 42.852],
  ]) {
    const b = f.box,
      w = f.w
    base(f, 36.52, h, tabac ? 0xd0bfa8 : 0xd8d0bd, false)
    b(0, 39.578, 0.042, w, 0.217, 0.188, stone)
    panel(f, 0, 36.505, 0.098, w - 0.55, 2.863, steel, 4, 171)
    if (tabac) {
      b(0, 42.258, 0.11, w, 0.828, 0.277, 0xe6d9be)
      label(f, 'tabac', 0, 42.361, 0.276, 3.019, 0.626, 0xbb3320)
      windowBay(f, -0.731, 40.107, 0.064, 0.877, 1.508, 'bars')
      b(2, 39.65, 0.499, 0.209, 1.129, 0.738, 0xb72d1c)
      for (let side of both)
        label(
          elevation(f.p(2 * 1.062, 0.491 - side * 0.364), f.p(2 * 1.062, 0.491 + side * 0.364)),
          'tabac',
          0,
          40.018,
          0.014,
          0.665,
          0.231,
        )
      for (let s of both) b(s * 2.047, 36.565, 0.438, 0.081, 2.924, 0.073, steel)
      b(0, 39.352, 0.412, w, 0.1, 0.887, iron)
    } else {
      for (let i of both) panel(f, i * 1.861, 40.641, 0.054, 0.675, 1.57, iron, 1)
      shutter(f, 0, 40.62, 0.07, 1.912, 1.595, 0x7b7667)
      b(0, 39.793, 0.097, 3.565, 0.73, 0.198, 0xeee5d1)
      label(f, 'business', 0, 40.049, 0.21, 2.521, 0.271, steel)
      b(0, 43.218, 0.644, w, 0.111, 1.433, grey)
      for (let x of axes(9, w)) b(x, 43.114, 0.621, 0.061, 0.105, 1.431, iron)
    }
  }
}
function curvedDeck(f, u, y, w, d, stoneRail) {
  const p = f.point,
    radius = stoneRail ? w / 2 : 0.863
  const at = (j, h) =>
    p(
      u + (w / 2 - radius) * Math.sign(j - 9) + radius * sin(((j - 9) * pi) / 18),
      y + h,
      d - radius + radius * cos(((j - 9) * pi) / 18),
    )
  for (let i = 0; i < 18; i++) {
    const a = at(i, 0),
      b = at(i + 1, 0)
    tri(p(u, y, 0.022), a, b, stoneRail ? buff : grey)
    quad(at(i, -0.21), at(i + 1, -0.21), b, a, stoneRail ? buff : 0x77756a)
    if (stoneRail) {
      quad(a, b, at(i + 1, 0.844), at(i, 0.844), iron, 8, i / 3, 0, (i + 1) / 3, 1)
      beam(at(i, 0.864), at(i + 1, 0.864), 0.057, ivory)
      beam(at(i, -0.104), at(i + 1, -0.104), 0.091, ivory)
    } else {
      quad(a, b, at(i + 1, 0.61), at(i, 0.61), 0x5a554b)
      for (let h of [0.585, 0.79, 0.962]) beam(at(i, h), at(i + 1, h), 0.043, steel)
    }
    if (!(i % 3)) beam(a, at(i, 0.89), 0.034, iron)
  }
}
function milleis(f) {
  const b = f.box
  base(f, 36.442, 51.3, 0xebe3d5, false)
  b(0, 39.913, 0.134, f.w, 0.203, 0.479, ivory)
  b(0, 51.146, 0.297, f.w, 0.161, 0.891, stone)
  panelDoor(f, -4.911, 36.48, 0.076, 1.719, 2.605, iron)
  label(f, 'bank', 0.917, 39.216, 0.099, 4.449, 0.424, 0x413a35)
  for (let x of [-2.05, 1.121, 4.355]) {
    panel(f, x, 37.527, 0.057, 2.282, 1.399, trim, 1)
    for (let y of [40.636, 44.025, 47.273]) {
      panel(f, x, y, 0.054, 1.571, 2.025, trim)
      shutter(f, x, y + (x === 1.121 ? 0.711 : 1.324), 0.176, 1.614, x === 1.121 ? 1.373 : 0.76, 0xb4a792)
      if (y < 41) b(x, y + 0.273, 0.214, 1.83, 0.096, 0.121, steel)
    }
  }
  for (let y of [44.011, 47.247]) {
    curvedDeck(f, 1.3, y, 9.72, 1.521, false)
    for (let x of [-2.439, 0.833, 4]) b(x, y - 0.457, 0.501, 0.266, 0.336, 1.085, grey)
    curvedDeck(f, -5.551, y, 1.923, 1.068, false)
    panel(f, -5.551, y, 0.062, 1.21, 2.101, trim)
  }
}
function cafe(f) {
  const b = f.box
  base(f, 36.24, 43.104, 0xe8d6af, false)
  for (let u of axes(5, 12.593)) {
    panel(f, u, 40.018, 0.078, 1.757, 2.186, trim)
    b(u, 39.881, 0.076, 1.982, 0.148, 0.259, chalk)
  }
  for (let x of axes(5, 12.396)) {
    panel(f, x, 36.281, 0.079, 2.257, 2.585, 0x553b2d, 3, 171)
    b(x, 36.18, 0.141, 2.297, 0.541, 0.166, 0x574335)
    b(x + 1.19, 36.134, 0.156, 0.212, 2.777, 0.324, 0x4a372e)
  }
  b(0, 38.824, 0.217, 12.748, 0.874, 0.467, 0x493a31)
  label(f, 'cafe', 0, 38.991, 0.474, 4.258, 0.546)
  for (let s of both) label(f, 'cafe2', s * 4.643, 39.067, 0.474, 2.056, 0.298)
  b(0, 39.699, 0.418, 13.037, 0.135, 0.943, 0x706152)
  b(0, 42.773, 0.638, f.w + 0.44, 0.263, 1.59, 0x685b4c)
  b(0, 42.96, 1.486, f.w + 0.562, 0.123, 0.177, grey)
  for (let x of axes(18, f.w)) b(x, 42.612, 0.646, 0.073, 0.165, 1.361, 0x524435)
  for (let x of both) windowBay(f, x * 7.175, 37.037, 0.102, 0.934, 1.548, 'bars')
  const end = frame(88.46, -217.76, 94.59, -216.28)
  for (let x of [-1.46, 0.401]) windowBay(end, x, 37.291, 0.114, 0.873, 1.601, 'bars')
  panelDoor(end, 2.037, 36.279, 0.09, 1.298, 2.154, 0x433732)
  fan(end, 2.037, 38.435, 0.121, 0.671, 0.579, 0x544236)
  end.box(0, 40.089, 0.016, end.w, 0.155, 0.216, buff)
  for (let x of [-1.273, 1.512]) shutter(end, x, 40.546, 0.107, 1.074, 1.446, 0x897b68)
  const corner = frame(94.59, -216.28, 94.84, -218.14)
  windowBay(corner, 0, 37.102, 0.095, 0.871, 1.552, 'bars')
  corner.box(0, 40.089, 0.016, corner.w, 0.155, 0.216, buff)
}
// A circular iron railing following the sixteen cadastral chords around
// rue des Augustins. End caps butt onto the straight balcony runs.
function augustins(f, faces) {
  const side = frame(91.8, -211.66, 68.75, -217.55)
  for (let a of [f, side]) {
    const b = a.box,
      xs = axes(a === f ? 3 : 7, a.w - 0.38)
    base(a, 36.191, 51.3, 0xd9c5a8)
    quoins(a, 36.244, 50.476)
    for (let x of xs) {
      shutter(a, x, 37.543, 0.066, 1.332, 2.23, 0xaaa697)
      b(x, 37.389, 0.121, 1.673, 0.152, 0.224, chalk)
      b(x, 39.786, 0.114, 1.626, 0.207, 0.276, buff)
      front(a, x, 36.391, 0.095, 0.82, 0.488, steel)
      for (let [j, y] of [41.165, 45.577].entries()) {
        sash(a, x, y, 0.074, 1.477, 2.752, trim, 2 + j)
        if (!j) pediment(a, x, 44.189, 0.222, 1.998, 0.358)
        else {
          b(x, 48.587, 0.171, 1.998, 0.183, 0.272, ivory)
          run(a, x, y, 2.297, 0.892, [x - 0.711, x + 0.711])
        }
        rosette(a, x, y + 3.038, 0.307, 0.145)
      }
    }
    run(a, 0, 41.128, a.w, 0.936, xs)
    cornice(a, 51.298)
  }
  const q = frame(93.66, -208.54, 91.8, -211.66)
  for (let y of [41.128, 45.577]) sash(q, 0, y, 0.676, 1.454, 2.68, trim, 3)
  shutter(q, 0, 37.54, 0.713, 1.318, 2.244, 0xa39d8c)
  q.box(0, 37.396, 0.743, 1.648, 0.129, 0.226, chalk)
  q.box(0, 39.8, 0.743, 1.716, 0.223, 0.217, buff)
  pediment(q, 0, 44.207, 0.82, 1.962, 0.318)
  for (let x of [-1.243, 1.243])
    for (let y of [40.154, 44.58]) carving(q, 'console', x, y, 0.704, 0.366, 0.732)
  for (let i = 55; i <= 70; i++) {
    const [, [ring]] = faces[i],
      [[x, , z], [X, , Z]] = Array.from(new Map(ring.map((q) => [[q[0], q[2]].join(), q])).values())
    const a = frame(x, z, X, Z)
    front(a, 0, 35.21, 0, a.w, 16.09, stone, 250)
    for (let [y, H, w] of [
      [41.128, 0.23, 0.94],
      [45.577, 0.2, 0.907],
      [50.682, 0.21, 0.333],
      [51.246, 0.196, 0.459],
    ]) {
      // The normals of the source rings alternate at the tangent points.
      let s = a.p(0, 1)[0] > a.p(0, 0)[0] ? 1 : -1
      const p = (j, h, r) => a.point(j * (a.w / 2 + 0.18 * r * a.w), y + h, s * r)
      quad(p(-1, 0, 0), p(1, 0, 0), p(1, 0, w), p(-1, 0, w), chalk)
      quad(p(-1, 0, w), p(1, 0, w), p(1, -H, w), p(-1, -H, w), buff)
      if (y < 50) {
        quad(p(-1, 0, w), p(1, 0, w), p(1, 0.872, w), p(-1, 0.872, w), iron, 8, 0, 0, 0.644, 1)
        beam(p(-1, 0.88, w), p(1, 0.88, w), 0.043, iron)
      }
    }
  }
}
function boris(f) {
  const b = f.box
  base(f, 36.122, 57.38, 0xe3ceac, false)
  quoins(f, 36.104, 56.58)
  for (let y of [40.473, 45.883, 50.59, 55.522]) b(0, y - 0.276, 0.111, f.w, 0.186, 0.267, ivory)
  for (let s of both) {
    const x = s * 4.263
    for (let y = 36.505; y < 46; y += 0.368) b(s * 2.798, y, 0.104, 0.746, 0.31, 0.213, chalk, 250)
    for (let [j, y] of [40.626, 46.02, 50.747].entries()) {
      const h = j ? 2.996 : 3.19
      sash(f, x, y, 0.074, 1.642, h, 0xbfbbae, j + 2)
      if (!j) {
        fan(f, x, y + h, 0.121, 0.81, 0.741)
        for (let t of both) carving(f, 'garland', x + t * 1.155, 43.111, 0.297, 0.493, 1.625)
        carving(f, 'console', x, 39.667, 0.346, 0.492, 0.691)
        curvedDeck(f, x, y, 2.154, 1.134, true)
      } else {
        if (j === 1) bow(f, x, y + h + 0.366, 0.261, 1.134, 0.352, ivory, 0.171)
        balcony(f, x, y, 0.343, 2.036)
      }
      for (let dx of both) rosette(f, x + dx * 1.114, y + h - 0.168, 0.224, 0.191)
    }
    pier(f, s * 2.798, 46.023, 9.231)
  }
  for (let x of [-4.263, 0, 4.263]) {
    if (x > 0) panelDoor(f, x, 36.163, 0.117, 2.279, 3.619, 0x744226)
    else {
      const w = x ? 2.38 : 4.451
      panel(f, x, 36.158, 0.141, w, 3.377, burgundy, x ? 2 : 4, 171)
      b(x, 36.157, 0.164, w, 0.521, 0.193, burgundy)
      awning(f, x, w + 0.131, 39.683, x ? 'boris' : 'restaurant', 0xb53737)
    }
  }
  b(-2.23, 39.808, 0.131, 6.969, 0.574, 0.216, 0xbaa383, 250)
  label(f, 'boris', -2.067, 39.862, 0.269, 3.352, 0.418)
  panel(f, 0, 40.626, 0.132, 4.31, 3.653, trim, 3)
  curvedDeck(f, 0, 40.626, 3.824, 1.947, true)
  for (let y of [46.02, 50.747]) {
    for (let x of [-1.127, 1.127]) sash(f, x, y, 0.082, 1.44, 3.088, trim, 4)
    const a = y < 48
    if (a) {
      b(0, y - 0.274, 0.549, 5.771, 0.285, 1.254, chalk, 250)
      balusters(f, 0, y, 1.054, 5.706)
      for (let x of [-2.27, -0.769, 0.769, 2.27]) {
        b(x, y - 0.899, 0.342, 0.358, 0.631, 0.696, stone)
        carving(f, 'console', x, y - 1.028, 0.715, 0.483, 0.76)
      }
    } else run(f, 0, y, 5.52, 1.161, [-2.132, 0, 2.132])
  }
  for (let u of [-4.24, -2.801, -1.123, 0, 1.123, 2.801, 4.24]) {
    carving(f, 'console', u, 54.734, 0.292, 0.542, 1.456)
  }
  cornice(f, 57.367)
  balcony(f, 0, 57.438, 0.262, 12.53)
  for (let x of [-4.254, -1.103, 1.103, 4.254]) dormer(f, x, 57.459, 1.892, Math.abs(x) < 3)
}
function courtois(f) {
  const xs = axes(4, 11.371)
  base(f, 36.01, 53.78, 0xd7c19d)
  for (let [i, x] of xs.entries()) {
    const door = i === 0 || i === 3,
      w = door ? 1.626 : 2.141
    if (door) panelDoor(f, x, 36.028, 0.066, w, 2.749, i ? 0x78513a : iron)
    else {
      panel(f, x, 36.084, 0.072, w, 2.749, iron, 2, 171)
      f.box(x, 38.131, 0.123, w, 0.633, 0.122, steel)
      label(f, 'sg', x, 38.325, 0.208, w * 0.919, 0.233)
    }
    fan(f, x, 38.804, 0.108, w * 0.5, w * 0.456, 0x374452, stone)
    for (let y of [40.738, 44.909, 49.206]) {
      sash(f, x, y, 0.069, 1.483, 2.652, trim, i)
      f.box(x, y + 2.935, 0.138, 2.064, 0.174, 0.235, ivory)
      rosette(f, x, y + 2.87, 0.32, 0.173)
    }
  }
  for (let y of [40.738, 44.909, 49.206]) {
    run(f, 0, y, 11.783, 1.076, axes(5, 14.114))
    for (let x of axes(5, 14.114)) carving(f, 'console', x, y - 1.046, 0.423, 0.476, 0.719)
  }
  cornice(f, 53.77)
}

function loggias(f) {
  // The survey follows the slab edges. Recess the living rooms behind
  // those edges, including the two narrower stacks at the ends.
  const b = f.box,
    w = f.w
  tier(0)
  b(0, 35.023, -1.934, w, 26.182, 0.321, 0x989080, 251)
  for (let x of both) {
    b(x * (w * 0.5 - 0.106), 35.05, -0.855, 0.212, 26.16, 1.86, chalk, 251)
    b(x * 9.51, 38.93, -0.876, 0.232, 22.24, 2.249, chalk, 251)
    b(x * (w * 0.5 + 0.664), 35.083, -1.225, 1.376, 26.128, 0.182, stone, 251)
    b(x * (w * 0.5 + 1.798), 35.083, -1.285, 2.024, 26.128, 0.155, 0xbeb6a6, 251)
  }
  b(0, 60.972, -0.527, w + 0.887, 0.257, 3.446, chalk, 251)
  tier(1)
  for (let x of axes(4, 23.01)) {
    panel(f, x, 35.905, -1.741, 5.443, 2.886, steel, 5, 171)
    b(x - 2.842, 35.721, -0.89, 0.357, 3.524, 1.747, stone)
  }
  b(0, 38.829, -0.906, w, 0.311, 2.014, chalk)
  b(0, 38.638, 0.144, 4.022, 0.521, 0.214, steel)
  label(f, 'sg', 0, 38.756, 0.27, 3.361, 0.299)
  for (let u of axes(8, w)) {
    panel(f, u, 39.255, -0.104, 2.657, 2.151, trim, 3)
    b(u - 1.383, 39.127, -0.157, 0.181, 2.517, 0.417, ivory)
  }
  for (let j = 0; j < 6; j++) {
    const y = 41.692 + j * 3.214
    b(0, y - 0.261, -0.744, w, 0.262, 2.043, chalk, 251)
    b(0, y - 0.066, 0.267, w, 0.081, 0.128, 0xb8aaa1)
    for (let x of axes(6, 18.967)) {
      panel(f, x, y, -1.751, 2.924, 2.616, trim, 3)
      b(x - 1.531, y, -1.686, 0.143, 3.069, 0.318, buff)
      if ((j + Math.floor(x)) % 4 === 0) shutter(f, x, y + 0.673, -1.589, 2.928, 2.023, 0xbfb4a3)
      b(x, y + 2.589, 0.09, 3.129, 0.152, 0.216, ivory)
      if ((j + Math.round(x + 9)) % 4 === 2) {
        quad(
          f.point(x - 1.531, y + 2.67, 0.19),
          f.point(x + 1.531, y + 2.67, 0.19),
          f.point(x + 1.531, y + 2.172, 1.041),
          f.point(x - 1.531, y + 2.172, 1.041),
          0xe4d9ba,
        )
        for (let r of axes(12, 3.06, x)) b(r, y + 2.039, 1.023, 0.096, 0.163, 0.055, 0x99876a)
      }
    }
    for (let x of [-10.558, 10.558]) panel(f, x, y, -1.724, 1.62, 2.65, iron, 1)
    for (let [x, r] of [
      [0, 18.947],
      [-10.58, 1.877],
      [10.58, 1.877],
    ]) {
      front(f, x, y, 0.222, r, 0.89, iron, 8, r * 2.13, 1)
      b(x, y + 0.859, 0.222, r, 0.068, 0.094, iron)
    }
    for (let x of axes(3, 13.941, j % 2 ? 1 : -1)) {
      b(x, y, 0.095, 1.162, 0.292, 0.226, 0xa49686)
      b(x, y + 0.297, 0.075, 1.257, 0.231, 0.369, j % 2 ? 0x607536 : 0x415831, 146)
    }
  }
  for (let s of both) {
    b(s * 6.54, 35.715, 2.303, 9.968, 0.546, 1.363, stone, 250)
    b(s * 6.54, 36.227, 2.32, 9.895, 0.97, 1.357, 0x354e24, 146)
  }
}
function curtain(f) {
  const b = f.box,
    w = f.w
  tier(0)
  front(f, 0, 35.123, -0.34, w, 26.086, 0x808b92, 251)
  b(0, 61.034, -0.132, w + 0.716, 0.221, 1.762, 0xb6b1a3)
  tier(1)
  for (let s of both) b(s * (w / 2 - 0.163), 35.211, -0.13, 0.344, 25.907, 0.761, stone, 251)
  for (let x of axes(4, 18.023)) {
    panel(f, x, 35.698, -0.187, 4.387, 2.681, steel, 3, 170)
    if (x < 0) front(f, x, 35.781, -0.115, 4.339, 2.002, 0x729295, 136, 2, 1)
    b(x - 2.212, 35.641, -0.063, 0.171, 2.93, 0.368, grey)
  }
  b(0, 38.276, 0.073, w, 0.687, 0.412, 0xaaa69b, 251)
  b(2.67, 38.198, 0.283, 4.743, 0.671, 0.171, steel)
  label(f, 'notaire', 2.67, 38.29, 0.395, 4.132, 0.382)
  for (let j = 0; j < 7; j++) {
    const y = 39.042 + 3.127 * j
    front(f, 0, y, -0.033, w - 0.56, 3.124, j % 3 ? 0x758996 : 0x6c8298, 136, 14, 1)
    b(0, y + 0.012, 0.045, w - 0.464, 0.137, 0.182, 0xc7c4b8)
    b(0, y + 2.623, 0.034, w - 0.539, 0.367, 0.125, 0x596a79)
    b(0, y + 2.531, 0.052, w - 0.539, 0.069, 0.157, 0xe1ded4)
  }
  for (let [i, x] of axes(15, 19.281).entries()) {
    b(x, 38.978, 0.083, 0.068, 22.155, 0.286, 0xdad8cc)
    if (i % 2 || i === 0 || i === 14) {
      b(x, 40.83, 0.256, 0.149, 20.18, 0.531, 0xb4b2aa)
      b(x, 40.83, 0.528, 0.151, 20.18, 0.065, 0xe1ded4)
    }
  }
  b(0, 40.827, 0.122, w - 0.25, 0.114, 0.493, steel)
}
function poste(f) {
  const a = frame(46.05, -114.59, 78.28, -110.26)
  for (let side of [f, a]) {
    const xs = axes(side === a ? 8 : 3, side.w - 1),
      b = side.box
    base(side, 35.631, 50.989, 0xe6d8bd)
    quoins(side, 35.654, 50.381)
    for (let [i, x] of xs.entries()) {
      if (side === a) {
        if (i === 2 || i === 7) panelDoor(side, x, 35.614, 0.092, 1.683, 2.554, iron)
        else shutter(side, x, 36.479, 0.051, 1.606, 1.695, 0x827d70)
      } else {
        panel(side, x, 36.157, 0.087, 3.295, 2.171, grey, 2, 171)
        if (i === 1) {
          b(x, 36.158, 0.179, 3.381, 2.081, 0.099, 0x999996)
          for (let u of [-0.792, 0.792]) b(u, 36.544, 0.238, 0.664, 0.689, 0.098, 0x313945)
          b(0, 38.109, 0.181, 3.263, 0.319, 0.124, steel)
          label(side, 'poste', 0, 38.164, 0.273, 2.013, 0.218)
        }
      }
      const w = side === a ? 1.591 : 2.903
      panel(side, x, 39.212, 0.062, w, 1.307, steel, 3)
      fan(side, x, 40.518, 0.104, w * 0.5, 1.041, 0x4a5054, stone)
      for (let y of [42.541, 46.313]) {
        sash(side, x, y, 0.078, 1.441, 2.523, trim, i % 5)
        b(x, y + 2.692, 0.176, 2.146, 0.143, 0.216, ivory)
      }
    }
    b(0, 38.762, 0.058, side.w, 0.328, 0.223, ivory)
    for (let y of [42.535, 46.307])
      run(side, 0, y, side.w - 0.771, 0.921, axes(xs.length * 2, side.w - 0.965))
    cornice(side, 50.978)
  }
}
function plain(rings, c) {
  const r = rings[0],
    [x, , z] = r[0]
  const axis =
    Math.max(...r.map((q) => Math.abs(q[0] - x))) > Math.max(...r.map((q) => Math.abs(q[2] - z))) ? 0 : 2
  polygon(rings, (p) => [p[axis], p[1]], c, 250)
}
export function sarrailFronts(id, faces) {
  const edges = plots[id]
  if (!edges) return faces
  const n = Number(id.slice(-3)),
    modern = n === 278 || n === 304
  const main = faces[edges.at(-1)][1][0],
    A = main[0],
    B = main.find((q) => Math.hypot(A[0] - q[0], A[2] - q[2]) > 1)
  const f = A[2] > B[2] ? frame(A[0], A[2], B[0], B[2]) : frame(B[0], B[2], A[0], A[2])
  tier(0)
  switch (n) {
    case 310:
      cabrieres()
      break
    case 330:
      granier()
      break
    case 322:
      thirtyOne(f)
      break
    case 321:
      pathe()
      break
    case 325:
      break
    case 308:
      shops()
      break
    case 316:
      milleis(frame(97.05, -234.02, 99.08, -247.19))
      break
    case 323:
      cafe(f)
      break
    case 302:
      augustins(f, faces)
      break
    case 283:
      boris(f)
      break
    case 297:
      courtois(f)
      break
    case 278:
      loggias(frame(83.26, -148.13, 83.76, -171.43))
      break
    case 304:
      curtain(f)
      break
    case 282:
      poste(f)
      break
  }
  tier(0)
  return faces.map(([kind, rings], i) => {
    const done = ['modelled', rings]
    if (edges.includes(i)) {
      if (kind !== 'W') throw Error('Sarrail street edge changed ' + id + ' / ' + i)
      return done
    }
    if (n === 302 && i >= 55 && i <= 70) return done
    if (n === 323 && [13, 41, 42].includes(i)) {
      plain(rings, 0xe8d6af)
      return done
    }
    const r = rings[0],
      low = Math.min(...r.map((q) => q[1]))
    if (kind === 'R') {
      if (modern) polygon(rings, ([x, , z]) => [x, z], 0xb4afa5, 251)
      else
        slateOrTile(
          rings,
          n === 310 ? 0xb18368 : n === 322 ? 0xb87a5c : 0xc48762,
          (n === 330 && [60, 62].includes(i)) ||
            (n === 310 && i >= 93 && i !== 96 && i <= 100) ||
            (n === 283 && i === 55),
        )
      return done
    }
    if (kind === 'W') {
      if (n === 310 && [7, 27, 29, 32, 35, 38, 104].includes(i)) {
        const [x, y, z] = r[0],
          end = r.reduce((a, b) => (Math.hypot(a[0] - x, a[2] - z) > Math.hypot(b[0] - x, b[2] - z) ? a : b))
        const dorm = i === 7 ? frame(x, z, end[0], end[2]) : frame(end[0], end[2], x, z)
        tier(1)
        panel(dorm, 0, 49.831, 0.083, dorm.w - 0.38, 1.683, trim)
        tier(0)
      }
      if (
        low > 41 ||
        modern ||
        n === 321 ||
        n === 325 ||
        (n === 283 && [5, 6, 8, 9].includes(i)) ||
        (n === 297 && [37, 41].includes(i)) ||
        (n === 330 && [45, 47].includes(i)) ||
        (n === 322 && [18].includes(i)) ||
        (n === 316 && i < 41) ||
        (n === 282 && i === 94)
      ) {
        plain(rings, modern ? 0xc7bdad : low > 41 ? 0xcab69d : 0xdccab1)
        return done
      }
    }
    return [kind, rings]
  })
}

function bistro(x, z, count) {
  const y = streetHeight(z) + 0.086
  for (let j = 0; j < count; j++) {
    let tz = z - j * 1.922,
      tx = x + 0.155 * j * 1.922
    post(tx, y, tz, 0.206, 0.041, steel, 8)
    post(tx, y, tz, 0.052, 0.735, steel, 7)
    post(tx, y + 0.72, tz, 0.34, 0.053, 0xbd9565, 14)
    post(tx, y + 0.773, tz, 0.309, 0.016, 0xe7d6b6, 14)
    for (let s of both) {
      let tz2 = tz + s * 0.574
      for (let t of both) for (let r of both) post(tx + t * 0.164, y, tz2 + r * 0.17, 0.021, 0.447, iron, 5)
      post(tx, y + 0.433, tz2, 0.236, 0.049, 0x633b2b, 9)
      for (let t of both)
        beam(
          [tx + t * 0.176, y + 0.447, tz2 + s * 0.133],
          [tx + t * 0.184, y + 0.883, tz2 + s * 0.203],
          0.022,
          iron,
        )
      beam(
        [tx - 0.184, y + 0.877, tz2 + s * 0.203],
        [tx + 0.184, y + 0.877, tz2 + s * 0.203],
        0.044,
        0x70452a,
      )
    }
  }
}
export function sarrailStreet(person) {
  boulevardSurface()
  tier(1)
  for (let z = -322; z <= -111; z += 2) {
    if (Math.abs(z + 214) < 4 || Math.abs(z + 156) < 2 || Math.abs(z + 187) < 2) continue
    const h = kerb(z)
    if ((z > -204 && z < -181) || z > -144) {
      lathe(
        ...location(63.039, z, h),
        [
          [0.139, 0],
          [0.13, 0.293],
          [0.116, 0.362],
          [0.073, 0.419],
          [0, 0.451],
        ],
        0xc6baa7,
        8,
      )
      continue
    }
    post(...location(63.013, z, h), 0.047, 0.988, iron, 8)
    post(...location(63.013, z, h + 0.978), 0.068, 0.083, 0xdbd6c3)
    if (z % 4 !== 0 || z > -199 || (z < -219 && z > -225) || Math.abs(z + 266) < 5) continue
    for (let a of [0.142, 0.858]) {
      const start = location(63.013, z, a + h)
      for (let b of [0.142, 0.858]) beam(start, location(63.013, z + 2, b + kerb(z + 2)), 0.022, iron, 4)
    }
  }
  for (let z of [-321, -293, -277, -233, -195, -181, -133]) {
    const p = (a, b) => location(63.693 + a, z + b, 0.025)
    quad(p(-0.118, -0.277), p(0.118, -0.277), p(0.118, 0.277), p(-0.118, 0.277), iron)
    for (let j = 0; j < 9; j++) beam(p(-0.109, -0.24 + 0.06 * j), p(0.109, -0.24 + 0.06 * j), 0.018, grey, 5)
  }
  bistro(101.021, -248.653, 2)
  bistro(98.32, -222.25, 2)
  bistro(99.63, -230.206, 1)
  bistro(91.896, -189.911, 3)
  for (let [u, z] of [
    [62.17, -312],
    [61.591, -305],
    [62.119, -283],
    [61.932, -273.85],
    [62.363, -260.643],
    [62.342, -253.54],
    [61.795, -244.47],
    [61.772, -227.8],
    [61.694, -227.1],
    [62.091, -212.32],
    [61.843, -205.06],
    [61.532, -197],
    [62.11, -179.31],
    [59.984, -158.45],
    [61.654, -135.57],
    [61.758, -117.37],
  ]) {
    const [x, h] = location(u, z, kerb(z))
    person(x, z, h, true)
  }
  sarrailAccess(person)
  tier(0)
}
