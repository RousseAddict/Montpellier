import { casement, pane, campusBuilding, rearCourt, campusTrees } from './joffre-campus.mjs'
import { campus, entryY } from './joffre-levels.mjs'
// Local axes follow the CityGML planes. Offsets and IGN elevations are in metres.
import { frame, polygon, quad, tri, beam, post, lathe, pi, sin, cos, hyp, tier, rand, g } from './mesh.mjs'
import { letters } from './signs.mjs'
import { corum, corumWalk } from './corum.mjs'
const ivory = 0xf1e4ca,
  stone = 0xdacaad,
  ash = 0xa08d75,
  iron = 0x3e4242,
  brass = 0xb3935c,
  wine = 0x672f2c
const facing = (f, x, z, a) => frame(...f.p(x, z), a)
const strip = (a, b) => ({
  ...frame((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.atan2(b[1] - a[1], b[0] - a[0])),
  w: hyp(a[0] - b[0], a[1] - b[1]),
})
function mould(f, x, y, z, w, d = 0.47) {
  for (let [j, h, k, c] of [
    [0, 0.075, 0.79, ash],
    [0.075, 0.141, 0.9, stone],
    [0.216, 0.074, 1, ivory],
    [0.29, 0.071, 0.9, stone],
    [0.361, 0.066, 1.14, ivory],
  ])
    f.box(x, y + j, z, w + 0.22 * k, h, k * d, c)
}
function ring(f, x, y, z, rx, ry, w, full = false, fill = iron) {
  const p = (a, d, l) => f.point(x + (rx + d) * cos(a), y + (ry + d) * sin(a), z + l)
  const n = full ? 32 : 18
  for (let i = 0; i < n; i++) {
    const a = ((i * pi) / 18) * (full ? 1.125 : 1),
      b = (((i + 1) * pi) / 18) * (full ? 1.125 : 1)
    tri(p(a, 0, 0), p(b, 0, 0), f.point(x, y, z), fill, 9)
    quad(p(a, 0, 0), p(b, 0, 0), p(b, 0, 0.128), p(a, 0, 0.128), ash)
    quad(p(a, 0, 0.128), p(b, 0, 0.128), p(b, w, 0.128), p(a, w, 0.128), i % 3 ? stone : ivory)
    beam(p(a, w, 0.138), p(b, w, 0.138), 0.036, ivory, 5)
  }
  f.box(x, y + ry - 0.08, z + 0.114, w * 1.24, w + 0.17, 0.178, ivory)
}
function arch(f, x, y, z, w, h, r, door = false, paint = iron) {
  const b = f.box,
    sill = y + 0.081,
    t = y + h - r
  b(x, y, z - 0.031, w + 0.17, t - y, 0.103, 0x403933)
  pane(f, x, sill, z + 0.032, w - 0.12, t - sill - 0.039, 2, 2, door ? 0x302e2f : 0x45545a)
  ring(f, x, t, z + 0.041, w / 2, r, 0.186)
  for (let i of [-1, 1]) {
    b(x + i * (w / 2 + 0.094), y, z + 0.09, 0.197, t - y, 0.179, stone)
    b(x + i * (w / 2 - 0.063), sill, z + 0.102, 0.113, t - sill, 0.089, paint)
    b(x + i * (w / 2 + 0.109), t - 0.12, z + 0.112, 0.314, 0.149, 0.22, ivory)
    if (door) b(x + i * 0.108, y + 0.84, z + 0.164, 0.031, 0.74, 0.039, brass)
  }
  b(x, sill, z + 0.104, 0.074, t - sill, 0.085, paint)
  b(x, t - 0.096, z + 0.095, w, 0.112, 0.122, paint)
  b(x, y, z + 0.11, w + 0.5, 0.093, 0.274, ivory)
  for (let k = 1; k < 6; k++)
    beam(
      f.point(x, t, z + 0.076),
      f.point(x + (cos((k * pi) / 6) * w) / 2, t + r * sin((k * pi) / 6), z + 0.076),
      0.021,
      paint,
      5,
    )
  if (!door) b(x, y + 0.62, z + 0.086, w, 0.069, 0.071, paint)
}
function pilaster(f, x, y, z, w, h) {
  const b = f.box
  b(x, y, z, w, h, 0.272, stone)
  b(x, y, z + 0.049, w + 0.139, 0.54, 0.391, 0xc8b79e)
  b(x, y + 0.54, z + 0.079, w + 0.172, 0.101, 0.391, ivory)
  mould(f, x, y + h - 0.41, z + 0.055, w + 0.14)
  tier(1)
  for (let i = -2; i <= 2; i++) {
    b(x + i * w * 0.16, y + 0.8, z + 0.145, 0.032, h - 1.77, 0.03, 0xc6b79e)
    const t = i * w * 0.17
    beam(
      f.point(x + t * 0.36, y + h - 0.91, z + 0.16),
      f.point(x + t, y + h - 0.49, z + 0.29),
      0.061,
      ivory,
      5,
    )
  }
  for (let s of [-1, 1]) ring(f, x + s * 0.36 * w, y + h - 0.49, z + 0.204, 0.066, 0.061, 0.04, true, stone)
  tier(0)
}
function office() {
  const a = 0.164,
    f = frame(169.27, -127.15, a),
    b = f.box
  // Single high room of the officers’ mess with a side entrance.
  const west = facing(f, 0, -13.31, a + pi / 2),
    east = facing(f, 9.12, -4.27, a - pi / 2)
  for (let [wall, w, n] of [
    [west, 26.62, 7],
    [east, 8.54, 2],
  ]) {
    for (let i = 0; i <= n; i++) {
      const x = (w - 1.26) * (i / n - 0.5)
      pilaster(wall, x, 35.16, 0.106, 0.56, 5.7)
      if (i === n) break
      const u = x + (w - 1.26) / n / 2
      arch(wall, u, 35.53, 0.11, 2.2, 4.51, 1.09, i === n - 1, wine)
      if (i < n - 1)
        for (let k = -5; k <= 5; k++) wall.box(u + k * 0.201, 35.66, 0.316, 0.025, 1.06, 0.036, iron)
      wall.box(u, 36.67, 0.312, 2.24, 0.057, 0.069, iron)
    }
  }
  for (let [wall, x, w] of [
    [west, 0, 26.64],
    [f, 4.56, 9.12],
    [east, 0, 8.56],
  ]) {
    mould(wall, x, 40.79, 0.134, w, 0.74)
    wall.box(x, 41.206, 0.008, w, 0.56, 0.271, 0xc3896a)
    for (let j = 0.23; j < w; j += 2.82) wall.box(x - w / 2 + j, 41.21, 0.04, 0.317, 0.59, 0.34, stone)
    wall.box(x, 41.77, 0.03, w + 0.146, 0.109, 0.41, ivory)
    wall.box(x, 35.01, 0.054, w, 0.43, 0.31, 0xb09e85)
    for (let j = 0.21; j < w; j += 0.31) wall.box(x - w / 2 + j, 40.712, 0.241, 0.141, 0.116, 0.27, ivory)
  }
  for (let x of [0.44, 8.68]) pilaster(f, x, 35.13, 0.084, 0.75, 5.72)
  arch(f, 4.56, 35.23, 0.146, 1.984, 4.458, 1.026, true, wine)
  for (let s of [-1, 1]) {
    b(4.56 + s * 1.31, 35.3, 0.245, 0.525, 3.26, 0.217, wine)
    for (let v of [0.58, 1.82, 2.79]) b(4.56 + s * 1.31, 35.3 + v, 0.367, 0.38, 0.07, 0.056, 0x955747)
    const x = 4.56 + 2.24 * s
    lathe(
      ...f.point(x, 35.16, 1.02),
      [
        [0.28, 0],
        [0.384, 0.161],
        [0.478, 0.68],
        [0.5, 0.76],
        [0.491, 0.82],
        [0.42, 0.838],
      ],
      0xb28343,
      14,
    )
    post(...f.point(x, 35.88, 1.02), 0.042, 1.13, ash)
    lathe(
      ...f.point(x, 36.8, 1.02),
      [
        [0.05, 0],
        [0.43, 0.15],
        [0.5, 0.42],
        [0.41, 0.67],
        [0.04, 0.83],
      ],
      0x556235,
      14,
    )
    const x2 = 4.56 + s * 3.28,
      flag = s < 0 ? 0x3397ad : 0xa42b54
    post(...f.point(x2, 35.19, 1.34), 0.026, 3.44, iron)
    b(x2, 35.208, 1.34, 0.74, 0.065, 0.51, iron)
    b(x2, 35.37, 1.34, 0.7, 3.12, 0.041, flag)
    letters(f, x2, 37.37, 1.379, 0.56, 0.103, 27)
    b(x2, 36.02, 1.38, 0.49, 0.037, 0.027, ivory)
  }
  b(4.56, 39.97, 0.174, 6.12, 0.658, 0.106, 0xebe1c9)
  b(1.73, 39.96, 0.25, 0.583, 0.681, 0.086, 0x254785)
  for (let s of [-1, 1]) {
    beam(f.point(1.73 + 0.155 * s, 40.104, 0.309), f.point(1.73 + 0.155 * s, 40.487, 0.309), 0.031, ivory, 5)
    beam(f.point(1.73, 40.282, 0.309), f.point(1.73 + 0.155 * s, 40.487, 0.309), 0.032, ivory, 5)
  }
  letters(f, 4.83, 40.01, 0.249, 5.321, 0.524, 58, wine)
  b(4.56, 35.04, 0.69, 3.6, 0.21, 1.49, stone)
  b(4.56, 35.03, 2.04, 3.99, 0.169, 1.22, stone)
  // The east wing turns slightly at the hip.
  for (let [i, [a, b]] of [
    [
      [191.08, -151.64],
      [173.61, -153.43],
    ],
    [
      [203.1, -150.32],
      [191.08, -151.64],
    ],
    [
      [190.26, -142.21],
      [202.24, -140.9],
    ],
  ].entries()) {
    const wall = strip(a, b),
      n = i ? 3 : 5
    for (let j = 0; j < n; j++)
      arch(wall, wall.w * ((j + 0.5) / n - 0.5), 35.86, 0.087, 1.91, 4.03, 0.95, false, wine)
    mould(wall, 0, 40.91, 0.08, wall.w)
  }
}
function pavilion() {
  const a = 0.151 + pi / 2,
    f = frame(220.965, -218.16, a),
    b = f.box
  // Open portico, separate from the three recesses at the back.
  for (let j = -1; j <= 1; j++) {
    arch(f, j * 3.19, 36.71, -2.254, 2.45, 4.33, 1.22, true)
    b(j * 3.19, 38.95, -2.007, 2.43, 0.117, 0.238, ivory)
    for (let i of [-1, 1]) b(j * 3.19 + i * 0.889, 36.74, -2.006, 0.133, 2.29, 0.19, ivory)
    b(j * 3.19, 41.219, -0.788, 0.406, 0.081, 0.248, 0xffe7b7, 24)
  }
  for (let x of [-4.73, -1.58, 1.58, 4.73]) {
    pilaster(f, x, 36.65, -0.154, 0.674, 4.69)
    b(x, 36.65, -1.13, 0.69, 4.49, 1.985, stone)
  }
  b(0, 41.29, -1.18, 10.38, 0.72, 2.43, stone)
  mould(f, 0, 41.91, -0.02, 10.59, 0.83)
  letters(f, 0, 41.43, 0.093, 8.36, 0.402, 59, 0x776653)
  for (let i = 0; i < 5; i++) b(0, 36.06, 0.19 - i * 0.38, 10.81, 0.138 * (i + 1), 1.01, stone)
  b(0, 36.06, -2.08, 10.79, 0.696, 1.02, stone)
  for (let s of [-1, 1]) {
    const x = 8.63 * s
    arch(f, x, 36.58, -2.44, 3.41, 4.56, 1.12, false, 0xe0d5bd)
    for (let j of [-1, 1]) b(x + j * 1.11, 36.61, -2.25, 0.173, 3.41, 0.29, ivory)
    mould(f, x, 41.47, -2.54, 6.82)
    ring(f, s * 3.32, 43.07, -2.21, 0.59, 0.59, 0.159, true)
    b(s * 3.32, 42.27, -2, 0.09, 1.61, 0.145, ivory)
    b(s * 3.32, 43.01, -2, 1.63, 0.099, 0.152, ivory)
    pilaster(f, s * 1.36, 42.21, -2.234, 0.343, 3.25)
    b(s * 5.09, 42.19, -2.251, 0.46, 2.08, 0.37, stone)
    for (let h of [0, 0.16])
      beam(f.point(s * 5.34, 44.01 + h, -2.28), f.point(s * 1.56, 45.58 + h, -2.28), 0.106, ivory, 7)
    const side = frame(...f.p(11.99 * s, -17), a - (s * pi) / 2)
    for (let k of [-10.79, -7.62, 7.62, 10.79]) arch(side, k, 36.62, 0.167, 1.89, 4.22, 0.853)
    const center = frame(...f.p(14.61 * s, -17), a - (s * pi) / 2)
    for (let k = -1; k <= 1; k++) arch(center, k * 2.49, 36.56, 0.111, 1.68, 3.99, 0.804)
    mould(center, 0, 41.38, 0.048, 8.18)
  }
  for (let x of [-0.516, 0.516]) {
    pane(f, x, 42.31, -2.204, 0.853, 2.57, 2, 4)
    for (let h of [42.34, 43.93, 44.79]) b(x, h, -2.121, 0.94, 0.116, 0.126, ivory)
    for (let j of [-1, 1]) b(x + 0.44 * j, 42.37, -2.133, 0.118, 2.52, 0.186, ivory)
  }
  b(0, 45.12, -2.071, 3.19, 0.59, 0.46, stone)
  letters(f, 0, 45.21, -1.815, 2.99, 0.277, 59, 0x796650)
  mould(f, 0, 45.65, -2.055, 3.52, 0.6)
  ring(f, 0, 46.38, -2.03, 0.381, 0.412, 0.144, true, brass)
  for (let s of [-1, 1]) ring(f, s * 0.89, 46.19, -2.051, 0.19, 0.16, 0.102, true, stone)
  for (let k = 0; k < 17; k++) b(-4.84 + k * 0.606, 41.81, 0.134, 0.19, 0.203, 0.161, ivory)
  // Glazed roof lantern between the zinc hips.
  for (let j = 0; j <= 17; j++)
    for (let s of [-1, 1])
      beam(f.point(0, 46.759, -8.62 - j * 1.3), f.point(2.18 * s, 46.061, -8.62 - j * 1.3), 0.049, iron)
  const rear = frame(...f.p(0, -31.94), a + pi)
  for (let j = -1; j <= 1; j++) arch(rear, j * 3.22, 36.64, 0.14, 2.2, 4.29, 1)
}
function sash(f, x, y, z, w = 1.55, h = 3.55) {
  const b = f.box
  casement(f, x, y, z, w, h, 0xd8c5a3)
  for (let j = 1; j <= 4; j++) b(x, y + (h * j) / 5, z + 0.142, w, 0.034, 0.048, 0xa69e8d)
  for (let i of [-1, 1]) {
    b(x + i * w * 0.25, y, z + 0.134, 0.037, h, 0.058, 0xb1aa9e)
    for (let j = 0; j < 6; j++)
      b(x + i * (w / 2 + 0.21), y + (j * h) / 6, z - 0.03, 0.14, h / 12, 0.195, stone)
  }
  for (let i = -4; i <= 4; i++) {
    const dx = (i * (w + 0.52)) / 9
    b(x + dx, y + h + 0.136 - dx * dx * 0.119, z + 0.055, (w + 0.53) / 9, 0.24, 0.27, i === 0 ? ivory : stone)
  }
  b(x, y - 0.096, z + 0.105, w + 0.67, 0.126, 0.33, ivory)
  b(x, y + 0.67, z + 0.209, w + 0.1, 0.055, 0.058, iron)
  for (let j = -5; j <= 5; j++) b(x + (w * j) / 11, y + 0.09, z + 0.211, 0.024, 0.59, 0.024, iron)
}
function college() {
  const a = pi / 2 - 0.123,
    f = frame(378.16, -357.162, -0.123)
  // In the survey the two small returns beside the door protrude 0.9 m.
  // Rebuild the full central block at the same depth, with a vaulted passage.
  const west = facing(f, -0.84, 0, a),
    east = facing(f, 15.74, -0.16, a - pi)
  for (let r of [west, east]) {
    const rear = r === east
    const w = rear ? 6.54 : 6.2,
      roof = rear ? 52.62 : 54.02,
      y = rear ? 49.96 : 49.94
    const b = r.box,
      q = r.point
    for (let s of [-1, 1]) {
      b((s * (w + 1.83)) / 2, 35.17, -0.48, w - 1.83, 4.08, 0.96, stone, 25)
      for (let k = 0; k < 12; k++) {
        const pt = (i, h) =>
          q(s * 1.83 * sin((i * pi) / 24), h ? 41.32 : 39.25 + 1.82 * cos((i * pi) / 24), 0)
        quad(pt(k, 0), pt(k + 1, 0), pt(k + 1, 1), pt(k, 1), stone, 25)
        const vous = (i, t) =>
          q(s * (1.83 + 0.35 * t) * sin((i * pi) / 24), 39.25 + (1.82 + 0.35 * t) * cos((i * pi) / 24), 0.093)
        quad(vous(k, 0), vous(k + 1, 0), vous(k + 1, 1), vous(k, 1), k % 2 ? ivory : stone)
      }
      b((s * (w + 1.83)) / 2, 39.25, -0.087, w - 1.83, 2.07, 0.174, stone, 25)
      b(s * 2.002, 35.55, 0.048, 0.348, 3.71, 0.192, ivory)
      for (let x of [2.39, 5.73]) pilaster(r, s * x, 42.01, 0.051, 0.37, 7.21)
      ring(r, s * 4.04, 39.05, 0.091, 0.8, 0.95, 0.26, true)
      for (let j of [-1, 0, 1]) b(s * 4.04 + 0.335 * j, 38.24, 0.119, 0.046, 1.63, 0.056, iron)
      b(s * 4.04, 39, 0.119, 1.61, 0.064, 0.06, iron)
      for (let x of [2, 5.68]) b(s * x, 36.03, 0.084, 0.65, 0.37, 0.47, ivory)
      for (let j = 0; j < 11; j++) b(s * 5.89, 36.36 + j * 0.439, 0.069, 0.554, 0.401, 0.215, stone)
      for (let x of [2.44, 5.56]) mould(r, s * x, 48.66, 0.105, 0.62, 0.37)
      for (let y of [41.87, 42.62]) b(0, y, 0.535, 10.87, 0.063, 0.062, iron)
      for (let i = 1; i <= 32; i++) b(s * i * 0.169, 41.86, 0.531, 0.027, 0.77, 0.043, iron)
    }
    b(0, 41.32, -0.08, 2 * w, y - 41.32, 0.16, 0xd6bfa0, 25)
    tri(q(-w, y, 0), q(w, y, 0), q(0, roof, 0), stone, 25)
    for (let h of [41.36, 49.08, 49.49]) mould(r, 0, h, 0.09, w * 2, 0.65)
    for (let s of [-1, 1]) {
      for (let h of [0, 0.19])
        beam(q(0, roof + h, 0.195), q(s * (w + 0.15), y - 0.21 + h, 0.195), 0.132, ivory, 7)
      for (let j = 0; j < 12; j++)
        b(
          (s * (j + 0.5) * w) / 12,
          roof - 0.48 - ((j + 0.5) * (roof - y + 0.2)) / 12,
          0.104,
          0.173,
          0.235,
          0.331,
          stone,
        )
    }
    for (let x of [-3.96, 0, 3.96]) {
      arch(r, x, 41.94, 0.125, 1.84, 5.49, 0.95, false, 0x938771)
      b(x, 47.39, 0.243, 0.29, 0.49, 0.312, ivory)
      for (let k = 1; k <= 4; k++) b(x, 42.02 + k * 0.887, 0.276, 1.76, 0.042, 0.071, stone)
      for (let j of [-1, 1]) b(x + j * 0.384, 42.01, 0.276, 0.032, 4.33, 0.059, stone)
    }
    b(0, 41.74, 0.19, 11.34, 0.151, 0.928, stone)
    if (!rear) {
      for (let s of [-1, 1]) {
        // Low-relief acanthus and paired scrolls on the triangular tympanum.
        for (let i = 0; i < 11; i++) {
          const x = i * 0.268 + 1.04,
            l = 0.77 - i * 0.054
          const leaf = (t, h, z) => q(s * (x + t), 50.01 + (3.92 - x) * 0.165 + h, 0.125 + z)
          for (let j of [-1, 1]) {
            tri(
              leaf(-0.21, 0, 0),
              leaf(0.144, l, 0.03),
              leaf(0.059 + j * 0.185, l * 0.42, 0.12),
              j < 0 ? ivory : 0xae9673,
            )
            beam(leaf(-0.21, 0, 0), leaf(0.134, l, 0.04), 0.055, stone)
          }
        }
        for (let j = 0; j < 18; j++) {
          const curl = (t) =>
            q(
              s * (1.86 + (0.6 - t * 0.025) * cos(t * 0.48)),
              50.69 + (0.54 - t * 0.02) * sin(t * 0.48),
              0.231,
            )
          beam(curl(j), curl(j + 1), 0.065, ivory)
        }
      }
      ring(r, 0, 51.63, 0.147, 1.071, 1.071, 0.174, true, iron)
      const qd = (x, y) => q(x, 51.63 + y, 0.301)
      for (let i = 0; i < 48; i++) {
        const a = (i * pi) / 24,
          b = ((i + 1) * pi) / 24,
          at = (t) => qd(0.972 * cos(t), 0.972 * sin(t)),
          uv = (t) => [0.25 + 0.249 * cos(t), 0.75 + 0.249 * sin(t)]
        tri(qd(0, 0), at(a), at(b), 0xffffff, 23, [0.25, 0.75], uv(a), uv(b))
      }
    }
  }
  const p = f.point
  for (let s of [-1, 1]) {
    f.box(7.42, 35.11, 1.924 * s, 16.44, 4.16, 0.188, 0x998970, 25)
    f.box(7.42, 39.25, 1.99 * s, 16.52, 0.163, 0.37, stone)
    for (let i of [0, 1, 2]) {
      f.box(3.05 + i * 4.72, 35.42, 1.819 * s, 0.42, 3.82, 0.167, 0xb09b7e)
      f.box(3.05 + i * 4.72, 38.76, 1.81 * s, 0.61, 0.18, 0.235, stone)
    }
    west.box(6.13 * s, 35.4, -0.461, 0.163, 14.5, 1.09, stone, 25)
    quad(
      west.point(0, 54.02, 0),
      west.point(6.2 * s, 49.94, 0),
      west.point(6.2 * s, 50.06, -1.04),
      west.point(0, 54.05, -1.04),
      0x4b4f55,
    )
  }
  for (let i = 0; i < 24; i++) {
    const arch = (u, j) => p(u, 39.25 + 1.82 * sin((pi * j) / 24), 1.83 * cos((pi * j) / 24))
    quad(arch(-0.84, i), arch(15.74, i), arch(15.74, i + 1), arch(-0.84, i + 1), 0x837260, 25)
  }
  for (let u of [2, 7.4, 12.8]) f.box(u, 40.88, 0, 0.64, 0.135, 0.41, 0xffd99c, 24)
  for (let s of [-1, 1]) {
    for (let rear of [false, true]) {
      const angle = rear ? a - pi : a
      const wall = facing(f, rear ? 15.161 : 0.493, 0, angle)
      const wing = facing(f, rear ? 15.725 : -0.149, s * 44.01, angle)
      const side = rear ? -s : s
      for (let j = 0; j < 8; j++) {
        const x = side * (8.93 + j * 3.753)
        for (let y of [36.85, 43.28]) sash(wall, x, y, 0.098)
        for (let y of [36.5, 42.09, 48.91]) wall.box(x, y, 0.016, 3.8, 0.074, 0.145, stone)
      }
      for (let j of [-1, 0, 1]) for (let y of [36.8, 43.18]) sash(wing, j * 3.69, y, 0.111, 1.66, 3.75)
      for (let h of [36.11, 41.59, 49.43]) {
        mould(wall, side * 22.01, h, 0.063, 30.55)
        mould(wing, 0, h, 0.083, 13.35)
      }
      for (let x of [-6.07, 6.07]) pilaster(wing, x, 35.61, 0.094, 0.83, 13.97)
      for (let x of [7.28, 36.93]) wall.box(side * x, 35.42, 0.318, 0.106, 14.31, 0.112, 0x6e6359)
    }
    const end = facing(f, 7.65, s * 50.84, a - (s * pi) / 2)
    for (let i = -1; i <= 1; i++) for (let y of [36.59, 43.3]) sash(end, i * 4.04, y, 0.093, 1.71, 3.66)
    for (let h of [36.1, 41.59, 49.57]) mould(end, 0, h, 0.103, 15.64)
    for (let u of [0.09, 15.54]) {
      f.box(u, 49.79, s * 22, 0.24, 0.194, 31.42, 0x766e61)
      for (let j = 0; j < 4; j++) {
        const z = s * (10.02 + j * 7.41),
          dir = u > 8 ? -1 : 1
        const patch = (dx, dz) =>
          p((dir < 0 ? 14.4 : 1.29) + dir * (2.56 + dx), 51.68 + dx * 0.6 + Math.abs(dz) * 0.01, z + dz)
        quad(patch(0, -0.55), patch(0, 0.55), patch(0.89, 0.55), patch(0.89, -0.55), 0x74828a, 9)
        for (let k of [-0.54, 0.54]) beam(patch(0, k), patch(0.89, k), 0.063, 0xb6b2a7)
        for (let k of [0, 0.89]) beam(patch(k, -0.54), patch(k, 0.54), 0.066, 0xb6b2a7)
      }
    }
  }
}
function rotunda(faces) {
  const r = frame(414.78, -253.01, -0.132)
  for (let j = 0; j < 7; j++) r.box(0, 40.56, 2.29 + j * 2.461, 12.95, 0.54, 1.24, 0xa4a09a)
  for (let s of [-1, 1]) r.box(s * 6.62, 40.51, 8.44, 0.141, 0.76, 16.08, ivory)
  for (let j = -4; j <= 4; j++) r.box(j * 1.51, 42.57, -2.84, 0.076, 0.067, 7.59, iron)
  // Fit each mullion to a chord of the surveyed inner court and outer arc.
  const roof = faces.find(([t, r]) => t === 'R' && r.some((p) => p.length === 128))
  for (let ring of roof[1]) {
    for (let i = 0; i < ring.length; i++) {
      const [x, , z] = ring[i],
        [u, , v] = ring[(i + 1) % ring.length]
      const side = (u - x) * (-253.3 - z) - (v - z) * (376.55 - x)
      const f = side > 0 === (ring.length === 128) ? strip([x, z], [u, v]) : strip([u, v], [x, z])
      const w = f.w
      if (w < 0.31) continue
      const n = Math.max(1, Math.round(w / 1.31))
      for (let j = 0; j < n; j++) {
        const k = w * ((j + 0.5) / n - 0.5)
        pane(f, k, 35.55, 0.093, w / n - 0.034, 2.68, 1, 2, 0x47585a)
        f.box(k - w / (2 * n), 35.48, 0.128, 0.079, 3.19, 0.158, 0x514e48)
        if ((i + j) % 4 === 0) f.box(k - w / (2 * n), 35.24, 0.233, 0.157, 3.52, 0.481, 0xc2b595)
      }
      for (let h of [35.43, 37.59, 38.23]) f.box(0, h, 0.122, w + 0.02, 0.082, 0.14, iron)
      f.box(0, 38.4, 0.179, w + 0.035, 0.48, 0.58, 0xc9b9a0)
      f.box(0, 38.914, 0.11, w + 0.022, 0.18, 0.62, ivory)
      if (w > 6) for (let j = 0; j < w; j += 4.11) f.box(j - w / 2, 26.66, 0.19, 0.58, 8.73, 0.519, 0xb3a389)
    }
  }
  for (let i = 0; i < 64; i++) {
    const pp = (k, r, y) => [376.55 + r * cos((pi * k) / 32), y, -253.3 + r * sin((pi * k) / 32)]
    for (let [r, y] of [
      [21.27, 39.13],
      [21.71, 39.13],
      [24.8, 39.074],
    ])
      beam(pp(i, r, y), pp(i + 1, r, y), 0.047, ash)
    if (!(i % 2)) beam(pp(i, 21.53, 39.08), pp(i, 24.82, 39.08), 0.033, ash)
  }
}
// Additional crowns visible on the orthophoto, absent from the municipal
// street-tree inventory. The patio and the raised bastion have different soils.
export const schoolTrees = [
  ...campusTrees,
  [378.3, -268.3, 8.95],
  [380.8, -258.4, 9.92],
  [365.72, -248.41, 17.35],
  [366.83, -241.16, 14.56],
  [342.26, -215.94, 13.8],
  [351.2, -216.88, 12.34],
  [338.84, -209.64, 10.77],
  [332.3, -238.4, 12.36],
  [329.4, -252.2, 12.67],
  [331.6, -266.5, 11.22],
  [335.4, -281.9, 11.36],
  [339.8, -296.13, 12.24],
  [412.29, -278.87, 11.44],
  [401.13, -293.35, 8.31],
  [381.6, -300.2, 7.42],
  ...[-1, 1].flatMap((s) =>
    Array.from({ length: 14 }, (_, i) => [
      ...frame(378.16, -357.162, -0.123).p(-37.4 + (i % 7) * 5.17, s * (6.214 + Math.floor(i / 7) * 6.78)),
      6.4 + 1.49 * sin(3.6 * i + s),
    ]),
  ),
  ...[-1, 1].flatMap((s) =>
    Array.from({ length: 42 }, (_, i) => [
      ...frame(378.16, -357.162, -0.123).p(
        34.3 + (i % 11) * 9.03 + (i >= 33 ? 2 : 0),
        s * [6.06, 18.56, 26.89, 37.99][Math.floor(i / 11)],
      ),
      7.1 + 1.15 * sin(3.6 * i + s) + (i >= 33 ? 2.1 : 0),
    ]),
  ),
]
function lodge() {
  const f = frame(378.16, -357.162, -0.123),
    b = f.box
  b(-43.69, 36.13, 5.85, 5.21, 0.58, 5.95, 0xbeb3a6, 25)
  b(-43.69, 39.23, 5.85, 5.27, 0.53, 5.99, stone)
  b(-43.69, 39.77, 5.85, 5.83, 0.234, 6.33, ivory)
  b(-43.69, 39.97, 5.85, 5.47, 0.11, 6.02, 0x8b8274)
  for (let s of [-1, 1]) {
    const rear = facing(f, -43.69, 5.85 + s * 2.943, -0.123 + (s > 0 ? 0 : pi))
    const side = facing(f, -43.69 + s * 2.583, 5.85, -0.123 - (s * pi) / 2)
    for (let [r, w] of [
      [rear, 5.21],
      [side, 5.94],
    ]) {
      for (let i = -1; i <= 1; i++) {
        const x = (i * w) / 3
        pane(r, x, 36.71, 0.027, w / 3 - 0.056, 2.53, 1, 1, 0x485451)
        r.box(x - w / 6, 36.41, 0.053, 0.128, 3.18, 0.174, ivory)
        r.box(x, 38.71, 0.062, w / 3, 0.081, 0.105, 0xbdb4a5)
        r.box(x, 36.76, 0.112, w / 3, 0.106, 0.189, ivory)
      }
    }
  }
  const w = facing(f, -46.38, 5.85, pi / 2 - 0.123)
  w.box(0, 39.26, 0.058, 4.78, 0.45, 0.201, 0x374353)
  letters(w, 0, 39.33, 0.177, 2.51, 0.283, 67)
  w.box(-2.12, 37.31, 0.124, 0.736, 0.851, 0.121, 0x234267)
  letters(w, -2.12, 37.53, 0.202, 0.627, 0.159, 27)
}
function schoolWalk() {
  const a = -0.123,
    f = frame(378.16, -357.162, a),
    b = f.box,
    q = f.point
  // White steel bows with an alternating crest, suspended luminaires and
  // the line of square concrete seats seen in the school's climate plan.
  for (let i = 0; i <= 15; i++) {
    const u = -39.4 + i * 2.286,
      h = entryY(u)
    const r = (t) => q(u, h + 3.22 + 0.33 * sin(t * pi * 0.5 + i * 0.58) + 0.19 * cos((t * pi) / 2), t * 3.73)
    for (let j = -8; j < 8; j++) beam(r(j / 8), r((j + 1) / 8), 0.067, 0xf6f5ee, 7)
    for (let s of [-1, 1]) {
      const v = 3.38 * s
      if (i % 2 === 0) {
        post(...q(u, h - 0.19, v), 0.091, 3.87, 0x878f90, 8)
        b(u, h + 0.076, v, 0.61, 0.147, 0.73, 0x8f9392)
        const top = r(0.76 * s)[1]
        b(u, top - 0.83, s * 2.67, 0.046, 0.86, 0.055, iron)
        b(u, top - 1.13, s * 2.67, 0.193, 0.46, 0.181, 0xf2e3c6, 24)
        b(u, top - 1.21, s * 2.67, 0.232, 0.084, 0.212, 0x565c61)
      }
      if (i < 15) {
        const w = u + 2.286
        beam(q(u, h + 3.054, v), q(w, entryY(w) + 3.054, v), 0.064, 0xeae5dc)
        if (i % 2 === 0) b(u - 0.51, h - 0.064, v, 0.677, 0.611, 0.671, 0xdddbd1)
      }
    }
  }
  const front = facing(f, -45.37, 0, pi / 2 - 0.123)
  for (let [l, r] of [
    [-10.6, -2.75],
    [2.75, 2.98],
    [8.77, 10.9],
  ]) {
    const n = Math.ceil((r - l) / 0.142)
    for (let i = 0; i <= n; i++) {
      const x = l + ((r - l) * i) / n
      front.box(x, 36.31, 0.056, 0.045, 2.321, 0.059, 0xe2e2dc)
    }
    for (let h of [36.49, 38.41]) front.box((l + r) / 2, h, 0.02, r - l, 0.119, 0.116, ivory)
  }
  for (let s of [-1, 1]) {
    front.box(s * 2.78, 36.22, 0.078, 0.276, 2.71, 0.26, 0x788082)
    for (let i = 0; i < 4; i++) post(...q(-54.28, 36.38, s * (1.86 + i * 1.284)), 0.107, 1.03, 0x565c61, 8)
  }
  front.box(-4.78, 36.32, 0.31, 2.581, 1.986, 0.17, 0xd6dde0)
  front.box(-4.78, 37.62, 0.406, 2.581, 0.671, 0.073, 0x33465d)
  letters(front, -4.78, 37.81, 0.458, 2.36, 0.241, 64)
  for (let i = 0; i < 5; i++)
    front.box(-4.78, 36.69 + i * 0.13, 0.411, 1.806 - 0.18 * (i % 3), 0.039, 0.03, 0x526274)
  // Cour d'honneur. Keep the colonnades and seats clear of the axial walk.
  for (let s of [-1, 1]) {
    for (let u of [22, 53, 89, 126]) {
      const v = s * 5.1,
        h = g(...f.p(u, v))
      post(...q(u, h - 0.138, v), 0.074, 4.14, iron, 8, 0.053)
      lathe(
        ...q(u, h + 3.98, v),
        [
          [0.139, 0],
          [0.296, 0.312, 0xffe8b9, 24],
          [0.31, 0.36],
          [0, 0.484],
        ],
        iron,
        8,
      )
    }
    for (let v of [s * 6.41, s * 36.74])
      for (let u of [40, 56, 72, 88, 104, 120]) {
        const h = g(...f.p(u, v))
        for (let j of [-1, 1]) b(u + j * 0.867, h - 0.12, v, 0.19, 0.519, 0.476, iron)
        for (let i = -2; i <= 2; i++) b(u, h + 0.399, v + i * 0.097, 2.306, 0.067, 0.081, 0x916749)
      }
  }
}
const originalDraws = {
  B140475: 211,
  B140473: 6,
  B140272: 0,
  B140273: 44,
  B140268: 11,
  B106740: 105,
  B106803: 10,
  B106725: 1873,
}
export function esplanadeBuilding(id, faces) {
  if (campusBuilding(id, faces)) return true
  if (!(id in originalDraws)) return false
  // Keep the colours of the buildings beyond the Esplanade reproducible.
  for (let j = 0; j < originalDraws[id]; j++) rand()
  if (id === 'B106803') {
    lodge()
    return true
  }
  const palace = id === 'B140475',
    school = id === 'B106740',
    pavilionId = id === 'B140268',
    mess = id === 'B140272' || id === 'B140273',
    circle = id === 'B106725'
  for (let [t, r] of faces) {
    if (t === 'G') continue
    const [x, y, z] = r[0][0],
      h = Math.max(...r[0].map((p) => p[1])),
      l = Math.min(...r[0].map((p) => p[1]))
    if (t === 'W') {
      if (school && l < 36 && h > 51 && Math.abs(campus(x, z)[1]) < 7) continue
      const other = r[0].find(([u, , v]) => hyp(u - x, v - z) > 0.012)
      if (!other) continue
      if (
        pavilionId &&
        h < 42.19 &&
        r[0].some(([u, , v]) => (u - 220.965) * 0.98862 + (v + 218.16) * 0.15043 < 0.17)
      )
        continue
      const a = Math.atan2(other[2] - z, other[0] - x)
      const colour = palace
        ? 0xcd9586
        : school
          ? 0xc39479
          : mess
            ? 0xdec8a2
            : pavilionId
              ? 0xdac9ae
              : circle
                ? 0xb8aa99
                : 0xd4bd9e
      for (let path of r)
        for (let q of path) if (q[1] === l && l < 37 && h - l > 2) q[1] = Math.min(l, g(q[0], q[2]) - 0.27)
      polygon(r, ([u, y, v]) => [(u - x) * cos(a) + (v - z) * sin(a), y], colour, 25)
    } else {
      const slate = school || pavilionId
      const col = slate
        ? h > 54.12
          ? 0x995c45
          : school
            ? 0x42454a
            : 0x777b7d
        : palace
          ? 0xb58274
          : circle
            ? 0xafa594
            : 0xc48b69
      const skylight = pavilionId && h > 46.5
      const annex = mess && h < 39.7
      polygon(
        r,
        ([x, y, z]) => [x, z],
        skylight ? 0x627580 : annex ? 0x968e85 : col,
        skylight ? 9 : slate || palace || circle || annex ? 247 : mess ? 249 : 1,
        ([u, y, v]) => [
          ((u - x) * 0.989 + (v - z) * 0.151) * 0.402,
          ((v - z) * 0.989 - (u - x) * 0.151) * 0.27,
        ],
      )
    }
  }
  if (palace) corum()
  if (school) college()
  if (id === 'B140272') office()
  if (id === 'B140273') {
    for (let [t, [ring]] of faces)
      if (t === 'R' && ring[0][1] === 40.06) {
        for (let j = 0; j < ring.length; j++) {
          const [x, , z] = ring[j],
            [u, , v] = ring[(j + 1) % ring.length]
          if (hyp(x - u, z - v) > 2) continue
          const r = strip([u, v], [x, z])
          for (let y of [35.52, 36.32, 39.41, 39.86])
            r.box(0, y, 0, r.w + 0.038, 0.128, 0.292, y < 39 ? ash : stone)
          if (j % 3 === 0) r.box(0, 35.62, 0, 0.157, 4.21, 0.279, stone)
        }
      }
  }
  if (pavilionId) pavilion()
  if (circle) rotunda(faces)
  return true
}
export function esplanadeAccess() {
  schoolWalk()
  rearCourt()
  corumWalk()
}
