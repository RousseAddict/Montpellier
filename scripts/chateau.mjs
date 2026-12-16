import { xy, angle } from './peyrou-levels.mjs'
import { pt, block, cream, stone, dark, iron, egg, stroke, lamp } from './peyrou-art.mjs'
import { frame, quad, tri, beam, lathe, post, pi, tau, sin, cos, tint, tier } from './mesh.mjs'

const s = 272.04,
  floor = 57.78,
  warm = 0xe6c699
const oct = (r, t, h) => pt(s - r * cos(t), h, -r * sin(t))
function drum(y, h, r, col, m = 0) {
  lathe(
    ...pt(s, y, 0),
    [
      [r, 0],
      [r, h, col, m],
      [0, h],
    ],
    col,
    6,
    angle + pi / 6,
  )
}
function colonnade(shades) {
  // Six perforated faces. Centre of each opening is on the radius of the hexagon.
  for (let j = 0; j < 6; j++) {
    const t = (pi * j) / 3,
      f = frame(...xy(s, 0), angle - pi / 2 - t),
      b = f.box,
      p = f.point
    const a = 6.43,
      r = 1.865,
      w = 4.2
    for (let d of [-1, 1]) {
      b((d * (r + w)) / 2, floor - 0.09, a, w - r, 11.29, 1.63, warm, 250)
      b(d * 2.11, floor, 7.31, 0.32, 5.96, 0.145, stone)
      b(d * 3, 63.72, 7.31, 2.32, 0.17, 0.31, cream)
      b(d * 2.119, 63.39, 7.36, 0.5, 0.23, 0.35, stone)
      const u = d * 3.64
      if (j % 2 === 1) {
        for (let x of [d * 2.95, d * 4.27]) {
          b(x, floor - 0.05, 7.43, 1.29, 0.36, 1.58, stone)
          lathe(
            ...p(x, floor + 0.31, 7.58),
            [
              [0.666, 0],
              [0.68, 0.15],
              [0.541, 0.23],
              [0.566, 0.36],
              [0.496, 0.49],
              [0.422, 9.18],
              [0.48, 9.21],
              [0.49, 9.36],
              [0.44, 9.47],
              [0.658, 10.13],
              [0.726, 10.21],
              [0.713, 10.39],
            ],
            cream,
            20,
          )
          b(x, 68.45, 7.58, 1.42, 0.236, 1.43, cream)
          tier(1)
          for (let i = 0; i < 12; i++) {
            const a = (tau * i) / 12
            const q = (r, y) => p(x + r * cos(a), y, 7.58 + r * sin(a))
            beam(q(0.476, 67.68), q(0.612, 68.155), 0.097, stone, 5)
            beam(q(0.519, 67.58), q(0.433, 58.68), 0.029, 0xd4b789, 4)
          }
          tier(0)
        }
      } else {
        b(u, 57.76, 7.15, 0.71, 10.83, 0.48, stone)
        for (let i = 0; i < 2; i++) {
          const x = (i ? 1 : -1) * 1.427
          stroke(
            (t) => p(x + (t - 0.5) * 2.76, 68.04 - 0.49 * sin(t * pi), 7.308),
            20,
            (t) => 0.064 + 0.073 * sin(t * pi),
            0xccab78,
          )
        }
      }
    }
    for (let i = 0; i < 26; i++) {
      const q = (i, h, v) => p(cos((pi * i) / 26) * h, 63.76 + sin((pi * i) / 26) * h, v)
      for (let v of [5.615, 7.245]) {
        const cap = (i) => p(cos((pi * i) / 26) * r, 68.99, v)
        quad(q(i, r, v), q(i + 1, r, v), cap(i + 1), cap(i), warm, 250)
      }
      quad(q(i, r, 5.61), q(i, r, 7.25), q(i + 1, r, 7.25), q(i + 1, r, 5.61), 0xd0ad7d, 250)
      quad(
        q(i, r, 7.336),
        q(i + 1, r, 7.336),
        q(i + 1, r + 0.32, 7.37),
        q(i, r + 0.32, 7.37),
        tint(i % 2 ? cream : stone, shades[(i + j * 26) % shades.length]),
      )
    }
    b(0, 66.18, 7.35, 4.83, 0.18, 0.31, cream)
    b(0, 65.44, 7.455, 0.407, 0.85, 0.4, stone)
    for (let i = -10; i <= 10; i++) b(i * 0.406, 69.82, 7.81, 0.171, 0.236, 0.39, stone)
    if (j !== 3) {
      for (let i = -8; i <= 8; i++) b(i * 0.217, floor, 7.46, 0.042, 1.11, 0.042, iron)
      for (let y of [57.9, 58.73, 58.85]) b(0, y, 7.46, 3.88, 0.055, 0.058, iron)
    }
  }
  for (let [h, r, d, c] of [
    [68.72, 8.83, 0.26, stone],
    [68.98, 8.96, 0.77, warm],
    [69.75, 9.07, 0.15, dark],
    [69.9, 9.25, 0.19, cream],
    [70.09, 9.48, 0.23, stone],
    [70.32, 9.62, 0.2, cream],
    [70.52, 8.44, 0.62, warm],
    [71.14, 8.55, 0.109, cream],
  ])
    drum(h, d, r, c)
  for (let i = 0; i < 6; i++) {
    const t = pi / 6 + (i * pi) / 3
    const q = (j, r, h) => oct(r, t + (j * pi) / 3, h)
    quad(
      q(0, 8.35, 71.26),
      q(1, 8.35, 71.26),
      q(1, 1.47, 72.78),
      q(0, 1.47, 72.78),
      0x665850,
      247,
      0,
      0,
      8.35,
      6.88,
    )
    beam(q(0, 8.38, 71.28), q(0, 1.47, 72.81), 0.058, 0x9e9186, 6)
  }
  drum(72.77, 0.119, 1.54, 0x807673)
  post(...pt(s, 72.88, 0), 0.145, 0.47, 0x827b71)
}

