import { photo } from './heritage.mjs'
import { uv } from './plates-photo.mjs'
function carving(f, name, x, y, d, w, h, path) {
  const vertices = path.map(([u, t]) => f.point(x + (u - 0.5) * w, y + h * t, d))
  if (name === 'pathe')
    for (let i = 0; i < path.length; i++) {
      const j = (i + 1) % path.length
      const back = (k) => f.point(x + (path[k][0] - 0.5) * w, y + h * path[k][1], 0.11)
      quad(vertices[i], vertices[j], back(j), back(i), shadow)
      beam(vertices[i], vertices[j], 0.049, limestone, 6)
    }
  polygon(
    [vertices],
    (pt) => path[vertices.indexOf(pt)],
    0xffffff,
    22,
    (pt) => uv(name, ...path[vertices.indexOf(pt)]),
  )
}
import { polygon, frame, post, lathe, pi, cos, sin, tri, quad, beam } from './mesh.mjs'
import { letters } from './signs.mjs'
const limestone = 0xe2cba6,
  light = 0xf6e6c9,
  shadow = 0xb8a17e,
  zinc = 0x404951,
  glass = 0x455364,
  ion = 0x383e41
function arch(f, u, y, v, r, thick, start = 0, end = pi) {
  const p = (a, d) => f.point(u + cos(a) * d, y + sin(a) * d, v)
  for (let j = 0; j < 32; j++) {
    const a = start + ((end - start) * j) / 32,
      b = start + ((end - start) * (j + 1)) / 32
    quad(p(a, r), p(a, r + thick), p(b, r + thick), p(b, r), j % 3 ? limestone : light)
    beam(p(a, r + 0.015), p(b, r + 0.015), 0.065, light, 5)
    beam(p(a, r + thick), p(b, r + thick), 0.082, light, 5)
  }
}
function panel(f, x, y, v, w, h, m, c = glass, n = 1, rows = 1) {
  const p = f.point
  quad(
    p(x - w / 2, y, v),
    p(x + w / 2, y, v),
    p(x + w / 2, y + h, v),
    p(x - w / 2, y + h, v),
    c,
    m,
    0,
    0,
    n,
    rows,
  )
}
function column(f, u, v, base, h, r) {
  const [x, z] = f.p(u, v)
  lathe(
    x,
    base,
    z,
    [
      [r * 1.4, 0],
      [r * 1.4, 0.38],
      [r * 1.2, 0.47],
      [r * 1.2, 0.74],
      [r, 0.84],
      [0.92 * r, h - 1.1],
      [1.13 * r, h - 0.98],
      [r * 1.44, h - 0.31],
      [r * 1.44, h - 0.21],
      [r * 1.57, h - 0.13],
      [r * 1.57, h],
    ],
    limestone,
    16,
  )
  for (let j = -5; j <= 5; j++) {
    const a = j * 0.293
    beam(
      f.point(u + 0.994 * r * sin(a), base + 0.84, v + 0.994 * r * cos(a)),
      f.point(u + 0.92 * r * sin(a), base + h - 1, v + 0.92 * r * cos(a)),
      0.026,
      light,
      4,
    )
    post(
      ...f.point(u + r * 1.16 * sin(a), base + h - 0.96, v + r * 1.16 * cos(a)),
      0.082,
      0.58,
      light,
      7,
      0.149,
    )
  }
}
function ledge(f, u, y, v, w) {
  f.box(u, y, v, w, 0.15, 0.51, shadow)
  f.box(u, y + 0.15, v, w + 0.1, 0.24, 0.71, limestone)
  f.box(u, y + 0.39, v, w + 0.24, 0.088, 0.89, light)
}
// The longitudinal lantern widens slightly towards the Comédie. Heights
// and the seven roof openings come from the roof polygons of B140306.
function zincRoof(f) {
  const b = f.box,
    p = f.point
  for (let j = 0; j < 45; j++) {
    const u = -30.31 + (60.86 * j) / 44
    const back = -10.5 - (u + 30.31) * 0.0256
    beam(p(u, 56.919, back), p(u, 56.919, -9.537), 0.039, 0xc1bfaf)
  }
  for (let [a, t] of [
    [-10.5, -12.06],
    [-9.52, -9.56],
  ]) {
    beam(p(-30.29, 56.916, a), p(30.58, 56.916, t), 0.085, 0xc4b9a3, 7)
    beam(p(-30.29, 56.655, a), p(30.58, 56.655, t), 0.078, 0x555f69)
  }
  for (let [u, z, w, d, h] of [
    [-25.68, -3.06, 3.59, 2.99, 50.38],
    [-12.83, -2.99, 3.64, 2.96, 50.62],
    [0.08, -2.96, 3.71, 2.98, 50.5],
    [21.67, -2.77, 3.62, 2.53, 50.61],
    [-12.87, -17.45, 3.8, 3.24, 50.65],
    [8.64, -18.02, 3.66, 3.13, 50.55],
    [21.58, -18.54, 3.6, 2.63, 50.25],
  ]) {
    b(u, h + 0.018, z, w, 0.085, d, 0x374550)
    for (let t of [-1, 1]) {
      b(u + (t * w) / 2, h + 0.071, z, 0.092, 0.12, d + 0.13, 0xbab9b1)
      b(u, h + 0.071, z + (t * d) / 2, w, 0.12, 0.096, 0xbab9b1)
    }
    for (let m = -2; m <= 2; m++) b(u + (m * w) / 6, h + 0.06, z, 0.042, 0.09, d, 0x999d9c)
    for (let t of [-1, 1]) b(u, h + 0.085, z + (t * d) / 6, w, 0.084, 0.044, 0xa7a6a2)
    b(u, h + 0.075, z, 0.13, 1.59, 0.14, 0x71757a)
    const front = z > -9 ? 1 : -1
    // Flashing follows each kerb down towards the eaves.
    for (let t of [-1, 1]) {
      const v = z - (front * d) / 2
      const y = (q) => (front === 1 ? 51.84 - 0.483 * (q + 1.04) : 51.33 + 0.48 * (q + 20 + 0.024 * u))
      beam(
        p(u + (t * w) / 2, y(v) + 0.061, v),
        p(u + (t * w) / 2, y(z + (front * d) / 2) + 0.061, z + (front * d) / 2),
        0.074,
        0xced0c7,
        6,
      )
    }
  }
  for (let [u, z, w, d, h] of [
    [24.5, -19.57, 1.44, 1.02, 55.62],
    [27.78, -13.78, 1.96, 1.29, 57.09],
    [13.76, -4.44, 1.07, 1.05, 54.1],
  ]) {
    b(u, h - 0.09, z, w + 0.14, 0.184, d + 0.149, 0x999489)
    for (let s of [-1, 1]) {
      b(u + s * w * 0.23, h + 0.093, z, 0.34, 0.17, 0.38, 0x4e5151)
      b(u + s * w * 0.23, h + 0.269, z, 0.52, 0.096, 0.57, 0xa9a9a2)
    }
  }
  for (let side of [-1, 1]) {
    for (let k = 0; k < 10; k++) {
      const u = -34.5 + k * 6.95,
        v = (x) => (side === 1 ? -0.318 : -19.45 - 0.0248 * x)
      beam(p(u, 51.286, v(u)), p(u + 6.95, 51.286, v(u + 6.95)), 0.101, 0x87867d, 6)
    }
  }
}
function dormer(f) {
  const point = (i, r, d) => f.point(r * cos((i * pi) / 24), 49.64 + r * sin((i * pi) / 24), d)
  // Form the curved lead cheeks behind the two carved tympana.
  for (let i = 0; i < 24; i++) {
    quad(
      point(i, 3.169, 3.16),
      point(i + 1, 3.169, 3.16),
      point(i + 1, 3.32, 0.15),
      point(i, 3.32, 0.15),
      zinc,
      247,
      i * 0.43,
      0,
      (i + 1) * 0.43,
      3.01,
    )
    if (i % 3 === 0) beam(point(i, 3.19, 3.162), point(i, 3.34, 0.15), 0.045, 0xa5a296)
  }
  for (let i = 0; i < 24; i++) beam(point(i, 3.183, 3.127), point(i + 1, 3.183, 3.127), 0.069, light)
  lathe(
    ...f.point(0, 52.78, 3.021),
    [
      [0.18, 0],
      [0.18, 0.129],
      [0.104, 0.173],
      [0.149, 0.321],
      [0.067, 0.478],
      [0, 0.778],
    ],
    ion,
    12,
  )
}
function turret(x, z, a) {
  const f = frame(x, z, a - pi / 2),
    p = f.point,
    b = f.box
  dormer(f)
  b(0, 35, 2.26, 5.83, 15.65, 1.39, limestone)
  panel(f, 0, 35.23, 3.012, 4.62, 5.05, 39, light, 0.25)
  for (let j = -2; j <= 2; j++) b(j * 0.89, 35.45, 3.105, 0.078, 3.86, 0.147, ion)
  for (let side of [-1, 1]) {
    const u = side * 2.63
    column(f, u, 3.04, 40.91, 9.39, 0.279)
    for (let j = 0; j < 10; j++) b(u, 35.19 + j * 0.53, 3.065, 0.82, 0.474, 0.29, limestone)
    b(side * 3.09, 35.4, 3.23, 1.19, 2.28, 0.2, ion)
    photo(f, 'facade', side * 3.09, 35.48, 3.35, 1.06, 2.11)
    photo(f, 'sunG', side * 2.08, 39.17, 3.284, 0.78, 0.81)
  }
  for (let j = 0; j < 17; j++) {
    const angle = (t) => (t / 17 - 0.5) * 1.817
    const q = (i, y, r) => p(sin(angle(i)) * r, y, 1.25 + cos(angle(i)) * r)
    const strip = (bottom, top, r, col, k) =>
      quad(q(j, bottom, r), q(j + 1, bottom, r), q(j + 1, top, r), q(j, top, r), col, k)
    quad(
      q(j, 40.76, 2.84),
      q(j + 1, 40.76, 2.84),
      q(j + 1, 49.54, 2.84),
      q(j, 49.54, 2.84),
      0xffffff,
      22,
      ...uv('loggia', j / 17, 0),
      ...uv('loggia', (j + 1) / 17, 1),
    )
    for (let [y, h, r] of [
      [40.27, 0.54, 3.1],
      [45.39, 0.46, 3.05],
      [45.86, 0.21, 3.16],
      [49.27, 0.49, 2.98],
    ])
      strip(y, y + h, r, light, 0)
    beam(q(j, 40.72, 2.85), q(j, 49.55, 2.85), j % 4 === 0 ? 0.087 : 0.027, j % 4 === 0 ? limestone : ion)
    beam(q(j, 46.41, 3.15), q(j + 1, 46.41, 3.15), 0.041, ion)
    for (let k = 0; k < 2; k++)
      beam(q(j + k * 0.5, 45.94, 3.15), q(j + k * 0.5, 46.41, 3.15), 0.028, ion, 4)
  }
  // The curved cornice projects to 4.35 m at the centre of the sign.
  b(0, 40.25, 4.251, 5.84, 1.45, 0.32, 0x532028)
  letters(f, 0, 40.298, 4.433, 5.68, 1.33, 32)
  for (let x of [-2.82, 2.82]) b(x, 40.26, 4.42, 0.059, 1.43, 0.064, 0xaa7954)
  for (let j = 0; j < 24; j++) {
    const d = (t) => p(cos((t * pi) / 24) * 3.17, 49.64 + sin((t * pi) / 24) * 3.17, 3.17)
    tri(d(j), d(j + 1), p(0, 49.64, 3.17), limestone)
  }
  arch(f, 0, 49.64, 3.26, 2.74, 0.399)
  arch(f, 0, 49.7, 3.31, 1.81, 0.22)
  arch(f, 0, 50.58, 3.35, 0.529, 0.163, 0, pi * 2)
  const hood = Array.from({ length: 33 }, (_, i) => [
    0.5 + 0.5 * cos((i * pi) / 32),
    0.04 + 0.96 * sin((i * pi) / 32),
  ])
  carving(f, 'fan', 0, 49.56, 3.406, 6.16, 3.16, hood)
  ledge(f, 0, 49.43, 3.05, 6.68)
  ledge(f, 0, 40.07, 3.52, 6.04)
  for (let i = -9; i <= 9; i++) b(i * 0.31, 49.23, 3.083, 0.169, 0.21, 0.39, light)
}
export function cinema() {
  const f = frame(73.48, -93.91, -pi / 2 + 0.145),
    p = f.point,
    b = f.box
  b(0, 35.05, -0.33, 11.83, 15.73, 1.36, limestone)
  panel(f, 0, 35.32, 0.39, 7.45, 5.39, 30, glass, 6, 2)
  panel(f, 0, 41.31, 0.418, 7.36, 8.87, 39, light, 0.25, 1)
  for (let j = -3; j <= 3; j++) b(j * 1.05, 35.31, 0.555, 0.13, 5.3, 0.18, light)
  b(0, 38.54, 0.536, 7.56, 0.27, 0.23, light)
  b(0, 40.21, 0.534, 7.56, 0.21, 0.23, light)
  for (let h of [40.67, 50.25, 50.85]) ledge(f, 0, h, 0.61, 10.2)
  for (let s of [-1, 1]) {
    for (let j = 0; j < 10; j++) b(s * 4.66, 35.13 + j * 0.556, 0.48, 1.78, 0.513, 0.79, limestone)
    column(f, s * 4.12, 0.67, 41, 9.25, 0.467)
    column(f, s * 5.13, 0.43, 41, 9.25, 0.324)
    for (let i = 0; i < 5; i++) b(s * (3.95 + i * 0.31), 50.84, 0.76, 0.184, 0.19, 0.427, light)
    photo(f, 'facade', s * 4.58, 35.24, 0.94, 1.36, 5.19)
  }
  b(0, 44.79, 0.558, 4.791, 2.69, 0.122, glass)
  for (let i = -2; i <= 2; i++) b(i * 0.945, 45.83, 0.658, 0.071, 1.68, 0.08, light)
  b(0, 46.12, 0.682, 5.647, 0.083, 0.089, light)
  arch(f, 0, 46.24, 0.64, 3.43, 0.41)
  for (let i = -12; i <= 12; i++) post(...p(i * 0.28, 41.12, 1.07), 0.067, 0.689, limestone, 8, 0.099)
  b(0, 41.84, 1.07, 7.47, 0.113, 0.25, light)
  photo(f, 'gaumont', 0, 41.82, 0.756, 6.91, 8.13)
  photo(f, 'vestibule', 0, 35.32, 0.513, 7.39, 5.18)
  for (let u of [-3.37, 3.37]) b(u, 41.84, 0.771, 0.114, 5.2, 0.119, 0xbaa077)
  for (let y of [41.98, 46.04]) b(0, y, 0.79, 6.91, 0.089, 0.149, 0xbaa077)
  arch(f, 0, 46.53, 0.844, 3.29, 0.139)
  for (let i = 0; i < 8; i++) b((i - 3.5) * 0.98, 50.01, 0.56, 0.24, 0.34, 0.43, light)
  panel(f, 0, 51.31, 0.264, 7.02, 2.03, 30, glass, 8)
  for (let i = -4; i <= 4; i++) b(i * 0.924, 51.2, 0.34, 0.1, 2.3, 0.22, light)
  for (let i = 0; i < 24; i++) {
    const q = (t) => p(4.26 * cos((t * pi) / 24), 53.35 + 2.42 * sin((t * pi) / 24), 0.254)
    tri(q(i), q(i + 1), p(0, 53.35, 0.254), limestone)
    beam(q(i), q(i + 1), 0.16, light)
  }
  ledge(f, 0, 53.05, 0.52, 8.69)
  carving(f, 'pathe', 0, 50.15, 1.969, 10.65, 5.45, [
    [0, 0],
    [0.039, 0.099],
    [0.156, 0.288],
    [0.164, 0.649],
    [0.24, 0.73],
    [0.356, 0.9],
    [0.462, 0.953],
    [0.55, 0.954],
    [0.687, 0.859],
    [0.852, 0.682],
    [0.846, 0.276],
    [0.964, 0.08],
    [1, 0],
  ])
  for (let s of [-1, 1]) {
    for (let i = 0; i < 16; i++) {
      const a = i / 16,
        b = (i + 1) / 16
      const column = (u, h) => p(s * (3.468 + 2.176 * u), h, 0.966 + 0.204 * sin(u * 4 * pi))
      quad(
        column(a, 41.33),
        column(b, 41.33),
        column(b, 50.23),
        column(a, 50.23),
        0xffffff,
        22,
        ...uv('pilaster', 1 - a, 0),
        ...uv('pilaster', 1 - b, 1),
      )
    }
  }
  turret(68.59, -87.31, 0.953)
  turret(71.03, -101.21, -0.615)
  const X = 69.17,
    Z = -94.56
  const dome = (a, t) => [X + 5.84 * cos(t) * cos(a), 53.4 + 6.48 * sin(t), Z + 5.84 * cos(t) * sin(a)]
  lathe(
    X,
    52.89,
    Z,
    [
      [5.81, 0],
      [5.92, 0.18],
      [5.925, 0.41],
      [5.941, 0.53],
      [5.82, 0.65],
    ],
    zinc,
    64,
  )
  for (let i = 0; i < 48; i++)
    for (let j = 0; j < 14; j++) {
      const a = (i * pi) / 24,
        b = a + pi / 24,
        t = (j * pi) / 28,
        r = t + pi / 28
      quad(
        dome(a, t),
        dome(b, t),
        dome(b, r),
        dome(a, r),
        0x343e50,
        247,
        i * 0.61,
        j * 0.62,
        (i + 1) * 0.61,
        (j + 1) * 0.62,
      )
      if ((i + 3) % 4 === 0) beam(dome(a, t), dome(a, r), 0.079, 0x958f81)
      if (j % 2 === 0) beam(dome(a, t), dome(b, t), 0.032, 0x737b7e)
    }
  // The lantern and the oval side lights sit above the slate skirt.
  for (let sign of [-1, 1]) {
    const a = 0.145 + sign * 1.24
    const o = frame(X, Z, a - pi / 2)
    const pt = (i, r, d) => o.point(cos((i * pi) / 16) * r, 56.64 + sin((i * pi) / 16) * r, d)
    for (let i = 0; i < 32; i++) {
      tri(pt(i, 0.74, 5.341), pt(i + 1, 0.74, 5.341), pt(i, 0, 5.341), 0x243446)
      quad(
        pt(i, 0.838, 5.351),
        pt(i + 1, 0.838, 5.351),
        pt(i + 1, 0.878, 4.27),
        pt(i, 0.878, 4.27),
        0x40454e,
      )
      for (let r of [0.738, 0.843]) beam(pt(i, r, 5.369), pt(i + 1, r, 5.369), 0.056, 0xb0a58f, 6)
    }
    for (let i of [0, 8]) beam(pt(i, 0.74, 5.39), pt(i + 16, 0.74, 5.39), 0.036, 0x898a81)
    lathe(
      ...o.point(0, 57.48, 5.21),
      [
        [0.26, 0],
        [0.32, 0.118],
        [0.21, 0.28],
        [0, 0.67],
      ],
      0x918c7e,
      9,
    )
  }
  const skylight = (u, h) =>
    dome(0.145 + (u - 0.5) * 0.94, 0.355 + 0.739 * h).map((a, i) => a + [0.137, 0.09, 0.024][i])
  for (let j = 0; j < 10; j++)
    for (let i = 0; i < 12; i++) {
      const a = i / 12,
        b = (i + 1) / 12,
        y = j / 10,
        t = (j + 1) / 10
      quad(
        skylight(a, y),
        skylight(b, y),
        skylight(b, t),
        skylight(a, t),
        0xffffff,
        22,
        ...uv('glass', a, y),
        ...uv('glass', b, t),
      )
      if (i === 0 || i === 11) beam(skylight(i ? b : a, y), skylight(i ? b : a, t), 0.087, shadow)
      if (j === 0 || j === 9) beam(skylight(a, j ? t : y), skylight(b, j ? t : y), 0.089, shadow)
    }
  lathe(
    X,
    59.71,
    Z,
    [
      [1.65, 0],
      [1.72, 0.22],
      [1.25, 0.38],
      [1.31, 0.69],
      [1.38, 0.74, 0x958f84],
      [1.38, 0.83],
      [1.082, 0.91],
      [1.032, 1.06],
      [0.821, 1.32],
      [0.49, 1.469],
      [0.49, 1.57],
      [0.799, 1.59],
      [0.855, 1.728, 0x908979],
      [0.569, 1.81],
      [0.393, 1.88],
      [0.313, 2.07],
      [0.345, 2.19],
      [0.316, 2.4],
      [0.169, 2.58],
      [0.083, 2.64],
      [0.026, 5.3],
    ],
    0x333c48,
    32,
  )
  for (let j = 0; j < 16; j++) {
    const a = (j * pi) / 8
    beam(
      [X + 1.051 * cos(a), 60.711, Z + 1.051 * sin(a)],
      [X + 0.474 * cos(a), 61.223, Z + 0.474 * sin(a)],
      0.046,
      0x717677,
    )
  }
  // The long theatre wall along the passage is divided into tall paired bays.
  const wing = frame(31.76, -89.52, 0.158)
  zincRoof(wing)
  // Stone reveals and sill returns connect the projecting frames to the
  // surveyed wall, including the narrow end bays beside the two corners.
  for (let s of [-1, 1]) {
    const x = 33.91 * s
    wing.box(x, 35.04, 0.04, 2.49, 15.41, 0.18, limestone, 25)
    panel(wing, x, 35.41, 0.16, 1.8, 4.61, 30, glass, 2, 2)
    for (let h of [40.64, 45.36]) {
      panel(wing, x, h, 0.15, 1.65, 3.71, 40, limestone, 0.25, 1)
      ledge(wing, x, h - 0.45, 0.18, 2.58)
    }
    column(wing, s * 32.67, 0.277, 40.53, 9.47, 0.288)
    ledge(wing, x, 49.94, 0.21, 2.62)
  }
  for (let i = -5; i <= 5; i++) {
    let u = i * 5.94
    panel(wing, u, 35.34, 0.19, 5.43, 4.98, 30, glass, 3, 2)
    panel(wing, u, 40.46, 0.19, 4.74, 9.17, 40, limestone, 0.25, 2)
    for (let y of [40.05, 45.04, 49.94]) ledge(wing, u, y, 0.21, 6)
    if (i > -5) column(wing, u - 2.96, 0.29, 40.53, 9.47, 0.307)
    for (let s of [-1, 1]) {
      wing.box(u + s * 2.784, 35.215, 0.104, 0.357, 4.921, 0.329, limestone, 25)
      wing.box(u + s * 2.422, 40.53, 0.065, 0.126, 9.427, 0.336, light)
    }
    for (let y of [40.62, 45.58]) {
      wing.box(u, y, 0.34, 4.81, 0.119, 0.527, shadow)
      wing.box(u, y + 0.67, 0.492, 4.864, 0.073, 0.094, ion)
      for (let k = -8; k <= 8; k++) wing.box(u + k * 0.284, y + 0.081, 0.466, 0.029, 0.571, 0.042, ion)
    }
    for (let k = -2; k <= 2; k++) wing.box(u + k * 0.883, 40.53, 0.235, 0.064, 9.34, 0.078, 0x857762)
    for (let k = -1; k <= 1; k++) wing.box(u + k * 1.794, 35.37, 0.228, 0.085, 4.643, 0.112, ion)
    wing.box(u, 38.31, 0.245, 5.51, 0.127, 0.116, ion)
    if (i >= 3) {
      wing.box(u, 38.55, 0.33, 5.41, 0.92, 0.27, 0x592731)
      letters(wing, u, 38.61, 0.481, 4.8, 0.81, 32)
    }
  }
}
