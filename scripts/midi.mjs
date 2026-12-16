// Facing the Rotonde. Building coordinates and wall indices refer to the
// Métropole survey. Each return is aligned to its own wall, not the plaza grid.
import { pi, cos, sin, beam, lathe, post, tier, tri, quad, polygon } from './mesh.mjs'
import { elevation, ivory, buff, iron, both, pediment, wallLight } from './dressed-stone.mjs'

import { letters } from './signs.mjs'
import { ornaments } from '../src/midi-atlas.js'
const cream = 0xe8d9bd,
  pale = 0xf2e7d0,
  gold = 0xcca65f,
  grey = 0xa08b72,
  dusk = 0x353237,
  red = 0xab2532
const places = {
  midi: elevation([0.71, 63.43], [-4.89, 61.94]),
  hugo: elevation([-4.89, 61.94], [-10.91, 70.89]),
  porch: elevation([-11.2, 70.69], [-14.33, 75.44]),
  south: elevation([-14.08, 75.61], [-22.53, 88.19]),
  lane: elevation([3.05, 79.18], [0.71, 63.43]),
  annexe: elevation([4.27, 86.43], [3.16, 79.18]),
  square: elevation([41.03, 29.31], [25.97, 37.02]),
  tram: elevation([25.97, 37.02], [33.63, 64.2]),
}
function glass(f, u, y, v, w, h, n, rows, color) {
  const p = f.point,
    a = u - w / 2,
    b = u + w / 2
  const [X, Z] = f.p(u, v),
    seed = Math.abs(Math.round(X * 1.71 + Z * 3.12)) % 48
  quad(
    p(a, y, v),
    p(b, y, v),
    p(b, y + h, v),
    p(a, y + h, v),
    color,
    220,
    seed,
    Math.round(y),
    seed + n,
    Math.round(y) + rows,
  )
}
function wall(rings, hotel) {
  const [x, , z] = rings[0][0]
  const [X, , Z] = rings[0].reduce((a, b) =>
    Math.hypot(a[0] - x, a[2] - z) > Math.hypot(b[0] - x, b[2] - z) ? a : b,
  )
  const d = Math.hypot(X - x, Z - z)
  if (d < 0.001) return
  const project = ([u, h, v]) => [((u - x) * (X - x) + (v - z) * (Z - z)) / d, h]
  polygon(rings, project, hotel ? 0xe2ceb1 : 0xe4ceb0, 206, project)
}
export function motif(f, x, y, v, w, h, name, color = 0xffffff, vertical = false) {
  const [u, t, a, b] = ornaments[name]
  const p = (s, d) =>
    vertical ? f.point(x - d * h, y + (s + 0.5) * w, v) : f.point(x + s * w, y + (d + 0.5) * h, v)
  quad(
    p(-0.5, -0.5),
    p(0.5, -0.5),
    p(0.5, 0.5),
    p(-0.5, 0.5),
    color,
    name === 'palm' || name === 'lyre' ? 219 : 218,
    u / 2048,
    1 - (t + b) / 512,
    (u + a) / 2048,
    1 - t / 512,
  )
}
export function rosette(f, u, y, v, r) {
  const pt = (i, s, d) => f.point(u + r * s * cos((i * pi) / 8), y + r * s * sin((i * pi) / 8), v + d)
  for (let j = 0; j < 16; j++) {
    tri(pt(j, 1, 0), pt(j + 1, 1, 0), pt(j + 0.5, 0.48, 0.082), j % 2 ? ivory : buff)
    tri(pt(j, 1, 0), pt(j + 0.5, 0.48, 0.082), pt(j, 0, 0.03), cream)
    tri(pt(j + 1, 1, 0), pt(j + 0.5, 0.48, 0.082), pt(j, 0, 0.03), ivory)
  }
}
function consoleStone(f, x, y, v = 0.22, depth = 0.65) {
  const box = f.box
  box(x, y - 0.64, v, 0.217, 0.51, 0.286, buff)
  box(x, y - 0.294, v + 0.137, 0.352, 0.229, 0.466, ivory)
  box(x, y - 0.147, v + 0.164, 0.437, 0.138, depth, cream)
  for (let side of both) {
    const p = (h, d) => f.point(x + side * 0.102, y + h, v + d)
    beam(p(-0.666, 0.112), p(-0.303, 0.349), 0.057, ivory)
  }
  rosette(f, x, y - 0.377, v + 0.329, 0.111)
}
function arch(f, x, y, v, w, rise) {
  const p = (j, d, o) => f.point(x + w * (j / 16 - 0.5), y + rise * (1 - (j / 8 - 1) ** 2) + o, v + d)
  for (let j = 0; j < 16; j++) {
    quad(p(j, 0.151, 0), p(j + 1, 0.151, 0), p(j + 1, 0.17, 0.153), p(j, 0.17, 0.153), ivory)
    quad(p(j, 0.17, 0.153), p(j + 1, 0.17, 0.153), p(j + 1, -0.16, 0.153), p(j, -0.16, 0.153), buff)
    quad(p(j, 0.151, 0), p(j + 1, 0.151, 0), p(j + 1, 0.029, -0.07), p(j, 0.029, -0.07), grey)
  }
  f.box(x, y - 0.075, v + 0.034, w, 0.127, 0.335, cream)
  rosette(f, x, y + 0.39 * rise, v + 0.128, 0.135)
}
function bay(f, x, y, v, w, h, style, bayNo) {
  const box = f.box,
    r = w / 2,
    top = y + h
  box(x, y - 0.042, v - 0.039, w + 0.108, h + 0.091, 0.124, 0x776b60)
  glass(f, x, y, v + 0.052, w, h, 2, 1, 0x3b5267)
  const trim = style === 'hotel' ? 0x948f85 : 0xc5bdb1
  for (let s of both) {
    box(x + s * (r + 0.106), y - 0.072, v, 0.179, h + 0.193, 0.266, cream)
    box(x + s * (r + 0.189), y - 0.107, v + 0.043, 0.064, h + 0.268, 0.25, ivory)
    box(x + s * (r - 0.027), y, v + 0.074, 0.058, h, 0.041, trim)
  }
  box(x, y, v + 0.079, 0.069, h, 0.052, trim)
  for (let t of [0, 0.283, 0.693, 0.978]) box(x, y + h * t, v + 0.076, w, 0.05, 0.046, trim)
  box(x, top - 0.008, v + 0.111, w + 0.074, 0.052, 0.158, 0x8f826f)
  box(x, top + 0.073, v + 0.022, w + 0.454, 0.174, 0.297, buff)
  box(x, top + 0.179, v + 0.062, w + 0.588, 0.072, 0.31, ivory)
  box(x, y - 0.142, v + 0.061, w + 0.495, 0.128, 0.318, ivory)
  if (style === 'hotel') {
    // Scalloped lambrequins above the French windows.
    box(x, top - 0.129, v + 0.119, w, 0.128, 0.046, 0x6d6151)
    for (let j = 0; j < 6; j++) {
      const p = (t, k) => f.point(x + w * ((j + t) / 6 - 0.5), top - k, v + 0.142)
      tri(p(0, 0.111), p(1, 0.111), p(0.5, 0.217), 0x6d6151)
    }
  } else {
    if (style === 'gable') pediment(f, x, top + 0.286, v + 0.101, w + 0.623, 0.425)
    if (style === 'curved') arch(f, x, top + 0.303, v + 0.087, w + 0.656, 0.453)
    if (style === 'gable' || style === 'curved')
      for (let s of both) f.box(x + s * (w * 0.5 + 0.116), top - 0.088, v + 0.132, 0.16, 0.299, 0.185, buff)
    if (bayNo % 4 !== 0) {
      const blind = [0.197, 0.106, 0.432, 0.283, 0.173][bayNo % 5]
      box(x, top - blind, v + 0.146, w - 0.045, blind, 0.036, 0xa39883, 248)
      box(x, top - blind - 0.04, v + 0.15, w, 0.061, 0.047, grey)
    }
  }
}
function rail(f, x, y, w, v, d, style, ends = true) {
  const b = f.box
  b(x, y - 0.211, v + d * 0.448, w + 0.034, 0.087, d + 0.094, 0xb09b7b)
  b(x, y - 0.178, v + d * 0.44, w + 0.092, 0.169, d + 0.189, cream)
  b(x, y - 0.105, v + d * 0.74, w + 0.13, 0.072, d * 0.637, pale)
  const n = Math.max(1, Math.round(w / 1.64))
  for (let j = 0; j < n; j++) {
    const a = x + w * ((j + 0.5) / n - 0.5)
    motif(f, a, y, v + d, w / n, 0.89, style)
  }
  for (const t of [0.053, 0.85]) b(x, y + t, v + d, w + 0.051, 0.053, 0.061, iron)
  for (let i = 0; i <= n; i++) b(x + w * (i / n - 0.5), y, v + d, 0.046, 0.906, 0.049, iron)
  if (ends)
    for (let s of both) {
      const u = x + (s * w) / 2
      for (let j = 0; j <= 4; j++) b(u, y, v + (d * j) / 4, 0.04, 0.91, 0.041, iron)
      b(u, y + 0.85, v + d / 2, 0.053, 0.056, d, iron)
    }
}
function baluster(f, x, y, v, h = 0.722) {
  const profile = [
    [0.099, 0],
    [0.098, 0.11],
    [0.065, 0.19],
    [0.094, 0.29],
    [0.094, 0.36],
    [0.047, 0.68],
    [0.049, 0.76],
    [0.089, 0.89],
    [0.084, 1],
  ]
  lathe(
    ...f.point(x, y, v),
    profile.map(([r, k]) => [r, k * h]),
    buff,
    9,
  )
}
function stoneBalcony(f, x, y, v, w, curve = false) {
  const p = (t, h) => f.point(x + t * w * 0.5, y + h, v + 0.727 + (curve ? 0.286 * (1 - t * t) : 0))
  const n = curve ? 11 : 12
  for (let j = 0; j < n; j++) {
    const a = (2 * j) / n - 1,
      b = (2 * (j + 1)) / n - 1
    for (let [low, high] of [
      [-0.228, 0.079],
      [0.772, 0.924],
    ]) {
      quad(p(a, low), p(b, low), p(b, high), p(a, high), cream)
      beam(p(a, high), p(b, high), 0.067, low < 0 ? ivory : 0x79674e, 6)
      beam(p(a, low), p(b, low), 0.042, grey, 6)
      if (low < 0) {
        for (let h of [low, high])
          quad(
            p(a, h),
            p(b, h),
            f.point(x + (b * w) / 2, y + h, v - 0.024),
            f.point(x + (a * w) / 2, y + h, v - 0.024),
            buff,
          )
      }
    }
    const [X, , Z] = p((a + b) / 2, 0)
    lathe(
      X,
      y + 0.056,
      Z,
      [
        [0.099, 0],
        [0.1, 0.08],
        [0.056, 0.117],
        [0.097, 0.196],
        [0.091, 0.258],
        [0.049, 0.454],
        [0.052, 0.52],
        [0.087, 0.608],
        [0.082, 0.721],
      ],
      cream,
      9,
    )
  }
  for (let s of both) {
    const u = x + s * w * 0.5,
      b = f.box
    b(u, y - 0.212, v + 0.394, 0.288, 1.151, 0.796, stoneColor(s))
    b(u, y + 0.856, v + 0.409, 0.392, 0.146, 0.869, ivory)
    post(...f.point(u, y + 1.001, v + 0.602), 0.111, 0.134, grey, 10, 0.135)
    consoleStone(f, u, y - 0.121, v + 0.149, 0.812)
    const tip = (h, d) => f.point(u, y + h, v + d)
    beam(tip(-0.294, 0.617), tip(-0.877, 0.241), 0.098, buff, 8)
    b(u, y - 0.923, v + 0.116, 0.275, 0.254, 0.228, cream)
    b(u, y - 0.819, v + 0.143, 0.324, 0.062, 0.264, ivory)
    rosette(f, u, y - 0.424, v + 0.585, 0.176)
    b(u, y + 0.421, v + 0.806, 0.192, 0.352, 0.049, buff)
    rosette(f, u, y + 0.601, v + 0.851, 0.083)
  }
}
function stoneColor(side) {
  return side > 0 ? 0xdecdb1 : 0xdbc9ad
}
function ashlar(f, x, y, v, w, top) {
  const n = Math.ceil((top - y) / 0.41),
    h = (top - y) / n
  for (let i = 0; i < n; i++) f.box(x, y + i * h, v, w, h - 0.016, 0.184, i % 2 ? 0xe3d3b7 : 0xe7d6b9)
}
function windowCourse(f, y, v, n) {
  f.box(0, y, v + 0.093, f.w + 0.076, 0.139, 0.318, buff)
  f.box(0, y + 0.139, v + 0.108, f.w + 0.114, 0.127, 0.435, ivory)
  for (let j = 0; j < n; j++)
    f.box(f.w * ((j + 0.5) / n - 0.5), y - 0.158, v + 0.111, 0.124, 0.196, 0.218, cream)
}

