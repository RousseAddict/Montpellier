import { beam, cos, g, lathe, pi, post, quad, sin, tier, tint } from './mesh.mjs'
import { planeTree, ramp, rampLevel, upperLevel } from '../src/sarrail-ground.js'

const iron = 0x38403e
const point = (u, z, y) => [u - 0.155 * z, y, z]
const top = (u, z, h = 0) => point(u, z, upperLevel(z) + h)
const bottom = (u, z, h = 0) => point(u, z, rampLevel(z) + h)

function railing(a, b) {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1])
  const n = Math.ceil(length / 0.146)
  const at = (s, h) => top(a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s, h)
  for (const h of [0.22, 1.09]) beam(at(0, h), at(1, h), 0.034, iron, 7)
  for (let i = 0; i <= n; i++) {
    const large = i % 10 === 0 || i === n
    tier(large ? 0 : 1)
    post(...at(i / n, large ? 0.12 : 0.213), large ? 0.035 : 0.014, large ? 0.98 : 0.87, iron, 6)
  }
  tier(0)
}

// Small two-way cycle stencils at the head of the descent.
function cycleMark(u, z, direction) {
  const p = (x, y) => bottom(u + x * direction, z + y * direction, 0.033)
  const paint = 0xe1ddce
  const stroke = (x, y, a, b, w = 0.031) => {
    const scale = w / Math.hypot(a - x, b - y),
      dx = (b - y) * scale,
      dy = (x - a) * scale
    quad(p(x - dx, y - dy), p(x + dx, y + dy), p(a + dx, b + dy), p(a - dx, b - dy), paint)
  }
  for (const h of [-0.58, 0.58]) {
    for (let k = 0; k < 20; k++) {
      const a = (k * pi) / 10,
        b = ((k + 1) * pi) / 10
      stroke(0.263 * cos(a), h + 0.342 * sin(a), 0.263 * cos(b), h + 0.342 * sin(b), 0.026)
    }
  }
  stroke(0, -0.58, -0.291, -0.21)
  stroke(-0.291, -0.21, 0.059, 0.108)
  stroke(0.059, 0.108, 0, -0.58)
  stroke(-0.291, -0.21, -0.303, 0.422)
  stroke(-0.303, 0.422, 0.059, 0.108)
  stroke(-0.362, 0.377, 0, 0.58)
  stroke(-0.343, 0.39, -0.343, 0.196)
  stroke(-0.307, -0.324, -0.307, -0.133)
  for (const s of [-1, 1]) stroke(s * 0.327, 1.244, 0, 1.521, 0.061)
}

