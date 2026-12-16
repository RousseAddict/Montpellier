import { terraces } from './terraces.mjs'
import { gardenLevel } from './terrace-levels.mjs'
import { placeWater, nearBasin } from './place-water.mjs'
import { frame, g, pi, tau, sin, cos, hyp, beam, quad, tri, post, lathe, tier, tint } from './mesh.mjs'
import { glass, statue } from './heritage.mjs'
import { resistance, occupied } from './martyrs.mjs'
import { person } from './landmarks.mjs'
import { letters } from './signs.mjs'

const cream = 0xf6ecd9,
  stone = 0xdbcbb3,
  bronze = 0x504e41,
  iron = 0x373e41,
  wood = 0x997859
export function bench(x, z, a, w = 2.35, y = g(x, z)) {
  const f = frame(x, z, a)
  for (let s of [-1, 1]) f.box(w * 0.364 * s, y - 0.17, 0, 0.23, 0.55, 0.47, 0xa89982)
  for (let j = -2; j <= 2; j++) f.box(0, y + 0.37, j * 0.127, w, 0.116, 0.108, wood)
}
export function lantern(x, z, h = 4.41) {
  const y = g(x, z)
  lathe(
    x,
    y,
    z,
    [
      [0.243, -0.087],
      [0.243, 0.135],
      [0.164, 0.19],
      [0.139, 0.941],
      [0.109, 1],
      [0.047, h - 0.33],
      [0.19, h - 0.19],
      [0.236, h],
      [0.124, h + 0.024],
    ],
    iron,
    9,
  )
  post(x, y + h, z, 0.14, 0.414, 0xffedce, 7, 0.223)
  lathe(
    x,
    y + h + 0.414,
    z,
    [
      [0.28, 0],
      [0.199, 0.098],
      [0.042, 0.153],
      [0, 0.244],
    ],
    iron,
    8,
  )
  for (let j = 0; j < 4; j++)
    beam(
      [x + 0.14 * cos((j * pi) / 2), y + h, z + 0.14 * sin((j * pi) / 2)],
      [x + 0.21 * cos((j * pi) / 2), y + h + 0.435, z + 0.21 * sin((j * pi) / 2)],
      0.016,
      iron,
      4,
    )
}
export function cafe(x, z, a, n, m, c = cream, spacing = 3.8) {
  const f = frame(x, z, a)
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++) {
      const u = (i - (n - 1) * 0.5) * spacing,
        v = (j - (m - 1) * 0.5) * spacing
      const y = g(...f.p(u, v)),
        p = (r, h, d) => f.point(u + r, y + h, v + d)
      const w = spacing * 0.458
      post(...p(0, -0.16, 0), 0.046, 3.19, bronze, 7)
      for (let k = 0; k < 8; k++) {
        const q = (l, h) =>
          p(
            w * Math.sign(Math.round(cos(pi * l * 0.25) * 1.3)),
            h,
            w * Math.sign(Math.round(sin(pi * l * 0.25) * 1.3)),
          )
        tri(q(k, 2.42), q(k + 1, 2.42), p(0, 3.03, 0), k % 2 ? c : tint(c, 0.956))
        quad(q(k, 2.42), q(k + 1, 2.42), q(k + 1, 2.284), q(k, 2.284), tint(c, 0.891))
        beam(p(0, 2.19, 0), q(k, 2.416), 0.023, bronze, 4)
      }
      for (let s of [-1, 1]) {
        const u = s * 0.84
        post(...p(u, -0.19, 0), 0.068, 0.899, iron, 6)
        post(...p(u, 0.699, 0), 0.405, 0.075, 0xe4d5b9, 12)
        for (let t of [-1, 1]) {
          f.box((i - (n - 1) * 0.5) * spacing + u, y + 0.42, v + t * 0.74, 0.46, 0.083, 0.418, wood)
          for (let d of [-0.196, 0.196]) {
            post(...p(u + d, -0.143, t * 0.89), 0.025, 1.037, iron, 4)
            post(...p(u + d, -0.143, t * 0.577), 0.025, 0.598, iron, 4)
          }
          beam(p(u - 0.223, 0.84, t * 0.887), p(u + 0.223, 0.84, t * 0.887), 0.071, wood, 5)
        }
      }
    }
}
function flowers() {
  // Bronze group on the low, square red-granite basin.
  const f = frame(-143.64, -344.08, 0.159),
    b = f.box,
    p = f.point,
    y = g(...f.p(0, 0))
  const porphyry = 0x9f6558
  b(0, y - 0.39, 0, 8.9, 0.57, 8.9, porphyry)
  b(0, y + 0.18, 0, 7.77, 0.36, 7.77, 0x92564a)
  b(0, y + 0.54, 0, 7.87, 0.093, 7.87, 0xb9786a)
  quad(
    p(-3.69, y + 0.653, -3.69),
    p(3.69, y + 0.653, -3.69),
    p(3.69, y + 0.653, 3.69),
    p(-3.69, y + 0.653, 3.69),
    0x527675,
    31,
  )
  for (let s of [-1, 1]) {
    b(s * 3.84, y + 0.607, 0, 0.171, 0.097, 7.86, porphyry)
    b(0, y + 0.607, s * 3.84, 7.71, 0.097, 0.176, porphyry)
  }
  b(0, y + 0.64, 0, 1.84, 0.264, 1.84, porphyry)
  for (let k = 0; k < 3; k++)
    for (let i = 0; i < 26; i++) {
      const pos = (t, a) => {
        const phi = (k * tau) / 3 + 2.18 * t
        const r = 0.28 + 0.43 * sin(t * 1.88) + 0.24 * cos(t * 5.83)
        const w = (0.16 + 0.14 * sin(6.28 * t) ** 2) * cos(a)
        return p(
          r * cos(phi) - w * sin(phi),
          y + 0.89 + t * (k === 0 ? 3.44 : 2.92) + 0.136 * sin(a),
          r * sin(phi) + w * cos(phi),
        )
      }
      for (let j = 0; j < 10; j++)
        quad(
          pos(i / 26, j * 0.2 * pi),
          pos(i / 26, (j + 1) * 0.2 * pi),
          pos((i + 1) / 26, (j + 1) * 0.2 * pi),
          pos((i + 1) / 26, j * 0.2 * pi),
          0x6d5141,
        )
    }
  cafe(-155.6, -349, 1.73, 4, 2, 0xe2d2b7)
  cafe(-141.74, -355.5, 0.159, 3, 1, 0x6c4937)
  for (let i = 0; i < 3; i++) bench(-135.4 + 0.55 * i, -339 - 3.54 * i, 1.726)
}
function jaures() {
  cafe(-120.53, -190.46, 0.348, 6, 2, 0xf1e1c7, 3.56)
  cafe(-104.62, -191.26, 0.331, 3, 1, 0xcbbfaa, 3.17)
  cafe(-200.2, -181.96, 0.718, 5, 1, 0xdbc39e, 3.1)
  cafe(-216.9, -196.77, 0.72, 4, 1, 0x7e3c35, 3.1)
  const f = frame(-117.92, -180.85, 0.67),
    y = g(...f.p(0, 0))
  for (let [w, h, d] of [
    [2.52, 0.25, -0.06],
    [2.27, 0.18, 0.19],
    [1.58, 1.31, 0.37],
    [1.89, 0.127, 1.68],
  ])
    f.box(0, y + d, 0, w, h, w, stone)
  statue(f, 0, y + 1.81, 0, 1.33, 0x485149)
  f.box(0, y + 0.78, 0.809, 0.94, 0.566, 0.057, bronze)
  for (let j = -2; j <= 2; j++)
    f.box(0, y + 1.04 + j * 0.067, 0.842, 0.52 + 0.13 * cos(j), 0.017, 0.038, stone)
  for (let i = 0; i < 6; i++) {
    const x = -104 - i * 5.91,
      z = -160.1 - 5.419 * i
    bench(x, z, 0.713)
  }
}
function garden() {
  const f = frame(-360.56, -414.8, 0.511),
    p = f.point,
    b = f.box,
    y = g(...f.p(0, 0))
  lathe(
    ...p(0, y, 0),
    [
      [3.66, -0.66],
      [3.66, 0.31],
      [3.77, 0.37],
      [3.77, 0.54],
      [3.37, 0.54],
      [3.36, 0.43],
      [0, 0.43, 0x599190, 31],
    ],
    stone,
    36,
  )
  for (let [w, s, h] of [
    [3.67, 0.38, 0.41],
    [2.89, 1.57, 0.79],
    [3.12, 0.22, 2.36],
    [1.5, 2.33, 2.58],
    [1.86, 0.23, 4.91],
  ])
    b(0, y + h, 0, w, s, w * 0.77, stone)
  for (let s of [-1, 1]) {
    const q = (x, h, z) => p(x * s, y + h, z)
    beam(q(0.8, 2.5, 0.44), q(1.97, 2.15, 0.71), 0.546, cream, 10)
    beam(q(1.67, 2.25, 0.71), q(2.27, 3.3, 0.67), 0.337, cream, 10)
    beam(q(2.25, 3.26, 0.71), q(2.69, 3.05, 1.04), 0.22, stone, 10)
    beam(q(2.32, 3.37, 0.86), q(2.76, 3.89, 1.12), 0.054, cream)
    for (let v of [0.45, 0.96]) {
      beam(q(1.85, 2.48, v), q(2.55, 2.63, v), 0.125, stone)
      beam(q(2.55, 2.63, v), q(2.81, 2.06, v), 0.097, stone)
    }
    for (let j = 0; j < 3; j++) {
      const u = s * 5.64,
        v = j * 8.29 + 8.43,
        [x, z] = f.p(u, v),
        h = g(x, z)
      b(u, h - 0.54, v, 8.14, 0.831, 6.71, 0x678142)
      for (let k of [-1, 1]) {
        b(u + 3.96 * k, h - 0.25, v, 0.257, 0.74, 6.74, 0x486334)
        for (let j = -5; j <= 5; j++)
          lathe(
            ...p(u + 3.87 * k, h + 0.35, v + 0.59 * j),
            [
              [0.183, 0],
              [0.227, 0.172],
              [0, 0.33],
            ],
            0x5c7439,
            6,
          )
      }
      for (let t = -3; t <= 3; t++)
        for (let j of [-1, 1]) {
          const q = u + t * 0.898,
            d = v + 2.42 * j
          lathe(
            ...p(q, h + 0.212, d),
            [
              [0.212, 0],
              [0.362, 0.158],
              [0.261, 0.278],
              [0, 0.348],
            ],
            t % 2 ? 0x688447 : 0x738d50,
            8,
          )
          for (let l = 0; l < 4; l++)
            post(
              ...p(q + 0.186 * cos(l * 1.71), h + 0.488, d + 0.179 * sin(l * 1.71)),
              0.063,
              0.072,
              t % 2 ? 0xe6c4aa : 0xb8726d,
              6,
            )
        }
      for (let k of [-1, 1]) b(u, h - 0.28, v + k * 3.3, 8.14, 0.87, 0.312, 0x556631)
    }
    for (let j = 0; j < 4; j++) bench(...f.p(10.98 * s, 3 + j * 7.19), 0.511 + pi / 2)
  }
}
export function laissac() {
  // The additional survey parcel B107473, the orthophoto and the
  // 50 cm surface model locate the 40 m ring and its raised central lantern.
  const x = -204.05,
    z = 248.24,
    y = 28.28
  const steel = 0x686862
  lathe(
    x,
    y,
    z,
    [
      [20.19, -0.28],
      [20.19, 0.09],
      [0, 0.09],
    ],
    stone,
    48,
  )
  lathe(
    x,
    y,
    z,
    [
      [20.1, 6.96],
      [20.1, 7.32],
      [9.56, 9.31, 0x41576c],
      [9.55, 10.88, 0x779088],
      [8.92, 11.12, cream],
      [5.33, 12.09],
      [0, 12.53],
    ],
    cream,
    48,
  )
  for (let j = 0; j < 48; j++) {
    const a = ((j + 0.5) * pi) / 24,
      f = frame(x, z, a),
      b = f.box,
      p = f.point
    const q = (v, h) => [x - sin((j * pi) / 24) * v, y + h, z + cos((j * pi) / 24) * v]
    b(0, y, 18.55, 0.184, 7.14, 0.18, steel)
    glass(f, 0, y + 0.09, 18.43, 2.45, 6.93, 2, 3, 0x645648)
    for (let i = 0; i < 14; i++) b(0, y + 3.74 + i * 0.216, 18.78, 2.54, 0.067, 0.17, 0x968475)
    for (let h of [3.4, 6.83]) b(0, y + h, 18.81, 2.55, 0.18, 0.32, steel)
    if (j % 2 === 0) post(...p(0, y, 19.59), 0.097, 7.18, cream, 8)
    beam(q(20.15, 7.37), q(9.55, 9.35), 0.06, cream)
    beam(q(9.55, 9.38), q(9.56, 11.07), 0.068, cream)
    if (j % 6 === 0) {
      b(0, y + 3.09, 19.12, 4.33, 0.67, 0.27, 0x844338)
      letters(f, 0, y + 3.17, 19.28, 4.11, 0.52, 38)
    }
    b(0, y + 9.35, 9.56, 1.26, 1.51, 0.07, [0xbb6562, 0xcdb372, 0x869f8b, 0x588d91][(j >> 1) % 4])
  }
  for (let r = 11; r < 20; r += 1.53)
    lathe(
      x,
      y + 9.39 - (r - 9.56) * 0.19,
      z,
      [
        [r, 0.02],
        [r + 0.115, 0.017],
      ],
      0xb8b7aa,
      48,
    )
  cafe(-229, 258, 1.32, 4, 1, 0xaf3937, 3.12)
}
export function squares(covered) {
  resistance()
  placeWater()
  for (const [x, z, a] of [
    [-350, -426, 0.511],
    [-360, -429, 0.511],
    [-242, -50, -0.5],
    [-329, -491, 1.57],
    [-329, -494, 1.57],
  ]) {
    if (!covered(x, z)) bench(x, z, a, 2.35, z < -420 && z > -435 ? gardenLevel(x, z) : g(x, z))
  }
  // Keep the accessible centre open. Check all four corners against the
  // actual built footprint before adding an umbrella and seats.
  for (const [x, z, a, n, col] of [
    [-251.5, -327.8, -0.69, 3, 0x806251],
    [-194.1, 14.6, 0.249, 4, 0x3f4841],
    [-274.9, -18.4, 0.15, 3, 0xd7c9ae],
    [-22.9, -551.7, 1.397, 4, 0x9e5544],
    [-382.4, -235.3, 1.645, 2, 0xdfd4bf],
    [-239.7, -53.8, 0.34, 3, 0x7d7b6c],
    [-148.3, 182.7, -0.914, 3, 0xc19f7e],
    [-6, -418.3, 0.446, 2, 0xdbc7a9],
    [-398.1, -192.1, 0.858, 3, 0xb9ac92],
    [-376.7, -371.2, 0.511, 3, 0xd9ccb5],
  ]) {
    const f = frame(x, z, a)
    for (let i = 0; i < n; i++) {
      const u = (i - (n - 1) / 2) * 3.28
      const xy = f.p(u)
      if (
        nearBasin(...xy) ||
        [-1.55, 1.55].some((v) =>
          [-1.55, 1.55].some((d) => covered(...f.p(u + d, v)) || nearBasin(...f.p(u + d, v))),
        )
      )
        continue
      cafe(...xy, a, 1, 1, col, 3.27)
    }
  }
  flowers()
  jaures()
  terraces()
  garden()
  tier(2)
  const paths = [
    [-22, -81, -55, -106, 15],
    [-55, -106, -107, -151, 22],
    [-107, -151, -205, -237, 43],
    [-231, -286, -500, -308, 63],
    [-156, -337, -134, -344, 16],
    [-532, -323, -505, -322, 15],
    [-164, -188, -108, -170, 15],
    [-482, -496, -444, -491, 14],
  ]
  for (let [x, z, u, v, n] of paths) {
    for (let i = 1; i < n; i++) {
      const a = i / n,
        b = 1.96 * sin(i * 17.821),
        l = hyp(u - x, v - z)
      const s = x + (u - x) * a - ((v - z) * b) / l,
        t = z + (v - z) * a + ((u - x) * b) / l
      if (!covered(s, t) && !occupied(s, t)) person(s, t)
    }
  }
  tier(0)
}
