import { quad, beam, frame, pi, sin, cos } from './mesh.mjs'
import { letters } from './signs.mjs'
const amber = 0xdeb465,
  bronze = 0x876343,
  ink = 0x181f24,
  rubber = 0x333539,
  aluminium = 0x98a1a3
const sides = [-1, 1]
// Citadis 302. Five modules, including the tapered cabs. Each section
// takes its own bearing and grade, including the wheel and door sills.
export function articulated(r, t, placement, n) {
  const half = n === 5 ? 3 : 2,
    coat = n === 5 ? 110 : n === 2 ? 112 : 98,
    cabFinish = n === 5 ? 111 : n === 2 ? 122 : 99
  for (let j = -half; j <= half; j++) {
    const end = Math.abs(j) === half
    const l = 5.84,
      u = t + l * j
    const { f, y, x, z, angle } = placement(r, u, l)
    const slope = (placement(r, u + l / 2, 2).y - placement(r, u - l / 2, 2).y) / l
    const p = (a, h, b) => f.point(a, y + h + slope * a, b)
    const lower = end && j < 0 ? -2.64 : -2.81,
      upper = end && j > 0 ? 2.64 : 2.81
    const strip = (v, a, b, c, d, color, m = 0) =>
      quad(p(a, c, v), p(b, c, v), p(b, d, v), p(a, d, v), color, m, a + j * l, c, b + j * l, d)
    const bar = (a, b, c, d, v, color, width) => beam(p(a, c, v), p(b, d, v), width, color, 5)
    for (let s of sides) {
      strip(s * 1.242, lower, upper, 0.243, 3.04, amber, coat)
      strip(s * 1.254, lower, upper, 0.214, 0.31, ink)
      strip(s * 1.253, lower, upper, 1.089, 2.812, ink)
      for (let k = -2; k <= 2; k++) {
        const center = k * 1.052
        strip(s * 1.261, center - 0.488, center + 0.488, 1.19, 2.735, 0x182834, 52)
        strip(s * 1.268, center - 0.49, center + 0.49, 2.463, 2.502, rubber)
      }
      for (let h of [1.053, 2.831]) bar(lower, upper, h, h, 1.249 * s, bronze, 0.029)
      if (j !== 0 && (n !== 5 || Math.abs(j) !== 2)) {
        const x = end ? -Math.sign(j) * 1.411 : 0.01
        strip(s * 1.273, x - 0.816, x + 0.816, 0.316, 2.921, ink)
        for (let sign of sides) {
          const c = x + 0.384 * sign
          strip(s * 1.291, c - 0.355, c + 0.355, 0.464, 2.69, 0x253f48, 52)
          strip(s * 1.301, c - 0.356, c + 0.356, 0.489, 0.599, 0xdcc783)
          strip(s * 1.303, c - 0.354, c + 0.354, 1.496, 1.548, aluminium)
        }
        strip(s * 1.315, x + 0.645, x + 0.706, 1.181, 1.304, 0x94be35, 24)
        strip(s * 1.317, x - 0.751, x + 0.751, 0.315, 0.401, aluminium)
      } else letters(frame(x, z, angle + (s < 0 ? pi : 0)), 0, y + 0.606, 1.252, 2.41, 0.235, 85, ink)
      const roof = (i, v) => p(i, 3.04 + 0.432 * sin(v), s * (1.242 - 0.419 * (1 - cos(v))))
      for (let k = 0; k < 5; k++) {
        let a = (pi * k) / 10,
          b = a + pi / 10
        quad(
          roof(lower, a),
          roof(upper, a),
          roof(upper, b),
          roof(lower, b),
          amber,
          coat,
          lower,
          3.04 + a * 0.44,
          upper,
          3.04 + b * 0.44,
        )
      }
      if (j < half) {
        for (let i = 0; i < 4; i++)
          strip(s * 1.201, 2.78 + i * 0.094, 2.877 + i * 0.094, 0.287, 3.12, i % 2 ? ink : rubber)
        f.box(2.932, y + 0.476, 0, 0.415, 2.861, 2.287, ink)
      }
      for (let i of [-1.76, 1.76]) beam(p(i, 0.427, s * 0.96), p(i, 0.427, s * 1.082), 0.336, ink, 12)
    }
    quad(
      p(lower, 3.472, -0.824),
      p(upper, 3.472, -0.824),
      p(upper, 3.472, 0.824),
      p(lower, 3.472, 0.824),
      0xb6ada1,
    )
    f.box(0, y + 3.402, 0, 3.92, 0.235, 1.39, aluminium)
    for (let i = -4; i <= 4; i++) f.box(0.413 * i, y + 3.626, 0, 0.342, 0.052, 1.34, 0x677076)
    if (!j)
      for (let sign of sides) {
        const v = sign * 0.4
        beam(p(0, 3.659, v), p(1.789, 4.736, v), 0.054, ink)
        beam(p(1.789, 4.736, v), p(0, 5.688, v), 0.051, ink)
        beam(p(sign * 0.127, 5.688, -0.816), p(sign * 0.127, 5.688, 0.816), 0.032, rubber)
      }
    if (!end) continue
    const s = Math.sign(j)
    const shell =
      n === 5
        ? [
            [0.208, 0.99, 1.337],
            [0.38, 1.17, 1.474],
            [0.919, 1.238, 1.535],
            [1.36, 1.24, 1.51],
            [2.14, 1.233, 1.462],
            [2.753, 1.235, 1.27],
            [3.069, 1.213, 1.21],
            [3.29, 1.108, 1.08],
            [3.469, 0.833, 0.609],
            [3.472, 0.001, 0],
          ]
        : [
            [0.209, 0.97, 1.241],
            [0.413, 1.187, 1.622],
            [0.881, 1.245, 1.688],
            [1.354, 1.24, 1.638],
            [2.133, 1.234, 1.427],
            [2.754, 1.23, 1.139],
            [3.04, 1.213, 0.946],
            [3.276, 1.148, 0.715],
            [3.469, 0.833, 0.409],
            [3.472, 0.001, 0],
          ]
    const nose = (i, k) => {
      const [h, w, d] = shell[i],
        a = (k * pi) / 32
      return p(s * (2.637 + d * cos(a)), h, w * sin(a))
    }
    for (let i = 1; i < shell.length; i++)
      for (let k = -16; k < 16; k++) {
        const q = (i, k) => [1.24 * sin((k * pi) / 32), shell[i][0]]
        quad(
          nose(i - 1, k),
          nose(i - 1, k + 1),
          nose(i, k + 1),
          nose(i, k),
          amber,
          cabFinish,
          ...q(i - 1, k),
          ...q(i, k + 1),
        )
      }
    const cab = frame(...f.p(s * 3.93), angle - (s * pi) / 2)
    letters(
      cab,
      0,
      y + 2.493 + s * slope * 3.93,
      n === 5 ? 0.162 : 0.051,
      1.202,
      0.19,
      n === 5 ? 89 : n === 2 ? 88 : s > 0 ? 84 : 83,
      0xffce77,
    )
    for (let k of sides) {
      beam(p(s * 4.013, 0.738, 0.635 * k), p(s * 4.244, 0.738, 0.683 * k), 0.087, 0xffecc5, 9)
      beam(p(s * 4.005, 0.74, 0.482 * k), p(s * 4.299, 0.74, 0.506 * k), 0.058, 0xa72326, 9)
      beam(p(s * 3.396, 2.307, 1.083 * k), p(s * 3.237, 2.263, 1.44 * k), 0.041, ink)
      beam(p(s * 3.237, 1.983, 1.44 * k), p(s * 3.237, 2.371, 1.44 * k), 0.084, rubber)
    }
    beam(p(s * 4.299, 1.15, -0.299), p(s * 4.098, 2.41, 0.217), 0.022, ink, 5)
    beam(p(s * 4.281, 1.409, -0.537), p(s * 4.099, 2.404, 0.204), 0.017, ink, 5)
  }
}
