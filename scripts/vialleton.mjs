import { quad, beam, lathe, post, sin, cos, pi } from './mesh.mjs'
import { chaussée, giral, tramHeight } from './peyrou-levels.mjs'
import { pt, block, stone, cream, iron, stroke, lamp, egg } from './peyrou-art.mjs'

// Foch crosses Vialleton on a separate deck and ends at the paved cross street.
const curb = 0xe0d3bd,
  asphalt = 0x797974,
  pavers = 0xc5b5a1
function ribbon(s, t, v, w, h, c, m = 250) {
  quad(pt(s, h(s, v), v), pt(s, h(s, w), w), pt(t, h(t, w), w), pt(t, h(t, v), v), c, m)
}
function parapet(a, b, h, v) {
  const n = Math.round((b - a) / 0.39)
  for (let j = 0; j <= n; j++) {
    const s = a + (j * (b - a)) / n,
      y = h(s)
    if (j % 10 === 0 || j === n) block(s, y, v, 0.51, 1.18, 0.63, stone, 250)
    else
      lathe(
        ...pt(s, y, v),
        [
          [0.151, 0.119],
          [0.153, 0.227],
          [0.073, 0.282],
          [0.123, 0.45],
          [0.079, 0.61],
          [0.062, 0.88],
          [0.148, 0.971],
        ],
        cream,
        7,
      )
  }
  for (let j = 0; j < n; j++) {
    const t = a + ((b - a) * j) / n,
      r = (b - a) / n
    for (let height of [0.03, 1.01]) block(t + r / 2, h(t) + height, v, r + 0.02, 0.16, 0.54, cream)
  }
}
function bridge() {
  const half = 11.38
  // Keep the contact wires below the soffit and the bridge approaches
  // continuous with the rue Foch grade on both sides of the cut.
  for (let j = 0; j < 42; j++) {
    const q = (t) => [12.8 - 8.42 * cos(t), 46.81 + 3.64 * sin(t)]
    const [a, y] = q((j * pi) / 42),
      [b, h] = q(((j + 1) * pi) / 42)
    quad(pt(a, y, -half), pt(b, h, -half), pt(b, h, half), pt(a, y, half), 0xb7a68d, 250)
    for (let d of [-1, 1]) {
      const v = half * d
      quad(pt(a, y, v), pt(b, h, v), pt(b, chaussée(b), v), pt(a, chaussée(a), v), stone, 250)
      const ring = (j, r) =>
        pt(12.8 - (8.42 + r) * cos((j * pi) / 42), 46.81 + (3.64 + r) * sin((j * pi) / 42), 11.414 * d)
      quad(ring(j, 0), ring(j + 1, 0), ring(j + 1, 0.49), ring(j, 0.49), j % 3 ? cream : stone)
    }
  }
  for (let d of [-1, 1]) {
    block(12.8 + 9.59 * d, 43.21, 0, 2.4, 8.147, 22.78, stone, 250)
    block(12.8 + 8.64 * d, 46.62, 0, 0.76, 0.33, 22.97, cream)
    for (let v of [-11.37, 11.37]) {
      block(12.8 + 9.62 * d, 43.8, v, 2.5, 7.59, 1.06, stone, 250)
      block(12.8 + 9.62 * d, 51.23, v, 2.7, 0.28, 1.245, cream)
    }
    for (let h of [50.96, 51.19]) block(12.8, h, d * 11.39, 19.8, 0.156, 0.37, cream)
    parapet(3.42, 22.6, (s) => chaussée(s) + 0.099, d * 11.044)
    for (let i = 0; i < 18; i++) {
      let v = d * (11.4 + i * 1.9)
      for (let s of [3.45, 22.07]) {
        const cap = s > 10 ? giral(v) + 0.094 : 51.41 - Math.min(5.6, i * 0.73)
        block(s, 43.45, v + d * 0.95, 1.18, cap - 43.45, 1.92, stone, 250)
        block(s, cap, v + d * 0.95, 1.35, 0.185, 1.924, cream)
      }
    }
  }
  // Lower road shoulders, clear of both directions of tramway.
  for (let v = -39; v < 39; v++)
    for (let d of [-1, 1]) {
      const path = (a, w) =>
        pt(13.3 - a * 0.018 + d * w, tramHeight(a) + (w >= 6.6 && w < 7 ? 0.057 : 0.032), a)
      quad(path(v, 3.34), path(v + 1, 3.34), path(v + 1, 7.71), path(v, 7.71), asphalt, 252)
      if (Math.abs(v) > 14 && v % 5 === 0)
        quad(path(v, 6.63), path(v + 1, 6.63), path(v + 1, 6.765), path(v, 6.765), cream)
    }
}
export function scroll(s, d, h = chaussée(s) + 0.11) {
  const p = (r, y) => pt(s, h + y, d * (4.17 - r))
  lathe(
    ...p(0, 0),
    [
      [0.17, 0],
      [0.17, 0.2],
      [0.107, 0.35],
      [0.066, 1.23],
      [0.054, 6.32],
      [0.086, 6.45],
      [0.051, 6.6],
    ],
    iron,
    8,
  )
  stroke(
    (t) => {
      const a = pi - t * 2.82 * pi,
        r = 1.16 - 0.971 * t
      return p(1.16 + cos(a) * r, 6.56 + sin(a) * r)
    },
    50,
    0.042,
    iron,
  )
  stroke((t) => p(0.31 * sin(t * pi), 0.15 + 0.63 * t), 14, 0.034, iron)
  beam(p(1.45, 6.45), p(1.45, 5.76), 0.028, iron)
  lathe(
    ...p(1.45, 5.14),
    [
      [0, 0],
      [0.187, 0.13],
      [0.3, 0.42, 0xd4a26c, 24],
      [0.31, 0.49],
      [0.06, 0.64],
    ],
    iron,
    12,
  )
}
export function vialleton() {
  returnWall()
  bridge()
  const road = (s, v) => chaussée(s) + 0.018 - 0.013 * Math.abs(v)
  for (let s of [5.1, 9.5, 13.9, 18.3, 22.7])
    ribbon(s, s + 2.58, -0.084, 0.084, (s, v) => road(s, v) + 0.013, 0xd7d0bb, 0)
  for (let d of [-1, 1]) {
    for (let u of [9.4, 18.2]) {
      const a = u + 0.81 * d,
        v = d * 1.45
      ribbon(u - 1.42, u + 1.42, v - 0.062, v + 0.062, (s, v) => road(s, v) + 0.017, 0xd7d0bb, 0)
      for (let k of [-1, 1])
        beam(
          pt(a, road(a, v) + 0.034, v),
          pt(a - 0.569 * d, road(a, v + 0.249 * k) + 0.034, v + 0.249 * k),
          0.064,
          cream,
          4,
        )
    }
  }
  // Terrace along the court, distinct from the steep bare earth below it.
  for (let j = 0; j < 15; j++) {
    const v = -13.7 - j * 4.41
    const y = 51.33 + 0.008 * (v + 13.7)
    block(1.641, 44.11, v - 2.205, 4.193, y - 44.11, 4.425, 0xc9b89e, 250)
    block(1.694, y, v - 2.205, 4.56, 0.223, 4.43, cream)
    block(3.681, y + 0.223, v - 2.205, 0.471, 0.87, 4.425, stone, 250)
    block(3.681, y + 1.091, v - 2.205, 0.594, 0.151, 4.448, cream)
    block(3.726, 44.173, v - 2.205, 0.455, y - 44.173, 0.619, stone, 250)
    if (j % 3 === 1) {
      block(3.804, 45.275, v, 0.074, 0.716, 1.738, iron)
      for (let j = -6; j <= 6; j++) block(3.875, 45.286, v + j * 0.133, 0.091, 0.731, 0.027, 0x827569)
    }
  }
  for (let i = 0; i <= 3; i++) lamp(3.11, -17.84 - 17.71 * i, 51.515 - 0.136 * i, 1.03)
  const walk = (s, v) => chaussée(s) + 0.081
  for (let s = -72; s < 33; s++) {
    const w = s < 1 ? 2.12 : 2.12 + Math.min(1, (s - 1) / 21) * 1.08
    const edge = s < 1 ? 10.16 : s < 22 ? 11.38 : 19
    ribbon(s, s + 1, -w, w, road, asphalt, 252)
    for (let d of [-1, 1]) {
      ribbon(s, s + 1, d * w, d * edge, walk, pavers)
      block(s + 0.5, road(s, w) - 0.09, d * (w + 0.17), 1.01, 0.209, 0.41, curb, 250)
      if (s % 2 === 0 && (s < -3 || s > 3)) {
        const x = d * (w + 0.395)
        lathe(
          ...pt(s, walk(s), x),
          [
            [0.155, 0],
            [0.139, 0.051],
            [0.091, 0.13],
            [0.12, 0.19],
            [0.156, 0.22],
            [0.148, 0.298],
            [0, 0.307],
          ],
          s > 0 ? iron : cream,
          8,
        )
      }
      if (s < -10 && s > -46 && s !== -32) {
        const u = 3.82 * d
        block(s + 0.5, walk(s), u, 1.018, 0.163, 2.18, stone)
        for (let j = 0; j < 3; j++) {
          const h = 0.26 + 0.12 * sin(s * 5.74 + j * 7)
          egg(
            pt,
            s + 0.17 + j * 0.33,
            walk(s) + 0.234,
            u + 0.356 * sin(j * 7.7 + s * 27),
            0.48,
            h,
            0.686,
            0x557038,
            6,
          )
          for (let k = 0; k < 4; k++)
            post(
              ...pt(s + 0.22 + 0.18 * j, walk(s) + h + 0.12, u + 0.51 * sin(s + j + k)),
              0.061,
              0.115,
              [0xaf5748, 0xeba868, 0xf2e9d1][k % 3],
              4,
            )
        }
      }
    }
  }
  for (let d of [-1, 1]) {
    for (let s of [-17, -37, -59]) scroll(s, d)
    for (let s of [5.26, 20.12]) lamp(s, d * 10.84, chaussée(s) + 0.05, 1.2)
    for (let z = 0; z < 4; z++)
      ribbon(
        -9,
        -6.3,
        (0.153 + 0.526 * z) * d,
        (0.4 + 0.526 * z) * d,
        (s, v) => road(s, v) + 0.023,
        0xe7e0cb,
        0,
      )
  }
  for (let v = -58; v < 58; v++) {
    const h = (u, v) => giral(v)
    ribbon(32.97, 40.69, v, v + 1, h, 0x998e85)
    for (let [a, b] of [
      [22.42, 32.97],
      [40.69, 47.83],
    ]) {
      if (a > 40 || Math.abs(v + 0.5) > 19) ribbon(a, b, v, v + 1, (s, v) => giral(v) + 0.09, pavers)
      const x = a > 40 ? a : b
      if (a > 40 || Math.abs(v + 0.5) > 3.4)
        block(x, giral(v + 0.5) - 0.107, v + 0.5, 0.37, 0.195, 1.02, cream)
    }
    if (v % 3 === 0 && Math.abs(v) > 4) ribbon(33, 40.68, v, v + 0.197, (_, v) => giral(v) + 0.019, 0xd7cab9)
    if (Math.abs(v + 0.5) < 4) {
      for (let a of [33.22, 40.17]) ribbon(a, a + 0.36, v, v + 1, (_, v) => giral(v) + 0.026, 0xe7d9bc)
      ribbon(33.6, 40.15, v, v + 1, (_, v) => giral(v) + 0.019, 0xb2a18d)
    }
    if (Math.abs(v) > 7 && v % 3 === 0)
      for (let s of [31.93, 41.57]) post(...pt(s, giral(v) + 0.053, v), 0.077, 0.63, iron)
  }
  for (let d of [-1, 1]) {
    for (let j = 0; j < 12; j++) {
      const v = d * (19.5 + j * 2.87)
      block(23.11, giral(v) - 0.16, v, 0.92, 1.08, 2.93, stone, 250)
      block(23.11, giral(v) + 0.92, v, 1.03, 0.19, 2.96, cream)
    }
    for (let v of [11, 32, 49]) lamp(41.31, d * v, giral(v) + 0.08)
  }
}

