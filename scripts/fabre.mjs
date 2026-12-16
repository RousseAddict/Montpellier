import { frame, polygon, quad, tri, beam, post, lathe, cos, sin, pi, tier, tint } from './mesh.mjs'
import { elevation, both, balcony, pediment, column, iron, ivory, buff, reveal } from './dressed-stone.mjs'
import { school, forecourt } from './fabre-site.mjs'
import { streetHeight, kerb } from './bonne-nouvelle.mjs'
import { photo } from './heritage.mjs'
import { uv } from './plates-photo.mjs'
import { museumPanels } from '../src/fabre.js'

// Opposite directions along the two main street fronts. The 2007 entrance
// sits 5.4 metres below the floor of the elevated courts behind the gate.
const gallery = elevation([110.72, -330.48], [115.71, -363.26])
const ashlar = 0xdac7a9,
  light = 0xe5d5b9,
  oak = 0x78412b,
  lead = 0x706e66,
  clay = 0xcc8964
const pane = 0x4a6069,
  glass = 0x9dabb0,
  brass = 0xb59257
const axes = (n, w, u = 0) => Array.from({ length: n }, (_, i) => u + w * ((i + 0.5) / n - 0.5))
function face(f, x, y, v, w, h, color, m = 0, nx = 1, ny = 1) {
  const p = f.point,
    a = x - w / 2,
    b = x + w / 2
  quad(p(a, y, v), p(b, y, v), p(b, y + h, v), p(a, y + h, v), color, m, 0, 0, nx, ny)
}
function print(f, key, u, y, v, w, h, col = 0xffffff) {
  const [x, t, a, b] = museumPanels[key],
    p = f.point
  quad(
    p(u - w / 2, y, v),
    p(u + w / 2, y, v),
    p(u + w / 2, y + h, v),
    p(u - w / 2, y + h, v),
    col,
    158,
    (x + 2) / 2048,
    1 - (t + b - 2) / 512,
    (x + a - 2) / 2048,
    1 - (t + 2) / 512,
  )
}
function trim(f, y, w = f.w, u = 0, v = 0, d = 0.21) {
  f.box(u, y - 0.065, v + d * 0.32, w, 0.095, d * 0.82, 0xac977d)
  f.box(u, y, v + d * 0.45, w + 0.03, 0.102, d, light)
  f.box(u, y + 0.1, v + d * 0.5, w + 0.05, 0.046, d + 0.047, ivory)
}
function cornice(f, y, w = f.w, u = 0, v = 0) {
  trim(f, y - 0.5, w, u, v, 0.22)
  f.box(u, y - 0.36, v + 0.09, w, 0.33, 0.26, ashlar, 250)
  trim(f, y - 0.11, w + 0.12, u, v, 0.53)
  tier(2)
  for (let x of axes(Math.round(w / 0.41), w, u)) f.box(x, y - 0.31, v + 0.27, 0.16, 0.18, 0.15, buff)
  tier(1)
}
function arc(f, x, y, v, r, rise, band, col, depth = 0.13, fill = 0) {
  const p = (a, s, d) => f.point(x + (r + s) * cos(a), y + (rise + s) * sin(a), v + d)
  for (let i = 0; i < 24; i++) {
    const a = (i * pi) / 24,
      b = ((i + 1) * pi) / 24
    quad(p(a, 0, 0), p(b, 0, 0), p(b, band, 0), p(a, band, 0), tint(col, i % 3 === 0 ? 0.96 : 1))
    for (let k of [0, band]) quad(p(a, k, 0), p(b, k, 0), p(b, k, -depth), p(a, k, -depth), buff)
    if (fill) tri(f.point(x, y, v - depth * 0.6), p(a, 0, -depth * 0.6), p(b, 0, -depth * 0.6), fill)
  }
}
function roundel(f, x, y, v, r, c, n = 18) {
  for (let i = 0; i < n; i++) {
    const p = (j) => f.point(x + r * cos((j * 2 * pi) / n), y + r * sin((j * 2 * pi) / n), v)
    tri(f.point(x, y, v + 0.058), p(i), p(i + 1), c)
  }
}
// A recessed opening. For a pierced wall the surrounding reveal lies behind
// the wall plane. On the retained CityGML walls it starts just above the skin.
function bay(f, u, y, w, h, v = 0, style = 'plain') {
  const b = f.box,
    metal = style === 'bars',
    tall = style === 'bruyas',
    c = metal ? iron : style === 'blue' ? 0x899696 : 0xb7b6a8
  const nx = tall ? 2 : w > 1.54 ? 6 : 4,
    ny = Math.round(h / (tall ? 0.88 : 0.387))
  const rebate = v + 0.043
  face(f, u, y, rebate, w, h, metal ? 0x303738 : tall ? 0x596462 : pane, 136, nx, ny)
  for (let s of both) {
    b(u + s * (w / 2 + 0.058), y - 0.11, v + 0.112, 0.123, h + 0.24, 0.245, reveal)
    b(u + s * (w / 2 + 0.14), y - 0.11, v + 0.212, 0.151, h + 0.24, 0.145, light)
  }
  b(u, y + h + 0.08, v + 0.114, w + 0.41, 0.174, 0.235, 0xac967b)
  b(u, y + h + 0.142, v + 0.193, w + 0.48, 0.084, 0.18, light)
  b(u, y - 0.098, v + 0.129, w + 0.51, 0.132, 0.35, ivory)
  tier(2)
  for (let i = 0; i <= nx; i++)
    b(u + w * (i / nx - 0.5), y, rebate + 0.045, i === nx / 2 ? 0.074 : 0.035, h, 0.06, c)
  for (let i = 0; i <= ny; i++)
    b(u, y + (h * i) / ny, rebate + 0.05, w, i === ny - 2 ? 0.062 : 0.032, 0.055, c)
  if (metal) {
    for (let x of axes(Math.ceil(w / 0.147), w, u)) b(x, y, v + 0.179, 0.025, h, 0.03, iron)
    for (let t of [0.12, 0.54, 0.89]) b(u, y + h * t, v + 0.197, w, 0.042, 0.034, iron)
  }
  tier(1)
}
function door(f, x, y, v, w, h) {
  face(f, x, y, v, w, h, oak, 159, 14, 1)
  for (let a of both) {
    const u = x + a * w * 0.25
    for (let [o, k] of [
      [0.049, 0.22],
      [0.297, 0.54],
      [0.865, 0.11],
    ]) {
      const H = h * k,
        Y = y + h * o,
        W = w * 0.397
      face(f, u, Y, v + 0.03, W, H, 0x5a2c1e, 159, 5, 1)
      for (let s of both) {
        f.box(u + (s * W) / 2, Y, v + 0.062, 0.057, H, 0.057, 0x945437)
        f.box(u, Y + (s + 1) * 0.5 * H, v + 0.061, W + 0.078, 0.062, 0.062, 0x98593f)
      }
      face(f, u, Y + 0.078, v + 0.052, W - 0.17, H - 0.155, 0x663421, 159, 7, 1)
    }
    f.box(x + a * 0.056, y, v + 0.072, 0.072, h, 0.09, 0x4a2a21)
    roundel(f, x + a * 0.158, y + 1.24, v + 0.126, 0.072, brass)
  }
}
function corbel(f, u, y, v, r) {
  for (let i = 0; i < 7; i++) {
    const s = 1 - i / 8
    f.box(
      u,
      y - (i + 1) * r * 0.234,
      v + 0.5 * r * s,
      r * (0.5 + s * 0.38),
      r * 0.237,
      r * s + 0.16,
      i % 2 ? light : buff,
    )
  }
  for (let s of both) roundel(f, u + s * r * 0.265, y - 0.26 * r, v + r + 0.092, 0.11 * r, ivory, 9)
  roundel(f, u, y - 1.68 * r, v + r * 0.21, 0.172 * r, light)
}
// Paired carved leaf scrolls below the tympana and around the clock.
function foliage(f, u, y, v, r) {
  for (let s of both) {
    let p = f.point(u, y, v)
    for (let j = 1; j <= 16; j++) {
      const t = j / 16,
        a = t * 5.69 - 1.17,
        x = u + s * r * (0.73 + (0.57 - 0.35 * t) * cos(a))
      const h = y + r * (0.43 + (0.48 - 0.34 * t) * sin(a))
      const q = f.point(x, h, v + 0.04)
      beam(p, q, r * 0.055, j % 3 ? buff : ivory, 6)
      if (j % 2 === 0) roundel(f, x, h, v + 0.072, r * (0.146 - 0.068 * t), j % 4 ? light : ashlar, 9)
      p = q
    }
  }
}
function entrance() {
  const f = school,
    b = f.box,
    p = f.point
  const cuts = [[]]
  const ring = (x, y, w, h) => [p(x - w / 2, y), p(x + w / 2, y), p(x + w / 2, y + h), p(x - w / 2, y + h)]
  cuts[0] = ring(0, 36.65, f.w, 20.76)
  const rows = [
    [38.85, 1.25, 2.87],
    [44.14, 1.26, 2.84],
    [50.08, 1.27, 1.99],
    [54.23, 1.26, 1.84],
  ]
  tier(1)
  for (let j = 0; j < rows.length; j++)
    for (let i = -4; i <= 4; i++) {
      let [y, w, h] = rows[j]
      if (i === 0 && j === 0) continue
      let x = i === 0 ? 0 : Math.sign(i) * (4.95 + 4.38 * (Math.abs(i) - 1))
      if (!i) {
        w = 1.72
        if (j === 1) {
          y = 44.16
          h = 3.85
        }
        if (j === 2) {
          y = 49.51
          h = 2.54
        }
      }
      cuts.push(ring(x, y, w + 0.18, h + 0.19))
      bay(f, x, y, w, h, -0.19, !j ? 'bars' : i === 0 ? 'blue' : 'plain')
    }
  cuts.push(ring(0, 37.49, 3.04, 4.92))
  tier(0)
  polygon(cuts, ([x, y, z]) => [z, y], ashlar, 250)
  // Full-depth jambs down to the low forecourt. The surveyed envelope's
  // base is at the level of the upper courts, not the foot of this facade.
  for (let s of both) {
    const x = s * 1.52
    quad(p(x, 37.48), p(x, 42.43), p(x, 42.43, -0.66), p(x, 37.48, -0.66), 0xaa9173, 250)
    b(s * 1.86, 37.58, 0.107, 0.68, 5.58, 0.34, light, 250)
    b(s * 1.527, 37.57, 0.237, 0.125, 4.36, 0.185, ivory)
    b(s * 2.07, 37.56, 0.158, 0.36, 0.63, 0.45, buff)
    for (let y of [38.65, 43.06, 43.72, 46.97, 49.48, 52.16, 53.99]) {
      const end = y === 43.72 ? 2.56 : 2.28
      trim(f, y, f.w / 2 - end, s * (f.w / 2 + end) * 0.5, 0, y === 43.06 ? 0.31 : 0.142)
    }
    b(s * (f.w / 4 + 1.13), 37, 0.019, f.w / 2 - 2.26, 1.61, 0.173, 0xc6ad8b, 250)
  }
  photo(f, 'fabreDoor', 0, 37.626, -0.591, 3.051, 4.577)
  b(0, 42.216, -0.459, 3.046, 0.26, 0.28, oak)
  b(0, 37.646, -0.527, 0.067, 4.51, 0.11, 0x4a2419)
  for (let s of both) roundel(f, s * 0.163, 38.884, -0.452, 0.059, brass)
  b(0, 37.37, -0.19, 3.15, 0.305, 1.32, 0xb5a089)
  arc(f, 0, 41.92, 0.24, 1.5, 0.244, 0.43, light, 0.79, oak)
  b(0, 42.55, 0.08, 3.52, 0.66, 0.392, ashlar, 250)
  b(0, 42.15, 0.305, 0.86, 0.64, 0.26, buff)
  for (let s of both) {
    corbel(f, s * 1.946, 43.14, 0.213, 0.804)
    corbel(f, s * 1.21, 48.99, 0.1, 0.662)
    b(s * 1.13, 43.97, 0.134, 0.223, 4.58, 0.27, light)
    b(s * 1.965, 43.42, 0.86, 0.773, 0.89, 0.391, buff, 250)
    b(s * 1.93, 43.46, 0.421, 0.31, 0.728, 0.84, buff)
    b(s * 7.24, 37.41, 0.131, 0.112, 19.79, 0.145, lead)
    for (let y = 38; y < 57; y += 3) b(s * 7.24, y, 0.167, 0.174, 0.057, 0.185, iron)
  }
  b(0, 43.18, 0.49, 4.91, 0.293, 1.27, light)
  trim(f, 43.41, 4.94, 0, 0.98)
  b(0, 44.24, 0.966, 4.964, 0.166, 0.457, ivory)
  for (let x of axes(11, 3.14))
    lathe(
      ...p(x, 43.48, 0.941),
      [
        [0.117, 0],
        [0.117, 0.087],
        [0.068, 0.132],
        [0.124, 0.245],
        [0.05, 0.54],
        [0.106, 0.606],
        [0.106, 0.776],
      ],
      light,
      8,
    )
  b(0, 49.01, 0.399, 4.12, 0.426, 0.95, buff, 250)
  trim(f, 49.271, 4.283, 0, 0.771)
  balcony(f, 0, 49.402, 0.845, 4.058)
  trim(f, 53.99, 4.59)
  cornice(f, 57.39)
  for (let [i, key] of ['collection', 'fabre'].entries()) {
    const x = i ? -4.95 : -9.34
    b(x, 43.18, 0.39, 2.048, 9.65, 0.075, 0xece5de)
    print(f, key, x, 43.18, 0.445, 2.045, 9.65)
    for (let y of [43.17, 52.79]) {
      b(x, y, 0.437, 2.219, 0.06, 0.072, lead)
      for (let s of both) b(x + s * 0.864, y, 0.244, 0.058, 0.08, 0.492, lead)
    }
  }
  // Gable above the main eaves follows the slightly skewed survey ridge.
  const t = elevation([77.11, -376.23], [78.38, -391.42])
  for (let x of [-4.93, 0, 4.93]) bay(t, x, 58.45, x ? 1 : 1.19, 1.831, 0, 'blue')
  trim(t, 58.16, t.w)
  pediment(t, 0, 61.37, 0.082, 15.17, 2.536)
  relief(
    t,
    'fabreGable',
    0,
    61.423,
    0.129,
    14.73,
    2.372,
    [
      [0, 0],
      [1, 0],
      [0.504, 1],
    ],
    0,
  )
  for (const [r, v, c] of [
    [0.594, 0.165, buff],
    [0.526, 0.22, 0x404555],
  ])
    roundel(t, 0, 62.091, v, r, c, 36)
  print(t, 'clock', 0, 61.636, 0.283, 0.91, 0.91)
  for (let s of both) t.box(0.41 * s, 63.94, -0.44, 0.057, 0.897, 0.065, iron)
  t.box(0, 64.68, -0.44, 1.04, 0.065, 0.07, iron)
  lathe(
    ...t.point(0, 64, -0.44),
    [
      [0.312, 0],
      [0.236, 0.096],
      [0.148, 0.4],
      [0.061, 0.45],
      [0.06, 0.67],
    ],
    0x675c45,
    14,
  )
  tier(0)
}

