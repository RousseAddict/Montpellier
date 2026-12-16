import { frame, polygon, quad, tri, beam, post, lathe, cos, sin, pi, tier, tint } from './mesh.mjs'
import {
  balcony,
  elevation,
  ivory,
  buff,
  both,
  iron,
  panelDoor,
  pediment,
  windowBay,
} from './dressed-stone.mjs'
import { glass } from './heritage.mjs'
import { letters } from './signs.mjs'

// From rue Baudin along the tramway, then round to allée Jules-Milhau.
// The first wall vertex is the left-hand end when looking from the rails.
// Heights are absolute. The street falls by over four metres along this row.
export const amans = {
  B140235: {
    wall: 71,
    stone: 0xe2d1b7,
    clay: 0xc88763,
    axes: [1.94, 5.34, 9.44, 13.6, 17.01],
    levels: [37.58, 40.05, 44.18],
    eave: 48.06,
  },
  B140255: {
    wall: 58,
    stone: 0xe6d8c4,
    clay: 0xbd8062,
    axes: [2.61, 5.09, 8.47, 11.74, 14.19],
    levels: [36.64, 40.72, 44.39],
    eave: 47.98,
  },
  B140245: {
    wall: 43,
    stone: 0xd8c4aa,
    clay: 0xc78a68,
    axes: [1.64, 4.61, 7.56, 10.51, 13.48],
    levels: [35.93, 39.86, 43.47],
    eave: 47.05,
  },
  B140234: {
    wall: 22,
    stone: 0xd1bfa9,
    clay: 0xc67d5b,
    axes: [1.61, 4.84],
    levels: [35.16, 38.83, 42.18],
    eave: 45.46,
  },
  B140240: {
    wall: 9,
    stone: 0xf1e6d3,
    clay: 0xd39979,
    axes: [1.98, 5.65],
    levels: [34.42, 38.13, 41.64],
    eave: 44.93,
  },
  B140246: {
    wall: 21,
    stone: 0xdfccb6,
    clay: 0xca886a,
    axes: [2.05, 6.05],
    levels: [34.41, 37.93, 41.42],
    eave: 44.64,
  },
  B140259: {
    wall: 64,
    stone: 0xd8c7ae,
    clay: 0xc6845d,
    axes: [1.87, 5, 8.15, 11.34, 14.5, 17.65],
    levels: [33.85, 37.13, 40.27, 43.27],
    eave: 45.95,
  },
}
const shadow = 0x8e8172,
  slate = 0x454e5c,
  lead = 0x818993,
  chalk = 0xe8ddc8,
  green = 0x264037
