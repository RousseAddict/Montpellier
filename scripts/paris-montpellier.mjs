// Grand magasin du 6 rue de Maguelone. The municipal roof survey fixes the
// cornices and the seven bays. The old postcard guides the cupola, crest,
// lettering and lights. The glazed ground floor is a period interpretation.
import { frame, quad, tri, beam, post, lathe, polygon, pi, sin, cos, g, rand, tier } from './mesh.mjs'
import { lettering } from '../src/lettering.js'
import { letters } from './signs.mjs'
const base = -1.8557,
  f = frame(39.47, 144.33, base)
const stone = 0xd9c7a7,
  pale = 0xf1e2c1,
  shade = 0xa69379,
  glass = 0x33434d,
  iron = 0x373334,
  oak = 0x523d33,
  gilt = 0xd9b779
const turn = 2.287,
  radius = 5.16
// The corner is tangent to both streets. Positive angle runs from the
// Maguelone frontage towards the shorter side street.
const at = (t, d = 0) => f.p(1.43 - (radius + d) * sin(t), -5.1 + (radius + d) * cos(t))
const arc = (t, h, d = 0) => {
  const [x, z] = at(t, d)
  return [x, h, z]
}
const front = (u, v = 0, a = 0) => frame(...f.p(u, v), base + a)
const tangent = (t) => frame(...at(t), base + t)
function along(a, b, n, draw) {
  for (let i = 0; i < n; i++) draw(a + ((b - a) * i) / n, a + ((b - a) * (i + 1)) / n, i)
}
function cornice(draw) {
  for (let [h, r, d, col] of [
    [35.73, 0.14, 0.18, shade],
    [35.87, 0.22, 0.31, pale],
    [36.12, 0.15, 0.19, stone],
    [39.47, 0.14, 0.19, oak],
    [39.61, 0.16, 0.24, iron],
    [39.77, 0.085, 0.13, oak],
    [43.24, 0.127, 0.196, stone],
    [43.46, 0.101, 0.29, pale],
    [43.92, 0.143, 0.314, shade],
    [44.06, 0.18, 0.5, pale],
    [44.24, 0.135, 0.43, stone],
    [44.38, 0.103, 0.54, pale],
  ])
    draw(h, r, d, col)
}
function relief(r, x, h, z, w) {
  const b = r.box
  for (let [dy, d, k, c] of [
    [0, 0.174, 1, stone],
    [0.177, 0.187, 1.19, shade],
    [0.344, 0.08, 1.29, pale],
    [0.428, 0.114, 1.18, stone],
  ])
    b(x, h + dy, z, w * k, d, 0.34 * k, c)
  for (let j of [-1, 0, 1]) {
    const pt = (t, l) => r.point(x + j * w * 0.28 + t, h + 0.063 + l, z + 0.22)
    tri(pt(-0.108, 0.22), pt(0.107, 0.22), pt(0, 0), pale)
    beam(pt(0, 0), pt(0.025, 0.285), 0.031, pale)
  }
}
function pier(r, x, round = false) {
  const y = g(...r.p(x)),
    b = r.box
  b(x, y - 0.29, 0.122, 0.735, 36.11 - y, 0.38, stone, 25)
  b(x, y - 0.2, 0.194, 0.897, 1.03, 0.53, shade)
  b(x, y + 0.83, 0.211, 0.855, 0.129, 0.542, pale)
  for (let i = 0; i < 9; i++) b(x, 31.82 + i * 0.39, 0.258, 0.746, 0.36, 0.171, stone)
  if (round) {
    post(...r.point(x, 36.06, 0.217), 0.34, 6.82, stone, 14, 0.304)
    for (let h of [36.31, 37.07, 38.39, 39.64, 40.92, 42.19])
      post(...r.point(x, h, 0.217), 0.35, 0.083, pale, 12)
    for (let j = -4; j <= 4; j++) {
      const t = j * 0.306
      b(x + 0.302 * sin(t), 40.81, 0.24 + 0.304 * cos(t), 0.042, 1.75, 0.069, 0xcab690)
    }
  } else {
    b(x, 36.05, 0.113, 0.823, 6.98, 0.392, stone, 25)
    for (let j of [-1, 1]) b(x + 0.409 * j, 36.09, 0.209, 0.087, 6.88, 0.199, pale)
    for (let j = 0; j < 14; j++) b(x, 36.311 + j * 0.459, 0.297, 0.826, 0.031, 0.049, shade)
  }
  for (let y of [35.19, 42.65, 43.42]) relief(r, x, y, 0.242, 0.736)
}
function ironwork(r, x) {
  const q = (z, h) => r.point(x, h, z)
  beam(q(0.47, 33.37), q(2.11, 35.88), 0.049, iron)
  beam(q(0.436, 33.28), q(0.43, 36), 0.057, iron)
  for (let [z, h, d] of [
    [0.99, 35.39, 0.459],
    [0.683, 34.58, 0.231],
    [1.59, 35.67, 0.18],
    [0.549, 34.01, 0.123],
  ]) {
    const at = (t) => q(z + d * (1 - 0.71 * t) * cos(t * 8.9), h + d * (1 - 0.71 * t) * sin(t * 8.9))
    along(0, 1, 20, (a, b) => beam(at(a), at(b), 0.026, iron, 4))
  }
  lathe(
    ...q(0.454, 33.11),
    [
      [0.027, 0],
      [0.111, 0.117],
      [0.09, 0.173],
      [0.05, 0.297],
    ],
    iron,
    8,
  )
}
function display(r, x, w, door = false) {
  const b = r.box,
    q = r.point,
    h = g(...r.p(x)) + 0.081,
    l = x - w / 2,
    t = x + w / 2
  b(x, h - 0.23, 0.042, w, 0.58, 0.186, shade)
  b(x, h + 0.34, 0.047, w, 35.23 - h, 0.15, oak)
  quad(
    q(l, h + 0.38, 0.133),
    q(t, h + 0.38, 0.133),
    q(t, 35.34, 0.133),
    q(l, 35.34, 0.133),
    0x332b23,
    30,
    0,
    0,
    3,
    2,
  )
  for (let i of [-1, 1]) {
    b(x + i * (w * 0.5 - 0.083), h + 0.29, 0.185, 0.096, 35.12 - h, 0.092, oak)
    b(x + i * (w * 0.5 - 0.129), h + 0.35, 0.219, 0.024, 35.05 - h, 0.05, gilt)
  }
  b(x, 34.17, 0.182, w, 0.135, 0.106, oak)
  for (let j = 0; j <= 6; j++) b(l + (j * w) / 6, 34.3, 0.2, 0.048, 1.04, 0.067, oak)
  for (let j = 0; j < 5; j++) b(l + ((j + 0.5) * w) / 5, 35.21, 0.161, 0.294, 0.064, 0.079, 0xffdf96, 24)
  if (door) {
    for (let i of [-1, 0, 1]) b(x + i * w * 0.317, h, 0.184, 0.119, 34.23 - h, 0.173, oak)
    for (let i of [-1, 1]) b(x + i * 0.137, h + 1.04, 0.324, 0.047, 0.66, 0.043, gilt)
    b(x, h - 0.069, 0.326, w, 0.146, 0.482, pale)
  } else {
    // Rolls of fabric and a valance behind the projecting brass frame.
    for (let j = 0; j < 7; j++) {
      const u = l + 0.372 + ((w - 0.744) * j) / 6
      const col = [0xa9815a, 0x898587, 0xae7d5a, 0x7c4945, 0xd4b588, 0x7c8771, 0xb59b6d][j]
      b(u, h + 0.41, 0.16, 0.328, 0.345 + 0.246 * (j % 3), 0.051, col)
    }
    b(x, h + 0.389, 0.229, w, 0.097, 0.212, oak)
  }
  b(x, 35.32, 0.178, w, 0.428, 0.143, 0x463730)
}
function bay(r, x, w, i) {
  const b = r.box,
    q = r.point,
    L = x - w / 2,
    R = x + w / 2
  display(r, x, w - 0.5, i === 3)
  letters(r, x, 35.377, 0.259, w * 0.683, 0.284, i === 3 ? 75 : i % 2 ? 76 : 78, gilt)
  b(x, 36.13, 0.033, w, 6.25, 0.112, iron)
  for (let k = 0; k < 2; k++) {
    const h = 36.22 + 3.6 * k,
      top = (t) => (k ? 43.063 - 0.66 * t * t : 39.48)
    along(-1, 1, 8, (a, b, j) => {
      const pt = (t, y, d) => q(x + t * w * 0.449, y, d)
      quad(
        pt(a, h, 0.099),
        pt(b, h, 0.099),
        pt(b, top(b), 0.099),
        pt(a, top(a), 0.099),
        glass,
        30,
        j,
        0,
        j + 1,
        2,
      )
      if (k) {
        quad(
          pt(a, top(a), 0.133),
          pt(b, top(b), 0.133),
          pt(b, top(b) + 0.344, 0.142),
          pt(a, top(a) + 0.344, 0.142),
          pale,
        )
        beam(pt(a, top(a), 0.201), pt(b, top(b), 0.201), 0.062, stone)
      }
      beam(pt(a, h, 0.184), pt(a, top(a), 0.184), j % 2 ? 0.021 : 0.038, oak, 4)
    })
    for (let j of [0.84, 1.786]) b(x, h + j, 0.178, w * 0.896, 0.046, 0.075, oak)
  }
  relief(r, x, 42.89, 0.147, 0.392)
  for (let j = -3; j <= 3; j++) b(x + (j * w) / 7, 43.667, 0.319, 0.24, 0.282, 0.312, pale)
  // Glass sheets pitched into the gutter. The bay above the main doors
  // extends forward in a shallow fan.
  const deck = (u, t) =>
    q(u, 35.82 + 0.224 * t, 0.27 + (2.01 + (i === 3 ? 0.79 : 0) * cos(((u - x) * pi) / w)) * t)
  along(L, R, 11, (a, c) => {
    quad(deck(a, 0), deck(c, 0), deck(c, 1), deck(a, 1), 0x94acb5, 9)
    beam(deck(a, 0), deck(a, 1), 0.046, iron)
    beam(deck(a, 1), deck(c, 1), 0.083, iron)
    const edge = deck(a, 1)
    post(...edge, 0.046, 0.156, iron, 6, 0.029)
  })
  ironwork(r, L)
  pier(r, L)
}
function attic(r, x, w, count, h) {
  const b = r.box
  b(x, 44.24, -0.834, w, 2.55, 1.21, stone, 25)
  b(x, 46.68, -0.303, w + 0.1, 0.184, 0.409, pale)
  for (let i = 0; i < count; i++) {
    const u = x + ((i + 0.5) / count - 0.5) * w
    b(u, 44.71, -0.178, 1.067, h, 0.192, iron)
    b(u, 44.82, -0.063, 0.824, h - 0.179, 0.105, glass, 9)
    for (let s of [-1, 1]) b(u + s * 0.602, 44.56, -0.092, 0.173, h + 0.245, 0.25, pale)
    b(u, 44.51, -0.065, 1.484, 0.148, 0.312, pale)
  }
  tri(
    r.point(x - w / 2, 46.79, -0.174),
    r.point(x + w / 2, 46.79, -0.174),
    r.point(x, 47.42, -0.174),
    stone,
  )
  for (let s of [-1, 1])
    beam(r.point(x + (s * w) / 2, 46.79, -0.131), r.point(x, 47.42, -0.131), 0.108, pale, 7)
}
// Each of the three attic windows follows the curve. Its arch carries two
// scrolls and a shield. The rooftop letters stand behind this parapet.
function crown(t, k) {
  const q = (u, h, d) => arc(t + u / radius, h, d)
  for (let j = -1; j <= 1; j++) {
    const r = tangent(t + j * 0.202)
    r.box(0, 45.16, -0.324, 0.917, 1.64, 0.194, iron)
    r.box(0, 45.24, -0.211, 0.803, 1.49, 0.084, glass, 30)
    for (let s of [-1, 1]) r.box(0.479 * s, 45.14, -0.198, 0.105, 1.699, 0.17, stone)
    r.box(0, 45.24, -0.144, 0.048, 1.51, 0.058, oak)
    r.box(0, 46.27, -0.143, 0.823, 0.069, 0.071, oak)
    for (let h of [45.125, 46.78]) r.box(0, h, -0.143, 1.04, 0.093, 0.238, pale)
  }
  const r = tangent(t)
  r.box(0, 44.49, -0.286, 3.621, 0.693, 0.174, k === 1 ? 0xdab360 : stone)
  if (k === 1) letters(r, 0, 44.526, -0.173, 3.38, 0.56, 76, 0x5d3421)
  for (let s of [-1, 1]) {
    r.box(1.75 * s, 44.51, -0.182, 0.093, 0.645, 0.105, shade)
    for (let h of [44.51, 45.12]) r.box(0.856 * s, h, -0.166, 1.748, 0.048, 0.063, pale)
  }
  const h = (u) => 47.158 + 0.541 * Math.max(0, 1 - (u / 1.719) ** 2)
  along(-1.719, 1.719, 24, (a, b, i) => {
    const p = (u, y, d) => q(u, h(u) + y, d)
    quad(q(a, 46.96, -0.046), q(b, 46.96, -0.046), p(b, 0, -0.046), p(a, 0, -0.046), stone)
    quad(p(a, 0, -0.046), p(b, 0, -0.046), p(b, 0, -0.494), p(a, 0, -0.494), shade)
    for (let [dy, d, size, c] of [
      [-0.123, 0.01, 0.053, shade],
      [0, 0.067, 0.077, pale],
      [0.089, 0.036, 0.039, stone],
    ])
      beam(p(a, dy, d), p(b, dy, d), size, c, 6)
    if (i % 2 === 0) {
      const r = tangent(t + a / radius)
      r.box(0, 46.914, 0.045, 0.11, 0.136, 0.16, pale)
    }
  })
  for (let s of [-1, 1]) {
    // Limestone volutes below the outer archivolt.
    const pt = (l) =>
      q(
        s * (0.911 + (0.201 - 0.129 * l) * cos(7.5 * l)),
        47.209 + (0.172 - 0.131 * l) * sin(7.5 * l),
        0.105,
      )
    along(0, 1, 18, (a, b) => beam(pt(a), pt(b), 0.041, pale, 5))
    beam(pt(0), q(s * 1.461, 47.056, 0.078), 0.045, shade)
    beam(q(s * 0.921, 47.356, 0.068), q(s * 0.32, 47.271, 0.14), 0.064, pale, 5)
    for (let j = 0; j < 5; j++) {
      const u = s * (0.467 + 0.08 * j)
      beam(q(u, 47.24, 0.14), q(u + s * 0.036, 47.1 + 0.017 * j, 0.167), 0.039, stone, 4)
    }
  }
  const o = (a, d) => q(0.339 * cos(a), 47.524 + 0.362 * sin(a), d)
  along(0, 2 * pi, 24, (a, b) => {
    beam(o(a, 0.139), o(b, 0.139), 0.061, pale, 6)
    tri(o(a, 0.132), o(b, 0.132), q(0, 47.53, 0.13), shade)
  })
  for (let j = -2; j <= 2; j++) {
    const a = j * 0.22
    beam(q(0.098 * j, 47.756, 0.151), q(0.396 * sin(a), 47.698 + 0.232 * cos(a), 0.165), 0.056, stone, 5)
    beam(q(0, 47.551, 0.169), q(0.275 * sin(2 * a), 47.465 + 0.195 * cos(2 * a), 0.196), 0.029, pale, 5)
  }
  lathe(
    ...q(0, 47.805, -0.006),
    [
      [0.113, 0],
      [0.087, 0.086],
      [0.122, 0.133],
      [0.092, 0.207],
      [0.028, 0.25],
      [0, 0.295],
    ],
    stone,
    9,
  )
}
function portal(t) {
  const q = (u, h, d) => arc(t + u / radius, h, d)
  along(-1.47, 1.47, 12, (a, b) => {
    for (const [z, y, w] of [
      [0.213, 30.692, 0.389],
      [0.604, 30.575, 0.274],
    ]) {
      quad(q(a, y, z), q(b, y, z), q(b, y, z + w), q(a, y, z + w), pale)
      quad(q(a, y, z + w), q(b, y, z + w), q(b, y - 0.206, z + w), q(a, y - 0.206, z + w), shade)
    }
    const h = (u) => 34.313 + 0.828 * (1 - (u / 1.47) ** 2)
    beam(q(a, h(a), 0.204), q(b, h(b), 0.204), 0.062, oak)
    if (a > -1.46) beam(q(a * 0.25, 34.38, 0.202), q(a, h(a), 0.208), 0.026, gilt, 4)
  })
  for (let s of [-1, 1]) {
    for (let [x, width] of [
      [s * 1.386, 0.115],
      [s * 0.243, 0.039],
      [s * 1.211, 0.031],
    ]) {
      const r = tangent(t + x / radius)
      r.box(0, 30.692, 0.224, width, 3.629, 0.117, oak)
    }
    along(0.044, 1.369, 5, (a, b) => {
      for (let h of [30.766, 31.357, 34.067]) {
        beam(q(s * a, h, 0.273), q(s * b, h, 0.273), 0.054, oak, 6)
        beam(q(s * a, h + 0.061, 0.314), q(s * b, h + 0.061, 0.314), 0.016, gilt, 4)
      }
    })
    const pt = (u, v) => q(u * s, v, 0.314)
    for (let h of [30.882, 31.252]) beam(pt(0.173, h), pt(1.169, h), 0.031, oak)
    for (let u of [0.173, 1.169]) beam(pt(u, 30.882), pt(u, 31.252), 0.031, oak)
    for (let y of [31.705, 32.241]) beam(pt(0.142, y), q(0.142 * s, y, 0.389), 0.041, gilt, 7)
    beam(q(0.142 * s, 31.68, 0.389), q(0.142 * s, 32.266, 0.389), 0.033, gilt, 8)
  }
}