function urn(f, u, y, d, s) {
  lathe(
    ...f.point(u, y, d),
    [
      [0.18, 0],
      [0.19, 0.08],
      [0.107, 0.14],
      [0.19, 0.25],
      [0.212, 0.38],
      [0.167, 0.495],
      [0.106, 0.536],
      [0.071, 0.642],
      [0, 0.69],
    ].map(([r, h]) => [r * s, h * s]),
    buff,
    13,
  )
  for (let sign of both)
    beam(
      f.point(u + sign * 0.222 * s, y + 0.453 * s, d),
      f.point(u + sign * 0.135 * s, y + 0.28 * s, d),
      0.041 * s,
      ivory,
    )
}
function crest(f) {
  const b = f.box
  // Curve through the actual spring points of the surveyed gable.
  const rim = (t, h, v) => f.point(0.036 + 2.197 * t, 50.625 + 0.963 * (1 - t * t) + h, v)
  for (let i = 0; i < 32; i++) {
    const t = i / 16 - 1,
      u = (i + 1) / 16 - 1
    for (let [a, z, d, D, col] of [
      [-0.37, -0.23, 0.017, 0.182, buff],
      [-0.23, -0.137, 0.182, 0.28, cream],
      [-0.137, 0, 0.28, 0.331, ivory],
      [0, 0.019, 0.331, -0.296, grey],
    ]) {
      quad(rim(t, a, d), rim(u, a, d), rim(u, z, D), rim(t, z, D), col)
    }
  }
  motif(f, 0.036, 48.457, 0.119, 4.054, 2.788, 'mosaic')
  for (let s of both) {
    const x = s * 2.321
    b(x, 48.187, 0.133, 0.529, 2.503, 0.341, cream)
    for (let j = -2; j <= 2; j++) b(x + j * 0.086, 48.763, 0.313, 0.049, 1.362, 0.087, buff)
    for (let y of [48.365, 48.54, 50.157, 50.371]) b(x, y, 0.169, 0.733, 0.139, 0.511, ivory)
    b(x, 50.613, 0.078, 0.997, 0.178, 0.719, cream)
    urn(f, x, 50.763, 0.11, 1.135)
    rosette(f, x, 50.004, 0.379, 0.187)
    for (let j = 0; j < 14; j++) {
      const q = (k) =>
        f.point(0.036 + s * (1.933 + 0.126 * cos((k * pi) / 7)), 49.27 + 0.256 * sin((k * pi) / 7), 0.163)
      beam(q(j), q(j + 1), 0.047, buff)
    }
  }
  urn(f, 0.036, 51.589, -0.058, 1.304)
  for (let s of both)
    for (let i = 0; i < 4; i++) {
      const x = 0.036 + s * (0.129 + i * 0.128)
      beam(f.point(x, 51.586, -0.02), f.point(0.036 + s * 0.053, 51.867 - i * 0.038, 0.013), 0.067, cream)
    }
}
function hotelCornice(f, top = 48.087) {
  const n = Math.round(f.w / 0.318)
  windowCourse(f, top - 0.384, 0, n)
  f.box(0, top - 0.132, 0.182, f.w + 0.105, 0.145, 0.629, pale)
  f.box(0, top - 0.371, 0.196, f.w + 0.135, 0.06, 0.479, 0xb4a58b)
  f.box(0, top - 0.489, 0.064, f.w + 0.082, 0.141, 0.188, grey)
  for (let j = 0; j < Math.round(n / 2); j++)
    f.box(f.w * ((j + 0.5) / Math.round(n / 2) - 0.5), top - 0.537, 0.158, 0.162, 0.284, 0.318, cream)
  f.box(0, 46.107, 0.071, f.w, 0.104, 0.194, buff)
  for (let s of both) ashlar(f, s * (f.w * 0.5 - 0.261), 32.456, 0.059, 0.53, 46.055)
}
function frontHotel() {
  const f = places.midi
  hotelCornice(f)
  crest(f)
  for (let [i, y] of [37.095, 40.97, 44.796].entries()) {
    bay(f, 0, y + 0.061, 0.085, 1.326, i === 2 ? 2.344 : 2.72, 'hotel')
    if (i > 0) {
      stoneBalcony(f, 0, y, 0.089, 2.977, i === 2)
      for (let s of both) {
        rosette(f, s * 0.514, y - 0.539, 0.344, 0.152)
        beam(f.point(s * 0.13, y - 0.577, 0.379), f.point(s * 0.911, y - 0.46, 0.341), 0.063, cream)
      }
      consoleStone(f, 0, y - 0.187, 0.146, 0.62)
    }
    for (let s of both) f.box(s * 0.955, y + 0.2, 0.101, 0.112, i === 2 ? 2.289 : 2.775, 0.157, ivory)
  }
  for (let s of both) {
    motif(f, s * 1.548, 46.448, 0.164, 0.712, 0.748, 'flower')
    for (let j of [-1, 1]) {
      const x = s * 1.548 + j * 0.453
      f.box(x, 46.174, 0.134, 0.139, 1.298, 0.242, buff)
      for (let y of [46.155, 46.261, 47.364]) f.box(x, y, 0.183, 0.214, 0.086, 0.279, ivory)
      f.box(x, 46.397, 0.266, 0.057, 0.898, 0.06, ivory)
    }
    f.box(s * 1.548, 46.317, 0.096, 1, 0.089, 0.224, ivory)
  }
  // Three projecting ground-floor windows and their polygonal parapet.
  const ring = [
    [0.11, 63.27],
    [0.35, 61.76],
    [-0.66, 60.18],
    [-2.56, 59.67],
    [-4.03, 60.65],
    [-4.43, 62.06],
  ]
  for (let i = 0; i < 5; i++) {
    const e = elevation(ring[i], ring[i + 1])
    const h = e.grade(0) - 0.141,
      w = e.w
    e.box(0, h, 0.052, w + 0.024, 37.002 - h, 0.123, cream, 250)
    if (i > 0 && i < 4) {
      const width = w - 0.252
      glass(e, 0, h + 0.375, 0.129, width, 3.183, 2, 1, 0x4e5660)
      e.box(0, 35.571, 0.168, width, 1.14, 0.112, pale)
      e.box(0, 35.559, 0.236, width, 0.079, 0.127, grey)
      e.box(0, 36.668, 0.212, width, 0.093, 0.142, ivory)
      for (let k = 0; k < 20; k++) {
        const edge = (i) => e.point(0.174 * cos((i * pi) / 10), 36.183 + 0.174 * sin((i * pi) / 10), 0.25)
        beam(edge(k), edge(k + 1), 0.026, 0x2a3844)
      }
      motif(e, 0, 35.771, 0.246, width * 0.788, 0.143, 'hotel', 0x3d3734)
      e.box(0, h + 0.357, 0.093, width + 0.213, 0.083, 0.268, buff)
      e.box(0, h + 0.368, 0.174, 0.065, 35.563 - h - 0.368, 0.076, buff)
      for (let s of both) e.box(s * (width * 0.5 + 0.054), h, 0.109, 0.163, 36.785 - h, 0.227, ivory)
      const p = e.point
      quad(
        p(-0.135, 36.196, 0.249),
        p(0, 36.05, 0.249),
        p(0.135, 36.196, 0.249),
        p(0, 36.331, 0.249),
        0x26364d,
      )
      for (let s of both) post(...e.point(s * (w * 0.5 - 0.057), h, 0.192), 0.102, 36.91 - h, buff, 10)
    }
    e.box(0, 36.799, 0.056, w + 0.247, 0.168, 0.395, buff)
    e.box(0, 36.958, 0.071, w + 0.258, 0.122, 0.473, ivory)
    if (i === 0 || i === 4) {
      for (let j = 0; j < 6; j++) baluster(e, w * ((j + 0.5) / 6 - 0.5), 37.07, 0.159)
      e.box(0, 37.755, 0.118, w + 0.085, 0.153, 0.263, ivory)
    } else {
      const b = e.box
      for (let j = 0; j < 7; j++) baluster(e, w * ((j + 0.5) / 7 - 0.5), 37.056, 0.145)
      b(0, 37.742, 0.127, w + 0.141, 0.159, 0.313, ivory)
      post(...e.point(-w * 0.5, 37.082, 0.148), 0.157, 0.822, buff, 8)
    }
  }
}
function hotelDoor(f) {
  const b = f.box,
    y = f.grade(0) - 0.103,
    w = 2.544
  b(0, y, 0.104, w, 35.881 - y, 0.264, 0x282625)
  b(0, y - 0.063, 0.35, 2.596, 0.119, 0.646, buff)
  glass(f, 0, y + 0.163, 0.277, w - 0.221, 2.767, 2, 1, 0x272423)
  for (let u of [-1.142, 0, 1.142]) b(u, y, 0.33, 0.085, 2.947, 0.094, 0x4c3c2c)
  for (let s of both) {
    b(s * 0.126, y + 0.931, 0.419, 0.037, 0.511, 0.076, gold)
    b(s * 1.432, y - 0.005, 0.198, 0.278, 35.757 - y, 0.412, ivory)
    b(s * 1.574, y, 0.225, 0.096, 35.614 - y, 0.447, buff)
    wallLight(f, s * 2.12, 34.037, 0.161)
    for (let j of [0, 1])
      b(s * 1.937, 33.516 + j * 0.273, 0.211, 0.42, 0.173, 0.049, j === 0 ? gold : 0x383435)
  }
  // Square-headed doors with rounded shoulders and paired scrolls.
  for (let s of both) {
    const point = (j, d, v) =>
      f.point(s * (0.848 + (0.437 + d) * cos((j * pi) / 24)), 35.439 + (0.437 + d) * sin((j * pi) / 24), v)
    for (let j = 0; j < 12; j++) {
      const end = f.point(s * 1.284, 35.881, 0.352)
      tri(point(j, 0, 0.352), point(j + 1, 0, 0.352), end, buff)
      quad(
        point(j, 0, 0.39),
        point(j + 1, 0, 0.39),
        point(j + 1, 0.101, 0.433),
        point(j, 0.101, 0.433),
        ivory,
      )
      quad(
        point(j, 0.103, 0.417),
        point(j + 1, 0.103, 0.417),
        point(j + 1, 0.183, 0.454),
        point(j, 0.183, 0.454),
        buff,
      )
    }
    for (let side of both) {
      const stem = (i) =>
        f.point(
          s * (0.36 + 0.169 * cos((pi * i) / 11)),
          36.216 + 0.124 * sin((pi * i) / 11) + side * 0.132,
          0.447,
        )
      for (let j = 0; j < 22; j++) beam(stem(j), stem(j + 1), 0.027, buff)
    }
    rosette(f, s * 0.664, 36.184, 0.396, 0.149)
    b(s * 1.734, 35.789, 0.277, 0.326, 0.597, 0.493, ivory)
    for (let j = 0; j < 6; j++) b(s * 1.734, 35.572 + j * 0.155, 0.251, 0.381, 0.066, 0.411, buff)
    rosette(f, s * 1.731, 35.865, 0.524, 0.187)
    b(s * 1.308, y, 0.348, 0.089, 35.463 - y, 0.131, buff)
  }
  b(0, 35.871, 0.332, 1.715, 0.141, 0.201, cream)
  b(0, 36.001, 0.234, 2.816, 0.57, 0.274, cream)
  rosette(f, 0, 36.224, 0.452, 0.276)
  b(0, 36.58, 0.286, 3.576, 0.112, 0.592, buff)
  b(0, 36.686, 0.296, 3.688, 0.101, 0.656, ivory)
  motif(f, 0, 35.133, 0.343, 2.298, 0.617, 'palm')
  motif(f, 0, 34.733, 0.397, 2.014, 0.268, 'hotel', 0xe2ba75)
  stoneBalcony(f, 0, 37.045, 0.138, 3.618)
}
function hugoStreet() {
  for (const [f, n] of [
    [places.hugo, 3],
    [places.south, 4],
    [places.porch, 1],
    [places.lane, 5],
    [places.annexe, 2],
  ]) {
    const b = f.box,
      w = f.w / n,
      entrance = f === places.porch,
      lane = f === places.lane || f === places.annexe
    hotelCornice(f, f === places.annexe ? 49.888 : 48.064)
    if (entrance) {
      hotelDoor(f)
      b(0, 48.025, 0.019, 5.097, 1.955, 0.264, stoneColor(1))
      for (let s of both) {
        b(s * 2.287, 47.965, 0.108, 0.415, 2.114, 0.337, ivory)
        urn(f, s * 2.287, 50.09, 0.131, 1.135)
      }
      arch(f, 0, 49.786, 0.211, 4.78, 0.971)
      // A solid tympanum under the arch, with a central cartouche.
      for (let i = 0; i < 24; i++) {
        const p = (j, h) =>
          f.point(4.78 * (j / 24 - 0.5), 49.805 + h * 0.971 * (1 - (j / 12 - 1) ** 2), 0.291)
        quad(p(i, 0), p(i + 1, 0), p(i + 1, 1), p(i, 1), cream)
      }
      for (let s of both) {
        const curl = (j) =>
          f.point(
            s * (0.842 + (0.446 - 0.014 * j) * cos((j * pi) / 9)),
            49.212 + (0.523 - 0.014 * j) * sin((j * pi) / 9),
            0.372,
          )
        for (let j = 0; j < 25; j++) beam(curl(j), curl(j + 1), 0.076, ivory, 7)
        rosette(f, s * 1.65, 49.253, 0.177, 0.294)
        rosette(f, s * 1.65, 48.732, 0.177, 0.137)
        for (let j = 0; j < 4; j++) b(s * 1.988, 48.047 + j * 0.455, 0.178, 0.268, 0.414, 0.199, buff)
      }
      b(0, 48.292, 0.181, 4.73, 0.114, 0.348, ivory)
      rosette(f, 0, 49.752, 0.512, 0.683)
      for (let j = 0; j < 28; j++) {
        const p = (i) => f.point(0.669 * cos((i * pi) / 14), 49.759 + 0.811 * sin((i * pi) / 14), 0.466)
        beam(p(j), p(j + 1), 0.054, ivory)
      }
      rosette(f, 0, 48.794, 0.412, 0.174)
      urn(f, 0, 50.952, 0.136, 1.515)
    }
    for (let i = 0; i < n; i++) {
      const u = w * (i + 0.5 - n / 2),
        y = f.grade(u) - 0.218
      if (!entrance) {
        const width = lane ? 1.396 : 1.824
        const top = 36.195
        const bottom = lane && i === 1 ? y : y + 0.982
        b(u, bottom, 0.102, width, top - bottom, 0.148, dusk)
        glass(f, u, bottom + 0.046, 0.191, width - 0.134, top - bottom - 0.156, 2, 1, 0x747570)
        if (!lane) {
          b(u, bottom + 0.042, 0.203, width - 0.163, top - bottom - 0.156, 0.053, 0x8e8b77, 251)
          b(u, top - 0.723, 0.254, width - 0.154, 0.063, 0.061, 0x504b3e)
          b(u, top - 0.634, 0.246, width - 0.162, 0.484, 0.049, 0x53554d)
          b(u, bottom, 0.097, w - 0.046, 0.157, 0.277, cream)
        }
        b(u, bottom, 0.256, 0.069, top - bottom, 0.054, iron)
        for (let s of both)
          b(u + s * (width / 2 + 0.104), bottom - 0.084, 0.136, 0.174, top - bottom + 0.256, 0.208, buff)
        b(u, bottom - 0.202, 0.111, width + 0.531, 0.211, 0.381, cream)
        arch(f, u, top, 0.132, width + 0.41, 0.251)
        if (!lane || i % 2 === 0) rail(f, u, 37.092, Math.min(w - 0.081, 3.15), 0.122, 0.674, 'lyre')
        if (!lane || i % 2 === 0) for (let s of both) consoleStone(f, u + s * 0.951, 36.951, 0.156)
        ashlar(f, u - w * 0.5 + 0.231, y, 0.034, 0.596, 36.808)
      }
      for (const [j, h] of [37.203, 41.084, 44.836].entries()) {
        const ht = j < 2 ? 2.652 : 2.193
        const width = entrance ? 1.688 : lane ? 1.14 : 1.294
        bay(f, u, h, 0.081, width, ht, 'hotel')
        if (j !== 0) {
          if (entrance && j === 2) stoneBalcony(f, 0, h - 0.161, 0.094, 3.184, true)
          else {
            const d = lane ? 0.332 : 0.608
            rail(f, u, h - 0.134, Math.min(w - 0.31, 2.342), 0.129, d, 'lyre')
            for (let s of both) consoleStone(f, u + s * 0.781, h - 0.295, 0.142, d)
          }
        }
      }
      if (!lane) {
        const size = 1.442
        if (i && !entrance) {
          if (f === places.hugo && i === 1)
            post(...f.point(u - w * 0.5 - 0.576, 32.522, 0.297), 0.047, 13.714, 0x988877, 8)
          for (let h of [40.485, 44.391]) {
            rosette(f, u - w * 0.5, h, 0.147, 0.182)
            rosette(f, u - w * 0.5, h - 0.339, 0.145, 0.103)
            for (let s of both)
              beam(
                f.point(u - w * 0.5, h - 0.344, 0.149),
                f.point(u - w * 0.5 + s * 0.143, h - 0.071, 0.223),
                0.038,
                buff,
              )
          }
          motif(f, u - w * 0.5, 46.561, 0.161, size, 0.653, 'roses')
          for (let y of [46.434, 47.231]) b(u - w * 0.5, y, 0.118, size + 0.166, 0.11, 0.209, ivory)
          for (let s of both)
            b(u - w * 0.5 + s * (size * 0.5 + 0.116), 46.243, 0.12, 0.129, 1.106, 0.219, buff)
        }
        if (entrance) {
          for (let s of both) motif(f, s * 1.728, 46.554, 0.146, 0.779, 0.723, 'flower')
          arch(f, 0, 47.151, 0.233, 2.94, 0.604)
        }
      }
    }
  }
  // Projecting signs sit between bays, clear of the balcony slabs.
  flag(places.hugo, -5.04, 34.917, 'banner')
  flag(places.south, -3.78, 34.56, 'theatre')
}
function flag(f, x, y, name) {
  const w = 0.849,
    top = y + 3.211
  for (let h of [y, top]) {
    f.box(x, h, 0.674, 0.064, 0.072, 1.342, iron)
    f.box(x, h - 0.086, 0.158, 0.155, 0.211, 0.197, grey)
    for (let i = 0; i < 4; i++) f.box(x, h - 0.054, 0.391 + 0.27 * i, 0.104, 0.167, 0.052, buff)
  }
  f.box(x, y + 0.05, 0.79, 0.083, top - y - 0.055, w, 0x382f2c)
  for (let s of both) {
    const e = elevation(f.p(x, 0.79 + (s * w) / 2), f.p(x, 0.79 - (s * w) / 2))
    motif(e, 0, y + 0.109, 0.055, 3.036, 0.816, name, 0xf2e6c8, true)
  }
}