function surveyFrame(r, reverse = false) {
  const [x, , z] = r[0],
    far = ([u, , v]) => Math.hypot(x - u, z - v)
  const [a, , b] = r.reduce((s, p) => (far(p) > far(s) ? p : s))
  const f = reverse ? elevation([a, b], [x, z]) : elevation([x, z], [a, b])
  f.glassMaterial = 170
  return f
}
export function bow(f, u, y, v, r, rise, color, thickness) {
  const p = (i, d) => f.point(u + cos((i * pi) / 16) * (r + d), y + sin((i * pi) / 16) * (rise + d), v)
  for (let i = 0; i < 16; i++) {
    quad(p(i, 0), p(i + 1, 0), p(i + 1, thickness), p(i, thickness), color)
    if (i % 4 === 0) beam(p(i, 0), p(i, thickness), 0.012, shadow, 4)
  }
}
// Construct an opening with a set-back sash, transom, sill and jambs.
// The glazing is separate from the limestone and has its own night material.
export function sash(f, u, y, v, w, h, joinery, seed) {
  const b = f.box
  b(u, y - 0.037, v - 0.034, w + 0.133, h + 0.085, 0.11, 0x514d45)
  glass(f, u, y, v + 0.039, w, h, 1, 1, [0x354662, 0x705659, 0x476985, 0x8d7579, 0x546379][seed % 5])
  for (const s of both) {
    b(u + s * (w / 2 + 0.103), y - 0.08, v + 0.027, 0.143, h + 0.175, 0.24, ivory)
    b(u + s * (w / 2 + 0.187), y - 0.093, v + 0.022, 0.043, h + 0.211, 0.29, buff)
    b(u + s * (w / 2 - 0.029), y, v + 0.086, 0.069, h, 0.078, joinery)
  }
  for (const z of [0, h - 0.069]) b(u, y + z, v + 0.069, w, 0.072, 0.11, joinery)
  b(u, y, v + 0.091, 0.064, h, 0.076, joinery)
  const t = h < 1.6 ? 0.54 : 0.73
  b(u, y + h * t, v + 0.095, w, 0.061, 0.078, joinery)
  if (h > 1.3 && seed !== 2) {
    for (let s of both) {
      const folds = seed === 3 ? 6 : seed === 4 ? 4 : 2
      for (let j = 0; j < folds; j++) {
        const l = j * 0.035 + 0.058,
          shade = tint(seed === 4 ? 0xbab5a4 : 0x998e84, j % 2 ? 0.79 : 1.02)
        const top = h * (1 - (j / folds) * 0.123)
        const q = (side, t, depth) =>
          f.point(u + s * (w / 2 - l - side * 0.036 - (1 - t) * 0.031), y + top * t, v + depth)
        quad(q(0, 0, 0.064), q(1, 0, 0.071), q(1, 1, 0.071), q(0, 1, 0.064), shade)
      }
    }
  }
  if (h > 2.1) b(u, y + 0.21, v + 0.095, w, 0.047, 0.068, joinery)
  b(u, y - 0.16, v + 0.052, w + 0.54, 0.16, 0.37, ivory)
  b(u, y + h, v + 0.016, w + 0.506, 0.16, 0.262, chalk)
  tier(2)
  for (let s of both) b(u + s * 0.066, y + 0.47 * h, v + 0.146, 0.023, 0.143, 0.047, 0x9a754d)
  tier(1)
}
export function volute(f, u, y, v, s, size) {
  const p = (t) =>
    f.point(
      u + s * size * (0.45 + (0.505 - 0.054 * t) * cos(t)),
      y + size * (0.49 + (0.505 - 0.054 * t) * sin(t)),
      v,
    )
  for (let i = 0; i < 16; i++) beam(p(i * 0.475), p((i + 1) * 0.475), size * 0.094, ivory, 6)
  beam(p(0.9), f.point(u, y + size * 1.93, v - 0.045), size * 0.111, buff, 6)
  beam(
    f.point(u + s * size * 0.13, y + 0.026, v),
    f.point(u + s * size * 1.11, y + 0.026, v),
    size * 0.093,
    ivory,
    5,
  )
}
// The surveyed dormer boxes intersect the steep pitch. Remove those
// boxes and construct cheeks running from the architrave to the roof.
export function dormer(f, u, eave, width, centre = false) {
  const b = f.box,
    p = f.point,
    r = width * 0.5,
    y = eave + 0.265,
    h = centre ? 2.302 : 1.91,
    peak = centre ? 0.561 : 0.348,
    top = y + h,
    front = 0.107
  b(u, eave - 0.024, -0.295, width - 0.184, h + 0.301, 0.784, 0xd5c4a9, 250)
  sash(f, u, y + 0.094, front, width - 0.773, h - 0.228, chalk, centre ? 1 : 2)
  for (let s of both) {
    let x = u + s * (r - 0.163)
    b(x, y - 0.105, 0.225, 0.161, h + 0.138, 0.192, chalk)
    b(x, top - 0.21, 0.251, 0.264, 0.224, 0.276, ivory)
    b(x, y - 0.082, 0.245, 0.253, 0.287, 0.258, buff)
    b(x, top - 0.289, 0.233, 0.21, 0.051, 0.234, shadow)
    volute(f, u + s * (r - 0.073), y - 0.144, 0.177, s, 0.317)
    quad(
      p(u + s * (r - 0.077), y - 0.223, 0.095),
      p(u + s * (r - 0.077), top, 0.095),
      p(u + s * (r - 0.077), top, -0.77),
      p(u + s * (r - 0.077), y - 0.223, -0.02),
      lead,
    )
  }
  b(u, y - 0.247, 0.172, width + 0.426, 0.109, 0.424, ivory)
  b(u, top - 0.042, 0.072, width + 0.149, 0.104, 0.572, shadow)
  b(u, top + 0.041, 0.149, width + 0.217, 0.114, 0.544, ivory)
  const span = r + 0.129,
    ridge = top + 0.143
  const point = (i, d, v) => {
    const t = i / 16,
      x = (t * 2 - 1) * span
    return p(u + x, ridge + peak * (centre ? 4 * t * (1 - t) : 1 - Math.abs(t * 2 - 1)) + d, v)
  }
  for (let i = 0; i < 16; i++) {
    tri(p(u, ridge, 0.193), point(i, 0, 0.193), point(i + 1, 0, 0.193), buff, 250)
    quad(
      point(i, 0.127, 0.426),
      point(i + 1, 0.127, 0.426),
      point(i + 1, 0.127, -0.849),
      point(i, 0.127, -0.849),
      lead,
    )
    for (const [a, d, c] of [
      [0, 0.29, shadow],
      [0.046, 0.346, ivory],
      [0.108, 0.409, chalk],
    ]) {
      quad(point(i, a, d), point(i + 1, a, d), point(i + 1, a + 0.065, d), point(i, a + 0.065, d), c)
    }
  }
  for (let j of [0, 16])
    quad(point(j, 0, 0.416), point(j, 0.128, 0.416), point(j, 0.128, -0.85), point(j, 0, -0.85), chalk)
  if (centre) {
    b(u, top - 0.072, 0.304, 0.279, 0.368, 0.195, ivory)
    for (const s of both) {
      lathe(
        ...p(u + s * (r - 0.154), ridge + 0.217, 0.064),
        [
          [0.136, 0],
          [0.103, 0.134],
          [0.145, 0.21],
          [0.014, 0.356],
        ],
        ivory,
        10,
      )
    }
  }
}
function balconyRun(f, u, y, width, depth, brackets) {
  const b = f.box
  b(u, y - 0.203, depth * 0.46, width + 0.131, 0.196, depth + 0.143, buff)
  b(u, y - 0.103, depth * 0.51, width + 0.251, 0.107, depth + 0.159, ivory)
  balcony(f, u, y, depth, width)
  for (let x of brackets) {
    b(x, y - 0.347, depth * 0.47, 0.211, 0.151, depth * 0.842, chalk)
    b(x, y - 0.603, 0.136, 0.183, 0.312, 0.337, buff)
    beam(f.point(x, y - 0.563, 0.188), f.point(x, y - 0.245, depth * 0.884), 0.103, ivory, 7)
  }
  tier(2)
  for (let i = 1, n = Math.ceil(width / 1.09); i < n; i++) {
    const x = u + width * (i / n - 0.5)
    b(x, y + 0.024, depth, 0.051, 0.847, 0.063, iron)
    b(x, y + 0.537, depth, 0.08, 0.112, 0.088, iron)
  }
  for (let s of both)
    for (let j = 1; j < depth / 0.121; j++) b(u + (s * width) / 2, y, j * 0.121, 0.025, 0.87, 0.03, iron)
  tier(1)
}
function crown(f, y) {
  const b = f.box
  for (let [h, d, o, c] of [
    [0.148, 0.181, -0.513, buff],
    [0.235, 0.225, -0.366, chalk],
    [0.074, 0.321, -0.197, shadow],
    [0.094, 0.409, -0.127, buff],
    [0.098, 0.49, -0.034, ivory],
  ])
    b(0, y + o, d / 2 - 0.037, f.w + 0.024, h, d, c)
  tier(2)
  const n = Math.round(f.w / 0.369)
  for (let i = 0; i < n; i++) b(f.w * ((i + 0.5) / n - 0.5), y - 0.314, 0.232, 0.128, 0.148, 0.156, ivory)
  tier(1)
  beam(f.point(-f.w / 2, y + 0.063, 0.409), f.point(f.w / 2, y + 0.063, 0.409), 0.066, lead, 9)
}