function roundCorner() {
  // Three continuous glazed bays, with radial ribs over the corner entrance.
  along(0, turn, 39, (a, b, i) => {
    function band(h, r, d, c, m = 0) {
      quad(arc(b, h, d), arc(a, h, d), arc(a, h + r, d), arc(b, h + r, d), c, m, 0.065, 0.04, 0.931, 0.96)
      if (!m)
        for (let y of [h, h + r]) quad(arc(a, y, -0.04), arc(b, y, -0.04), arc(b, y, d), arc(a, y, d), c)
    }
    band(30.11, 14.21, -0.182, stone, 25)
    band(30.27, 0.628, 0.065, shade)
    band(30.89, 4.64, 0.103, 0x3a312d, 30)
    band(35.27, 0.52, 0.171, oak)
    band(36.22, 3.3, 0.08, glass, 30)
    band(39.8, 2.976, 0.08, glass, 30)
    band(42.79, 0.74, 0.081, stone, 25)
    cornice(band)
    for (let h of [34.37, 38.68, 41.34]) band(h, 0.082, 0.14, oak)
    if (i % 2 === 0)
      for (let [h, r] of [
        [34.4, 0.932],
        [36.23, 3.32],
        [39.71, 3.06],
      ])
        beam(arc(a, h, 0.132), arc(a, h + r, 0.132), 0.049, oak, 5)
    if (i % 3 === 0) beam(arc(a, 43.67, 0.147), arc(a, 43.961, 0.367), 0.109, pale)
    const canopy = (t) => arc(t, 36.043, 2.31 + 0.43 * sin((t * pi) / turn) ** 4)
    quad(arc(a, 35.82, 0.121), arc(b, 35.82, 0.121), canopy(b), canopy(a), 0xadc3c8, 9)
    beam(arc(a, 35.82, 0.107), canopy(a), 0.049, iron)
    beam(canopy(a), canopy(b), 0.094, iron)
    band(44.45, 2.84, -0.373, stone, 25)
    band(43.97, 0.53, -0.231, stone, 25)
    band(46.9, 0.188, -0.183, pale)
    band(47.09, 0.075, -0.132, stone)
    band(47.15, 0.408, -0.423, shade)
    const dome = (t, j) => arc(t, 47.53 + 2.94 * sin((j * pi) / 16), 4.74 * cos((j * pi) / 16) - radius)
    for (let j = 0; j < 8; j++) {
      quad(
        dome(a, j),
        dome(b, j),
        dome(b, j + 1),
        dome(a, j + 1),
        0x525662,
        247,
        i * 0.6,
        j * 0.58,
        (i + 1) * 0.6,
        (j + 1) * 0.58,
      )
      if (i % 4 === 0) beam(dome(a, j), dome(a, j + 1), 0.055, 0x9d9077)
    }
  })
  // Three display windows below the continuous marquise. Goods are modelled
  // in relief and lit by the globes on the canopy brackets.
  for (let i = 0; i < 3; i++) {
    const t = (turn * (i + 0.5)) / 3
    for (let j = -3; j <= 3; j++) {
      const a = t + j * 0.091,
        r = tangent(a),
        b = r.box
      for (let y of [30.907, 34.26]) b(0, y, 0.152, 0.519, 0.134, 0.19, oak)
      if (i === 1) {
        if (j % 3 === 0) b(0, 30.675, 0.191, 0.11, 3.61, 0.105, oak)
        b(0, 30.653, 0.212, 0.49, 0.791, 0.128, oak)
      } else {
        const y = 30.949,
          w = 0.342 + 0.139 * cos(j * 1.5)
        b(0, y, 0.185, 0.49, 0.416, 0.116, 0x866955)
        for (let k = 0; k < 2; k++)
          b(
            0,
            y + 0.436 + 0.122 * k,
            0.196,
            0.409,
            0.109,
            0.062,
            [0x976441, 0x9c8e6a, 0x9c4941, 0xd7b88e][(k + 3 + j) % 4],
          )
        if (j % 2 === 0) {
          lathe(
            ...r.point(0, y + 0.694, 0.211),
            [
              [0.202, 0.04],
              [w * 0.47, 0.313],
              [w * 0.32, 0.81],
              [w * 0.42, 1.138],
              [0.104, 1.323],
              [0.052, 1.36],
            ],
            i ? 0xb19379 : 0x877567,
            9,
          )
          post(...r.point(0, y + 2.038, 0.191), 0.065, 0.134, gilt)
        }
      }
      if (Math.abs(j) === 3) b(j * 0.048, 30.72, 0.171, 0.104, 4.6, 0.139, oak)
    }
    const r = tangent(t)
    r.box(0, 35.29, 0.046, 3.472, 0.496, 0.334, 0x492f25)
    letters(r, 0, 35.331, 0.239, 3.306, 0.371, i === 1 ? 75 : i === 0 ? 77 : 78, gilt)
    if (i === 1) portal(t)
    for (let s of [-1, 1]) {
      const a = t + s * 0.244
      beam(arc(a, 35.943, 1.47), arc(a, 34.88, 1.47), 0.026, iron)
      lathe(
        ...arc(a, 34.485, 1.47),
        [
          [0.001, 0],
          [0.135, 0.073, 0xffe6bb, 24],
          [0.188, 0.226, 0xffedca, 24],
          [0.129, 0.356, 0xffe6bb, 24],
          [0.058, 0.394],
          [0.037, 0.471],
        ],
        iron,
        10,
      )
    }
    along(-1, 1, 16, (a, b) => {
      const head = (v, h) => arc(t + (v * turn) / 6, 42.618 + 0.457 * (1 - v * v) + h, 0.197)
      quad(head(a, 0), head(b, 0), head(b, 0.27), head(a, 0.27), pale)
      beam(head(a, 0.225), head(b, 0.225), 0.112, stone, 6)
    })
    relief(r, 0, 42.94, 0.193, 0.46)
  }
  for (let k = 0; k < 4; k++) {
    const r = tangent((turn * k) / 3)
    pier(r, 0, true)
    ironwork(r, 0)
    r.box(0, 44.46, -0.32, 0.539, 2.64, 0.521, stone)
    for (let h of [44.65, 45.23, 46.63, 47.085]) r.box(0, h, -0.133, 0.56, 0.117, 0.279, pale)
    for (let j of [-1, 0, 1]) r.box(0.118 * j, 45.43, -0.044, 0.042, 1.108, 0.087, shade)
    r.box(0, 47.2, -0.208, 0.421, 0.375, 0.38, stone)
    lathe(
      ...r.point(0, 47.53, -0.191),
      [
        [0.212, 0],
        [0.141, 0.21],
        [0.237, 0.36],
        [0.156, 0.557],
        [0, 0.719],
      ],
      stone,
      10,
    )
  }
  for (let k = 0; k < 3; k++) crown((turn * (k + 0.5)) / 3, k)
  // Return the dome into the surveyed attic on both streets.
  along(turn, pi * 2, 68, (a, b, i) => {
    const dome = (t, j) => arc(t, 47.53 + 2.94 * sin((j * pi) / 16), 4.74 * cos((j * pi) / 16) - radius)
    for (let j = 0; j < 8; j++) {
      quad(
        dome(a, j),
        dome(b, j),
        dome(b, j + 1),
        dome(a, j + 1),
        0x525662,
        247,
        i * 0.6,
        j * 0.58,
        (i + 1) * 0.6,
        (j + 1) * 0.58,
      )
      if (i % 4 === 0) beam(dome(a, j), dome(a, j + 1), 0.054, 0x9d9077)
    }
    quad(dome(a, 0), dome(b, 0), arc(b, 46.25, -0.42), arc(a, 46.25, -0.42), 0x535762, 247)
  })
  lathe(
    ...arc(0, 50.38, -radius),
    [
      [0.44, 0],
      [0.272, 0.21],
      [0.141, 0.27],
      [0.186, 0.5],
      [0.046, 0.69],
      [0.011, 1.04],
    ],
    iron,
    14,
  )
  // In the postcard the letters stand individually above the cornice.
  const [x, y, w, h] = lettering(75)
  along(0, 1, 54, (a, b, i) => {
    const t = (k) => turn * (0.957 - 0.914 * k)
    const q = (m, v, d) => arc(t(m), 48.075 + v, d)
    for (let j of [0.108, 0.892]) beam(q(a, j, -0.787), q(b, j, -0.787), 0.049, iron)
    if (i % 3 === 0) beam(q(a, -0.517, -0.74), q(a, 1.234, -0.74), 0.047, iron)
    for (let [v, d, c] of [
      [-0.04, -0.663, iron],
      [0.015, -0.581, 0xffedc2],
    ])
      quad(
        q(a, v, d),
        q(b, v, d),
        q(b, v + 1.381, d),
        q(a, v + 1.381, d),
        c,
        41,
        (x + 2 + a * (w - 4)) / 2048,
        1 - (y + h - 2) / 2048,
        (x + 2 + b * (w - 4)) / 2048,
        1 - (y + 2) / 2048,
      )
  })
}
export function parisMontpellier(faces) {
  // The historical dome sits above the modern roof. Preserve the measured
  // courtyard, ridge and the original palette sequence for nearby buildings.
  for (let j = 0; j < 96; j++) rand()
  for (let [kind, rings] of faces) {
    const path = rings[0],
      [x, y, z] = path[0]
    if (kind === 'G') continue
    if (kind === 'R') {
      const slate = path.some(([x, , z]) => x > 28 && z < 145) && Math.max(...path.map((p) => p[1])) < 48.39
      polygon(
        rings,
        ([x, , z]) => [x, z],
        slate ? 0x525762 : 0xb8795b,
        slate ? 247 : 1,
        ([x, y, z]) => [(x - 25) * 0.5, (z - 124) * 0.49],
      )
    } else {
      const end = path.find(([u, , v]) => Math.hypot(x - u, z - v) > 0.01)
      if (!end) continue
      const a = Math.atan2(end[2] - z, end[0] - x)
      polygon(rings, ([u, h, v]) => [(u - x) * cos(a) + (v - z) * sin(a), h], stone, 25)
    }
  }
  const w = 31.48 / 7,
    r = front(0, 0.021)
  for (let i = 0; i < 7; i++) bay(r, 1.43 + w * (i + 0.5), w, i)
  pier(r, 32.81)
  ironwork(r, 32.81)
  cornice((h, r, d, c) => f.box(17.19, h, 0.044, 31.54, r, d * 2, c))
  // Secondary frontage follows the surveyed chamfer, not a right angle.
  const side = tangent(turn)
  side.box(-6.51, 30.13, -0.52, 13.06, 13.78, 0.989, stone, 25)
  for (let i = 0; i < 3; i++) bay(side, -(i + 0.5) * 4.51, 4.51, i)
  cornice((h, r, d, c) => side.box(-6.754, h, 0.031, 13.52, r, d * 2, c))
  for (let x of [5.35, 10.25, 23.84, 28.45]) attic(r, x, 2.23, 1, 1.75)
  attic(r, 17.43, 5.37, 3, 1.88)
  for (let x of [-2.54, -7.7, -11.37]) attic(side, x, 1.99, 1, 1.81)
  for (let x of [2.53, 14.47, 20.43, 31.87]) {
    r.box(x, 44.357, -0.127, 0.213, 2.241, 0.373, shade)
    lathe(
      ...r.point(x, 46.61, -0.148),
      [
        [0.267, 0],
        [0.21, 0.28],
        [0.289, 0.43],
        [0.151, 0.68],
        [0, 0.849],
      ],
      stone,
      9,
    )
  }
  roundCorner()
}
