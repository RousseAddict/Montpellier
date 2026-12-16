import { milhau } from './milhau.mjs'
import { frame, g, quad, tri, pi, sin, cos, beam, post, lathe, tier } from './mesh.mjs'
import { glass } from './heritage.mjs'
import { lantern, cafe, bench } from './squares.mjs'
import { letters } from './signs.mjs'
import { person } from './landmarks.mjs'

const cream = 0xf2ecdd,
  limestone = 0xdfd8c8,
  stone = 0xc8bdac,
  steel = 0x596061,
  iron = 0x393d42
const es = frame(129.22, -146, 0.151)
function rail(f, l, r, y, z, h = 1.02) {
  const n = Math.ceil((r - l) / 1.62)
  for (let j = 0; j <= n; j++) {
    const u = l + ((r - l) * j) / n
    f.box(u, y - 0.12, z, 0.069, h + 0.12, 0.084, steel)
  }
  for (let dy of [0.11, 0.43, h]) f.box((l + r) / 2, y + dy, z, r - l, 0.069, 0.081, steel)
}
function planting(f, u, v, w, d = 0.86) {
  const b = f.box,
    y = g(...f.p(u, v))
  b(u, y - 0.21, v, w, 0.71, d, 0xaaa193)
  b(u, y + 0.47, v, w + 0.12, 0.104, d + 0.09, limestone)
  b(u, y + 0.58, v, w - 0.17, 0.05, d - 0.09, 0x5e4c3e)
  for (let i = 0; i < w * 3; i++) {
    const x = u + (i / w / 3 - 0.46) * (w - 0.18),
      z = v + 0.23 * sin(i * 2.43)
    const height = 0.21 + 0.214 * (1 + sin(13 * x))
    lathe(
      ...f.point(x, y + 0.59, z),
      [
        [0.125, 0],
        [0.273, height * 0.56],
        [0.199, height],
        [0.015, height + 0.164],
      ],
      i % 3 ? 0x617d3c : 0x475a39,
      6,
    )
    if (!(i % 4))
      post(...f.point(x, y + 0.67 + height, z), 0.097, 0.136, i % 8 ? 0xe3cbaa : 0xc09892, 6, 0.025)
  }
}
export function bosc() {
  const f = frame(186.64, -264.51, 0.151),
    b = f.box,
    p = f.point
  const y = 37.64
  b(0, 36.45, 0, 12.68, 1.82, 12.62, limestone)
  b(0, y + 0.57, 0, 13.22, 0.214, 13.16, cream)
  for (let j = 0; j < 4; j++) {
    const leg = frame(...f.p(0, 0), 0.151 + (pi * j) / 2)
    leg.box(0, 37.11, 6.56, 5.48, 1.11, 0.51, stone)
    for (let k = 0; k < 8; k++) leg.box(0, 36.43, 6.71 + 0.28 * k, 4.24, 1.89 - 0.166 * k, 0.31, cream)
    rail(leg, -6.26, -2.34, 38.42, 6.26, 0.83)
    rail(leg, 2.34, 6.26, 38.42, 6.26, 0.83)
    for (let h of [38.42, 45.33, 45.67]) leg.box(5.53, h, 5.54, 0.71, 0.27, 0.72, limestone)
    leg.box(5.53, 38.42, 5.54, 0.53, 7.55, 0.53, cream)
    for (let k = -2; k <= 2; k++) leg.box(5.53 + k * 0.091, 38.67, 5.824, 0.046, 6.69, 0.045, stone)
  }
  lathe(
    ...p(0, 43.71, 0),
    [
      [5.39, 0.51],
      [5.41, 0],
      [5.76, 0],
      [5.76, 0.51],
      [5.39, 0.51],
    ],
    cream,
    52,
  )
  for (let i = 0; i < 8; i++)
    post(...p(5.61 * cos((i * pi) / 4), 44.21, 5.61 * sin((i * pi) / 4)), 0.051, 1.48, steel)
  b(0, 45.69, 0, 14.08, 0.49, 13.95, cream)
  b(0, 46.18, 0, 14.16, 0.296, 14.04, 0xc4c1b7)
  b(0, 46.476, 0, 13.81, 0.067, 13.74, 0xaaa9a3)
  const basin = frame(...f.p(-6.47, 6.28), 0.151 + pi / 4)
  basin.box(0, 36.43, 1.97, 4.9, 0.83, 1.94, stone)
  basin.box(0, 37.26, 1.97, 4.71, 0.09, 1.81, 0x759ca2)
  basin.box(0, 37.04, 0.99, 4.67, 1.03, 0.21, cream)
  for (let k = -3; k <= 3; k++)
    beam(basin.point(k * 0.55, 37.83, 1.11), basin.point(k * 0.55, 37.34, 1.38), 0.044, 0xbcdded)
}
function pavilion(x, z, a) {
  const f = frame(x, z, a),
    p = f.point,
    b = f.box,
    y = g(x, z)
  b(0, y - 0.25, 0, 6.37, 3.51, 3.94, 0xb3b1a6)
  b(0, y + 0.61, 2.02, 5.03, 2.5, 0.25, 0x343634)
  glass(f, 0, y + 0.74, 2.16, 4.96, 2.26, 4, 1, 0x73583d)
  b(0, y + 0.92, 2.31, 5.17, 0.16, 0.71, 0xc7b396)
  for (let s of [-1, 1]) {
    for (let j = 0; j < 34; j++) b(s * 2.98, y + 0.11 * j, 2.09, 0.63, 0.054, 0.27, 0x787b75)
    quad(
      p(0, y + 4.69, -2.29),
      p(s * 3.37, y + 3.53, -2.29),
      p(s * 3.37, y + 3.53, 2.61),
      p(0, y + 4.69, 2.61),
      0xd4d4ca,
    )
    for (let t of [-2.29, 2.61])
      tri(p(0, y + 4.69, t), p(3.37 * s, y + 3.53, t), p(0, y + 3.53, t), 0xc6c6b9)
    b(2.66 * s, y, 2.51, 0.093, 3.55, 0.118, limestone)
  }
  for (let j = 0; j <= 11; j++) b(0, y + 3.39 + j * 0.1, 2.66, 6.61 - j * 0.52, 0.071, 0.14, 0x999c94)
  b(0, y + 2.98, 2.33, 5.16, 0.453, 0.62, cream)
  letters(f, 0, y + 3, 2.66, 3.54, 0.428, z > -222 ? 37 : 25, iron)
  for (let i = 0; i < 6; i++) planting(f, i * 0.78 - 1.93, 2.95, 0.67, 0.5)
}
function promenade() {
  for (let s of [-1, 1]) {
    for (let j = 0; j < 17; j++) {
      const v = -15.67 - j * 16.06
      if (j % 2 === 0) lantern(...es.p(7.55 * s, v), 4.91)
      bench(...es.p(8.02 * s, v - 4.29), 0.151 + pi / 2, 2.75)
      if (j % 3 === 0) bench(...es.p(14.49 * s, v + 1.86), 0.151 + pi / 2)
      for (let i = -4; i <= 4; i++) {
        const x = s * (10.79 + 0.62 * sin(i * 2.156)),
          z = v + 0.568 * i
        const xy = es.p(x, z)
        lathe(
          xy[0],
          g(...xy) - 0.11,
          xy[1],
          [
            [0.32, 0],
            [0.46, 0.34],
            [0.28, 0.453 + 0.165 * sin(i + v)],
            [0.08, 0.63 + 0.21 * sin(3 * i)],
          ],
          i % 2 ? 0x768849 : 0x506435,
          7,
        )
      }
    }
  }
  for (let [u, v] of [
    [-22.65, -49],
    [-22.68, -64],
    [-22.69, -85],
    [-22.91, -111],
    [-22.9, -144],
    [-22.4, -173],
    [-23.77, -195],
  ]) {
    pavilion(...es.p(u, v), 0.151 - pi / 2)
    if (v < -83) cafe(...es.p(u + 4.22, v + 6.23), 0.151, 2, 2, 0xe9dec6, 3.12)
  }
  for (let i = 0; i < 5; i++) {
    bench(...es.p(-7.54, -305 - i * 13.48), 0.151 + pi / 2, 4.36)
    lantern(...es.p(-9.18, -310 - i * 13.48))
  }
  tier(2)
  for (let i = 0; i < 128; i++) {
    const v = -6 - i * 2.793,
      u = (i % 2 ? 1 : -1) * (1.71 + 4.36 * (0.5 + 0.5 * sin(i * 23.139)))
    person(...es.p(u, v))
    if (i % 3 === 0) person(...es.p(u + 0.78, v + 0.31))
  }
  tier(0)
}
export function walks() {
  promenade()
  milhau()
}
