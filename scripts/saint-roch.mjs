// Gare Montpellier Saint-Roch. The local survey is given in metres NGF.
// Unlike the CityGML envelope, this structure is open at both platform ends.
import { frame, pi, quad, tri, beam, post, lathe, tier, g, tint } from './mesh.mjs'
import { letters } from './signs.mjs'
import { rochAngle, railBed } from './saint-roch-grade.mjs'

const f = frame(122, 387, rochAngle),
  p = f.point,
  b = f.box
const facing = (u, v, angle) => frame(...f.p(u, v), angle + rochAngle)
const front = facing(0, 0, pi)
const ivory = 0xf0e9d9,
  white = 0xf3f5f2,
  metal = 0xa8adae,
  dark = 0x394147,
  steel = 0x727c80
const stone = 0xdbc8ac,
  bronze = 0x65564c,
  tan = 0xc4ac8c,
  glass = 0x395267,
  blue = 0x164172
const sides = [-1, 1]
const mid = (a, b) => (a + b) / 2
const mix = (a, b, t) => a + (b - a) * t
const level = (u, v) => g(...f.p(u, v))
function rod(a, d, r = 0.04, col = metal, n = 5) {
  beam(p(...a), p(...d), r, col, n)
}
function column(u, v, y, h, r, col, n = 9) {
  post(...p(u, y, v), r, h, col, n)
}
function slab(l, r, a, d, y, t, color, mat = 0) {
  b(mid(l, r), y - t, mid(a, d), r - l, t, d - a, color, mat)
}
function top(l, r, a, d, y, color, m = 0, h = y) {
  quad(p(l, y, a), p(r, h, a), p(r, h, d), p(l, y, d), color, m)
}
function tile(l, r, a, d, y, h = y, c = 0xcfc8bc) {
  const x = -10 - (r - l) / 1.22
  quad(p(l, y, a), p(r, h, a), p(r, h, d), p(l, y, d), c, 9, -10, -1, x, -1 - (d - a) / 0.78)
}
function glazing(F, l, r, v, y, h, color = glass, step = 1.48, rows = 2) {
  const count = Math.ceil((r - l) / step)
  quad(
    F.point(l, y, v),
    F.point(r, y, v),
    F.point(r, y + h, v),
    F.point(l, y + h, v),
    color,
    9,
    4,
    32,
    4 + count,
    32 + rows,
  )
  for (let i = 0; i <= count; i++) F.box(mix(l, r, i / count), y, v, 0.074, h, 0.116, steel)
  for (let j = 0; j <= rows; j++) F.box(mid(l, r), y + (j * h) / rows - 0.04, v, r - l, 0.08, 0.106, dark)
}
function fence(a, d, y, h = 1.16, dy = y, side = metal) {
  const [u, v] = a,
    [w, z] = d,
    n = Math.ceil(Math.hypot(w - u, z - v) / 2.26)
  for (let k = 0; k <= n; k++) {
    const t = k / n
    column(mix(u, w, t), mix(v, z, t), mix(y, dy, t), h, 0.049, side, 5)
  }
  for (let t of [0.1, 0.31, 0.52, 0.73, 0.94, 1])
    rod([u, y + h * t, v], [w, dy + h * t, z], t === 1 ? 0.057 : 0.022, side, 4)
}
function board(F, u, v, y, w, h, label, color = blue) {
  F.box(u, y, v, w, h, 0.14, color)
  letters(F, u, y + h * 0.18, v + 0.083, w * 0.9, h * 0.64, label)
}

// Preserve the section measured at the ridge, haunches and upstands. The
// steelwork spans 60 bays (Briand, 2014), inside the projecting end covers.
const rib = [
  [0, 45.55],
  [0.87, 45.18],
  [1.95, 44.47],
  [2.94, 43.65],
  [3.8, 42.74],
  [4.55, 41.7],
  [5.21, 40.67],
  [5.78, 39.59],
  [6.25, 38.44],
  [6.61, 37.19],
]
const ridge = 31.41
function roofPoint(u, side, i, inset = 0, bulge = 0) {
  const [r, y] = rib[i]
  return [
    u,
    y - inset * (1 - i / 20) + bulge * (1 - i / 11),
    ridge + side * (r - (inset * i) / 13 + (bulge * i) / 10),
  ]
}
function canopy() {
  for (const s of sides) {
    for (let i = 0; i < rib.length - 1; i++) {
      const pt = (u, j, h) => p(...roofPoint(u, s, j, 0, h))
      for (let k = -1; k <= 60; k++) {
        const l = -147.2 + 3.2 * k
        // End bays project 1.4 m beyond the first and last truss.
        const start = k < 0 ? -148.66 : l,
          end = k === 60 ? 46.2 : l + 3.2
        for (let t = 0; t < 2; t++) {
          const x = mix(start, end, t * 0.5),
            a = mix(start, end, (t + 1) * 0.5)
          const h = t ? 0.094 : 0,
            h2 = t ? 0 : 0.094
          const uv = -((k % 30) + 10 + t * 0.5)
          quad(
            pt(x, i, h),
            pt(a, i, h2),
            pt(a, i + 1, h2),
            pt(x, i + 1, h),
            s < 0 ? 0xacb8bc : 0xcfd5dc,
            9,
            uv - 10,
            i * 1.17,
            uv - 10.5,
            (i + 1) * 1.17,
          )
        }
      }
    }
    b(-51.2, 36.98, ridge + s * 6.56, 194.9, 0.35, 0.48, ivory)
    for (const j of [2, 5, 8]) {
      rod(roofPoint(-148.64, s, j, 0.12), roofPoint(46.2, s, j, 0.12), 0.064, white)
    }
    for (let k = 0; k <= 60; k++) {
      const u = -147.2 + k * 3.2
      for (let i = 0; i < 9; i++) {
        const [x, y, v] = roofPoint(u, s, i),
          [a, h, z] = roofPoint(u, s, i + 1)
        const pt = (u, y, v, o) => p(u + o, y + 0.039, v)
        quad(pt(x, y, v, -0.07), pt(x, y, v, 0.07), pt(a, h, z, 0.07), pt(a, h, z, -0.07), white)
      }
      tier(1)
      for (let i = 0; i < 9; i += 3) {
        const point = (j, inner) => roofPoint(u, s, j, inner ? 0.9 : 0.112)
        rod(point(i, true), point(i + 3, true), 0.079, white, 4)
        rod(point(i, true), point(i, false), 0.049, ivory, 4)
        rod(point(i, true), point(i + 3, false), 0.043, white, 4)
      }
      const heel = [u, 33.25, ridge + s * 6.97]
      rod(heel, roofPoint(u, s, 9, 0.9), 0.103, white, 5)
      rod(heel, roofPoint(u, s, 9, 0.1), 0.072, white, 5)
      if (k % 4 === 0 && k !== 60)
        rod(roofPoint(u, s, 8, 0.35), roofPoint(u + 3.2, s, 4, 0.32), 0.037, white, 4)
      tier(0)
    }
  }
  b(-51.2, 45.51, ridge, 194.94, 0.156, 0.35, ivory)
  // The gables are glazed above the open row of doors.
  for (let side of sides) {
    const u = side === 1 ? 45.93 : -148.42,
      F = facing(u, ridge, (-side * pi) / 2)
    for (let s of sides)
      for (let i = 0; i < 9; i++) {
        let [r, y] = rib[i],
          [a, h] = rib[i + 1]
        quad(
          F.point(s * r, 37.02),
          F.point(s * a, 37.02),
          F.point(s * a, h),
          F.point(s * r, y),
          0x385154,
          9,
          4,
          32,
          5,
          35,
        )

        const edge = (j) => F.point(s * rib[j][0], rib[j][1], 0.24)
        beam(edge(i), edge(i + 1), 0.15, ivory, 6)
      }

    for (let j = -5; j <= 5; j++) {
      let x = j * 1.212 + 0.386,
        q = Math.abs(x)
      const i = rib.findIndex(([v]) => v >= q)
      const [a, t] = rib[i - 1],
        [d, h] = rib[i],
        y = mix(t, h, (q - a) / (d - a))
      F.box(x, 37, 0.092, 0.084, y - 37, 0.129, white)
    }
    for (let s of sides) {
      glazing(F, s < 0 ? -6.655 : 2.981, s < 0 ? -2.981 : 6.655, 0.02, 33.34, 3.65, 0x32404b, 1.25, 2)
      beam(F.point(s * 6.61, 37.214, 0.233), F.point(s * 7.229, 33.317, 0.225), 0.115, white, 6)
      F.box(s * 2.925, 33.294, 0.124, 0.132, 3.72, 0.34, metal)
    }
    F.box(0, 36.897, 0.157, 14.63, 0.198, 0.277, ivory)
    F.box(0, 36.838, 0.143, 14.49, 0.062, 0.333, white, 24)
    board(F, 0, 0.268, 37.175, 6.193, 0.624, 68, 0x61757c)
    board(F, 4.03, 0.257, 37.175, 1.31, 0.624, 70, 0xbc1647)
  }
}