function twoWheelAccess() {
  const { west: a, east: b, start, portal, end } = ramp
  const mid = (a + b) / 2
  tier(0)
  for (let z = start; z < end; z++) {
    const next = z + 1
    const light = Math.max(0.09, 1 - Math.max(0, 5 + z - portal) * 0.104)
    function lane(u, v, h, color) {
      quad(bottom(u, z, h), bottom(v, z, h), bottom(v, next, h), bottom(u, next, h), tint(color, light), 86)
    }
    lane(a, b, 0, 0x706c65)
    if (z % 2 === 0 && z < portal) lane(mid - 0.041, mid + 0.041, 0.021, 0xf4e2cb)
    for (const [u, s] of [
      [a, -1],
      [b, 1],
    ]) {
      const edge = u + s * 0.34
      const wall = (t) => top(u, t, z < portal ? 0.15 : -0.04)
      quad(bottom(u, z), bottom(u, next), wall(next), wall(z), tint(0xb9ac97, light), 250)
      if (z >= portal) continue
      quad(wall(z), wall(next), top(edge, next, 0.15), top(edge, z, 0.15), 0xd8cbb8, 251)
      quad(top(edge, z, 0.15), top(edge, next, 0.15), top(edge, next, -0.06), top(edge, z, -0.06), 0x988e7d)
      if (z === start) quad(wall(z), top(edge, z, 0.15), top(edge, z, -0.06), top(u, z, -0.06), 0xb9ac97)
      if (z === portal - 1)
        quad(wall(next), top(edge, next, 0.15), top(edge, next, -0.06), top(u, next, -0.06), 0xb9ac97)
      lane(u, u - s * 0.154, 0.016, 0xada497)
      if (z % 4 === 0 && z > start + 2) {
        const p = (t) => bottom(u - s * 0.027, t, 0.468)
        beam(p(z), p(z + 0.711), 0.034, 0xffeac7)
      }
    }
  }
  tier(1)
  cycleMark(mid - 1.08, start + 2.4, 1)
  cycleMark(mid + 1.08, start + 2.4, -1)
  tier(0)
  // A recessed opening continues beneath the promenade, with a lintel
  // spanning the kerbs and the two side rails returning over the portal.
  quad(bottom(a, end), bottom(b, end), top(b, end), top(a, end), 0x131719)
  const c = portal + 0.34
  quad(top(a, portal, -0.284), top(b, portal, -0.284), top(b, end, -0.284), top(a, end, -0.284), 0x383936)
  quad(
    top(a, portal, -0.284),
    top(b, portal, -0.284),
    top(b, portal, 0.15),
    top(a, portal, 0.15),
    0xb6aa99,
    250,
  )
  quad(
    top(a - 0.34, portal, 0.15),
    top(b + 0.34, portal, 0.15),
    top(b + 0.34, c, 0.15),
    top(a - 0.34, c, 0.15),
    0xd8cbb8,
  )
  quad(
    top(a - 0.34, c, -0.04),
    top(b + 0.34, c, -0.04),
    top(b + 0.34, c, 0.15),
    top(a - 0.34, c, 0.15),
    0x988e7d,
  )
  for (const u of [a - 0.34, b + 0.34])
    quad(top(u, portal, -0.04), top(u, portal, 0.15), top(u, c, 0.15), top(u, c, -0.04), 0x988e7d)
  for (const u of [a - 0.17, b + 0.17]) railing([u, start], [u, portal + 0.17])
  railing([a - 0.17, portal + 0.17], [b + 0.17, portal + 0.17])
}

// A radial cast-iron grille lies a few centimetres above the bedding.
// Separate rings stop short of the trunk and follow the pavement fall.
function treeGrille() {
  const [x, z] = planeTree
  function at(r, angle, rise) {
    const t = z + r * sin(angle)
    return [x + r * cos(angle), upperLevel(t) + rise, t]
  }
  tier(0)
  for (let i = 0; i < 64; i++) {
    const a = (i * pi) / 32,
      b = ((i + 1) * pi) / 32
    function ring(r, s, h, col) {
      quad(at(r, a, h), at(r, b, h), at(s, b, h), at(s, a, h), col)
    }
    ring(0.07, 0.421, 0.018, 0x5c4a39)
    ring(0.421, 1.131, 0.018, 0x2e302b)
    ring(1.131, 1.292, 0.024, tint(0xd1c1aa, 0.96 + 0.037 * sin(Math.floor(i / 4))))
    tier(1)
    for (const r of [0.43, 0.711, 0.966, 1.114]) ring(r - 0.019, r + 0.019, 0.043, 0x5b6058)
    quad(
      at(0.418, a, 0.035),
      at(1.131, a, 0.035),
      at(1.131, a + 0.037, 0.035),
      at(0.418, a + 0.037, 0.035),
      0x616359,
    )
    tier(0)
  }
}

