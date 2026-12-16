import { g, post, lathe, beam, frame, quad, tier, sin, cos } from './mesh.mjs'
import { ivory, buff, both, iron, elevation } from './dressed-stone.mjs'
import { scroll } from './vialleton.mjs'
import { xy } from './peyrou-levels.mjs'
import { bench, cafe, lantern } from './squares.mjs'

// Crown centres read from the orthophoto, height above the garden from
// LiDAR surface samples. No municipal street trees are recorded on these lots.
export const courtyardTrees = [
  [-481, -466, 13.7],
  [-476, -466, 16.1],
  [-480, -458, 11.78],
  [-475, -454, 15.5],
  [-483, -452, 8.84],
  [-487, -466, 5.3],
  [-466, -465, 7.92],
  [-462, -467, 6.53],
  [-456, -456, 19.56],
  [-451, -458, 17.86],
  [-458, -450, 14.3],
  [-467, -450, 13.61],
  [-463, -443, 9.44],
  [-470, -446, 8.25],
  [-482, -447, 5.84],
  [-455, -439, 10.95],
  [-450, -443, 13.46],
  [-444, -446, 16.2],
  [-441, -458, 6.3],
  [-443, -454, 5.3],
  [-433, -448, 4.11],
  [-428, -450, 5.2],
  [-420, -453, 8.5],
  [-417, -460, 5.2],
  [-418, -445, 5.7],
  [-425, -442, 12.53],
  [-430, -441, 10.36],
  [-447, -437, 7.15],
  [-434, -432, 7.24],
  [-424, -427, 6.135],
  [-419, -431, 8.23],
  [-415, -430, 10.6],
  [-421, -424, 8.792],
  [-424, -438, 9.58],
  [-433, -445, 8.36],
  [-439, -439, 9.61],
  [-436, -435, 9.478],
  [-447, -431, 8.689],
  [-441, -437, 7.633],
  [-428, -431, 8.978],
  [-452, -437, 10.261],
  [-438, -426, 5.76],
  [-444, -430, 5.27],
  [-459, -435, 9.41],
  [-143.12, 178.3, 6.176],
  [-139.36, 183.2, 8.922],
  [-150.37, 190.016, 6.115],
  [-127.785, 209.059, 4.98],
  [-156.176, 208.36, 5.027],
]
function hedge(x, z, h, y = g(x, z), seed = x + z) {
  const w = h * 0.636
  lathe(
    x,
    y - 0.121,
    z,
    [
      [w * 0.32, 0],
      [w * 0.743, h * 0.393, 0x63723f, 254],
      [w * 0.67, h * 0.892, 0x4d6638, 254],
      [0, h * 1.043, 0x738645, 254],
    ],
    0x495830,
    7,
    seed,
  )
  for (let i = 0; i < 3; i++) {
    const a = seed + i * 2.21
    post(
      x + 0.317 * w * cos(a),
      y + 0.841 * h,
      z + 0.319 * w * sin(a),
      0.047,
      0.107,
      seed % 3 > 1 ? 0xbd6b66 : 0xd7c78e,
      5,
    )
  }
}
function retaining(a, c, h, plants = true) {
  const f = elevation(a, c),
    n = Math.ceil(f.w / 0.83)
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) / n - 0.5) * f.w
    const y = f.grade(x, 0),
      l = f.w / n
    f.box(x, y - 1.395, 0, l + 0.013, 1.395 + h, 0.431, 0xbbaa8d, 250)
    f.box(x, y + h, 0, l + 0.01, 0.113, 0.562, buff, 250)
    if (plants) {
      const [u, v] = f.p(x, 0.568)
      hedge(u, v, 0.736 + 0.16 * sin(x * 4.3))
    }
  }
}
function gardens(person) {
  const f = frame(-474, -443, 0.694)
  f.box(0, 44.152, 0, 14.83, 1.638, 8.541, 0xb89c7b, 250)
  for (let i = 0; i < 18; i++)
    for (let j = 0; j < 10; j++)
      f.box(
        (i - 8.5) * 0.819,
        45.789,
        (j - 4.5) * 0.843,
        0.807,
        0.043,
        0.83,
        (i + 3 * j) % 5 === 1 ? 0xd4bc9e : 0xe0c8a6,
      )
  for (let j = 0; j < 2; j++)
    for (let i = 0; i < 4; i++) {
      let [x, z] = f.p((i - 1.5) * 3.33, (j - 0.5) * 3.39)
      cafe(x, z, 0.694, 1, 1, 0xf4e9d1, 3.199)
    }
  for (let s of both) {
    f.box(s * 7.33, 45.792, 0, 0.256, 0.668, 8.49, buff, 250)
    for (let i = -4; i <= 4; i++) hedge(...f.p(s * 7.306, i * 0.872), 0.777, 46.42)
  }
  for (let i = -14; i <= 14; i++) {
    const u = i * 0.51
    if (u > 4.18) continue
    f.box(u, 45.786, -4.098, 0.101, 0.85, 0.102, iron)
    f.box(u, 46.579, -4.098, 0.52, 0.094, 0.104, iron)
  }
  for (let i = 0; i < 10; i++)
    f.box(5.728, 43.917, -4.383 - i * 0.304, 2.39, 1.916 - 0.163 * i, 0.331, ivory, 250)
  for (let [u, v] of [
    [-3.342, -0.269],
    [0.23, 0.765],
    [6.7, 1.66],
  ])
    person(...f.p(u, v), 45.852, true)
  for (let [a, c, h] of [
    [[-489, -472], [-459, -465], 0.51],
    [[-458, -466], [-439, -460], 0.484],
    [[-461, -449], [-424, -438], 0.636],
    [[-425, -438], [-413, -435], 0.707],
    [[-458, -440], [-420, -428], 0.517],
    [[-487, -452], [-479, -464], 0.638],
    [[-448, -461], [-457, -434], 0.425],
    [[-427, -449], [-419, -446], 0.38],
    [[-412, -440], [-417, -421], 0.588],
  ])
    retaining(a, c, h)
  for (let [x, z, a] of [
    [-452, -445, 0.38],
    [-430, -438, 0.38],
    [-468, -457, 0.99],
    [-438, -430, 0.3],
  ])
    bench(x, z, a)
  // The long red-roofed wing has a narrow glazed lantern over its ridge.
  const r = frame(-469.64, -478.543, 0.232)
  r.box(0, 53.696, 0, 9.66, 1.132, 1.93, 0x747774)
  for (let s of both) {
    const q = (i, j) => r.point(i, j ? 55.221 : 54.829, j ? 0 : s * 1.042)
    quad(q(-4.875, 0), q(4.875, 0), q(4.875, 1), q(-4.875, 1), 0x65848d)
    for (let i = -6; i <= 6; i++) beam(q(i * 0.807, 0), q(i * 0.807, 1), 0.049, 0xa2a7a4)
  }
}
function foch(person) {
  // Interrupt the low limestone median at side streets and pedestrian crossings.
  for (const [a, b] of [
    [95, 113],
    [121, 145],
    [157, 189],
    [199, 208],
    [225, 242],
    [250, 268],
  ]) {
    for (let i = a; i < b; i++) {
      const t = Math.min(1, (i + 0.5 - 72) / 43)
      const [x, z] = xy(-i - 0.5, -0.373 * t * t * (3 - 2 * t))
      const f = frame(x, z, 0.093)
      const y = g(x, z)
      const h = i === a || i === b - 1 ? 0.066 : 0.112
      f.box(0, y - 0.069, 0, 0.995, h + 0.05, 0.364, 0xb09c7f)
      f.box(0, y + h - 0.022, 0, 0.987, 0.028, 0.351, ivory)
    }
  }
  for (let i of [94, 110, 147, 153, 173, 190, 213.9, 222.8, 246, 267, 274])
    for (let side of both) {
      const [x, z] = xy(-i, side * 3.533 - 0.373)
      lathe(
        x,
        g(x, z),
        z,
        [
          [0.184, -0.092],
          [0.174, 0.462],
          [0.137, 0.548],
          [0.092, 0.58],
          [0, 0.59],
        ],
        ivory,
        10,
      )
    }
  for (let side of both) {
    const offset = side * 3.907 - 0.36
    for (let i of side > 0
      ? [99, 114, 138, 165, 187, 202, 225, 248, 267]
      : [86, 107, 130, 156, 180, 199, 218, 237, 261, 283]) {
      const [x, z] = xy(-i, offset)
      scroll(-i, side, g(x, z) - 0.11)
    }
    const lengths =
      side > 0
        ? [
            [101, 104],
            [114, 146],
            [168, 177],
            [205, 221],
            [225, 236],
            [250, 265],
          ]
        : [
            [98, 108],
            [116, 142],
            [151, 164],
            [175, 184],
            [193, 210],
            [219, 241],
            [253, 266],
          ]
    for (let [start, end] of lengths) {
      for (let i = start; i < end; i++) {
        const [x, z] = xy(-i, offset)
        const f = frame(x, z, 0.093),
          y = g(x, z)
        f.box(0, y - 0.11, 0, 1.013, 0.159, 1.178, 0x76674b)
        for (let j of both) f.box(0, y - 0.072, 0.621 * j, 1.017, 0.193, 0.105, buff)
        for (let j = 0; j < 3; j++) {
          const [a, b] = f.p((j - 1) * 0.327, 0.283 * sin(i * 21 + j * 4))
          hedge(a, b, 0.452 + 0.157 * cos(2.41 * i + j), y + 0.037)
        }
      }
    }
    for (let i = 81; i < 296; i += 8.43) {
      const [x, z] = xy(-i, side * 5.281 - 0.274 + 0.317 * sin(i))
      person(x, z, g(x, z) + 0.019, true)
    }
    for (let i of [99, 112, 146, 155, 169, 182, 193, 209, 216, 244, 248, 269, 276, 285]) {
      const [x, z] = xy(-i, side * 3.431 - 0.344)
      const y = g(x, z)
      post(x, y - 0.143, z, 0.082, 0.963, iron, 7)
      post(x, y + 0.794, z, 0.091, 0.083, ivory, 7)
    }
  }
}
function innerSquare(person) {
  const a = frame(-146.23, 210, -0.235)
  for (let j = 0; j < 6; j++)
    a.box(-6.121, 27.651, -5.343 - j * 0.286, 2.567, 1.402 - 0.166 * j, 0.314, buff, 250)
  lantern(-150.62, 199.66, 4.63)
  for (let [x, z] of [
    [-144.01, 176.44],
    [-154.33, 189.89],
    [-131.24, 179.61],
  ])
    lantern(x, z, 4.16)
  for (let [x, z] of [
    [-152.56, 194.19],
    [-137.7, 186.93],
    [-150.94, 189.86],
  ])
    bench(x, z, -0.983)
  for (let [a, b] of [
    [
      [-164.72, 206.37],
      [-153.696, 211.29],
    ],
    [
      [-135.36, 209.945],
      [-129.114, 211.472],
    ],
    [
      [-162.37, 201.13],
      [-156.66, 192.232],
    ],
  ])
    retaining(a, b, 0.411)
  for (let [x, z] of [
    [-142, 180],
    [-138, 179],
    [-142, 190],
    [-149.43, 195],
    [-145, 202],
    [-152, 216],
    [-146, 218],
    [-149, 218],
    [-155, 189],
    [-142, 187],
    [-151.4, 193.9],
  ])
    person(x, z, undefined, true)
}
export function oldGardens(person) {
  tier(1)
  gardens(person)
  foch(person)
  innerSquare(person)
  tier(0)
}
