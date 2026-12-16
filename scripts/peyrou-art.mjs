import { xy, angle, terrace } from './peyrou-levels.mjs'
import { frame, quad, tri, beam, lathe, post, pi, tau, sin, cos, tint, tier } from './mesh.mjs'
export const cream = 0xe8d6b9,
  stone = 0xd8c4a4,
  dark = 0xb49f7e,
  iron = 0x36433e
export const axial = frame(...xy(0, 0), angle - pi / 2)
export const pt = (s, h, v) => axial.point(-v, h, -s)
export const block = (s, y, v, w, h, d, col, m) => axial.box(-v, y, -s, d, h, w, col, m)
export function loft(p, profile, c, n = 12) {
  const v = ([x, y, z, a, b], i) => p(x + a * cos((tau * i) / n), y, z + b * sin((tau * i) / n))
  for (let i = 0; i < n; i++)
    for (let j = 1; j < profile.length; j++) {
      const a = profile[j - 1],
        b = profile[j]
      quad(v(a, i), v(a, i + 1), v(b, i + 1), v(b, i), b[5] || c)
    }
}
export function egg(p, x, y, z, w, h, d, c, n = 10) {
  loft(
    p,
    Array.from({ length: 9 }, (_, i) => {
      const t = (pi * i) / 8
      return [x, y - h * cos(t), z, w * sin(t), d * sin(t)]
    }),
    c,
    n,
  )
}
export function stroke(p, n, r, col, j = 5) {
  for (let i = 0; i < n; i++) beam(p(i / n), p((i + 1) / n), typeof r === 'number' ? r : r(i / n), col, j)
}
export function lamp(s, v, y, k = 1) {
  lathe(
    ...pt(s, y, v),
    [
      [0.33, 0],
      [0.33, 0.16],
      [0.246, 0.24],
      [0.216, 0.92],
      [0.26, 1.01],
      [0.156, 1.13],
      [0.19, 1.27],
      [0.093, 1.6],
      [0.068, 3.48],
      [0.123, 3.52],
      [0.087, 3.7],
      [0.173, 3.75],
      [0.31, 4.24, 0x7eafaf, 24],
      [0.339, 4.27],
      [0.325, 4.37],
      [0.072, 4.55],
      [0.095, 4.63],
      [0, 4.69],
    ].map(([r, h, ...a]) => [k * r, h * k, ...a]),
    iron,
    8,
  )
  for (let i = 0; i < 8; i++) {
    const a = (i * pi) / 4
    beam(
      pt(s + 0.17 * k * cos(a), y + 3.75 * k, v + 0.17 * k * sin(a)),
      pt(s + 0.32 * k * cos(a), y + 4.28 * k, v + 0.32 * k * sin(a)),
      0.018 * k,
      iron,
      4,
    )
  }
}
export function king() {
  const s = 135.7,
    y = terrace(s),
    c = 0x433e33,
    patina = 0x515047
  const f = frame(...xy(s, 0), angle - pi / 2),
    b = f.box
  for (let [h, w, d, a, col] of [
    [-0.16, 6.28, 9.25, 0.42, dark],
    [0.26, 5.53, 8.47, 0.32, stone],
    [0.58, 4.79, 7.71, 0.32, cream],
    [0.9, 3.83, 6.78, 1.04, 0xbfa990],
    [1.94, 3.74, 6.65, 0.2, dark],
    [2.14, 3.43, 6.43, 0.24, stone],
    [2.38, 3.19, 6.21, 0.18, cream],
    [2.56, 2.96, 5.89, 2.93, stone],
    [5.49, 3.25, 6.16, 0.18, dark],
    [5.67, 3.7, 6.61, 0.18, cream],
    [5.85, 3.13, 6.16, 0.42, stone],
    [6.27, 2.86, 5.91, 0.09, c],
  ])
    b(0, y + h, 0, w, a, d, col, 250)
  for (let i of [-1, 1]) {
    b(0, y + 2.97, i * 2.96, 1.87, 2.1, 0.08, 0xf2e3ca)
    for (let j = 0; j < 10; j++)
      b(0, y + 3.27 + 0.155 * j, i * 3.012, 1.32 - (j % 3) * 0.19, 0.023, 0.017, 0xc8b496)
    b(1.49 * i, y + 2.97, 0, 0.088, 2.1, 3.98, 0xe7d7bd)
  }
  // The front hoof is lifted. Keep the three weight-bearing hooves
  // contiguous with the bronze plinth when the camera is under the statue.
  const p = (x, h, z) => f.point(x, y + 6.36 + h, z)
  const e = (x, h, z, w, l, d, col = c) => egg(p, x, h, z, w, l, d, col, 14)
  e(0, 1.93, -0.22, 0.62, 0.716, 1.38)
  e(0, 1.97, -1.2, 0.65, 0.74, 0.734)
  e(0, 2.03, 0.75, 0.59, 0.77, 0.722)
  loft(
    p,
    [
      [0, 1.86, 0.5, 0.54, 0.73],
      [0, 2.44, 0.79, 0.477, 0.73],
      [0, 3, 1.04, 0.369, 0.64],
      [0, 3.47, 1.34, 0.247, 0.386],
      [0, 3.59, 1.49, 0.196, 0.24],
    ],
    c,
    16,
  )
  e(0.01, 3.32, 1.7, 0.309, 0.426, 0.431)
  e(0.01, 3.01, 1.97, 0.238, 0.417, 0.252)
  e(0.01, 2.78, 2.068, 0.249, 0.167, 0.234)
  for (let i of [-1, 1]) {
    beam(p(i * 0.17, 3.55, 1.56), p(i * 0.225, 3.9, 1.47), 0.079, c, 6)
    e(0.281 * i, 3.39, 1.81, 0.049, 0.05, 0.06, 0x292921)
    const leg = (path) => {
      for (let j = 0; j < path.length - 1; j++) {
        const [a, t, h, z] = path[j],
          q = path[j + 1]
        beam(p(i * a, h, z), p(q[0] * i, q[2], q[3]), (t + q[1]) * 0.5, c, 9)
        e(i * a, h, z, t, t * 1.24, t)
      }
      let [x, , h, z] = path.at(-1)
      e(i * x, h, z + 0.016, 0.149, 0.12, 0.183, 0x37352f)
    }
    leg([
      [0.37, 0.302, 1.93, -1.26],
      [0.39, 0.23, 1.43, -1.03],
      [0.42, 0.141, 1.01, -1.52],
      [0.41, 0.086, 0.33, -1.63 + i * 0.21],
      [0.41, 0.101, 0.085, -1.58 + i * 0.23],
    ])
    leg(
      i < 0
        ? [
            [0.35, 0.27, 1.94, 0.83],
            [0.39, 0.18, 1.49, 0.99],
            [0.42, 0.13, 0.98, 0.94],
            [0.41, 0.08, 0.33, 0.87],
            [0.41, 0.1, 0.09, 0.98],
          ]
        : [
            [0.35, 0.265, 1.96, 0.87],
            [0.39, 0.185, 1.49, 1.18],
            [0.4, 0.13, 1.35, 1.61],
            [0.38, 0.083, 0.9, 1.38],
            [0.38, 0.1, 0.69, 1.43],
          ],
    )
    // Reins, saddle and boots.
    stroke((t) => p(i * 0.32, 2.925 - 0.32 * sin(pi * t), 2.08 - 1.53 * t), 14, 0.027, patina)
    beam(p(i * 0.225, 2.75, -0.25), p(i * 0.665, 2.29, 0.36), 0.179, c, 9)
    beam(p(i * 0.665, 2.29, 0.36), p(i * 0.696, 1.586, 0.16), 0.124, c, 8)
    e(i * 0.702, 1.595, 0.237, 0.139, 0.096, 0.22)
  }
  for (let i = -3; i <= 3; i++)
    stroke(
      (t) => p(i * 0.043 + 0.14 * sin(t * 4), 2.23 - 1.68 * t, -1.79 - 0.4 * t - 0.09 * sin(6 * t + i)),
      8,
      (t) => 0.074 - 0.029 * t,
      patina,
    )
  for (let i = 0; i <= 10; i++)
    e(0.083 * sin(i), 2.56 + 0.104 * i, 0.15 + i * 0.093, 0.225, 0.19, 0.125, patina)
  loft(
    p,
    [
      [0, 2.53, -0.32, 0.49, 0.36],
      [0, 2.94, -0.29, 0.31, 0.267],
      [0, 3.53, -0.22, 0.458, 0.325],
      [0, 3.72, -0.24, 0.396, 0.236],
      [0, 3.8, -0.235, 0.14, 0.16],
    ],
    patina,
  )
  e(0, 4, -0.216, 0.234, 0.333, 0.25)
  for (let i = 0; i < 16; i++) {
    const a = (i * tau) / 16
    if (sin(a) < 0.56)
      e(0.24 * cos(a), 3.943 + 0.05 * cos(a * 5), -0.24 + 0.242 * sin(a), 0.112, 0.374, 0.101, 0x39372d)
  }
  for (let i = -4; i <= 4; i++)
    stroke(
      (t) =>
        p(
          i * (0.064 + 0.108 * t),
          3.61 - 1.48 * t + 0.16 * sin(4 * t),
          -0.41 - t * 1.16 + 0.077 * sin(i * 6.8 + t * 9),
        ),
      8,
      0.103,
      patina,
    )
  for (let path of [
    [
      [-0.35, 3.59, -0.25],
      [-0.93, 3.83, -0.025],
      [-1.54, 4.24, 0.24],
      [-1.8, 4.46, 0.31],
    ],
    [
      [0.34, 3.57, -0.19],
      [0.61, 3.08, -0.04],
      [0.29, 2.92, 0.51],
    ],
  ]) {
    for (let i = 1; i < path.length; i++) {
      beam(p(...path[i - 1]), p(...path[i]), [0, 0.157, 0.108, 0.047][i], patina, 9)
      e(...path[i], 0.113, 0.123, 0.102, c)
    }
  }
}