// Cut to the outer silhouette of each carving in its rectified photograph.
// The return and back remain limestone when viewed from the roof.
function relief(f, key, x, y, v, w, h, outline, depth) {
  const point = ([a, b], d = 0) => f.point(x + (a - 0.5) * w, y + b * h, v + d)
  const contour = outline.map((q) => point(q))
  const images = new Map(contour.map((p, i) => [p, uv(key, ...outline[i])]))
  const [i, k] = f.p(0),
    [j, l] = f.p(1)
  const plane = ([a, b, c]) => [a * (j - i) + c * (l - k), b]
  polygon([contour], plane, 0xffffff, 22, (p) => images.get(p))
  if (!depth) return
  const back = outline.map((q) => point(q, -depth))
  polygon([back], plane, ashlar, 250)
  for (let i = 0; i < back.length; i++) {
    const j = (i + 1) % back.length
    quad(contour[i], contour[j], back[j], back[i], tint(ashlar, 0.973 + 0.04 * sin(21 * i)), 250)
  }
}
const arts = [
  [0.204, 0],
  [0.156, 0.342],
  [0.08, 0.512],
  [0.217, 0.6],
  [0.312, 0.64],
  [0.243, 0.733],
  [0.307, 0.802],
  [0.369, 0.8],
  [0.4, 0.7],
  [0.38, 0.59],
  [0.498, 0.52],
  [0.617, 0.61],
  [0.607, 0.8],
  [0.585, 0.904],
  [0.677, 0.936],
  [0.761, 0.883],
  [0.751, 0.736],
  [0.834, 0.664],
  [0.883, 0.523],
  [0.912, 0.21],
  [0.869, 0],
]
const crest = [
  [0.046, 0],
  [0.109, 0.109],
  [0.209, 0.383],
  [0.286, 0.363],
  [0.356, 0.508],
  [0.342, 0.712],
  [0.373, 0.787],
  [0.397, 0.754],
  [0.395, 0.608],
  [0.45, 0.759],
  [0.449, 0.848],
  [0.49, 0.924],
  [0.535, 0.837],
  [0.529, 0.711],
  [0.598, 0.589],
  [0.609, 0.733],
  [0.641, 0.751],
  [0.659, 0.678],
  [0.644, 0.515],
  [0.724, 0.363],
  [0.815, 0.397],
  [0.924, 0.054],
  [0.963, 0],
]
function oldGallery() {
  const f = gallery,
    b = f.box,
    p = f.point
  // Recessed centre and paired projecting end bays of the former library.
  for (const s of [-1, 0, 1]) {
    const w = s ? (f.w - 13.73) * 0.5 : 13.73,
      x = s * (6.865 + w / 2),
      v = s ? 0.36 : -0.389
    b(x, 36.21, v - 0.4, w, 14.16, 0.8, ashlar, 250)
    if (s) b(x, 36.42, v + 0.038, w, 1.39, 0.23, 0xb99e7c, 250)
    else
      for (let side of both)
        b(side * (w * 0.25 + 0.66), 36.42, v + 0.038, w / 2 - 1.32, 1.39, 0.23, 0xb99e7c, 250)
    for (let i = 0; i < 14; i++) face(f, x, 37.87 + i * 0.375, v + 0.024, w, 0.027, 0x937e64)
    for (let y of [37.88, 40.62, 42.75, 43.08, 43.83, 49.35]) {
      if (s || y > 42) trim(f, y, w, x, v)
      else for (let m of both) trim(f, y, w / 2 - 1.45, m * (w / 4 + 0.725), v)
    }
    cornice(f, 50.39, w, x, v)
    b(x, 50.36, v - 0.155, w, 0.185, 1.24, light)
    for (let u of axes(Math.floor(w / 0.328), w, x)) {
      lathe(
        ...p(u, 50.55, v + 0.18),
        [
          [0.106, 0],
          [0.107, 0.128],
          [0.062, 0.23],
          [0.117, 0.385],
          [0.079, 0.52],
          [0.106, 0.575],
        ],
        buff,
        7,
      )
    }
    b(x, 51.117, v + 0.15, w, 0.145, 0.38, ivory)
    for (let u of s ? [x] : [-4.23, 0, 4.23]) {
      const r = u ? 0.984 : 1.217
      if (u) bay(f, u, 38.384, r * 2, 2.32, v, 'bars')
      else {
        door(f, u, 37.35, v + 0.114, r * 2, 3.364)
        b(0, 37.172, 0.021, 2.706, 0.259, 1.238, light, 250)
      }
      arc(f, u, 40.694, v + 0.318, r, r, 0.206, light, 0.28, u ? 0x333330 : 0x4d2c1d)
      arc(f, u, 40.694, v + 0.209, r + 0.218, r + 0.218, 0.168, buff, 0.207)
      for (let i = 1; i <= 9; i++) {
        const a = (i * pi) / 10,
          j = r + 0.362
        beam(p(u, 40.69, v + 0.191), p(u + r * cos(a), 40.69 + r * sin(a), v + 0.191), 0.022, iron, 4)
        beam(
          p(u + r * cos(a), 40.69 + r * sin(a), v + 0.333),
          p(u + j * cos(a), 40.69 + j * sin(a), v + 0.264),
          0.019,
          reveal,
          4,
        )
      }
      for (let m of both)
        b(u + m * (r + 0.098), u ? 38.189 : 37.28, v + 0.118, 0.198, u ? 2.518 : 3.43, 0.375, light)
      b(u, 40.636 + r, v + 0.362, 0.372, 0.57, 0.18, buff)
      roundel(f, u, 40.89 + r, v + 0.49, 0.2, ivory)
      bay(f, u, 43.78, 1.75, 3.768, v + 0.029, 'bruyas')
      b(u, 47.73, v + 0.192, 2.34, 0.27, 0.352, buff)
      pediment(f, u, 48.1, v + 0.323, 2.667, 0.56)
      relief(
        f,
        'fabreLinteau',
        u,
        47.66,
        v + 0.461,
        2.604,
        0.982,
        [
          [0.085, 0],
          [0.915, 0],
          [0.914, 0.289],
          [1, 0.39],
          [0.5, 0.969],
          [0, 0.39],
          [0.085, 0.289],
        ],
        0,
      )
      for (let m of both) corbel(f, u + m * 1.118, 47.96, v + 0.19, 0.313)
      const span = s ? 4.315 : 3.18
      for (let j of axes(Math.round(span / 0.317), span, u))
        lathe(
          ...p(j, 43.17, v + 0.236),
          [
            [0.112, 0],
            [0.102, 0.117],
            [0.05, 0.263],
            [0.117, 0.461],
            [0.08, 0.588],
            [0.098, 0.692],
          ],
          light,
          8,
        )
    }
    for (let u of s ? [x - 3.28, x + 3.28] : [-2.1, 2.1]) {
      const r = s ? 0.396 : 0.28,
        d = v + (s ? 0.528 : 0.19)
      for (let k of s ? [-0.492, 0.492] : [0]) {
        column(f, u + k, 43.05, d, 6.4, r)
        for (let a = 0; a < 10; a++) {
          const h = (pi * a) / 9
          beam(
            p(u + k + 0.967 * r * cos(h), 43.67, d + 0.967 * r * sin(h)),
            p(u + k + 0.84 * r * cos(h), 48.76, d + 0.84 * r * sin(h)),
            0.031,
            light,
            5,
          )
        }
        foliage(f, u + k, 48.936, d + r, 0.343)
      }
      if (s) {
        b(u, 43.01, v + 0.4, 1.981, 0.718, 1.027, light, 250)
        b(u, 49.373, v + 0.267, 2.134, 1.113, 1.614, ashlar, 250)
        trim(f, 50.362, 2.24, u, v + 0.98, 0.377)
        b(u, 50.5, v + 0.29, 1.71, 0.94, 1.384, ashlar, 250)
        b(u, 51.44, v + 0.32, 1.935, 0.178, 1.54, ivory)
        relief(f, 'fabreArts', u, 51.615, v + 0.816, -s * 1.886, 2.192, arts, 0.74)
      }
    }
  }
  for (let s of both) {
    b(6.92 * s, 37.24, 0.04, 0.219, 13.146, 0.879, light, 250)
    b(s * 2.148, 50.408, -0.11, 0.35, 1.04, 0.58, ashlar)
  }
  b(0, 50.438, -0.124, 4.3, 0.911, 0.48, light, 250)
  photo(f, 'fabreName', 0, 50.556, 0.143, 4.208, 0.689)
  trim(f, 51.233, 4.71, 0, 0.241)
  relief(f, 'fabreCrest', 0, 51.366, 0.225, 4.648, 2.296, crest, 0.564)
  tier(0)
}
function cafe() {
  const f = elevation([115.71, -363.26], [77.03, -364.87]),
    b = f.box,
    p = f.point
  // The portal is offset towards the Esplanade, on the axis of the deck.
  const u = -2.164
  b(0, 36.68, -0.21, f.w, 13.777, 0.418, 0xecdcc6, 250)
  for (let s of both) {
    f.box(u + s * 2.934, 37.35, 0.144, 0.15, 8.584, 0.267, ivory)
    f.box(u + s * 2.666, 45.333, 0.094, 0.622, 0.53, 0.367, buff)
  }
  trim(f, 50.212, f.w, 0, 0.164, 0.46)
  for (const x of [-16.83, -13.22, -9.51, 2.55, 9.1, 15.63]) {
    arc(f, x, 48.353, 0.216, 0.723, 0.689, 0.139, buff, 0.223, 0x78939b)
    b(x, 48.28, 0.084, 1.813, 0.123, 0.341, light)
  }
  const d = 2.176
  face(f, u, 37.52, 0.067, d * 2, 5.413, oak, 159, 37, 1)
  arc(f, u, 42.927, 0.317, d, d, 0.428, light, 0.389, oak)
  arc(f, u, 42.927, 0.397, d + 0.326, d + 0.326, 0.114, ivory, 0.461)
  for (let i = -17; i <= 17; i++) {
    let x = i * 0.121
    b(u + x, 42.93, 0.126, 0.015, Math.sqrt(d * d - x * x), 0.038, 0x5d321f)
  }
  print(f, 'cafe', u, 41.7, 0.221, 2.343, 0.587)
  for (let s of both) {
    b(u + s * 2.55, 37.369, 0.074, 0.705, 5.657, 0.485, light, 250)
    trim(f, 42.862, 0.941, u + s * 2.51, 0.18)
    b(u + s * 2.61, 43.107, 0.093, 0.809, 2.273, 0.26, ashlar, 250)
    corbel(f, u + 2.43 * s, 43.2, 0.217, 0.38)
  }
  foliage(f, u, 45.072, 0.354, 1.866)
  roundel(f, u, 45.351, 0.448, 0.385, buff)
  // Irregular stepped hanging shoots. The short ones clear the three
  // glazed doors opening onto the café terrace.
  const doors = [-16.81, -13.24, -9.6]
  for (let x of doors) {
    bay(f, x, 37.61, 1.564, 3.605, 0.026, 'bruyas')
    for (let s of both) b(x + s * 1.103, 37.58, 0.331, 0.603, 3.72, 0.084, oak)
  }
  for (let [left, right] of [
    [-18.94, u - 3.05],
    [u + 3.05, 18.55],
  ]) {
    const n = Math.ceil((right - left) * 6.6),
      du = (right - left) / n
    function vine(i) {
      const x = left + i * du
      const over = doors.some((a) => Math.abs(x - a) < 1.436)
      const edge = Math.max(0, Math.min(i, n - i) - 1)
      const low = over
        ? 41.21 + 0.18 * sin(i * 1.355)
        : 37.68 + (0.58 + 0.32 * sin(0.42 * i)) * (1 + sin(0.146 * i)) + 0.32 * cos(1.691 * i)
      const high = 47.386 + 0.124 * cos(i * 3.8) + 0.037 * sin(0.68 * i) - 0.27 * Math.max(0, 2 - edge)
      return { x, low, high, v: 0.27 + 0.047 * sin(i * 1.52) + 0.096 * sin(i * 0.312) + 0.04 * sin(0.19 * i) }
    }
    const leaves = (i, j) => uv('fabreIvy', Math.abs((i % 86) / 43 - 1), Math.abs((j % 12) / 6 - 1))
    for (let i = 0; i < n; i++) {
      const a = vine(i),
        q = vine(i + 1)
      const at = (r, j) =>
        p(r.x, r.low + ((r.high - r.low) * j) / 13, r.v + 0.061 * cos(j * 3 + r.x) + 0.12 * sin(j * 0.862))
      for (let j = 0; j < 13; j++) {
        const P = at(a, j),
          Q = at(q, j),
          R = at(q, j + 1),
          S = at(a, j + 1)
        tri(P, Q, R, 0xffffff, 22, leaves(i, j), leaves(i + 1, j), leaves(i + 1, j + 1))
        tri(P, R, S, 0xffffff, 22, leaves(i, j), leaves(i + 1, j + 1), leaves(i, j + 1))
      }
      quad(at(a, 13), at(q, 13), p(q.x, q.high, 0.01), p(a.x, a.high, 0.01), 0x365028, 146)
      for (const e of [a, q])
        if (e.x < left + 0.02 || e.x > right - 0.02)
          quad(
            p(e.x, e.low, 0.004),
            p(e.x, e.low, 0.61),
            p(e.x, e.high, 0.61),
            p(e.x, e.high, 0.004),
            0x354625,
            146,
          )
      if (!doors.some((d) => Math.abs(d - a.x) < 1.431) && i % 3 === 0)
        beam(p(a.x, 37.624, 0.175), at(a, 2), 0.017, 0x604c31, 4)
    }
  }
  for (let s of both) {
    b(u + s * 0.561, 37.786, 0.149, 0.045, 3.383, 0.113, 0x532d20)
    b(u + s * 0.467, 38.687, 0.218, 0.058, 0.403, 0.122, brass)
    b(u + s * 2.48, 43.154, 0.246, 0.261, 0.975, 0.256, light)
    foliage(f, u + s * 1.608, 44.699, 0.355, 0.757)
  }
  for (let x of [-8.75, 8.59]) {
    b(x, 48.766, 0.327, 5.61, 0.093, 0.146, lead)
    for (let a of axes(6, 5.37, x)) b(a, 48.561, 0.512, 0.167, 0.192, 0.49, iron)
  }
}
function upperWall(f, base, top, n, levels = 3, start = 0, blank = false) {
  const b = f.box,
    w = f.w
  b(0, base - 0.68, -0.127, w, top - base + 0.68, 0.25, ashlar, 250)
  if (blank) return
  const dh = (top - base - 0.464) / levels
  for (let i = 0; i < levels; i++) {
    const y = base + i * dh + 0.84
    trim(f, y - 0.124, w, 0, 0.021, 0.18)
    for (let x of axes(n, w - start * 2)) {
      bay(f, x, y, Math.min(1.352, (w / n) * 0.458), Math.min(2.618, dh * 0.575), 0.033, i ? 'plain' : 'bars')
    }
  }
  trim(f, top - 0.22, w, 0, 0.054, 0.26)
  tier(0)
}
function roofSkin(faces, first) {
  for (let [i, [k, rings]] of faces.entries()) {
    if (k === 'G') continue
    if (k === 'R') {
      if (!first && i >= 171 && i <= 175) continue
      if (first && [82, 86, 92, 93, 98].includes(i)) continue
      const zinc = first ? [83, 84, 85, 99, 108, 109].includes(i) : i === 153
      const lantern = first ? [94, 95].includes(i) : (i >= 11 && i <= 16) || (i >= 161 && i <= 166)
      polygon(
        rings,
        ([x, y, z]) => [x, z],
        zinc ? 0xbab8ae : lantern ? glass : clay,
        zinc ? 251 : lantern ? 136 : 207,
        ([x, y, z]) => [x % 40, z % 40],
      )
      continue
    }
    // Retain the surveyed roof cheeks, light wells and party walls. Only
    // the street elevations and courtyard walls below are replaced.
    if (
      first
        ? i < 13 || [18, 37, 46, 48, 49, 50, 53, 56, 58, 68, 69, 77, 110].includes(i)
        : (i >= 32 && i <= 48) ||
          [68, 69, 71, 100, 103, 109, 112, 113, 114, 115, 126, 132, 144, 147].includes(i)
    )
      continue
    const [a, , z] = rings[0][0]
    let [x, , b] = rings[0].reduce((p, q) =>
      Math.hypot(p[0] - a, p[2] - z) > Math.hypot(q[0] - a, q[2] - z) ? p : q,
    )
    polygon(rings, ([u, h, v]) => [(u - a) * (x - a) + (v - z) * (b - z), h], light, 250)
  }
}

