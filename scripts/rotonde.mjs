// Former Café de la Rotonde, 1 rue de Maguelone, B140076.
// The survey separates the curved metal cap from the three tiled pitches.
// Source photographs and the historical view are indexed in the local guide.
import { frame, pi, cos, sin, quad, tri, beam, post, polygon, tier, g } from './mesh.mjs'
import { elevation, ivory, buff, iron, column, pediment, both } from './dressed-stone.mjs'
import { glass } from './heritage.mjs'
const stone = 0xe6d7bd,
  shadow = 0xa3947d,
  black = 0x272c31,
  lead = 0x70777e
const cx = 9.43,
  cz = 55.59,
  r = 4.02
const east = elevation([20.41, 80.27], [13.44, 55.22])
const west = elevation([5.85, 57.4], [9.03, 82.69])
const a = Math.atan2(55.22 - cz, 13.44 - cx),
  b = Math.atan2(57.4 - cz, 5.85 - cx) - 2 * pi
const nose = {
  w: (a - b) * r,
  point(u, y, v = 0) {
    const t = (a + b) * 0.5 - u / r
    return [cx + cos(t) * (r + v), y, cz + sin(t) * (r + v)]
  },
}
function tangent(path, u) {
  const [x, , z] = path.point(u, 0)
  const [X, , Z] = path.point(u + 0.001, 0)
  return frame(x, z, Math.atan2(Z - z, X - x))
}
// Mitre each overhanging course at the two changes of tangent. The canopy
// and railings use the very same offsets as the cornices.
function outline(path, t, y, d) {
  const [x, , z] = path.point((t - 0.5) * path.w, y, d)
  const left = path === east ? 0 : path === nose ? Math.max(0, 1 - 5 * t) : Math.max(0, 1 - 7 * t)
  const right = path === west ? 0 : path === nose ? Math.max(0, 5 * t - 4) : Math.max(0, 7 * t - 6)
  let X = x,
    Z = z
  for (const [weight, edge] of [
    [left, 0],
    [right, 1],
  ]) {
    if (!weight) continue
    const wing = path === nose ? (edge ? west : east) : path
    const side = wing === east ? 0 : 1
    const [x1, , z1] = wing.point((0.5 - side) * wing.w, y, d)
    const [x2, , z2] = nose.point((side - 0.5) * nose.w, y, d)
    const [px, , pz] = path.point((edge - 0.5) * path.w, y, d)
    X += weight * ((x1 + x2) * 0.5 - px)
    Z += weight * ((z1 + z2) * 0.5 - pz)
  }
  return [X, y, Z]
}
function band(path, profile, steps = path === nose ? 40 : 7) {
  for (let i = 0; i < steps; i++) {
    const p = (j, [y, v]) => outline(path, j / steps, y, v)
    for (let k = 1; k < profile.length; k++) {
      const low = profile[k - 1],
        high = profile[k]
      quad(p(i, low), p(i + 1, low), p(i + 1, high), p(i, high), high[2] || stone)
    }
  }
}
function ledges(path) {
  band(path, [
    [32.11, -0.08],
    [32.11, 0.076, shadow],
    [33.34, 0.076, buff],
    [33.44, 0.14],
    [33.54, 0.14],
    [33.61, 0.03],
    [34.39, 0.03],
    [34.43, 0.12],
    [34.52, 0.12, ivory],
    [34.59, -0.028],
  ])
  for (const [y, d] of [
    [38.17, 0.83],
    [42.03, 1.04],
  ]) {
    band(path, [
      [y - 0.34, -0.07],
      [y - 0.34, 0.236, shadow],
      [y - 0.194, 0.359, buff],
      [y - 0.194, d, shadow],
      [y - 0.112, d],
      [y - 0.096, d + 0.06, ivory],
      [y, d + 0.06, ivory],
      [y, -0.13, buff],
    ])
  }
  band(path, [
    [46.53, -0.03],
    [46.53, 0.176, shadow],
    [46.62, 0.232],
    [46.77, 0.222],
    [46.84, 0.43, ivory],
    [46.98, 0.43, ivory],
    [47.02, 0.175, buff],
    [47.33, 0.175],
    [47.38, 0.032],
    [47.44, -0.03],
  ])
  band(path, [
    [50.55, -0.02],
    [50.55, 0.22, buff],
    [50.63, 0.272],
    [50.73, 0.395, ivory],
    [50.88, 0.395],
    [50.92, 0.228, shadow],
    [51.16, 0.228],
    [51.21, 0.31, ivory],
    [51.33, 0.31, buff],
    [51.33, -0.14, lead],
    [51.1, -0.14, lead],
  ])
}
function ironwork(path, y, d, filigree) {
  const n = path === nose ? 40 : 14
  const repeats = (filigree ? 3 : 18) * (path === nose ? 5 : 7)
  const p = (i, h) => outline(path, i / n, y + h, d)
  for (let i = 0; i < n; i++) {
    quad(
      p(i, 0),
      p(i + 1, 0),
      p(i + 1, 1),
      p(i, 1),
      black,
      filigree ? 242 : 231,
      ((i * repeats) / n) % 1,
      0,
      (((i * repeats) / n) % 1) + repeats / n,
      1,
    )
    for (let h of [0.072, 0.948]) beam(p(i, h), p(i + 1, h), h > 0.5 ? 0.037 : 0.021, iron, 5)
    if (i % (path === nose ? 4 : 1) === 0) beam(p(i, 0), p(i, 0.985), 0.033, black, 5)
  }
  if (path !== nose) {
    const end = path === east ? 0 : n
    for (let h of [0, 0.95]) beam(p(end, h), outline(path, end / n, y + h, 0), 0.034, iron)
    for (let j = 0; j < 5; j++) {
      const pos = outline(path, end / n, y, (d * j) / 5)
      post(...pos, 0.023, 0.955, iron, 5)
    }
  }
}
// The three rows have different proportions. Window geometry is tangent to
// the round face, with deep jambs spanning back to the curved stone.
function sash(f, y, w, h, n, attic = false) {
  const box = f.box,
    trim = 0xf2ead7
  box(0, y - 0.03, 0.018, w + 0.175, h + 0.144, 0.17, 0x716859)
  glass(f, 0, y, 0.115, w, h, n, attic ? 3 : 1, 0x425572)
  for (let j = 0; j <= n; j++) box((j / n - 0.5) * w, y, 0.143, 0.052, h, 0.061, trim)
  for (let yy of attic ? [y, y + h - 0.064, y + h * 0.66, y + h * 0.333] : [y, y + h - 0.064, y + h * 0.77])
    box(0, yy, 0.14, w + 0.069, 0.062, 0.059, trim)
  for (let s of both) {
    box(s * (w / 2 + 0.11), y - 0.026, -0.009, 0.157, h + 0.269, 0.362, stone)
    box(s * (w / 2 + 0.191), y - 0.014, 0.139, 0.059, h + 0.325, 0.133, ivory)
  }
  box(0, y - 0.134, 0.088, w + 0.54, 0.146, 0.34, ivory)
  box(0, y + h + 0.067, 0.083, w + 0.418, 0.162, 0.237, buff)
  box(0, y + h + 0.202, 0.114, w + 0.513, 0.08, 0.225, ivory)
}
function arch(f, y, w) {
  const p = (i, h, v) => {
    const x = i / 8 - 1
    return f.point(x * w * 0.5, y + 0.41 * (1 - x * x) + h, v)
  }
  for (let i = 0; i < 16; i++) {
    quad(p(i, 0, 0.22), p(i + 1, 0, 0.22), p(i + 1, 0.165, 0.295), p(i, 0.165, 0.295), ivory)
    quad(p(i, 0.165, 0.295), p(i + 1, 0.165, 0.295), p(i + 1, 0.165, -0.134), p(i, 0.165, -0.134), buff)
    quad(p(i, -0.073, 0.16), p(i + 1, -0.073, 0.16), p(i + 1, 0, 0.22), p(i, 0, 0.22), shadow)
  }
  f.box(0, y - 0.15, 0.126, w, 0.152, 0.373, stone)
  for (let s of both) f.box(s * (w * 0.5 - 0.137), y - 0.337, 0.129, 0.167, 0.291, 0.338, buff)
  seal(f, 0, y + 0.163, 0.224, 0.136)
  for (let s of both)
    for (let j = 1; j <= 5; j++) {
      const h = y + 0.211 - 0.058 * j
      beam(
        f.point(s * j * 0.117, h, 0.214),
        f.point(s * (0.06 + j * 0.124), h + 0.097, 0.257),
        0.034,
        buff,
        5,
      )
    }
  for (let j = -7; j <= 7; j++) f.box(j * 0.126, y - 0.222, 0.261, 0.063, 0.096, 0.083, ivory)
}
function seal(f, x, y, v, size) {
  const ring = (j, r, d) => f.point(x + size * r * cos((pi * j) / 6), y + size * r * sin((pi * j) / 6), v + d)
  for (let j = 0; j < 12; j++) {
    const q = ring(j, 1, 0),
      w = ring(j + 1, 1, 0)
    const petal = ring(j + 0.5, 0.65, 0.078)
    tri(q, petal, f.point(x, y, v + 0.044), ivory)
    tri(petal, w, f.point(x, y, v + 0.044), buff)
    tri(q, w, petal, j % 2 ? stone : buff)
    quad(q, w, ring(j + 1, 1.23, -0.047), ring(j, 1.23, -0.047), shadow)
  }
}
function consoleStone(f, x, y, depth) {
  f.box(x, y - 0.808, 0.117, 0.255, 0.531, 0.265, buff)
  f.box(x, y - 0.426, 0.215, 0.361, 0.275, 0.468, stone)
  f.box(x, y - 0.325, 0.36, 0.392, 0.155, 0.694, ivory)
  f.box(x, y - 0.28, depth * 0.52, 0.323, 0.105, depth * 0.868, stone)
  for (let s of both)
    beam(f.point(x + s * 0.104, y - 0.749, 0.25), f.point(x + s * 0.104, y - 0.315, 0.521), 0.056, buff, 6)
  seal(f, x, y - 0.49, 0.431, 0.106)
  for (let j of [-1, 0, 1]) f.box(x + j * 0.078, y - 0.327, 0.663, 0.043, 0.142, 0.111, buff)
}
function entry(f, i, path) {
  const street = path !== nose,
    side = path === west
  const y = g(...f.p(0, 0.245)) - 0.112
  const width = street ? 1.958 : 1.812
  const opening = !street || (side && i === 2)
  const sill = opening ? y : 34.61
  const h = 37.123 - sill
  const box = f.box
  box(0, sill, 0.085, width, h, 0.159, black)
  if (opening) {
    box(0, y, 0.181, width - 0.094, 2.834, 0.043, 0x2b3034)
    if (i === 2) {
      box(0, y, 0.224, 0.029, 2.822, 0.056, 0x131719)
      box(0.094, y + 1, 0.268, 0.042, 0.277, 0.064, 0xb9a68b)
      if (!street) {
        box(-1.219, 34.707, 0.231, 0.236, 0.176, 0.051, 0xaa8c56)
        box(-1.217, 34.311, 0.229, 0.211, 0.251, 0.047, black)
        box(0.678, 35.655, 0.219, 0.123, 0.131, 0.058, 0x868888)
        for (const [h, color] of [
          [36.496, 0xb63034],
          [36.237, 0x25242a],
        ])
          box(-1.283, h, 0.292, 0.51, 0.259, 0.137, color)
        box(-1.283, 36.472, 0.374, 0.383, 0.034, 0.022, ivory)
        box(0, 37.307, 0.208, 0.167, 0.058, 0.165, black)
      }
    } else {
      box(0, y + 0.62, 0.207, 1.102, 1.798, 0.071, 0x44464a)
      box(0, y + 0.724, 0.257, 0.918, 1.565, 0.035, black)
    }
    for (let j = 0; j < 11; j++) box(0, 36.017 + j * 0.071, 0.188, width - 0.063, 0.028, 0.049, 0x3c4246)
    box(0, y + 0.014, 0.196, width + 0.055, 0.145, 0.432, shadow)
    for (let s of both) box(s * (width / 2 - 0.041), y, 0.192, 0.071, 37.05 - y, 0.071, 0x434649)
  } else {
    glass(f, 0, sill + 0.063, 0.18, width - 0.146, h - 0.186, 2, 1, 0x333e47)
    box(0, sill, 0.18, 0.055, h, 0.054, black)
    box(0, 36.311, 0.195, width, 0.091, 0.065, iron)
  }
  for (let s of both) {
    box(s * (width / 2 + 0.103), y - 0.025, 0.024, 0.185, 37.483 - y, 0.34, stone)
    box(s * (width / 2 + 0.205), y, 0.068, 0.075, 37.434 - y, 0.257, ivory)
  }
  box(0, 37.127, 0.099, width + 0.341, 0.184, 0.323, buff)
  box(0, 37.311, 0.122, width + 0.489, 0.092, 0.358, ivory)
}
function bay(path, i, n) {
  const f = tangent(path, path.w * ((i + 0.5) / n - 0.5))
  const round = path === nose,
    end = i === 0 || i === n - 1
  entry(f, i, path)
  sash(f, 38.316, round ? 1.696 : 1.596, 2.322, round ? 3 : 2)
  sash(f, 42.235, 1.316, 2.954, 2)
  if (round || end) arch(f, 45.7, 2.202)
  else pediment(f, 0, 45.664, 0.217, 2.216, 0.448)
  sash(f, 47.626, 1.205, 2.39, 2, true)
  for (let s of both) {
    consoleStone(f, s * (round ? 0.786 : 0.974), 42.03, 0.957)
    f.box(s * 0.984, 47.475, 0.071, 0.153, 2.913, 0.189, stone)
  }
  seal(f, 0, 41.366, 0.122, 0.117)
  for (let s of both) {
    f.box(s * 0.997, 38.522, 0.105, 0.094, 2.484, 0.159, buff)
    for (let j = 0; j < 3; j++)
      f.box(s * 0.992, 40.836 + j * 0.078, 0.169, 0.249 + j * 0.034, 0.055, 0.115, ivory)
  }

  if (!round && end) {
    for (let s of both)
      for (let j = 0; j < 10; j++)
        f.box(s * 1.494, 42.052 + 0.435 * j, 0.055, 0.27, 0.412, 0.213, j % 2 ? stone : ivory)
  }
}

