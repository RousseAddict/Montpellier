import { frame, tier, quad, beam, lathe, sin, cos, g, tint, polygon } from './mesh.mjs'
import {
  elevation,
  windowBay,
  course,
  balcony,
  panelDoor,
  wallLight,
  ivory,
  buff,
  both,
  iron,
  column,
} from './dressed-stone.mjs'
import { glass } from './heritage.mjs'
import { letters } from './signs.mjs'

// CityGML wall, bays, storeys including street level, frontage and optional sign.
// Faces are selected before merging walls. Courtyard sides must not pick up
// projecting shopfronts or apartment textures from neighbouring streets.
const foch = {
  B145683: [[12, 6, 4, 'court']],
  B138137: [[5, 3, 4, 'stone']],
  B138263: [
    [17, 2, 4],
    [26, 1, 4],
    [27, 1, 4],
    [28, 1, 4],
  ],
  B145681: [[127, 4, 4, 'shop', 107]],
  B138064: [[26, 5, 4]],
  B138268: [[13, 4, 5, 'shop', 108]],
  B138055: [
    [0, 1, 4],
    [5, 1, 4],
    [8, 4, 4, 'shop', 109],
  ],
  B138300: [[56, 2, 3, 'shop', 110]],
  B138175: [[0, 2, 4, 'shop', 111]],
  B138045: [[101, 3, 4, 'shop', 112]],
  B138288: [[64, 6, 4]],
  B138062: [
    [89, 5, 4, 'shop', 113],
    [88, 2, 4],
  ],
  B138131: [
    [12, 3, 3],
    [11, 1, 3],
  ],
  B137086: [
    [560, 3, 4],
    [536, 4, 4],
    [585, 7, 4],
  ],
  B137046: [
    [16, 11, 4, 'shop', 114],
    [57, 1, 4],
  ],
  B137056: [
    [116, 3, 4],
    [109, 1, 4],
  ],
  B136446: [
    [64, 6, 4, 'shop', 115],
    [63, 1, 4],
  ],
  B137107: [
    [49, 6, 4, 'shop', 116],
    [50, 1, 4],
  ],
  B136602: [[23, 4, 4, 'shop', 117]],
  B136842: [
    [12, 4, 4, 'shop', 118],
    [13, 1, 4],
  ],
  B137162: [[23, 2, 4, 'shop', 119]],
  B136888: [[17, 3, 4, 'shop', 120]],
}
const garden = {
  B138296: [
    [16, 4, 2],
    [18, 1, 2],
    [9, 1, 2],
    [13, 2, 2],
    [22, 1, 2],
  ],
  B138080: [
    [1, 4, 1],
    [43, 4, 1],
    [29, 6, 3, 'stone'],
    [44, 5, 2],
  ],
  B138298: [
    [59, 5, 2],
    [66, 5, 3],
    [34, 9, 3, 'stone'],
  ],
  B138233: [[5, 3, 1]],
  B138245: [[8, 2, 4]],
  B138285: [
    [8, 2, 3],
    [11, 2, 3],
    [21, 3, 1, 'restaurant', 106],
    [47, 1, 3],
    [34, 2, 2],
  ],
  B138059: [
    [8, 2, 1],
    [3, 2, 2],
  ],
  B138249: [[7, 2, 4]],
  B138056: [[3, 2, 4]],
  B138297: [
    [2, 4, 1],
    [12, 4, 3],
  ],
  B138075: [
    [10, 3, 4],
    [11, 2, 5],
  ],
}
const square = {
  B140042: [[29, 10, 4, 'shop']],
  B140098: [[10, 5, 4, 'shop']],
  B107491: [[12, 7, 5, 'shop']],
  B107371: [[19, 1, 4, 'shutters']],
  B139984: [
    [9, 2, 3, 'clay'],
    [14, 2, 2, 'club', 103],
    [16, 2, 2, 'arch'],
    [18, 3, 2, 'clay'],
    [13, 2, 2, 'clay'],
    [30, 2, 2, 'clay'],
    [23, 1, 2, 'clay'],
  ],
  B139999: [
    [15, 4, 3, 'clay'],
    [23, 4, 3, 'shop', 104],
    [33, 4, 3, 'shop'],
  ],
  B139985: [
    [6, 4, 4, 'shutters'],
    [7, 1, 4, 'shutters'],
  ],
  B139997: [
    [18, 5, 4, 'shop', 105],
    [19, 1, 4, 'shutters'],
    [21, 2, 4, 'shutters'],
  ],
  B140000: [
    [24, 2, 4, 'cafe'],
    [29, 2, 3, 'restaurant', 121],
    [59, 3, 4, 'cafe'],
    [19, 1, 1, 'shutters'],
    [33, 2, 2, 'shutters'],
  ],
  B140028: [
    [1, 1, 4, 'shutters'],
    [9, 1, 4, 'shutters'],
    [10, 1, 4, 'shutters'],
  ],
  B139970: [
    [8, 3, 2, 'arch'],
    [15, 2, 2, 'arch'],
  ],
  B140039: [
    [45, 5, 4, 'shop'],
    [46, 5, 4, 'shop'],
  ],
}
export const frontGroups = { foch, garden, square }
const finishes = [0xd1bd9c, 0xe7dac5, 0xcabbac, 0xe5c7a5, 0xe6d7bf, 0xd5cbbb]
const joinery = [0x394743, 0x6f5150, 0x657572, 0x4c5962, 0x706350]
const shops = [0x333938, 0x34434e, 0x654637, 0x453c39, 0x2d4843, 0x683e39]

