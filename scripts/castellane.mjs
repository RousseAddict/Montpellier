import { frame, quad, beam, post, lathe, tier, g, pi, sin, cos } from './mesh.mjs'
import { letters } from './signs.mjs'

// The street fronts are parallel to the steel frame of the market.
// +v faces the narrow café terraces, -v faces rue de la Loge.
const angle = 0.72045
const f = frame(-195.607, -203.934, angle),
  p = f.point,
  b = f.box
const floor = (u, v) => g(...f.p(u, v))
const iron = 0x424442,
  zinc = 0x949591,
  cream = 0xeee2c5,
  oak = 0xab7951,
  green = 0x20493e
function entrances() {
  for (let side of [-1, 1]) {
    const front = frame(...f.p(0, side * 11.89), angle + (side === 1 ? 0 : pi))
    const box = front.box
    for (let j = -11; j <= 11; j++) {
      const x = j * 2.3014
      box(x, 48.06, 0.229, 0.104, 6.14, 0.179, 0x5c5145)
      box(x, 53.84, 0.28, 0.172, 0.379, 0.413, iron)
      beam(front.point(x, 53.39, 0.141), front.point(x, 54.26, 0.524), 0.042, zinc)
      if (j === 11) continue
      const a = x + 1.15
      if (Math.abs(a) > 4.61) {
        for (let i = 0; i < 17; i++) box(a, 45.27 + 0.166 * i, 0.118, 2.18, 0.042, 0.134, 0x5b514a)
        box(a, 45.1, 0.126, 2.19, 0.177, 0.189, 0x676661)
      } else {
        box(a, 46, 0.182, 2.16, 1.91, 0.022, 0x323431)
        box(a, 47.59, 0.207, 2.16, 0.184, 0.151, 0xf3d49a, 24)
        for (let d of [-1, 1]) {
          box(a + d * 0.538, 45.27, 0.233, 0.993, 2.239, 0.027, 0x445556, 52)
          box(a + d * 0.49, 46.266, 0.311, 0.93, 0.075, 0.071, zinc)
          box(a + d * 0.12, 46.059, 0.338, 0.041, 0.634, 0.064, cream)
        }
      }
    }
    for (let s of [-1, 1]) {
      const x = s * 25.49
      box(x, 44.9, 0.308, 0.124, 8.69, 0.128, zinc)
      for (let j = 0; j < 6; j++) box(x, 45.69 + j * 1.49, 0.307, 0.19, 0.088, 0.18, iron)
      for (let i = 0; i < 16; i++) box(s * 26.73, 45.256 + i * 0.529, 0.134, 2.586, 0.044, 0.062, 0x958671)
      box(s * 26.72, 47.97, 0.176, 1.061, 0.478, 0.076, 0x343d41)
      for (let i = 0; i < 4; i++)
        box(s * 26.72, 48.041 + 0.083 * i, 0.219, 0.772 - 0.103 * (i % 2), 0.024, 0.019, cream)
      box(s * 27.57, 53.37, 0.352, 0.297, 0.201, 0.526, zinc)
      box(s * 27.57, 53.328, 0.45, 0.259, 0.069, 0.313, 0xe8ddbb, 24)
    }
    const end = frame(...f.p(side * 28.16, 0), angle - (side * pi) / 2)
    for (let i = -2; i <= 2; i++) {
      const x = i * 1.32
      end.box(x, 45.26, 0.329, 1.276, 2.436, 0.043, 0x394043, 52)
      end.box(x, 47.724, 0.37, 1.33, 0.051, 0.081, iron)
      end.box(x - 0.653, 45.07, 0.364, 0.075, 2.719, 0.098, iron)
      end.box(x, 46.294, 0.377, 1.251, 0.048, 0.05, zinc)
      end.box(x, 45.312, 0.39, 1.251, 0.167, 0.068, zinc)
    }
    for (let i = -4; i <= 4; i++) end.box(i * 2.76, 54.07, 0.362, 0.137, 0.252, 0.433, iron)
  }
}
function cloth(u, z, y, w, col) {
  for (let k = 0; k < 14; k++) {
    const a = u + w * (k / 14 - 0.5),
      b = a + w / 14
    const q = (x, d, h) => p(x, y + h, z + d)
    const c = k % 2 ? col : cream
    quad(q(a, 0, 3.03), q(b, 0, 3.03), q(b, 2.33, 2.38), q(a, 2.33, 2.38), c)
    quad(q(a, 2.33, 2.38), q(b, 2.33, 2.38), q(b, 2.33, 2.18), q(a, 2.33, 2.18), c)
  }
  for (let d of [-1, 1]) {
    const x = u + d * (w / 2 - 0.076)
    beam(p(x, y + 1.79, z), p(x, y + 2.39, z + 2.28), 0.036, iron)
    beam(p(x, y + 3.02, z), p(x, y + 2.39, z + 2.28), 0.038, iron)
  }
  b(u, y + 2.312, z + 2.291, w, 0.069, 0.054, iron)
}
function stand(u, flower) {
  const y = floor(u, 13.45)
  const w = 4.17
  cloth(u, 12.203, y, w, flower ? green : 0xa34a32)
  b(u, y - 0.129, 13.63, 3.65, 0.87, 0.792, green)
  b(u, y + 0.726, 13.63, 3.82, 0.096, 0.909, oak)
  for (let i = 0; i < 14; i++) b(u + (i - 6.5) * 0.258, y + 0.053, 14.038, 0.217, 0.61, 0.031, 0x346050)
  if (flower) {
    b(u, y + 2.116, 14.586, 2.44, 0.353, 0.072, green)
    letters(f, u, y + 2.132, 14.634, 2.27, 0.302, 37)
  }
  for (let k = 0; k < 6; k++) {
    const x = u + (k - 2.5) * 0.616
    const tint = [0xe69d37, 0xc85134, 0x9eaf4b, 0xd9b448, 0x8e4146, 0x768e42][k]
    if (flower) {
      post(...p(x, y + 0.813, 13.642), 0.141, 0.396, zinc, 9, 0.235)
      for (let j = 0; j < 10; j++) {
        const q = x + 0.194 * cos(j * 8.118),
          z = 13.642 + 0.182 * sin(j * 8.118)
        const h = y + 1.479 + 0.173 * cos(j * 3.1 + k)
        beam(p(x, y + 1.04, 13.642), p(q, h, z), 0.029, 0x476037, 4)
        post(...p(q, h - 0.079, z), 0.068, 0.159, j % 5 ? tint : cream, 7, 0.102)
      }
    } else {
      b(x, y + 0.792, 13.628, 0.587, 0.172, 0.777, 0xc4905d)
      b(x, y + 0.948, 13.628, 0.527, 0.02, 0.722, 0x5a533a)
      for (let j = 0; j < 12; j++) {
        const q = x + ((j % 3) - 1) * 0.166,
          z = 13.628 + (Math.floor(j / 3) - 1.5) * 0.17
        post(...p(q, y + 0.955, z), 0.061, 0.094, tint, 6, 0.086)
        post(...p(q, y + 1.046, z), 0.086, 0.062, tint, 6, 0.031)
      }
    }
    b(x, y + 0.897, 14.072, 0.198, 0.136, 0.023, iron)
    b(x, y + 0.969, 14.091, 0.127, 0.017, 0.021, cream)
  }
}
function bicycles() {
  for (let i = 0; i < 8; i++) {
    const x = 12.467 + i * 1.372,
      v = -13.367,
      h = floor(x, v)
    for (let d of [-1, 1]) post(...p(x, h - 0.12, v + d * 0.42), 0.032, 0.99, iron)
    beam(p(x, h + 0.86, v - 0.42), p(x, h + 0.86, v + 0.42), 0.036, iron)
    if (i === 2 || i === 6) continue
    const q = (a, y) => p(x + 0.164 + a * 0.273, h + y, v + a)
    const col = [0x792d2b, 0x456671, iron, 0x997650][i % 4]
    for (let t of [-0.532, 0.532]) {
      const wheel = (j) => q(t + 0.336 * cos((j * pi) / 10), 0.338 + 0.336 * sin((j * pi) / 10))
      for (let j = 0; j < 20; j++) {
        beam(wheel(j), wheel(j + 1), 0.025, 0x242623)
        if (j % 3 === 0) beam(wheel(j), q(t, 0.338), 0.009, zinc, 3)
      }
      beam(q(t, 0.338), q(-0.089, 0.31), 0.026, col)
    }
    beam(q(-0.53, 0.338), q(-0.189, 0.757), 0.028, col)
    beam(q(-0.189, 0.757), q(0.38, 0.786), 0.033, col)
    beam(q(-0.085, 0.306), q(-0.23, 0.936), 0.033, col)
    beam(q(-0.085, 0.306), q(0.38, 0.786), 0.034, col)
    beam(q(0.532, 0.338), q(0.33, 1.03), 0.031, iron)
    b(x + 0.1, h + 0.948, v - 0.237, 0.156, 0.064, 0.221, iron)
    b(x + 0.253, h + 1.023, v + 0.33, 0.416, 0.041, 0.058, iron)
  }
}
function diner(x, y, v, d, i) {
  const q = (a, h, z) => p(x + a, y + h, v + d * (0.736 - z))
  const shirt = [0x446078, 0x914d40, 0xd4c7af, 0x6c7360, 0xd9994b, 0x394456][i % 6]
  const hair = [0x53372d, 0x48392e, 0xac8b59, 0x3c322c, 0x7d5943][i % 5]
  const skin = [0xc99571, 0xaf7b5f, 0xdbb397, 0x936147][i % 4]
  const tilt = 0.067 * sin(i * 1.53)
  for (let s of [-1, 1]) {
    const a = s * 0.096
    beam(q(a, 0.524, 0), q(a, 0.464, 0.324), 0.085, 0x353b42, 7)
    beam(q(a, 0.464, 0.324), q(a, 0.119, 0.368 + tilt), 0.064, 0x353b42, 7)
    b(x + a, y + 0.037, v + d * (0.313 - tilt), 0.126, 0.094, 0.211, 0x413b34)
    beam(q(s * 0.173, 0.967, 0.046), q(s * 0.228, 0.764, 0.18), 0.061, shirt, 7)
    beam(q(s * 0.228, 0.764, 0.18), q(s * 0.16, 0.824, 0.417 + tilt), 0.043, skin)
  }
  lathe(
    ...q(0, 0.48, 0.043),
    [
      [0.174, 0],
      [0.146, 0.229],
      [0.198, 0.465],
      [0.109, 0.562],
      [0.066, 0.566],
      [0.065, 0.64, skin],
    ],
    shirt,
    9,
  )
  lathe(
    ...q(0, 1.066, 0.085 + tilt * 0.5),
    [
      [0.066, 0],
      [0.109, 0.056],
      [0.12, 0.174],
      [0.126, 0.212, hair],
      [0.082, 0.272, hair],
      [0, 0.284, hair],
    ],
    skin,
    10,
  )
}
export function placeCastellane(person) {
  tier(0)
  entrances()
  stand(-22.58, true)
  stand(-18.33, false)
  for (let x of [-19.2, -6.15, 7.6]) {
    const y = floor(x, -16.13)
    for (let s of [-1, 1]) {
      b(x + s * 0.98, y - 0.066, -16.1, 0.122, 0.167, 2, 0x9b8f79)
      b(x, y - 0.066, -16.1 + s * 0.98, 2, 0.167, 0.122, 0x9b8f79)
    }
    for (let j = -8; j <= 8; j++) b(x + j * 0.108, y + 0.009, -16.1, 0.074, 0.048, 1.83, iron)
  }
  for (let i = 0; i < 10; i++) {
    const u = 30.44 + 0.15 * sin(i),
      v = -14.41 + 3.23 * i
    if (Math.abs(v) < 3.5) continue
    const y = floor(u, v)
    post(...p(u, y - 0.09, v), 0.112, 0.918, iron, 10)
    for (let h of [0.621, 0.724]) post(...p(u, y + h, v), 0.119, 0.055, 0xa93b34, 10)
    post(...p(u, y + 0.836, v), 0.113, 0.046, zinc, 10)
  }
  tier(1)
  bicycles()
  // Low screens and place settings on the existing café terraces.
  for (let [u, v, n] of [
    [11.04, 19.54, 5],
    [-11.27, 19.43, 4],
  ]) {
    for (let s of [-1, 1]) {
      const x = u + s * (n * 1.55 + 0.22),
        y = floor(x, v)
      b(x, y - 0.09, v, 0.577, 0.618, 2.49, 0x5b5347)
      for (let k = 0; k < 6; k++)
        post(
          ...p(x, y + 0.52, v + (k - 2.5) * 0.376),
          0.218,
          0.389 + 0.097 * sin(k * 8.2),
          0x576639,
          7,
          0.249,
        )
    }
    for (let i = 0; i < n; i++)
      for (let s of [-1, 1]) {
        const a = u + (i - (n - 1) / 2) * 3.1,
          x = a + s * 0.84,
          y = floor(a, v)
        if ((i * 2 + s * 3 + n) % 4 !== 0 && cos(3.7 * i + n + s) > 0.04) {
          diner(x, y, v, 1, i + 4 + n)
          diner(x, y, v, -1, i + n + 1)
        }
        for (let d of [-1, 1]) post(...p(x, y + 0.775, v + d * 0.202), 0.116, 0.014, cream, 12, 0.126)
        post(...p(x + 0.141, y + 0.775, v), 0.038, 0.208, 0x455136, 7)
        post(...p(x + 0.141, y + 0.977, v), 0.032, 0.087, 0x35513c, 7, 0.02)
      }
  }
  tier(0)
  for (let j = 0; j < 19; j++) {
    const x = -28 + j * 2.98 + 0.95 * cos(8.39 * j),
      v = 16.28 + 1.154 * sin(3.09 * j + 0.8)
    person(...f.p(x, v), floor(x, v), true)
  }
  for (let j = 0; j < 12; j++) {
    const x = 29.51 + 0.673 * cos(j * 3.1),
      v = -10.08 + 1.79 * j
    person(...f.p(x, v), floor(x, v), true)
  }
}