function skylight(f, w, d, y, rise) {
  const p = f.point
  for (let s of both) {
    const v = s * d * 0.5
    quad(
      p(-w * 0.5, y, v),
      p(w * 0.5, y, v),
      p(w * 0.5, y + rise),
      p(-w * 0.5, y + rise),
      0x96a2a4,
      136,
      0,
      0,
      w,
      d / 2,
    )
    for (let x of axes(Math.round(w / 0.79), w).concat([-w / 2, w / 2]))
      beam(p(x, y + 0.036, v), p(x, y + rise + 0.036), 0.044, lead, 5)
    for (let z of [0, 0.33, 0.67, 1]) f.box(0, y + rise * (1 - z), v * z, w, 0.069, 0.076, lead)
    tri(p(s * w * 0.5, y, -d / 2), p(s * w * 0.5, y, d / 2), p(s * w * 0.5, y + rise), glass)
  }
}
function floor(f, x, z, r, t, y, c, m = 147, dx = 1, dy = 1, k = y) {
  const p = f.point
  quad(p(x, y, z), p(r, y, z), p(r, k, t), p(x, k, t), c, m, 0, 0, (r - x) * dx, (t - z) * dy)
}
function upperCourts() {
  const west = elevation([13.91, -373.41], [16.03, -402.44])
  // Seven horizontal courses of textured glass across the Soulages pavilion.
  const glassRows = [43.15, 45.38, 46.91, 48.44, 50.58, 51.65, 53.74, 55.534]
  west.box(0, 42.63, -0.124, west.w, 12.92, 0.248, 0x81979e)
  for (let i = 0; i < glassRows.length - 1; i++) {
    const y = glassRows[i],
      h = glassRows[i + 1] - y,
      count = [22, 25, 28, 37, 25, 29, 26][i]
    for (let [j, u] of axes(count, west.w - 0.16).entries()) {
      const v = 0.089 + 0.031 * ((i + j * 2) % 4)
      west.box(u, y + 0.017, v - 0.113, west.w / count - 0.024, h - 0.047, 0.214, 0x708188)
      face(
        west,
        u,
        y + 0.017,
        v + 0.01,
        west.w / count - 0.016,
        h - 0.049,
        tint(0xa5b7ba, 0.98 + 0.03 * cos(13 * j + i)),
        134,
        west.w / count,
        h,
      )
    }
    west.box(0, y, 0.09, west.w, 0.056, 0.235, lead)
  }
  for (let s of both) west.box(s * (west.w / 2 - 0.07), 43.03, 0.076, 0.143, 12.616, 0.286, iron)
  west.box(0, 55.545, -0.031, west.w, 0.126, 0.526, lead)
  upperWall(elevation([16.03, -402.44], [39.55, -401.86]), 43.23, 56.25, 7)
  upperWall(elevation([36.99, -371.84], [13.91, -373.41]), 43.18, 57.35, 6)
  upperWall(elevation([37.51, -379.6], [36.99, -371.84]), 43.18, 57.36, 2)
  upperWall(elevation([39.55, -401.86], [38.71, -394.23]), 43.18, 57.38, 2)
  const crossing = elevation([38.93, -394.22], [37.82, -379.58])
  upperWall(crossing, 43.19, 48.78, 4, 1)
  upperWall(elevation([42.61, -379.19], [43.82, -393.82]), 43.19, 48.78, 4, 1)
  floor(crossing, -crossing.w / 2, -4.93, crossing.w / 2, 0.03, 48.816, 0xb4aa99)
  const court = elevation([43.82, -393.82], [64.55, -392.16])
  upperWall(elevation([38.71, -394.23], [64.55, -392.16]), 43.18, 57.44, 7)
  upperWall(elevation([63.57, -377.52], [37.51, -379.6]), 43.18, 57.36, 7)
  upperWall(elevation([64.55, -392.16], [63.57, -377.52]), 43.18, 57.36, 4)
  floor(court, -10.54, -0.11, 10.63, 14.87, 43.27, 0xcabfae)
  // Roof of the temporary exhibition hall. Its linear lights point towards
  // the glazed wall across the full width of the Bourdon court.
  floor(west, -15.1, -0.2, 15.22, 24.1, 43.257, 0xbeb6aa)
  for (let x of axes(12, 18.85, 0.6)) {
    floor(west, x - 0.407, 3.65, x + 0.407, 19.88, 43.286, 0xa4aeac, 136, 1, 1.38)
    for (let s of both) west.box(x + s * 0.403, 43.263, 11.758, 0.038, 0.047, 16.261, lead)
  }
  for (let u of axes(4, 15.72))
    floor(court, u - 1.327, 2.9, u + 1.327, 11.573, 43.309, 0xc8c5b8, 136, 2, 1.72)
  upperWall(elevation([4.4, -403.46], [0.68, -370.75]), 42.68, 55.12, 0, 3, 0, true)
  const back = elevation([4.4, -403.46], [0.68, -370.75])
  for (let i of axes(8, back.w - 3)) face(back, i, 43.08, 0.046, 0.879, 2.514, 0x444844, 136, 1, 1)
  trim(back, 46.47, back.w)
  trim(back, 54.95, back.w)
  // The lane along the former college is above the Esplanade.
  const girard = elevation([79.98, -404.49], [45.3, -406.83])
  upperWall(girard, 41.72, 57.36, 9)
  for (const x of [-14.096, -2.06, 11.366]) girard.box(x, 41.11, 0.171, 0.118, 16.252, 0.126, lead)
  girard.box(0, 39.428, -0.122, girard.w, 1.688, 0.24, ashlar, 250)
  trim(girard, 42.138)
  for (const x of axes(9, girard.w)) trim(girard, 51.145, 1.888, x, 0.186, 0.18)
  upperWall(elevation([12.79, -363.54], [37.34, -361.87]), 41.23, 57.4, 6)
  // This return meets the roof of the atrium and has no exposed street level.
  const join = elevation([66.45, -364.11], [76.92, -363.41])
  upperWall(join, 37.33, 57.46, 0, 4, 0, true)
  for (let x of [0.84, 3.292]) bay(join, x, 54.017, 1.235, 1.888)
  trim(join, 56.95)
  tier(0)
}
function massilian() {
  const a = elevation([75.05, -353.71], [96.08, -352.94])
  const c = elevation([96.39, -339.61], [69.99, -336.69])
  for (let [f, n] of [
    [a, 5],
    [c, 6],
    [elevation([96.08, -352.94], [96.39, -339.61]), 3],
  ]) {
    f.box(0, 36.467, -0.128, f.w, 13.37, 0.262, ashlar, 250)
    for (let y of [38.16, 41.02, 42.528, 43.138, 49.236]) trim(f, y, f.w)
    for (let x of axes(n, f.w)) {
      bay(f, x, 38.32, 1.457, 2.47, 0, 'bars')
      arc(f, x, 41.075, 0.194, 0.738, 0.665, 0.136, light, 0.217, 0x566062)
      bay(f, x, 43.734, 1.62, 3.75, 0.02)
      trim(f, 47.843, 2.364, x, 0.067, 0.339)
      roundel(f, x, 48.72, 0.076, 0.238, 0x978065)
    }
  }
  const wall = elevation([69.86, -333.36], [71.08, -363.8])
  upperWall(wall, 37.17, 52.713, 8)
  const atrium = elevation([52.44, -337.79], [53.05, -361.69])
  skylight(frame(...atrium.p(-0.12, 3.842), Math.atan2(-23.9, 0.61)), 17.466, 6.28, 49.07, 0.68)
  for (let s of both) atrium.box(0, 48.994, 3.842 + s * 3.22, 17.718, 0.257, 0.19, lead)
  const south = elevation([69.83, -325.95], [110.72, -330.48])
  upperWall(south, 36.47, 50.38, 10, 2)
  for (let u of axes(10, south.w)) {
    arc(south, u, 39.992, 0.193, 0.678, 0.557, 0.12, buff, 0.182, 0x5d7178)
    trim(south, 46.464, 2.087, u, 0.19, 0.24)
    roundel(south, u, 48.167, 0.103, 0.337, buff, 14)
    roundel(south, u, 48.167, 0.173, 0.206, iron, 14)
  }
  for (let x of [-16.3, -4.1, 12.3]) south.box(x, 36.41, 0.163, 0.125, 13.843, 0.135, lead)
  for (let y of [37.197, 41.3, 47.01, 49.83]) trim(south, y)
  // Dress both corners of the old town house on rue Montpellieret.

  const hotel = elevation([51.56, -323.64], [61.01, -324.6])
  upperWall(hotel, 36.88, 50.146, 3, 3)
  for (let [x, z, X, Z] of [
    [51.63, -322.9, 42.8, -321.77],
    [69.83, -324.97, 61.03, -324.15],
  ]) {
    const side = elevation([X, Z], [x, z])
    upperWall(side, 37.08, 52.866, 3)
    for (let u of axes(3, side.w)) trim(side, 45.74, 2.29, u, 0, 0.32)
  }
  door(hotel, 0, 36.879, 0.319, 2.735, 3.992)
  arc(hotel, 0, 40.827, 0.567, 1.384, 0.822, 0.288, buff, 0.328, oak)
  for (let s of both) {
    hotel.box(1.542 * s, 36.88, 0.276, 0.325, 4.02, 0.488, light, 250)
    trim(hotel, 40.787, 0.53, 1.542 * s, 0.237)
  }
  trim(hotel, 42.041, 4.098, 0, 0.019, 0.614)
  trim(hotel, 49.568, hotel.w)
}
export function fabreBuilding(id, faces) {
  if (id !== 'B140350' && id !== 'B140364') return false
  const first = id === 'B140350'
  roofSkin(faces, first)
  if (first) {
    entrance()
    upperCourts()
  } else {
    oldGallery()
    cafe()
    massilian()
  }
  // Cap the long hip ridges that run above both school wings.
  for (const [a, b] of first
    ? [
        [
          [77.73, 63.99, -383.66],
          [68.28, 64.02, -384.44],
        ],
        [
          [45.34, 61.21, -370.56],
          [64.08, 61.21, -369.06],
        ],
        [
          [12.585, 58.908, -368.54],
          [37.86, 58.904, -366.806],
        ],
      ]
    : [
        [
          [47.2, 54.124, -327.2],
          [51.18, 54.124, -327.2],
        ],
        [
          [48.7, 54.34, -361.68],
          [48.1, 54.34, -337.9],
        ],
        [
          [66.04, 54.63, -362.89],
          [65.28, 54.63, -343.91],
        ],
        [
          [65.28, 54.63, -343.91],
          [65.36, 54.63, -329.54],
        ],
        [
          [104.91, 54.287, -354.14],
          [104.31, 54.253, -337.79],
        ],
      ])
    beam(a, b, 0.111, 0xcf906c, 8)
  tier(0)
  return true
}