// This tree is visible from both approaches, including from directly
// overhead. Build the forks above the grille and give each its own crown.
export function sarrailPlane(x, z, height) {
  if (x !== planeTree[0] || z !== planeTree[1]) return false
  const y = g(x, z)
  tier(0)
  lathe(
    x,
    y - 0.042,
    z,
    [
      [0.396, 0],
      [0.334, 0.435, 0x85745e, 255],
      [0.269, 2.337, 0x9f8e73, 255],
      [0.225, 4.657, 0x9b8d78, 255],
      [0.125, 5.16, 0x978970, 255],
    ],
    0x887962,
    13,
  )
  const at = (a, r, h) => [x + r * cos(a), y + h, z + r * sin(a)]
  // Stagger small clusters in height and tilt the upper foliage inwards.
  function leaves(a, r, h, w, size, seed) {
    const [tx, ty, tz] = at(a, r, h)
    for (let i = 0; i < 4; i++) {
      const t = a + i * 2.39,
        tilt = i === 3 ? 1.12 : 0.25 * cos(i * 2.67 + a)
      const p = (s, v) => {
        const span = w * s * 0.5,
          reach = v * size * 0.5
        return [
          tx + cos(t) * span - sin(t) * reach * sin(tilt),
          ty + reach * cos(tilt),
          tz + sin(t) * span + cos(t) * reach * sin(tilt),
        ]
      }
      const u = ((i + seed) % 2) * 0.5,
        v = seed % 3 === 1 ? 0.5 : 0
      quad(
        p(-1, -1),
        p(1, -1),
        p(1, 1),
        p(-1, 1),
        tint(0xdce5c2, 0.91 + 0.086 * cos(t * 3.7)),
        3,
        u + 0.002,
        v + 0.102,
        u + 0.498,
        v + 0.498,
      )
    }
  }
  for (let k = 0; k < 6; k++) {
    const a = (2 * pi * k) / 6 + 0.2 * sin(3.7 * k) + 0.3
    const split = at(a, 1.26 + 0.21 * cos(a), 6.21 + 0.67 * sin(3 * a))
    beam(at(a, 0.072, 3.17 + k * 0.283), split, 0.163, 0x8f8065, 9)
    for (let s of [-1, 1]) {
      const t = a + 0.281 * s,
        tip = at(t, 3.07 + 0.44 * sin(5 * t), 8.93 + 0.9 * cos(3 * t))
      beam(split, tip, 0.087, 0x7c705c, 7)
      beam(tip, at(t + 0.17 * s, 4.14, 11.23 + 0.43 * cos(t)), 0.047, 0x71624d, 6)
      leaves(t, 3.42 + 0.71 * sin(t * 7), 10.95 + 1.48 * cos(t * 3), 5.1, 6.5, k + s + 1)
    }
    beam(split, at(a - 0.09, 2.29, 13.82), 0.099, 0x827561, 8)
    leaves(a, 2.81, 15.77 + 0.85 * sin(a * 5), 6.94, 8.02, k)
  }
  leaves(0.4, 0.55, height - 4.51, 7.32, 9.02, 1)
  leaves(1.9, 0.77, 13.42, 7.97, 10.11, 3)
  return true
}

export function sarrailAccess(person) {
  twoWheelAccess()
  treeGrille()
  tier(1)
  // Low stone bollards return around the corner at the post office.
  for (const [x, z] of [
    [79.46, -108.98],
    [77.99, -108.08],
    [76.27, -108.28],
    [74.39, -108.54],
    [72.53, -108.8],
    [84.81, -109.72],
    [85.13, -107.76],
    [86.27, -106.19],
    [87.91, -105.67],
  ]) {
    lathe(
      x,
      g(x, z) - 0.023,
      z,
      [
        [0.161, 0],
        [0.14, 0.325],
        [0.107, 0.412],
        [0.051, 0.453],
        [0, 0.458],
      ],
      0xc6baa7,
      10,
    )
  }
  for (const [x, z] of [
    [80.91, -104.23],
    [81.52, -103.69],
    [78.24, -96.92],
    [90.72, -111.8],
    [93.26, -108.27],
    [95.06, -112.13],
    [96.99, -125.44],
    [97.56, -125.4],
    [99.22, -134.55],
    [85.26, -142.5],
  ])
    person(x, z, g(x, z), true)
  tier(0)
}
