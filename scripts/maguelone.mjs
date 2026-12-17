import { stationFront, avenueShops } from './maguelone-fronts.mjs'
import { belaroia } from './belaroia.mjs'
import fs from 'node:fs'
import {
  frame,
  tri,
  quad,
  beam,
  post,
  lathe,
  polygon,
  tier,
  g,
  tint,
  cos,
  sin,
  pi,
  tau,
  hyp,
  extensionPalette,
} from './mesh.mjs'
import { person } from './landmarks.mjs'
import { fittings } from './platform.mjs'
import { letters, stationRow } from './signs.mjs'
import { magueloneRail, rampHeight, bridgeHeight } from './maguelone-grade.mjs'
const stone = 0xe3d0b2,
  light = 0xf1e4cd,
  cream = 0xe8d9c0,
  iron = 0x343938,
  bronze = 0x646053,
  dark = 0x272e33
const templeAxis = 1.2961
const depot = frame(122, 387, -0.752)
const point = (x, z, h = 0) => [x, g(x, z) + h, z]
function face(f, x, y, z, w, h, col, mat = 0, n = 1, m = 1) {
  const p = f.point
  quad(
    p(x - w / 2, y, z),
    p(x + w / 2, y, z),
    p(x + w / 2, y + h, z),
    p(x - w / 2, y + h, z),
    col,
    mat,
    0,
    0,
    n,
    m,
  )
}
function ring(f, x, y, v, r, d, c, depth = 0.073, n = 20) {
  const p = (i, s, z) => f.point(x + s * cos((pi * i) / n), y + s * sin((pi * i) / n), v + z)
  for (let i = 0; i < n; i++) {
    quad(p(i, r, 0), p(i + 1, r, 0), p(i + 1, r + d, 0), p(i, r + d, 0), tint(c, i % 2 ? 0.98 : 1))
    for (let q of [r, r + d])
      quad(p(i, q, 0), p(i + 1, q, 0), p(i + 1, q, -depth), p(i, q, -depth), tint(c, 0.83))
  }
}
function arched(f, x, y, v, w, h, color, m = 0) {
  const r = w / 2,
    s = y + h - r
  face(f, x, y, v, w, h - r, color, m)
  for (let i = 0; i < 20; i++) {
    const p = (j) => f.point(x + r * cos((pi * j) / 20), s + r * sin((pi * j) / 20), v)
    tri(f.point(x, s, v), p(i), p(i + 1), color, m)
  }
}
function column(f, u, v, y, h, r) {
  const [x, z] = f.p(u, v)
  lathe(
    x,
    y,
    z,
    [
      [1.65, 0],
      [1.65, 0.08],
      [1.39, 0.15],
      [1.5, 0.23],
      [1.05, 0.32],
      [0.91, h - 0.58],
      [1.15, h - 0.5],
      [0.98, h - 0.42],
      [1.56, h - 0.18],
      [1.61, h - 0.12],
      [1.61, h],
      [0, h],
    ].map(([a, t]) => [a * r, t]),
    cream,
    10,
  )
  f.box(u, y + h - 0.11, v, r * 3.65, 0.125, r * 3.65, light)
}
function highWindow(f, u, y, v, doubled = false) {
  const radius = doubled ? 1.41 : 0.96,
    spring = y + 3.55
  arched(f, u, y, v, 2 * radius, 3.55 + radius, 0x968b7b)
  const count = doubled ? 2 : 1
  for (let i = 0; i < count; i++) {
    const x = u + (i - (count - 1) / 2) * 1.22
    arched(f, x, y + 0.21, v + 0.05, 1.076, 3.88, 0x26313c, 9)
    for (let t = 1; t <= 4; t++) f.box(x, y + 0.2 + t * 0.723, v + 0.084, 1.095, 0.049, 0.043, bronze)
    f.box(x, y + 0.22, v + 0.107, 0.042, 3.83, 0.063, bronze)
    ring(f, x, spring, v + 0.147, 0.532, 0.145, cream, 0.11, 15)
    for (let s of [-1, 1]) {
      f.box(x + s * 0.61, y + 0.12, v + 0.13, 0.155, 3.51, 0.167, stone)
      f.box(x + s * 0.61, spring - 0.09, v + 0.235, 0.277, 0.125, 0.26, light)
    }
  }
  for (let s of [-1, 1]) column(f, u + s * (radius + 0.066), v + 0.244, y + 0.03, 3.507, 0.118)
  if (doubled) {
    column(f, u, v + 0.22, y + 0.03, 3.507, 0.094)
    for (let i = 0; i < 16; i++) {
      const t = (k) =>
        f.point(u + 0.188 * cos((k * pi) / 8), spring + 0.816 + 0.188 * sin((k * pi) / 8), v + 0.112)
      tri(t(i), t(i + 1), f.point(u, spring + 0.816, v + 0.112), dark)
    }
  }
  for (let [r, d, z] of [
    [0, 0.113, 0.19],
    [0.105, 0.14, 0.274],
    [0.23, 0.133, 0.17],
  ])
    ring(f, u, spring, v + z, radius + r, d, light, 0.173)
  f.box(u, y - 0.177, v + 0.188, radius * 2 + 0.52, 0.185, 0.43, light)
}
function gable(f, side = false) {
  const b = f.box,
    p = f.point
  const ground = side ? 27.75 : 27.78
  for (let k of [-1, 1]) {
    const u = k * 7.45
    b(u, ground - 0.71, 0.116, 1.62, 16.03, 0.472, cream, 250)
    for (let i of [28.05, 33, 36.65, 40.76, 42.68]) b(u, i, 0.17, 1.81, 0.157, 0.563, light)
    b(u, 42.89, 0.12, 1.87, 0.29, 0.86, stone)
    b(u, 43.18, 0.14, 1.99, 0.14, 1.05, light)
    for (let s of [-1, 1]) {
      const t = (a, z) => p(u + a, 43.32, z)
      tri(t(-0.93, 0.6 * s), t(0.93, 0.6 * s), p(u, 44.14, 0), cream, 250)
      tri(t(0.93 * s, 0.6), t(0.93 * s, -0.6), p(u, 44.14, 0), cream, 250)
    }
    ring(f, u, 41.74, 0.434, 0.47, 0.145, light)
    for (let t = -2; t <= 2; t++) {
      const v = t * 0.56
      beam(p(u, 41.61, 0.41), p(u + 0.442 * sin(v), 41.61 + 0.442 * cos(v), 0.41), 0.039, stone)
    }
  }
  highWindow(f, 0, 36.78, 0.025, true)
  for (let s of [-1, 1]) highWindow(f, 4.52 * s, 36.78, 0.025)
  for (let y of [39.91, 40.05]) {
    for (let s of [-1, 1]) {
      b(2.95 * s, y, 0.089, 1.99, 0.093, 0.156, light)
      b(6.18 * s, y, 0.089, 1.41, 0.093, 0.156, light)
    }
  }
  for (let s of [-1, 1]) {
    for (let [y, v, r, c] of [
      [42.74, 0.119, 0.125, stone],
      [42.95, 0.19, 0.136, light],
      [43.19, 0.177, 0.132, 0xb89873],
      [43.35, 0.15, 0.083, light],
    ])
      beam(p(s * 6.96, y, v), p(0, y + 3.54, v), r, c, 6)
  }
  for (let i = -7; i <= 7; i++) {
    const u = i * 0.872,
      y = 45.46 - Math.abs(u) * 0.503
    arched(f, u, y - 0.55, 0.038, 0.723, 0.892, 0xa79076)
    ring(f, u, y - 0.037, 0.19, 0.328, 0.129, light, 0.14, 9)
    b(u - 0.426, y - 0.44, 0.119, 0.168, 0.48, 0.173, cream)
    b(u - 0.426, y - 0.548, 0.138, 0.247, 0.167, 0.278, light)
  }
  if (side) {
    for (let u of [-4.52, 0, 4.52]) highWindow(f, u, 29.08, 0.032, !u)
    return
  }
  // Recessed loggia with three vaulted openings. The flat survey face is
  // removed here only. The stairs ascend to the door behind the colonnade.
  for (let [u, r] of [
    [-4.36, 1.54],
    [0, 1.79],
    [4.36, 1.54],
  ]) {
    const spring = 33
    for (let i = 0; i < 20; i++) {
      const a = (i * Math.PI) / 20,
        c = ((i + 1) * Math.PI) / 20
      const edge = (t, v) => p(u + r * cos(t), spring + r * sin(t), v)
      quad(edge(a, 0), edge(c, 0), p(u + r * cos(c), 35.8, 0), p(u + r * cos(a), 35.8, 0), cream, 250)
      quad(edge(a, 0), edge(c, 0), edge(c, -2.155), edge(a, -2.155), 0xb19d7c, 250)
    }
    for (let [d, v, w, col] of [
      [0, 0.093, 0.148, light],
      [0.13, 0.243, 0.117, stone],
      [0.259, 0.26, 0.121, light],
      [0.402, 0.177, 0.103, cream],
    ])
      ring(f, u, spring, v, r + d, w, col, 0.196, 29)
    for (let i = 0; i < 25; i++) {
      const t = ((i + 0.5) * pi) / 25
      b(u + (r + 0.518) * cos(t), spring - 0.06 + (r + 0.518) * sin(t), 0.137, 0.139, 0.156, 0.176, light)
    }
    arched(f, u, 28.19, -2.122, 2 * r, 4.81 + r, 0x584635)
    for (let s of [-1, 1]) {
      b(u + s * 0.592, 28.255, -2, 1.16, 3.79, 0.075, 0x493629)
      for (let j = 0; j < 3; j++) b(u + s * 0.592, 28.44 + j * 1.22, -1.94, 0.93, 1.07, 0.063, 0x362920)
      b(u + s * 0.053, 29.29, -1.88, 0.051, 0.48, 0.062, 0xc1a264)
    }
    b(u, 32.04, -1.985, r * 2, 0.145, 0.31, 0x998462)
  }
  for (let x of [-6.394, -2.305, 2.305, 6.394]) {
    const outer = Math.abs(x) > 4
    const a = outer ? 0.993 : 1.048
    b(x, 32.98, -1.054, a, 2.82, 2.108, cream, 250)
    b(x, 28.23, -1.32, a * 0.826, 4.755, 1.672, stone, 250)
    b(x, 28.19, -0.171, a, 0.54, 0.938, stone, 250)
    for (let off of [-0.218, 0.218]) column(f, x + off, 0.047, 28.72, 4.255, 0.192)
    b(x, 32.86, 0.06, a + 0.212, 0.195, 0.862, light)
  }
  b(0, 27.23, -2.335, 14.1, 8.6, 0.35, 0x79634d, 250)
  for (let i = 0; i < 6; i++) b(0, 27.18, 1.11 + i * 0.293, 12.86, 1.04 - 0.164 * i, 0.299, cream, 250)
  b(0, 27.11, -0.59, 13.79, 1.106, 3.16, stone, 250)
}
function temple(faces) {
  const f = frame(99.46, 278.43, templeAxis)
  for (let [t, rings] of faces) {
    const path = rings[0]
    if (t === 'G') continue
    if (t === 'R') {
      polygon(rings, ([x, , z]) => [x, z], 0xd79571, 249)
      continue
    }
    let h = Math.max(...path.map((p) => p[1])),
      l = Math.min(...path.map((p) => p[1]))
    if (Math.abs(h - 46.9) < 0.01 && l < 29) {
      const a = path.map(([x, y, z]) => [x, Math.max(y, 35.8), z])
      polygon([a], ([x, y, z]) => [x * sin(0.2747) + z * cos(0.2747), y], cream, 250)
      continue
    }
    if (l < 28) for (let [i, p] of path.entries()) if (p[1] < 28) path[i] = [p[0], 26.81, p[2]]
    const span = (k) => Math.max(...path.map((p) => p[k])) - Math.min(...path.map((p) => p[k]))
    const axis = span(0) > span(2) ? 0 : 2
    polygon(rings, (p) => [p[axis], p[1]], cream, 250)
  }
  tier(1)
  gable(f)
  for (let s of [-1, 1]) {
    const side = frame(...f.p(s > 0 ? 15.04 : -14.85, -16.38), templeAxis - (s * pi) / 2)
    gable(side, true)
    const flank = frame(...f.p(s > 0 ? 8.245 : -7.984, -4.14), templeAxis - (s * pi) / 2)
    for (let u of [-2.14, 2.14]) {
      highWindow(flank, u, 36.4, 0.016)
      highWindow(flank, u, 29.02, 0.011)
    }
    flank.box(0, 42.73, 0.153, 8.48, 0.22, 0.417, light)
  }
  for (let i = 0; i < 4; i++) {
    const a = (i * pi) / 2,
      drum = frame(...f.p(0.17 - 7.84 * sin(a), -16.35 + 7.84 * cos(a)), templeAxis + a)
    for (let j = -3; j <= 3; j++) {
      const u = j * 1.962
      arched(drum, u, 46.75, 0.057, 1.04, 1.617, 0x3c3a31)
      ring(drum, u, 47.847, 0.157, 0.52, 0.114, light, 0.151, 12)
      for (let s of [-1, 1]) drum.box(u + s * 0.569, 46.73, 0.124, 0.116, 1.116, 0.172, stone)
      drum.box(u, 46.78, 0.108, 0.055, 1.526, 0.054, bronze)
    }
    for (let y of [46.57, 48.69, 49.13]) drum.box(0, y, 0.064, 15.75, 0.181, 0.398, light)
  }
  tier(0)
}
export function magueloneBuilding(id, faces) {
  if (id === 'B107472') {
    belaroia(faces)
    return true
  }
  if (id !== 'B107474') {
    stationFront(id, faces)
    return false
  }
  temple(faces)
  return true
}
function washingtonia(x, z, h) {
  const y = g(x, z),
    start = y + h - 2.14
  const ring = [
    [0.414, -0.14],
    [0.39, 0.4],
    [0.289, 1.5],
    [0.245, h - 3.7],
    [0.351, h - 2.94],
    [0.522, h - 2.42],
    [0.406, h - 2],
    [0.28, h - 1.58],
    [0, h - 1.47],
  ]
  lathe(x, y, z, ring, 0x80674e, 11)
  lathe(
    x,
    y,
    z,
    [
      [0.41, 0.024],
      [0.906, 0.024],
      [0.915, -0.103],
    ],
    iron,
    20,
  )
  // The Washingtonia has a crown of fan-shaped pleated leaves. Each rank
  // turns downwards more sharply, with spent fronds against the trunk.
  for (let i = 0; i < 43; i++) {
    const a = i * 2.39997 + x,
      incline = 1.427 - i * 0.076 + 0.152 * sin(i * 9.32)
    const length = 2.07 + 0.606 * cos(incline) + 0.263 * cos(i * 1.25 + x)
    const blade = frame(x, z, a)
    const k = sin(incline),
      r = cos(incline + 0.036)
    const tip = (t, s, w = 0) =>
      blade.point(0.178 + length * t * r, start + length * t * k - 0.365 * t * t + w, s)
    const root = tip(0.331, 0),
      color = tint(i > 35 ? 0x93804c : i < 14 ? 0x91a449 : 0x6d873c, 0.83 + 0.21 * sin(i * 1.71))
    beam(tip(0.018, 0), root, 0.038, 0xa4905c, 3)
    for (let l = -8; l < 8; l++) {
      const leaflet = (j, t) =>
        tip(
          0.331 + t * (0.692 - 0.32 * (j / 8) ** 2 + 0.046 * sin(i + j * 5.38)),
          t * j * 0.119,
          -t * (0.19 * (j / 8) ** 2 + 0.13 * cos(2 * j + i)) - 0.44 * t * t,
        )
      const a = leaflet(l, 0.54),
        b = leaflet(l + 1, 0.54)
      const col = tint(color, l % 2 ? 0.72 : 1.086)
      tri(root, a, b, col)
      tri(a, leaflet(l + 0.51, 1), b, col)
    }
  }
  tier(2)
  for (let j = 0; j < 12; j++) {
    const y1 = start - 1.2 - j * 0.16
    post(x, y1, z, 0.32 + 0.094 * Math.max(0, 1 - j / 3), 0.087, j % 2 ? 0x645443 : 0x9f8060, 9, 0.268)
  }
  for (let i = 0; i < 16; i++) {
    let a = (i * pi) / 8
    beam(
      [x + 0.384 * cos(a), y + 0.044, z + 0.384 * sin(a)],
      [x + 0.884 * cos(a), y + 0.044, z + 0.884 * sin(a)],
      0.022,
      bronze,
      3,
    )
  }
  tier(0)
}
export function magueloneTree(x, z, h, name) {
  if (x < -265 && x > -593 && z < 209 && z > -226 && name?.startsWith('Washingtonia')) {
    washingtonia(x, z, Math.min(9.32, Math.max(6, h)))
    return true
  }
  if (z < 45 || z > 355 || x < 8 || x > 155) return false
  if (name?.startsWith('Washingtonia')) {
    washingtonia(x, z, Math.max(h, 9.5))
    return true
  }
  if (z > 231 && x > 10 && x < 98 && z < 352) {
    // The inventory includes young shrubs and coppiced growth along the
    // fence. Their aerial heights otherwise turn them into tall trees.
    const nearWater = hyp(x - 57.04, z - 313.7)
    if (nearWater < 10.71) return true
    if (h > 9 && nearWater > 14.8 && z < 341) return false
    const y = g(x, z),
      size = h > 5.8 ? 1.84 : 1.29
    const scale = nearWater < 15 ? 0.65 : 1
    for (let i = 0; i < 7; i++) {
      let t = i * 2.399 + x,
        r = (i === 0 ? 0.74 : 0.53 + 0.09 * cos(t)) * size * scale
      let u = x + (i === 0 ? 0 : 0.44 * size * cos(t)),
        v = z + (i === 0 ? 0 : 0.43 * size * sin(t))
      const c = tint(0x809953, 0.98 + 0.235 * sin(t * 2.1))
      const p = (j, k) => {
        const b = (j * pi) / 4,
          d = r * (0.924 + 0.129 * sin(t + 2 * j)) * cos(k * 0.455)
        return [
          u + d * cos(b),
          y + 0.2 + r * (0.26 + sin(k * 0.455)) + 0.051 * sin(t * 7 + j * 4),
          v + d * sin(b),
        ]
      }
      for (let j = 0; j < 8; j++)
        for (let k = -2; k < 3; k++) quad(p(j, k), p(j + 1, k), p(j + 1, k + 1), p(j, k + 1), c, 254)
      for (let q = 0; q < 2; q++) {
        const f = frame(u, v, t + (pi * q) / 2)
        quad(
          f.point(-r * 1.43, y - 0.1),
          f.point(r * 1.43, y - 0.1),
          f.point(r * 1.43, y + 1.87 * r),
          f.point(-r * 1.43, y + 1.87 * r),
          0xc4d89b,
          3,
          0.514,
          0.62,
          0.983,
          0.965,
        )
      }
    }
    return true
  }
  return false
}
function rail(a, b, height = 1.73, base = 0.31) {
  const l = hyp(b[0] - a[0], b[1] - a[1]),
    n = Math.ceil(l / 2.61)
  let p = (j, h) => point(a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n, h)
  for (let j = 0; j < n; j++) {
    const A = p(j, base),
      B = p(j + 1, base)
    quad(p(j, -0.14), p(j + 1, -0.14), B, A, stone, 250)
    beam(A, B, 0.104, cream, 6)
    for (let k of [base + 0.154, height - 0.234]) beam(p(j, k), p(j + 1, k), 0.034, iron, 4)
    quad(A, B, p(j + 1, height), p(j, height), iron, 8, 0, 0, 9, 1)
    if (j === 0) post(...p(j, base), 0.053, height - base, iron, 6)
    post(...p(j + 1, base), 0.053, height - base, iron, 6)
    post(...p(j + 1, height), 0.068, 0.133, iron, 6, 0.012)
  }
}
function gate(a, b, position, sign = false) {
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0])
  for (let [x, z] of [a, b]) {
    const y = g(x, z)
    const f = frame(x, z, ang)
    for (let [base, w, h, c] of [
      [-0.18, 0.87, 0.53, stone],
      [0.35, 0.734, 0.2, cream],
      [0.55, 0.652, 1.791, stone],
      [2.34, 0.82, 0.18, light],
      [2.515, 0.87, 0.092, stone],
    ]) {
      f.box(0, y + base, 0, w, h, w, c, 250)
    }
    lathe(
      x,
      y + 2.61,
      z,
      [
        [0.18, 0],
        [0.224, 0.149],
        [0.187, 0.29],
        [0, 0.431],
      ],
      cream,
      8,
    )
    const u = x === a[0] ? 1 : -1
    f.box(u * 0.429, y + 0.14, -1, 0.081, 1.702, 2.32, iron, 8)
    for (let i = 0; i < 10; i++) f.box(u * 0.42, y + 0.094, -0.137 - i * 0.207, 0.041, 1.792, 0.046, iron)
    for (let i of [0.3, 1.046, 1.72]) f.box(u * 0.42, y + i, -1.044, 0.058, 0.073, 2.05, iron)
  }
  if (sign) {
    const f = frame(a[0], a[1], ang),
      y = g(...a)
    f.box(-1.26, y + 0.91, 0.154, 1.78, 0.63, 0.086, 0x2e514c)
    letters(f, -1.26, y + 1.047, 0.203, 1.671, 0.368, position)
  }
}
function bench(x, z, a) {
  const y = g(x, z),
    f = frame(x, z, a)
  for (let k of [-0.88, 0.88]) {
    f.box(k, y - 0.168, 0, 0.081, 0.587, 0.401, iron)
    f.box(k, y + 0.405, -0.226, 0.069, 0.556, 0.07, iron)
    f.box(k, y + 0.497, -0.01, 0.07, 0.055, 0.495, iron)
  }
  for (let j = 0; j < 4; j++) f.box(0, y + 0.401, j * 0.112 - 0.169, 2.24, 0.069, 0.097, 0x9d6c48)
  for (let j = 0; j < 3; j++) f.box(0, y + 0.593 + j * 0.139, -0.18, 2.24, 0.118, 0.051, 0x9d6c48)
}
function garden() {
  const x = 57.04,
    z = 313.7,
    y = 26.53
  const water = 0x315756
  lathe(
    x,
    y,
    z,
    [
      [0, 0.114],
      [10.44, 0.114, water, 7],
      [10.44, 0.306, 0x867964],
      [10.6, 0.382],
      [10.94, 0.397],
      [11.06, 0.274],
      [11.06, -0.15],
    ],
    0xc3b59d,
    84,
  )
  // Derive the changing silhouette of the calcite island from horizontal
  // sections. Differing lobe frequencies keep the hanging edge irregular.
  const layers = [
    [0.28, -0.12],
    [1.42, 0.13],
    [1.65, 0.63],
    [2.82, 0.49],
    [3.41, 0.93],
    [3.84, 1.66],
    [4.07, 2.25],
    [3.88, 3.28],
    [3.06, 4.14],
    [2.15, 4.65],
    [1.31, 5.16],
    [0.47, 5.37],
    [0, 5.46],
  ]
  const pt = (i, j) => {
    let [r, h] = layers[j],
      a = (tau * i) / 68
    const bump = sin(a * 9 + j * 0.35) + 0.58 * cos(a * 17 - j * 0.51) + 0.44 * sin(a * 32 + j * 0.79)
    let m = r * (1 + 0.081 * bump + 0.12 * sin(a * 3))
    return [x + m * cos(a) - 0.36, y + h + 0.169 * bump * Math.min(1, r), z + 0.96 * m * sin(a) - 0.35]
  }
  for (let i = 0; i < 68; i++)
    for (let j = 1; j < layers.length; j++) {
      const dry = sin(i * 7.738 + j * 0.84) * 0.46 + cos(i * 0.58 - j * 1.216) > 0.96
      quad(
        pt(i, j - 1),
        pt(i + 1, j - 1),
        pt(i + 1, j),
        pt(i, j),
        tint(dry ? 0x9e9567 : j < 5 ? 0x46512d : 0x829956, 0.93 + 0.132 * cos(i * 1.147 + j)),
        dry ? 253 : 254,
      )
    }
  for (let l = 0; l < 213; l++) {
    const a = 2.399 * l
    const [u, h, v] = pt((68 * a) / tau, 3 + (l % 9))
    const r = 0.265 + 0.237 * sin(13.24 * l) ** 2
    const c = tint(l % 7 ? 0x9baa52 : 0xa49d70, 0.91 + 0.21 * cos(l * 0.742))
    const point = (i, j) => {
      const b = (i * tau) / 7
      return [
        u + r * cos(b) * cos(j),
        h + r * 1.25 * sin(j) + 0.068 * cos(a * 3 + i),
        v + r * sin(b) * cos(j),
      ]
    }
    for (let i = 0; i < 7; i++)
      for (let j = -2; j < 2; j++)
        quad(
          point(i, j * 0.783),
          point(i + 1, j * 0.783),
          point(i + 1, j * 0.783 + 0.783),
          point(i, j * 0.783 + 0.783),
          c,
          254,
        )
  }
  tier(1)
  for (let i = 0; i < 46; i++) {
    const a = pt((i * 68) / 46, 4),
      v = sin(i * 36.78)
    beam(a, [a[0] + 0.114 * v, y + 0.146, a[2]], 0.011 + 0.013 * (v + 1), 0xabc8bf, 3)
  }
  for (let i = 0; i < 32; i++) {
    const a = (i * pi) / 16
    beam(
      [x + 10.53 * cos(a), y + 0.4, z + 10.53 * sin(a)],
      [x + 10.94 * cos(a), y + 0.403, z + 10.94 * sin(a)],
      0.013,
      bronze,
      3,
    )
  }
  for (let a of [-2.58, -2.17, -1.02, -0.7, -0.27, 0.54, 0.92, 1.55, 1.93, 2.59, 3.02]) {
    bench(x + 14.56 * cos(a), z + 14.56 * sin(a), a + pi / 2)
  }
  for (let [x, z, a] of [
    [51, 256, 0.6],
    [69, 266, -0.8],
    [60, 289, pi / 2],
    [46, 278, -pi / 2],
    [42, 284, -pi / 2],
    [83, 320, pi / 2],
    [71, 339, pi],
  ])
    bench(x, z, a)
  const A = [51.3, 233],
    B = [57.6, 233],
    C = [63, 233],
    D = [94.3, 345.1],
    E = [90, 345.1],
    F = [84.8, 345.1],
    H = [14.8, 317.1]
  for (let [a, b] of [
    [A, B],
    [C, D],
    [D, E],
    [F, [69, 345.1]],
    [
      [69, 345.1],
      [19.3, 319.6],
    ],
    [H, A],
  ])
    rail(a, b)
  gate(B, C, 34)
  gate(E, F, 34, true)
  gate(H, [19.3, 319.6], 34)
  const f = frame(99.46, 278.43, templeAxis)
  rail(f.p(-15.76, 4.54), f.p(-2.93, 4.54), 2.27, 0.582)
  rail(f.p(2.93, 4.54), f.p(15.78, 4.54), 2.27, 0.582)
  gate(f.p(-2.93, 4.54), f.p(2.93, 4.54))
  for (let i of [-1, 1]) rail(f.p(i * 15.78, 4.54), f.p(i * 15.78, -14.9), 2.27, 0.582)
  // Monument to J.-É. Planchon, bust, pedestal and the vigneron in front.
  const b = frame(81.52, 333.18, -0.717),
    base = g(81.52, 333.18)
  for (let [h, w, l] of [
    [0, 2.74, 0.21],
    [0.21, 2.27, 0.22],
    [0.43, 1.89, 0.32],
    [0.75, 1.54, 0.27],
    [1.02, 1.12, 2.36],
    [3.38, 1.41, 0.24],
  ]) {
    b.box(0, base + h, 0, w, l, 0.84 * w, light, 250)
  }
  const bust = (u, v, y, r, profile) =>
    lathe(
      ...b.point(u, base + y, v),
      profile.map(([a, h]) => [r * a, h * r]),
      cream,
      11,
    )
  bust(0, 0, 3.62, 1.09, [
    [0.35, 0],
    [0.43, 0.18],
    [0.51, 0.36],
    [0.32, 0.54],
    [0.16, 0.59],
    [0.216, 0.84],
    [0.17, 1],
    [0, 1.09],
  ])
  bust(0.33, 1.022, 0.44, 1.24, [
    [0.243, 0],
    [0.172, 0.65],
    [0.262, 0.97],
    [0.193, 1.31],
    [0.115, 1.38],
    [0.155, 1.52],
    [0.094, 1.67],
    [0, 1.71],
  ])
  beam(b.point(0.17, base + 1.74, 0.98), b.point(-0.29, base + 2.49, 0.71), 0.093, cream)
  beam(b.point(0.48, base + 1.74, 1.056), b.point(0.54, base + 1.09, 1.22), 0.087, cream)
  tier(0)
}
export function magueloneStop(p, f, sign, stations, person) {
  if (p.name !== 'Gare Saint-Roch' && p.name !== 'Gare Saint-Roch - République') return false
  const east = p.name === 'Gare Saint-Roch' && p.x > 83
  const reverse = f.p(1)[1] < f.p(0)[1] ? -1 : 1
  const pt = (x, v, h) => {
    const q = f.p(x, sign * v)
    return [q[0], g(...f.p(x)) + h, q[1]]
  }
  const u = Array.from({ length: 25 }, (_, i) => (i - 12) * 2.07)
  const rise = (i) => 0.048 + 0.304 * Math.min(1, i / 2, (u.length - i - 1) / 2)
  for (let i = 1; i < u.length; i++) {
    const a = u[i - 1],
      b = u[i],
      h = rise(i - 1),
      k = rise(i)
    for (let v of [1.52, 5.19]) {
      quad(pt(a, v, -0.26), pt(b, v, -0.26), pt(b, v, k), pt(a, v, h), 0xb7ac9b, 250)
    }
    for (let [v, w, c, m = 0] of [
      [1.52, 0.21, light],
      [1.73, 0.22, 0xc0b498, 253],
      [1.95, 0.205, light],
      [2.155, 3.035, 0xcac0af, 250],
    ]) {
      quad(pt(a, v, h), pt(b, v, k), pt(b, v + w, k), pt(a, v + w, h), c, m)
    }
  }
  // East shelter segments fit between surveyed palm trunks every fourteen metres.
  for (let center of east ? [-11, 3, 15.54] : [-9.7, 9.7]) {
    let length = east ? (center > 10 ? 7.72 : 10.91) : 14.3
    const u = center * reverse,
      h = g(...f.p(u)),
      v = 3.59 * sign
    f.box(u, h + 3.49, v, length, 0.183, 2.382, 0xc7d0ce)
    f.box(u, h + 3.679, v, length - 0.147, 0.079, 2.05, 0x82979c)
    fittings(f, u, v, h, sign, length)
    const i = stations.findIndex((s) => s.name === p.name),
      [bottom, top] = stationRow(i)
    for (let s of [-1, 1]) {
      const q = (x, d) => f.point(u + x * s, h + d, 2.298 * sign + s * 0.037)
      quad(
        q(-3.47, 2.934),
        q(3.47, 2.934),
        q(3.47, 3.43),
        q(-3.47, 3.43),
        0xffffff,
        23,
        0.501,
        bottom,
        0.999,
        top,
      )
    }
  }
  for (let j = 0; j < 12; j++) {
    const t = -19 + j * 3.32 + 0.5 * sin(p.z + j * 5.98)
    const [x, y, z] = pt(t, 2.414 + 0.33 * cos(p.x + j * 1.25), 0.368)
    person(x, z, y)
  }
  return true
}
export function maguelone() {
  garden()
  decks()
  avenueShops()
  streetLife()
}