// The large rectangles are open light wells. Keep individual roofs and
// parapets instead of filling the gaps over the station platforms.
function roofUnit(l, r, a, d, index) {
  const y = 37.21
  slab(l, r, a, d, y - 0.17, 0.42, 0xb8b2a6)
  const color = [0x848045, 0x88804f, 0x7b834a, 0x7f8652, 0x797448][index % 5]
  top(l + 0.36, r - 0.36, a + 0.34, d - 0.34, y - 0.144, color, 254)
  for (let v of [a + 0.1, d - 0.1]) b(mid(l, r), y - 0.17, v, r - l, 0.24, 0.21, 0xd6d1c9)
  for (let u of [l + 0.11, r - 0.11]) b(u, y - 0.17, mid(a, d), 0.21, 0.24, d - a, ivory)
  const count = Math.floor((r - l) / 5)
  for (let i = 0; i < count; i++) {
    const u = mix(l, r, (i + 0.5) / count)
    for (let v of [a + 1.8, d - 1.73]) {
      b(u, y - 0.15, v, 0.71, 0.16, 0.71, steel)
      b(u, y, v, 0.69, 0.15, 0.69, white)
    }
  }
  if (r - l > 18) {
    b(mid(l, r), y - 0.14, mid(a, d), 0.18, 0.122, d - a - 0.64, tan)
    b(mid(l, r), y - 0.14, a + 2.75, 1.22, 0.43, 1.31, metal)
    b(mid(l, r), y + 0.27, a + 2.75, 1.07, 0.071, 1.11, ivory)
  }
}
// Stairs in slots through the deck. Leave the lower treads covered and
// maintain headroom over the rest of each flight.
const flights = [
  {
    v: 23.41,
    runs: [
      [-124, 1],
      [-81, -1],
      [-44, 1],
      [33, -1],
    ],
  },
  {
    v: 36.23,
    runs: [
      [-122, 1],
      [-55, 1],
      [-15, -1],
      [29, -1],
    ],
  },
]
const flightLength = 15.98
function landing(l, r, a, d, y) {
  if (r - l < 0.05) return
  slab(l, r, a, d, y, 0.743, 0xb5afa4)
  const n = Math.ceil((r - l) / 52)
  for (let i = 0; i < n; i++) tile(mix(l, r, i / n), mix(l, r, (i + 1) / n), a, d, y + 0.02)
}
function access({ v, runs }, a, d, y) {
  const gap = 0.856
  landing(-148.65, 46.2, a, v - gap, y)
  landing(-148.65, 46.2, v + gap, d, y)
  let edge = -148.65
  for (let [u, dir] of runs) {
    let low = u + dir * 5.298,
      high = u + dir * flightLength
    landing(edge, Math.min(low, high), v - gap, v + gap, y)
    edge = Math.max(low, high)
    for (let side of sides) {
      const q = v + side * gap
      fence([low, q], [high, q], y + 0.013, 1.083, y + 0.013, steel)
      b(mid(low, high), y - 0.087, q, Math.abs(high - low), 0.225, 0.098, metal)
    }
    fence([low, v - gap], [low, v + gap], y + 0.016, 1.077, y + 0.016, steel)
  }
  landing(edge, 46.2, v - gap, v + gap, y)
}
function gallery() {
  const spans = [
    [
      [-148.65, -128.8],
      [-119.25, -116.1],
      [-109.96, -80.3],
      [-71.05, -51],
      [-41.8, -22.1],
      [-12.81, 16.76],
      [26.2, 46.2],
    ],
    [
      [-148.65, -128.46],
      [-119.52, -116.03],
      [-110, -80.22],
      [-70.86, -64.1],
      [-61.07, -51],
      [-38.26, -35.02],
      [-32.01, -17.65],
      [-9.51, 13.75],
      [21.91, 46.2],
    ],
  ]
  for (let s of sides) {
    const west = s < 0,
      a = west ? 13.3 : 40.5,
      d = west ? 22.24 : 53.17
    const corridor = west ? 24.68 : 38.02
    if (west) access(flights[0], d, corridor, 33.334)
    else slab(-148.65, 46.2, corridor, a, 33.35, 0.74, 0xa29d94)
    slab(-148.65, 46.2, west ? d : 37.7, west ? 25.02 : a, 37.13, 0.32, ivory)
    let edge = -148.65,
      index = 0
    for (let [l, r] of spans[west ? 0 : 1]) {
      if (l > edge) {
        fence([edge, a], [edge, d], 33.34)
        fence([l, a], [l, d], 33.34)
        fence([edge, west ? d : a], [l, west ? d : a], 33.34)
      }
      slab(l, r, a, d, 33.35, 0.76, 0x9e998e)
      roofUnit(l, r, a, d, ++index)
      const outside = west ? a : d
      const F = west ? front : f,
        left = west ? -r : l,
        right = west ? -l : r
      glazing(F, left, right, s * outside, 33.31, 3.56, 0x374449, 1.72, 2)
      glazing(
        west ? f : front,
        west ? l : -r,
        west ? r : -l,
        -s * (west ? d : a),
        33.32,
        3.52,
        0x334350,
        2.06,
        2,
      )
      for (let u of [l + 0.13, r - 0.13]) {
        if (u < -148.41 || u > 46.02) continue
        b(u, 33.35, mid(a, d), 0.24, 3.51, d - a, 0xc5bdb1)
      }
      for (let j = l + 0.34; j < r; j += 4.98) {
        column(j, outside + s * 0.086, 33.27, 3.81, 0.106, ivory)
        b(j, 34.51, outside + s * 0.07, 0.11, 1.07, 0.1, white, 24)
      }
      if (!west) b(mid(l, r), 33.05, d + 0.17, r - l, 0.29, 0.65, ivory)
      edge = r
    }
  }
  for (let [l, r] of [
    [-128.46, -119.52],
    [-80.22, -70.86],
  ]) {
    slab(l, r, 50.59, 53.17, 33.35, 0.764, stone)
    roofUnit(l, r, 50.59, 53.17, 1)
    glazing(f, l, r, 53.183, 33.34, 3.52, glass)
    fence([l, 50.612], [r, 50.612], 33.381)
  }
  access(flights[1], 24.68, 38.02, 33.34)
  for (let v of [29.42, 29.61, 33.24, 33.43]) b(-51.2, 33.37, v, 194.73, 0.02, 0.079, 0x928981)
  // Lamps and hanging departure boards follow the grid of the trusses.
  for (let i = 0; i < 12; i++) {
    const u = 40 - i * 16
    for (let s of sides) {
      const v = ridge + s * 5.13
      const sign = facing(u, v, -pi / 2)
      sign.box(0, 36.11, 0, 1.36, 1.58, 0.166, 0x22292e)
      sign.box(0, 37.64, 0, 0.063, 3.395, 0.066, steel)
      for (let j = 0; j < 2; j++) {
        const z = j === 0 ? 0.096 : -0.096
        for (let k = 0; k < 6; k++)
          sign.box(0, 36.33 + k * 0.095, z, 1.06, 0.026, 0.021, k % 2 ? 0xf4cd74 : white, 24)
        sign.box(0, 37.063, z, 0.524, 0.333, 0.025, 0x447e9e)
        sign.box(0, 37.234, z * 1.17, 0.254, 0.044, 0.016, white, 24)
        sign.box(0.093, 37.281, z * 1.17, 0.073, 0.075, 0.016, white, 24)
      }
      b(u, 36.89, v + s * 1.68, 5.8, 0.12, 0.18, white, 24)
    }
  }
}

