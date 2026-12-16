import { prefCover } from './prefecture-roof.mjs'
import { quad, frame, beam, polygon, post, lathe, pi, cos, sin, tier, hyp } from './mesh.mjs'
const zinc = 0x707784,
  lead = 0x969ba1,
  edge = 0xb8b8ac,
  slate = 0x46505f

const mistralRoofs = new Map([
  ['B140262', 0xc58364],
  ['B140263', 0xc67d60],
  ['B140264', 0xc98363],
  ['B140265', 0xbf7658],
  ['B140267', 0xcc8767],
  ['B140271', 0xbf8262],
  ['B140274', 0xc78161],
])
// Use the gradient of the largest projected triangle to orient the seams.
// Avoid the degenerate first triangles around chimneys and dormers.
export function covering(id, rings) {
  const ring = rings[0],
    [x, y, z] = ring[0]
  if (['B139043', 'B138295', 'B138296', 'B138306', 'B139989', 'B140073', 'B140104'].includes(id)) {
    const ys = ring.map((p) => p[1])
    const flat = Math.max(...ys) - Math.min(...ys) < 0.16 || (id === 'B139043' && Math.max(...ys) < 45.9)
    polygon(
      rings,
      ([x, y, z]) => [x, z],
      flat ? 0xb6aa9b : 0xc88a6a,
      flat ? 250 : id === 'B140104' ? 207 : 249,
    )
    return true
  }
  const tiles = mistralRoofs.get(id)
  if (tiles || (id === 'B140275' && y < 35.3)) {
    // These CityGML surfaces also include the raised footway in front
    // of the houses. It has its own mesh with a shared edge at the stair.
    if (y < 35.3) {
      polygon(
        rings,
        ([x, y, z]) => [x, z],
        0xc9bba7,
        87,
        ([x, y, z]) => [(x - 290) * 0.52, (z + 140) * 0.46],
      )
      return true
    }
    const high = Math.max(...ring.map((p) => p[1])),
      low = Math.min(...ring.map((p) => p[1]))
    const zinc =
      high - low < 0.09 ||
      high - low >
        Math.hypot(
          ...[0, 2].map((i) => Math.max(...ring.map((p) => p[i])) - Math.min(...ring.map((p) => p[i]))),
        ) *
          0.75
    polygon(rings, ([x, y, z]) => [x, z], zinc ? 0x868183 : tiles, zinc ? 86 : 249)
    if (!zinc && high > 52) {
      tier(1)
      for (let i = 0; i < ring.length; i++) {
        const a = ring[i],
          b = ring[(i + 1) % ring.length]
        if (Math.min(a[1], b[1]) > high - 0.2 && hyp(a[0] - b[0], a[2] - b[2]) > 2.1)
          beam(a, b, 0.101, 0xd3956c, 8)
      }
      tier(0)
    }
    return true
  }
  if (id === 'B138222') {
    polygon(rings, ([x, y, z]) => [x, z], 0xb9ab94, 250)
    return true
  }
  if (id === 'B142758') {
    prefCover(rings)
    return true
  }
  if (id === 'B139063' || id === 'B145683') {
    // No ortho imagery on the court or the Foch corner.
    // A single tile colour and the plane's own normal determine the finish.
    polygon(rings, ([x, y, z]) => [x, z], 0xbf8262, 249)
    return true
  }
  const theatre = id === 'B140050',
    market = id === 'B137043'
  const deck = ['B145609', 'B145610'].includes(id) && y === 38.56
  if (deck) {
    // A walking surface must not show an aerial image of the buildings above.
    polygon(rings, ([x, y, z]) => [x, z], 0xffffff, 246)
    return true
  }
  const cinema = id === 'B140306'
  if (!market && !theatre && !cinema) return false
  let a = cinema ? 0.158 : market ? 0.72 : 0.707,
    area = 0
  for (let i = 1; i < ring.length - 1; i++) {
    const [u, h, v] = ring[i],
      [p, k, q] = ring[i + 1]
    const det = (u - x) * (q - z) - (v - z) * (p - x)
    if (Math.abs(det) <= area) continue
    const dx = ((h - y) * (q - z) - (v - z) * (k - y)) / det,
      dz = ((u - x) * (k - y) - (h - y) * (p - x)) / det
    if (hyp(dx, dz) > 0.07) a = Math.atan2(dx, -dz)
    area = Math.abs(det)
  }
  const forward = cinema && ring.every(([u, , v]) => (u - 31.76) * 0.98754 + (v + 89.52) * 0.15734 > 27)
  const ox = cinema ? 31.76 : x,
    oz = cinema ? -89.52 : z
  const colour = cinema
    ? forward
      ? 0x414959
      : y < 51
        ? 0x767979
        : 0x858990
    : market
      ? 0xaaa6a1
      : y > 56
        ? zinc
        : 0x888b8f
  polygon(
    rings,
    ([x, y, z]) => [x, z],
    colour,
    247,
    ([i, h, j]) => [(i - ox) * cos(a) + (j - oz) * sin(a), (j - oz) * cos(a) - (i - ox) * sin(a)],
  )
  if (area > 3.8 && !cinema) {
    tier(1)
    for (let i = 0; i < ring.length; i++) {
      let l = ring[i],
        r = ring[(i + 1) % ring.length]
      if (hyp(l[0] - r[0], l[2] - r[2]) > 2.3) beam(l, r, market ? 0.067 : 0.102, market ? 0xbdbbb7 : lead, 6)
    }
    tier(0)
  }
  return true
}
export function stageRoof() {
  const f = frame(-12.76, 23.4, 0.707),
    b = f.box,
    p = f.point
  for (const [x, v, h, w, d] of [
    [-0.14, 15.61, 63.03, 12.3, 0.32],
    [0, 55.69, 64.38, 0.37, 16.67],
    [0, 43.32, 63.38, 0.28, 7.91],
  ]) {
    b(x, h - 0.13, v, w, 0.19, d, lead)
    b(x, h + 0.06, v, w + 0.055, 0.07, d + 0.12, edge)
  }
  for (let s of [-1, 1]) {
    // Roof lantern on the high stage roof and its raised zinc curb.
    const pos = (u, v, dy = 0) => p(s * (0.32 + u * 4.99), 64.78 - 2.067 * u + dy, 52.87 + v * 5.57)
    quad(pos(0, 0), pos(1, 0), pos(1, 1), pos(0, 1), 0x3e545b, 30, 8, 5)
    for (let j = 0; j <= 8; j++)
      beam(pos(j / 8, 0, 0.047), pos(j / 8, 1, 0.047), j % 4 ? 0.045 : 0.096, lead, 6)
    for (let j = 0; j <= 5; j++)
      beam(pos(0, j / 5, 0.04), pos(1, j / 5, 0.04), j % 5 ? 0.044 : 0.095, edge, 6)
    for (let j of [0, 1]) quad(pos(0, j), pos(0, j, -0.58), pos(1, j, -0.61), pos(1, j), slate)
    beam(p(s * 0.03, 64.36, 47.33), p(s * 15.48, 58.06, 47.3), 0.119, edge)
    for (let i = 0; i < 4; i++) {
      const v = 11.23 + 2.83 * i
      beam(p(s * 11.6, 59.32, v), p(s * 11.6, 59.44, v + 0.95), 0.067, edge)
    }
  }
  for (let j = 0; j < 4; j++) {
    const theta = 0.707 + (j * pi) / 2,
      q = frame(...f.p(0, 36.88), theta)
    q.box(0, 62.41, 2.51, 4.91, 2.03, 0.096, slate)
    for (let k = 0; k <= 8; k++) q.box((k - 4) * 0.55, 62.61, 2.59, 0.068, 1.73, 0.156, lead)
    for (let k = 0; k < 6; k++) q.box(0, 62.65 + 0.31 * k, 2.606, 4.97, 0.087, 0.16, lead)
    q.box(0, 64.36, 2.55, 5.13, 0.15, 0.35, edge)
  }
  for (let [u, v, h] of [
    [0, 36.89, 65.83],
    [-6.17, 15.61, 62.94],
    [5.89, 15.61, 62.94],
    [0, 63.88, 64.3],
  ]) {
    lathe(
      ...p(u, h, v),
      [
        [0.42, 0],
        [0.33, 0.19],
        [0.114, 0.29],
        [0.114, 0.61],
        [0.17, 0.75],
        [0.095, 0.88],
        [0, 1.53],
      ],
      lead,
      12,
    )
  }
  // The Comédie-facing terrace, its row of vents and the two hip returns.
  for (let i = -5; i <= 5; i++) {
    const u = i * 1.38
    b(u, 53.64, -0.12, 1.09, 0.38, 1.18, 0xb6b4a9)
    b(u, 54.02, -0.12, 0.924, 0.069, 0.99, slate)
    for (let j = -2; j <= 2; j++) b(u + 0.165 * j, 54.09, -0.12, 0.049, 0.065, 0.977, edge)
  }
  for (let i = -1; i <= 1; i += 2) {
    for (let j = 0; j < 3; j++) {
      const u = i * (11.99 + j * 1.26)
      b(u, 53.19, 1.7, 1.03, 1.39, 0.98, 0xd1c6b0)
      b(u, 54.51, 1.7, 1.21, 0.24, 1.14, edge)
      for (let side of [-1, 1]) post(...p(u + 0.24 * side, 54.74, 1.7), 0.172, 0.41, 0x9c6d53, 9, 0.149)
    }
  }
}
