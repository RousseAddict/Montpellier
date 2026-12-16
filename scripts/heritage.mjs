import { pavilion, upperPavilion } from './prefecture-roof.mjs'
import { xy, angle } from './peyrou-levels.mjs'
import { frame, quad, tri, pi, tau, cos, sin, lathe, beam, post, tint } from './mesh.mjs'
import { letters } from './signs.mjs'
import { uv } from './plates-photo.mjs'

const cream = 0xf6ecd7,
  stone = 0xe0cfaf,
  base = 0xc4b298,
  bronze = 0x414238,
  iron = 0x303438
export function photo(f, name, u, y, v, w, h, l = 0, r = 1, bottom = 0, top = 1) {
  const p = f.point
  quad(
    p(u - w / 2, y, v),
    p(u + w / 2, y, v),
    p(u + w / 2, y + h, v),
    p(u - w / 2, y + h, v),
    0xffffff,
    22,
    ...uv(name, l, bottom),
    ...uv(name, r, top),
  )
}
export function glass(f, u, y, v, w, h, n = 2, rows = 1, c = 0x64727b) {
  const p = f.point
  quad(
    p(u - w / 2, y, v),
    p(u + w / 2, y, v),
    p(u + w / 2, y + h, v),
    p(u - w / 2, y + h, v),
    c,
    f.glassMaterial ?? 30,
    0,
    0,
    f.glassMaterial ? 1 : n,
    f.glassMaterial ? 1 : rows,
  )
}
function arch(f, u, y, v, r, d, col) {
  for (let j = 0; j < 24; j++) {
    const p = (i, s) => f.point(u + cos((i * pi) / 24) * s, y + sin((i * pi) / 24) * s, v)
    quad(p(j, r), p(j + 1, r), p(j + 1, r + d), p(j, r + d), j % 3 ? col : tint(col, 0.91))
  }
}
function stoneBay(f, u, y, v, w, h, fronton) {
  const b = f.box
  glass(f, u, y, v, w, h, 3, 5, 0x3b4547)
  for (let s of [-1, 1]) {
    b(u + s * (w / 2 + 0.1), y - 0.12, v + 0.05, 0.21, h + 0.29, 0.21, cream)
    b(u + s * (w / 2 + 0.22), y - 0.17, v + 0.02, 0.07, h + 0.35, 0.18, base)
  }
  b(u, y - 0.21, v + 0.12, w + 0.72, 0.21, 0.48, cream)
  b(u, y + h, v + 0.12, w + 0.55, 0.25, 0.46, stone)
  b(u, y + h + 0.24, v + 0.13, w + 0.78, 0.14, 0.56, cream)
  if (fronton) {
    const p = (x, dy) => f.point(u + x, y + h + dy, v + 0.35)
    tri(p(-w * 0.77, 0.38), p(0, 1.09), p(w * 0.77, 0.38), stone)
    for (let s of [-1, 1]) beam(p(0, 1.1), p(s * w * 0.79, 0.37), 0.112, cream, 6)
  }
}
export function statue(f, x, y, z, k, c = bronze, seated = false) {
  const p = (u, a, d) => f.point(x + k * u, y + k * a, z + k * d)
  lathe(
    ...p(0, 0, 0),
    [
      [0.39, 0],
      [0.34, 0.29],
      [0.24, 0.83],
      [0.31, 1.17],
      [0.14, 1.27],
      [0.11, 1.38],
      [0.157, 1.45],
      [0.147, 1.6],
      [0.08, 1.66],
      [0, 1.67],
    ].map((r) => r.map((v) => v * k)),
    c,
    12,
  )
  for (let s of [-1, 1]) {
    const elbow = p(0.31 * s, 0.86, 0.142),
      knee = p(0.156 * s, 0.52, seated ? 0.46 : 0.17)
    beam(p(0.23 * s, 1.14, 0), elbow, 0.106 * k, c)
    beam(elbow, p(s * 0.13, 0.78, 0.34), 0.092 * k, c)
    beam(p(s * 0.13, 0.73, 0.05), knee, 0.155 * k, c)
    beam(knee, p(0.14 * s, 0.03, seated ? 0.52 : 0.24), 0.124 * k, c)
  }
}
function court() {
  // Six freestanding Corinthian columns. The survey closes the entire
  // portico with a gable wall, 8.6 m forward of the recessed entrance.
  const f = frame(-517.24, -333.73, 0.0875),
    b = f.box,
    p = f.point
  b(0, 50.32, -8.48, 16.95, 18.14, 0.59, stone)
  b(0, 50.31, -4.08, 16.9, 3.12, 9.76, base)
  b(0, 53.22, -4, 17.18, 0.29, 9.93, cream)
  for (let j = 0; j < 15; j++)
    b(0, 50.62, 1.13 + j * 0.355, 15.34, 2.73 - 0.163 * j, 0.38, j % 2 ? stone : 0xd3c3a9)
  for (let s of [-1, 1]) {
    b(s * 8.12, 50.68, 3.43, 0.92, 2.54, 5.37, stone)
    b(s * 8.12, 53.22, 3.43, 1.05, 0.23, 5.4, cream)
    b(s * 5.61, 53.49, -6.92, 1.79, 1.37, 1.6, base)
    b(s * 5.61, 54.83, -6.92, 1.99, 0.22, 1.79, cream)
    statue(f, s * 5.61, 55.05, -6.86, 1.52, 0xbab39e)
    for (let j = 0; j < 8; j++) b(s * 5.43, 54 + j * 1.28, -8.15, 5.91, 0.039, 0.08, base)
  }
  glass(f, 0, 53.48, -8.09, 4.07, 7.65, 2, 4, 0x263036)
  for (let y of [53.71, 59.52, 61.12]) b(0, y, -7.99, 4.85, 0.26, 0.41, cream)
  for (let side of [-1, 1]) {
    const wing = frame(...f.p(side * 12.96, -7.47), side > 0 ? 0.063 : 0.064)
    wing.box(0, 50.37, 0, 9.49, 13.65, 0.44, stone)
    for (let i = -1; i <= 1; i++) stoneBay(wing, i * 2.76, 58.01, 0.26, 1.35, 3.68, i === 0)
    for (let y of [55.52, 56.96, 63.46]) wing.box(0, y, 0.28, 9.63, 0.21, 0.5, cream)
    glass(wing, 0, 51.03, 0.25, 3.02, 3.28, 6, 1, iron)
    arch(wing, 0, 54.26, 0.35, 0, 1.51, iron)
    arch(wing, 0, 54.26, 0.37, 1.52, 0.29, cream)
    const outer = frame(...f.p(side * 24.31, 14.12), 0.09)
    outer.box(0, 50.5, 0, 14.04, 14.93, 0.35, stone)
    for (let i = -1; i <= 1; i++) {
      stoneBay(outer, i * 3.58, 58, 0.22, 1.78, 3.95, i === 0)
      stoneBay(outer, i * 3.58, 52.73, 0.22, 1.42, 2.42, false)
    }
    for (let y of [51.57, 55.76, 56.97, 64.15, 65.03]) outer.box(0, y, 0.26, 14.15, 0.24, 0.47, cream)
  }
  b(0, 65.68, -3.93, 16.98, 2.81, 8.93, stone)
  for (let [y, d] of [
    [65.66, 0.83],
    [66.06, 0.75],
    [67.32, 0.89],
    [67.91, 1.03],
    [68.27, 1.13],
  ])
    b(0, y, 0.24, 17.17, 0.197, d, cream)
  // Close the space behind the pediment up to the two measured roof slopes.
  for (let d of [-1, 1]) {
    quad(
      p(0, 71.924, 1.06),
      p(8.59 * d, 68.456, 1.06),
      p(8.59 * d, 68.456, -0.17),
      p(0, 71.924, -0.17),
      0xbf8262,
      249,
    )
    b(8.41 * d, 67.38, 0.3, 0.25, 1.07, 1.54, stone)
    if (d === 1) beam(p(0, 71.922, 1.12), p(0, 71.922, -43.99), 0.145, 0xca8b69, 8)
  }
  const point = (u, y) => p(u, y, 1.09)
  tri(
    point(-8.71, 68.41),
    point(0, 71.93),
    point(8.71, 68.41),
    0xffffff,
    22,
    uv('judge', 0, 0.465),
    uv('judge', 0.5, 1),
    uv('judge', 1, 0.465),
  )
  photo(f, 'judge', 0, 65.88, 1.088, 17.31, 2.54, 0, 1, 0, 0.465)
  for (let s of [-1, 1]) beam(point(s * 8.68, 68.45), point(0, 71.93), 0.093, cream, 6)
  for (let row = 0; row < 2; row++)
    for (let i = 0; i < 6; i++) {
      const u = (i - 2.5) * 2.94,
        v = -0.24 - row * 4.68
      b(u, 53.5, v, 1.78, 0.32, 1.78, stone)
      lathe(
        ...p(u, 53.81, v),
        [
          [0.84, 0],
          [0.84, 0.12],
          [0.71, 0.21],
          [0.76, 0.33],
          [0.68, 0.46],
          [0.555, 10.3],
          [0.62, 10.37],
          [0.62, 10.52],
          [0.55, 10.56],
          [0.82, 11.72],
          [0.91, 11.79],
          [0.91, 11.91],
        ],
        cream,
        32,
      )
      for (let k = 0; k < 24; k++) {
        const a = (k * pi) / 12
        beam(
          p(u + 0.674 * cos(a), 54.31, v + 0.674 * sin(a)),
          p(u + 0.551 * cos(a), 64.13, v + 0.551 * sin(a)),
          0.044,
          stone,
          4,
        )
      }
      for (let j = 0; j < 4; j++) {
        const r = frame(...f.p(u, v), 0.0875 + (j * pi) / 2)
        for (let t = 0; t < 10; t++) {
          const pt = (a, h) =>
            r.point(
              sin(((a / 10 - 0.5) * pi) / 2) * (0.58 + 0.31 * h),
              64.19 + h * 1.44,
              cos(((a / 10 - 0.5) * pi) / 2) * (0.58 + 0.31 * h),
            )
          quad(
            pt(t, 0),
            pt(t + 1, 0),
            pt(t + 1, 1),
            pt(t, 1),
            0xffffff,
            22,
            ...uv('acanthus', t / 10, 0),
            ...uv('acanthus', (t + 1) / 10, 1),
          )
        }
      }
      b(u, 65.55, v, 1.82, 0.19, 1.82, cream)
    }
  for (let s of [-1, 1]) {
    const w = frame(...f.p(17.35 * s, 3.36), 0.0875 + (s * pi) / 2)
    w.box(0, 50.71, 0.19, 20.95, 14.6, 0.39, stone)
    for (let j = -2; j <= 2; j++) {
      stoneBay(w, j * 3.76, 57.46, 0.42, 1.76, 4.51, j === 0)
      glass(w, j * 3.76, 51.5, 0.42, 1.54, 3.16, 7, 2, iron)
      w.box(j * 3.76, 54.62, 0.48, 2.12, 0.239, 0.29, cream)
    }
    for (let y of [51.42, 55.29, 56.43, 63.84, 64.92]) {
      w.box(0, y, 0.42, 21.07, 0.22, 0.58, cream)
      w.box(0, y - 0.086, 0.41, 21.08, 0.107, 0.315, base)
    }
    for (let j = -10; j <= 10; j++) w.box(0, 51.86 + j * 0.32 + 3.22, 0.397, 20.95, 0.019, 0.043, base)
  }
  for (let i = -18; i <= 18; i++)
    if (Math.abs(i) > 3) {
      const u = i * 0.914
      b(u, 50.79, 13.71, 0.071, 2.12, 0.071, iron)
      for (let j = -2; j <= 2; j++) post(...p(u + j * 0.182, 51.06, 13.71), 0.028, 1.91, iron, 5, 0.018)
      for (let y of [51.42, 52.58]) b(u, y, 13.71, 0.92, 0.062, 0.08, iron)
      if (Math.abs(i) === 4 || !(i % 6)) {
        b(u, 50.84, 13.71, 0.4, 2.55, 0.4, iron)
        lathe(
          ...p(u, 53.39, 13.71),
          [
            [0.32, 0],
            [0.32, 0.11],
            [0.15, 0.16],
            [0.17, 0.33],
            [0, 0.49],
          ],
          iron,
        )
      }
    }
}
function faculty() {
  const f = frame(-462.44, -508.21, 0.0352),
    b = f.box
  b(1.2, 30.25, -0.18, 69.04, 23.24, 0.51, stone)
  const pitch = 4.59
  for (let i = -7; i <= 7; i++) {
    const u = i * pitch
    if (!i) photo(f, 'med', u, 37.59, 0.146, pitch, 15.94, 0.334, 0.666)
    else {
      photo(f, 'med', u, 42.08, 0.146, pitch, 11.45, 0.003, 0.332, 0.282, 1)
      photo(f, 'med', u, 37.59, 0.146, pitch, 4.49, 0.065, 0.223, 0, 0.282)
    }
    for (let [y, h, w] of [
      [38, 3.61, 1.33],
      [43.46, 3.34, 1.34],
      [49.09, 1.67, 1.18],
    ]) {
      if (!i && y === 38) continue
      b(u, y - 0.1, 0.191, w + 0.48, 0.146, 0.36, base)
      b(u, y + h + 0.04, 0.191, w + 0.64, 0.194, 0.35, cream)
      for (let s of [-1, 1]) b(u + s * (w * 0.5 + 0.065), y, 0.188, 0.113, h, 0.159, stone)
    }
    for (let j = 0; j < 5; j++) {
      let x = u + (pitch * (j - 2)) / 5
      for (let m = 0; m < 3; m++)
        b(x, 51.21 + 0.47 * m, 0.174 + 0.13 * m, 0.234, 0.58, 0.32 + m * 0.23, m === 2 ? cream : base)
      arch(f, x + 0.459, 52.71, 0.73, 0.323, 0.14, stone)
    }
  }
  for (let y of [37.43, 42.08, 43.29, 48.92, 53.17])
    b(1.23, y, 0.18, 68.92, 0.13, y > 52 ? 1.42 : 0.29, stone)
  b(0, 32.1, 4.46, 7.45, 5.55, 9.24, base, 250)
  b(0, 37.5, 4.57, 7.64, 0.22, 9.36, 0xd3c7b3)
  for (let j = 0; j < 15; j++) b(0, 37.72, 0.61 * j, 7.18, 0.013, 0.021, base)
  for (let s of [-1, 1]) {
    b(s * 3.63, 37.58, 4.1, 0.45, 1.07, 8.27, stone)
    b(s * 3.63, 38.58, 4.1, 0.56, 0.16, 8.27, cream)
    b(s * 2.94, 37.68, 0.97, 1.26, 1.29, 1.36, stone)
    b(s * 2.94, 38.86, 0.97, 1.44, 0.19, 1.46, cream)
    // Trace the two bronzes separately on the historic elevation.
    const outline =
      s < 0
        ? [
            [229, 447],
            [230, 427],
            [225, 417],
            [230, 406],
            [238, 399],
            [242, 397],
            [241, 390],
            [246, 386],
            [250, 389],
            [251, 397],
            [259, 402],
            [261, 422],
            [254, 447],
          ]
        : [
            [402, 445],
            [405, 422],
            [406, 405],
            [412, 399],
            [410, 392],
            [415, 390],
            [419, 393],
            [419, 399],
            [426, 402],
            [432, 418],
            [432, 446],
          ]
    const q = ([x, y], z) =>
      f.point(s * 2.94 + (x - (s < 0 ? 244 : 416)) * 0.032, 39.05 + (447 - y) * 0.036, z)
    for (let j = 0; j < outline.length; j++) {
      const a = outline[j],
        r = outline[(j + 1) % outline.length],
        mid = [s < 0 ? 244 : 416, 415]
      const tc = ([x, y]) => uv('med', (x - 126) / 401, (476 - y) / 450)
      tri(q(a, 1.42), q(r, 1.42), q(mid, 1.62), 0xffffff, 22, tc(a), tc(r), tc(mid))
      quad(q(a, 1.42), q(r, 1.42), q(r, 0.78), q(a, 0.78), 0x35433e)
    }
    statue(f, 2.94 * s, 39.05, 0.887, 1.143, 0x35423e, true)
    b(s * 1.35, 37.72, 0.363, 0.48, 3.23, 0.58, cream)
    for (let y of [37.74, 40.73]) b(s * 1.35, y, 0.37, 0.62, 0.24, 0.74, stone)
  }
  photo(f, 'medDoor', 0, 37.72, 0.486, 4.59, 6.24)
  arch(f, 0, 42.04, 0.572, 1.64, 0.23, cream)
  arch(f, 0, 42.04, 0.616, 1.88, 0.097, base)
}
function prefecture() {
  const f = frame(-205.18, -306.92, 0.096),
    b = f.box,
    p = f.point
  const buff = 0xe3cdad,
    cornice = 0xf6e2c4,
    slate = 0x596575
  const cap = (f, x, h, v, w) => {
    const b = f.box
    for (let [a, o, r, l, col] of [
      [0, 0.18, 0.09, 0.62, base],
      [0.106, 0.23, 0.16, 0.72, buff],
      [0.263, 0.27, 0.12, 0.89, cornice],
    ])
      b(x, h + a, v + o, w + r, r, l, col)
    for (let i = -Math.floor(w / 0.78); i <= Math.floor(w / 0.78); i++)
      b(x + 0.39 * i, h - 0.134, v + 0.248, 0.149, 0.179, 0.35, stone)
  }
  function rail(f, x, y, v, w, n) {
    const b = f.box
    b(x, y, v, w, 0.129, 0.351, stone)
    for (let i = 0; i < n; i++) {
      const u = x + ((i + 0.5) / n - 0.5) * w
      lathe(
        ...f.point(u, y + 0.118, v),
        [
          [0.096, 0],
          [0.09, 0.093],
          [0.046, 0.127],
          [0.087, 0.218],
          [0.078, 0.283],
          [0.039, 0.422],
          [0.069, 0.526],
          [0.096, 0.573],
        ],
        cornice,
        7,
      )
    }
    for (let d of [-1, 1]) b(x + d * w * 0.5, y, v, 0.21, 0.751, 0.32, buff)
    b(x, y + 0.672, v, w + 0.263, 0.135, 0.427, cornice)
  }
  function relief(f, x, h, v, w, arched) {
    const q = (a, b) => f.point(x + w * a, h + b, v + 0.22)
    const y = (t) => (arched ? 0.83 * (1 - 4 * t * t) : 0.783 * (1 - Math.abs(t) * 2))
    for (let i = 0; i < 16; i++) {
      const t = i / 16 - 0.5,
        k = t + 0.0625
      quad(q(t, 0), q(k, 0), q(k, y(k)), q(t, y(t)), 0xc3af93)
      beam(q(t, y(t)), q(k, y(k)), 0.102, cornice, 6)
    }
    f.box(x, h - 0.134, v, w + 0.15, 0.146, 0.57, cornice)
  }
  function lower(f, x, v, arched) {
    const b = f.box
    const h = arched ? 3.328 : 3.39
    glass(f, x, 48.495, v, 1.891, h, 4, 6, 0x4c5150)
    b(x, 48.32, v + 0.069, 2.241, 0.18, 0.349, cornice)
    for (let s of [-1, 1]) {
      b(x + s * 0.992, 48.45, v + 0.074, 0.121, 3.67, 0.198, cornice)
      b(x + s * 0.471, 48.46, v + 0.074, 0.065, 3.423, 0.12, buff)
    }
    b(x, 48.47, v + 0.07, 0.067, 3.47, 0.12, cornice)
    for (let i = 0; i < 5; i++) b(x, 49.01 + i * 0.56, v + 0.07, 1.857, 0.037, 0.115, stone)
    if (arched) {
      arch(f, x, 51.68, v + 0.01, 0, 0.94, iron)
      arch(f, x, 51.68, v + 0.083, 0.946, 0.147, cream)
      b(x, 52.412, v + 0.105, 0.346, 0.487, 0.34, stone)
    } else {
      b(x, 51.86, v + 0.063, 2.246, 0.145, 0.315, cornice)
      b(x, 52.052, v + 0.059, 2.508, 0.124, 0.506, buff)
      b(x, 52.037, v + 0.206, 0.33, 0.349, 0.326, buff)
    }
  }
  for (let d of [-1, 1]) {
    const wing = frame(...f.p(17.69 * d, -0.819), 0.096)
    const box = wing.box
    box(0, 46, -0.171, 18.477, 15.945, 0.45, buff, 250)
    box(0, 47.3, 0.01, 18.54, 0.99, 0.43, base, 250)
    for (let j = 0; j < 4; j++) {
      const x = (j - 1.5) * 4.59
      lower(wing, x, 0.131, false)
      const arched = (d === 1 ? 3 - j : j) % 2 === 1
      photo(wing, arched ? 'archedBay' : 'prefBay', x, 53.416, 0.101, 4.517, 7.03, 0, 1, 0, 0.928)
      for (let i of [-1, 1]) {
        box(x + 1.041 * i, 53.88, 0.168, 0.158, 4.825, 0.243, stone)
        box(x + 1.166 * i, 54.017, 0.177, 0.061, 4.688, 0.187, cornice)
      }
      rail(wing, x, 53.71, 0.371, 2.27, 10)
      relief(wing, x, 58.826, 0.214, 2.845, arched)
    }
    cap(wing, 0, 60.422, 0.06, 18.51)
    for (let h of [48.13, 53.024, 53.285, 59.984, 61.015]) box(0, h, 0.21, 18.548, 0.179, 0.561, cornice)
    for (let j = -1; j <= 1; j++) rail(wing, j * 6, 61.171, 0.19, 5.44, 20)
    for (let j of [-1.5, -0.5, 0.5, 1.5]) box(5.969 * j, 61.113, 0.122, 0.691, 0.989, 0.639, buff)
  }
  b(0, 46, -0.257, 17.022, 16.211, 0.598, buff, 250)
  for (let i of [-7.47, -2.912, 2.912, 7.47]) {
    for (let j = 0; j < 12; j++) b(i, 47.706 + 0.456 * j, 0.144, 1.791, 0.422, 0.326, j % 3 ? buff : 0xdcc6a5)
    for (let d of [-1, 1]) {
      const u = i + d * 0.488
      b(u, 53.26, 0.535, 0.919, 0.231, 1.044, stone)
      lathe(
        ...p(u, 53.48, 0.51),
        [
          [0.512, 0],
          [0.494, 0.141],
          [0.42, 0.228],
          [0.39, 0.387],
          [0.351, 0.42],
          [0.299, 5.72],
          [0.346, 5.775],
          [0.323, 5.849],
          [0.466, 6.427],
          [0.475, 6.511],
        ],
        cornice,
        20,
      )
      for (let k = 0; k < 12; k++) {
        const a = (tau * k) / 12
        const q = (r, y) => p(u + r * cos(a), y, 0.51 + r * sin(a))
        beam(q(0.338, 59.4), q(0.447, 59.83), 0.054, 0xd6b998, 6)
        beam(q(0.296, 59.17), q(0.351, 53.97), 0.015, 0xdcc8ac, 4)
      }
      b(u, 59.948, 0.51, 1.01, 0.178, 1.008, stone)
    }
  }
  for (let d of [-1, 1]) {
    const x = d * 5.174
    lower(f, x, 0.179, true)
    photo(f, 'prefBay', x, 53.435, 0.111, 3.113, 6.593, 0.092, 0.924, 0, 0.937)
    relief(f, x, 58.76, 0.275, 2.78, false)
    rail(f, x, 53.394, 0.49, 2.38, 11)
    for (let j of [-1, 1]) b(x + j * 1.062, 53.73, 0.241, 0.136, 4.911, 0.24, cream)
  }
  // Recessed entrance, glazed semicircular fanlights and balcony consoles.
  for (let [h, r, z, u] of [
    [51.081, 1.68, 0.226, 47.226],
    [57.277, 1.596, 0.153, 53.4],
  ]) {
    glass(f, 0, u, z, r * 2, h - u, 4, 5, 0x3c3e36)
    arch(f, 0, h, z, 0, r, 0x404449)
    arch(f, 0, h, z + 0.041, r, 0.214, buff)
    arch(f, 0, h, z + 0.112, r + 0.199, 0.089, cornice)
    for (let j = 0; j < 13; j++)
      beam(
        p(0, h, z + 0.079),
        p(cos((pi * j) / 12) * r, h + sin((pi * j) / 12) * r, z + 0.079),
        0.025,
        0xb29b77,
      )
    for (let d of [-1, 1]) b(d * (r + 0.142), u, z + 0.031, 0.24, h - u, 0.291, cream)
    b(0, h - 0.028, z + 0.071, r * 2, 0.114, 0.143, stone)
    for (let j = -1; j <= 1; j++) b(j * r * 0.52, u, z + 0.069, 0.068, h - u, 0.066, buff)
  }
  for (let j of [-1, 1]) {
    b(j * 0.836, 47.31, 0.239, 1.627, 3.563, 0.076, 0x5a3d2d, 250)
    for (let a = 0; a < 2; a++)
      for (let h of [47.95, 49.312]) b(j * (0.441 + a * 0.767), h, 0.301, 0.587, 1.113, 0.077, 0x76553d)
    b(j * 1.642, 52.56, 0.59, 0.399, 0.71, 0.894, stone)
    b(j * 1.642, 52.829, 0.833, 0.521, 0.348, 1.261, cream)
    if (j === 1)
      for (let h of [53.064, 53.292, 60.158, 60.912, 61.325]) b(0, h, 0.37, 17.412, 0.205, 1.388, cornice)
  }
  b(0, 53.217, 0.991, 4.46, 0.243, 1.892, buff)
  rail(f, 0, 53.442, 1.907, 4.148, 18)
  for (let x of [-2.001, 2.001]) rail(frame(...f.p(x, 1.17), 0.096 + pi / 2), 0, 53.442, 0, 1.401, 6)
  cap(f, 0, 60.523, 0.502, 17.424)
  // Three-dimensional attic and hip roof. The upper LiDAR returns range
  // from 66.7 m at the balusters to 73.8 m on the central cap.
  b(0, 61.47, -5.97, 15.661, 5.036, 11.571, buff, 250)
  b(0, 61.56, -0.012, 15.847, 4.953, 0.39, stone)
  for (let d of [-1, 1]) {
    const x = d * 5.451
    photo(
      f,
      'prefClock',
      x,
      61.598,
      0.244,
      4.61,
      4.69,
      d < 0 ? 0.017 : 0.722,
      d < 0 ? 0.271 : 0.977,
      0.014,
      0.411,
    )
    for (let j of [-1, 1]) b(x + j * 1.357, 61.848, 0.286, 0.377, 3.615, 0.57, cornice)
    b(x, 64.999, 0.38, 3.241, 0.25, 0.834, cornice)
    b(x, 61.831, 0.403, 2.77, 0.162, 0.488, stone)
    rail(f, x, 65.865, 0.203, 4.129, 14)
  }
  for (let h of [61.416, 65.48, 66.416]) b(0, h, 0.186, 16.07, 0.204, 0.759, cornice)
  b(0, 61.327, 0.359, 5.441, 4.975, 0.684, buff)
  photo(f, 'cadran', 0, 61.649, 0.748, 4.512, 3.968)
  // The dial, bezel and hands are independent of the stone relief.
  for (let j = 0; j < 60; j++) {
    const q = (i, r, z) => p(r * cos((tau * i) / 60), 63.579 + r * sin((tau * i) / 60), z)
    tri(q(0, 0, 0.936), q(j, 1.003, 0.936), q(j + 1, 1.003, 0.936), 0xeee6d8)
    beam(q(j, j % 5 ? 0.868 : 0.747, 0.952), q(j, 0.935, 0.952), j % 5 ? 0.011 : 0.028, 0x48382d, 5)
  }
  beam(p(0, 63.579, 0.964), p(0.625, 64.01, 0.964), 0.039, 0x3f3430, 6)
  beam(p(0, 63.579, 0.972), p(-0.36, 63.965, 0.972), 0.052, 0x3f3430, 6)
  for (let j = 0; j < 64; j++) {
    const q = (i, r, z) => p(r * cos((tau * i) / 64), 63.579 + r * sin((tau * i) / 64), z)
    quad(
      q(j, 1.001, 0.968),
      q(j + 1, 1.001, 0.968),
      q(j + 1, 1.154, 0.918),
      q(j, 1.154, 0.918),
      j % 4 ? cream : stone,
    )
    if (j % 4 === 0) beam(q(j, 0.922, 0.837), q(j, 0.991, 0.849), 0.023, bronze)
  }
  for (let d of [-1, 1]) b(d * 2.576, 61.569, 0.659, 0.345, 4.219, 0.48, cornice)
  pavilion(f)
  b(0, 65.71, -1.038, 4.04, 5.39, 3.01, buff, 250)
  photo(f, 'lucarne', 0, 65.82, 0.596, 3.962, 5.371)
  for (let d of [-1, 1]) {
    b(d * 1.81, 66.133, 0.588, 0.313, 4.776, 0.579, cornice)
    b(d * 1.8, 70.661, 0.663, 0.674, 0.265, 0.78, stone)
    b(2.481 * d, 66.129, 0.196, 1.402, 0.681, 0.893, buff)
    for (let j = 0; j < 24; j++) {
      const a = (j * pi) / 24,
        e = ((j + 1) * pi) / 24
      const q = (t) => p(d * (2.39 + 0.69 * cos(t)), 66.998 + 0.65 * sin(t), 0.647)
      beam(q(a), q(e), 0.107, cream)
    }
    const x = d * 4.63
    b(x, 66.424, -1.676, 1.45, 1.03, 2.975, 0x858b90)
    b(x, 66.48, -0.156, 1.713, 0.149, 0.46, cream)
    for (let i of [-1, 1]) b(x + 0.669 * i, 66.554, -0.143, 0.223, 0.788, 0.397, stone)
    for (let i = 0; i < 18; i++) {
      const q = (a, z) => p(x + 0.714 * cos((pi * a) / 18), 67.418 + 0.71 * sin((pi * a) / 18), z)
      quad(q(i, -0.134), q(i + 1, -0.134), q(i + 1, -2.987), q(i, -2.987), 0x808895)
    }
    b(x, 67.33, -0.084, 1.159, 0.052, 0.139, buff)
    b(x, 66.937, -0.079, 0.062, 0.979, 0.144, buff)
    for (let i = 0; i < 16; i++) {
      const a = (pi * i) / 16
      tri(
        p(2.39 * d, 66.981, 0.592),
        p(d * (2.39 + 0.67 * cos(a)), 66.998 + 0.65 * sin(a), 0.592),
        p(d * (2.39 + 0.67 * cos(a + pi / 16)), 66.998 + 0.65 * sin(a + pi / 16), 0.592),
        buff,
      )
    }
    for (let j = 0; j < 32; j++) {
      const q = (k, r) => p(x + r * cos((tau * k) / 32), 67.417 + r * sin((tau * k) / 32), -0.159)
      tri(q(0, 0), q(j, 0.538), q(j + 1, 0.538), iron)
      quad(q(j, 0.531), q(j + 1, 0.531), q(j + 1, 0.722), q(j, 0.722), cream)
    }
    // Oeil-de-boeuf, moulded return and the scrolls flanking the clock dormer.
    for (let j = 0; j < 40; j++) {
      const arc = (k, r, v) => p(x + r * cos((k * tau) / 40), 67.417 + r * sin((k * tau) / 40), v)
      for (const [r, v, t, c] of [
        [0.543, -0.086, 0.061, stone],
        [0.642, -0.098, 0.071, cream],
        [0.721, -0.119, 0.045, buff],
      ]) {
        beam(arc(j, r, v), arc(j + 1, r, v), t, c, 6)
      }
      if (j % 5 === 0) beam(arc(j, 0.58, -0.045), arc(j, 0.75, -0.048), 0.048, cornice)
    }
    b(x, 68.048, -0.089, 0.227, 0.197, 0.238, cream)
    for (const s of [-1, 1]) {
      b(x + s * 0.73, 66.57, -0.092, 0.194, 0.777, 0.284, cream)
      b(x + s * 0.742, 67.279, -0.103, 0.26, 0.102, 0.356, cornice)
      const head = (j, r, v) => p(x + s * (0.755 + r * cos((j * pi) / 12)), 67.23 + r * sin((j * pi) / 12), v)
      for (let j = 0; j < 12; j++) beam(head(j, 0.151, 0.031), head(j + 1, 0.151, 0.031), 0.045, stone)
    }
    for (let j = 0; j < 53; j++) {
      const scroll = (k) => {
        const t = k / 53,
          a = 4.44 * pi * t
        return p(d * (2.488 + (0.589 - 0.505 * t) * cos(a)), 67.121 + (0.556 - 0.471 * t) * sin(a), 0.685)
      }
      beam(scroll(j), scroll(j + 1), 0.071, cornice, 7)
    }
    for (let j = 0; j < 15; j++) {
      const side = (k, h, v) => {
        const t = k / 15
        return p(d * (1.891 + 1.18 * t), 66.682 + h * (0.31 + 1.73 * (1 - t) ** 2 + 0.37 * sin(pi * t)), v)
      }
      quad(side(j, 0, 0.563), side(j + 1, 0, 0.563), side(j + 1, 1, 0.563), side(j, 1, 0.563), buff)
      quad(side(j, 1, 0.563), side(j + 1, 1, 0.563), side(j + 1, 1, -0.59), side(j, 1, -0.59), stone)
      beam(side(j, 1, 0.601), side(j + 1, 1, 0.601), 0.071, cream)
    }
    post(...p(d * 2.044, 71.001, 0.249), 0.077, 0.61, base)
    post(...p(d * 2.044, 71.559, 0.249), 0.185, 0.269, stone, 9, 0.069)
  }
  b(0, 70.786, 0.657, 4.291, 0.213, 0.821, cornice)
  for (let d of [-1, 1]) {
    b(d * 1.137, 66.411, 0.697, 0.232, 2.28, 0.325, buff)
    b(d * 1.114, 68.555, 0.764, 0.47, 0.172, 0.388, cornice)
  }
  arch(f, 0, 68.618, 0.794, 1.007, 0.153, cornice)
  for (let i = 0; i < 12; i++)
    post(...p((i - 5.5) * 0.089, 71.018, 0.813), 0.053, 0.47 - 0.056 * Math.abs(i - 5.5), buff)
  for (let i = -25; i <= 25; i++) {
    const t = (i * pi) / 25
    const q = (a, r) => p(1.392 * r * sin(a), 70.935 + 0.796 * r * cos(a), 0.942)
    if (Math.abs(i) < 12) beam(q(t, 1), q(t + pi / 25, 1), 0.048, cream, 5)
  }
  for (let j of [-1, 1])
    for (let i = 0; i < 3; i++) {
      const u = j * (2.1 + i * 0.122)
      b(u, 62.099, 0.751, 0.052, 2.85, 0.128, cream)
      b(u, 62.001, 0.778, 0.091, 0.185, 0.139, buff)
      b(u, 64.887, 0.779, 0.106, 0.174, 0.146, buff)
    }
  rail(f, 0, 65.722, 0.798, 2.819, 12)
  beam(p(0, 53.51, 2.03), p(0, 57.585, 5.686), 0.055, bronze)
  const flag = (t, v) =>
    p(-1.469 * t, 57.55 - 0.324 * t - v * 1.79, 5.714 + t * 0.665 + 0.244 * sin(6.65 * t + v))
  for (let j = 0; j < 18; j++)
    quad(
      flag(j / 18, 0),
      flag((j + 1) / 18, 0),
      flag((j + 1) / 18, 1),
      flag(j / 18, 1),
      [0x18396f, 0xfcfaf4, 0xc52e35][Math.floor(j / 6)],
    )
  for (let i = -54; i <= 54; i++) {
    if (Math.abs(i) < 6) continue
    b(i * 0.46, 47.11, 8.18, 0.042, 2.16, 0.05, iron)
    if (Math.abs(i) % 6 === 0) b(i * 0.46, 47.07, 8.18, 0.16, 2.42, 0.18, iron)
  }
  for (let s of [-1, 1]) {
    b(13.89 * s, 46.59, 8.18, 22.71, 1.19, 0.53, stone)
    b(13.89 * s, 49.1, 8.18, 22.71, 0.083, 0.085, iron)
    for (let j = -7; j <= 7; j++)
      lathe(
        ...f.point(s * (13.72 + j * 1.35), 47.36, 6.69),
        [
          [0.64, 0],
          [0.86, 0.87],
          [0.62, 1.41],
          [0, 1.53],
        ],
        j % 2 ? 0x5e703f : 0x546a37,
        9,
      )
  }
}
function castellane() {
  const f = frame(-195.607, -203.934, 0.72045),
    steel = 0x535557,
    zinc = 0x777d80
  for (let k = 0; k < 4; k++) {
    const long = k % 2 === 0,
      theta = (k * pi) / 2
    const side = frame(
      ...f.p(-sin(theta) * (long ? 11.89 : 28.14), cos(theta) * (long ? 11.89 : 28.14)),
      0.72045 + theta,
    )
    const b = side.box,
      w = long ? 56.29 : 23.78,
      n = long ? 22 : 3,
      run = w - 5.66,
      pitch = run / n
    b(0, 54.21, 0, w + 0.29, 0.38, 0.76, steel)
    b(0, 54.58, -0.17, w, 0.91, 0.35, zinc)
    b(0, 55.38, -0.13, w + 0.31, 0.094, 0.46, 0xb7bfc3)
    b(0, 44, -0.03, w, 0.98, 0.32, base)
    for (let s of [-1, 1]) {
      const u = s * (w / 2 - 1.405)
      b(u, 44.15, -0.23, 2.88, 10.24, 0.54, base)
      for (let j = 0; j < 18; j++)
        b(u, 45 + j * 0.52, 0.016, 2.83, 0.487, 0.19, j < 6 ? 0xaaa9a6 : j % 3 ? stone : 0xd8c6a8)
      b(u, 53.81, 0.19, 2.83, 0.23, 0.4, cream)
      for (let j = 0; j < 3; j++) b(u + (j - 1) * 0.98, 53.73, 0.38, 0.15, 0.48, 0.38, steel)
    }
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5 - n / 2) * pitch
      const door = long ? Math.abs(u) < 4.19 : Math.abs(u) < 3.02
      glass(side, u, 44.68, -0.144, pitch, 3.69, door ? 2 : 1, 1, door ? 0x635a50 : 0x475559)
      // The oblique photograph compresses the left-hand span. Split at
      // the two steel columns before projecting to three equal spans.
      if (k === 3) {
        const start = [0, 0.244, 0.61, 1]
        photo(side, 'marketGlass', u, 48.34, -0.152, pitch, 5.92, start[i], start[i + 1])
      } else glass(side, u, 48.34, -0.144, pitch, 5.92, long ? 1 : 4, 2, long ? 0x583e2f : 0x34464f)
      for (let s of [-1, 1]) b(u + pitch * 0.5 * s, 44.71, 0.049, 0.106, 9.62, 0.42, steel)
      for (let j = 0; j < 2; j++) b(u, 48.2 + j * 0.15, 0.072, pitch, 0.083, 0.31, zinc)
      if (long) {
        for (let j = 0; j < 39; j++)
          b(u, 48.54 + j * 0.143, 0.049, pitch - 0.078, 0.044, 0.218, j % 2 ? 0x73716c : 0x686964)
        b(u, 48.39, 0.11, 0.051, 5.85, 0.13, steel)
      } else {
        for (let j of [-1.5, -0.5, 0.5, 1.5]) {
          b(u + j * 1.47, 44.83, -0.049, 0.067, 3.41, 0.136, steel)
          if (i !== 1 || k !== 3) b(u + j * 1.47, 48.46, -0.082, 0.042, 5.68, 0.083, zinc)
        }
        for (let s of [-1, 1]) {
          b(u + pitch * 0.5 * s, 44.83, 0.082, 0.381, 9.51, 0.51, zinc)
          b(u + (pitch * 0.5 - 0.187) * s, 44.83, 0.321, 0.061, 9.47, 0.084, steel)
          b(u + pitch * 0.5 * s, 54.04, 0.22, 0.53, 0.23, 0.96, steel)
        }
        b(u, 45.16, 0.068, pitch, 0.16, 0.213, zinc)
        b(u, 47.72, 0.084, pitch, 0.091, 0.194, zinc)
      }
      if (door) {
        b(u, 45.51, 0.119, 0.068, 2.53, 0.19, steel)
        b(u, 47.99, 0.23, pitch, 0.091, 0.94, zinc)
        for (let s of [-1, 1]) b(u + s * 0.16, 46.23, 0.237, 0.044, 0.67, 0.094, 0xd0c5b2)
      }
    }
    if (long) {
      b(0, 48.28, 0.33, 10.07, 0.88, 0.27, 0x832a26)
      letters(side, 0, 48.32, 0.479, 9.4, 0.789, 33)
      for (let s of [-1, 1]) {
        let blade = frame(...side.p(s * (w / 2 - 1.31), 0.72), 0.72045 + theta + pi / 2)
        blade.box(0, 48.39, 0, 1.21, 4.28, 0.119, 0x922d2b)
        const q = (u, y, v) => blade.point(u, y, v)
        for (const t of [-1, 1]) {
          const x = 0.43 * t,
            v = 0.077 * t
          quad(
            q(x, 48.58, v),
            q(x, 52.46, v),
            q(-x, 52.46, v),
            q(-x, 48.58, v),
            cream,
            41,
            0.001,
            0.1878,
            0.249,
            0.2175,
          )
        }
      }
    } else if (k === 3) {
      // Project the raised sign again on its own shallow casing.
      b(0, 50.342, 0.316, 3.39, 1.716, 0.116, 0x9c2926)
      photo(side, 'marketGlass', 0, 50.35, 0.387, 3.332, 1.697, 0.282, 0.506, 0.343, 0.629)
    }
  }
  for (let s of [-1, 1]) {
    const l = frame(...f.p(0, 5.17 * s), 0.72045 + (s === 1 ? 0 : pi))
    glass(l, 0, 57.72, 0, 42.99, 1.29, 46, 1, 0x657784)
    for (let j = -21; j <= 21; j++) l.box(j, 57.71, 0.051, 0.077, 1.31, 0.11, steel)
    l.box(0, 58.96, 0, 43.35, 0.145, 0.42, steel)
    const short = frame(...f.p(21.56 * s, 0), 0.72045 - (s * pi) / 2)
    glass(short, 0, 57.72, 0, 10.39, 1.29, 11, 1)
  }
}
function gely() {
  const f = frame(-134.02, -160.775, Math.PI + 0.6246),
    b = f.box,
    p = f.point
  photo(f, 'gely', 0, 43.12, 0.155, 10.55, 5.94, 0, 1, 0, 0.73)
  b(0, 49, 0.121, 10.56, 0.21, 0.43, base)
  for (let i = -12; i <= 12; i++) {
    b(i * 0.427, 49.18, 0.07, 0.135, 0.69, 0.2, cream)
  }
  b(0, 49.83, 0.091, 10.37, 0.134, 0.42, cream)
  for (let i = -2; i <= 2; i++) b(i * 2.48, 49.04, 0.05, 0.42, 0.94, 0.44, stone)
  b(0, 49.08, 0.06, 3.81, 1.01, 0.43, stone)
  for (let j = 0; j < 16; j++) {
    const q = (t) => p(1.89 * cos((pi * t) / 16), 50.03 + 0.91 * sin((pi * t) / 16), 0.29)
    const tc = (t) => uv('gely', 0.496 + 0.17 * cos((pi * t) / 16), 0.84 + 0.133 * sin((pi * t) / 16))
    tri(q(j), q(j + 1), p(0, 50.03, 0.29), 0xffffff, 22, tc(j), tc(j + 1), uv('gely', 0.496, 0.84))
    beam(q(j), q(j + 1), 0.107, cream, 7)
  }
  lathe(
    ...p(0, 50.93, 0.15),
    [
      [0.16, 0],
      [0.13, 0.13],
      [0.27, 0.36],
      [0.22, 0.52],
      [0, 0.61],
    ],
    base,
  )
  for (let x of [-4.79, -1.09, 4.86]) b(x, 43.63, 0.2, 0.22, 2.78, 0.23, cream)
  for (let [u, r] of [
    [-3.01, 1.237],
    [1.99, 2.32],
  ]) {
    const q = (j, d) => p(u + (r + d) * cos((pi * j) / 24), 46.14 + (1.41 + d) * sin((pi * j) / 24), 0.203)
    for (let j = 0; j < 24; j++)
      quad(q(j, 0), q(j + 1, 0), q(j + 1, 0.184), q(j, 0.184), j % 2 ? stone : base)
  }
}
// The exposed end wall opposite the courthouse has three bays beneath
// a triangular pediment and a narrower return next to the Arc.
function giralCorner() {
  const f = frame(...xy(0.235, 19.795), angle + pi / 2),
    b = f.box,
    p = f.point
  b(0, 50.86, -0.816, 12.416, 15.326, 1.798, stone, 250)
  b(0, 66.133, -0.95, 12.471, 0.244, 2.19, cream)
  for (let h of [51.38, 52.187, 55.893, 56.24, 60.727, 61.084, 65.366, 65.722]) {
    b(0, h, 0.211, 12.679, 0.17, 0.663, cream)
  }
  for (let x of [-4.701, -1.291, 1.824, 4.866]) {
    for (let [h, w, k] of [
      [52.526, 1.414, 2.896],
      [56.638, 1.624, 3.089],
      [61.517, 1.371, 2.456],
    ]) {
      stoneBay(f, x, h, 0.198, w, k, h === 56.638)
      b(x, h, 0.283, 0.058, k, 0.061, stone)
      for (let j = 1; j < 5; j++) b(x, h + (k * j) / 5, 0.271, w, 0.032, 0.048, stone)
      for (let d of [-1, 1]) b(x + d * 0.368, h, 0.324, 0.034, k, 0.055, iron)
      if (h > 55) {
        b(x, h - 0.172, 0.43, 2.231, 0.158, 0.708, cream)
        for (let j = -7; j <= 7; j++) b(x + 0.132 * j, h - 0.08, 0.747, 0.033, 0.658, 0.045, iron)
        b(x, h + 0.573, 0.753, 2.058, 0.053, 0.065, iron)
      }
    }
  }
  for (let x of [-5.964, -2.996, 0.236, 3.374, 5.944]) {
    for (let j = 0; j < 10; j++) b(x, 51.76 + j * 0.435, 0.14, 0.611, 0.4, 0.335, stone)
    b(x, 56.476, 0.14, 0.402, 8.759, 0.332, cream)
    b(x, 65.03, 0.207, 0.63, 0.26, 0.45, stone)
  }
  b(1.739, 55.924, 0.629, 8.911, 0.32, 1.352, stone)
  for (let j = -17; j <= 17; j++) post(...p(1.739 + j * 0.249, 56.246, 1.222), 0.083, 0.695, stone, 7, 0.056)
  b(1.739, 56.921, 1.22, 8.952, 0.166, 0.198, cream)
  tri(p(-1.082, 66.221, 0.261), p(1.796, 67.674, 0.261), p(4.653, 66.221, 0.261), stone)
  for (let d of [-1, 1]) {
    beam(p(1.796, 67.674, 0.311), p(1.796 + 2.94 * d, 66.221, 0.311), 0.123, cream, 7)
    quad(
      p(1.796, 67.674, 0.262),
      p(1.796, 67.674, -2.457),
      p(1.796 + 2.899 * d, 66.221, -2.457),
      p(1.796 + 2.899 * d, 66.221, 0.262),
      0x777674,
    )
  }
  for (let i = -17; i <= 17; i++) b(i * 0.35, 65.872, 0.384, 0.132, 0.217, 0.338, stone)
}
export function historic(id, faces) {
  if (id === 'B145683') giralCorner()
  if (id === 'B137060') gely()
  if (id === 'B137043') {
    castellane()
    return faces.filter(([m, [r]]) => m === 'R' && r[0][1] > 55)
  }
  if (id === 'B139063') {
    court()
    return faces.filter(([m, [r]]) => {
      if (m !== 'W') return true
      const x = r.reduce((n, a) => n + a[0], 0) / r.length,
        z = r.reduce((n, a) => n + a[2], 0) / r.length
      const u = (x + 517.24) * 0.9962 + (z + 333.73) * 0.0874,
        v = -(x + 517.24) * 0.0874 + (z + 333.73) * 0.9962
      return !(
        (Math.abs(u) < 8.56 && v > -8.55) ||
        (Math.abs(u) > 8.6 && Math.abs(u) < 17.2 && v > -8 && v < -6.6) ||
        v > 13.6
      )
    })
  }
  if (id === 'B139043') {
    faculty()
    return faces.filter(
      ([m, [r]]) => m !== 'W' || !r.every(([x, y, z]) => Math.abs(z + 508.21 - (x + 462.44) * 0.0352) < 0.16),
    )
  }
  if (id === 'B142758') {
    prefecture()
    return faces
      .filter((face) => !upperPavilion(face))
      .filter(
        ([m, [r]]) => m !== 'W' || !r.every(([x, y, z]) => z > -311 && x > -233 && x < -177 && y < 62.01),
      )
  }
  return faces
}