export function streetLevel(f, x, y, width, lintel, shade, awning) {
  const b = f.box,
    h = lintel - y
  b(x, y, 0.078, width - 0.072, h, 0.141, shade)
  glass(f, x, y + 0.247, 0.19, width - 0.327, h - 0.858, 3, 2, 0x333d40)
  for (let s of both) {
    b(x + s * (width * 0.5 - 0.143), y, 0.166, 0.191, h, 0.241, shade)
    b(x + s * (width * 0.5 - 0.148), y, 0.217, 0.261, 0.386, 0.291, tint(shade, 1.19))
    b(x + s * width * 0.185, y + 0.171, 0.225, 0.057, h - 0.735, 0.084, shade)
    b(x + s * 0.091, y + 1, 0.294, 0.029, 0.537, 0.037, 0xb99e68)
  }
  b(x, lintel - 1.342, 0.217, width - 0.239, 0.064, 0.095, shade)
  b(x, lintel - 0.594, 0.203, width, 0.597, 0.263, shade)
  b(x, lintel - 0.607, 0.296, width, 0.055, 0.143, 0x9f8c69)
  if (awning) {
    const q = (s, h, v) => f.point(x + s * width * 0.495, lintel + h, v)
    quad(q(-1, -0.69, 0.243), q(1, -0.69, 0.243), q(1, -1.2, 1.376), q(-1, -1.2, 1.376), tint(shade, 1.49))
    b(x, lintel - 1.39, 1.374, width - 0.043, 0.199, 0.054, tint(shade, 1.28))
    for (let s of both) beam(q(s, -1.478, 0.208), q(s, -1.21, 1.353), 0.021, iron)
  }
}
export function railing(f, u, y, w, full) {
  const depth = full ? 0.837 : 0.462
  f.box(u, y - 0.152, depth * 0.5, w + 0.094, 0.181, depth + 0.063, buff)
  f.box(u, y - 0.038, depth * 0.5, w + 0.134, 0.071, depth + 0.125, ivory)
  const pieces = Math.ceil(w / 10)
  for (let k = 0; k < pieces; k++)
    balcony(f, u + w * ((k + 0.5) / pieces - 0.5), y + 0.016, depth, w / pieces)
  const n = Math.max(2, Math.ceil(w / 1.417))
  for (let i = 0; i < n; i++) {
    const x = u + w * ((i + 0.5) / n - 0.5)
    f.box(x, y - 0.312, 0.224, 0.176, 0.36, 0.443, buff)
    f.box(x, y - 0.158, 0.273, 0.244, 0.106, 0.558, ivory)
  }
}
export function dress(f, n, levels, cap, style, sign, seed, grand) {
  const w = f.w,
    base = f.grade(0),
    pitch = (w - 0.32) / n,
    B = f.box
  const coat = finishes[seed % finishes.length],
    trim = joinery[seed % joinery.length]
  const shop = ['shop', 'cafe', 'restaurant', 'club'].includes(style)
  const portico = ['arch', 'club', 'clay', 'restaurant'].includes(style)
  const contrast = style === 'clay' || style === 'club'
  const shade =
    style === 'club'
      ? 0x47433c
      : style === 'restaurant'
        ? 0x714a36
        : sign === 120
          ? 0x1c5240
          : shops[seed % 6]
  const start = Math.max(base, f.low),
    first = Math.min(cap - 0.57, start + (grand ? 4.5 : 3.79))
  const gap = (cap - 0.62 - first) / Math.max(levels - 1, 1)
  if (cap - start < 2.48 || pitch < 1.39) return
  B(
    0,
    start - 0.62,
    0.009,
    w - 0.011,
    cap - start + 0.586,
    0.103,
    coat,
    grand || style === 'stone' ? 250 : 251,
  )
  if (contrast)
    for (let k of both)
      B(k * (w / 2 - 0.558), start - 0.148, 0.086, 0.763, cap - start - 0.454, 0.058, 0xc88369)
  if (w > 4.81) {
    for (let s of both) {
      const u = s * (w / 2 - 0.177)
      if (grand)
        for (let i = 0; i < Math.floor((cap - start) / 0.548); i++)
          B(u, start + i * 0.548, 0.078, i % 2 ? 0.288 : 0.433, 0.51, 0.191, ivory, 250)
      else B(u, start - 0.45, 0.089, 0.252, cap - start, 0.142, buff, 250)
      if (s === 1) beam(f.point(u, base, 0.274), f.point(u, cap - 0.3, 0.274), 0.059, 0x817e71, 7)
    }
  }
  course(f, cap - 0.579, w - 0.153, 0, 0, grand && w > 5.4)
  if (levels > 1) B(0, first - 0.303, 0.111, w, 0.224, 0.354, ivory)
  const door = n > 2 && !portico ? seed % n : -1
  for (let j = 0; j < n; j++) {
    const x = (j - (n - 1) * 0.5) * pitch,
      y = Math.max(f.grade(x) - 0.126, f.low - 0.15)
    const h = first - y - 0.721,
      bay = Math.min(pitch * 0.577, grand ? 1.71 : 1.489)
    if (h > 1.4) {
      if (portico) {
        const a = Math.min(pitch - 0.788, 3.045)
        windowBay(f, x, y + 0.13, 0.15, a, h - 0.205, 'arch', 0x374344, 0x6b6360)
        B(x, y + 0.157, 0.242, 0.087, h - 0.438, 0.065, trim)
      } else if (j === door) {
        panelDoor(f, x, y, 0.141, Math.min(2.149, pitch - 0.428), h, trim)
        if (grand) wallLight(f, x, y + h + 0.081, 0.21)
      } else if (shop)
        streetLevel(f, x, y, pitch, first - 0.455, shade, style === 'cafe' || (seed + j) % 7 === 1)
      else windowBay(f, x, y + 0.504, 0.145, bay, Math.max(1.21, h - 0.67), grand ? 'cap' : 'bars', 0x495965)
    }
    for (let i = 1; i < levels; i++) {
      const y = first + (i - 1) * gap,
        high = gap - (grand ? 1.124 : 0.994)
      if (high < 1.015) continue
      const ornament =
        grand && i === 1 && j % 2 === seed % 2 && gap > 3.749 ? 'gable' : grand && i < 3 ? 'cap' : 'plain'
      const low = y + (grand ? 0.16 : 0.421)
      windowBay(f, x, low, 0.153, bay, high, ornament, 0x4f616c, grand ? 0xaca595 : 0xd7cfb7)
      if (grand) {
        if (i !== 1 && !(i === levels - 1 && levels >= 4)) railing(f, x, low - 0.086, bay + 0.475, false)
        if (i === 1 && pitch > 2.74) {
          for (let s of both)
            B(x + s * (bay * 0.5 + 0.237), low + 0.03, 0.261, 0.104, high - 0.07, 0.096, ivory)
          B(x, low + high + 0.03, 0.245, 0.248, 0.328, 0.183, ivory)
        }
      } else if (contrast) {
        B(x, low + 0.013, 0.257, 0.077, high, 0.053, trim)
        if (i === 1) balcony(f, x, low, 0.391, bay + 0.273)
      } else if (pitch > bay + 1.064) {
        for (let s of both) {
          const u = x + s * (bay / 2 + 0.429)
          B(u, low, 0.141, 0.479, high, 0.132, trim, 248)
          for (let k of [0.134, high - 0.163]) B(u, low + k, 0.227, 0.487, 0.063, 0.056, tint(trim, 0.81))
        }
      }
    }
  }
  if (grand && levels >= 3 && w > 2.28) {
    railing(f, 0, first + 0.074, w - 0.19, true)
    if (levels >= 4) railing(f, 0, first + (levels - 2) * gap + 0.074, w - 0.26, true)
  }
  if (sign) {
    const span = Math.min(w - 0.23, sign === 103 ? 5.18 : 5.71)
    const y = first - 0.95
    if (portico) B(0, y - 0.055, 0.403, span + 0.132, 0.53, 0.168, shade)
    else B(0, y - 0.027, 0.368, span + 0.087, 0.489, 0.078, shade)
    letters(f, 0, y + 0.029, portico ? 0.497 : 0.423, span * 0.841, 0.354, sign)
  }
}
export function segment(r, tx, tz) {
  const [x, , z] = r[0]
  const [a, , c] = r.reduce((p, q) =>
    Math.hypot(p[0] - x, p[2] - z) > Math.hypot(q[0] - x, q[2] - z) ? p : q,
  )
  const wall =
    (a - x) * (tz - z) - (c - z) * (tx - x) > 0 ? elevation([x, z], [a, c]) : elevation([a, c], [x, z])
  wall.low = Math.min(...r.map((p) => p[1]))
  return wall
}
export function ecussonFronts(id, faces) {
  const major = foch[id],
    yard = garden[id],
    sections = major || yard || square[id]
  if (!sections) return faces
  const handled = new Set()
  tier(1)
  for (const [index, n, levels, style = major ? 'shop' : 'shutters', sign] of sections) {
    const [kind, [r]] = faces[index]
    if (kind !== 'W') throw Error('Missing surveyed wall ' + id + ' / ' + index)
    let [tx, tz] = yard ? [-451, -449] : [-145, 185]
    const x = r.reduce((a, p) => a + p[0] / r.length, 0)
    if (major) {
      tx = x
      tz = -282 + (x + 252) * 0.092
      if (id === 'B138263' && index >= 26) tx = -462
      if (id === 'B138137') tx = -475
      if (id === 'B137086' && index === 536) tx = -482
      if (id === 'B137086' && index === 585) tx = -426
    } else if (yard) {
      if ((index === 29 && id === 'B138080') || (index === 34 && id === 'B138298')) tz = -499
      if (id === 'B138298' && index === 66) tx = -392
    } else {
      if ((id === 'B139984' && [18, 13, 23, 30].includes(index)) || id === 'B139997') tz = 220
      if ((id === 'B139999' && index === 23) || (id === 'B139984' && [13, 30].includes(index))) tx = -102
      if ((id === 'B139999' && index === 33) || (id === 'B140028' && index !== 1)) tz = 151
      if (id === 'B140039' && index === 46) tx = -92
    }
    if (['B140042', 'B140098', 'B107491', 'B107371'].includes(id)) {
      tx = x
      tz = 185 - (x + 101) / 0.746
    }
    const wall = segment(r, tx, tz)
    dress(wall, n, levels, Math.max(...r.map((p) => p[1])), style, sign, Number(id.slice(1)) + index, !!major)
    handled.add(index)
  }
  if (id === 'B137086') corner(faces, handled)
  tier(0)
  return faces.map(([k, r], i) => {
    if (id === 'B137086' && k === 'W' && i >= 612 && i <= 621 && i !== 619) {
      const [x, , z] = r[0][0],
        [a, , c] = r[0][1]
      polygon(r, ([u, y, v]) => [(u - x) * (a - x) + (v - z) * (c - z), y], 0x495466, 251)
      return ['modelled', r]
    }
    if (k === 'R') {
      const points = r[0],
        high = Math.max(...points.map((q) => q[1])),
        flat = high - Math.min(...points.map((q) => q[1])) < 0.18
      const zinc = id === 'B137086' && high > 68.1
      polygon(
        r,
        ([x, y, z]) => [x, z],
        zinc ? 0x4a5465 : flat ? 0xb9ab98 : 0xc48261,
        zinc ? 251 : flat ? 250 : 249,
      )
      return ['modelled', r]
    }
    return handled.has(i) ? ['S', r] : [k, r]
  })
}

