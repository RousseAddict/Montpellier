import {
  frame,
  post,
  box,
  lathe,
  beam,
  quad,
  tri,
  polygon,
  tier,
  g,
  pi,
  tau,
  cos,
  sin,
  tint,
} from './mesh.mjs'
import { elevation, course, windowBay, panelDoor } from './dressed-stone.mjs'
import { segment } from './ecusson-fronts.mjs'
import { wall, tones } from './republique.mjs'
import { glass } from './heritage.mjs'
const ashlar = 0xdeceb1,
  cream = 0xf0e0bf,
  ochre = 0xbda686,
  iron = 0x3e5c50,
  verdigris = 0x789885,
  shadow = 0x28352d
const sides = [-1, 1]
export function arch(f, u, y, v, r, dy, d, col, n = 18) {
  const p = (i, s, l) => f.point(u + (r + s) * cos((i * pi) / n), y + (r + s) * sin((i * pi) / n), v + l)
  for (let i = 0; i < n; i++) {
    quad(p(i, 0, d), p(i + 1, 0, d), p(i + 1, dy, d), p(i, dy, d), i % 3 ? col : tint(col, 0.953))
    quad(p(i, 0, 0), p(i + 1, 0, 0), p(i + 1, 0, d), p(i, 0, d), tint(col, 0.817))
    quad(p(i, dy, 0), p(i + 1, dy, 0), p(i + 1, dy, d), p(i, dy, d), col)
  }
}
// Thirteen repeated bays with set-back mint doors, crossed glazing bars,
// radial fanlights and medallions on the piers. The survey retains the
// single-pitch zinc cover and parapet above the classical façade.
function orangery(faces) {
  const f = elevation([-620.33, -577.68], [-580.19, -588.71]),
    b = f.box
  for (let [k, paths] of faces) {
    if (k === 'W') wall(segment(paths[0], -590, -545), paths, tones.ivoire)
    if (k === 'R') polygon(paths, ([x, , z]) => [x, z], 0xafa99a, 250)
  }
  const floor = 33.26,
    head = 36.95,
    pitch = (f.w - 1.66) / 13,
    r = 1.114
  b(0, 32.11, 0.281, f.w + 0.038, 1.147, 0.636, ochre)
  b(0, floor - 0.09, 0.44, f.w + 0.18, 0.12, 0.961, cream)
  b(0, 32.17, 0.896, f.w + 0.21, 0.703, 0.46, ochre)
  for (let i = 0; i < 3; i++)
    b(0, floor - 0.42 + 0.129 * i, 0.89 - 0.16 * i, f.w + 0.22, 0.135, 0.461, ashlar)
  tier(1)
  b(0, 39.18, 0.104, f.w, 0.34, 0.255, ashlar)
  course(f, 39.53, f.w + 0.06, 0, 0.034, true)
  b(0, 40.138, 0.08, f.w + 0.28, 0.184, 0.404, cream)
  for (let i = 0; i < 13; i++) {
    const u = (i - 6) * pitch
    b(u, floor, 0.051, r * 2.14, head - floor, 0.084, shadow)
    const p = (a) => f.point(u + r * cos(a), head + r * sin(a), 0.102)
    for (let j = 0; j < 18; j++)
      tri(f.point(u, head - 0.015, 0.104), p((j * pi) / 18), p(((j + 1) * pi) / 18), 0x4a635d, 183)
    f.glassMaterial = 183
    glass(f, u, floor + 0.613, 0.118, r * 2 - 0.11, head - floor - 0.645, 2, 2, 0x425e59)
    b(u, floor, 0.147, r * 2, 0.711, 0.125, verdigris)
    for (let s of sides) {
      b(u + s * 0.549, floor + 0.095, 0.218, 0.938, 0.497, 0.036, 0x648573)
      b(u + s * (r + 0.162), floor, 0.14, 0.369, head - floor, 0.296, ashlar)
      b(u + s * (r + 0.162), floor, 0.244, 0.468, 0.437, 0.391, ochre)
      b(u + s * (r + 0.162), head - 0.146, 0.193, 0.551, 0.164, 0.488, cream)
    }
    for (let t of [-r, 0, r]) b(u + t, floor, 0.211, 0.078, head - floor, 0.119, verdigris)
    b(u, head - 0.084, 0.208, 2 * r, 0.109, 0.12, verdigris)
    arch(f, u, head, 0.047, r, 0.247, 0.27, ashlar, 19)
    arch(f, u, head, 0.302, r + 0.176, 0.109, 0.138, cream, 19)
    tier(2)
    for (let j = 1; j < 8; j++)
      beam(
        f.point(u, head, 0.184),
        f.point(u + r * cos((pi * j) / 8), head + r * sin((pi * j) / 8), 0.184),
        0.024,
        verdigris,
        5,
      )
    for (let k = 0; k < 3; k++)
      for (let s of sides)
        for (let dir of sides) {
          let y = floor + 0.722 + k * 0.956
          beam(
            f.point(u + 0.535 * s - 0.513 * dir, y, 0.183),
            f.point(u + 0.535 * s + 0.513 * dir, y + 0.96, 0.183),
            0.022,
            verdigris,
            4,
          )
        }
    tier(1)
  }
  for (let j = 0; j <= 13; j++) {
    const u = pitch * (j - 6.5)
    b(u, floor, 0.069, 0.27, 5.869, 0.172, cream)
    for (let i = 0; i < 13; i++) b(u, floor + i * 0.413, 0.164, 0.287, 0.389, 0.103, ashlar)
    arch(f, u, 38.232, 0.113, 0.268, 0.082, 0.241, cream)
    const a = f.point(u, 38.232, 0.23)
    for (let i = 0; i < 22; i++) {
      const pin = j * 0.34 + (i * tau) / 22
      const q = f.point(u + 0.263 * cos(pin), 38.232 + 0.263 * sin(pin), 0.24)
      const t = f.point(u + 0.263 * cos(pin + tau / 22), 38.232 + 0.263 * sin(pin + tau / 22), 0.24)
      tri(a, q, t, ochre)
      if (i % 2 === 0) beam(f.point(u, 38.232, 0.341), q, 0.023, cream, 4)
    }
  }
  for (let s of sides)
    for (let i = 0; i < 15; i++) b(s * (f.w / 2 - 0.36), floor + i * 0.411, 0.151, 0.749, 0.39, 0.328, ashlar)
  for (let i = -17; i <= 17; i++)
    beam(f.point(i * 1.15, 41.39, -0.55), f.point(i * 1.15, 39.357, -6.94), 0.031, 0x91897c)
  tier(0)
}
function cactus(f, u, v, y, h) {
  const [x, z] = f.p(u, v),
    r = 0.152 + 0.032 * h
  lathe(
    x,
    y,
    z,
    [
      [r, 0],
      [r * 1.26, 0.373],
      [r, 0.44],
      [0, 0.44],
    ],
    0xa15d3b,
    10,
  )
  post(x, y + 0.427, z, r * 0.76, h, 0x45825a, 9, r * 0.58)
  for (let j = 0; j < 6; j++) {
    const a = (j * pi) / 3
    beam(
      f.point(u + r * 0.775 * cos(a), y + 0.443, v + r * 0.775 * sin(a)),
      f.point(u + r * 0.56 * cos(a), y + 0.41 + h, v + r * 0.56 * sin(a)),
      0.015,
      0x89a56b,
      4,
    )
  }
  for (let s of sides) {
    const h1 = y + 0.41 + h * (s > 0 ? 0.43 : 0.27)
    beam(f.point(u, h1, v), f.point(u + 0.346 * s, h1 + 0.193, v), 0.095, 0x548052, 6)
    post(...f.point(u + 0.346 * s, h1 + 0.185, v), 0.098, 0.34 * h, 0x50865d, 8, 0.076)
  }
}
// Martins: wall plate and ventilating ridge, then the measured convex
// cross section. Glass is drawn in the transparent pass after the plants.
function martins() {
  const f = elevation([-705.94, -728.85], [-657.79, -729.72]),
    b = f.box,
    W = f.w / 2,
    y = 30.96
  const profile = [
    [0, 31.79],
    [-0.13, 33.1],
    [-0.442, 34.31],
    [-1, 35.44],
    [-1.752, 36.44],
    [-2.462, 37.08],
    [-3.84, 38.32],
    [-5.42, 39.08],
    [-7.03, 39.69],
  ]
  b(0, 29.89, -7.061, f.w + 0.427, 9.778, 0.538, ashlar)
  b(0, 39.614, -7.061, f.w + 0.591, 0.244, 0.68, cream)
  b(0, y - 0.341, -3.5, f.w + 0.08, 0.351, 7.042, 0xbeb294)
  b(0, 30.132, -0.09, f.w, 0.728 + 1.003, 0.456, ochre)
  b(0, 31.691, -0.09, f.w + 0.113, 0.159, 0.553, cream)
  b(0.51, 29.91, -10.349, 22.21, 2.58, 6.47, 0xbaa58a)
  const p = (u, j, v = 0) => f.point(u, profile[j][1], profile[j][0] + v)
  quad(
    f.point(-10.6, 35.36, -7.2),
    f.point(11.62, 35.36, -7.2),
    f.point(11.62, 32.35, -13.53),
    f.point(-10.6, 32.35, -13.53),
    0x916957,
    207,
  )
  for (let s of sides) {
    const end = s < 0 ? -10.59 : 11.607
    tri(f.point(end, 35.36, -7.2), f.point(end, 32.44, -7.2), f.point(end, 32.44, -13.53), ashlar)
    b(s * W, 30.112, -7, 0.761, 9.717, 0.873, ashlar)
    b(s * W, 39.747, -7, 0.853, 0.24, 1.087, cream)
    b(s * (W + 0.729), 30.269, -3.58, 1.597, 0.713, 7.514, ashlar)
    b(s * W, 30.152, -5.392, 0.36, 0.94, 2.96, ochre)
    for (let i = 0; i < profile.length - 1; i++) {
      tier(3)
      quad(
        p(s * W, i),
        p(s * W, i + 1),
        f.point(s * W, y, profile[i + 1][0]),
        f.point(s * W, y, profile[i][0]),
        0x83a897,
        230,
      )
      tier(1)
      beam(p(s * W, i), p(s * W, i + 1), 0.104, iron, 7)
      beam(p(s * W, i + 1), f.point(s * W, y, profile[i + 1][0]), 0.048, verdigris)
    }
    for (let j = 0; j < 6; j++) {
      let at = 2 + j,
        w = 7.02 + profile[at][0]
      b(s * W, profile[at][1], -7.02 + w / 2, 0.098, 0.069, w, iron)
    }
    b(s * W, 33.573, -3.54, 0.111, 0.119, 6.794, iron)
    for (let d of [-5.36, -3.84]) b(s * W, y, d, 0.148, 2.673, 0.146, iron)
  }
  for (let j = 0; j < profile.length - 1; j++) {
    beam(p(-W, j, 0.033), p(W, j, 0.033), j === 5 ? 0.109 : 0.061, iron)
    tier(3)
    quad(p(-W, j), p(W, j), p(W, j + 1), p(-W, j + 1), 0x6b967d, 230, 0, 0, 49, 1)
    tier(1)
  }
  for (let i = 0; i <= 56; i++) {
    const u = W * (i / 28 - 1),
      main = i % 4 === 0
    for (let j = 0; j < profile.length - 1; j++)
      beam(p(u, j, 0.028), p(u, j + 1, 0.028), main ? 0.077 : 0.028, main ? iron : verdigris, 5)
    if (main) {
      b(u, 30.926, -5.478, 0.117, 8.459, 0.134, iron)
      beam(f.point(u, 37.58, -5.48), f.point(u, 35.67, -1.49), 0.06, iron)
      b(u, 39.045, -4.431, 0.097, 0.096, 2.28, iron)
      b(u, 39.89, -7.03, 0.076, 0.865, 0.071, iron)
    }
  }
  for (let [h, d] of [
    [40.637, -7.03],
    [40.182, -7.03],
    [39.152, -3.455],
    [39.183, -4.517],
    [39.17, -5.299],
  ])
    b(0, h, d, f.w + 0.082, 0.075, 0.086, iron)
  for (let i = 0; i < 10; i++) {
    let u = (i - 4.5) * 2.07
    b(u, 30.164, -13.601, 1.593, 1.981, 0.061, 0x3e584d)
    b(u, 31.161, -13.659, 1.619, 0.073, 0.082, iron)
  }
  tier(2)
  for (let k = 0; k < 3; k++)
    for (let j = 0; j < 42; j++) {
      const u = (j - 20.5) * 1.088,
        v = -1.148 - k * 1.982 + 0.258 * sin(j * 4)
      cactus(f, u, v, y + 0.004, 0.56 + 0.48 * k + 0.92 * (1 + sin(j * 7.2 + k * 4)))
    }
  tier(0)
}