// Historical hall, from the place Auguste-Gibert photograph. Positive V in
// the front frame points towards the tramway. The pediment is centred at U=2.21.
const center = 2.21
function clock(F, u, y, v, r) {
  const point = (a, t, depth) => F.point(u + Math.sin(a) * t * r, y + Math.cos(a) * t * r, v + depth)
  for (let j = 0; j < 60; j++) {
    const a = (j * pi) / 30,
      d = a + pi / 30
    tri(F.point(u, y, v), point(a, 1, 0), point(d, 1, 0), 0xf7f4e9, 24)
    quad(point(a, 1, 0.012), point(d, 1, 0.012), point(d, 1.09, 0.012), point(a, 1.09, 0.012), 0x30343b)
    quad(
      point(a, 1.09, 0.013),
      point(d, 1.09, 0.013),
      point(d, 1.23, -0.027),
      point(a, 1.23, -0.027),
      0xbdb3a2,
    )
    if (j % 5 === 0) beam(point(a, 0.72, 0.028), point(a, 0.926, 0.028), 0.038 * r, dark, 4)
    else beam(point(a, 0.87, 0.029), point(a, 0.937, 0.029), 0.017 * r, dark, 4)
  }
  for (let [a, t, d] of [
    [-1.19, 0.6, 0.045],
    [1.01, 0.87, 0.076],
  ])
    beam(point(a, -0.13, d), point(a, t, d), 0.041 * r, 0x20232b, 6)
}
function arch(F, x, v, y, r) {
  F.box(x, 26.7, v, 2 * r, y - 26.7, 0.13, dark)
  for (let i = 0; i < 2; i++) {
    const u = x + ((i ? 1 : -1) * r) / 2
    quad(
      F.point(u - r * 0.455, 26.8, v + 0.104),
      F.point(u + r * 0.455, 26.8, v + 0.104),
      F.point(u + r * 0.455, y - 0.082, v + 0.104),
      F.point(u - r * 0.455, y - 0.082, v + 0.104),
      0x142230,
      9,
      4,
      32,
      5,
      35,
    )
    F.box(u, 27.61, v + 0.128, r - 0.07, 0.076, 0.036, steel)
    F.box(u, 27.695, v + 0.128, r - 0.07, 0.036, 0.036, white)
    F.box(u + (i ? -1 : 1) * 0.29, 27.28, v + 0.17, 0.035, 0.48, 0.044, metal)
  }
  F.box(x, y - 0.068, v + 0.099, 2 * r, 0.117, 0.057, bronze)
  for (let s of sides) {
    F.box(x + s * (r + 0.128), 26.61, v + 0.08, 0.25, y - 26.61, 0.26, stone, 250)
    F.box(x + s * (r + 0.128), y - 0.057, v + 0.128, 0.38, 0.114, 0.308, ivory)
  }
  const arc = (j, q, o) => F.point(x + q * Math.cos((j * pi) / 20), y + q * Math.sin((j * pi) / 20), v + o)
  for (let i = 0; i < 20; i++) {
    tri(F.point(x, y, v + 0.036), arc(i, r, 0.036), arc(i + 1, r, 0.036), 0x26323a, 9)
    for (let [w, t, d, color] of [
      [0, 0.046, 0.097, bronze],
      [0.046, 0.095, 0.206, tan],
      [0.095, 0.202, 0.208, i % 2 ? 0xe2d1b6 : 0xeddbc2],
      [0.202, 0.267, 0.247, ivory],
      [0.267, 0.29, 0.14, bronze],
    ])
      quad(arc(i, r + w, d), arc(i + 1, r + w, d), arc(i + 1, r + t, d), arc(i, r + t, d), color)
    if (i % 5 === 0) beam(F.point(x, y, v + 0.045), arc(i, r, 0.046), 0.022, steel, 4)
  }
  F.box(x, y + r + 0.061, v + 0.2, 0.193, 0.262, 0.126, ivory)
}
function portico() {
  const F = facing(center, 0, pi),
    B = F.box
  for (let i = -4; i <= 4; i++) arch(F, i * 3.032, 4.27, 30.11, 0.912)
  // Eight freestanding columns. Fluted capitals and the row of triglyphs
  // project beyond the recessed glass doors and stone architraves.
  for (let i = 0; i < 8; i++) {
    const x = (i - 3.5) * 3.278
    B(x, 26.6, 6.89, 0.872, 0.317, 0.803, 0xc7beb0)
    lathe(
      ...F.point(x, 26.91, 6.89),
      [
        [0.42, 0],
        [0.42, 0.112],
        [0.387, 0.144],
        [0.379, 0.19],
        [0.338, 0.236],
        [0.299, 4.86],
        [0.327, 4.884],
        [0.327, 4.924],
        [0.306, 4.958],
        [0.307, 5.061],
        [0.35, 5.078],
        [0.395, 5.136],
        [0.418, 5.219],
        [0.416, 5.243],
      ],
      0xeadcc7,
      18,
    )
    B(x, 32.15, 6.89, 0.925, 0.128, 0.845, ivory)
    B(x, 32.27, 5.615, 0.706, 0.13, 3.25, 0xc8bba9)
  }
  for (let [y, h, l, v, c] of [
    [32.32, 0.119, 12.31, 7.37, 0xb4a485],
    [32.435, 0.264, 12.25, 7.32, 0xe2d4c1],
    [32.697, 0.065, 12.303, 7.38, ivory],
    [32.76, 0.585, 12.3, 7.325, 0xd9cbb5],
    [33.33, 0.097, 12.44, 7.43, ivory],
    [33.426, 0.137, 12.53, 7.536, 0xbaa58c],
    [33.56, 0.115, 12.66, 7.62, ivory],
    [33.67, 0.077, 12.68, 7.666, 0xddcdb8],
    [33.739, 0.487, 12.1, 7.17, stone],
    [34.218, 0.108, 12.28, 7.295, ivory],
  ])
    B(0, y, mid(3.98, v), l * 2, h, v - 3.98, c)
  tier(1)
  for (let i = -14; i <= 14; i++) {
    const x = i * 0.832
    B(x, 32.743, 7.36, 0.339, 0.593, 0.119, 0xd4c2ad)
    B(x, 32.637, 7.37, 0.378, 0.083, 0.154, ivory)
    for (let j = -1; j <= 1; j++) B(x + 0.104 * j, 32.794, 7.422, 0.033, 0.466, 0.029, 0xa69683)
  }
  for (let i = -112; i <= 112; i++) B(i * 0.11, 33.403, 7.462, 0.059, 0.115, 0.155, ivory)
  tier(0)
  // Central clock housing with scrolled shoulders, swags and a carved crown.
  B(0, 34.28, 6.33, 10.72, 0.449, 1.51, stone)
  B(0, 34.687, 6.34, 10.89, 0.108, 1.724, ivory)
  B(0, 34.75, 6.38, 3.31, 1.364, 1.6, 0xe0d1bd)
  B(0, 36.07, 6.39, 3.428, 0.118, 1.721, ivory)
  for (let s of sides) {
    for (let i = 0; i < 11; i++) {
      const t = i / 11,
        x = s * (1.5 + t * 1.1),
        h = 0.93 * (1 - t) ** 2
      B(x, 34.75, 6.62, 0.125, h + 0.029, 1.19, 0xe5d3bc)
    }
    for (let [x, y, r] of [
      [4.98, 34.81, 0.244],
      [3.38, 34.82, 0.154],
      [1.86, 34.81, 0.226],
      [1.47, 36.18, 0.164],
      [0.422, 36.18, 0.213],
    ]) {
      lathe(
        ...F.point(x * s, y, 6.65),
        [
          [r * 1.07, 0],
          [r, 0.079],
          [r * 0.68, 0.13],
          [r, 0.276],
          [r * 0.66, 0.37],
          [0, 0.459],
        ],
        stone,
        9,
      )
    }
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 13; j++) {
        const t = j / 12,
          x = i === 0 ? 1.743 * t : 1.743 + (i - 1 + t) * 1.754
        const y = (i === 0 ? 34.737 : i === 1 ? 34.55 : 34.369) - Math.sin(t * pi) * 0.468
        lathe(
          ...F.point(s * x, y, 7.29),
          [
            [0.07, 0],
            [0.116, 0.091],
            [0.121, 0.159],
            [0, 0.243],
          ],
          i === 1 ? 0xc6b7a0 : 0xb9ac97,
          6,
        )
      }
  }
  B(0, 36.191, 6.56, 0.92, 0.155, 0.863, 0xb3a28d)
  for (let j = -2; j <= 2; j++) {
    const h = 0.953 - Math.abs(j) * 0.099
    B(j * 0.157, 36.339, 6.67, 0.159, h, 0.53, 0xd5c3aa)
    B(j * 0.158, 36.326 + h, 6.682, 0.117, 0.105, 0.554, ivory)
  }
  clock(F, 0, 35.482, 7.37, 0.566)
}
function historicHall() {
  slab(-42.4, 46.89, -4.18, 8.87, 33.25, 7.49, 0xdccbb2, 250)
  for (let y of [31.92, 32.4, 33.09]) b(center, y, -4.25, 89.45, 0.126, 0.294, ivory)
  b(center, 33.208, -4.2, 89.81, 0.215, 0.39, stone)
  b(center, 33.417, -4.143, 89.93, 0.084, 0.516, ivory)
  for (let j = -48; j <= 48; j++) {
    const x = center + j * 0.915
    b(x, 32.528, -4.279, 0.259, 0.521, 0.19, ivory)
    b(x, 32.549, -4.383, 0.055, 0.469, 0.034, tan)
  }
  portico()
  for (let s of sides) {
    const x = center + s * 29.13,
      F = front
    b(x, 26.27, -5.376, 30.15, 4.716, 2.705, 0x73695a)
    for (let i = 0; i < 10; i++) {
      const u = x + (i - 4.5) * 3
      glazing(F, -u - 1.036, -u + 1.036, 6.82, 26.72, 3.47, 0x304254, 1.28, 3)
      for (let k of sides) {
        F.box(-u + k * 1.127, 26.7, 6.765, 0.157, 3.62, 0.347, 0xd3c2ad)
        F.box(-u + k * 1.357, 26.67, 6.857, 0.308, 3.61, 0.317, 0xe2d2b8, 250)
        F.box(-u + k * 1.292, 26.67, 6.936, 0.423, 0.261, 0.312, 0xcbbb9f)
      }
      F.box(-u, 30.094, 6.91, 2.26, 0.118, 0.14, dark)
    }
    for (let [y, t, d, c] of [
      [30.19, 0.105, 7.072, ivory],
      [30.27, 0.471, 7.004, stone],
      [30.74, 0.084, 7.074, ivory],
      [30.824, 0.254, 6.988, stone],
      [31.078, 0.131, 7.186, ivory],
      [31.209, 0.277, 6.996, stone],
      [31.48, 0.098, 7.109, ivory],
    ])
      b(x, y, -mid(4, d), 30.29, t, d - 4, c)
    top(x - 14.967, x + 14.967, -6.81, -4.48, 31.59, 0x80796f)
    for (let k of sides) {
      const u = x + k * 14.876
      b(u, 26.57, -5.541, 0.397, 3.666, 2.945, stone, 250)
      b(u, 31.547, -5.521, 0.141, 0.126, 2.947, stone)
      b(u, 29.168, -5.51, 0.431, 0.153, 2.952, tan)
    }
  }
  slab(-41.9, 46.32, 0.273, 9.017, 37.145, 3.86, 0x737c7c)
  glazing(front, -46.254, 41.858, -0.175, 33.477, 3.632, 0x385263, 1.588, 3)
  for (let y of [33.59, 36.62, 37.13]) b(center, y, 0.097, 88.55, 0.108, 0.186, metal)
  for (let i = -31; i <= 31; i++) b(center + 1.4 * i, 37.159, 1.03, 0.059, 0.456, 0.068, steel)
  for (let y of [37.313, 37.632]) b(center, y, 1.03, 87.47, 0.048, 0.059, metal)
  letters(front, -8.986, 36.125, 3.53, 8.45, 0.725, 69, 0xc1bec1)
  letters(front, 2.686, 36.125, 3.53, 4.658, 0.725, 73, 0xc1bec1)
  for (let u of [-6.271, -4.42, -0.71, 4.99, 8, 12.73]) b(u, 33.45, -3.46, 0.042, 2.89, 0.043, steel)
  board(front, 6.273, 3.436, 36.077, 2.007, 0.836, 70, 0xb01343)
  top(-41.94, 46.39, 0.41, 8.853, 37.156, 0x61636b, 251)
  slab(26.193, 46.39, -3.652, 0.313, 34.377, 1.131, 0xbfb3a7)
  for (let x of [-4.52, 2.31, 14.69])
    for (let v of [2.4, 5.38]) {
      b(x, 37.146, v, 2.627, 0.168, 1.592, steel)
      b(x, 37.313, v, 2.484, 0.167, 1.442, 0xbfc6c7)
      for (let i = -2; i <= 2; i++) b(x + i * 0.416, 37.47, v, 0.047, 0.058, 1.511, ivory)
    }
  for (let j = 0; j < 6; j++) b(24 + j * 2.914, 37.148, 3.1, 2.16, 0.474, 1.59, metal)
  for (let v of [1.52, 4.7]) b(31.95, 37.224, v, 19.54, 0.366, 0.525, ivory)
  slab(-42.1, 46.4, 8.84, 13.81, 38.07, 4.93, 0xb0ac9e)
  quad(
    p(-42.1, 38.555, 8.82),
    p(46.4, 38.555, 8.82),
    p(46.4, 38.121, 13.87),
    p(-42.1, 38.121, 13.87),
    0xe2dbce,
    247,
    0,
    0,
    56,
    5,
  )
  b(center, 38.038, 8.828, 88.529, 0.548, 0.211, 0xaca398)
  b(center, 38.012, 13.769, 88.494, 0.232, 0.19, ivory)
  for (let x of [-42.1, 46.4])
    quad(p(x, 38.025, 8.84), p(x, 38.025, 13.836), p(x, 38.11, 13.836), p(x, 38.561, 8.84), stone)
}