function terrace(person) {
  const f = elevation([115.71, -363.26], [77.03, -364.87]),
    b = f.box,
    p = f.point
  b(-5.9, 37.497, 3.426, 25.934, 0.293, 6.85, 0x846653)
  floor(f, -18.87, 0.71, 7.071, 6.852, 37.81, 0xb49b7e, 159, 2.4, 0.4)
  floor(f, -3.212, 6.838, -1.132, 16.37, 37.797, 0xb29a7a, 159, 2.4, 0.4, 37.72)
  for (let [x, z] of [
    [-15, 4.2],
    [-10.6, 4.2],
    [-6.21, 4.2],
    [1.23, 4.2],
    [4.94, 4.2],
  ]) {
    lathe(
      ...p(x, 37.816, z),
      [
        [0.32, 0],
        [0.34, 0.044],
        [0.051, 0.073],
        [0.051, 0.73],
        [0.53, 0.74],
        [0.53, 0.808],
        [0, 0.81],
      ],
      0xeedfc8,
      12,
    )
    for (let s of both) {
      b(x + s * 0.861, 38.235, z, 0.434, 0.077, 0.417, 0xb39873)
      b(x + s * 1.06, 38.322, z, 0.064, 0.395, 0.424, 0xb39873)
      for (let k of both)
        for (let t of both) b(x + s * 0.861 + k * 0.177, 37.797, z + t * 0.164, 0.037, 0.46, 0.034, iron)
    }
    if (x < -8 || x > 3) {
      let X = x + 0.22,
        Z = z - 1.27
      post(...p(X, 37.78, Z), 0.042, 2.581, iron)
      for (let i = 0; i < 10; i++) {
        const q = (j) => p(X + 1.741 * cos((j * pi) / 5), 39.947, Z + 1.741 * sin((j * pi) / 5))
        tri(q(i), q(i + 1), p(X, 40.522, Z), i % 2 ? 0xe6d5bd : 0xf3e6d7)
        beam(q(i), p(X, 40.512, Z), 0.025, lead, 4)
      }
    }
  }
  for (let x of [-17.6, -4.368, 6.4]) {
    post(...p(x, 37.81, 5.849), 0.254, 0.51, 0xa5684d, 9, 0.357)
    lathe(
      ...p(x, 38.31, 5.849),
      [
        [0.176, 0],
        [0.532, 0.326],
        [0.472, 0.816],
        [0.102, 1.375],
      ],
      0x47612e,
      8,
    )
  }
  for (let x of [-13.53, -8.27, -1.86, 3.48]) person(...f.p(x, 5.12), 37.823, true)
}
function vien() {
  const f = elevation([75.05, -353.71], [96.08, -352.94])
  floor(f, -15.982, -0.26, 11.03, 17.758, 37.436, 0xd3c6b2, 147, 1.35, 1.35)
  floor(f, -15.33, -5.121, -10.301, 0, 37.44, 0xd3c6b2)
  f.box(-5.747, 37.439, 6.831, 11.6, 0.213, 8.11, 0xb6a489)
  floor(f, -11.322, 2.938, -0.119, 10.734, 37.678, 0x90925c, 148)
  for (let x of [-7.99, -3.21]) {
    for (let z of [5.057, 8.31]) {
      post(...f.point(x, 37.64, z), 0.104, 2.548, 0x60513b)
      for (let j = 0; j < 9; j++) {
        const a = j * 2.4 + x + z
        const r = 0.905 - 0.043 * j
        const t = x + r * cos(a),
          v = z + r * sin(a),
          y = 39.53 + j * 0.156
        beam(f.point(x, 39.176, z), f.point(t, y + 0.514, v), 0.052, 0x635538)
        const leaf = tint(0x6e893c, 0.884 + 0.196 * cos(1.73 * j + z))
        lathe(
          ...f.point(t, y, v),
          [
            [0.01, 0],
            [0.687, 0.275, leaf, 146],
            [0.798, 0.763, leaf, 146],
            [0.567, 1.215, leaf, 146],
            [0, 1.494],
          ],
          leaf,
          9,
          a,
        )
      }
    }
  }
  for (let z of [3.068, 10.8]) {
    f.box(4.77, 37.816, z, 4.281, 0.128, 0.546, buff)
    for (let x of [3.278, 6.264]) f.box(x, 37.428, z, 0.213, 0.415, 0.4, lead)
  }
}
export function fabreSquare(person) {
  const f = school,
    b = f.box,
    p = f.point
  // Maintain a single continuous height on both sides of La Portée.
  const grade = (z) => 37.648 + 0.0016 * z
  floor(f, -20.752, -0.25, 19.45, 35.29, 37.562, 0x72894b, 148, 1, 1, 37.618)
  floor(f, -20.712, 0, 19.448, 1.682, 37.615, 0xbfae93)
  floor(f, -3.672, 0, 3.672, 35.02, 37.62, 0xb5aba2, 147, 1.5, 1.5, 37.676)
  floor(f, -3.5, 0, 3.5, 35, grade(0), 0x736c67, 135, 1, 1, grade(35))
  floor(f, forecourt.south, 35.018, forecourt.north, forecourt.edge, 37.674, 0xc1b6a4, 147, 1.5, 1.5, forecourt.level)
  for (let s of both) {
    b(s * 11.284, 37.517, 34.901, 15.204, 0.198, 0.152, buff)
    b(s * 2.311, 37.553, 1.457, 0.183, 1.09, 0.176, iron)
    b(s * 2.311, 38.61, 1.457, 0.203, 0.088, 0.203, ivory)
  }
  // Retaining wall towards rue Girard and the higher garden of Sully.
  b(19.001, 36.9, 18.462, 0.48, 4.192, 37.364, ashlar, 250)
  b(19.001, 41.088, 18.462, 0.566, 0.166, 37.364, light)
  for (let z of [2, 11, 20, 29, 36]) b(18.742, 37.289, z, 0.381, 4, 0.525, light, 250)
  b(-3.126, 37.618, 1.327, 0.791, 1.943, 0.104, iron)
  print(f, 'museum', -3.126, 39.262, 1.389, 0.743, 0.144)
  for (let i = 0; i < 5; i++) b(-3.126, 38.69 - i * 0.068, 1.391, 0.386 + 0.13 * cos(i), 0.019, 0.022, buff)
  for (let x of [-7.9, 8.24]) {
    for (let k of [4, 14, 24]) b(x, 37.571, k, 0.391, 0.079, 0.394, lead)
  }
  // Boulevard Bonne-Nouvelle. Stone flags, steel posts and paired crosses.
  const foot = (x) => {
    const z = gallery.p(x, 2.514)[1]
    return streetHeight(z) + kerb(z) - 0.012
  }
  for (let x of axes(16, 33.5)) {
    const f = gallery
    const h = foot(x)
    post(...f.point(x, h, 2.514), 0.053, 1.042, iron)
    lathe(
      ...f.point(x, h + 1.026, 2.514),
      [
        [0.053, 0],
        [0.082, 0.036],
        [0.053, 0.095],
        [0, 0.11],
      ],
      iron,
      7,
    )
    if (Math.abs(x) < 2.07 || Math.abs(x) > 15 || (x > -5 && x < 0)) continue
    if (Math.round(x / 2.094 + 0.5) % 2 !== 0) continue
    const X = x + 33.5 / 16,
      H = foot(X)
    for (const j of [0, 1]) {
      beam(
        f.point(x, h + 0.147 + 0.744 * j, 2.514),
        f.point(X, H + 0.147 + 0.744 * (1 - j), 2.514),
        0.024,
        iron,
        4,
      )
      beam(f.point(x, h + 0.147 + 0.744 * j, 2.514), f.point(X, H + 0.147 + 0.744 * j, 2.514), 0.029, iron, 4)
    }
  }
  terrace(person)
  vien()
  for (let [x, z] of [
    [-1.533, 3],
    [-2.053, 4.07],
    [0.933, 7.671],
    [-1.1, 12.08],
    [-0.145, 11.71],
    [1.633, 22],
    [1.99, 22.85],
    [-1.72, 28.19],
    [0.147, 32.461],
  ]) {
    person(...f.p(x, z), grade(z), true)
  }
  tier(0)
}