function stairs() {
  // Interpolate the two handrails independently between the six survey
  // sections. The flights widen from 4.4 m to 6.3 m as they climb.
  const sections = [
    [0, 268.24, 17.67, 270.07, 21.645],
    [5, 270.25, 16.7, 272.8, 20.3],
    [9, 271.06, 16.13, 274.2, 19.45],
    [15, 272.35, 14.46, 276.4, 17.75],
    [18, 272.85, 13.8, 277.45, 16.85],
    [23, 273.65, 11.47, 279.4, 14.68],
  ]
  for (let d of [-1, 1]) {
    const level = (i) => 54.215 + (3.555 * i) / 23
    const q = (i, r, h) => {
      const j = sections.findIndex((a) => a[0] >= i)
      const a = sections[Math.max(0, j - 1)],
        b = sections[j]
      const t = (i - a[0]) / (b[0] - a[0] || 1)
      const [, s, v, x, z] = a.map((n, k) => n + t * (b[k] - n))
      return pt(s + (x - s) * r, h, d * (v + (z - v) * r))
    }
    for (let i = 0; i < 23; i++) {
      const h = level(i + 1),
        low = level(i)
      quad(q(i, 0, h), q(i, 1, h), q(i + 1, 1, h), q(i + 1, 0, h), i % 3 ? cream : stone, 250)
      quad(q(i, 0, low), q(i, 1, low), q(i, 1, h), q(i, 0, h), dark)
      for (let r of [0, 1]) {
        quad(q(i, r, 48.1), q(i, r, h), q(i + 1, r, h), q(i + 1, r, 48.1), stone, 250)
        beam(q(i, r, low + 0.84), q(i + 1, r, h + 0.84), 0.131, cream, 6)
        beam(q(i, r, low + 0.085), q(i + 1, r, h + 0.085), 0.106, dark, 6)
        lathe(
          ...q(i, r, low),
          [
            [0.144, 0],
            [0.142, 0.164],
            [0.078, 0.238],
            [0.094, 0.45],
            [0.078, 0.62],
            [0.142, 0.782],
          ],
          stone,
          6,
        )
        if (i % 7 === 0) post(...q(i, r, low), 0.207, 0.948, cream, 6)
      }
    }
    lamp(268.56, d * 18.03, 54.4, 0.9)
    const contour = [
      [272, 9.54],
      [273.65, 11.47],
      [279.4, 14.68],
      [280.32, 15.19],
      [282, 13],
      [283.34, 10.67],
      [284.39, 8.03],
      [285.19, 5.42],
      [285.65, 2.74],
      [285.8, 0],
    ]
    const edge = (i, y) => pt(contour[i][0], y, d * contour[i][1])
    for (let j = 1; j < contour.length; j++) {
      const a = j - 1
      tri(edge(a, 57.77), edge(j, 57.77), pt(s, 57.77, 0), cream, 250)
      if (j === 2) continue
      quad(edge(a, 48.13), edge(j, 48.13), edge(j, 57.77), edge(a, 57.77), stone, 250)
      for (let h of [56.83, 57.63]) beam(edge(a, h), edge(j, h), 0.174, cream, 6)
      if (j >= 4 && j <= 8) {
        beam(edge(a, 58.76), edge(j, 58.76), 0.061, iron)
        for (let k = 0; k < 10; k++) {
          const [x, , z] = edge(a, 0).map((v, l) => v + ((edge(j, 0)[l] - v) * k) / 10)
          post(x, 57.77, z, 0.026, 0.99, iron, 5)
        }
      }
    }
    for (let [a, b] of [
      [
        [268.24, 17.67],
        [273.65, 11.47],
      ],
      [
        [273.65, 11.47],
        [272.0, 9.54],
      ],
      [
        [272.0, 9.54],
        [265.12, 6.16],
      ],
    ]) {
      const q = ([u, v], y) => pt(u, y, d * v)
      quad(q(a, 48.19), q(b, 48.19), q(b, 54.227), q(a, 54.227), stone, 250)
      tri(q(a, 54.227), q(b, 54.227), pt(268, 54.227, 6 * d), cream, 250)
    }
  }
}
export function chateau(shades) {
  stairs()
  drum(54.12, 3.34, 9.19, stone, 250)
  drum(57.46, 0.31, 9.64, cream)
  colonnade(shades)
}
export function waterGarden() {
  // Pool lip, grotto and cascades stand just above the upper esplanade.
  block(254.28, 53.42, 0, 24.4, 0.562, 42.78, 0x717965)
  const water = (a, v) => pt(a, 54.104, v)
  quad(
    water(242.27, -21.23),
    water(242.27, 21.23),
    water(267.89, 21.23),
    water(267.89, -21.23),
    0x5b887b,
    31,
  )
  for (let d of [-1, 1]) {
    block(255.11, 53.8, d * 21.34, 26.17, 0.594, 0.66, cream)
    block(255.11, 54.34, d * 21.34, 26.38, 0.135, 0.8, stone)
  }
  block(242.06, 53.84, 0, 0.67, 0.55, 42.76, stone)
  block(242.06, 54.33, 0, 0.79, 0.148, 43.36, cream)
  const p = (u, h, v) => pt(u, h, v)
  for (let i = -18; i <= 18; i++) {
    const a = i * 0.076,
      r = 9.63 + 0.457 * sin(i * 13.7)
    for (let j = 0; j < 3; j++) {
      const R = r + j * 1.095 + 0.54 * cos(i * 5 + j)
      egg(
        p,
        s - R * cos(a),
        54.25 + (0.51 - 0.212 * j) * (1 + cos(3 * a)),
        R * sin(a),
        1.41 + 0.55 * sin(i * 17.87 + j),
        1.069 + 0.76 * sin(i * 4.27 + j),
        0.91 + 0.46 * cos(i * j * 33.67),
        [0x756f57, 0x635e51, 0x7f7766, 0x5c6045, 0x544f3b][(i + 20 + j) % 5],
        7,
      )
    }
  }
  for (let i = -60; i <= 60; i++) {
    const t = i * 0.023,
      r = 9.89 + 2.64 * cos(31.5 * i)
    const x = s - r * cos(t),
      v = r * sin(t),
      y = 54.431 + 0.556 * sin(i * 4.1) + 0.71 * cos(3 * t)
    const q = (j, k) =>
      pt(x + cos(j * 1.257) * k, y + 0.477 * sin(i * 5.73 + j * 4.29) * k, v + sin(j * 1.257) * k)
    for (let j = 0; j < 5; j++)
      tri(q(j, 0.846), q(j + 1, 0.856), pt(x, y + 0.81, v), i % 4 ? 0x73715f : 0x484c34, 253)
  }
  for (let d of [-1, 1]) {
    let a = d * 0.82
    const jet = (t, v) => pt(s - (8.42 + t * 4) * cos(a), 57.41 - 3.29 * t * t, (8.42 + 4 * t) * sin(a) + v)
    for (let j = 0; j < 20; j++)
      quad(
        jet(j / 20, -0.35),
        jet(j / 20, 0.35),
        jet((j + 1) / 20, 0.35),
        jet((j + 1) / 20, -0.35),
        0xa0b7ad,
        7,
      )
  }
  // The three large arches are confined to the length within our site.
  for (let j = 0; j < 3; j++) {
    let x = 294.35 + 17.67 * j
    block(x, 56.63, 0, 17.71, 1.19, 3.9, stone, 250)
    block(x, 57.79, 0, 17.7, 0.24, 4.21, cream)
    for (let d of [-1, 1]) {
      block(x + 8.08 * d, 47.21, 0, 1.53, 3.52, 3.86, stone, 250)
      block(x, 58, d * 1.86, 17.68, 0.63, 0.28, stone, 250)
    }
    for (let i = 0; i < 35; i++) {
      const p = (i, v, r = 0) =>
        pt(x + (7.33 + r) * cos((i * pi) / 35), 50.63 + (5.995 + r) * sin((i * pi) / 35), v)
      quad(p(i, -1.94), p(i, 1.94), p(i + 1, 1.94), p(i + 1, -1.94), dark, 250)
      for (let d of [-1, 1]) {
        const q = (i) => pt(x + 7.33 * cos((i * pi) / 35), 56.69, 1.94 * d)
        quad(p(i, 1.94 * d), p(i + 1, 1.94 * d), q(i + 1), q(i), stone, 250)
        quad(
          p(i, 1.97 * d),
          p(i + 1, 1.97 * d),
          p(i + 1, 1.97 * d, 0.58),
          p(i, 1.97 * d, 0.58),
          i % 3 ? cream : stone,
        )
      }
    }
  }
}