function stair(start, end, v, w, y, h, support = true) {
  const n = Math.max(2, Math.ceil(Math.abs(h - y) / 0.168)),
    step = (end - start) / n
  const low = Math.min(h, y)
  for (let i = 1; i <= n; i++) {
    const u = start + step * (i - 0.5),
      z = mix(y, h, i / n)
    b(
      u,
      support ? low - 0.23 : z - 0.206,
      v,
      Math.abs(step) + 0.007,
      support ? z - low + 0.23 : 0.206,
      w,
      0xbeb7ad,
    )
    b(u - Math.sign(step) * (Math.abs(step) * 0.5 - 0.054), z - 0.005, v, 0.089, 0.022, w - 0.11, ivory)
  }
  for (let s of [-1, 1]) {
    const q = v + (s * w) / 2,
      edge = q + 0.032 * s
    quad(
      p(start, y + 0.168, edge),
      p(end, h + 0.168, edge),
      p(end, support ? low - 0.24 : h - 0.336, edge),
      p(start, support ? low - 0.24 : y - 0.336, edge),
      0xa19c95,
      250,
    )
    rod([start, y + 0.118, edge], [end, h + 0.118, edge], 0.111, ivory, 4)
    if (!support) {
      rod([start, y - 0.22, q], [end, h - 0.22, q], 0.24, steel, 4)
      rod([start, y + 0.86, q], [end, h + 0.86, q], 0.063, steel, 5)
    } else fence([start, q], [end, q], y + 0.12, 0.947, h + 0.12, steel)
  }
  if (w > 4) fence([start, v], [end, v], y + 0.148, 0.92, h + 0.148, metal)
}
function lift(x, v, w, d, bottom, roof) {
  b(x, bottom, v, w, roof - bottom, d, 0x395465, 30)
  for (let i of sides)
    for (let j of [-0.5, 0, 0.5]) b(x + j * w, bottom, v + (i * d) / 2, 0.108, roof - bottom, 0.139, metal)
  for (let i of sides)
    for (let j of sides) b(x + (i * w) / 2, bottom, v + (j * d) / 2, 0.151, roof - bottom, 0.145, ivory)
  for (let y = bottom + 0.1; y < roof; y += 2) b(x, y, v, w + 0.16, 0.092, d + 0.162, steel)
  b(x, roof - 0.092, v, w + 0.28, 0.179, d + 0.25, ivory)
}
function abutment(u0, u1, v0, v1, v2, v3, y, h, base, color) {
  const q = (u, v, t) => p(u, t, v)
  quad(q(u0, v0, y), q(u1, v2, h), q(u1, v3, h), q(u0, v1, y), color, 251)
  for (let [a, d] of [
    [v0, v2],
    [v1, v3],
  ])
    quad(q(u0, a, y), q(u1, d, h), q(u1, d, base), q(u0, a, base), tint(color, 0.82), 250)
  for (let [u, a, d, t] of [
    [u0, v0, v1, y],
    [u1, v2, v3, h],
  ])
    quad(q(u, a, t), q(u, d, t), q(u, d, base), q(u, a, base), tint(color, 0.86), 250)
}
function terraceFurniture(x, v, y) {
  const palette = [0x694e3d, 0x765342, 0x8f674c]
  for (let i = -1; i <= 1; i++) {
    let a = v + 2.32 * i
    column(x, a, y, 0.742, 0.077, dark)
    column(x, a, y + 0.739, 0.084, 0.526, palette[i + 1], 12)
    for (let s of sides) {
      b(x + s * 0.911, y + 0.437, a, 0.456, 0.092, 0.464, 0x6b5544)
      b(x + s * 1.118, y + 0.49, a, 0.067, 0.364, 0.483, 0x96755c)
      for (let j of sides) b(x + s * 0.916, y, a + j * 0.193, 0.345, 0.45, 0.045, dark)
    }
  }
}
function ends() {
  // Transverse frontages and projecting ETFE fascia over both entrances.
  for (let s of sides) {
    const end = s < 0 ? -148.65 : 46.2
    const F = facing(end - s * 0.19, ridge, (-s * pi) / 2)
    for (let [l, r] of [
      [13.36, 24.9],
      [37.95, 53.09],
    ]) {
      let a = (l - ridge) * s,
        d = (r - ridge) * s
      glazing(F, Math.min(a, d), Math.max(a, d), 0.279, 33.248, 3.705, 0x1d313d, 1.27, 3)
      F.box(mid(a, d), 36.8, 0.399, r - l, 0.251, 0.961, ivory)
      F.box(mid(a, d), 36.33, 0.374, r - l, 0.144, 0.156, dark)
      for (let k = l + 0.12; k < r; k += 3.83)
        F.box((k - ridge) * s, 33.248, 0.432, 0.098, 3.641, 0.129, white)
    }
  }
  // Parvis Pont de Sète above the rail cutting and the monumental stairs
  // either side of the lower Jules-Ferry entrance.
  abutment(-162.51, -148.49, 7.77, 53.4, 7.77, 53.4, 32.964, 33.35, 32.23, 0xd6cec2)
  slab(-148.52, -119.41, 7.734, 13.56, 33.338, 0.787, 0xbdb5a7)
  slab(-119.51, -74.52, 7.073, 13.35, 33.35, 0.774, 0xada290)
  slab(-74.69, -42.13, 0.384, 13.35, 33.35, 0.774, 0xada290)
  for (let [l, r, a] of [
    [-148.52, -119.41, 7.77],
    [-119.41, -74.58, 7.08],
    [-74.58, -42.16, 0.36],
  ])
    tile(l, r, a, 13.35, 33.38)

  slab(-119.32, -109.51, 4.1, 7.87, 33.361, 0.8, metal)
  slab(-116.1, -109.96, 13.31, 22.28, 33.354, 0.82, stone)
  lift(-114.31, 5.98, 3.34, 2.17, 26.43, 36.88)
  b(-114.28, 30.03, 4.807, 2.14, 0.17, 0.23, white, 24)
  stair(-137.21, -155.91, 3.89, 7.35, 26.64, 32.963)
  stair(-93.18, -74.66, 3.63, 6.63, 26.53, 33.35)
  for (let [l, r, v] of [
    [-162.52, -156, 0.14],
    [-137.1, -119.37, 7.82],
    [-119.38, -109.5, 4.12],
    [-109.45, -93.11, 7.16],
    [-74.51, -42.42, 0.419],
  ]) {
    const y = l < -150 ? 32.97 : 33.37
    fence([l, v], [r, v], y)
    b(mid(l, r), y - 0.095, v, r - l, 0.21, 0.261, ivory)
  }
  for (let [l, r, v] of [
    [-156, -119.51, 8.51],
    [-119.5, -74.6, 7.73],
    [-74.61, -42.14, 1.28],
  ]) {
    b(mid(l, r), 25.88, v + 0.28, r - l, 6.715, 0.49, 0x3b4143)
    glazing(front, -r, -l, -v, 26.58, 4.26, 0x364049, 1.958, 3)
    b(mid(l, r), 30.93, v - 0.105, r - l, 1.5, 0.364, 0x5c554e)
    for (let u = l + 0.242; u < r; u += 4.42) b(u, 26.12, v - 0.128, 0.219, 6.511, 0.39, metal)
  }
  board(front, 101.24, -7.32, 31.31, 10.825, 0.791, 68, 0x454344)
  for (let i = -2; i <= 2; i++) b(-59.6 + i * 6, 33.344, 4.2, 1.81, 0.039, 5.87, 0xa79d8d)
  terraceFurniture(-151.02, 18.3, 33.246)
  terraceFurniture(-153.94, 18.3, 33.185)
  fence([-159.92, 53.29], [-148.61, 53.29], 33.122, 1.116, 33.33)
  // Parvis du Pont de Lattes and the inclined walkway along rue des Deux-Ponts.
  slab(46.13, 63.17, 9.444, 38.03, 33.415, 0.734, 0xc8beaf)
  slab(46.12, 53.36, 37.97, 53.2, 33.417, 0.774, 0xb5ab9b)
  tile(46.13, 63.17, 9.448, 38.041, 33.446)
  tile(46.128, 53.353, 38.04, 53.198, 33.446)
  for (let v of [15.86, 25.68, 35.46]) {
    b(58.493, 33.432, v, 2.326, 0.681, 1.532, 0x9a7158)
    b(58.494, 34.098, v, 2.142, 0.028, 1.38, 0x674636)
    for (let t of [-0.62, 0, 0.61]) column(58.53 + t, v, 34.094, 0.47, 0.599, 0x76783d)
  }
  fence([63.05, 12.67], [63.05, 38.06], 33.45)
  fence([63.05, 37.999], [53.38, 37.999], 33.45)
  fence([53.34, 38], [53.34, 48.75], 33.45)
  for (let [l, r, a, d, y, h] of [
    [63.12, 105.61, 11.022, 11.162, 33.419, 33.178],
    [105.61, 124.53, 11.162, 9.688, 33.178, 32.616],
    [124.53, 143.982, 9.688, 8.339, 32.616, 32.38],
  ]) {
    const edge = (x, v, h, i = 0) => p(x, h + i, v)
    for (let z of [-1.59, 1.59]) {
      quad(
        edge(l, a + z, y),
        edge(r, d + z, h),
        edge(r, d + z, h, -0.425),
        edge(l, a + z, y, -0.425),
        0xafa698,
        250,
      )
      fence([l, a + z], [r, d + z], y, 1.122, h, steel)
    }
    quad(p(l, y, a - 1.59), p(r, h, d - 1.59), p(r, h, d + 1.59), p(l, y, a + 1.59), 0xc8c6bf, 251)
    quad(
      p(l, y - 0.42, a - 1.59),
      p(r, h - 0.42, d - 1.59),
      p(r, h - 0.42, d + 1.59),
      p(l, y - 0.42, a + 1.59),
      0x8e8981,
    )
    for (let x = l; x < r - 4; x += 9.67)
      column(x, mix(a, d, (x - l) / (r - l)), 26, 6.93 - (33.419 - y), 0.19, steel)
  }
  abutment(53.35, 95.31, 48.69, 53.2, 48.69, 53.2, 33.415, 29.34, 25.66, 0xc6baa7)
  for (let v of [48.763, 53.09]) fence([53.35, v], [95.36, v], 33.418, 1.163, 29.346)
  fence([45.94, 53.11], [53.35, 53.11], 33.427)
  // Lift and stairs opening onto rue des Deux-Ponts.
  for (let [l, r] of [
    [-116.03, -110],
    [-64.13, -61.04],
    [-51.02, -38.26],
    [-35.02, -31.98],
  ]) {
    slab(l, r, 40.33, 53.17, 33.341, 0.83, 0xbab0a2)
    tile(l, r, 40.37, 53.17, 33.364)
    if (l !== -51.02) fence([l, 53.039], [r, 53.039], 33.35)
  }
  lift(-33.56, 54.615, 2.91, 2.772, 27.88, 36.92)
  stair(-41.43, -56.56, 54.53, 2.56, 33.341, 28.18)
  b(-39.859, 32.835, 54.534, 3.272, 0.506, 2.643, ivory)
  fence([-41.456, 55.776], [-38.311, 55.776], 33.341)
}
function annexes() {
  for (let [l, r, v, a, y, n] of [
    [46.44, 74.83, -2.398, 7.13, 34.154, 7],
    [74.82, 98.84, -2.42, 7.011, 32.891, 6],
    [101.08, 114.22, -2.084, 7.697, 33.764, 4],
  ]) {
    const w = r - l
    slab(l, r, v, a, y, y - 26.058, 0xd9c8af, 250)
    b(mid(l, r), y - 0.245, v, w + 0.207, 0.211, 0.311, ivory)
    b(mid(l, r), 30.007, v - 0.036, w, 0.194, 0.171, ivory)
    for (let i = 0; i < n; i++) {
      const x = mix(l, r, (i + 0.5) / n)
      for (let [h, t, k] of [
        [26.83, 2.87, 1.704],
        [30.489, 2.096, 1.245],
      ]) {
        glazing(front, -x - k / 2, -x + k / 2, -v + 0.046, h, t, 0x3c4142, 1.004, 2)
        b(x, h - 0.123, v - 0.093, k + 0.273, 0.169, 0.227, stone)
        b(x, h + t, v - 0.111, k + 0.324, 0.138, 0.257, ivory)
        for (let s of sides) b(x + (s * (k + 0.138)) / 2, h, v - 0.086, 0.136, t, 0.159, stone)
      }
    }
    if (l === 74.82) {
      for (let [s, e] of [
        [-2.49, 32.98],
        [7.14, 33.1],
      ])
        quad(p(l, e, s), p(r, e, s), p(r, 34.46, 2.67), p(l, 34.46, 2.67), 0xb59277, 249)
      for (let u of [l, r]) tri(p(u, 32.86, v), p(u, 32.86, a), p(u, 34.455, 2.67), stone)
      b(mid(l, r), 34.423, 2.678, w, 0.148, 0.24, 0xcb9d7f)
    } else {
      top(l + 0.135, r - 0.139, v + 0.116, a - 0.112, y + 0.028, 0x786b65, 251)
      for (let k of [l, r]) b(k, y - 0.11, mid(v, a), 0.182, 0.31, a - v, ivory)
      for (let k of [v, a]) b(mid(l, r), y - 0.114, k, w, 0.316, 0.164, ivory)
      for (let x = l + 3; x < r; x += 5) b(x, y + 0.011, 0.61, 1.03, 0.283, 1.076, metal)
    }
  }
  slab(46.17, 99.1, 6.93, 8.612, 33.61, 0.536, ivory)
  b(70.72, 34.04, 3.59, 5.22, 2.54, 6.6, 0xb5b1a9)
  for (let x of [68.43, 69.79, 71.15, 72.51]) {
    b(x, 36.55, 3.44, 1.17, 0.193, 6.27, metal)
    for (let v of [1.71, 5.02]) column(x, v, 36.72, 0.17, 0.46, steel, 9)
  }
  for (let v of [0.625, 6.827])
    for (let i = 0; i < 11; i++) b(70.68, 34.442 + i * 0.157, v, 5.26, 0.055, 0.123, steel)
  for (let s of sides)
    for (let i = 0; i < 11; i++) b(70.72 + 2.647 * s, 34.442 + i * 0.157, 3.61, 0.088, 0.055, 6.456, steel)
  slab(99, 101.08, 1.028, 4.426, 30.246, 4.136, dark)
  slab(49.39, 59.31, -3.326, -2.357, 34.1, 7.8, stone, 250)
  for (let x of [51, 54.38, 57.71]) {
    glazing(front, -x - 1.068, -x + 1.068, 3.36, 26.78, 2.873, glass, 1.116, 2)
    glazing(front, -x - 0.679, -x + 0.679, 3.36, 30.56, 2.23, glass, 0.73, 2)
  }
}

