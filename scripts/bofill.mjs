import { beam, tri, tier, g, frame } from './mesh.mjs'
import { pane } from './ponge.mjs'
import { axis, promenade } from './antigone-levels.mjs'

const buildings = new Set([858, 836, 839, 840, 842, 897, 898, 903])
export const isBofill = (num) => buildings.has(num)
const ivory = 0xeee3cf,
  stone = 0xd9cbb6,
  reveal = 0xaa9b86,
  shade = 0x766e61
const sides = [-1, 1]

// Frames are tangent to the surveyed arc. Leave a little reveal so that
// even the two outer jambs of each curved bay clear the masonry.
function opening(f, y, w, h, c, shop = false) {
  const b = f.box,
    d = 0.135
  b(0, y - 0.05, d - 0.066, w + 0.19, h + 0.164, 0.18, shade)
  pane(f, 0, y, d + 0.037, w, h, c)
  b(0, y - 0.116, d + 0.049, w + 0.38, 0.13, 0.287, ivory)
  tier(1)
  const col = shop ? 0x484644 : 0xe1ddd3
  for (const s of sides) {
    b(s * w * 0.5, y, d + 0.087, 0.097, h + 0.06, 0.128, col)
    b(s * (w * 0.5 + 0.1), y - 0.01, d + 0.043, 0.114, h + 0.13, 0.231, stone)
  }
  b(0, y, d + 0.073, 0.063, h, 0.065, col)
  b(0, y + h * 0.69, d + 0.081, w, 0.07, 0.068, col)
  b(0, y + h, d + 0.081, w + 0.26, 0.112, 0.109, ivory)
  tier(0)
}
function pediment(f, y, w) {
  const b = f.box
  b(0, y, 0.234, w + 0.45, 0.16, 0.53, stone)
  b(0, y + 0.153, 0.279, w + 0.61, 0.093, 0.62, ivory)
  const rise = w * 0.213,
    a = f.point(0, y + 0.22 + rise, 0.375)
  const foot = (s) => f.point((s * (w + 0.46)) / 2, y + 0.215, 0.375)
  tri(foot(-1), foot(1), a, 0xcfbda7)
  for (const s of sides) beam(foot(s), a, 0.099, ivory, 5)
}
function pier(f, y, h, w) {
  const b = f.box
  b(0, y, 0.13, w, h, 0.368, stone)
  b(0, y, 0.24, w + 0.26, 0.335, 0.55, ivory)
  b(0, y + 0.33, 0.195, w + 0.103, 0.286, 0.465, stone)
  b(0, y + h - 0.514, 0.194, w + 0.17, 0.206, 0.485, reveal)
  b(0, y + h - 0.326, 0.218, w + 0.36, 0.329, 0.623, ivory)
  tier(1)
  for (const s of sides) b(s * (w / 2 - 0.064), y + 0.58, 0.33, 0.119, h - 1.068, 0.123, ivory)
  tier(0)
}