function observatory() {
  const x = -660.5,
    z = -689.5,
    y = 30.64,
    metal = 0x929da3
  lathe(
    x,
    y,
    z,
    [
      [2.49, 0],
      [2.49, 0.58],
      [2.34, 0.67],
      [2.34, 2.89],
      [2.46, 2.93],
      [2.48, 3.09],
      [2.24, 3.165],
      [0, 3.165],
    ],
    ashlar,
    40,
  )
  for (let j = 1; j < 8; j++) post(x, y + 0.425 + j * 0.314, z, 2.346, 0.016, 0xa89a85, 40)
  post(x, 33.79, z, 2.192, 0.117, 0x3c4646, 44)
  const radius = 2.169,
    p = (a, t, extra = 0) => [
      x + (radius + extra) * cos(t) * cos(a),
      33.91 + (radius + extra) * sin(t),
      z + (radius + extra) * cos(t) * sin(a),
    ]
  for (let i = 0; i < 40; i++) {
    const a = (i * tau) / 40,
      b = ((i + 1) * tau) / 40
    for (let j = 0; j < 10; j++) {
      const t = (j * pi) / 20,
        T = ((j + 1) * pi) / 20
      quad(p(a, t), p(a, T), p(b, T), p(b, t), tint(metal, 0.93 + 0.088 * sin(i * 7.3)), 9)
      if (i % 2 === 0) beam(p(a, t, 0.013), p(a, T, 0.013), 0.027, 0x59696a)
    }
  }
  for (let i = 0; i < 22; i++) {
    const q = (k, d) => [x + 0.359 * d, 33.87 + 2.274 * sin((k * pi) / 22), z + 2.228 * cos((k * pi) / 22)]
    quad(q(i, -1), q(i, 1), q(i + 1, 1), q(i + 1, -1), 0xb3bbb8, 9)
    for (let d of sides) beam(q(i, d), q(i + 1, d), 0.048, iron)
  }
  const f = frame(x, z, 0.428)
  panelDoor(f, 0, 30.95, 2.338, 1.154, 2.211, 0x50756b)
  for (let i = 0; i < 3; i++) f.box(0, 30.71 + i * 0.137, 2.91 - 0.235 * i, 1.714, 0.16, 0.474, ashlar)
  for (let d of sides) f.box(0.65 * d, 31.08, 2.27, 0.164, 2.195, 0.32, cream)
  f.box(0, 33.256, 2.291, 1.567, 0.178, 0.328, cream)
}
function planchon(faces) {
  for (let [kind, paths] of faces) {
    const r = paths[0]
    if (kind === 'R') {
      tier(3)
      polygon(
        paths,
        ([x, , z]) => [x, z],
        0x90aca2,
        230,
        ([x, , z]) => [x + 660, z + 770],
      )
      tier(1)
      const f = (i, s) => r[i].map((p, j) => p + (r[(i + 1) % 4][j] - p) * s)
      for (let i = 0; i < 4; i++) beam(r[i], r[(i + 1) % 4], 0.065, iron)
      for (let j = 1; j < 23; j++) beam(f(0, j / 23), f(2, 1 - j / 23), 0.026, verdigris, 4)
      for (let j = 1; j < 4; j++) beam(f(1, j / 4), f(3, 1 - j / 4), 0.035, iron)
    } else if (kind === 'W') {
      const f = segment(r, -660, -760)
      const n = Math.max(1, Math.round(f.w / 0.899))
      polygon(paths, ([x, y, z]) => [x * 0.711 + z * 0.702, y], 0x749086, 183)
      for (let j = 0; j <= n; j++) f.box((j / n - 0.5) * f.w, 28.8, 0, 0.059, 3.77, 0.099, verdigris)
      f.box(0, 28.61, 0, f.w, 1.108, 0.143, ashlar)
      f.box(0, 32.476, 0, f.w, 0.096, 0.114, iron)
    }
  }
  tier(0)
}
function institute(faces) {
  const apertures = {
    48: [10, -600, -856],
    52: [7, -576, -844],
    56: [12, -539, -830],
    77: [3, -584, -785],
    80: [11, -619, -770],
    92: [4, -533, -757],
    93: [7, -560, -776],
    96: [7, -518, -770],
    115: [9, -552, -777],
    167: [5, -655, -816],
    192: [5, -580, -786],
  }
  for (let [i, [kind, paths]] of faces.entries()) {
    if (kind === 'R') {
      const y = paths[0].map((p) => p[1]),
        flat = Math.max(...y) - Math.min(...y) < 0.06
      polygon(paths, ([x, , z]) => [x, z], flat ? 0xc9bcab : 0xc98362, flat ? 250 : 207)
    } else if (kind === 'W') {
      const [n, x, z] = apertures[i] || [0, -587, -768],
        f = segment(paths[0], x, z)
      wall(f, paths, tones.sable)
      if (!n) continue
      tier(1)
      f.glassMaterial = 183
      const cap = Math.max(...paths[0].map((p) => p[1])),
        base = Math.min(f.grade(-f.w * 0.44), f.grade(f.w * 0.44))
      const count = Math.max(2, Math.round((cap - base) / 3.994)),
        step = (cap - base - 0.657) / count
      course(f, cap - 0.562)
      for (let k = 0; k < count; k++) {
        const y = base + step * k
        if (k) f.box(0, y - 0.149, 0.106, f.w, 0.164, 0.293, cream)
        for (let j = 0; j < n; j++) {
          const u = ((j - (n - 1) / 2) * (f.w - 0.392)) / n,
            door = !k && j === Math.floor(n / 2)
          if (door) panelDoor(f, u, f.grade(u) - 0.116, 0.115, 1.793, step - 0.26, 0x375049)
          else windowBay(f, u, y + 0.61, 0.087, 1.542, step - 1.054, k ? 'plain' : 'arch', 0x48545b)
        }
      }
      tier(0)
    }
  }
}
const custom = {
  B143644: orangery,
  B143650: martins,
  B143616: observatory,
  B143648: planchon,
  B143653: institute,
}
export function gardenBuilding(id, faces) {
  if (custom[id]) {
    custom[id](faces)
    return true
  }
  if (!['B143611', 'B143626', 'B143622'].includes(id)) return false
  for (let [k, paths] of faces) {
    if (k === 'R') polygon(paths, ([x, , z]) => [x, z], 0xa3a39a, 250)
    if (k !== 'W') continue
    const f = segment(paths[0], -639, -540)
    wall(f, paths, tones.pierre)
    if (f.w < 5.3) continue
    f.glassMaterial = 183
    const h = Math.min(...paths[0].filter((p) => p[1] > f.low + 1).map((p) => p[1])) - f.grade(0)
    if (!isFinite(h) || h < 1.6) continue
    const m = Math.floor(f.w / 2.51)
    f.box(0, f.grade(0) + h - 0.158, 0.104, f.w, 0.144, 0.211, cream)
    for (let j = 0; j < m; j++)
      windowBay(
        f,
        ((j - (m - 1) / 2) * f.w) / m,
        f.grade(0) + 0.361,
        0.065,
        1.247,
        Math.min(h - 0.825, 2.55),
        'plain',
        0x476257,
      )
  }
  return true
}