function pergolas() {
  for (let [l, r, v, z] of [
    [-148.46, -129.11, 9.83, 13.05],
    [-128.94, -109.59, 7.836, 10.016],
    [-109.51, -46.72, 9.81, 13.052],
    [-115.78, -110.14, 10.14, 22.01],
    [-115.91, -110.15, 40.71, 52.76],
    [-50.72, -38.47, 40.858, 50.731],
  ]) {
    const h = 36.508
    for (let i of [v, z]) {
      b(mid(l, r), h, i, r - l, 0.19, 0.118, steel)
      for (let x = l; x <= r; x += 3.827) column(x, i, 33.29, h - 33.23, 0.087, white, 6)
    }
    for (let x = l; x < r; x += 0.418) {
      b(x, h + 0.19, mid(v, z), 0.087, 0.103, z - v, ivory)
    }
    if (l === -128.94) top(l, r, v, z, h + 0.302, 0xbdbbae, 251)
  }
  for (let x of [-145.2, -137.2, -103.63, -94.15, -85.719, -69.11, -58.56, -54.95]) {
    b(x, 33.361, 9.057, 3.29, 0.616, 1.21, 0x766255)
    for (let j = -2; j <= 2; j++) {
      const h = 0.87 + 0.28 * Math.sin(x + j)
      column(x + j * 0.551, 9.07, 33.96, h, 0.472, j % 2 ? 0x7b8147 : 0x717c37, 7)
    }
  }
}
export function saintRochBuilding(id) {
  if (id === 'B107453') {
    slab(-163.43, -155.86, 0.151, 7.79, 32.987, 6.56, 0xb8ada1, 250)
    tile(-163.42, -155.87, 0.151, 7.77, 33.012)
    return true
  }
  if (id !== 'B107476') return false
  historicHall()
  annexes()
  canopy()
  gallery()
  ends()
  pergolas()
  return true
}
export function saintRoch(person) {
  railway()
  regionalTrain()
  pontSete()
  surroundings()
  hallFurniture()
  wayfinding()
  entranceDetails()
  passengers(person)
}

// Principal track alignments, surveyed at both exits and constrained by
// the light wells. The two outside lines converge towards Pont de Lattes.
const railSections = [
  // U, A, B, C, D, E, F
  [-186, 15.49, 19.58, 29.947, 34.047, 42.261, 46.361],
  [-164, 15.07, 19.15, 29.71, 33.81, 42.09, 46.19],
  [-101, 13.61, 17.71, 29.26, 33.36, 41.21, 45.31],
  [-45, 12.99, 17.09, 29.05, 33.15, 40.86, 44.96],
  [0, 13.55, 17.65, 28.81, 32.91, 40.65, 44.75],
  [45, 14.11, 18.21, 28.68, 32.78, 40.41, 44.51],
  [63, 14.4, 18.5, 28.63, 32.73, 39.56, 43.66],
  [80, 14.92, 19.02, 28.48, 32.58, 38.12, 42.22],
  [94, 15.03, 19.13, 28.02, 32.12, 36.09, 40.19],
  [109, 15.05, 19.15, 26.98, 31.08, 33.14, 37.24],
  [124, 14.41, 18.51, 25.18, 29.28, 29.28, 33.38],
  [136, 13.25, 17.35, 23.77, 27.87, 27.87, 30.12],
  [148, 12.33, 16.43, 22.29, 26.39, 26.39, 26.39],
]
const lineAt = (u, i) => {
  let j = 1
  while (u > railSections[j][0] && j < railSections.length - 1) j++
  const a = railSections[j - 1],
    d = railSections[j]
  return mix(a[i], d[i], (u - a[0]) / (d[0] - a[0]))
}
const platformLevel = (u) => railBed(u) + 0.738
function railway() {
  for (let j = 1; j < railSections.length; j++) {
    const [u, ...a] = railSections[j - 1],
      [w, ...d] = railSections[j]
    const y = railBed(u),
      h = railBed(w)
    top(u, w, 8.32, 53.69, y, 0x625d56, 253, h)
    for (let i = 0; i < 6; i++) {
      if (i === 4 && u >= 124) continue
      const at = (t, dv = 0, dy = 0) => p(mix(u, w, t), mix(y, h, t) + dy, mix(a[i], d[i], t) + dv)
      const n = Math.round((w - u) / 0.622)
      tier(1)
      for (let k = 0; k < n; k++) {
        const q = k / n,
          t = (k + 0.365) / n
        quad(
          at(q, -1.275, 0.042),
          at(t, -1.275, 0.042),
          at(t, 1.275, 0.042),
          at(q, 1.275, 0.042),
          i % 2 ? 0x938d82 : 0x857b6f,
        )
      }
      tier(0)
      for (let s of sides) {
        const v = 0.718 * s
        quad(
          at(0, v - 0.042, 0.177),
          at(1, v - 0.042, 0.177),
          at(1, v + 0.042, 0.177),
          at(0, v + 0.042, 0.177),
          0xb0afa8,
        )
        for (let k of sides)
          quad(
            at(0, v + 0.037 * k, 0.044),
            at(1, v + 0.037 * k, 0.044),
            at(1, v + 0.037 * k, 0.175),
            at(0, v + 0.037 * k, 0.175),
            0x724a33,
          )
      }
      rod([u, y + 5.141, a[i]], [w, h + 5.141, d[i]], 0.028, 0x40444a, 4)
    }
    const platforms = (v1, v2, t1, t2, edge) => {
      const k = y + 0.738,
        l = h + 0.738
      abutment(u, w, v1, v2, t1, t2, k, l, 25.44, 0x98928a)
      for (let s of edge) {
        const A = s === 1 ? v1 : v2,
          D = s === 1 ? t1 : t2
        const stripe = (a, b, col) => {
          const pt = (t, off) => p(mix(u, w, t), mix(k, l, t) + 0.022, mix(A, D, t) + s * off)
          quad(pt(0, a), pt(1, a), pt(1, b), pt(0, b), col)
        }
        stripe(0, 0.185, ivory)
        stripe(0.39, 0.742, 0xdbd4be)
        stripe(0.83, 0.912, 0xd7b717)
      }
    }
    platforms(8.42, a[0] - 1.73, 8.42, d[0] - 1.73, [-1])
    platforms(a[1] + 1.73, a[2] - 1.73, d[1] + 1.73, d[2] - 1.73, sides)
    if (u < 80) platforms(a[3] + 1.725, a[4] - 1.725, d[3] + 1.72, d[4] - 1.725, sides)
    if (u < 109) platforms(a[5] + 1.72, 53.3, d[5] + 1.72, 53.3, [1])
    if (u >= 109) platforms(a[5] + 1.72, 53.3, d[5] + 1.72, 53.3, [])
  }
  // Overhead portals and bracketed arms seen from the upper forecourt.
  for (let x of [67, 96.61, 121.84, 138.12]) {
    const y = railBed(x),
      z = lineAt(x, 6) + 1.83
    const t = 9.06
    for (let v of [t, z]) {
      b(x, y + 0.79, v, 0.269, 6.49, 0.216, steel)
      b(x, y + 0.75, v, 0.491, 0.404, 0.421, 0x99968d)
    }
    for (let h of [6.682, 7.121]) rod([x, y + h, t], [x, y + h, z], 0.094, metal, 4)
    for (let j = 0; j < z - t - 0.44; j += 0.71)
      rod([x, y + 6.68, t + j], [x, y + 7.12, t + j + 0.64], 0.044, metal, 4)
    for (let i = 1; i <= 6; i++) {
      const v = lineAt(x, i)
      rod([x, y + 6.96, v - 0.63], [x, y + 5.144, v], 0.047, dark)
      rod([x, y + 6.19, v - 1.51], [x, y + 6.19, v + 0.012], 0.053, dark)
    }
  }
  // Beam spacing is limited by the piers standing on the island platforms.
  for (let x = -155; x <= 61; x += 9) {
    for (let v of [10.03, 25.08, 37.977, 49.603]) {
      if (x > 53 && v > 40) continue
      b(x, 26.629, v, 0.82, 5.718, 0.592, 0xa5a49f)
      b(x, 32.108, v, 0.972, 0.457, 2.241, 0xa4a398)
    }
    for (let v of [10.204, 22.948, 36.53, 50.241]) {
      const w = v > 45 ? 4.615 : 5.694
      if ((x > 53 && v > 40) || (x < -146 && v > 34)) continue
      if (
        flights.some(
          (flight) =>
            Math.abs(flight.v - v) < 1 &&
            flight.runs.some(([u, s]) => (x - u) * s > 4.42 && (x - u) * s < 16.65),
        )
      )
        continue
      b(x, 32.377, v, 0.552, 0.286, w, 0x8e8c88)
      b(x, 32.279, v, 2.89, 0.118, 0.145, white, 24)
    }
  }
  // The access stairs run longitudinally within the islands.
  for (let { v, runs } of flights)
    for (let [u, dir] of runs) {
      stair(u, u + dir * flightLength, v, 1.48, platformLevel(u), 33.35, false)
    }
  for (let x of [-131.4, -68.42, -22.15, 11.81, 70.16, 87.6, 114.13]) {
    const y = platformLevel(x)
    for (let v of [10.39, 23.672, 36.386]) {
      if (
        flights.some(
          (flight) =>
            Math.abs(flight.v - v) < 1 &&
            flight.runs.some(([u, s]) => (x - u) * s > -0.85 && (x - u) * s < 16.72),
        )
      )
        continue
      if (v > 30 && x >= 68) continue
      b(x, y, v, 0.125, 3.04, 0.125, dark)
      for (let F of [facing(x, v, pi / 2), facing(x + 0.052, v, -pi / 2)])
        board(F, 0, 0.089, y + 2.332, 3.75, 0.464, 68)
      if (x > 65 && v === 23.672) {
        b(x - 2.78, y + 0.483, v, 3.071, 0.081, 0.474, 0x6b5749)
        b(x - 2.78, y + 0.512, v + 0.206, 3.07, 0.432, 0.086, 0x86705d)
        for (let s of sides) b(x - 2.78 + s * 1.25, y, v, 0.064, 0.52, 0.403, dark)
      }
    }
  }
  for (let side of sides) b(-49.89, 26.31, 53.17 + 0.09 * side, 220, 0.451, 0.177, steel)
}