// Street furniture occupies the space between the track gauge and the
// shopfronts. Keep the central crossings, platform ends and gates clear.
function streetLife() {
  const f = frame(5.43, 0, 1.2971)
  const avenue = (z, d) => [5.43 + 0.28072 * z + d, z]
  tier(2)
  for (let z of [58, 86, 114, 142, 170, 194, 225]) {
    const x = 5.43 + 0.28072 * z
    const y = g(x, z)
    const p = (d, h) => f.point(z / 0.96278, y + h, d)
    beam(p(-10.36, 8.21), p(0.31, 7.46), 0.017, iron, 4)
    beam(p(6.99, 8.08), p(0.31, 7.46), 0.017, iron, 4)
    for (let d of [-1.862, 1.862]) beam(p(d, 7.586), p(d, 5.735), 0.021, iron, 4)
    lathe(
      ...p(0.31, 7.044),
      [
        [0, 0],
        [0.233, 0.059, 0xffe9b6, 24],
        [0.397, 0.204, 0xffedc7, 24],
        [0.431, 0.279],
        [0.192, 0.346],
        [0.097, 0.434],
        [0, 0.457],
      ],
      iron,
      10,
    )
  }
  for (let z of [50.1, 92.7, 120.4, 148.6, 175.1, 188.1, 229.1, 252.7, 320.8]) {
    const [x, t] = avenue(z, 5.31),
      y = g(x, t)
    const q = frame(x, t, 1.2971)
    q.box(0, y - 0.17, 0, 1.34, 0.624, 0.846, 0x6b685c)
    q.box(0, y + 0.445, 0, 1.382, 0.079, 0.889, 0x494c41)
    for (let j = -1; j <= 1; j++) {
      const [u, v] = q.p(j * 0.387)
      lathe(
        u,
        y + 0.462,
        v,
        [
          [0.36, 0],
          [0.388, 0.369],
          [0.264, 0.631],
          [0, 0.742],
        ],
        0x8a9d57,
        7,
        j,
      )
    }
  }
  for (let j = 0; j < 6; j++) {
    const [x, z] = avenue(303.87 + j * 1.09, -5.92),
      y = g(x, z)
    const v = frame(x, z, 0.58)
    for (let s of [-1, 1]) post(...v.point(0.46 * s, y - 0.04), 0.039, 0.762, iron, 6)
    beam(v.point(-0.46, y + 0.722), v.point(0.46, y + 0.722), 0.038, iron, 6)
    if (j % 3 === 0) continue
    for (let s of [-1, 1]) {
      const ring = (k) =>
        v.point(s * 0.563 + 0.324 * cos((k * pi) / 8), y + 0.337 + 0.324 * sin((k * pi) / 8), 0.138)
      for (let k = 0; k < 16; k++) beam(ring(k), ring(k + 1), 0.027, iron, 4)
      for (let k = 0; k < 8; k++) beam(v.point(s * 0.563, y + 0.337, 0.138), ring(k * 2), 0.01, bronze, 3)
    }
    const bike = j % 2 ? 0x284767 : 0x9c3a24
    const path = [
      [-0.563, 0.337],
      [-0.181, 0.754],
      [-0.089, 0.33],
      [-0.563, 0.337],
      [-0.181, 0.754],
      [0.417, 0.76],
      [-0.089, 0.33],
      [0.417, 0.76],
      [0.563, 0.337],
    ]
    for (let k = 1; k < path.length; k++) {
      const pos = (i) => v.point(path[i][0], y + path[i][1], 0.138)
      beam(pos(k - 1), pos(k), 0.029, bike, 5)
    }
    v.box(-0.209, y + 0.839, 0.138, 0.204, 0.063, 0.135, iron)
    beam(v.point(0.417, y + 0.758, 0.138), v.point(0.39, y + 1.066, 0.138), 0.029, iron)
    beam(v.point(0.39, y + 1.066, -0.166), v.point(0.39, y + 1.066, 0.444), 0.022, iron)
  }
  const food = frame(118.705, 337.21, 0.427)
  for (let j = -4; j <= 4; j++) {
    const u = j * 1.71,
      [x, z] = food.p(u, 1.56),
      y = g(x, z)
    post(x, y, z, 0.084, 0.731, iron, 6)
    post(x, y + 0.715, z, 0.397, 0.058, 0xb38b67, 10)
    for (let d of [-1, 1]) {
      const seat = u + d * 0.578
      food.box(seat, y, 1.56, 0.057, 0.421, 0.062, iron)
      food.box(seat, y + 0.405, 1.56, 0.348, 0.067, 0.382, 0x7e745e)
      food.box(seat + d * 0.151, y + 0.443, 1.56, 0.043, 0.381, 0.362, 0x39443c)
    }
  }
  for (let z of [63, 102, 136, 182, 228]) {
    const [x, t] = avenue(z, -4.65),
      y = g(x, t)
    lathe(
      x,
      y,
      t,
      [
        [0.239, -0.09],
        [0.255, 0.779],
        [0.281, 0.832, 0x848781],
        [0.282, 0.951],
        [0, 0.951],
      ],
      iron,
      8,
    )
  }
  // On the square, the entrance is set back from the apex of the triangle.
  for (let [x, z] of [
    [47, 296],
    [69, 298],
    [72, 325],
    [41, 316],
    [73, 273],
    [58, 248],
    [84, 344],
    [86, 317],
  ]) {
    const y = g(x, z)
    lathe(
      x,
      y,
      z,
      [
        [0.156, -0.15],
        [0.169, 0.261],
        [0.081, 0.356],
        [0.054, 3.229],
        [0.287, 3.363],
        [0.202, 3.761, 0xffe8bd, 24],
        [0.331, 3.844],
        [0.064, 4.077],
        [0, 4.193],
      ],
      iron,
      8,
    )
  }
  const t = frame(99.46, 278.43, templeAxis)
  for (let u of [-11.81, 11.81]) {
    const [x, z] = t.p(u, -1.1),
      y = g(x, z)
    t.box(u, y - 0.23, -1.1, 3.6, 0.72, 4.2, 0x95876d, 250)
    t.box(u, y + 0.45, -1.1, 3.42, 0.127, 4.04, 0x5b673a, 254)
    post(x, y + 0.41, z, 0.184, 3.83, 0x766351, 8, 0.109)
    for (let j = 0; j < 9; j++) {
      const [a, b] = t.p(u + 1.31 * cos(j * 2.41), -1.1 + 1.23 * sin(j * 2.41))
      const branch = frame(a, b, j * 0.93)
      beam([x, y + 2.9, z], [a, y + 4.71, b], 0.081, 0x5f533b, 5)
      const p = branch.point
      quad(
        p(-2.6, y + 2.26),
        p(2.6, y + 2.26),
        p(2.6, y + 7.23),
        p(-2.6, y + 7.23),
        0xe1e9c2,
        3,
        0.515,
        0.62,
        0.983,
        0.973,
      )
    }
  }
  extensionPalette(true)
  for (let i = 0; i < 45; i++) {
    const z = 52 + i * 5.67 + 1.9 * sin(i * 4.32)
    if (z > 256 && z < 305) continue
    const d = i % 3 === 1 && z < 195 ? -4.815 - 0.336 * sin(i * 2.1) : 7.09 + 0.667 * cos(i * 2.121)
    const [x, t] = avenue(z, d)
    person(x, t, g(x, t))
  }
  for (let a of [-2.71, -1.744, -1.223, -0.08, 0.084, 1.21, 2.233]) {
    const x = 57.04 + 12.748 * cos(a),
      z = 313.7 + 12.748 * sin(a)
    person(x, z, g(x, z))
  }
  for (let i = 0; i < 11; i++) {
    const u = 52 + i * 6.28
    const [x, z] = depot.p(u, -13.84 + 0.525 * sin(i * 4.26))
    person(x, z, rampHeight(u) + 0.018)
  }
  for (let [u, v] of [
    [-8.1, 2.58],
    [-7.31, 2.85],
    [-4.67, 3.51],
    [-0.23, 2.64],
    [0.37, 3.23],
    [0.92, 2.55],
    [5.61, 3.45],
    [7.03, 2.61],
  ]) {
    const [x, z] = food.p(u, v)
    person(x, z, g(x, z))
  }
  extensionPalette(false)
  tier(0)
}

