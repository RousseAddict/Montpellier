// Jules-Milhau runs at a slight angle to the survey grid. Distances and
// elevations in metres. The deck and the track bed overlap in plan.
export const heading = 0.193
const c = Math.cos(heading),
  s = Math.sin(heading)
export const uv = (x, z) => [(x - 363.53) * c + (z + 55.3) * s, (z + 55.3) * c - (x - 363.53) * s]
export const deck = 35.39,
  court = 32.18
export const parapet = [
  [-252, 38],
  [-240, 25],
  [-228, 12.7],
  [-221, 5.2],
  [-217, 1.2],
  [-212, -2.86],
  [-207, -5.55],
  [-203, -7.03],
  [-199, -8.04],
  [-195, -8.67],
  [-190, -8.91],
  [-185, -8.64],
  [-180, -7.95],
  [-175, -6.94],
  [-170, -5.54],
  [-162, -2.46],
  [-150, 2.49],
  [-137, 7.64],
  [-133.15, 8.14],
]
export const terrace = [
  [-169.4, -40.15],
  [-179.2, -26.24],
  [-144.5, -13.1],
  [-136.9, -9.98],
  [-133.13, -7.79],
]
export function profile(rows, t) {
  const i = rows.findIndex((a) => a[0] >= t)
  if (i <= 0) return rows[i === 0 ? 0 : rows.length - 1][1]
  const [a, b] = rows[i - 1],
    [x, y] = rows[i]
  return b + ((t - a) * (y - b)) / (x - a)
}
// Mean alignment of the two TaM lines. Terrain follows the visible cutting
// only up to the portal. Beyond that point the grid describes the Esplanade.
const axis = [
  [-74, -140],
  [-58, -157],
  [-46, -170],
  [-34, -179.4],
  [-22, -188.6],
  [-10, -195.58],
  [0, -202.53],
  [10, -210.57],
  [18, -218.15],
  [25, -225.74],
  [36, -238.81],
  [50, -256.06],
  [62, -270],
]
export const centre = (v) => profile(axis, v)
const invert = [
  [-381, 27.82],
  [-371, 27.7],
  [-300, 26.66],
  [-152, 27.15],
  [-73, 28.1],
  [-30, 28.56],
  [-9, 29.78],
  [-6, 30],
  [-2, 30.59],
  [6, 31.51],
  [14, 32.2],
  [24, 33.08],
  [35, 33.91],
  [45, 34.31],
  [57, 34.45],
]
export function tramGrade(x, z, h) {
  if (x < 89 || x > 333 || z < -495 || z > -39) return h
  const [, v] = uv(x, z)
  if (v > 54 || v < -381 || (v < -150 && x < 260)) return h
  const w = Math.min(1, (54 - v) / 8, (v + 381) / 10)
  return h + w * (profile(invert, v) - h)
}
export function underCover(x, z) {
  if (x < 136 || x > 338 || z < -493 || z > -70) return false
  const [, v] = uv(x, z)
  return v > -373 && v < -6
}
export function triangleGrade(x, z, h) {
  const [u, v] = uv(x, z)
  if (x === 382 && z >= -88 && z <= -80) return 32.8
  if (u >= 6 && u < 15 && v > -36 && v < -27.6 && x < 382) return Math.min(h, 32.53)
  if (u < -280 || u > 6 || v < -55 || v > 65) return h
  const cap = (a, b, dist) => a + (b - a) * Math.max(0, Math.min(1, dist))
  // West and north edges share the actual 2 m terrain vertices with the
  // slab. Hold their common edge at deck level, tuck one cell underneath
  // and ease the outer apron back into the survey over six metres.
  if (x >= 102 && x <= 184 && z >= -140 && z <= -66) {
    const inset = Math.min(x - 108, z + 134)
    if (inset === 0) return deck
    if (inset < 0) h = cap(deck, h, -inset / 6)
    else if (v < profile(parapet, u) + 2) h = Math.min(h, deck - 0.16)
  }
  // The grid must stay below each exposed slab edge by at least one cell.
  if (u < -134 && v > -32) {
    const r = u - centre(v),
      side = profile(parapet, u)
    if (x > 108 && z > -134 && u > -255 && v < side + 1.6 && v < -5 + Math.max(0, -u - 183))
      h = Math.min(h, 35.28)
    if (u < -169 && v > -32 && v < 55) {
      const d = Math.max(0, Math.min(1, (v + 32) / 5, (55 - v) / 9, (12.3 - Math.abs(r)) / 4.3))
      h = cap(h, profile(invert, v), d)
    }
    if (u < -135 && u >= -252 && v > side - 3.1 && v < side + 6.5) {
      const base = u < -201 ? profile(invert, v) : Math.min(32.15, 29.1 - 0.054 * (u + 155))
      h = Math.min(h, cap(base, h, (v - side - 2.4) / 4))
    }
  }
  if (u > -183 && u < -130 && v < -5 && v > -44) {
    const edge = -26.24 + (u + 179.2) * 0.379
    if (v < edge + 3 && v > -42 && u > -182.3 - (v + 26.24) * 0.704) h = Math.min(h, 32.06)
  }
  if (u >= -179 && u < 5 && v >= -23 && v <= 21) {
    if (u > -137 && u < -124 && v < -4 && v > -17) h = Math.min(h, 34.21)
    if (u >= -133 && v >= -14 && v < 16) h = Math.min(h, 35.21)
    if (u >= -71 && u <= -38 && v > 2.19 && v < 18.5) h = Math.min(29.68, h)
  }
  // The road runs underneath the pedestrian connection to Pagézy.
  if (u > -36 && u < 6 && v >= -35.7 && v < 0) {
    const y = profile(
      [
        [-35, 32.8],
        [-25, 32.8],
        [-22, 33.67],
        [-19, 34.15],
        [-5, 34.08],
        [-1, deck],
      ],
      v,
    )
    h = Math.min(h, y - 0.58)
    if ((u < -20 && v < -11) || v < -22) h = Math.min(h, 32.43)
  }
  return h
}
