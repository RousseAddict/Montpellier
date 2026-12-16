import { frame, quad, tri, beam, post, lathe, tier, pi, cos, sin, tint } from './mesh.mjs'
import { both, elevation, iron } from './dressed-stone.mjs'
import { glass } from './heritage.mjs'

// Local u follows the parapet, +v looks out across the boulevard.
// The city survey closes the gate, both bridges and the upper courtyard.
const f = frame(-146.23, 210, -0.235),
  p = f.point,
  b = f.box
const ashlar = 244,
  base = 0xcbb492,
  stone = 0xd7c8ae,
  pale = 0xead8b9,
  edge = 0xb49c7a,
  lead = 0x646364
function band(a, c, y, h, depth, col, mat = ashlar) {
  const wall = elevation(a, c)
  wall.box(0, y, 0, wall.w + 0.036, h, depth, col, mat)
}
// Solid spandrels, curved intrados and a separate ring of cut voussoirs.
function vault(wall, u, foot, spring, r, rise, top, z0, z1, color, trim = 0.21, sides = both) {
  const P = wall.point,
    n = 28
  for (let j = 0; j < n; j++) {
    const point = (k, z, d = 0) =>
      P(u + (r + d) * cos((k * pi) / n), spring + (rise + d) * sin((k * pi) / n), z)
    let i = j + 1
    quad(point(j, z0), point(i, z0), point(i, z1), point(j, z1), tint(color, 0.72), ashlar)
    for (let s of both) {
      const z = s > 0 ? z1 : z0
      quad(
        point(j, z),
        point(i, z),
        P(u + r * cos((i * pi) / n), top, z),
        P(u + r * cos((j * pi) / n), top, z),
        color,
        ashlar,
      )
      if (!sides.includes(s)) continue
      let t = z + 0.069 * s,
        h = trim + (j === 13 || j === 14 ? 0.076 : 0)
      quad(
        point(j, t),
        point(i, t),
        point(i, t, h),
        point(j, t, h),
        tint(pale, 0.84 + 0.034 * ((j * 7) % 5)),
        ashlar,
      )
      quad(point(j, t, h), point(i, t, h), point(i, z, h), point(j, z, h), edge)
      quad(point(j, z), point(i, z), point(i, t), point(j, t), edge)
      for (let k of [j, i]) quad(point(k, t), point(k, t, h), point(k, z, h), point(k, z), edge)
    }
  }
  for (let s of sides)
    for (let sign of both) {
      const n = Math.ceil((spring - foot) / 0.438)
      for (let j = 0; j < n; j++) {
        const h = (spring - foot) / n
        wall.box(
          u + sign * (r + trim * 0.5),
          foot + j * h,
          (s > 0 ? z1 : z0) + s * 0.025,
          trim,
          h - 0.011,
          0.094,
          tint(stone, 0.946 + 0.092 * (j % 2)),
          ashlar,
        )
      }
    }
}
function gate() {
  const floor = 27.22,
    x = 0.22,
    r = 1.683,
    R = 3.81,
    front = 3.41,
    rear = -3.94
  // Full-height rear exedra meets a second, deeper barrel vault.
  for (let s of both) {
    b(x + s * (r + R) * 0.5, floor, 0.949, R - r, 42.94 - floor, 4.922, base, ashlar)
    b(x + s * (R + 5.89) * 0.5, floor, -0.255, 5.89 - R, 42.94 - floor, 7.33, base, ashlar)
    b(x + s * 5.949, floor, -0.137, 0.31, 42.94 - floor, 6.393, base, ashlar)
    for (let j = 0; j < 6; j++) {
      const a = (j * pi) / 12,
        c = ((j + 1) * pi) / 12,
        q = (a, y) => p(x + s * (5.54 + 0.565 * sin(a)), y, 2.84 + 0.57 * cos(a))
      quad(q(a, floor), q(c, floor), q(c, 42.94), q(a, 42.94), base, ashlar)
    }
  }
  vault(f, x, floor, 30.927, r, 1.67, 42.94, -0.339, front, base, 0.337, [1])
  vault(f, x, floor, 37.924, 2.363, 2.288, 42.94, -1.53, -0.338, stone, 0.17, [-1])
  for (let s of both)
    b(x + s * (R + 2.363) * 0.5, floor, -0.911, R - 2.363, 42.94 - floor, 1.213, stone, ashlar)
  vault(f, x, floor, 37.84, R, 3.601, 42.94, rear, -1.511, base, 0.337, [-1])
  // The recess is open at the back up to the inner arch.
  for (let s of both) {
    b(x + (s * (r + 2.363)) / 2, floor, -0.385, 2.363 - r, 37.97 - floor, 0.119, base, ashlar)
    b(x + s * 1.655, 27.627, 3.37, 0.143, 3.405, 0.284, iron)
    b(x + s * 1.647, 27.626, 2.2, 0.118, 3.409, 2.341, 0x3c4249)
    for (let j = 0; j < 14; j++) b(x + s * 1.574, 27.864, 1.131 + j * 0.167, 0.04, 2.924, 0.042, 0x242932)
    post(...p(x + s * 1.624, 27.644, 3.693), 0.208, 0.856, stone, 10, 0.156)
  }
  for (let j = -12; j <= 12; j++) {
    const a = j * 0.128
    b(x + a, 30.916, 3.374, 0.058, Math.sqrt(r * r - a * a), 0.071, 0x303644)
  }
  b(x, 30.83, 3.372, 3.452, 0.147, 0.154, iron)
  beam(p(x, 32.49, 2.581), p(x, 32.095, 2.581), 0.024, iron)
  lathe(
    ...p(x, 31.535, 2.581),
    [
      [0, 0],
      [0.16, 0.14],
      [0.24, 0.498, 0xeedab4],
      [0.26, 0.529],
      [0, 0.67],
    ],
    iron,
    6,
  )
  for (let j of [0, 1]) {
    b(3.556, 30.181 + j * 0.714, 3.498, 0.761, 0.629, 0.079, pale)
    for (let i = 0; i < 5; i++)
      b(3.556, 30.294 + j * 0.714 + i * 0.094, 3.548, i === 0 ? 0.346 : 0.545, 0.023, 0.018, 0x786351)
  }
  // Stone anchors and the central flagstaff below the balcony.
  for (let i of [-1, 0, 1])
    for (let j = 0; j < (i === 0 ? 3 : 2); j++) {
      b(x + i * 3.414, 39.682 - j * 0.715, 3.612, 0.317, 0.376, 0.433, 0x735c47)
      b(x + i * 3.414, 39.968 - j * 0.715, 3.616, 0.42, 0.099, 0.49, 0x8c765d)
    }
}
function balustrade(a, c, y, stoneColor) {
  const w = elevation(a, c),
    l = w.w
  w.box(0, y, 0, l + 0.108, 0.168, 0.476, stoneColor, ashlar)
  w.box(0, y + 0.931, 0, l + 0.149, 0.157, 0.492, edge)
  w.box(0, y + 1.066, 0, l + 0.164, 0.077, 0.553, pale)
  let count = Math.round(l / 0.434)
  for (let i = 0; i <= count; i++) {
    const u = l * (i / count - 0.5)
    if (!i || i === count || (Math.abs(u) < 0.23 && l > 10))
      w.box(u, y + 0.159, 0, 0.36, 0.8, 0.414, stone, ashlar)
    else
      lathe(
        ...w.point(u, y + 0.152),
        [
          [0.179, 0],
          [0.17, 0.103],
          [0.084, 0.139],
          [0.121, 0.205],
          [0.146, 0.299],
          [0.069, 0.623],
          [0.122, 0.665],
          [0.172, 0.701],
          [0.172, 0.803],
        ],
        pale,
        8,
      )
  }
}
function balcony() {
  for (let j = 0; j < 6; j++) {
    const h = j * 0.151,
      r = 0.084 * j
    b(0.22, 42.414 + h, 0.004, 12.312 + 2 * r, 0.154, 6.804 + 2 * r, j === 5 ? pale : stone, ashlar)
  }
  balustrade(f.p(-5.827, 3.716), f.p(6.267, 3.716), 43.29, pale)
  for (let s of both) {
    balustrade(f.p(0.22 + s * 6.472, -2.53), f.p(0.22 + s * 6.472, 3.262), 43.29, pale)
    balustrade(f.p(0.22 + s * 6.472, 3.262), f.p(0.22 + s * 6.047, 3.716), 43.29, pale)
  }
  beam(p(0.223, 44.29, 3.632), p(0.223, 47.14, 4.126), 0.039, 0x8c7252)
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 5; j++) {
      const q = (k, a) =>
        p(
          0.223 + 0.097 * sin(k * 0.58) + a * 0.104,
          47.076 - 0.089 * k - 0.807 * a,
          4.103 + 0.034 * k + 0.282 * a,
        )
      const k = i * 5 + j
      quad(q(k, 0), q(k + 1, 0), q(k + 1, 1), q(k, 1), [0x233d70, 0xfff3e4, 0xb63535][i])
    }
}
function upperWindow(w, u, y, v, width, h, paired = false) {
  const B = w.box,
    P = w.point
  B(u, y - 0.126, v, width + 0.39, 0.143, 0.407, pale)
  B(u, y, v + 0.037, width + 0.122, h + 0.071, 0.115, 0x39332e)
  glass(w, u, y, v + 0.119, width, h, 4, paired ? 5 : 3, 0x6a7175)
  for (let j of both) {
    B(u + (j * (width + 0.174)) / 2, y - 0.047, v + 0.049, 0.196, h + 0.185, 0.268, stone, ashlar)
    B(u + j * (width / 2 - 0.032), y, v + 0.161, 0.074, h, 0.066, 0xe2dbca)
  }
  B(u, y, v + 0.161, 0.071, h, 0.055, pale)
  for (let i = 0; i <= (paired ? 5 : 3); i++)
    B(u, y + (h * i) / (paired ? 5 : 3), v + 0.167, width, 0.044, 0.051, 0xd6cfc1)
  let head = (x, dy) => P(u + x * width * 0.613, y + h + dy + 0.136 * (1 - x * x), v + 0.193)
  for (let j = 0; j < 12; j++)
    quad(
      head(j / 6 - 1, -0.03),
      head((j + 1) / 6 - 1, -0.03),
      head((j + 1) / 6 - 1, 0.193),
      head(j / 6 - 1, 0.193),
      j % 2 ? pale : stone,
    )
}
function observatory() {
  b(0.22, 42.613, -0.884, 9.98, 10.985, 6.096, 0xe7dbbf, ashlar)
  for (let s of both) {
    const w = frame(...f.p(0.22, s === 1 ? 2.164 : -3.932), -0.235 + (s < 0 ? pi : 0))
    for (let a of both) {
      upperWindow(w, a * 2.052, 43.949, 0, 1.701, 2.824, true)
      upperWindow(w, a * 2.172, 50.89, 0, 1.31, 1.983)
      for (let i = 0; i < 3; i++) w.box(a * (2.172 + 0.962 * i), 50.093, 0.061, 0.136, 3.432, 0.177, pale)
    }
    if (s > 0) {
      w.box(0, 47.311, 0.043, 1.267, 1.932, 0.084, 0xc2b193, ashlar)
      w.box(0, 49.214, 0.117, 1.538, 0.163, 0.32, edge)
      w.box(0, 47.181, 0.071, 1.444, 0.113, 0.246, stone)
    }
  }
  for (let [y, h, d, col] of [
    [49.625, 0.203, 0.227, edge],
    [49.824, 0.212, 0.363, pale],
    [53.287, 0.142, 0.179, edge],
    [53.432, 0.294, 0.264, stone],
    [53.714, 0.189, 0.334, lead],
  ])
    b(0.22, y, -0.884, 9.98 + d, h, 6.096 + d, col, ashlar)
  b(0.22, 53.907, -0.884, 9.923, 0.057, 6.044, 0x999591, 251)
  b(0.22, 53.931, -0.71, 2.293, 0.62, 1.773, lead)
  b(0.22, 54.551, -0.71, 2.392, 0.081, 1.856, 0xb4b0aa)
  for (let s of both) b(0.22 + s * 4.969, 53.931, -0.841, 0.126, 0.193, 6.036, edge)
}

