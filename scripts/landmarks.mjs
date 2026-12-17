import { vaubanFootway } from './vauban-levels.mjs'
import { southFootway } from './pertuisanes-levels.mjs'
import { campanFootway } from './campan-levels.mjs'
import { ballonFootway } from './ballon-levels.mjs'
import { onFootway } from './bonne-nouvelle.mjs'
import { parvisHeight } from './sanctuary.mjs'
import { walkingSurface } from './terrace-levels.mjs'
import { nearBasin } from './place-water.mjs'
import { occupied } from './martyrs.mjs'
import { inTramCut } from './joffre-levels.mjs'
import { xy, chaussée } from './peyrou-levels.mjs'
import { fittings } from './platform.mjs'
import { letters } from './signs.mjs'
import { jet, thessalie, esplanade } from './water.mjs'
import {
  tau,
  pi,
  cos,
  sin,
  rand,
  hyp,
  tri,
  quad,
  box,
  g,
  frame,
  post,
  beam,
  lathe,
  tier,
  tint,
  record,
} from './mesh.mjs'
const cream = 0xf5e9d1,
  stone = 0xdecbb0,
  iron = 0x3f4042,
  blue = 0x243749,
  bronze = 0x51473e,
  shine = 0xe7b466,
  gold = 0xb28c50,
  white = 0xffffff
