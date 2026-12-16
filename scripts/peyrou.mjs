import { frame, quad, tri, post, beam, lathe, pi, tau, cos, sin, tint, tier } from './mesh.mjs'
import { xy, sv, terrace, sideWidth, angle } from './peyrou-levels.mjs'
import { pt, block, cream, stone, dark, iron, stroke, egg, lamp, king } from './peyrou-art.mjs'
import { waterGarden } from './chateau.mjs'
import { vialleton } from './vialleton.mjs'
import { person } from './landmarks.mjs'
const gold = 0xd7a44b,
  gravel = 0xd5c4a6
const noise = (t) => {
  const p = sin(t * 13.138) * 4015.11
  return p - Math.floor(p)
}
function gate() {
  // The central opening is left clear on axis. The two posts carry
  // gilded trophies, with separate pickets, scrolls and a short return.
  const y = terrace(47)
  for (let d of [-1, 1]) {
    for (let j = 0; j < 60; j++) {
      const v = d * (2.72 + j * 0.182),
        h = j % 2 ? 2.69 : 2.704
      block(47.68, y, v, 0.044, h, 0.047, iron)
      post(...pt(47.68, y + h, v), 0.062, 0.207, gold, 5, 0.007)
      if (!(j % 2)) {
        const r = (a, z) => pt(47.68, y + z + 0.162 * sin(a * tau), v + 0.16 * cos(a * tau))
        for (let z of [0.41, 2.23]) stroke((t) => r(t, z), 10, 0.021, j % 4 ? gold : iron, 4)
      }
    }
    for (let h of [0.169, 0.66, 2, 2.445, 2.69]) block(47.68, y + h, d * 8.07, 0.091, 0.062, 11.01, iron)
    for (let v of [2.68, 7.99, 13.45]) {
      block(47.69, y - 0.14, v * d, 0.37, 3.04, 0.36, iron)
      block(47.69, y - 0.153, v * d, 0.61, 0.28, 0.61, cream)
      block(47.69, y + 2.76, v * d, 0.45, 0.15, 0.45, iron)
      post(...pt(47.69, y + 2.94, v * d), 0.155, 0.16, gold, 10, 0.081)
      stroke((t) => pt(47.473, y + 0.18 + t * 2.52, v * d + 0.119 * sin(6 * pi * t)), 31, 0.027, gold)
    }
    // Folded gate and a pier carrying the stone animal groups.
    for (let j = 0; j < 14; j++) block(47.7 + j * 0.201, y, 2.68 * d, 0.042, 2.54, 0.041, iron)
    for (let h of [0.21, 2.46]) block(49.01, y + h, 2.68 * d, 2.68, 0.092, 0.066, iron)
    const v = d * 15.56
    for (let [h, w, z, col] of [
      [-0.36, 4.05, 0.59, stone],
      [0.22, 3.91, 1.17, cream],
      [1.38, 4.28, 0.231, dark],
      [1.6, 4.06, 0.24, stone],
    ])
      block(48.89, y + h, v, 3.98, z, w, col, 250)
    const e = (x, h, u, w, k, l) => egg(pt, 48.9 + x, y + h, v + d * u, w, k, l, stone)
    e(0, 2.19, 0, 1.32, 0.49, 1.71)
    e(-0.17, 2.82, 0.42, 0.65, 0.763, 1.11)
    e(-0.41, 3.49, -0.43, 0.645, 0.694, 0.656)
    e(-0.674, 3.424, -0.77, 0.437, 0.26, 0.38)
    e(0.337, 3.8, 0.31, 0.38, 0.643, 0.353)
    e(0.293, 4.431, 0.2, 0.301, 0.372, 0.307)
    for (let j of [-1, 1]) {
      beam(pt(49.25, y + 4, v + 0.21 * d), pt(48.65 + j * 0.44, y + 3.65, v - 0.61 * d), 0.127, stone, 7)
      stroke((t) => pt(48.88 + j * 0.372, y + 3.14 - t * 1.09, v - (0.29 + t * 1.09) * d), 7, 0.152, stone)
    }
    stroke(
      (t) => pt(49.14 + sin(5 * t) * 0.5, y + 2.734 + t * 0.71, v + d * (1.04 + t * 0.72)),
      11,
      0.065,
      stone,
    )
    if (d === 1)
      for (let j = 0; j < 3; j++) {
        block(45.99 + j * 0.441, 51.41 + j * 0.099, 0, 0.45, 0.21, 26.94, cream)
      }
  }
}
function balustrade(a, b, u, v, h, k) {
  const n = Math.max(1, Math.round(Math.hypot(a - b, u - v) / 0.588))
  const q = (t, z) => pt(a + (b - a) * t, h + (k - h) * t + z, u + (v - u) * t)
  for (let j = 0; j < n; j++) {
    const p = j / n,
      r = (j + 1) / n
    for (let [height, w] of [
      [0.148, 0.153],
      [0.982, 0.144],
    ])
      beam(q(p, height), q(r, height), w, cream, 4)
    if (j % 7 === 0) {
      const loc = q(p, 0.064)
      frame(loc[0], loc[2], angle).box(0, loc[1], 0, 0.59, 1.126, 0.57, stone, 250)
      frame(loc[0], loc[2], angle).box(0, loc[1] + 1.038, 0, 0.69, 0.15, 0.655, cream)
    } else
      lathe(
        ...q(p, 0.16),
        [
          [0.161, 0],
          [0.161, 0.145],
          [0.081, 0.204],
          [0.139, 0.341],
          [0.087, 0.43],
          [0.076, 0.673],
          [0.14, 0.706],
          [0.16, 0.86],
        ],
        cream,
        6,
      )
  }
}
function esplanade() {
  for (let [a, b, y, z] of [
    [47, 49, 51.795, 51.795],
    [49, 59, terrace(49), terrace(59)],
    [59, 210, terrace(59), terrace(210)],
    [210, 214, terrace(210), terrace(214)],
    [214, 222, terrace(214), 53.612],
    [223.6, 242, 54.215, 54.215],
    [242, 270, 54.215, 54.215],
  ]) {
    const w = sideWidth(a),
      r = sideWidth(b)
    for (let d of [-1, 1]) {
      const e = a === 242 ? 21.37 : 0
      quad(pt(a, y, d * e), pt(b, z, d * e), pt(b, z, d * r), pt(a, y, d * w), gravel, 251)
      quad(pt(a, 47.5, d * w), pt(b, 47.5, d * r), pt(b, z, d * r), pt(a, y, d * w), stone, 250)
      balustrade(a, b, d * w, d * r, y, z)
      if (a === 242)
        quad(pt(b, 48.1, d * e), pt(b, 48.1, d * r), pt(b, z, d * r), pt(b, z, d * e), stone, 250)
      if (a < 214) {
        const p = (s, y, v) => pt(s, y + 0.014, d * v)
        for (let off of [10.73, 11.22, 32.19, 52.44])
          quad(p(a, y, off), p(b, z, off), p(b, z, off + 0.192), p(a, y, off + 0.192), 0xc0ad8d)
      }
    }
  }
  for (let j = 0; j < 4; j++)
    block(222.24 + 0.46 * j, 53.28, 0, 0.485, 0.479 + 0.151 * j, 105.42, j % 2 ? stone : cream, 250)
  for (let d of [-1, 1]) {
    // Side staircases leading to the tree-lined lower promenades.
    for (let i = 0; i < 33; i++) {
      const s = 270.12 + i * 0.46
      block(s, 48.16, d * 37.32, 0.48, 5.894 - i * 0.17, 22.8, i % 3 ? stone : cream, 250)
    }
    for (let v of [25.89, 37.32, 48.75]) balustrade(270, 285.1, d * v, d * v, 54.23, 48.63)
    balustrade(47.7, 47.7, 17.68 * d, 51.39 * d, 51.99, 52.17)
    block(47.67, 47.31, 34.43 * d, 1.17, 4.55, 34, stone, 250)
    for (let j = 0; j < 19; j++) {
      const s = 50 + j * 9.39
      if (j % 2 === 0) lamp(s, d * 10.74, terrace(s) + 0.027, 0.927)
      if (s < 60 || s > 204 || Math.abs(s - 135) < 9) continue
      const y = terrace(s) + 0.035
      for (let v of [11.72, 31.61]) {
        for (let r of [-1, 1]) block(s + r * 0.926, y, d * v, 0.26, 0.49, 0.62, stone)
        for (let k = 0; k < 4; k++)
          block(s, y + 0.45, d * (v - 0.25 + k * 0.165), 2.68, 0.101, 0.145, 0x785540)
        for (let r of [-1, 1]) block(s + r * 0.984, y + 0.363, d * (v + 0.26), 0.066, 0.558, 0.094, iron)
        for (let h of [0.662, 0.835]) block(s, y + h, d * (v + 0.28), 2.68, 0.138, 0.066, 0x886448)
      }
    }
    for (let s of [94.15, 172.35]) {
      const p = (u, v, h) => pt(s + u, terrace(s + u) + h, d * (23.01 + v))
      for (let a of [-1, 1]) {
        quad(
          p(3 * a, -3, 0.064),
          p(22 * a, -3, 0.064),
          p(22 * a, 3, 0.064),
          p(3 * a, 3, 0.064),
          0x948061,
          253,
        )
        for (let v of [-2.43, 2.43]) {
          for (let i = 0; i < 20; i++) {
            const u = (3 + i) * a
            block(s + u, terrace(s + u), d * (23.01 + v), 1.03, 0.83, 0.962, 0x61773d)
            for (let l = 0; l < 3; l++)
              post(
                ...p(u + 0.26 * l, 0.27 * sin(l * 11 + u) + v, 0.75),
                0.125,
                0.142 + noise(u + l) * 0.147,
                [0xedc783, 0xd48d4b, 0xc57868][l],
                6,
              )
          }
        }
      }
    }
    // Retain the axial cross paths between the four parterres.
    for (let x of [135.92, 193.11])
      for (let i of [-1, 1])
        block(x + 4.61 * i, terrace(x + 4.61 * i) + 0.023, 23 * d, 0.24, 0.091, 19, stone)
    for (let i = 0; i < 27; i++) {
      let s = 53 + 154 * noise(i + d * 100),
        v = d * (1 + noise(12 * i) * 8.35)
      person(...xy(s, v), terrace(s) + 0.011)
    }
    for (let j = 0; j < 14; j++) {
      let s = 63 + j * 10.68
      if (Math.abs(s - 135) > 8) {
        for (let k = -2; k <= 2; k++)
          block(s, terrace(s) + 0.42, d * (34 + k * 0.106), 2.525, 0.086, 0.092, 0x7b6243)
        for (let i of [-1, 1]) {
          block(s + i * 0.84, terrace(s), d * 34, 0.076, 0.44, 0.49, iron)
          block(s + i * 0.84, terrace(s) + 0.416, d * 33.74, 0.079, 0.644, 0.069, iron)
        }
        for (let h of [0.715, 0.91]) block(s, terrace(s) + h, d * 33.77, 2.49, 0.137, 0.062, 0x655136)
      }
      person(...xy(s, d * (39.7 + noise(s + d) * 2.41)), terrace(s) + 0.01)
    }
    for (let s of [228, 237, 249, 261]) lamp(s, d * 47.21, 54.21, 1.02)
  }
  for (let i = -6; i <= 6; i++)
    for (let j = 0; j < 4; j++)
      block(
        211.93 + j * 2.68,
        terrace(211.93 + j * 2.68) + 0.021,
        2.655 * i,
        2.59,
        0.042,
        2.57,
        (i + j) % 2 ? 0xcfb899 : 0xdcceb4,
        250,
      )
  for (let i = 0; i < 17; i++) {
    const u = 226 + noise(i) * 14,
      v = 82 * noise(i * 0.152) - 41
    person(...xy(u, v), 54.226)
  }
}
export function planeTree(x, z) {
  if (x > -525 || x < -775 || z < -392 || z > -238) return false
  const [s, v] = sv(x, z),
    a = Math.abs(v)
  if (s < 60 || s > 210 || a < 14 || a > 51 || (s > 79 && s < 195 && a < 32)) return false
  const y = terrace(s),
    k = noise(s + v)
  let p = (u, h, w) => pt(s + u, y + h, v + w)
  lathe(
    ...p(0, -0.1, 0),
    [
      [0.52, 0],
      [0.36, 0.48, 0xab976f, 255],
      [0.316, 2.24, 0xa89778, 255],
      [0.26, 3.42, 0xa29175, 255],
    ],
    0x94876a,
    9,
  )
  for (let j = 0; j < 5; j++) {
    const t = j * 1.256 + s
    const mid = p(0.914 * cos(t), 4.64 + 0.312 * sin(t), 0.914 * sin(t))
    beam(p(0, 2.49 + j * 0.18, 0), mid, 0.186, 0x7a705b)
    for (let d of [-1, 1])
      beam(mid, p(2.56 * cos(t + 0.44 * d), 6.37, 2.56 * sin(t + 0.44 * d)), 0.108, 0x675844)
  }
  const pow = (t) => Math.sign(t) * Math.pow(Math.abs(t), 0.43)
  const c = tint(0x4c652e, 0.853 + 0.198 * k)
  const point = (j, l) => {
    const t = (j * tau) / 18
    const [r, h] = [
      [0.01, 5.83],
      [3.4, 5.32],
      [4.56, 5.87],
      [4.86, 8.7],
      [4.872, 12.23],
      [4.42, 13.92],
      [3.73, 14.31],
      [0.01, 14.41],
    ][l]
    const u = (r + 0.342 * noise((j % 18) + l * 18 + s)) * pow(cos(t)),
      w = (r + 0.389 * noise((j % 18) + v + l)) * pow(sin(t))
    return p(u, h + 0.33 * noise(s + (j % 18) + l) + 0.135 * k, w)
  }
  for (let j = 0; j < 18; j++)
    for (let l = 0; l < 7; l++)
      quad(point(j, l), point(j + 1, l), point(j + 1, l + 1), point(j, l + 1), c, 254)
  // Fringes and secondary branches break up the trimmed volumes.
  // Use small parts of the plane-tree texture, with the bare branch below.
  tier(1)
  for (let j = 0; j < 20; j++) {
    const t = (j * tau) / 20 + s
    const r = 4.41 + 0.582 * noise(j * 4 + s),
      a = pow(cos(t)),
      b = pow(sin(t))
    const x = a * r,
      z = b * r,
      h = 4.15 + 1.21 * noise(s + j)
    const dx = -sin(t) * 1.83,
      dz = cos(t) * 1.83
    const leaf = (l, k) => p(x + l * dx + a * k * 0.287, h + 4.23 * k, z + l * dz + b * k * 0.287)
    quad(leaf(-1, 0), leaf(1, 0), leaf(1, 1), leaf(-1, 1), 0xabb89b, 3, 0.545, 0.617, 0.946, 0.981)
    const top = (l, k) =>
      p(
        x * 0.932 + l * dx + a * k * 0.517,
        11.274 + 3.586 * k + 0.41 * noise(s * j),
        z * 0.932 + l * dz + b * k * 0.517,
      )
    quad(top(-1, 0), top(1, 0), top(1, 1), top(-1, 1), 0xc4c9aa, 3, 0.547, 0.686, 0.963, 0.997)
    if (j % 2 === 0) {
      const tip = p(x * 0.69, 4.92 + 0.7 * noise(v + j), z * 0.69)
      const mid = p(x * 0.327, 3.749 + 0.5 * noise(v - j), z * 0.327)
      beam(p(0, 2.4 + noise(s * j), 0), mid, 0.098, 0x826e55, 6)
      beam(mid, tip, 0.073, 0x786749, 6)
      beam(tip, p(x * 0.87, 6.16, z * 0.93), 0.041, 0x6f6149, 5)
    }
  }
  tier(0)
  return true
}
export function peyrou() {
  vialleton()
  esplanade()
  gate()
  king()
  waterGarden()
}
