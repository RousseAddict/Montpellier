import { frame, pi, quad, tri, beam, post, g, hyp, lathe, box, tier, cos, sin } from './mesh.mjs'
import { letters } from './signs.mjs'
const silver = 0xd0d0c9,
  cream = 0xf1e4c8,
  gold = 0xc09e61,
  metal = 0x3c4346,
  glass = 0x436276,
  stone = 0xd8c4a5
const mall = frame(363.53, -55.3, 0.193)
const west = frame(...mall.p(0, 7), pi / 2 + 0.193)
const east = frame(553.85, -8.44, -pi / 2 + 0.084)

// The 2020 survey already includes the glazed surface. Remove its old
// facets and close the new spring lines against the two roof terraces.
export function oldGlazing(type, rings) {
  const pts = rings[0].map(([x, y, z]) => [
    (x - 363.53) * 0.98143 + (z + 55.3) * 0.1918,
    -(x - 363.53) * 0.1918 + (z + 55.3) * 0.98143,
    y,
  ])
  const lo = (i) => Math.min(...pts.map((p) => p[i])),
    hi = (i) => Math.max(...pts.map((p) => p[i]))
  if (hi(2) < 49.3 || lo(0) > 150 || lo(1) > 24.35 || hi(1) < -2.4) return false
  if (type === 'W' && lo(0) > 3.1 && hi(0) < 3.65 && lo(2) < 21 && hi(2) > 52) return true
  return lo(2) > 45 && lo(1) > -3 && hi(1) < 24.4 && hi(0) < 150 && lo(0) > -8.5
}
function pane(f, u, v, y, w, h, k = 30, m = 1, n = 1, c = glass) {
  const p = f.point
  quad(p(u - w / 2, y, v), p(u + w / 2, y, v), p(u + w / 2, y + h, v), p(u - w / 2, y + h, v), c, k, 0, 0, m, n)
}
function roof() {
  // Cross sections at 2 m spacing from the IGN surface model, with the
  // raked end at the west and the change of span above the main gallery.
  const sections = [
    [-1.15, 50.64, 52.28, 53.58, 52.92, 52.52],
    [9, 50.45, 51.92, 52.78, 52.68, 52.2],
    [23, 49.92, 51.54, 52.35, 52.47, 52.03],
    [37, 51.03, 52.35, 52.87, 52.86, 52.4],
    [46, 52.07, 53.65, 54.74, 54.18, 52.78],
    [56, 52.79, 54.68, 55.87, 55.31, 52.94],
    [76, 50.67, 53.31, 55.68, 55.45, 53.76],
    [97, 50.41, 53.18, 55.61, 55.48, 53.84],
    [116, 52.33, 54.04, 55.94, 55.67, 53.94],
    [131, 51.65, 54.29, 55.49, 56.21, 53.99],
    [149, 49.53, 52.27, 54.49, 54.93, 53.99],
  ]
  function P(u, v, add = 0) {
    const i = Math.max(
        1,
        sections.findIndex((r) => r[0] >= u),
      ),
      a = sections[i - 1],
      b = sections[i]
    const t = (u - a[0]) / (b[0] - a[0])
    const row = (j) => a[j] + t * (b[j] - a[j])
    const s = Math.max(0, Math.min(3.9999, (v + 1.55) / 6.39)),
      k = Math.floor(s),
      r = s - k
    const m = (j) => row(Math.min(5, Math.max(1, j + 1)))
    const height =
      m(k) * (1 - r) + m(k + 1) * r + r * (1 - r) * 0.4 * ((m(k) - m(k - 1)) * (1 - r) + (m(k + 1) - m(k + 2)) * r)
    return mall.point(u - 0.41 * v, height + add, v)
  }
  let lo = -1.55
  for (let i = 0; i < 29; i++) {
    const left = -1.15 + (i * 150.15) / 29,
      right = -1.15 + ((i + 1) * 150.15) / 29
    const hi = i < 9 ? 16.04 : 24.02
    for (let j = 0; j < (i < 9 ? 11 : 16); j++) {
      const v = lo + (j * (hi - lo)) / (i < 9 ? 11 : 16),
        t = lo + ((j + 1) * (hi - lo)) / (i < 9 ? 11 : 16)
      const a = P(left, v),
        b = P(right, v),
        c = P(right, t),
        d = P(left, t)
      quad(a, b, c, d, glass, 34, 0, 0, 3, 1)
      if (i === 0 || i === 28 || (i === 9 && j >= 11)) {
        const edge = i === 28 ? right : left
        if (i !== 0) {
          const k = P(edge, v),
            l = P(edge, t)
          quad(k, l, [l[0], 45.05, l[2]], [k[0], 45.05, k[2]], glass, 30)
        }
        beam(P(edge, v, 0.04), P(edge, t, 0.04), 0.124, silver)
      }
      beam(a, b, 0.039, metal, 4)
    }
    // Each pair of braces runs right out to the eaves, with no loose ends.
    for (let sign of [-1, 1]) {
      for (let half = 0; half < 2; half++) {
        const t0 = half ? 0.5 : 0
        function rib(t) {
          return P(left + (right - left) * (sign === 1 ? t : 1 - t), lo + ((hi - lo) * (half + t)) / 2, 0.108)
        }
        for (let j = 0; j < 10; j++) beam(rib(j / 10), rib((j + 1) / 10), 0.14, 0xf4f5ed, 6)
      }
    }
    for (let v of [lo, hi]) {
      let a = P(left, v),
        b = P(right, v)
      beam(a, b, 0.215, silver)
      if (i === 0) continue
      quad(a, b, [b[0], 45.06, b[2]], [a[0], 45.06, a[2]], 0xbab9ae)
      for (let h of [-0.42, -0.78, -1.15]) beam(P(left, v, h), P(right, v, h), 0.071, silver, 4)
    }
  }
  // Open metal-edged soffit beneath the projecting glass.
  for (let j = 0; j < 11; j++) {
    let v = lo + (j * 17.59) / 11,
      t = lo + ((j + 1) * 17.59) / 11
    const a = P(3.14 + 0.41 * v, v),
      b = P(3.14 + 0.41 * t, t)
    const A = west.point(v - 7, 46.4, -3.14),
      B = west.point(t - 7, 46.4, -3.14)
    quad(A, B, b, a, glass, 34, 0, 0, 1, 2)
    beam(A, a, 0.061, silver)
    beam(a, b, 0.115, silver)
    if (j === 0 || j === 10) {
      const k = j === 0 ? v : t
      beam(P(-1.15, k), west.point(k - 7, 46.9, -3.14), 0.116, silver)
      quad(
        west.point(k - 7, 46.72, -3.15),
        west.point(k - 7, 46.72, -9),
        P(9 + 0.41 * k, k),
        P(3.15 + 0.41 * k, k),
        0xc1bfad,
      )
    }
  }
}
function doors(f, u, y, v, width, count) {
  const w = width / count
  for (let i = 0; i < count; i++) {
    let x = u - width / 2 + (i + 0.5) * w
    pane(f, x, v, y, w, 3.57, 30, 1, 1, 0x152831)
    f.box(x - w / 2, y, v + 0.06, 0.099, 3.82, 0.14, metal)
    f.box(x, y + 0.06, v + 0.067, w, 0.15, 0.11, metal)
    f.box(x, y + 2.64, v + 0.079, w, 0.098, 0.097, silver)
    f.box(x, y + 1.14, v + 0.12, 0.78 * w, 0.044, 0.058, silver)
    f.box(x + w * 0.39, y + 0.76, v + 0.134, 0.043, 0.77, 0.043, cream)
  }
  f.box(u, y + 3.49, v + 0.05, width, 0.23, 0.18, metal)
}
function forecourt() {
  const f = west,
    b = f.box,
    p = f.point,
    y = 35.31
  // The gold return projects in front of a two-storey glass curtain.
  pane(f, 0, -3.08, y, 16.98, 11.21, 34, 7, 4)
  b(0, 33.7, -3.23, 17, 1.66, 0.26, metal)
  for (let j = -3; j <= 3; j++) b(j * 2.42, y, -3.03, 0.106, 15.28, 0.136, silver)
  for (let h of [5.2, 7.11, 9.39, 11.16]) b(0, y + h, -3.02, 17, 0.117, 0.187, silver)
  doors(f, -0.1, y, -2.73, 16.68, 11)
  for (let j = 0; j < 11; j++) {
    let x = -8.45 + j * 1.535
    quad(p(x, 38.94, -2.84), p(x + 1.54, 38.94, -2.84), p(x + 1.54, 40.81, -1.39), p(x, 40.81, -1.39), 0x193446, 30)
    beam(p(x, 38.94, -2.76), p(x, 40.86, -1.27), 0.072, silver)
  }
  b(-1.9, 40.83, 0.04, 23.66, 0.88, 6.72, 0xaaa9a1)
  pane(f, -1.9, 3.413, 40.83, 23.7, 0.89, 30, 18, 1, 0x959b9d)
  for (let u = -13; u < 10; u += 1.21) {
    b(u, 41.69, 3.21, 0.035, 1.08, 0.045, silver)
    b(u, 40.807, 2, 0.17, 0.055, 0.18, 0xffedbd, 24)
  }
  for (let h of [41.82, 42.57, 42.72]) b(-1.8, h, 3.21, 23.54, 0.049, 0.043, silver)
  letters(f, 0.15, 47.65, -2.9, 11.54, 1.72, 0)
  letters(f, 0.41, 45.16, -2.89, 8.1, 2.36, 1)
  letters(f, 1.15, 43.2, -2.88, 8.33, 2.65, 2)
  // Directory and projecting media box.
  b(-9.62, 43.36, 1.63, 6.23, 4.02, 1.3, gold, 35)
  pane(f, -9.62, 2.32, 43.5, 5.96, 3.74, 0, 1, 1, 0x1b304c)
  letters(f, -9.62, 44.78, 2.35, 5.06, 0.93, 0)
  b(-10.08, y, 1.68, 3.72, 4.86, 0.42, gold, 35)
  const board = frame(...mall.p(0.88, -16.98), 2.125)
  board.box(0, 37.46, 0.31, 5.3, 7.72, 0.47, 0x222426)
  for (let [i, r] of [3, 8, 4, 5].entries()) {
    letters(board, 0, 43.59 - i * 1.62, 0.57, r === 8 ? 2.2 : 4.07, 1.09, r)
    board.box(0, 43.37 - i * 1.62, 0.59, 4.84, 0.049, 0.1, metal)
  }
  for (let u of [-9.76, 9.35])
    for (let t of [0, 1]) {
      const [x, z] = f.p(u, 5.39 + t * 1.74)
      post(x, g(x, z), z, 0.18, 1.14, metal, 10)
      post(x, g(x, z) + 1.07, z, 0.18, 0.08, silver, 10)
    }
  for (let u of [-8.19, -4.13, 0, 4.13, 8.19]) {
    beam(p(u, 38.91, -2.71), p(u, 40.86, -0.93), 0.105, silver)
    beam(p(u, 40.76, -1), p(u, 40.76, 3.48), 0.104, silver)
  }
  for (let h of [41.74, 42.8]) {
    for (let k = 0; k < 23; k++) b(k - 12.77, h, 3.29, 0.93, 0.036, 0.065, silver)
  }
  for (let u of [-7, 6.85]) {
    b(u, 35.13, -1.21, 0.661, 4.91, 0.633, metal)
    b(u, 36.29, -0.852, 0.482, 1.37, 0.052, 0x778fa2, 9)
    b(u, 38.23, -0.852, 0.52, 0.132, 0.077, 0xeff1dd, 24)
  }
  for (let i = 0; i < 5; i++) b(-7.42 + 3.58 * i, 40.61, 1.67, 1.16, 0.051, 0.25, 0xfff8cd, 24)
  // Gold screen jointing at the changes of plane.
  for (const [a, c] of [
    [
      [4.7, -26.8],
      [-2.7, -7.2],
    ],
    [
      [-2.7, -7.2],
      [-1.2, -1.4],
    ],
    [
      [3, 15.4],
      [12.1, 51.9],
    ],
  ]) {
    for (let h = 35.32; h < 47.3; h += 2.315)
      beam(mall.point(a[0], h, a[1]), mall.point(c[0], h, c[1]), 0.069, 0x735d3d)
  }
}
export function polygone() {
  roof()
  forecourt()
}
export { topCornice, arcade }
function topCornice(f, w, y, v) {
  for (let [offset, rise, thick, depth] of [
    [0, 0, 0.15, 0.42],
    [0.06, 0.15, 0.32, 0.62],
    [0.22, 0.47, 0.13, 0.87],
    [0.42, 0.6, 0.13, 1.07],
  ])
    f.box(0, y + rise, v + depth / 2, w + 2 * offset, thick, depth, cream)
  for (let t = -w / 2 + 0.23; t < w / 2; t += 0.42) f.box(t, y + 0.34, v + 0.62, 0.21, 0.24, 0.34, stone)
}
function arcade(f, n, w, v, y, h) {
  pane(f, 0, v, y, w, h, 39, n / 4, 1, 0xe8d6b3)
  for (let j = 0; j < n; j++) {
    const center = ((j + 0.5 - n / 2) * w) / n,
      r = (w / n) * 0.4
    for (let i = 0; i < 14; i++) {
      let a = (pi * i) / 14,
        b = (pi * (i + 1)) / 14
      const p = (angle, d) =>
        f.point(center + cos(angle) * d, y + h * 0.673 + (sin(angle) * h * 0.28 * d) / r, v + 0.088)
      quad(p(a, r), p(b, r), p(b, r + 0.19), p(a, r + 0.19), cream)
    }
    f.box(center - w / (2 * n), y, v + 0.101, 0.34, h * 0.71, 0.29, stone)
    f.box(center - w / (2 * n), y + h * 0.652, v + 0.127, 0.71, 0.22, 0.41, cream)
    // Radial glazing bars meet the springing line of the fanlight.
    const spring = y + h * 0.673
    f.box(center, spring, v + 0.095, r * 2, 0.104, 0.102, silver)
    for (let k = 1; k < 6; k++) {
      const a = (pi * k) / 6
      beam(
        f.point(center, spring, v + 0.095),
        f.point(center + r * cos(a), spring + h * 0.28 * sin(a), v + 0.095),
        0.037,
        silver,
        4,
      )
    }
    for (let s of [-1, 1]) f.box(center + s * r * 0.52, y + 0.07, v + 0.092, 0.063, h * 0.665, 0.089, silver)
    f.box(center, y + 0.054, v + 0.186, r * 2.16, 0.166, 0.342, cream)
    f.box(center, y + h * 0.938, v + 0.118, 0.277, 0.36, 0.268, cream)
  }
}
function stair(f, sign, v, y) {
  for (let run = 0; run < 3; run++) {
    const u = 8.87 + run * 7.94
    for (let i = 0; i < 13; i++) {
      const offset = u + i * 0.44
      const landing = i === 12
      const height = 2.32 * (run + (i + 1) / 13)
      const len = landing ? 2.67 : 0.449
      f.box(sign * (offset + len / 2), y - 0.06, v, len, height + 0.06, 4.24, stone)
      f.box(sign * (offset + len / 2), y + height - 0.055, v, len, 0.076, 4.27, cream)
    }
    for (let side of [-1, 1]) {
      const p = (a, b, depth) =>
        f.point(sign * (u + a), y + run * 2.32 + b + Math.min(a / 5.28, 1) * 2.32, v + side * 2.09 + depth)
      for (let [x1, x2] of [
        [0, 5.28],
        [5.28, 7.94],
      ]) {
        for (let d of [-0.17, 0.17]) quad(p(x1, -0.14, d), p(x1, 1, d), p(x2, 1, d), p(x2, -0.14, d), stone)
        quad(p(x1, 1, -0.17), p(x1, 1, 0.17), p(x2, 1, 0.17), p(x2, 1, -0.17), cream)
        beam(p(x1, 1.025, 0), p(x2, 1.025, 0), 0.071, cream)
      }
      f.box(sign * u, y + 2.32 * run, v + side * 2.09, 0.48, 1.27, 0.52, stone)
    }
  }
}
function shrub(f, u, v, y, s) {
  let [x, z] = f.p(u, v)
  lathe(
    x,
    y,
    z,
    [
      [s * 0.5, 0],
      [s, 0.4 * s],
      [s * 0.82, s],
      [0, 1.28 * s],
    ],
    0x5b6934,
    8,
  )
}
function palm(f, u, v, y) {
  const [x, z] = f.p(u, v)
  f.box(u, y, v, 1.69, 1.07, 1.69, 0x585849)
  post(x, y + 1, z, 0.21, 3.51, 0x84634b, 8, 0.15)
  for (let i = 0; i < 19; i++) {
    const a = i * 2.4
    let start = [x, y + 4.41, z]
    for (let j = 1; j <= 7; j++) {
      const t = j / 7,
        r = t * (1.55 + (i % 3) * 0.32),
        h = y + 4.41 + t * (2.66 - (i % 4) * 0.49) - t * t * 2.01
      const end = [x + r * cos(a), h, z + r * sin(a)]
      for (let side of [-1, 1]) {
        let d = 0.29 * sin(t * 3.12) * side
        tri(start, end, [end[0] - d * sin(a), end[1] - 0.135, end[2] + d * cos(a)], i % 3 ? 0x637847 : 0x394f2c)
      }
      start = end
    }
  }
}
// Les Échelles de la Ville. Surveyed terraces at 27.8, 35 and 42.5 m NGF.
function archedWindow(f, u, v, y, h, r) {
  const p = f.point
  const sill = y + h - r
  const arc = (i, rad) => p(u + cos((pi * i) / 20) * rad, sill + sin((pi * i) / 20) * rad, v + 0.045)
  pane(f, u, v, y, 2 * r, h - r, 30, 2, 2, 0x213440)
  for (let i = 0; i < 20; i++) {
    tri(p(u, sill, v + 0.03), arc(i, r), arc(i + 1, r), 0x364751, 9)
    quad(arc(i, r), arc(i + 1, r), arc(i + 1, r + 0.192), arc(i, r + 0.192), i % 3 ? cream : stone)
    beam(arc(i, r + 0.21), arc(i + 1, r + 0.21), 0.045, cream)
  }
  for (let s of [-1, 1]) f.box(u + s * (r + 0.1), y, v + 0.095, 0.2, h - r, 0.176, cream)
  for (let dx of [-0.48, 0, 0.48])
    f.box(u + dx * r, y, v + 0.092, 0.081, h - r + r * Math.sqrt(1 - dx * dx), 0.16, silver)
  for (let yy of [y + 1.18, sill]) f.box(u, yy, v + 0.097, 2 * r, 0.089, 0.177, silver)
  f.box(u, y + 0.01, v + 0.111, 2 * r + 0.43, 0.156, 0.25, stone)
}
export function echelles() {
  const f = east,
    b = f.box,
    p = f.point,
    ground = 20.85
  // Three terraces terminate 0, 4.3 and 12.4 m from the top gallery.
  // The two runs of stairs occupy different bays of the LiDAR profile.
  b(0, 20, -4.22, 73.58, 22.47, 8.43, stone)
  b(0, 20, 2.12, 73, 14.98, 4.28, stone)
  b(0, 20, 7.46, 73, 7.76, 6.61, stone)
  arcade(f, 21, 73.21, 0.012, 35, 7.14)
  pane(f, 0, 4.29, 27.75, 73, 7.21, 40, 5.25, 1, cream)

  topCornice(f, 73, 41.94, -0.54)
  topCornice(f, 73, 34.78, 3.64)

  for (let s of [-1, 1]) {
    const wing = frame(...f.p(s * 21.88, 0), -pi / 2 + 0.084)
    b(s * 21.88, 20, 11.47, 29.23, 7.76, 1.62, stone)
    pane(wing, 0, 12.32, 20.81, 29.21, 6.91, 40, 2, 1, cream)
    topCornice(wing, 29.24, 27.55, 11.44)
    stair(f, s, 14.56, 20.85)
    stair(f, s, 6.49, 27.81)
    for (let [u, h] of [
      [15.4, 2.04],
      [18.46, 2.9],
      [23.96, 4.33],
      [26.94, 4.67],
      [29.75, 5.0],
    ]) {
      for (let [y, v] of [
        [20.85, 16.846],
        [27.81, 8.776],
      ])
        archedWindow(f, s * u, v, y, h, 1.065)
    }
    for (let i = 0; i < 8; i++) {
      let u = s * (10.6 + i * 3.4)
      b(u, 27.64, 12.22, 3.46, 0.84, 0.42, stone)
      b(u, 34.83, 4.37, 3.46, 0.85, 0.38, stone)
      b(u, 28.42, 12.23, 3.52, 0.13, 0.57, cream)
      b(u, 35.62, 4.38, 3.52, 0.13, 0.56, cream)
      shrub(f, u, 4.08, 35.56, 0.52 + (i % 3) * 0.14)
      shrub(f, u, 11.85, 28.34, 0.56)
      b(u, 28.45, 4.55, 0.39, 5.8, 0.52, cream)
      b(u, 34.29, 4.55, 0.64, 0.352, 0.71, stone)
      b(u, 34.54, 4.55, 0.74, 0.142, 0.81, cream)
      if (i > 1) {
        shrub(f, u, 11.93, 28.37, 0.49)
        shrub(f, u + 0.55, 11.95, 28.37, 0.38)
      }
    }
    for (let u of [11.11, 21.35, 31.73]) {
      b(u * s, 20.77, 16.68, 1.14, 7.54, 1.07, stone)
      b(u * s, 27.06, 16.69, 1.41, 0.29, 1.21, cream)
      b(u * s, 27.58, 16.7, 1.62, 0.43, 1.45, cream)
    }
    const beamFrame = frame(...f.p(s * 21.83, 16.74), -pi / 2 + 0.084)
    topCornice(beamFrame, 26.98, 28.95, 0)
    b(s * 21.85, 27.83, 16.75, 27.25, 1.21, 0.74, stone)
    letters(f, s * 21.9, 28.02, 17.16, 22.62, 0.833, 7, 0x615444)
    palm(f, s * 8.25, 18.78, ground)
    for (let i = 0; i < 5; i++) {
      const [x, z] = f.p(s * (2.12 + i * 4.14), 22.57)
      lathe(
        x,
        g(x, z),
        z,
        [
          [0.16, 0],
          [0.319, 0.145],
          [0.357, 0.34],
          [0.27, 0.554],
          [0, 0.685],
        ],
        cream,
        14,
      )
    }
  }
  // Freestanding portal with split pediment, four piers and an inner glazed wall.
  {
    const f = frame(...east.p(0, -4.48), -pi / 2 + 0.084)
    const b = f.box,
      p = f.point
    b(0, 20, 11.57, 14.02, 18.03, 7.65, stone)
    pane(f, 0, 15.54, 20.84, 8.65, 17.15, 30, 4, 6, 0x2a4550)
    for (let j = -2; j <= 2; j++) b(j * 2.07, 21, 15.59, 0.093, 17.2, 0.097, silver)
    for (let j = 1; j <= 6; j++) b(0, 21 + j * 2.74, 15.63, 8.43, 0.11, 0.12, silver)
    doors(f, 0, ground, 15.83, 8.07, 6)
    letters(f, 0, 33.94, 15.78, 7.7, 1, 0)
    letters(f, -0.13, 31.58, 15.79, 6.88, 2.04, 1)
    letters(f, 0.21, 29.33, 15.8, 7.02, 2.41, 2)
    for (let s of [-1, 1]) {
      b(s * 5.52, ground - 0.25, 15.75, 2.88, 17.51, 2.48, stone)
      for (let u of [4.28, 6.6]) b(u * s, ground, 17.01, 0.46, 16.72, 0.23, cream)
      for (let i = 0; i < 17; i++) b(s * 5.5, ground + 0.95 * i, 17.004, 2.69, 0.03, 0.034, 0x9d8e76)
      b(s * 5.54, 37.02, 16.62, 3.58, 0.56, 1.63, cream)
      const ped = (u, h, z) => p(u * s, h, z)
      for (let z of [15.62, 17.78]) tri(ped(7.4, 39.74, z), ped(1.26, 39.74, z), ped(1.26, 42.45, z), stone)
      for (let h of [39.74, 40.12, 40.34]) {
        let a = ped(7.52, h, 17.91),
          c = ped(1.24, h + 2.67, 17.91)
        beam(a, c, 0.154, cream)
        if (h === 40.34) quad(a, c, ped(1.24, h + 2.67, 15.34), ped(7.52, h, 15.34), cream)
      }
      quad(ped(1.26, 39.74, 15.62), ped(1.26, 42.45, 15.62), ped(1.26, 42.45, 17.78), ped(1.26, 39.74, 17.78), stone)
    }
    b(0, 37.53, 15.76, 14.12, 0.68, 1.59, cream)
    b(0, 37.53, 16.56, 14.72, 1.86, 2.4, stone)
    topCornice(f, 14.88, 39.05, 17.48)
    letters(f, 0, 37.92, 17.8, 13.66, 0.997, 6, 0x59463b)
  }
  for (let j = -5; j <= 5; j++) {
    if (Math.abs(j) < 2) continue
    const [x, z] = f.p(j * 3.25, 26.1)
    post(x, ground - 0.12, z, 0.39, 0.59, 0xd3c5a9, 14, 0.31)
  }
}