const sq = frame(24, -19.15, -0.687)
function panel(f, x, v, y, w, h, mat = 22, u = 0, b = 0, r = 1, t = 1) {
  const p = f.point
  quad(
    p(x - w / 2, y, v),
    p(x + w / 2, y, v),
    p(x + w / 2, y + h, v),
    p(x - w / 2, y + h, v),
    white,
    mat,
    u,
    b,
    r,
    t,
  )
}
function sign(f, x, v, y, w, h, k) {
  panel(f, x, v, y, w, h, 23, 0.005, 0.5 - (k + 1) / 16 + 0.001, 0.995, 0.5 - k / 16 - 0.001)
}
function ball(x, y, z, r, h, c) {
  lathe(
    x,
    y,
    z,
    [
      [0, -h],
      [r * 0.8, -h * 0.7],
      [r, 0],
      [r * 0.82, h * 0.64],
      [0, h],
    ],
    c,
    7,
  )
}
function fountain() {
  const x = 24,
    z = -19.15,
    y = 34.54
  const rock = 0xb6ac9e,
    metal = 0x60534a
  lathe(
    x,
    y,
    z,
    [
      [6.56, -0.4],
      [6.56, 0.37],
      [6, 0.37],
      [6, 0.57],
      [5.42, 0.57],
      [5.42, 0.77],
      [4.9, 0.77],
      [4.9, 0.98],
      [4.44, 0.98],
      [4.44, 1.34],
      [4.56, 1.4],
      [4.56, 1.51],
      [4.18, 1.51],
      [4.18, 1.34],
      [0, 1.34, 0x67aba7, 7],
    ],
    rock,
    8,
    0.14,
  )
  lathe(
    x,
    y,
    z,
    [
      [2.15, 1.32],
      [2.15, 1.75],
      [1.92, 1.88],
      [1.69, 2],
      [1.67, 2.8],
      [1.4, 3.1],
      [1.23, 3.58],
      [1.68, 3.68],
      [1.68, 3.95],
      [1.22, 4],
      [1.1, 4.18],
      [0, 4.18],
    ],
    0x968977,
    16,
  )
  for (let i = 0; i < 8; i++) {
    let a = (i * pi) / 4 + 0.14,
      at = (r, h) => [x + r * cos(a), y + h, z + r * sin(a)]
    post(...at(4.54, 0.72), 0.35, 0.68, rock)
    // Carved supports below the plinth, worn rock and crossed streams.
    const f = frame(x, z, a - pi / 2),
      q = (u, h, r) => f.point(u, y + h, r)
    for (let j = 0; j < 4; j++) {
      const r = 1.83 - j * 0.168
      for (let k = -1; k <= 1; k++) {
        let dx = 0.41 * k + 0.099 * sin(j * 7 + i)
        ball(
          ...q(dx, 1.65 + j * 0.57, r + 0.112 * cos(j + i * 4 + k)),
          0.397 + 0.11 * sin(i * 17 + j * k),
          0.407 + 0.078 * cos(i - j),
          tint(0x9c9482, 0.93 + 0.12 * sin(i + j * 2 + k)),
        )
      }
    }
    for (let j = 0; j < 6; j++) {
      const dx = 0.197 * j - 0.51
      ball(...q(dx, 3.79, 1.49), 0.164, 0.212 + 0.082 * sin(j + 5), 0xccc4b5)
    }
    if (i % 2 === 0) {
      ball(...q(0.012, 2.62, 1.95), 0.329, 0.412, 0xc3b9a5)
      ball(...q(0.05, 3.126, 1.97), 0.245, 0.281, 0xd7c8ae)
      for (let j = 0; j < 10; j++) {
        let a = (tau * j) / 10
        ball(...q(0.197 * cos(a), 3.307 + 0.06 * cos(2 * a), 1.98 + 0.165 * sin(a)), 0.091, 0.083, 0xb5a994)
      }
      for (let side of [-1, 1]) {
        let joint = q(0.38 * side, 2.516, 2.13)
        beam(q(0.211 * side, 2.884, 1.94), joint, 0.13, 0xcebea3, 8)
        beam(joint, q(0.12 * side, 2.39, 2.328), 0.111, 0xd2c4a7, 8)
        ball(...q(0.279 * side, 2.212, 2.087), 0.224, 0.277, 0xd4c8af)
        beam(q(0.27 * side, 2.19, 2.124), q(0.42 * side, 1.812, 2.191), 0.12, 0xd2c4b2)
      }
    }
    ball(...at(2.15, 2.44), 0.19, 0.18, metal)
    for (let side of [-1, 1]) {
      let prev = q(0.045 * side, 2.44, 2.21)
      for (let m = 1; m <= 14; m++) {
        const t = m / 14
        let next = q(0.045 * side - 0.88 * side * t, 2.44 + 0.87 * t - 1.98 * t * t, 2.21 + 1.35 * t)
        beam(prev, next, 0.024, 0xbfd7da)
        prev = next
      }
    }
    // Follow the actual octagon: flat run, vertical riser, next run.
    for (let j = 0; j < 4; j++) {
      const R = [4.43, 4.9, 5.42, 6.0, 6.56],
        H = [0.98, 0.77, 0.57, 0.37, 0.19]
      const e = (r, h, k) => [
        x + r * (cos(a) * (1 - k) + cos(a + pi / 4) * k),
        y + h,
        z + r * (sin(a) * (1 - k) + sin(a + pi / 4) * k),
      ]
      let r = R[j],
        s = R[j + 1],
        h = H[j] + 0.018
      const strip = (r, h, s, q) =>
        quad(e(r, h, 0.412), e(r, h, 0.588), e(s, q, 0.588), e(s, q, 0.412), 0xaeb3a9, 7)
      strip(r, h, s + 0.015, h)
      strip(s + 0.015, h, s + 0.015, H[j + 1])
    }
    for (let j = 0; j < 7; j++) ball(...at(3.62 + rand() * 0.34, 1.37), 0.065, 0.18 * rand(), 0xd4eee7)
  }
  for (let i = 0; i < 3; i++) {
    const a = (tau * i) / 3 + 0.3,
      f = frame(x + 0.626 * sin(a), z - 0.626 * cos(a), a),
      p = (u, h, v) => f.point(u, h + y, v)
    let [cx, cz] = f.p(0)
    lathe(
      cx,
      y,
      cz,
      [
        [0.46, 4.15],
        [0.37, 4.33],
        [0.249, 4.84],
        [0.31, 5.17],
        [0.35, 5.32],
        [0.24, 5.63],
        [0.284, 5.84],
        [0.363, 6.05],
        [0.31, 6.16],
        [0.148, 6.24],
        [0.126, 6.38],
      ],
      0xd2c9b4,
      12,
    )
    ball(...p(0, 6.55, -0.055), 0.216, 0.287, 0xeee1c8)
    ball(...p(0, 6.74, 0.12), 0.25, 0.2, 0xbcb299)
    // Drapery follows the hip, then folds back toward the feet.
    for (let j = 0; j < 18; j++) {
      const phase = j * 0.35
      const Q = (t, a) => {
        let angle = a + 0.65 * t,
          r = 0.334 - 0.061 * t + 0.049 * cos(a * 13 + t * 4) + 0.035 * cos(t * 7)
        return p(r * cos(angle) + 0.06 * sin(t * 4), 4.24 + t * 1.13 + 0.091 * cos(a), r * sin(angle))
      }
      for (let k = 0; k < 6; k++)
        quad(
          Q(k / 6, phase),
          Q(k / 6, phase + 0.35),
          Q((k + 1) / 6, phase + 0.35),
          Q((k + 1) / 6, phase),
          k === 5 ? 0xe0d6bf : 0xc4bba5,
        )
      ball(
        ...p(0.182 * cos(phase), 6.718 + 0.069 * sin(phase * 3), 0.192 * sin(phase) + 0.051),
        0.079,
        0.097,
        0xb6ac96,
      )
    }
    for (let side of [-1, 1]) {
      const raised = side === 1 && i !== 1
      let e = p(side * (raised ? 0.43 : 0.544), raised ? 6.59 : 5.77, -0.14)
      let w = raised ? p(0.095, 6.91, 0.016) : p(side * 0.794, 6.026, 0.27)
      let S = p(0.262 * side, 6.05, 0)
      ball(...S, 0.149, 0.155, 0xd7cdb7)
      beam(S, e, 0.12, 0xe1d5ba, 9)
      ball(...e, 0.115, 0.123, 0xe2d7bd)
      beam(e, w, 0.097, 0xddd3bf, 9)
      ball(...w, 0.097, 0.127, 0xe0d4bd)
      beam(p(side * 0.2, 4.21, 0), p(side * 0.17, 5.25, 0), 0.15, 0xcdbea1, 9)
    }
  }
}
import { opera } from './photowalls.mjs'
function roofline() {
  for (let [x, z, r, base] of [[65.7, -4.3, 4.1, 54.35]]) {
    lathe(
      x,
      base,
      z,
      [
        [r + 0.03, -0.4],
        [r + 0.07, -0.14],
        [r + 0.08, 0.18],
        [r - 0.05, 0.31],
        [r - 0.15, 1.49],
        [r + 0.02, 1.56],
        [r + 0.02, 1.79],
        [r - 0.16, 1.94],
      ],
      stone,
      32,
    )
    lathe(
      x,
      base,
      z,
      [
        [r, 1.75],
        ...Array.from({ length: 11 }, (_, i) => [
          r * cos((i * pi) / 20),
          1.82 + (r + 0.34) * sin((i * pi) / 20),
        ]),
      ],
      0x465263,
      36,
    )
    for (let i = 0; i < 12; i++) {
      let a = (i * tau) / 12,
        p = (l, h) => [x + l * cos(a), base + h, z + l * sin(a)]
      let prev = p(r - 0.05, 1.78)
      for (let j = 1; j <= 10; j++) {
        let q = p((r + 0.04) * cos((j * pi) / 20), 1.82 + (r + 0.34) * sin((j * pi) / 20))
        beam(prev, q, 0.048, 0x9f998c)
        prev = q
      }
      let w = frame(x, z, a - pi / 2)
      w.box(0, base + 0.28, r - 0.09, 0.88, 1.16, 0.31, blue)
      w.box(0, base + 1.45, r - 0.09, 1.18, 0.13, 0.46, cream)
      if (i % 2 === 0) {
        ball(...p(r - 0.16, 2.94), 0.47, 0.6, 0xc7af7d)
        ball(...p(r + 0.08, 2.94), 0.35, 0.4, 0x28323d)
      }
    }
    lathe(
      x,
      base + 1.76 + r,
      z,
      [
        [0.84, -0.4],
        [0.64, 0.28],
        [0.41, 0.55],
        [0.34, 1.21],
        [0.17, 1.63],
        [0.055, 4.64],
      ],
      iron,
    )
    ball(x, base + r + 3.6, z, 0.2, 0.28, shine)
  }
}
const jackets = [
  0x27384a, 0x773e37, 0xede7ce, 0xb78856, 0xb14c38, 0x347282, 0x485748, 0x2c2828, 0x495466, 0xe1b682,
  0x7f8689, 0xcc9f72,
]
const choose = (arr) => arr[Math.floor(rand() * arr.length)]
const crowd = []
import { onRamp } from './hugo.mjs'
export function person(x, z, level, detailed = false) {
  if (onRamp(x, z)) return
  if (level === undefined) {
    if (x > 227 && x < 400 && z > -165 && z < -102 && (x > 330 || z > -116 - 0.15 * (286 - x))) {
      const foot = ballonFootway(x, z)
      if (foot) [x, level, z] = foot
    }
    const ramp = vaubanFootway(x, z)
    if (ramp) [x, level, z] = ramp
    const south = southFootway(x, z)
    if (south) [x, level, z] = south
    const campan = campanFootway(x, z)
    if (campan) [x, level, z] = campan
    const footway = onFootway(x, z)
    if (footway) [x, level, z] = footway
  }
  // Keep the Pagézy crowd on the corner pavement by the crossing.
  if (hyp(x + 9.8, z - 399.9) < 5.7) {
    z = 387.9 + (z - 399.9) * 0.82
    x = -9.8 + (399.9 - z) * 0.366 + 3.334
    level = g(x, z)
  }
  if (x > -280 && x < -257 && z > -27 && z < -19) level = parvisHeight(x, z, level ?? g(x, z))
  if (x > -478 && x < -258 && Math.abs(z + 282 - 0.092 * (x + 252) - 0.34) < 3.31) return
  if (occupied(x, z) || nearBasin(x, z)) return
  const near = detailed || hyp(x - 24, z + 19) < 187 || (x > 307 && x < 1060 && z > -85 && z < 87)
  if (near) {
    if (crowd.some(([a, b]) => (a - x) ** 2 + (b - z) ** 2 < 0.49)) return
    crowd.push([x, z])
  }

  const a = rand() * tau,
    s = 0.84 + 0.23 * rand(),
    y = level ?? walkingSurface(x, z, g(x, z)),
    p = (u, h, v) => f.point(u * s, y + h * s, v * s)
  const f = frame(x, z, a),
    shirt = choose(jackets),
    skin = choose([0xd7956e, 0xb57b55, 0x8f5943, 0x704a3d, 0xdba586]),
    pants = choose([0x31343f, 0x383439, 0x3b475d, 0x545e73, 0xb9a086])
  const stride = 0.276 * rand()
  if (near) {
    const hair = choose([0x39261c, 0x211a19, 0xb88651, 0x634536, 0x89847a])
    const profile = (path, c) => {
      for (let j = 0; j < 8; j++) {
        const v = ([w, h, d, offset = 0], a) => p(w * cos((a * pi) / 4), h, offset + d * sin((a * pi) / 4))
        for (let i = 1; i < path.length; i++) {
          const a = path[i - 1],
            b = path[i]
          quad(v(a, j), v(a, j + 1), v(b, j + 1), v(b, j), b[4] ?? c)
        }
      }
    }
    const coat = rand() < 0.23
    for (let i of [-1, 1]) {
      const knee = p(i * 0.094, 0.46, i * stride * 0.55 + 0.043)
      beam(p(i * 0.092, 0.87, 0), knee, 0.095 * s, pants, 6)
      beam(knee, p(i * 0.11, 0.081, i * stride), 0.069 * s, pants, 6)
      beam(
        p(i * 0.104, 0.068, i * stride - 0.026),
        p(i * 0.106, 0.063, i * stride + 0.152),
        0.067 * s,
        0x2b2727,
        5,
      )
      const elbow = p(i * 0.24, 1.09, -i * stride * 0.53 - 0.026)
      beam(p(i * 0.185, 1.34, 0), elbow, 0.071 * s, shirt, 6)
      const hand = p(i * 0.216, 0.865, -i * stride * 0.83 + 0.085)
      beam(elbow, hand, 0.057 * s, coat ? shirt : skin, 6)
      post(...hand, 0.054 * s, 0.082 * s, skin, 6)
    }
    profile(
      [
        [coat ? 0.276 : 0.215, coat ? 0.59 : 0.8, 0.143],
        [0.178, 1.07, 0.126],
        [0.228, 1.328, 0.146],
        [0.192, 1.399, 0.119],
        [0.082, 1.43, 0.095],
        [0.074, 1.5, 0.079, 0, skin],
      ],
      shirt,
    )
    profile(
      [
        [0.059, 1.468, 0.09, 0.045],
        [0.105, 1.539, 0.115, 0.023],
        [0.115, 1.642, 0.134, 0.012],
        [0.106, 1.71, 0.12, 0, hair],
        [0.053, 1.744, 0.063, 0, hair],
        [0, 1.749, 0, 0, hair],
      ],
      skin,
    )
    beam(p(0, 1.641, -0.053), p(0, coat ? 1.428 : 1.568, -0.082), 0.098 * s, hair, 7)
    return
  }

  for (let i of [-1, 1]) {
    beam(p(i * 0.11, 0.84, 0), p(i * 0.131, 0.08, i * stride), 0.084 * s, pants, 4)
    beam(p(i * 0.11, 0.08, i * stride - 0.07), p(i * 0.11, 0.08, i * stride + 0.135), 0.077, 0x342f2a, 4)
    beam(p(i * 0.19, 1.37, 0), p(i * 0.236, 0.95, -i * stride * 0.6), 0.076, shirt, 4)
    beam(p(i * 0.236, 0.95, -i * stride * 0.6), p(i * 0.22, 0.79, -i * stride * 0.7 + 0.06), 0.057, skin, 4)
  }
  post(x, y + 0.76 * s, z, 0.204 * s, 0.65 * s, shirt, 6, 0.246 * s)
  post(x, y + 1.415 * s, z, 0.116, 0.234 * s, skin, 6, 0.138)
  post(x, y + 1.61 * s, z, 0.14, 0.107 * s, choose([0x322620, 0x604631, 0x827061, 0xbe945d]), 6, 0.084)
}
function terrace(u, v, w) {
  const [x, z] = sq.p(u, v),
    y = g(x, z)
  const p = (a, h, b) => sq.point(u + a, y + h, v + b)
  post(x, y, z, 0.052, 3.36, iron)
  const center = p(0, 3.64, 0)
  for (let i = 0; i < 4; i++) {
    const corner = (t) => p(cos(t) * w * 0.69, 2.78, sin(t) * w * 0.69)
    let a = corner((i * pi) / 2 + pi / 4),
      b = corner(((i + 1) * pi) / 2 + pi / 4)
    tri(
      a,
      b,
      center,
      (u > 14 && u < 24) || v > 20 ? (i % 2 ? 0x394148 : 0x4c5254) : i % 2 === 0 ? 0xfff5dc : 0xeee2cd,
    )
    quad(a, b, [b[0], b[1] - 0.15, b[2]], [a[0], a[1] - 0.15, a[2]], stone)
    beam(center, a, 0.023, cream)
  }
  tier(2)
  for (let i of [-1, 1])
    for (let j of [-1, 1]) {
      let [cx, cz] = sq.p(u + i * 1.15, v + j * 1.16)
      post(cx, y, cz, 0.064, 0.77, iron, 5)
      post(cx, y + 0.77, cz, 0.428, 0.072, cream, 9)
      for (let a of [-1, 1]) {
        sq.box(u + i * 1.15, y + 0.4, v + j * 1.16 + a * 0.69, 0.46, 0.068, 0.45, 0x704834)
        for (let k of [-1, 1])
          for (let m of [-1, 1])
            sq.box(
              u + i * 1.15 + k * 0.18,
              y - 0.04,
              v + j * 1.16 + a * 0.69 + m * 0.18,
              0.052,
              0.47,
              0.052,
              0x56463a,
            )
        sq.box(
          u + i * 1.15,
          y + 0.19,
          v + j * 1.16 + a * 0.9,
          0.46,
          0.74,
          0.12,
          choose([0x9a5140, 0x74503a, 0xbd8e64]),
        )
        if (rand() < 0.55) {
          const [px, pz] = sq.p(u + i * 1.15, v + j * 1.16 + a * 0.643)
          lathe(
            px,
            y,
            pz,
            [
              [0.17, 0.461],
              [0.19, 0.9],
              [0.1, 1.037],
              [0.065, 1.11, 0xb48561],
              [0.123, 1.19, 0xbc8463],
              [0.124, 1.26, 0x533b2b],
              [0, 1.343, 0x533b2b],
            ],
            choose(jackets),
            7,
          )
          for (let t of [-1, 1])
            sq.box(u + i * 1.15 + t * 0.1, y, v + j * 1.16 + a * 0.4, 0.12, 0.51, 0.13, 0x383433)
        }
      }
    }
  tier(0)
}
function tramway() {
  const f = frame(56.26, -16.2, -0.725),
    b = f.box,
    p = f.point
  // Tangent to the south-east track at the platform centre.
  const y = g(56, -16)
  for (let i = -3; i <= 3; i++) {
    const u = i * 5.67
    b(u, y + 0.18, 0, 5.56, 3.03, 2.38, 0x1256a0)
    b(u, y + 3.2, 0, 5.51, 0.21, 2.24, 0xd4d4c5)
    b(u, y + 3.38, 0, 3.81, 0.27, 1.57, 0x8a8d86)
    if (i < 3) {
      b(u + 2.84, y + 0.23, 0, 0.29, 2.94, 2.23, 0x414345)
      for (let j = -1; j <= 1; j++) b(u + 2.84 + j * 0.095, y + 0.312, 0, 0.05, 2.701, 2.354, 0x777978)
    }
    for (let h = 0; h < 9; h++) b(u + (h - 4) * 0.349, y + 3.621, 0, 0.217, 0.044, 1.31, 0x687177)
    for (let j of [-1, 1]) {
      b(u, y + 0.26, j * 1.213, 5.465, 0.09, 0.042, 0x4778a8)
      b(u, y + 2.956, j * 1.197, 5.51, 0.036, 0.067, 0xb7b3a7)
      b(u, y + 1.158, j * 1.193, 5.492, 0.059, 0.079, 0x5e7692)
    }
    for (let s of [-1, 1]) {
      b(u, y + 1.22, s * 1.19, 5.49, 1.46, 0.06, 0x112839)
      for (let k = -2; k <= 2; k++) b(u + k * 1.08, y + 1.29, s * 1.235, 0.96, 1.28, 0.032, 0x334957, 9)
      if (Math.abs(i) % 2 === 1) {
        b(u, y + 0.25, s * 1.235, 1.56, 2.47, 0.06, 0x1a2935)
        for (let a of [-1, 1]) b(u + 0.376 * a, y + 0.5, s * 1.27, 0.605, 1.99, 0.03, 0x405664, 9)
      }
      for (let j = 0; j < 3; j++) {
        let a = u - 2.17 + j * 1.73
        for (let t of [-1, 1])
          tri(
            p(a, y + 0.66, s * 1.26),
            p(a + t * 0.54, y + 1.09, s * 1.26),
            p(a + t * 0.16, y + 0.865, s * 1.26),
            0xf9f6e6,
          )
      }
      if (i === 3 * s) {
        const arc = (angle, h, depth) => p(u + s * (2.78 + depth * cos(angle)), y + h, 1.167 * sin(angle))
        const sections = [
          [0.17, 0.47],
          [0.67, 1.15],
          [1.01, 1.21],
          [2.59, 0.71],
          [2.91, 0.49],
          [3.17, 0.13],
        ]
        for (let j = 1; j < sections.length; j++)
          for (let l = -8; l < 8; l++) {
            const a = (l * pi) / 16,
              r = a + pi / 16
            const panel = (a, k) => arc(a, ...sections[k])
            quad(
              panel(a, j - 1),
              panel(r, j - 1),
              panel(r, j),
              panel(a, j),
              [0, 0x114382, 0x1458a0, 0x152e47, 0x0c2035, 0x164d98][j],
              j === 3 ? 9 : 0,
            )
          }
        for (let t of [-1, 1]) ball(...arc(t * 0.75, 0.88, 1.25), 0.129, 0.08, 0xffedb1)
        const head = frame(...f.p(u + s * 3.49, 0), -0.725 - (s * pi) / 2)
        head.box(0, y + 2.595, 0, 1.28, 0.321, 0.067, 0x101922)
        letters(head, 0, y + 2.632, 0.055, 1.132, 0.234, 13, 0xffbd43)
        for (let t of [-1, 1]) {
          beam(arc(t * 0.346, 1.15, 1.207), arc(t * 0.61, 2.296, 0.852), 0.027, iron)
          beam(arc(t * 0.52, 1.46, 1.127), arc(t * 0.745, 2.452, 0.81), 0.027, iron)
          beam(arc(t * 1.42, 2.493, 0.813), p(u + 2.88 * s, y + 2.27, t * 1.421), 0.037, iron)
          b(u + 2.88 * s, y + 2.03, t * 1.421, 0.096, 0.34, 0.207, iron)
          b(u + 2.48 * s, y + 2.85, t * 1.16, 0.354, 0.13, 0.113, 0x1c355a)
        }
        b(u + s * 2.77, y + 0.37, 0, 0.17, 2.57, 2.18, 0x183b68)
        b(u + s * 2.89, y + 1.05, 0, 0.13, 1.78, 2.1, 0x172e42)
        for (let t of [-1, 1]) b(u + s * 2.93, y + 0.76, 0.83 * t, 0.12, 0.17, 0.32, cream, 24)
      }
    }
  }
  for (let s of [-1, 1]) {
    beam(p(0, y + 3.64, s * 0.49), p(1.9, y + 4.4, s * 0.49), 0.055, iron)
    beam(p(1.9, y + 4.4, s * 0.49), p(0, y + 5.82, s * 0.49), 0.055, iron)
    for (let i = 0; i < 2; i++) {
      let v = s === 1 ? 3.18 : -7.23,
        u = -6 + i * 17
      b(u, y - 0.35, v, 16.4, 0.68, 2.93, stone)
      b(u, y + 3.56, v, 15.8, 0.18, 2.63, 0xe0dfd9)
      b(u, y + 3.72, v, 14.7, 0.08, 2.26, 0xb8c7c7)
      for (let j = -3; j <= 3; j++) b(u + j * 2.48, y + 0.24, v + s * 0.83, 0.09, 3.38, 0.1, iron)
      fittings(f, u, v, y, s, 15.8, true)
      const name = frame(...f.p(u, v - 1.18 * s), -0.725 + (s > 0 ? pi : 0))
      name.box(0, y + 2.992, 0, 5.85, 0.55, 0.085, iron)
      sign(name, 0, 0.06, y + 3.012, 5.76, 0.498, 0)
      const reverse = frame(...f.p(u, v + 0.983 * s), -0.725 + (s < 0 ? pi : 0))
      reverse.box(0, y + 2.99, 0, 5.85, 0.55, 0.084, iron)
      sign(reverse, 0, 0.06, y + 3.012, 5.76, 0.498, 0)
      for (let j = -5; j <= 5; j++) {
        person(...f.p(u + j * 1.28 + 0.26 * sin(j * 19 + s), v - s * (0.542 + 0.296 * cos(j * 8))), y + 0.347)
      }
      tier(0)
    }
  }
  for (let dist of [-4.07, 0]) beam(p(-41, y + 5.84, dist), p(32, y + 5.84, dist), 0.021, iron)
  for (let u of [-21.17, 23.42]) {
    for (let v of [-9.34, 5.24]) post(...p(u, y - 0.24, v), 0.09, 6.97, iron, 10, 0.069)
    beam(p(u, y + 6.49, -9.34), p(u, y + 6.49, 5.24), 0.024, iron)
    for (let v of [0, -4.07]) beam(p(u, y + 6.49, v), p(u, y + 5.84, v), 0.019, iron)
  }
}
function carousel() {
  const x = 42,
    z = 17.4,
    y = g(x, z)
  post(x, y - 0.25, z, 5.55, 0.65, bronze, 32)
  post(x, y, z, 2.6, 4.15, 0xa67546, 16)
  for (let i = 0; i < 24; i++) {
    const a = (tau * i) / 24,
      p = (t, r, h) => [x + cos(t) * r, y + h, z + sin(t) * r],
      d = a + pi / 12
    tri(p(a, 5.83, 4.85), p(d, 5.83, 4.85), p(a, 0, 7.48), i % 2 ? 0x987d64 : 0xfff1d1)
    quad(p(a, 5.83, 4.33), p(d, 5.83, 4.33), p(d, 5.83, 4.85), p(a, 5.83, 4.85), 0x923d35)
    post(...p(a, 4.75, 0.35), 0.068, 4.25, shine, 6)
    ball(...p(a, 5.85, 4.55), 0.13, 0.13, 0xffdda2)
    if (i % 2) ball(...p(a, 4.64, 1.54), 0.5, 0.29, white)
  }
  post(x, y + 7.34, z, 0.09, 1.4, shine)
  tri([x, y + 8.64, z], [x, y + 8.05, z], [x + 1.1, y + 8.55, z], 0xab372b)
}
function square() {
  fountain()
  record('B140050')
  opera()
  record()
  roofline()
  tramway()
  carousel()
  for (let i = 0; i < 12; i++) terrace(4.8 + i * 4.54, -17.8, 4.47)
  for (let i = 0; i < 6; i++) terrace(27.8 + i * 4.21, 29.29 - i * 0.47, 4.19)
  for (let i = 0; i < 7; i++) terrace(-40 + i * 4.35, -17.85, 4.35)

  for (let u of [-21, 4, 30, 55, 80, 104]) {
    const [x, z] = sq.p(u, 12.65),
      y = g(x, z)
    post(x, y - 0.16, z, 0.198, 13.45, iron, 10, 0.13)
    for (let i = 0; i < 6; i++) {
      sq.box(u, y + 9.49 + i * 0.62, 12.43, 0.355, 0.31, 0.32, iron)
      sq.box(u, y + 9.46 + i * 0.62, 12.23, 0.29, 0.17, 0.11, cream, 24)
    }
  }
  for (let u of [66, 102]) {
    const [x, z] = sq.p(u, 10.63),
      y = g(x, z)
    sq.box(u, y - 0.31, 10.63, 24, 0.82, 2.55, 0xc7b699)
    sq.box(u, y + 0.5, 10.63, 24.25, 0.15, 2.7, cream)
    sq.box(u, y + 0.07, 9.127, 24.3, 0.42, 0.79, 0xbeb196)
    for (let j = 0; j < 12; j++) {
      sq.box(u - 11 + j * 2, y + 0.471, 9.062, 1.98, 0.088, 0.856, cream)
      for (let k = 0; k < 28; k++) {
        let a = u - 12 + j * 2 + k / 14,
          v = 9.81 + 0.33 * cos(k * 4.6),
          h = y + 1.15 + 0.349 * sin(k * 13 + j)
        beam(sq.point(a, y + 0.627, v), sq.point(a + 0.127, h, v - 0.134), 0.021, 0x627142, 3)
        beam(
          sq.point(a + 0.127, h, v - 0.134),
          sq.point(a + 0.163, h + 0.15, v - 0.182),
          0.03,
          k % 3 ? 0xb7ab8b : 0x9585a1,
          4,
        )
      }
    }
    for (let i = -22; i < 23; i++)
      ball(
        ...sq.point(u + i * 0.51, y + 0.76, 10.56),
        0.59,
        0.38 + 0.46 * rand(),
        choose([0x637746, 0x707847, 0x879253]),
      )
  }
  tier(1)
  for (let i = 0; i < 219; i++) {
    const u = -42 + rand() * 146,
      v = rand() * 26 - 13
    if (hyp(u, v) < 7 || (u > 51 && v > 8.8)) continue
    person(...sq.p(u, v))
    if (rand() < 0.37) person(...sq.p(u + 0.75, v + 0.26))
  }
  tier(0)
}
export function landmarks() {
  square()
  cathedral()
  antigone()
}