// The shop wraps onto Maguelone as a row of blind arched windows. All
// transoms stay level as the plinth gets taller downhill.
function arcade(f, u, i) {
  const b = f.box,
    y = f.grade(u) - 0.145,
    r = 1.052,
    base = 36.357
  b(u, y, 0.043, r * 2, base - y, 0.094, 0x364441)
  b(u, y + 0.224, 0.109, r * 2 - 0.127, base - y - 0.225, 0.057, i % 2 ? 0x7d918b : 0x879793, 251)
  b(u, y, 0.112, r * 2 + 0.109, 0.361, 0.199, grey)
  for (let s of both) {
    b(u + s * (r + 0.091), y, 0.095, 0.202, base - y, 0.217, buff)
    b(u + s * (r - 0.045), y, 0.135, 0.076, base - y, 0.087, iron)
  }
  const p = (i, k, v) => f.point(u + (r + k) * cos((i * pi) / 18), base + (r + k) * sin((i * pi) / 18), v)
  for (let j = 0; j < 18; j++) {
    tri(p(j, 0, 0.105), p(j + 1, 0, 0.105), f.point(u, base, 0.105), 0x38434b)
    quad(p(j, 0, 0.113), p(j + 1, 0, 0.113), p(j + 1, 0.018, 0.209), p(j, 0.018, 0.209), grey)
    quad(
      p(j, 0.018, 0.21),
      p(j + 1, 0.018, 0.21),
      p(j + 1, 0.239, 0.206),
      p(j, 0.239, 0.206),
      j % 2 ? cream : ivory,
    )
  }
  for (let k = 1; k < 6; k++) beam(f.point(u, base, 0.129), p(k * 3, 0, 0.129), 0.023, iron)
  for (let k = 0; k < 5; k++) b(u, y + 0.375 + k * 0.069, 0.149, 1.88, 0.031, 0.039, 0x6c7b74)
  b(u, base - 0.436, 0.135, r * 2 - 0.151, 0.618, 0.044, 0xe7e3d9)
  letters(f, u, base - 0.414, 0.167, 1.802, 0.487, 3, red)
  for (let h of [-0.492, 0.149]) b(u, base + h, 0.159, r * 2, 0.066, 0.071, iron)
  b(u, 37.308, 0.168, 0.264, 0.357, 0.237, ivory)
}
function storefront(f, x, w, top) {
  const b = f.box,
    y = Math.min(f.grade(x - w * 0.46), f.grade(x + w * 0.46)) - 0.106
  b(x, y, 0.058, w, top - y, 0.148, 0x262629)
  const n = Math.round(w / 1.532)
  for (let j = 0; j < n; j++) {
    const u = x + w * ((j + 0.5) / n - 0.5)
    glass(f, u, y, 0.16, w / n - 0.095, top - y - 0.878, 1, 1, 0x546468)
    b(u - w / n / 2, y, 0.158, 0.09, top - y, 0.102, iron)
    b(u, y + 0.137, 0.174, w / n, 0.103, 0.089, 0x343434)
    if (Math.abs(j + 0.5 - n / 2) < 1)
      b(u + ((Math.sign(n / 2 - j) * w) / n) * 0.401, y + 0.979, 0.225, 0.044, 0.619, 0.048, grey)
  }
  b(x, top - 0.856, 0.155, w, 0.862, 0.207, 0x323035)
  b(x, top - 0.061, 0.193, w + 0.045, 0.074, 0.336, dusk)
  b(x, top - 0.861, 0.183, w, 0.065, 0.251, dusk)
  b(x, top - 1.125, 0.188, w, 0.057, 0.084, 0x393c3a)
  b(x, top - 0.906, 0.186, w, 0.059, 0.068, grey)
  for (let s of both) b(x + s * w * 0.486, y, 0.185, 0.137, top - y, 0.159, iron)

  letters(f, x, top - 0.769, 0.275, Math.min(w - 0.356, 3.484), 0.528, 3, red)
}
function shopDoor(f, u) {
  const b = f.box,
    y = f.grade(u) - 0.104
  b(u, y, 0.081, 1.907, 36.721 - y, 0.171, 0x37433e)
  for (let s of both) {
    const a = u + s * 0.433
    b(a, y + 0.124, 0.182, 0.799, 2.47, 0.052, 0x47514a)
    for (let k = 0; k < 2; k++) {
      b(a, y + 0.25 + k * 0.745, 0.216, 0.632, 0.638 + k * 0.936, 0.061, 0x26302d)
      b(a, y + 0.337 + k * 0.74, 0.254, 0.488, 0.47 + k * 0.945, 0.043, 0x414b43)
    }
    b(u + s * 0.121, y + 1.085, 0.289, 0.046, 0.253, 0.077, gold)
    ashlar(f, u + s * 1.061, y, 0.146, 0.296, 36.835)
  }
  const h = y + 2.784
  b(u, h - 0.137, 0.183, 1.912, 0.164, 0.198, grey)
  motif(f, u, h, 0.191, 1.818, 36.699 - h, 'palm', 0xcdaf7b)
  arch(f, u, 36.879, 0.138, 2.498, 0.368)
  wallLight(f, u + 1.39, 35.616, 0.179)
}
function monoprix() {
  for (let [f, n] of [
    [places.square, 5],
    [places.tram, 9],
  ]) {
    const w = f.w / n,
      front = f === places.square,
      b = f.box
    const side = front ? 1 : -1,
      end = side * (f.w * 0.5 - 0.33)
    const ground = Math.min(f.grade(-f.w / 2), f.grade(f.w / 2)) - 0.241
    b(0, ground, 0.007, f.w, 38.138 - ground, 0.073, 0xddccaf, 251)
    for (let j = 0; j < n; j++) {
      const u = (j + 0.5 - n / 2) * w
      const rich = front ? j === 4 || j === 0 : j === 0 || j === 5
      if (!front) {
        if (j < 6) arcade(f, u, j)
        if (j === 6 || j === 8) storefront(f, u, w - 0.583, 36.871)
        if (j === 7) shopDoor(f, u)
      }
      for (const [k, [y, h]] of [
        [38.46, 2.624],
        [42.43, 2.449],
        [46.12, 2.007],
        [49.05, 1.867],
      ].entries()) {
        const width = k < 2 ? 1.417 : 1.223
        bay(
          f,
          u,
          y,
          0.078,
          width,
          h,
          k === 0 ? (rich ? 'curved' : 'gable') : k === 1 && rich ? 'curved' : 'plain',
          j + k * 2,
        )
        if (k === 0) {
          for (let s of both) consoleStone(f, u + s * 0.965, 38.152, 0.179, 0.867)
          if (rich) {
            rosette(f, u, 41.455, 0.285, 0.219)
            for (let s of both) rosette(f, u + s * 0.772, 41.233, 0.292, 0.097)
          }
        } else {
          rail(f, u, y - 0.124, k === 1 ? 2.051 : 1.625, 0.142, k === 1 ? 0.503 : 0.17, 'palm')
          if (k === 1) for (let s of both) consoleStone(f, u + s * 0.718, y - 0.306, 0.148, 0.554)
        }
      }
      if (j > 0 && (j === 1 || j === n - 1 || (!front && [5, 6].includes(j)))) {
        const x = u - w * 0.5
        ashlar(f, x, 38.362, 0.071, 0.394, 45.66)
        b(x, 45.626, 0.086, 0.413, 5.769, 0.196, ivory)
        b(x, 45.78, 0.137, 0.527, 0.113, 0.271, buff)
      }
      if (!front && j > 0) ashlar(f, u - w * 0.5, ground, 0.075, 0.533, 37.774)
    }
    for (let s of both) {
      ashlar(f, s * (f.w / 2 - 0.274), ground, 0.08, 0.563, 45.825)
      b(s * (f.w / 2 - 0.275), 45.813, 0.071, 0.556, 5.608, 0.192, cream)
    }
    if (front) {
      b(0, 37.443, 0.094, f.w - 0.962, 0.338, 0.21, dusk)
      for (let s of both) storefront(f, s * (f.w - 0.78) * 0.25, (f.w - 1.974) / 2, 37.481)
      ashlar(f, 0, ground, 0.094, 0.704, 37.757)
    }
    post(...f.point(end - side * 0.323, ground, 0.282), 0.075, 51.682 - ground, 0x776955, 9)
    for (let y of [35.21, 37.061, 39.31, 42.16, 45.664, 48.47, 50.945])
      post(...f.point(end - side * 0.323, y, 0.282), 0.092, 0.107, grey, 9)
    windowCourse(f, 37.855, 0.026, Math.round(f.w / 0.46))
    rail(f, 0, 38.321, f.w, 0.128, 0.826, 'palm', false)
    for (let y of [42.147, 45.803, 48.775]) {
      b(0, y, 0.097, f.w + 0.054, 0.109, 0.245, cream)
      b(0, y + 0.081, 0.122, f.w + 0.092, 0.082, 0.318, ivory)
    }
    windowCourse(f, 51.445, 0.098, Math.round(f.w / 0.309))
    b(0, 51.718, 0.164, f.w + 0.104, 0.172, 0.717, pale)
    b(0, 51.89, 0.164, f.w + 0.081, 0.092, 0.737, grey)
    for (let j = 0; j < 3; j++)
      b(end, 35.766 + j * 0.215, 0.191, 0.428, 0.172, 0.047, j === 0 ? 0x345677 : ivory)
  }
  // Join the two balcony ends at the mitre, including the soffit and rail.
  const a = places.square,
    b = places.tram,
    l = a.p(a.w * 0.5, 0.954),
    r = b.p(-b.w * 0.5, 0.954)
  const c = elevation(l, r)
  rail(c, 0, 38.321, c.w, -0.016, 0.016, 'palm', false)
  const join = (h) => [a.point(a.w * 0.5, h), c.point(-c.w * 0.5, h), c.point(c.w * 0.5, h)]
  for (let h of [38.15, 38.312]) tri(...join(h), cream)
}