function storefront(f, u, w, lintel, color, door, blind, legend) {
  const y = f.grade(u) - 0.116,
    h = lintel - y,
    b = f.box
  if (door) {
    const width = Math.min(1.681, w - 0.473)
    panelDoor(f, u, y, 0.151, width, h - 0.456, color)
    b(u, lintel - 0.407, 0.178, width + 0.066, 0.341, 0.191, 0x34454a)
    b(u, lintel - 0.048, 0.169, width + 0.478, 0.129, 0.349, ivory)
    return
  }
  const width = w - 0.477,
    n = Math.max(2, Math.round(width / 1.179))
  b(u, y, 0.059, width + 0.221, h, 0.156, color)
  glass({ ...f, glassMaterial: 171 }, u, y + 0.149, 0.156, width - 0.128, h - 0.739, n, 1, 0x354347)
  b(u, y + 0.018, 0.144, width, 0.177, 0.187, color)
  for (let i = 0; i <= n; i++) {
    const x = u + (i / n - 0.5) * width
    b(x, y + 0.098, 0.209, 0.077, h - 0.668, 0.117, color)
    if (i === 1) b(x + 0.061, y + 0.819, 0.306, 0.027, 0.462, 0.034, 0xc2a46a)
  }
  b(u, lintel - 1.104, 0.219, width, 0.071, 0.084, color)
  b(u, lintel - 0.607, 0.203, width + 0.26, 0.58, 0.34, color)
  b(u, lintel - 0.071, 0.237, width + 0.316, 0.085, 0.407, chalk)
  if (legend) letters(f, u, lintel - 0.517, 0.402, Math.min(width - 0.16, 4.38), 0.373, legend, ivory)
  if (blind) {
    const p = (s, t) => f.point(u + (s * (width + 0.187)) / 2, lintel - 0.612 - 0.392 * t, 0.369 + t * 1.076)
    quad(p(-1, 0), p(1, 0), p(1, 1), p(-1, 1), blind)
    b(u, lintel - 1.193, 1.438, width + 0.188, 0.205, 0.066, tint(blind, 0.83))
    for (let s of both)
      beam(f.point(u + (s * (width - 0.041)) / 2, lintel - 1.494, 0.234), p(s, 1), 0.023, iron)
  }
}
function entrance(f, u, y) {
  const v = 0.118
  windowBay(f, u, y, v, 1.966, 39.461 - y, 'arch', 0x283330, 0x402c22)
  panelDoor(f, u, y + 0.018, 0.235, 1.933, 38.404 - y, 0x302b28)
  for (const level of [38.276, 37.457, 36.678]) f.box(u, level, 0.431, 1.996, 0.109, 0.151, 0x392d27)
  for (let j = -3; j <= 3; j++) f.box(u + j * 0.255, 36.741, 0.415, 0.038, 1.57, 0.074, iron)
  for (let i = -2; i <= 2; i++) {
    const a = i * 0.465
    beam(f.point(u, 38.44, 0.423), f.point(u + 0.938 * sin(a), 38.44 + 0.913 * cos(a), 0.423), 0.032, iron, 7)
  }
  for (let s of both) {
    for (let j = 0; j < 4; j++) f.box(u + s * 1.296, y + 0.52 + j * 0.41, 0.25, 0.335, 0.387, 0.256, ivory)
    const x = u + s * 0.468,
      b = f.box
    glass(f, x, y + 1.218, 0.417, 0.586, 2.109, 1, 1, 0x464c52)
    for (let j = -2; j <= 2; j++) b(x + 0.112 * j, y + 1.217, 0.473, 0.03, 2.118, 0.039, iron)
    for (let j = 0; j < 4; j++) rosette(f, x, y + 1.49 + 0.513 * j, 0.477, 0.201, true)
    bow(f, x, y + 3.322, 0.474, 0.298, 0.145, 0x302d2a, 0.071)
    b(x, y + 1.036, 0.448, 0.332, 0.042, 0.054, 0xbd9050)
    b(u + s * 1.28, y + 1.944, 0.482, 0.413, 0.29, 0.074, 0xcac5bc)
    for (let j = 0; j < 3; j++)
      b(u + s * 1.28, y + 1.99 + j * 0.067, 0.528, 0.3 - j * 0.028, 0.019, 0.022, 0x655d59)
    volute(f, u + s * 1.137, 38.796, 0.562, s, 0.442)
    for (let j = -1; j <= 1; j++)
      beam(
        f.point(u + 1.41 * s + 0.112 * j, 38.855, 0.403),
        f.point(u + 1.41 * s + 0.112 * j, 39.876, 0.719),
        0.049,
        ivory,
        7,
      )
  }
  bow(f, u, 38.41, 0.311, 0.977, 0.941, buff, 0.087)
  rosette(f, u, 39.539, 0.408, 0.226)
  for (const s of both) volute(f, u + s * 0.116, 39.311, 0.412, s, 0.273)
  bow(f, u, 38.394, 0.367, 0.942, 0.944, 0x302d2a, 0.058)
  f.box(u, 38.415, 0.369, 0.059, 0.913, 0.077, 0x312828)
}
function storefronts(id, f, levels, side) {
  const y = levels[0] - 0.315,
    b = f.box
  if (id === 'B140235' && side === 'baudin') {
    for (let i = 0; i < 3; i++)
      storefront(f, -f.w / 2 + 2.29 + i * 4.742, 4.694, y, green, false, null, i === 1 ? 126 : 0)
    entrance(f, f.w / 2 - 2.64, f.grade(f.w / 2 - 2.64) - 0.13)
    b(f.w / 2 - 0.646, y - 0.857, 0.181, 1.061, 0.334, 0.137, 0x243656)
    letters(f, f.w / 2 - 0.646, y - 0.824, 0.265, 0.984, 0.268, 154)
    return
  }
  if (id === 'B140235') {
    for (let i = 0; i < 5; i++)
      storefront(
        f,
        f.w * ((i + 0.5) / 5 - 0.5),
        f.w / 5,
        y,
        green,
        false,
        i === 1 || i === 2 ? 0xe6dabc : null,
        i === 2 ? 126 : 0,
      )
    for (const [w, h] of [
      [0.776, 0.245],
      [0.246, 0.761],
    ])
      b(f.w / 2 - 0.69, y + 0.029 + (1 - h) * 0.5, 0.579, w, h, 0.101, 0x458249)
    return
  }
  if (side === 'bevel') {
    storefront(f, 0, f.w - 0.604, y, 0x39322b, true, null, 0)
    return
  }
  const [bays, door, color, awn] =
    id === 'B140255'
      ? [4, 2, 0x35383b, 0xbda88c]
      : id === 'B140245'
        ? [4, 1, 0x4c4137, 0x584331]
        : id === 'B140234'
          ? [2, 1, 0x263631, null]
          : id === 'B140240'
            ? [2, 0, 0x243f38, null]
            : id === 'B140246'
              ? [2, 0, 0x363032, null]
              : side === 'east'
                ? [3, 2, 0x513930, 0x873e2b]
                : [5, 3, 0x4c3931, 0x873e2b]
  for (let j = 0; j < bays; j++) {
    let w = f.w / bays,
      u = w * (j + 0.5) - f.w / 2
    if (id === 'B140240') {
      w = j ? 4.65 : 2.31
      u = j ? 0.926 : -2.19
    }
    storefront(f, u, w, y, color, door === j, awn, 0)
    if (id === 'B140255' && j === 0) {
      const base = f.grade(u)
      for (let k = -1; k <= 1; k++)
        for (let m = 0; m < 2; m++) {
          b(u + k * 0.71, base + 0.69 + m * 0.58, 0.246, 0.602, 0.46, 0.044, 0xc8bda8)
          b(u + k * 0.71, base + 0.813 + m * 0.58, 0.279, 0.497, 0.297, 0.016, k === m ? 0x977055 : 0x819494)
        }
    }
  }
}
function rustication(f, u, w, height, base) {
  const n = Math.round((height - base) / 0.419)
  for (let j = 0; j < n; j++)
    f.box(
      u,
      base + (j * (height - base)) / n,
      0.087,
      w,
      (height - base) / n - 0.033,
      0.237,
      j % 2 ? chalk : ivory,
      250,
    )
}
// Raised circular medallions on the panels and parapet at no. 8.
export function rosette(f, x, h, z, r, metal = false) {
  const p = (i, d) => f.point(x + cos((i * pi) / 9) * d, h + sin((i * pi) / 9) * d, z)
  for (let i = 0; i < 18; i++) {
    beam(p(i, r), p(i + 1, r), metal ? 0.021 : 0.034, metal ? iron : chalk, 5)
    if (i % 2 === 0)
      beam(p(i, r * 0.16), p(i + 0.65, r * 0.86), metal ? 0.018 : 0.034, metal ? iron : buff, 5)
  }
}
function amansEight(f, xs, levels, eave, base) {
  const b = f.box
  for (const x of xs) {
    b(x, eave - 0.294, 0.203, 2.15, 0.295, 0.237, chalk)
    rosette(f, x, eave + 0.084, 0.281, 0.197)
    for (let k = 0; k < 3; k++) {
      const y = levels[k]
      rosette(f, x, (levels[k + 1] || eave) - 0.514, 0.265, 0.117)
      for (let s of both) {
        b(x + s * 1.342, y + 0.147, 0.058, 0.056, (levels[k + 1] || eave) - y - 0.74, 0.085, chalk)
        b(x + s * 1.345, y + 0.158, 0.07, 0.226, 0.138, 0.119, ivory)
        b(x + s * 1.345, (levels[k + 1] || eave) - 0.693, 0.07, 0.226, 0.138, 0.119, ivory)
      }
      if (k) bow(f, x, y - 0.519, 0.146, 0.694, 0.291, shadow, 0.05)
    }
  }
  for (let h = base + 0.525; h < levels[1] - 0.27; h += 0.409) {
    b(0, h, 0.056, 1.945, 0.059, 0.087, ivory)
    b(0, h - 0.039, 0.062, 1.938, 0.037, 0.099, shadow)
  }
  for (let y of levels.slice(1)) {
    b(0, y - 0.27, 0.154, 7.45, 0.136, 0.217, ivory)
    for (let j = -3; j <= 3; j++) rosette(f, j * 0.245, y - 0.156, 0.229, 0.079)
  }
  rosette(f, 0, levels[0] + 0.449, 0.878, 0.364, true)
  b(-2.19, levels[0] - 0.527, 0.327, 0.407, 0.339, 0.114, chalk)
  for (const y of [levels[0] - 0.413, levels[0] - 0.291]) rosette(f, -2.19, y, 0.402, 0.061, true)
}
function facade(id, f, def, side = 'amans') {
  const b = f.box,
    { levels, eave, stone } = def
  const xs = def.axes.map((x) => x - f.w / 2),
    rich = id === 'B140235',
    second = id === 'B140255',
    narrow = id === 'B140240',
    arc = id === 'B140259'
  const trim = rich ? 0xe6decb : narrow ? 0xf8f5ed : arc ? 0x737776 : 0xdedacf
  const base = Math.min(f.grade(-f.w / 2), f.grade(f.w / 2)) - 0.373
  const wallMaterial = narrow ? 195 : rich || id === 'B140245' ? 196 : 194
  const left = -f.w / 2,
    right = f.w / 2
  b(0, base, -0.126, f.w, eave - base + 0.019, 0.17, stone, 250)
  quad(
    f.point(left, base),
    f.point(right, base),
    f.point(right, eave + 0.019),
    f.point(left, eave + 0.019),
    stone,
    wallMaterial,
    0,
    0,
    f.w,
    eave - base + 0.019,
  )
  for (let j = 0; j < Math.floor(f.w * 1.8); j++) {
    const u = (j + 0.5) * 0.55 - f.w / 2
    b(u, f.grade(u) - 0.273, 0.049, 0.555, 0.642, 0.126, 0x9c9284, 250)
  }
  tier(1)
  if (rich || second || narrow)
    for (const s of both) rustication(f, s * (f.w / 2 - 0.343), 0.618, eave - 0.409, base)
  if (rich && side === 'baudin') rustication(f, f.w / 2 - 5.227, 0.623, eave - 0.409, base)
  if (rich) for (let i = 0; i < 10; i++) b(0, levels[0] - i * 0.379 - 0.371, 0.015, f.w, 0.032, 0.03, shadow)
  storefronts(id, f, levels, side)
  for (const [k, y] of levels.entries()) {
    const next = levels[k + 1] || eave,
      mezz = rich && k === 0,
      top = k === levels.length - 1
    const row = rich
      ? !mezz
      : second
        ? k !== 1
        : arc
          ? k === 0 || k === 3
          : id === 'B140234'
            ? false
            : k === 0
    const depth = rich ? 0.79 : top ? 0.639 : 0.826
    const hang = []
    for (const [j, u] of xs.entries()) {
      if (mezz && side === 'baudin' && j === 3) continue
      const triangle = (rich && k === 1) || (second && k === 0) || (id === 'B140245' && k === 0 && j === 2)
      const w = mezz ? 1.128 : arc ? 1.261 : narrow ? 1.353 : rich ? 1.537 : second ? 1.247 : 1.339
      const h = next - y - (triangle ? 1.162 : top ? 0.942 : mezz ? 0.966 : 0.821)
      const foot = y + (mezz ? 0.183 : 0.08)
      sash(f, u, foot, 0.075, w, h, trim, (j + k * 2 + def.wall) % 5)
      if (!mezz && (k * 7 + j * 5 + def.wall) % 8 === 2 && !narrow) {
        const drop = k === 0 ? 0.34 : 0.62
        b(u, foot + h - drop, 0.217, w - 0.136, drop, 0.052, 0xcebfa5)
        for (let t = 0.048; t < drop; t += 0.071) b(u, foot + h - t, 0.249, w - 0.116, 0.017, 0.031, buff)
      }
      if (triangle) pediment(f, u, foot + h + 0.244, 0.17, w + 0.686, 0.371)
      else if (!mezz && (j + k) % 2 === 0 && rich)
        bow(f, u, foot + h + 0.096, 0.267, w * 0.57, 0.298, ivory, 0.114)
      else if (!mezz && !narrow) {
        b(u, foot + h + 0.208, 0.154, w + 0.63, 0.103, 0.336, ivory)
        b(u, foot + h + 0.076, 0.217, 0.265, 0.212, 0.118, buff)
      }
      if (narrow) {
        for (let s of both) b(u + s * (w / 2 + 0.287), foot, 0.096, 0.116, h + 0.237, 0.106, ivory)
        b(u, foot + h + 0.1, 0.199, 0.246, 0.248, 0.172, chalk)
      }
      if (!mezz) {
        const brackets = both.map((s) => u + s * (w / 2 + 0.183))
        if (!row || (rich && side === 'baudin' && j === 3))
          balconyRun(f, u, y, w + 0.475, rich ? 0.706 : narrow ? 0.579 : 0.478, brackets)
        else hang.push(...brackets)
      }
      if ((id === 'B140245' || arc) && !top && (j + 2 * k) % 4 !== 1) {
        for (const s of both) {
          const x = u + s * (w / 2 + 0.451)
          b(x, foot, 0.119, 0.432, h, 0.096, id === 'B140245' ? 0x67766e : 0x736855, 248)
          for (let t of [0.092, h - 0.125]) b(x, foot + t, 0.169, 0.439, 0.045, 0.047, iron)
        }
      }
    }
    if (row) {
      const end = rich && side === 'baudin' ? 5.41 : 0
      balconyRun(f, -end * 0.5, y, f.w - 0.623 - end, depth, hang)
    } else {
      b(0, y - 0.224, 0.091, f.w, 0.202, 0.227, buff)
      b(0, y - 0.065, 0.136, f.w, 0.093, 0.331, ivory)
    }
  }
  if (narrow) amansEight(f, xs, levels, eave, base)
  if (id === 'B140234' || id === 'B140246') {
    for (const [k, y] of levels.entries()) {
      const next = levels[k + 1] || eave
      for (const u of xs) {
        const top = next - (k === 2 ? 0.671 : 0.55)
        bow(f, u, top - 0.118, 0.26, 0.827, 0.201, ivory, 0.072)
        rosette(f, u, top + 0.051, 0.34, 0.093)
      }
    }
  }
  crown(f, eave)
  if (rich || second) {
    for (const [j, u] of xs.entries()) {
      if (rich && side === 'baudin' && j === 3) continue
      const mid = side === 'baudin' ? j === 1 : j === 2
      const axis = side === 'baudin' ? [4.85, 10.46, 16.02][j] - f.w / 2 : u
      dormer(f, axis, eave, mid ? 2.129 : second ? 1.91 : 1.82, mid)
    }
  }
  if (id === 'B140246' && side === 'amans') {
    const u = xs[0]
    b(u, levels[0] - 0.592, 0.336, 2.254, 0.436, 0.117, 0x343334)
    b(u, levels[0] - 0.248, 0.424, 2.224, 0.045, 0.046, 0xb79068)
  }
  const pipe = f.w / 2 - 0.137
  beam(f.point(pipe, f.grade(pipe), 0.318), f.point(pipe, eave - 0.079, 0.318), 0.051, lead, 8)
  for (let y = base + 1; y < eave - 0.38; y += 2.42) b(pipe, y, 0.315, 0.139, 0.059, 0.142, iron)
  tier(0)
}