function turret(s) {
  const x = s < 0 ? -7.972 : 8.081,
    z = s < 0 ? -6.128 : -6.483
  const w = frame(...f.p(x, z), -0.235 - s * 0.697)
  const B = w.box
  B(0, 27.327, 0, 3.697, 9.207, 3.169, base, ashlar)
  B(0, 36.52, 0, 3.691, 16.349, 3.166, stone, ashlar)
  for (let j = 0; j < 3; j++)
    B(0, 35.947 + 0.209 * j, 0, 3.832 + 0.092 * j, 0.23, 3.32 + 0.137 * j, j === 2 ? pale : edge, ashlar)
  for (let d of both) {
    const side = frame(...w.p(0, d * 1.585), -0.235 - s * 0.697 + (d < 0 ? pi : 0))
    for (let [h, sy] of [
      [39.631, 0.693],
      [43.633, 1.307],
      [47.208, 1.382],
      [50.824, 1.583],
    ]) {
      if (h < 41 && d < 0) continue
      upperWindow(side, 0, h, -0.024, 0.701, sy)
    }
    side.box(0.522 * s, 37.46, 0, 0.367, 0.324, 0.063, 0x48433a)
  }
  const outer = frame(...w.p(s * 1.846, 0), -0.235 - s * 0.697 - (s * pi) / 2)
  for (let h of [42.727, 48.336]) upperWindow(outer, 0, h, 0, 0.55, 1.188)
  B(0, 52.477, 0, 3.887, 0.271, 3.41, edge, ashlar)
  B(0, 52.748, 0, 3.938, 0.183, 3.504, pale)
  for (let d of both) {
    const a = w.point(-2.012, 52.93, d * 1.83),
      c = w.point(2.012, 52.93, d * 1.83)
    quad(a, c, w.point(2.012, 54.105, 0), w.point(-2.012, 54.105, 0), 0x595957, 251)
    tri(
      w.point(d * 1.85, 52.865, -1.842),
      w.point(d * 1.85, 52.865, 1.842),
      w.point(d * 1.85, 54.104, 0),
      stone,
      ashlar,
    )
    for (let j = -6; j <= 6; j++)
      beam(w.point(j * 0.31, 52.931, d * 1.83), w.point(j * 0.31, 54.119, 0), 0.034, lead)
  }
  // An open span separates the stair from the observatory, above the older masonry.
  const a = p(0.22 + s * 4.157, 0, -2.976),
    c = w.point(-s * 1.396, 0, 0.094)
  const bridge = elevation([a[0], a[2]], [c[0], c[2]])
  const r = bridge.w / 2
  bridge.box(0, 27.21, 0, bridge.w + 0.861, 15.788, 2.594, base, ashlar)
  bridge.box(0, 42.826, 0, bridge.w + 0.681, 0.313, 2.793, pale, ashlar)
  for (let i of both) bridge.box(0, 43.024, 1.094 * i, bridge.w + 0.386, 0.76, 0.331, stone, ashlar)
  vault(bridge, 0, 48.79, 48.79, r, 0.638, 50.242, -0.914, 0.914, stone, 0.111)
  bridge.box(0, 50.219, 0, bridge.w + 0.253, 0.165, 1.921, pale)
  for (let side of both) {
    const a = w.p(0, side * 1.46),
      c = side < 0 ? f.p(s * 3.74, -3.44) : f.p(0.22 + s * 5.679, -1.913)
    band(a, c, 27.31, 15.502, 0.417, base)
  }
}
export function babote() {
  tier(0)
  gate()
  observatory()
  balcony()
  for (let s of both) turret(s)
  tier(0)
}

export function rempart(id, faces) {
  const span = {
    B140021: [
      [-165.19, 201.604],
      [-160.42, 203.739],
    ],
    B139952: [
      [-160.42, 203.739],
      [-156.976, 205.323],
    ],
  }[id]
  if (!span) return false
  const [a, c] = span
  const cap = Math.max(...faces.flatMap(([, rings]) => rings.flat().map((p) => p[1]))) - 0.232
  const w = elevation(a, c)
  w.box(0, 27.34, 0, w.w + 0.048, cap - 27.34, 1.86, base, ashlar)
  for (let j = 0; j < 2; j++)
    w.box(0, cap - 0.202 + j * 0.211, 0, w.w + 0.085, 0.216, 2.021 + j * 0.113, stone, ashlar)
  for (let i = -1; i <= 1; i++) w.box(i * w.w * 0.29, cap - 0.856, 0.941, 0.168, 0.34, 0.046, 0x53432e)
  return true
}