// A stationary regional set. Section rings narrow and drop towards the cab.
// Cars and glazing use the actual axis at their bogies rather than the ridge.
function regionalTrain() {
  const frontU = 88.4,
    track = 3
  for (let i = 0; i < 5; i++) {
    let end = frontU - 19.168 * i,
      l = end - 18.74,
      center = mid(l, end)
    const theta = Math.atan2(lineAt(end, track) - lineAt(l, track), end - l)
    // Both extremities have a driving cab. The rear points towards Sète.
    const cab = i === 0 || i === 4
    const F = facing(center, lineAt(center, track), theta + (i === 4 ? pi : 0)),
      base = railBed(center) + 0.165
    const shape = [
      [0.694, 1.222],
      [1.135, 1.427],
      [2.819, 1.424],
      [3.506, 1.376],
      [3.814, 1.178],
      [4.005, 0.82],
      [4.046, 0],
    ]
    const section = [
      [-9.39, 0.935, 0.988],
      [-8.94, 1, 1],
      [cab ? 5.25 : 8.98, 1, 1],
    ]
    if (cab)
      section.push([6.75, 0.958, 0.97], [7.72, 0.894, 0.911], [8.92, 0.69, 0.684], [9.51, 0.554, 0.539])
    else section.push([9.39, 0.935, 0.988])
    for (let s of sides) {
      const pt = (j, k) => {
        const [x, w, t] = section[j],
          [y, v] = shape[k]
        return F.point(x, base + (y - 0.694) * t + 0.694, s * v * w)
      }
      for (let j = 1; j < section.length; j++)
        for (let k = 0; k < 6; k++) {
          let c = k === 0 ? 0x575b62 : k === 2 ? 0xb31039 : k > 3 ? 0x8d9799 : 0xe3e3de
          if (cab && j >= 3) {
            c = k === 0 ? 0x962234 : k === 1 ? 0xbb163a : 0x15232d
            if (j === 3 && k > 3) c = 0xb72039
            if (j >= 4 && k > 3) c = j === 4 ? 0x1d2d39 : j === 5 ? 0x24394c : 0x16242e
            if (j === 6 && k < 4) c = k === 3 ? 0x951931 : 0xb82139
          }
          quad(pt(j - 1, k), pt(j, k), pt(j, k + 1), pt(j - 1, k + 1), c)
        }
      for (let j of [0, section.length - 1])
        for (let k = 0; k < 6; k++)
          tri(
            pt(j, k),
            pt(j, k + 1),
            F.point(section[j][0], base + 0.694, 0),
            j && cab ? (k < 3 ? 0xb41e39 : 0x8c1a30) : dark,
          )
      F.box(-0.782, base + 1.855, s * 1.424, 13.452, 1.21, 0.069, 0x1f2933)
      for (let j = -3; j <= 3; j++)
        F.box(j * 1.687 - 0.6, base + 1.97, s * 1.46, 1.52, 0.946, 0.034, 0x293e52, 9)
      for (let x of i ? [7.25, -7.25] : [-7.25]) {
        F.box(x, base + 1.11, s * 1.438, 1.725, 2.024, 0.092, 0xb21e43)
        F.box(x, base + 1.81, s * 1.488, 1.327, 1.12, 0.041, dark)
        F.box(x, base + 1.14, s * 1.517, 0.068, 1.906, 0.034, metal)
      }
      for (let y of [1.12, 1.29, 1.45])
        F.box(-0.613, base + y, s * 1.44, 12.25, 0.042, 0.066, y > 1.3 ? 0xb12132 : dark)
      for (let j = 0; j < 8; j++)
        F.box(-3.173 + j * 0.49, base + 3.55, 1.323 * s, 0.272, 0.146, 0.051, steel)
      if (cab) {
        F.box(6.217, base + 1.937, s * 1.382, 1.366, 1.118, 0.086, 0x243447, 9)
        F.box(5.732, base + 1.119, s * 1.414, 0.625, 0.734, 0.031, 0xe5e3e0)
        F.box(5.759, base + 1.411, s * 1.463, 0.394, 0.083, 0.051, metal)
        beam(
          F.point(6.78, base + 2.742, s * 1.348),
          F.point(7.117, base + 2.83, s * 1.585),
          0.041,
          steel,
          5,
        )
        F.box(7.11, base + 2.61, s * 1.588, 0.089, 0.372, 0.158, dark)
        // Windscreen, wipers, sloped light clusters and cab front.
        for (let j = 3; j < 6; j++) {
          beam(pt(j, 4), pt(j + 1, 4), 0.048, dark, 5)
          beam(pt(j, 3), pt(j + 1, 3), 0.052, 0xc32237, 5)
        }
        beam(
          F.point(9.411, base + 2.63, 0.47 * s),
          F.point(8.741, base + 3.174, -0.324 * s),
          0.029,
          dark,
          5,
        )
        F.box(9.489, base + 1.043, s * 0.58, 0.19, 0.373, 0.447, 0x2d3135)
        for (let j of sides)
          F.box(9.593, base + 1.139, s * (0.566 + j * 0.101), 0.084, 0.143, 0.124, white, 24)
        F.box(9.533, base + 0.813, s * 0.627, 0.146, 0.144, 0.319, 0xddc9c2)
        F.box(9.13, base + 0.328, s * 0.713, 0.811, 0.42, 0.23, 0x444a4c)
        F.box(8.808, base + 0.039, s * 0.717, 0.692, 0.36, 0.168, dark)
        for (let x of [-7.14, -6.27, 5.61, 6.73]) {
          const C = (t, r) => F.point(x + Math.cos(t) * r, base + 0.299 + Math.sin(t) * r, s * 1.16)
          for (let k = 0; k < 10; k++)
            quad(
              C((k * pi) / 5, 0.14),
              C(((k + 1) * pi) / 5, 0.14),
              C(((k + 1) * pi) / 5, 0.302),
              C((k * pi) / 5, 0.302),
              steel,
            )
        }
      }
    }
    if (cab) {
      F.box(9.536, base + 0.683, 0, 0.212, 0.723, 0.59, dark)
      F.box(9.735, base + 0.8, 0, 0.345, 0.36, 0.367, 0x171d1f)
      F.box(9.512, base + 1.688, 0, 0.079, 0.537, 1.188, 0x243344)
      for (let j = 0; j < 5; j++) F.box(9.56, base + 1.733 + j * 0.088, 0, 0.023, 0.044, 1.137, steel)
      F.box(9.556, base + 2.26, 0, 0.088, 0.224, 0.617, 0xa91d42)
      const cap = facing(
        center + (i === 4 ? -9.622 : 9.622) * Math.cos(theta),
        lineAt(center, track) + (i === 4 ? -9.622 : 9.622) * Math.sin(theta),
        theta + (i === 4 ? pi / 2 : -pi / 2),
      )
      letters(cap, 0, base + 2.272, 0, 0.572, 0.211, 70)
      F.box(8.347, base + 0.267, 0, 2.387, 0.438, 1.858, 0x454648)
    }
    F.box(-0.214, base + 0.296, 0, 16.03, 0.549, 2.402, 0x38393b)
    for (let x of [-6.7, 6.7]) F.box(x, base + 0.037, 0, 2.408, 0.571, 2.077, dark)
    if (i !== 4) F.box(-9.461, base + 0.811, 0, 0.723, 2.946, 2.342, dark)
    F.box(-1.41, base + 4.036, 0, 5.13, 0.148, 1.839, metal)
    for (let j = -1; j <= 1; j++) post(...F.point(-1.48 + j * 1.37, base + 4.17), 0.518, 0.121, steel, 10)
  }
}