function rooflight(rings) {
  const [a, b, c, d] = rings[0]
  polygon(rings, ([x, , z]) => [x, z], 0x617788, 0)
  const point = (u, v) =>
    a.map(
      (x, i) => (1 - v) * (x * (1 - u) + b[i] * u) + v * (d[i] * (1 - u) + c[i] * u) + (i === 1 ? 0.055 : 0),
    )
  for (let i = 0; i <= 6; i++) beam(point(i / 6, 0), point(i / 6, 1), 0.046, 0xb7b0a0)
  for (let v of [0, 0.5, 1]) beam(point(0, v), point(1, v), 0.057, 0xd1caba)
}
export function midiFronts(id, faces) {
  if (id !== 'B140080' && id !== 'B140104') return faces
  const hotel = id === 'B140104'
  tier(1)
  if (hotel) {
    frontHotel()
    hugoStreet()
    beam([-2.3, 49.2, 63.61], [-6.27, 51.75, 82.03], 0.115, 0xd18e64, 8)
  } else monoprix()
  tier(0)
  return faces.map(([kind, rings], i) => {
    const panel = hotel
      ? [53, 55, 56, 76, 78, 130].includes(i) || (i >= 81 && i <= 108)
      : i === 19 || i === 28
    if (kind === 'W' && panel) {
      wall(rings, hotel)
      return ['modelled', rings]
    }
    if (kind === 'R') {
      if (hotel && i >= 10 && i <= 38) polygon(rings, ([x, , z]) => [x, z], cream, 250)
      else if (hotel ? [110, 111, 113].includes(i) : i === 48) rooflight(rings)
      else return [kind, rings]
      return ['modelled', rings]
    }
    return [kind, rings]
  })
}