// The rounded corner opposite the courthouse is split into ten short surveyed
// chords. Treat these as one facade, with continuous curved iron balconies.
function corner(faces, handled) {
  const line = []
  for (let i = 518; i <= 526; i++) {
    const [, [r]] = faces[i]
    const [x, , z] = r[0],
      [a, , c] = r[1]
    if (i === 518) line.push([a, c])
    line.push([x, z])
    handled.add(i)
  }
  const sections = line.slice(1).map((v, i) => elevation(v, line[i]))
  for (let w of sections) {
    for (let [y, h, d, col] of [
      [50.01, 4.125, 0.125, 0xc3b7a4],
      [54.12, 0.313, 0.675, ivory],
      [58.42, 0.167, 0.479, ivory],
      [62.18, 0.169, 0.47, ivory],
      [65.698, 0.224, 0.719, ivory],
      [68.17, 0.29, 0.677, buff],
      [68.451, 0.215, 0.914, paleStone],
    ]) {
      w.box(0, y, d * 0.433, w.w + 0.194, h, d, col, 250)
    }
    for (let y of [54.41, 65.91, 58.58]) {
      w.box(0, y - 0.09, 0.437, w.w + 0.354, 0.182, 1.024, ivory)
      const span = w.w + 0.242
      for (let h of [0, 0.93]) w.box(0, y + h, 0.926, span, 0.066, 0.084, iron)
      quad(
        w.point(-span / 2, y, 0.919),
        w.point(span / 2, y, 0.919),
        w.point(span / 2, y + 0.909, 0.919),
        w.point(-span / 2, y + 0.909, 0.919),
        iron,
        8,
        0,
        0,
        Math.round(span / 0.409),
        1,
      )
    }
  }
  const corners = [
    [-463.35, -288.35, 1.875],
    [-461.54, -291.69, 2.417],
    [-458.64, -292.88, 3.03],
    [-456.05, -292.71, 3.256],
  ]
  for (let [x, z, angle] of corners) {
    const w = frame(x, z, angle)
    streetLevel(w, 0, g(x, z) - 0.126, 2.286, 54.06, 0x403833, false)
    for (let [y, h] of [
      [54.537, 3.104],
      [58.691, 2.749],
      [62.513, 2.486],
      [66.031, 1.691],
    ]) {
      windowBay(w, 0, y, 0.155, 1.369, h, y < 58 ? 'gable' : 'cap', 0x394956, 0xc9bda8)
      if (y > 62 && y < 65) balcony(w, 0, y, 0.446, 1.758)
      if (y < 58) for (let s of both) column(w, s * 1.104, y - 0.087, 0.283, h + 0.021, 0.147)
    }
  }
  // Retain the measured dome and add the projecting zinc dormers.
  for (let angle of [1.924, 2.475, 3.073]) {
    const w = frame(-457.66 - 5.83 * sin(angle), -286.83 + 5.83 * cos(angle), angle)
    w.box(0, 68.68, -0.36, 1.926, 2.339, 1.06, 0x515569)
    windowBay(w, 0, 68.869, 0.24, 1.186, 1.878, 'arch', 0x354358, 0xbabdc5)
    for (let j of both) w.box(0.81 * j, 68.649, 0.303, 0.116, 1.76, 0.289, 0xa2a5a8)
  }
  // The mansard runs along the street and round both returns.
  for (const [a, c, count] of [
    [[-446.44, -292.31], [-454.98, -293.13], 3],
    [[-464.37, -286.68], [-468.78, -272.57], 4],
    [[-453.28, -264.23], [-446.44, -292.31], 7],
  ]) {
    const w = elevation(a, c)
    for (let j = 0; j < count; j++) {
      const u = w.w * ((j + 0.5) / count - 0.5)
      w.box(u, 68.67, -0.396, 1.746, 2.411, 1.032, 0x515568)
      windowBay(w, u, 68.937, 0.167, 1.027, 1.736, 'arch', 0x404c59, 0xbebdb5)
      for (let d of both) w.box(u + d * 0.736, 68.709, 0.199, 0.113, 1.746, 0.336, 0xa39e95)
    }
  }
  // The five small upper lights are set back on the steeper west pitch.
  const west = frame(-464.37, -286.68, 1.873)
  for (const u of [2.07, 4.68, 7.48, 10.13, 12.78]) {
    windowBay(west, u, 73.098, -1.976, 0.736, 0.766, 'arch', 0x344050, 0x9da3a7)
  }
  // Oxidised zinc ribs follow the dome's survey contours.
  for (let j = 0; j <= 9; j++) {
    const angle = 1.772 + j * 0.174
    const pt = (x, z, h, r) => [x - r * sin(angle), h, z + r * cos(angle)]
    const ring = [
      pt(-458.51, -287.71, 72.073, 4.371),
      pt(-458.58, -287.91, 73.923, 3.919),
      pt(-458.78, -288.22, 75.041, 3.16),
      pt(-458.91, -288.389, 76.286, 2.117),
      pt(-458.98, -288.52, 77.911, 0.415),
    ]
    for (let i = 1; i < ring.length; i++) beam(ring[i - 1], ring[i], 0.056, 0x93928c)
  }
  lathe(
    -458.98,
    78.05,
    -288.52,
    [
      [0.371, 0],
      [0.36, 0.223],
      [0.152, 0.442],
      [0.207, 0.606],
      [0.087, 0.811],
      [0.032, 1.431],
      [0, 1.643],
    ],
    0x4b4d52,
    12,
  )
}
const paleStone = 0xeee0c9