function hallFurniture() {
  // Double-faced clock suspended from the open truss, overhead wayfinding
  // and two banks of arrivals and departures displays.
  const y = 33.36
  b(-17, 38.93, ridge, 0.067, 5.79, 0.072, steel)
  b(-17, 37.08, ridge, 0.169, 1.837, 0.179, steel)
  for (let s of sides) {
    const F = facing(-17 + s * 0.086, ridge, (-s * pi) / 2)
    clock(F, 0, 38.895, 0.066, 0.908)
  }
  for (let u of [-106.65, -47.11, 4.71, 35.41]) {
    for (let v of [27.5, 35.32]) {
      b(u, y, v, 0.193, 3.416, 0.212, dark)
      b(u, 35.269, v, 0.252, 1.268, 2.068, 0x1b2124)
      for (let s of sides) {
        const F = facing(u + s * 0.13, v, (-s * pi) / 2)
        for (let j of sides) {
          F.box(j * 0.501, 35.337, 0.027, 0.928, 1.124, 0.062, j === 1 ? 0x105c62 : 0x174270)
          for (let k = 0; k < 8; k++) {
            F.box(j * 0.501 - 0.311, 35.463 + k * 0.113, 0.06, 0.18, 0.039, 0.024, 0xf6d276, 24)
            F.box(
              j * 0.501 + 0.095,
              35.462 + k * 0.113,
              0.06,
              0.501 - 0.113 * (k % 3),
              0.026,
              0.024,
              white,
              24,
            )
          }
        }
      }
    }
  }
  for (let u of [-135, -102, -66.9, -29.37, -1.1, 21.79])
    for (let s of sides) {
      const v = ridge + s * (s === 1 ? 6.055 : 5.681)
      b(u, y, v, 1.231, 2.199, 0.612, 0x252e34)
      b(u, 34.783, v - s * 0.335, 1.056, 0.617, 0.072, 0x188698)
      b(u, 34.131, v - s * 0.333, 0.911, 0.349, 0.073, metal)
      b(u, 35.484, v - s * 0.374, 1.289, 0.159, 0.21, s === 1 ? 0xe74d3a : 0xd3ae42)
      b(u, 34.372, v - s * 0.376, 0.353, 0.086, 0.053, dark)
      b(u, 34.957, v - s * 0.387, 0.778, 0.055, 0.051, white, 24)
      const a = u + 6.04
      for (let j = -2; j <= 2; j++) {
        const x = a + j * 0.658
        b(x, y + 0.471, v, 0.626, 0.081, 0.584, 0xa0774d)
        b(x, y + 0.481, v + s * 0.278, 0.62, 0.43, 0.102, 0x916943)
        b(x, y, v, 0.089, 0.48, 0.449, steel)
      }
      b(a, 33.654, v, 3.192, 0.109, 0.088, steel)
      b(a + 2.23, y, v, 0.356, 0.839, 0.467, dark)
      b(a + 2.23, 34.202, v, 0.378, 0.079, 0.494, steel)
    }
  for (let u of [-111.298, -70.53, -14.238, 30.337]) {
    for (let s of sides) {
      const v = ridge + s * 6.24
      const F = facing(u, v, s > 0 ? pi : 0)
      F.box(0, 35.81, 0, 3.871, 0.831, 0.142, 0x3d4743)
      F.box(0, 36.612, 0, 4.18, 0.136, 0.157, white, 24)
      letters(F, 0, 35.953, 0.086, 3.671, 0.467, 68)
    }
  }
}
function barrier(u, side) {
  const v = -8.32,
    y = level(u, v)
  b(u, y + 0.042, v, 1.51, 0.757, 0.531, side === 1 ? 0x6f9032 : 0x689540)
  for (let s of sides) {
    const z = v + s * 0.289
    for (let t of [0.045, 0.411, 0.804]) b(u, y + t, z, 1.574, 0.057, 0.053, 0xacada3)
    for (let j = 0; j < 4; j++) {
      const x = u - 0.769 + j * 0.386
      rod([x, y + 0.048, z], [x + 0.302, y + 0.822, z], 0.058, 0xb5b5ab, 4)
      rod([x + 0.369, y + 0.059, z], [x + 0.061, y + 0.651, z], 0.043, 0x909297, 4)
    }
  }
  for (let k of sides) b(u + k * 0.768, y + 0.01, v, 0.07, 0.849, 0.641, metal)
}
function lamp(u, v, y, height = 5.45) {
  column(u, v, y - 0.11, 0.62, 0.151, steel)
  column(u, v, y, height, 0.068, dark)
  column(u, v, y + height - 0.121, 0.14, 0.378, white, 10)
  column(u, v, y + height, 0.105, 0.425, steel, 10)
}
function entranceDetails() {
  for (let i = -3; i <= 3; i++) barrier(center + i * 1.862, i % 2)
  for (let u of [center - 13.6, center + 13.6]) {
    const y = level(u, -7.72)
    column(u, -7.72, y, 2.53, 0.056, steel)
    const F = facing(u, -7.72, pi)
    const r = 0.299
    for (let j = 0; j < 14; j++)
      tri(
        F.point(0, y + 2.541),
        F.point(r * Math.sin((j * pi) / 7), y + 2.541 + r * Math.cos((j * pi) / 7)),
        F.point(r * Math.sin(((j + 1) * pi) / 7), y + 2.541 + r * Math.cos(((j + 1) * pi) / 7)),
        ivory,
      )
    F.box(0, y + 1.913, 0, 0.719, 0.246, 0.14, blue)
  }
  // Tree grates are centred on the municipal inventory along Jules Ferry.
  for (let [u, v] of [
    [-136.9, -10.4],
    [-83.5, -10.2],
    [-93.9, -10.2],
    [-64.7, -10.1],
    [-54.2, -10],
    [-110.3, -10.4],
    [-118.3, -10.3],
    [-93.9, -4.5],
    [-64.6, -4.4],
    [-110.5, -4.6],
    [-54.3, -4.5],
    [-136.9, -4.6],
    [-118.4, -4.7],
    [-83.5, -4.5],
  ]) {
    const y = level(u, v)
    b(u, y - 0.132, v, 1.811, 0.189, 1.841, 0x73624a)
    b(u, y + 0.051, v, 1.744, 0.016, 1.768, 0x49493c)
    for (let j = -4; j <= 4; j++) {
      b(u + j * 0.182, y + 0.062, v, 0.041, 0.022, 1.767, steel)
      b(u, y + 0.062, v + j * 0.182, 1.77, 0.022, 0.052, steel)
    }
  }
  for (let u of [-150.86, -125.94, -99.01, -70.309, -48.82]) {
    lamp(u, -10.246, level(u, -10.246))
    b(u, level(u, -4.6) + 0.396, -4.6, 2.46, 0.119, 0.484, 0x81715e)
    for (let s of sides) b(u + s * 0.856, level(u, -4.6) - 0.087, -4.6, 0.19, 0.54, 0.316, dark)
  }
  for (let v of [14.91, 27.31, 38.88, 50.86]) lamp(-159.17, v, 33.06)
  for (let u of [-136.41, -89.32, -12.71, 41.45, 84.21, 129.31]) lamp(u, 54.92, level(u, 54.92), 4.786)
  // Low stops on the upper forecourt and bicycles near the south entrance.
  for (let j = 0; j < 9; j++) column(-159.6, 9.46 + j * 4.94, 32.879, 1.026, 0.098, steel)
  for (let j = 0; j < 5; j++) {
    const x = -157.2 + j * 0.74,
      y = 33.013 + 0.02 * j
    for (let z of [38.26, 39.39]) {
      for (let i = 0; i < 10; i++) {
        const pt = (a) => [
          x,
          y + 0.354 + 0.354 * Math.sin((a * pi) / 5),
          z + 0.354 * Math.cos((a * pi) / 5),
        ]
        rod(pt(i), pt(i + 1), 0.031, dark, 4)
      }
      rod([x, y + 0.354, z], [x, y + 0.699, 38.764], 0.026, steel)
    }
    rod([x, y + 0.354, 38.26], [x, y + 0.922, 38.426], 0.027, steel)
    rod([x, y + 0.943, 38.426], [x, y + 0.866, 39.002], 0.033, 0x3f5872)
    rod([x - 0.214, y + 1.038, 38.384], [x + 0.214, y + 1.038, 38.384], 0.027, dark)
    b(x, y + 0.883, 39.023, 0.158, 0.067, 0.182, dark)
  }
}
function traveller(person, u, v, y, caseColor = 0) {
  person(...f.p(u, v), y, true)
  if (caseColor) {
    b(u + 0.389, y + 0.051, v, 0.281, 0.576, 0.333, caseColor)
    for (let s of sides) {
      b(u + 0.398, y + 0.62, v + s * 0.076, 0.022, 0.217, 0.022, steel)
      b(u + 0.39, y + 0.007, v + s * 0.105, 0.113, 0.091, 0.058, dark)
    }
    b(u + 0.396, y + 0.822, v, 0.041, 0.048, 0.196, dark)
  }
}
function passengers(person) {
  if (!person) return
  tier(1)
  const cases = [0x486780, 0xa13238, 0x414240, 0xb78c49]
  for (let j = 0; j < 57; j++) {
    const u = -144.93 + j * 3.287,
      v = ridge + 3.177 * Math.sin(j * 9.29 + 1)
    traveller(person, u, v, 33.382, j % 3 === 0 ? cases[j % 4] : 0)
    if (j % 7 === 0) traveller(person, u + 1.18, v + 0.66, 33.38)
  }
  for (let [u, v] of [
    [-1, -5.552],
    [3.01, -5.887],
    [3.76, -5.422],
    [6.048, -5.322],
    [11.483, -8.889],
    [-7.98, -8.264],
    [-10.916, -8.113],
    [18.82, -7.84],
    [-23.4, -8.465],
    [23.39, -7.68],
    [11.42, -5.168],
    [-1.913, -9.13],
    [-4.64, -7.724],
    [-29, -8.25],
    [-62.33, -3.92],
    [-66.2, -4.136],
    [-78.1, -6.11],
    [-104.9, 2.156],
    [-103, 1.647],
    [-125.41, -3.016],
    [-130, -7.1],
    [-96, -2.1],
  ]) {
    traveller(person, u, v, level(u, v), u > 5 ? cases[Math.round(Math.abs(u)) % 4] : 0)
  }
  for (let j = 0; j < 13; j++) {
    const u = -157 + j * 0.546,
      v = 13.6 + 2.99 * j
    traveller(person, u, v, 32.964 + 0.028 * (u + 162.5), j % 2 ? cases[j % 4] : 0)
  }
  for (let [u, v] of [
    [47.34, 30.6],
    [49.39, 29.72],
    [55.26, 30.19],
    [60.31, 17.08],
    [51.22, 43.36],
    [51.04, 38.49],
    [57.1, 22.98],
    [53.15, 18.91],
    [52.53, 18.46],
    [58.36, 20.64],
    [59.21, 19.66],
    [61.86, 35.39],
  ]) {
    traveller(person, u, v, 33.454, v > 29 ? cases[Math.round(u) % 4] : 0)
  }
  for (let [u, v] of [
    [66.3, 24.5],
    [65.15, 24.1],
    [75.93, 22.15],
    [76.89, 21.89],
    [83.26, 24.54],
    [85.89, 24.66],
    [90.03, 22.601],
    [95.9, 24.2],
    [60.82, 11.08],
    [88.46, 11.9],
    [65.32, 35.09],
    [-36.72, 10.1],
    [16.8, 21.3],
    [39.2, 22.06],
    [-108.6, 22.2],
  ]) {
    traveller(person, u, v, platformLevel(u) + 0.01, u < 0 ? 0 : cases[Math.floor(u) % 4])
  }
  tier(0)
}