function returnWall() {
  // Continue the cut downhill until the lower and upper paths meet.
  const cap = (v) => giral(v) + 0.24 - 0.038 * Math.max(0, v - 89)
  const wall = (v) => 21.68 + 0.018 * (v - 45)
  for (let v = 45; v < 110; v++) {
    const q = (v, s, h) => pt(wall(v) + s, cap(v) + h, v)
    const lo = (v) => pt(wall(v), 42.101, v)
    quad(lo(v), lo(v + 1), q(v + 1, 0, 0), q(v, 0, 0), 0xbda789, 250)
    quad(
      q(v, 0, 0),
      q(v + 1, 0, 0),
      pt(33, giral(v + 1) + 0.06, v + 1),
      pt(33, giral(v) + 0.06, v),
      0xc5b6a0,
      250,
    )
    const path = (v, t) => pt(t, 43.963 - 0.009 * (v - 40) - 0.024 * Math.max(0, v - 77), v)
    const edge = (v) => 19.03 - 0.169 * (v - 45)
    if (v > 45)
      quad(path(v, edge(v)), path(v + 1, edge(v + 1)), path(v + 1, 19.03), path(v, 19.03), 0xc3b69e, 250)
    if (v % 9 === 1 && v > 55) post(...path(v, edge(v) + 1.67), 0.065, 0.788, iron, 8)
    quad(path(v, 19.03), path(v + 1, 19.03), path(v + 1, wall(v)), path(v, wall(v)), 0xbdb4a1, 250)
    if (v === 109)
      quad(lo(v + 1), pt(33, 42.11, v + 1), pt(33, giral(v + 1) + 0.055, v + 1), q(v + 1, 0, 0), stone, 250)
    for (let h of [0, 0.794]) {
      const a = h > 0 ? 0.039 : 0.167
      beam(q(v, 0, h), q(v + 1, 0, h), a, h > 0 ? iron : cream, 6)
    }
    if (v % 2) post(...q(v, 0, 0), 0.044, 0.842, iron)
    if (v % 7 === 0) block(wall(v) - 0.109, 42.81, v, 0.397, cap(v) - 42.74, 0.54, stone, 250)
  }
}