export function bofillFront({ num, total, base, cap, at, band, interior }) {
  const nombre = num === 858,
    mid = at(total / 2)
  const [u, v] = promenade(...mid.p(0))
  const court = nombre ? interior || cap > 41.1 : Math.abs(v) < 28
  const west = nombre && cap < 38
  const tower =
    nombre &&
    total > 5.7 &&
    total < 6.5 &&
    cap > 39 &&
    Math.hypot(
      ...at(total)
        .p(0)
        .map((a, i) => a - at(0).p(0)[i]),
    ) <
      total * 0.84
  const crown = (y, d) =>
    band([
      [-0.06, y - 0.66],
      [d * 0.67, y - 0.66, shade],
      [d * 0.67, y - 0.46, stone],
      [d * 0.86, y - 0.39, ivory],
      [d * 0.86, y - 0.17, stone],
      [d, y - 0.14],
      [d, y + 0.066, ivory],
      [-0.05, y + 0.066, ivory],
    ])
  const course = (y, d) =>
    band([
      [-0.04, y - 0.25],
      [d * 0.73, y - 0.25, reveal],
      [d * 0.73, y - 0.09, stone],
      [d, y - 0.08, ivory],
      [d, y + 0.045, ivory],
      [-0.04, y + 0.045, ivory],
    ])
  const bottom = base + 3.71
  course(base + 0.54, 0.249)
  course(bottom, 0.49)
  crown(cap, west ? 0.46 : 0.65)
  if (tower) {
    for (let i = 0; i < 13; i++)
      at((total * (i + 0.5)) / 13).box(0, base + 0.54, 0.031, 0.193, cap - base - 1.17, 0.18, ivory)
    course(cap - 1.22, 0.32)
    return 1
  }
  const n = Math.max(1, Math.round(total / (nombre ? 3.52 : 3.29))),
    pitch = total / n
  // The west passage has a lower storey and an existing solid projection.
  // Elsewhere the radial struts and outer rim span an open strip of sky.
  if (court && !west && total > 8.5) {
    const d = nombre ? 2.43 : 1.72,
      y = cap + 0.042
    band([
      [d - 0.38, y - 0.52],
      [d + 0.094, y - 0.52, reveal],
      [d + 0.094, y - 0.24, stone],
      [d + 0.23, y - 0.21],
      [d + 0.23, y + 0.12, ivory],
      [d - 0.38, y + 0.12, ivory],
      [d - 0.38, y - 0.52, stone],
    ])
    for (let i = 0; i < n * 2; i++)
      at((total * (i + 0.5)) / (n * 2)).box(0, y - 0.338, d * 0.51, 0.188, 0.336, d, ivory)
  }
  const upper = cap - 1.57
  const floors = Math.max(2, Math.round((upper - bottom) / 3.13))
  const step = (upper - bottom) / floors
  course(upper, 0.43)
  const tall = court && total > 8.3,
    shop = court && Math.abs(v) < 39 && base < 22
  for (let i = 0; i < n; i++) {
    const f = at(pitch * (i + 0.5)),
      w = Math.min(1.61, pitch * 0.496)
    if (shop) {
      const col = [0x455460, 0x3f4449, 0x4b4b47, 0x4c5960][(num + Math.floor(i / 3)) % 4]
      const y = Math.min(base, g(...f.p(0, 0.36)))
      opening(f, y + 0.114, pitch * 0.781, bottom - y - 0.76, col, true)
      f.box(0, bottom - 0.652, 0.194, pitch * 0.838, 0.328, 0.299, i % 4 ? 0x615549 : 0x385453)
      if (nombre && total > 16 && i % 7 < 4) {
        const color = i % 7 < 2 ? 0xf1e4cb : 0x69776c
        f.box(0, bottom - 0.77, 0.888, pitch * 0.948, 0.083, 1.37, color)
        f.box(0, bottom - 0.96, 1.542, pitch * 0.949, 0.237, 0.094, color)
      }
    } else {
      opening(f, base + 0.89, w, 1.95, 0x525c64)
      if (i % 2 === 0) pediment(f, base + 2.88, w)
    }
    for (let j = 0; j < floors; j++) {
      const small = j === floors - 1,
        y = bottom + j * step
      const h = step * (small ? 0.511 : 0.658)
      const col = [0x536372, 0x6d7577, 0x465967, 0x889295, 0x627480][(j * 2 + i + num) % 5]
      opening(f, y + step * 0.169, w * (small ? 0.88 : 1), h, col)
      if (nombre && j === 0 && (tall || i % 2 === 0)) pediment(f, y + step * 0.169 + h, w)
      if (!nombre && j % 2 === 0) f.box(0, y + step * 0.11, 0.242, w + 0.429, 0.124, 0.52, ivory)
    }
    if (!west && i % 2 === 0 && pitch > 2.9) f.box(0, upper + 0.177, 0.012, 0.727, 0.533, 0.061, 0xbbae9b)
  }
  const interval = tall && nombre && total > 16 ? 2 : 1
  for (let j = 0; j <= n; j += interval) {
    const f = at(Math.max(0.24, Math.min(total - 0.24, pitch * j)))
    if (tall) pier(f, bottom, upper - bottom, nombre ? 0.688 : 0.453)
    else f.box(0, bottom, 0.059, 0.336, upper - bottom, 0.204, stone)
  }
  if (tall) {
    tier(1)
    const count = Math.round(total / 0.585)
    for (let i = 0; i < count; i++)
      at(((i + 0.5) * total) / count).box(0, cap - 0.95, 0.309, 0.254, 0.32, 0.373, ivory)
    tier(0)
  }
  return tall ? Math.floor(n / interval) + 1 : 0
}

// The two long blocks of the Millénaire repeat three roof compartments
// each. The stair heads themselves belong to the survey.
export function millenaireRoof(id) {
  const north = id === 'B106897'
  if (!north && id !== 'B106840') return
  const f = frame(681.6, 2.55, axis),
    b = f.box,
    s = north ? -1 : 1
  const y = north ? 39.21 : 39.28
  tier(1)
  b(154.18, y - 0.04, 26.51 * s, 53.32, 0.197, 0.209, ivory)
  for (let i = 0; i < 3; i++) {
    const u = 136.55 + 17.71 * i
    const cap = north ? [40.12, 39.87, 40.06][i] : 40.12
    const v = north ? -31.72 : 32.3
    b(u, y - 0.022, 26.63 * s, 17.29, 0.165, 0.436, stone)
    b(u, cap + 0.005, v, 2.128, 0.069, 1.945, shade)
    for (let j of sides) b(u + 0.482 * j, cap + 0.063, v, 0.896, 0.096, 1.784, 0x87949b)
    for (let j of [-6.34, -3.31, 3.28, 6.25]) {
      b(u + j, y + 0.023, 28.46 * s, 0.202, 0.232, 3.73, stone)
      b(u + j, y + 0.197, 30.12 * s, 0.581, 0.482, 0.654, reveal)
      b(u + j, y + 0.667, 30.12 * s, 0.696, 0.125, 0.775, ivory)
    }
    b(u - 8.76, y - 0.025, 30.51 * s, 0.141, 0.221, 11.16, ivory)
  }
  tier(0)
}