const parapetColor = 0x586b73
function parapet(a, b) {
  const up = (p, h) => [p[0], p[1] + h, p[2]]
  const width = hyp(a[0] - b[0], a[2] - b[2])
  const n = Math.ceil(width / 2.02)
  quad(a, b, up(b, 0.231), up(a, 0.231), 0xb2ada4, 250)
  quad(up(a, 0.24), up(b, 0.24), up(b, 1.069), up(a, 1.069), parapetColor, 8, 0, 0, Math.min(62, n * 8), 1)
  beam(up(a, 1.083), up(b, 1.083), 0.047, parapetColor)
  beam(up(a, 0.23), up(b, 0.23), 0.061, 0xd7d6ce)
  for (let i = 0; i < n; i++) {
    let p = a.map((v, j) => v + ((b[j] - v) * i) / n)
    post(...p, 0.054, 1.12, parapetColor, 5)
  }
}
function decks() {
  const face = depot.point
  // The street climbs over the railway alongside the station. The surveyed
  // pedestrian ledge follows the ramp, but the platform below remains flat.
  const ends = [
    [48, -11.44, -25.1],
    [56, -11.44, -25.1],
    [68, -11.44, -25.1],
    [80, -11.44, -25.1],
    [92, -11.44, -25.1],
    [110, -11.44, -25.1],
    [117, -11.44, -25.1],
    [121, -11.28, -25.1],
    [126, -10.71, -24.8],
    [130, -10.1, -24.43],
    [134, -8.8, -23.9],
    [138, -6.74, -23.14],
    [142, -4.2, -22.01],
    [146, 0.06, -19.72],
    [148.4, 6, -17.55],
  ]
  function section(i, j, h = 0) {
    let [u, left, right] = ends[i]
    return face(u, rampHeight(u) + h, j === 0 ? left : j === 1 ? right : right + 0.54)
  }
  for (let i = 1; i < ends.length; i++) {
    const a = i - 1
    quad(section(a, 0), section(i, 0), section(i, 1), section(a, 1), 0xbab3aa, 250)
    for (let s of [0, 1]) {
      const bottom = s === 1 ? 27.13 : 26.42
      const foot = (j) => {
        const [x, y, z] = section(j, s)
        return [x, Math.min(y - 0.28, bottom, g(x, z) - 0.24), z]
      }
      quad(foot(a), foot(i), section(i, s), section(a, s), 0xb7ae9f, 250)
      if (s === 0 || i < 10) parapet(section(a, s), section(i, s))
      beam(section(a, s, -0.28), section(i, s, -0.28), 0.126, 0x998d7f, 5)
    }
  }
  // Pont de Lattes. Separate edge beams at the two breaklines of the MNT.
  const spans = [
    [-14, 149, 158],
    [-10, 149, 160],
    [-6, 149, 161],
    [-2, 149.8, 163],
    [2, 149.09, 163],
    [6, 148.4, 163],
    [11, 148.2, 163],
    [15, 147.8, 163],
    [22, 146.8, 162.3],
    [29, 145.7, 161.5],
    [37, 144.53, 160.4],
    [44, 143.1, 159.31],
    [51, 141.9, 158.24],
    [59, 140.89, 157.36],
    [65, 140, 156.43],
    [71, 139.1, 155.65],
  ]
  const edge = (i, j, h = 0) => {
    let [v, l, r] = spans[i]
    const u = j === 1 ? l : r
    const [x, z] = depot.p(u, v)
    return [x, magueloneRail(x, z, bridgeHeight(v)) + h - 0.017, z]
  }
  for (let i = 1; i < spans.length; i++) {
    const a = i - 1
    quad(edge(a, 1), edge(i, 1), edge(i, 2), edge(a, 2), 0xb2ada7, 250)
    for (let j of [1, 2]) {
      quad(edge(a, j, -1.24), edge(i, j, -1.24), edge(i, j), edge(a, j), 0xb8b5ae)
      if (j === 1 && i >= 6 && i <= 12) {
        const wall = (k, d) => {
          const [x, , z] = edge(k, 1)
          return [x - 0.85 * d, 25.74, z + 0.77 * d]
        }
        quad(wall(a, 1), wall(i, 1), edge(i, 1, -1.23), edge(a, 1, -1.23), 0xb3aca0, 250)
      }
      beam(edge(a, j, -0.124), edge(i, j, -0.124), 0.103, 0xd3c8b8, 6)
      if ((j === 1 ? i > 5 : i > 8) && i < 13) parapet(edge(a, j), edge(i, j))
    }
    quad(edge(a, 1, -1.24), edge(i, 1, -1.24), edge(i, 2, -1.24), edge(a, 2, -1.24), 0x777574)
  }
  // Read the actual centre of line 1, including both changes in curvature.
  // A platform-wide span at Du Guesclin joins the lower stairs.
  const routes = JSON.parse(fs.readFileSync('.cache/transit.json')).routes
  const path = routes.find(
    (r) => r.n === 1 && r.path.some(([x, z]) => hyp(x - 300.13, z - 198.43) < 0.38),
  ).path
  const list = []
  for (let i = 1; i < path.length - 1; i++) {
    let [x, z] = path[i]
    if (x < 242 || x > 480 || z < 0) continue
    const [a, b] = path[i - 1],
      [u, v] = path[i + 1]
    let theta = Math.atan2(v - b, u - a)
    let shift = x < 262 ? 2.53 : 1.925
    let half = x < 268 ? 8.64 : x < 288 ? 8.14 : x < 345 ? 7.67 : x < 390 ? 6.72 : 5.2
    list.push({ f: frame(x - shift * sin(theta), z + shift * cos(theta), theta), half })
  }
  let at = (i, s, h = 0, d = 0) => {
    const { f, half } = list[i],
      [x, z] = f.p(0, s * (half - d))
    const [a, b] = f.p(0, s * 1.91)
    return [x, magueloneRail(a, b, g(a, b)) + h - 0.028, z]
  }
  let last = 0
  for (let i = 1; i < list.length; i++) {
    const a = i - 1,
      [x, y, z] = at(i, 0)
    const active = x > 260 && x < 461
    quad(at(a, -1), at(a, 1), at(i, 1), at(i, -1), 0xbdb5a9, 250)
    quad(at(a, -1, -1.21, 1.8), at(a, 1, -1.21, 1.8), at(i, 1, -1.21, 1.8), at(i, -1, -1.21, 1.8), 0x747579)
    for (let s of [-1, 1]) {
      quad(at(a, s), at(i, s), at(i, s, -0.51), at(a, s, -0.51), 0xc8c4bc)
      quad(at(a, s, -0.51), at(i, s, -0.51), at(i, s, -1.21, 1.8), at(a, s, -1.21, 1.8), 0x8e8f90)
      quad(
        at(a, s, 0.018, 0.11),
        at(i, s, 0.018, 0.11),
        at(i, s, 0.018, 0.64),
        at(a, s, 0.018, 0.64),
        0x8c8d8a,
      )
      // The west pavement continues onto the gallery beside Du Guesclin.
      // Keep the guardrail on the open edge along the stairwell.
      const u = (x - 309.9) * .36142 - (z - 85.9) * .9324
      const gallery = s === -1 && u > -105 && u < 52 && (u < -71.8 || u > -49.662)
      if (active && !gallery && !(s === -1 && x < 350 && z < 68) && !(z > 141 && z < 147))
        parapet(at(a, s), at(i, s))
    }
    const [px, , pz] = at(last, 0)
    if (active && hyp(x - px, z - pz) > 16.6 && !(z > 183 && z < 210)) {
      const f = list[i].f
      f.box(0, y - 1.98, 0, 1.6, 0.83, 8.5, 0xaba9a2)
      for (let s of [-1, 1]) {
        const [x, z] = f.p(0, s * 2.12)
        const low = Math.min(y - 2.06, g(x, z) - 0.46)
        post(x, low, z, 0.72, y - low - 1.94, 0xada9a2, 12, 0.937)
      }
      last = i
    }
  }
  const f = frame(329.76, 125.08, -1.267)
  for (let s of [-1, 1]) {
    const distance = 8.81
    f.box(-19.93, 33.34, 7.68 * s, 2.37, 0.354, 4.106, stone, 250)
    for (let k = 0; k < 41; k++) {
      f.box(-21 - k * 0.323, 33.45 - k * 0.168, distance * s, 0.344, 0.256, 2.17, 0xb6ae9e, 250)
      for (let j of [-1, 1])
        if (k % 4 === 0) {
          const [x, z] = f.p(-21 - k * 0.323, distance * s + j * 1.075)
          post(x, 33.59 - k * 0.168, z, 0.041, 1.066, iron, 5)
        }
    }
    for (let j of [-1, 1]) {
      const rail = (i, h) => f.point(-21 - i * 0.323, 33.72 - i * 0.168 + h, distance * s + j * 1.075)
      beam(rail(0, 0.892), rail(40, 0.892), 0.049, iron, 6)
      beam(rail(0, -0.146), rail(40, -0.146), 0.116, 0x898c89, 6)
    }
  }
}