function cathedral() {
  record('B139045')
  const f = frame(-409.14, -512.55, -0.256)
  for (let s of [-1, 1]) {
    let u = s * 13.06
    for (let y of [35.5, 47, 59.5, 72.7, 75.5]) f.box(u, y, 1.05, 10.55, 0.39, 1.18, stone)
    for (let dx of [-4.55, 4.55]) {
      f.box(u + dx, 31, 1.24, 0.7, 44.79, 0.91, stone)
      f.box(u + dx, 75.4, 1.37, 0.92, 0.72, 1.04, cream)
    }
    panel(f, u, 1.47, 62.1, 7.22, 9, 26)
    panel(f, u, 1.48, 48.2, 4.27, 9, 27)
    for (let i = 0; i <= 10; i++) f.box(u - 4.85 + i * 0.97, 75.87, 1.22, 0.54, 0.94, 0.84, stone)
    let [x, z] = s > 0 ? [-400.08, -503.53] : [-412.54, -500.18]
    for (let y of [31.5, 33.3, 48.4, 51.6]) post(x, y, z, 2.59, 0.34, stone, 22)
    lathe(
      x,
      51.9,
      z,
      [
        [2.59, 0],
        [2.57, 0.16],
        [0.06, 9.6],
      ],
      stone,
      24,
    )
  }
  panel(f, 0, 0.38, 31.65, 10.5, 14.4, 27)
  panel(f, 0, 0.45, 50.18, 7, 7.55, 27)
  for (let i = 0; i < 6; i++) f.box(0, 31.01 + i * 0.135, 3.3, 15, 0.17, 10 - i * 1.11, stone)
  const side = frame(-398.86, -528.41, -1.827)
  for (let i = 0; i < 4; i++) {
    panel(side, 3.65 + i * 6.4, 1.13, 35.67, 4.95, 16.9, 27)
    side.box(i * 6.45, 30, 0.87, 1, 22, 1.21, stone)
  }
  record('B145689')
  const a = frame(-392.6, -211.52, -0.694)
  for (let i = 0; i < 4; i++) {
    let r = frame(-392.6, -211.52, -0.694 + (pi / 2) * i)
    panel(r, 0, 4.95, 69.22, 7.91, 11.52, 26)
    for (let v of [-4.42, 4.42]) r.box(v, 51, 4.55, 0.71, 32, 0.95, stone)
    for (let y of [66.08, 68.49, 81.62, 82.68]) r.box(0, y, 4.67, 10.35, 0.33, 0.84, cream)
  }
  panel(a, 0, -4.99, 47.25, 7.2, 15.2, 27)
  post(-392.49, 111.88, -211.36, 0.08, 2.23, iron, 6)
  box(-392.49, 113, -211.36, 1.2, 0.09, 0.08, iron, -0.694)
}
function antigone() {
  record()
  const x = 681.6,
    z = 2.55,
    y = g(x, z)
  esplanade()
  for (let i = -2; i <= 2; i++)
    for (let j = -2; j <= 2; j++) {
      jet(
        ...frame(x, z, 0.084).p(i * 2.46, j * 2.46),
        1.1 + rand() * 1.32 + 4.26 * (1 - Math.max(Math.abs(i), Math.abs(j)) * 0.438),
      )
    }
  const X = 996.3,
    Z = 28.2
  thessalie()
  for (let i = 0; i < 70; i++) {
    let a = rand() * tau,
      r = 10.1 + rand() * 6
    person(X + cos(a) * r, Z + sin(a) * r)
    person(x + cos(a) * r, z + sin(a) * r)
  }
  for (let i = 0; i < 185; i++) {
    const f = frame(129.22, -146, 0.151)
    const v = -2.41 - 202.5 * rand(),
      u = (i % 2 ? 1 : -1) * (1.36 + 6.1 * rand())
    person(...f.p(u, v))
  }
  for (let j = 0; j < 128; j++) person(746 + j * 1.36, -1 + 0.082 * j * 1.36 + rand() * 6)
  for (const [u, v, n] of [
    [146, -146, 40],
    [150, -309, 67],
    [-126, -186, 18],
    [-283, -20, 17],
    [-560, -309, 16],
    [-350, -425, 15],
  ]) {
    for (let i = 0; i < n; i++) {
      if (u === -560) {
        const s = 5 + 15 * rand(),
          v = (i % 2 ? 1 : -1) * (5.2 + 4.67 * rand())
        person(...xy(s, v), chaussée(s) + 0.081)
      } else person(u + rand() * 14 - 7, v + rand() * n - 4)
    }
  }
}

export function streetDetails(roads, covered) {
  tier(2)
  for (const [name, x, z] of roads) {
    if (z > 50 && z < 365 && Math.abs(x - 5.43 - 0.28072 * z) < 11) continue
    if (hyp(x - 21, z + 16) < 124) continue
    const n = name.startsWith('Place ') ? 28 : 5
    for (let j = 0; j < n; j++) {
      let a = x + (rand() - 0.5) * (n + 5),
        b = z + (rand() - 0.5) * (n + 5)
      // The public squares have also been furnished with solid objects.
      const dx = a + 360.56,
        dz = b + 414.8
      const park =
        Math.abs(dx * 0.872 + dz * 0.489) < 10.3 &&
        dz * 0.872 - dx * 0.489 > 3 &&
        dz * 0.872 - dx * 0.489 < 29
      if (
        (a < -520 && b < -235 && b > -410) ||
        inTramCut(a, b) ||
        park ||
        nearBasin(a, b) ||
        hyp(a + 208, b + 277) < 12.7 ||
        hyp(a + 118, b + 185) < 13.2
      )
        continue
      if (!covered(a, b) && !covered(a + 0.5, b + 0.5)) person(a, b)
    }
  }
  tier(0)
}