// Brackets below the ribbed canopy are mounted on the piers between doors.
function brace(f) {
  const p = (v, y) => f.point(0, y, v)
  const line = (x, y, u, v, r = 0.029) => beam(p(x, y), p(u, v), r, black, 5)
  line(0.224, 35.538, 0.224, 37.949, 0.052)
  line(0.224, 37.926, 2.306, 37.522, 0.052)
  line(0.224, 37.096, 2.306, 37.522)
  line(0.224, 35.792, 1.241, 37.296)
  for (let [x, y, r, dir] of [
    [0.499, 36.793, 0.254, 1],
    [0.392, 36.303, 0.135, -1],
    [0.556, 37.479, 0.293, -1],
    [1.094, 37.494, 0.181, 1],
    [1.533, 37.483, 0.114, -1],
  ]) {
    const at = (i) => p(x + r * (1 - i / 24) * cos(i * 0.44), y + dir * r * (1 - i / 24) * sin(i * 0.44))
    for (let i = 0; i < 19; i++) beam(at(i), at(i + 1), 0.019, iron, 4)
  }
  for (let h of [35.703, 37.156]) f.box(0, h, 0.164, 0.193, 0.134, 0.31, black)
}
function canopy(path) {
  const count = path === nose ? 40 : 49
  const p = (i, v) => outline(path, i / count, 38.029 - v * 0.192, v)
  for (let i = 0; i < count; i++) {
    const d = path === nose ? 2.528 : 2.654
    const end = (j, h) => outline(path, j / count, 37.541 + h, 2.323)
    tier(3)
    quad(p(i, 0.128), p(i + 1, 0.128), p(i + 1, d - 0.06), p(i, d - 0.06), 0x9ca7aa, 230)
    tri(p(i, d - 0.06), p(i + 1, d - 0.06), p(i + 0.5, d + 0.072), 0x84949e, 230)
    tier(1)
    beam(p(i, 0.142), p(i, d - 0.051), 0.027, black, 5)
    quad(end(i, 0), end(i + 1, 0), end(i + 1, -0.117), end(i, -0.117), black)
    beam(end(i, -0.115), end(i + 1, -0.115), 0.022, iron)
  }
  const j = path === east ? 0 : count
  beam(p(j, 0.137), p(j, 2.575), 0.046, black)
  if (path === nose) brace(tangent(path, path.w * 0.5 - 0.107))
}
function frieze(path, n) {
  for (let i = 0; i <= n; i++) {
    const f = tangent(path, path.w * (i / n - 0.5))
    if (i !== n || path === west) {
      if (path === nose || i === 0) {
        column(f, 0, 42.077, 0.124, 4.592, 0.199)
        f.box(0, 47.03, 0.084, 0.379, 3.51, 0.274, stone)
        f.box(0, 50.22, 0.13, 0.454, 0.168, 0.368, buff)
        seal(f, 0, 50.365, 0.289, 0.125)
      }
      if (path === nose && i !== 0) {
        f.box(0, 38.184, 0.083, 0.36, 2.91, 0.336, ivory)
        seal(f, 0, 40.763, 0.284, 0.184)
        for (let j = 0; j < 3; j++)
          f.box(0, 40.931 + j * 0.104, 0.113, 0.419 + 0.052 * j, 0.075, 0.404, ivory)
        for (let s of both) beam(f.point(0, 40.377, 0.26), f.point(s * 0.147, 40.605, 0.277), 0.047, buff)
        for (let j = -2; j <= 2; j++)
          beam(f.point(j * 0.059, 46.206, 0.338), f.point(j * 0.103, 46.482, 0.368), 0.043, ivory)
        f.box(0, 46.495, 0.261, 0.541, 0.094, 0.362, buff)
      }
      if (path === east || path === nose) brace(f)
    }
  }
  for (let j = 0; j < 6 * n; j++) {
    const f = tangent(path, ((j + 0.5) / (6 * n) - 0.5) * path.w)
    f.box(0, 46.392, 0.186, 0.194, 0.184, 0.276, ivory)
    f.box(0, 46.529, 0.216, 0.248, 0.108, 0.305, buff)
    if (path !== nose || j % 2 === 0) f.box(0, 50.48, 0.134, 0.168, 0.223, 0.265, buff)
    if (path === nose && j % 2 === 0) {
      const peak = tangent(path, ((j + 1) / (6 * n) - 0.5) * path.w)
      const p = peak.point
      tri(p(-0.351, 51.318, 0.245), p(0.351, 51.318, 0.245), p(0, 51.686, 0.178), stone)
      tri(p(-0.351, 51.318, -0.109), p(0.351, 51.318, -0.109), p(0, 51.686, -0.062), buff)
      for (let s of both)
        quad(
          p(s * 0.351, 51.318, 0.245),
          p(0, 51.686, 0.178),
          p(0, 51.686, -0.062),
          p(s * 0.351, 51.318, -0.109),
          buff,
        )
      seal(peak, 0, 51.424, 0.235, 0.089)
      for (const s of both) {
        beam(p(s * 0.35, 51.324, 0.226), p(0, 51.657, 0.215), 0.059, shadow)
        beam(p(s * 0.37, 51.337, 0.266), p(0, 51.681, 0.219), 0.031, ivory)
      }
      peak.box(0, 51.591, 0.069, 0.131, 0.11, 0.289, buff)
      post(...peak.point(0, 51.678, 0.137), 0.071, 0.113, shadow, 9, 0.046)
      for (let s of both) seal(peak, s * 0.198, 51.399, 0.298, 0.055)
    }
  }
}
function envelope(faces) {
  for (let [i, [k, rings]] of faces.entries()) {
    if (k === 'G') continue
    if (k === 'R') {
      if (i === 13 || i === 38 || i === 0)
        polygon(
          rings,
          ([x, , z]) => [x, z],
          i === 13 ? 0x92989a : lead,
          247,
          ([x, , z]) => [0.981 * (x - cx) - 0.195 * (z - cz), 0.981 * (z - cz) + 0.195 * (x - cx)],
        )
      else polygon(rings, ([x, , z]) => [x, z], 0xc98a69, 249)
      continue
    }
    const [x, , z] = rings[0][0]
    const [X, , Z] = rings[0].find(([u, , v]) => Math.hypot(x - u, z - v) > 0.02)
    const l = Math.hypot(X - x, Z - z)
    polygon(
      rings,
      ([u, y, v]) => [((u - x) * (X - x) + (v - z) * (Z - z)) / l, y],
      i >= 40 && i <= 47 ? 0xc2b49f : stone,
      232,
    )
  }
  // Ridges follow the survey exactly. The flat cap has a raised zinc flashing.
  const hatch = frame(9.504, 77.358, -0.162)
  hatch.box(0, 52.705, 0, 1.96, 0.069, 1.805, 0x96958c)
  for (let v of [-0.43, 0.43]) {
    hatch.box(0, 52.784, v, 1.702, 0.049, 0.689, 0x515e6a)
    for (let i = -2; i <= 2; i++) hatch.box(i * 0.408, 52.84, v, 0.036, 0.047, 0.697, lead)
  }
  for (let [a, b] of [
    [
      [10.25, 52.6, 58.99],
      [14.92, 53.16, 81.44],
    ],
    [
      [6.51, 51.47, 56.15],
      [10.25, 52.6, 58.99],
    ],
    [
      [10.25, 52.6, 58.99],
      [12.79, 51.46, 54.87],
    ],
  ])
    beam(a, b, 0.117, 0xd79775, 8)
  const flashing = faces[13][1][0].slice(16, 23)
  for (let i = 1; i < flashing.length; i++) {
    const [x, , z] = flashing[i - 1],
      [u, , v] = flashing[i]
    const p = (x, z, h) => [x, 51.27 + h, z]
    quad(p(x, z, 0), p(u, v, 0), p(u, v, 0.223), p(x, z, 0.223), lead)
    beam(p(x, z, 0.223), p(u, v, 0.223), 0.039, 0x87898b, 6)
  }
}
export function rotonde(faces) {
  tier(0)
  envelope(faces)
  for (const path of [east, nose, west]) {
    const n = path === nose ? 5 : 7
    tier(0)
    ledges(path)
    for (let i = 0; i < n; i++) bay(path, i, n)
    tier(1)
    ironwork(path, 38.17, 0.819, true)
    ironwork(path, 42.03, 1.042, false)
    if (path !== west) canopy(path)
    tier(2)
    frieze(path, n)
  }
  tier(0)
}