// Pont de Sète spans both the lines at Place Gibert and the train tracks.
// A solid deck with independent edge beams avoids tessellating a 6 m cliff.
function pontSete() {
  const spans = [
    [-51, -176.632, 29.84, -165.42],
    [-45, -176.46, 30.58, -165.61],
    [-38, -176.22, 30.95, -165.7],
    [-31, -176.13, 31.363, -165.77],
    [-23, -175.85, 31.676, -165.54],
    [-12, -175.54, 32.029, -165.22],
    [0.1, -175.098, 32.45, -163.29],
    [7.7, -174.74, 32.68, -162.419],
    [23.62, -173.844, 32.767, -162.414],
    [29.43, -173.26, 32.77, -162.373],
    [34.35, -172.91, 32.74, -162.43],
    [43.94, -172.29, 32.678, -162.47],
    [53.36, -171.75, 32.549, -162.42],
    [60, -171.13, 32.413, -162.01],
    [71, -170.22, 31.426, -160.361],
    [78, -169.542, 30.74, -160.325],
  ]
  for (let i = 1; i < spans.length; i++) {
    const [v, x, y, right] = spans[i - 1],
      [z, q, h, right2] = spans[i]
    const left = x - 9.43,
      left2 = q - 9.43
    const edge = (k, upper) =>
      k === 0 ? (upper ? left2 : left) : k === 1 ? (upper ? right2 : right) : (upper ? q : x) + k
    const pt = (t, k, o = 0) => {
      const X = edge(k, false),
        Q = edge(k, true)
      const a = (Y) => (Math.abs(Y) > 6.26 ? 0.107 : 0)
      const end = k === 1 && z > 0.07 && z < 60 ? 32.94 : h + a(Q - q),
        start = k === 1 && v > 0.07 && v < 60 ? 32.94 : y + a(X - x)
      return p(mix(X, Q, t), mix(start, end, t) + o, mix(v, z, t))
    }
    const band = (l, r, c, y = 0, m = 251) => {
      quad(pt(0, l, y), pt(1, l, y), pt(1, r, y), pt(0, r, y), c, m)
    }
    band(0, -6.441, 0xb7b2a2, 0.024, 250)
    band(-6.441, -6.213, ivory, 0.042)
    band(-6.213, 6.255, 0x60646a)
    band(6.255, 6.481, ivory, 0.046)
    band(6.481, 1, 0xc5bdb3, 0.015, 250)
    band(-1.212, 1.322, 0x9b685e, 0.024)
    for (let k of [-6.13, -1.31, 1.42, 6.15]) band(k - 0.051, k + 0.051, 0xdddcd5, 0.038)
    for (let k of [0, 1]) {
      quad(pt(0, k, 0.023), pt(1, k, 0.023), pt(1, k, -0.868), pt(0, k, -0.868), 0xbcb6af, 250)
      if (k === 0 || v < 0 || v > 53) {
        beam(pt(0, k, 0.117), pt(1, k, 0.117), 0.188, metal, 5)
        beam(pt(0, k, 1.19), pt(1, k, 1.19), 0.077, steel, 5)
        for (let j = 0; j < Math.ceil((z - v) / 0.554); j++) {
          const t = j / Math.ceil((z - v) / 0.554)
          beam(pt(t, k, 0.14), pt(t, k, 1.19), 0.042, steel, 4)
        }
      }
    }
    quad(pt(0, 0, -0.864), pt(1, 0, -0.864), pt(1, 1, -0.864), pt(0, 1, -0.864), 0x767677)
    if (v === 29.43 || v === -51) {
      for (let k = 0; k < 14; k++) band(-5.86 + k * 0.866, -5.41 + k * 0.866, ivory, 0.063)
    }
    if (v === 7.7 || v === 23.62 || v === 53.36 || v === -31) {
      for (let t of [left + 0.8, right - 0.82]) b(t, 25.8, v, 0.891, y - 26.294, 1.297, 0x8c8b87, 250)
    }
    if (i % 2 === 0) lamp(left + 0.861, v, y + 0.1)
  }
}
function surroundings() {
  // The street is higher than platform F. A coping and a narrow planted
  // strip run between the rails and the façades of rue des Deux-Ponts.
  for (let x = -158; x < 140; x += 6) {
    const q = x + 6,
      y = level(x, 55.94),
      h = level(q, 55.94)
    abutment(x, q, 52.84, 55.583, 52.84, 55.583, y + 0.024, h + 0.024, 25.493, 0xb1aca3)
    if (x > -55 && x < -29) continue
    const z = 53.69
    rod([x, y + 0.088, z], [q, h + 0.088, z], 0.194, 0xb4a898, 5)
    for (let j = 0; j < 6; j++) {
      const u = x + j + 0.42
      const k = Math.sin(u * 0.997)
      if (k < -0.68) continue
      column(u, z, mix(y, h, j / 6), 0.418 + 0.135 * k, 0.406, k > 0.36 ? 0x536333 : 0x798044, 7)
    }
  }
  {
    const u = 107.2,
      v = 46,
      z = 37.5
    column(u, v, 26.63, 7.437, 0.216, 0x574136)
    for (let i = 0; i < 15; i++) {
      const t = (pi * i) / 7.5,
        x = u + Math.cos(t) * 2.47,
        w = v + Math.sin(t) * 2.48
      rod([u, 29, v], [x, 34, w], 0.161, 0x615347)
      lathe(
        ...p(x, z - 5.71 + 0.774 * Math.sin(52 * t), w),
        [
          [0, 0],
          [1.152, 0.478],
          [1.642, 1.807],
          [1.316, 3.641],
          [0, 4.856],
        ],
        i % 2 ? 0x566332 : 0x546333,
        7,
      )
      for (let j = 0; j < 4; j++) {
        const X = x + 0.828 * Math.cos(2.733 * t + j),
          W = w + 0.841 * Math.sin(2.884 * t - j),
          H = z - 4.87 + Math.sin(3.286 * t + j) * 1.28 + j * 0.498
        lathe(
          ...p(X, H, W),
          [
            [0, 0],
            [1.241, 0.926],
            [1.177, 2.138],
            [0, 2.986],
          ],
          tint(0x63753c, 0.816 + 0.288 * Math.cos(16.382 * t + j)),
          6,
        )
      }
    }
  }
}

// White cut-out station lettering and the small commercial signs behind
// the colonnade. Each glyph is made from straight strokes in a 4 by 6 grid.
const lettering = {
  A: ['0602204246', '0343'],
  B: ['06003041423303', '033344453606'],
  C: ['401001051646'],
  D: ['06003041453606'],
  E: ['40000646', '0333'],
  F: ['400006', '0333'],
  I: ['0040', '2026', '0646'],
  L: ['000646'],
  N: ['06004640'],
  O: ['103041453616050110'],
  R: ['06003041423303', '2346'],
  S: ['40100102133344453606'],
  Y: ['002340', '2326'],
}
function strokes(F, str, u, v, y, height, col = white) {
  const unit = height / 6
  for (let i = 0; i < str.length; i++) {
    const x = u + (i * 6 - (str.length * 6 - 2) / 2) * unit
    for (let path of lettering[str[i]]) {
      const xy = (k) => F.point(x + Number(path[k]) * unit, y + height - Number(path[k + 1]) * unit, v)
      for (let k = 2; k < path.length; k += 2) beam(xy(k - 2), xy(k), 0.476 * unit, col, 5)
    }
  }
}
function wayfinding() {
  for (let [u, sign, c] of [
    [-19.11, 'RELAY', 0xb82433],
    [14.95, 'CASINO', 0x40362f],
  ]) {
    front.box(u, 29.65, 6.939, 1.965, 0.461, 0.143, c)
    strokes(front, sign, u, 7.027, 29.743, 0.271)
  }
  for (let u of [-100, -52, -14.5, 30.5]) {
    for (let v of [26.11, 36.79]) {
      for (let s of sides) {
        const F = facing(u, v, (-s * pi) / 2)
        F.box(0, 35.89, 0.035, 0.879, 1.74, 0.063, dark)
        const label = v > 30 ? (u < -90 ? 'F' : u < 0 ? 'E' : 'D') : u < -90 ? 'C' : u < 0 ? 'B' : 'A'
        strokes(F, label, 0, 0.073, 36.53, 0.507, white)
        for (let j of [-1, 1])
          beam(F.point(0, 36.225, 0.078), F.point(j * 0.155, 36.39, 0.078), 0.022, white, 4)
        F.box(0, 36.225, 0.087, 0.046, 0.294, 0.026, white)
        F.box(0, 37.193, 0.087, 0.578, 0.128, 0.028, blue)
      }
      b(u, 37.61, v, 0.079, 3.713, 0.075, steel)
    }
  }
  for (let x of [-79.1, -33.02, 2.81, 51.3, 82.06]) {
    for (let i = 1; i <= 6; i++) {
      if (x > 51 && i > 3) continue
      const v = lineAt(x, i) + (i % 2 ? -2.732 : 2.732),
        y = platformLevel(x)
      const sign = facing(x, v, -pi / 2)
      sign.box(0, y + 2.288, 0, 0.642, 0.684, 0.168, blue)
      sign.box(0, y + 2.938, 0, 0.094, x < 60 ? 2.75 : 0.507, 0.11, steel)
      if (x >= 60) {
        sign.box(-0.325, y, 0, 0.075, 3.424, 0.132, steel)
        sign.box(-0.162, y + 3.346, 0, 0.413, 0.072, 0.116, steel)
      }
      for (let s of sides)
        strokes(facing(x + s * 0.095, v, (-s * pi) / 2), 'ABCDEF'[i - 1], 0, 0, y + 2.44, 0.35)
    }
  }
}