// Shallow convex bay between the two survey arrises. Both balconies
// and the cornice follow the curve instead of meeting at a sharp point.
function pharmacyCorner(f, def) {
  const w = f.w,
    bend = (u) => 0.462 * (1 - ((2 * u) / w) ** 2)
  const p = (u, y, v) => f.point(u, y, v + bend(u))
  const strip = (y, h, v, d, c, mat = 0) => {
    for (let k = 0; k < 16; k++) {
      const a = (k / 16 - 0.5) * w,
        b = a + w / 16
      quad(p(a, y, v), p(b, y, v), p(b, y + h, v), p(a, y + h, v), c, mat)
      for (const t of [y, y + h]) quad(p(a, t, v), p(b, t, v), p(b, t, v - d), p(a, t, v - d), c)
    }
  }
  strip(32.22, 15.96, 0.01, 0.57, def.stone, 250)
  for (let s of both) {
    let u = s * 1.029
    const q = elevation(f.p(u - 0.98, bend(u - 0.98) + 0.112), f.p(u + 0.98, bend(u + 0.98) + 0.112))
    q.glassMaterial = 170
    tier(1)
    storefront(q, 0, 2.071, 37.265, green, false, null, 0)
    for (const [k, y] of def.levels.entries()) {
      sash(q, 0, y + 0.1, 0.083, k ? 1.11 : 0.86, k ? 2.79 : 1.488, chalk, k)
      if (k) bow(q, 0, y + 3.027, 0.31, 0.669, 0.257, ivory, 0.098)
    }
    dormer(q, 0, 48.18, 1.716, false)
    tier(0)
  }
  strip(37.387, 0.165, 0.361, 0.427, ivory)
  for (let y of [40.05, 44.18]) {
    strip(y - 0.198, 0.19, 0.86, 0.93, buff)
    strip(y - 0.11, 0.111, 0.897, 0.906, chalk)
    for (let j = 0; j < 54; j++) {
      const u = (j / 54 - 0.5) * w
      beam(p(u, y, 0.777), p(u, y + 0.861, 0.777), 0.017, iron, 4)
      for (let h of [0.09, 0.71, 0.846]) beam(p(u, y + h, 0.777), p(u + w / 54, y + h, 0.777), 0.027, iron, 5)
    }
    for (let x of [-1.94, 0, 1.94]) beam(p(x, y - 0.841, 0.13), p(x, y - 0.184, 0.693), 0.133, ivory, 8)
  }
  // Close the wedge at each end, with the same width of return
  // as the straight balcony. The Baudin and Amans frames face out.
  const returns = [
    elevation([141.07, -65.29], [124.09, -55.74]),
    elevation([124.38, -51.45], [143.5, -44.69]),
  ]
  for (let [i, q] of returns.entries()) {
    const s = i ? 1 : -1
    const inside = (h) => f.point((s * w) / 2, h, 0)
    const corner = (h, d) => f.point((s * w) / 2, h, d)
    const end = (h, d) => q.point(-s * (q.w / 2 - 0.311), h, d)
    for (let y of [40.05, 44.18]) {
      for (let h of [y - 0.198, y]) tri(inside(h), corner(h, 0.881), end(h, 0.874), ivory)
      quad(corner(y - 0.198, 0.881), end(y - 0.198, 0.874), end(y, 0.874), corner(y, 0.881), buff)
      const link = (j, h) => {
        const a = corner(h, 0.777),
          b = end(h, 0.79)
        return a.map((v, k) => v + ((b[k] - v) * j) / 10)
      }
      for (let t of [0.09, 0.71, 0.846]) beam(link(0, y + t), link(10, y + t), 0.031, iron, 6)
      for (let j = 0; j < 10; j++) beam(link(j, y), link(j, y + 0.861), 0.02, iron, 5)
    }
    const lip = (h) => q.point((-s * q.w) / 2, h, 0.412)
    for (let h of [47.769, 48.141]) tri(inside(h), lip(h), corner(h, 0.412), chalk)
    quad(lip(47.769), corner(47.769, 0.412), corner(48.141, 0.412), lip(48.141), ivory)
  }
  strip(47.75, 0.215, 0.321, 0.42, ivory)
  strip(47.965, 0.092, 0.393, 0.49, shadow)
  strip(48.05, 0.152, 0.482, 0.61, chalk)
}
export function slateOrTile(rings, clay, isSlate) {
  const r = rings[0],
    [a, y, b] = r[0]
  let x = 0,
    z = 0,
    max = 0,
    low = y,
    high = y
  for (let [u, h, v] of r) {
    low = Math.min(h, low)
    high = Math.max(h, high)
    const d = Math.hypot(u - a, v - b)
    if (d > max) {
      max = d
      x = (u - a) / d
      z = (v - b) / d
    }
  }
  const flat = high - low < 0.112
  if (flat && high > 45.7 && max < 2.2 && r.length === 4) {
    const cx = r.reduce((s, p) => s + p[0] / 4, 0),
      cz = r.reduce((s, p) => s + p[2] / 4, 0)
    const a = r[1],
      c = r[0],
      b = r[2]
    const w = Math.hypot(c[0] - a[0], c[2] - a[2]),
      d = Math.hypot(a[0] - b[0], a[2] - b[2])
    if (w > 0.257 && d > 0.257) {
      const stack = frame(cx, cz, Math.atan2(c[2] - a[2], c[0] - a[0]))
      stack.box(0, high - 0.141, 0, w + 0.136, 0.169, d + 0.131, 0xa8876e)
      stack.box(0, high + 0.018, 0, w + 0.07, 0.068, d + 0.08, buff)
      const dist = Math.max(w, d) > 0.948 ? 0.233 : 0
      for (const l of dist ? both : [0]) {
        const [u, v] = stack.p(w > d ? l * dist : 0, w > d ? 0 : l * dist)
        lathe(
          u,
          high + 0.074,
          v,
          [
            [0.152, 0],
            [0.114, 0.271],
            [0.143, 0.285],
            [0.145, 0.365],
            [0.079, 0.366],
          ],
          0xa2543e,
          9,
        )
        post(u, high + 0.402, v, 0.087, 0.049, 0x3f3331, 9)
      }
    }
  }
  polygon(
    rings,
    ([x, y, z]) => [x, z],
    isSlate ? slate : flat ? 0xc6b19d : clay,
    isSlate ? 206 : flat ? 251 : 207,
    ([u, h, v]) => [x * (u - a) + z * (v - b), h - low],
  )
  if (!flat)
    for (let j = 0; j < r.length; j++) {
      const p = r[j],
        q = r[(j + 1) % r.length]
      if (Math.hypot(p[0] - q[0], p[2] - q[2]) < 1.89) continue
      if (Math.min(p[1], q[1]) > high - 0.071)
        beam(p, q, isSlate ? 0.064 : 0.091, isSlate ? lead : tint(clay, 1.087), 8)
    }
}
function replacedDormer(id, i) {
  if (id === 'B140235')
    return (i >= 74 && i <= 77) || (i >= 79 && i <= 95) || (i >= 100 && i <= 107) || (i >= 112 && i <= 137)
  if (id === 'B140255') return i < 7 || (i >= 11 && i <= 22) || (i >= 39 && i <= 52)
  return false
}
export function amansFronts(id, faces) {
  const def = amans[id]
  if (!def) return faces
  const edges = [def.wall]
  if (id === 'B140235') edges.push(64, 65)
  if (id === 'B140259') edges.push(60)
  if (id === 'B140246') edges.push(22)
  for (const i of edges) {
    const [kind, [r]] = faces[i]
    if (kind !== 'W') throw Error('Missing Charles-Amans frontage ' + id + '/' + i)
    const f = surveyFrame(r, i !== def.wall && i !== 22)
    if (i === 64 && id === 'B140235') pharmacyCorner(f, def)
    else if (i === 65) facade(id, f, { ...def, axes: [2.64, 7.15, 11.87, 17.66], eave: 48.18 }, 'baudin')
    else if (i === 22 && id === 'B140246') facade(id, f, { ...def, axes: [1.69] }, 'bevel')
    else if (i === 60) facade(id, f, { ...def, axes: [1.94, 5.65, 9.36] }, 'east')
    else facade(id, f, def)
  }
  return faces.map(([k, rings], i) => {
    if (edges.includes(i) || replacedDormer(id, i)) return ['modelled', rings]
    if (k === 'R') {
      slateOrTile(
        rings,
        def.clay,
        (id === 'B140235' && [9, 11, 18].includes(i)) || (id === 'B140255' && i === 90),
      )
      return ['modelled', rings]
    }
    if (k === 'W') {
      const r = rings[0],
        low = Math.min(...r.map((p) => p[1])),
        high = Math.max(...r.map((p) => p[1]))
      if (
        low > 41 ||
        (id === 'B140259' && [62, 63, 67, 68].includes(i)) ||
        (id === 'B140240' && [10, 11, 12].includes(i))
      ) {
        const [x, , z] = r[0],
          f = surveyFrame(r)
        const [a, b] = f.p(1, 0),
          [u, v] = f.p(0, 0)
        polygon(
          rings,
          ([i, y, j]) => [(i - x) * (a - u) + (j - z) * (b - v), y],
          low > 41 && high - low > 1 ? 0xb99376 : def.stone,
          250,
        )
        return ['modelled', rings]
      }
    }
    return [k, rings]
  })
}
