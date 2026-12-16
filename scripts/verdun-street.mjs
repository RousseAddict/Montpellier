import { frame, quad, post, beam, lathe, g, tier, pi, cos, sin } from './mesh.mjs'
import { iron, both, ivory } from './dressed-stone.mjs'
import { closest } from '../src/verdun-plan.js'
import { bench, cafe } from './squares.mjs'

function bollard(x, z, w = 0.102) {
  const y = g(x, z)
  lathe(
    x,
    y,
    z,
    [
      [w * 1.2, -0.112],
      [w * 1.2, 0.08],
      [w, 0.099],
      [w, 0.693],
      [w * 1.011, 0.751, 0xc8bca4],
      [w, 0.805],
      [0, 0.856],
    ],
    0x484445,
    10,
  )
}
function bike(x, z, angle, color) {
  const f = frame(x, z, angle),
    y = g(x, z)
  const p = (u, h, v = 0) => f.point(u, y + h, v)
  for (let s of both) {
    const wheel = (i, r) => p(s * 0.544 + r * cos((pi * i) / 9), 0.359 + r * sin((pi * i) / 9))
    for (let i = 0; i < 18; i++) {
      beam(wheel(i, 0.337), wheel(i + 1, 0.337), 0.03, 0x242321, 5)
      if (i % 2 === 0) beam(wheel(i, 0.303), p(0.544 * s, 0.357), 0.008, 0x949280, 3)
    }
  }
  const a = p(-0.544, 0.359),
    b = p(-0.181, 0.809),
    c = p(-0.041, 0.312),
    d = p(0.4, 0.798)
  for (let [u, v] of [
    [a, b],
    [a, c],
    [b, c],
    [b, d],
    [c, d],
    [p(0.544, 0.359), p(0.31, 1.014)],
  ])
    beam(u, v, 0.027, color, 6)
  beam(b, p(-0.214, 0.939), 0.023, iron)
  f.box(-0.214, y + 0.913, 0, 0.247, 0.062, 0.139, iron)
  beam(p(0.31, 1.014, -0.301), p(0.31, 1.014, 0.301), 0.023, iron)
}
function racks(x, z, n, angle) {
  const f = frame(x, z, angle)
  for (let i = 0; i < n; i++) {
    const u = (i - (n - 1) / 2) * 0.831,
      y = g(...f.p(u))
    for (let j of both) post(...f.point(u, y - 0.113, j * 0.338), 0.036, 0.877, 0x76746b, 6)
    beam(f.point(u, y + 0.763, -0.339), f.point(u, y + 0.763, 0.339), 0.036, 0x76746b)
    if (i % 3 === 1) bike(...f.p(u + 0.194), angle + pi / 2 + 0.121, [0x4f6170, 0x8f392a, 0x41453c][n % 3])
  }
}
function bistro(x, z, a, n) {
  const f = frame(x, z, a)
  for (let i = 0; i < n; i++) {
    const u = (i - (n - 1) / 2) * 2.11,
      y = g(...f.p(u))
    post(...f.point(u, y - 0.1, 0), 0.058, 0.86, iron)
    post(...f.point(u, y + 0.739, 0), 0.359, 0.05, 0xefe0c3, 14)
    for (let end of both) {
      const s = u + end * 0.629
      const base = g(...f.p(s))
      f.box(s, base + 0.428, 0, 0.438, 0.062, 0.448, 0xb49154)
      for (let side of both) {
        for (let j of both)
          post(...f.point(s + 0.184 * j, base - 0.084, 0.17 * side), 0.024, 0.52, 0x564531, 5)
        beam(
          f.point(s + end * 0.186, base + 0.445, side * 0.173),
          f.point(s + end * 0.287, base + 0.92, side * 0.183),
          0.022,
          iron,
          5,
        )
      }
      for (let j of [0, 1, 2, 3])
        f.box(s + end * (0.247 + 0.013 * j), base + 0.673 + j * 0.058, 0, 0.04, 0.041, 0.394, 0xc2a366)
    }
  }
}
function menu(x, z, a) {
  const f = frame(x, z, a),
    y = g(x, z)
  for (let s of both) {
    for (let d of both)
      beam(f.point(s * 0.301, y - 0.051, d * 0.269), f.point(s * 0.301, y + 1.095, 0), 0.023, 0x90633c)
    const q = (sign, h) => f.point(sign * 0.284, y + h, s * (1.098 - h) * 0.245)
    quad(q(-1, 0.209), q(1, 0.209), q(1, 1.076), q(-1, 1.076), 0x283736)
    for (let i = 0; i < 8; i++) {
      const h = 0.33 + i * 0.081,
        w = 0.17 + 0.067 * sin(i * 4)
      beam(q(-w * 3, h), q(w * 3, h), i === 7 ? 0.023 : 0.011, ivory, 4)
    }
  }
}
export function verdunStreet(person, covered) {
  tier(1)
  for (let [x, z] of [
    [66.92, 20.6],
    [129.23, 134.69],
    [132.08, 139.74],
    [187.4, -26.64],
  ])
    bollard(x, z, 0.156)
  for (let [x, z, a, n] of [
    [62.61, 4.72, 1.12, 3],
    [65.08, 23.91, 1.065, 7],
    [143.36, 154.63, 0.93, 3],
    [163.61, 180.94, 0.93, 3],
    [173.02, 193.68, 0.93, 4],
    [203.71, 245.69, 0.93, 4],
    [118.94, 112.87, 1.04, 1],
  ])
    racks(x, z, n, a)
  for (let [x, z] of [
    [65, 21],
    [69.34, 19.64],
    [78.99, 37.49],
    [79.41, 42.66],
    [89.21, 36.03],
    [95, 32.1],
    [126.33, 5.66],
    [130.43, 10.3],
    [134.19, 1.16],
    [136.64, 6.43],
    [175.29, -23.37],
    [179.61, -21.18],
    [124.31, 130.82],
    [128, 131.31],
    [132, 128.4],
    [135, 137.27],
    [128, 141],
    [133, 145.46],
  ])
    bollard(x, z)
  // Restaurants have shallow rows on these narrow pavements.
  bistro(85.476, 46.664, 1.105, 5)
  bistro(86.603, 37.16, -0.534, 2)
  bistro(76.772, 29.07, 1.111, 3)
  bistro(81.62, 59.23, 1.068, 4)
  bistro(111.83, 16.22, -0.566, 2)
  bistro(128.29, -2.544, 0.912, 3)
  bistro(104.2, 92.2, 1.076, 2)
  cafe(52, 19.938, -0.461, 3, 1, 0xead4b1, 2.844)
  menu(82.627, 42.423, 0.147)
  menu(78.152, 33.128, -0.364)
  menu(81.98, 62, -1.57)
  menu(113.12, 17.157, -0.134)
  bench(136.536, 135.35, 0.389, 1.86)
  for (const [x, z] of [
    [125.7, 133.6],
    [133.6, 133.4],
    [139.5, 142.6],
  ]) {
    const y = g(x, z)
    lathe(
      x,
      y,
      z,
      [
        [0.364, -0.041],
        [0.38, 0.031],
        [1.187, 0.031],
        [1.193, 0.046, iron],
        [1.223, 0.046, iron],
        [1.254, -0.051, iron],
      ],
      0x897a63,
      24,
    )
    for (let j = 0; j < 24; j++) {
      const a = (j * pi) / 12
      beam(
        [x + 0.436 * cos(a), y + 0.044, z + 0.436 * sin(a)],
        [x + 1.18 * cos(a), y + 0.044, z + 1.18 * sin(a)],
        0.015,
        iron,
        4,
      )
    }
  }
  // Keep the centre open at the start of the pedestrian street and stop
  // near the narrow end of each approach instead of spawning in shop windows.
  for (const [road, groups] of [
    [
      'verdun',
      [
        [67, 18],
        [69, 24],
        [74, 32],
        [77, 39],
        [79, 42],
        [85, 52],
        [92, 64],
        [96, 74],
        [100, 82],
        [105, 92],
        [115, 107],
        [121, 122],
        [131, 136],
        [135, 144],
        [145, 161],
        [160, 180],
        [166, 192],
        [180, 203],
        [198, 225],
        [206, 243],
      ],
    ],
    [
      'vanneau',
      [
        [85, 36],
        [92, 31],
        [97, 27],
        [103, 23],
        [114, 17],
        [119, 14],
        [126, 9],
        [136, 3],
        [144, -2],
        [157, -10],
        [168, -17],
        [176, -22],
      ],
    ],
    [
      'boussairolles',
      [
        [100, -36],
        [107, -27],
        [118, -14],
        [122, -7],
        [130, 2],
        [135, 10],
        [144, 21],
        [153, 33],
        [166, 52],
        [174, 60],
      ],
    ],
    [
      'baudin',
      [
        [119, -50],
        [131, -45],
        [140, -42],
        [152, -38],
        [165, -33],
        [177, -29],
      ],
    ],
  ]) {
    for (let [i, [x, z]] of groups.entries()) {
      const a = closest(x, z, road),
        f = frame(a.x, a.z, Math.atan2(a.q.s, a.q.c))
      const d = a.q.asphalt ? (i % 2 ? 3.327 : -3.11) : 1.344 * sin(i * 1.427)
      for (let v of i % 3 === 1 ? [d, d + 0.722] : [d]) {
        const [u, w] = f.p(0, v)
        if (!covered(u, w)) person(u, w, g(u, w), true)
      }
    }
  }
  tier(0)
}
