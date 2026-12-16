import { hugo, angle, shift, deck, descent, rampRadius as r, rampLength } from '../src/opera-plan.js'
import { g, frame, tier, quad, beam, pi, sin, cos, post } from './mesh.mjs'
import { letters } from './signs.mjs'
import { cafe, bench } from './squares.mjs'

const f = frame(-56.93, 123.5, angle),
  iron = 0x37403d,
  stone = 0xd4c8b2,
  white = 0xe9e6d8
const P = (x, y, v) => f.point(x + shift(v), y, v)
const mol = frame(-62, 81, 0.707)
export const moliereTrees = [-17.96, -11.35, 11.35, 17.96].map((u) => [...mol.p(u, 5.1), 5.72])
export function onRamp(x, z) {
  if (x > -135 && x < -84 && z > 160 && z < 218) {
    const [u, v] = hugo(x, z)
    const axis = u - shift(v)
    if (v > 61 && v < 78 && axis > -3.7 && axis < 7.19) return true
    if (v >= 78 && v < 118 && Math.abs(axis - (1.07 - 0.047 * (v - 78))) < 3.68) return true
  }
  if (x < -108 || x > -49 || z < 117 || z > 181) return false
  const [u, v] = hugo(x, z)
  return v >= -2.1 && v < rampLength + 1 && Math.abs(u - shift(v)) < r + 0.971
}
function cycle(v) {
  const q = (x, d) => P(x - 1.653, descent(v + d) + 0.024, v + d)
  for (let d of [-0.64, 0.64]) {
    for (let j = 0; j < 16; j++) {
      const a = (i) => q(0.271 * cos((i * pi) / 8), d + 0.271 * sin((i * pi) / 8))
      beam(a(j), a(j + 1), 0.028, white)
    }
  }
  for (const [[a, b], [c, d]] of [
    [
      [0, -0.64],
      [-0.29, -0.287],
    ],
    [
      [-0.29, -0.287],
      [0.02, 0.236],
    ],
    [
      [0.02, 0.236],
      [0, 0.64],
    ],
    [
      [0, 0.64],
      [-0.315, 0.312],
    ],
    [
      [-0.315, 0.312],
      [0.02, 0.236],
    ],
    [
      [-0.315, 0.312],
      [-0.29, -0.287],
    ],
    [
      [-0.424, -0.208],
      [-0.425, -0.534],
    ],
    [
      [-0.375, 0.197],
      [-0.375, 0.426],
    ],
  ])
    beam(q(a, b), q(c, d), 0.027, white)
}
function cutting() {
  const left = 0x955244,
    right = 0x3c3d43
  for (let v = 0; v < rampLength; v++) {
    const t = v + 1,
      fade = Math.min(1, (rampLength - v) / 4)
    const ribbon = (a, b, ha, hb, c, m = 0) =>
      quad(P(a, ha(v), v), P(b, hb(v), v), P(b, hb(t), t), P(a, ha(t), t), c, m)
    const drop = (h) => (s) => descent(s) + h
    const hi = (s) => deck(s) + 0.17 * Math.min(1, (rampLength - s) / 3)
    const top = (s) => deck(s) + 0.978 * Math.min(1, (rampLength - s) / 4)
    for (const s of [-1, 1]) {
      ribbon(0, s * (r + 0.231), descent, descent, s === 1 ? right : left)
      ribbon(s * r, s * r, drop(-0.138), hi, 0xbab4a4, 250)
      ribbon(s * r, s * (r + 0.437), hi, hi, stone)
      ribbon(s * (r + 0.437), s * (r + 0.437), hi, (a) => deck(a) - 0.311, 0x988e81)
      ribbon(s * (r - 0.147), s * r, drop(0.016), drop(0.016), 0x6c675e)
      ribbon(s * (r - 0.266), s * (r - 0.192), drop(0.022), drop(0.022), white)
      ribbon(s * 0.143, s * 0.143, descent, drop(0.219 * fade), stone)
      ribbon(0, s * 0.144, drop(0.219 * fade), drop(0.219 * fade), white)
      if (v < 57) {
        const x = s * (r + 0.184)
        beam(P(x, hi(v), v), P(x, top(v), v), 0.053, iron, 6)
        for (let d of [0, 0.326, 0.588])
          beam(P(x, top(v) - d, v), P(x, top(t) - d, t), d ? 0.029 : 0.051, iron)
        for (let j = 1; j <= 6; j++) {
          const k = v + j / 7
          beam(P(x, hi(k), k), P(x, top(k), k), 0.016, iron, 4)
        }
      }
    }
    if (v % 3 === 0) ribbon(-1.761, -1.676, drop(0.013), drop(0.013), white)
  }
  const b = f.box,
    u = shift(0)
  // Continue the tunnel behind the headwall. The taper at the back
  // keeps the portal dark without a blank plate at the street opening.
  b(u, 24.113, -8.58, 6.87, 5.31, 0.32, 0x11151c)
  b(u, 29.118, -4.093, 6.88, 0.168, 8.33, 0x232831)
  for (let s of [-1, 1]) {
    b(u + s * 1.636, 24.461, -4.195, 3.346, 0.592, 8.861, s === 1 ? 0x292c34 : 0x5d3a31)
    b(u + 3.32 * s, 24.631, -4.224, 0.178, 4.491, 8.429, 0x383b3e)
    for (let i = 1; i <= 6; i++) {
      b(u + s * 2.176, 28.967, -i * 1.195, 0.894, 0.051, 0.087, 0xada898)
      b(u + s * 3.169, 25.517, -i * 1.195, 0.091, 2.617, 0.069, 0x706d66)
    }
  }
  b(u, 24.581, -4.27, 0.228, 4.552, 8.291, 0x343233)
  for (let s of [-1, 1]) {
    b(u + 1.64 * s, 28.97, 0.082, 2.601, 0.118, 0.137, 0xb5b4ac)
    b(u + 3.427 * s, 24.948, -0.078, 0.366, 5.367, 0.551, stone)
    b(u + 1.63 * s, 29.24, 0.023, 3.291, 0.633, 0.464, 0x525957)
    b(u + 1.63 * s, 29.386, 0.273, 2.896, 0.273, 0.073, s === 1 ? 0x27526a : 0x287165)
  }
  b(u, 24.916, -0.041, 0.286, 4.98, 0.479, stone)
  b(u, 29.86, -0.033, 7.461, 0.381, 0.684, stone)
  b(u, 30.114, -0.05, 7.509, 0.218, 0.74, 0xb4b0a7)
  letters(f, u + 1.63, 29.39, 0.322, 2.562, 0.289, 90)
  // The cycle symbol is drawn on the deck and the separate green lintel.
  for (let v of [8, 24, 44, 56]) cycle(v)
  for (let x of [-0.389, 0.389])
    for (let j = 0; j < 12; j++) {
      let point = (i) =>
        f.point(u - 1.626 + x + 0.103 * cos((i * pi) / 6), 29.516 + 0.103 * sin((i * pi) / 6), 0.334)
      beam(point(j), point(j + 1), 0.017, white, 4)
    }
  for (let j = 0; j < 3; j++)
    beam(
      f.point(u - 2.051 + j * 0.288, 29.498, 0.336),
      f.point(u - 1.862 + j * 0.263, 29.626, 0.336),
      0.019,
      white,
    )
  for (let s of [-1, 1])
    for (let j = 0; j <= 4; j++) {
      const k = s * (0.3 + 0.45 * j)
      beam(P(k, 30.291, -0.273), P(k, 31.207, -0.273), 0.044, iron)
    }
  for (let h of [30.687, 31.204]) beam(P(-3.618, h, -0.273), P(3.618, h, -0.273), 0.052, iron)
}
export function operaStreets(person) {
  cutting()
  tier(1)
  for (let u of [-17.96, -11.35, 11.35, 17.96]) {
    const [x, z] = mol.p(u, 5.1),
      h = g(x, z)
    mol.box(u, h - 0.193, 5.1, 2.11, 0.924, 1.716, 0x4c5151)
    mol.box(u, h + 0.736, 5.1, 1.878, 0.081, 1.503, 0x504335)
  }
  for (let s of [-1, 1]) {
    bench(...mol.p(s * 14.593, 5.124), 0.707, 3.302)
    for (let k = 0; k < 5; k++) {
      let u = s * (10.72 + k * 2.946),
        [x, z] = mol.p(u, 12.77)
      post(x, g(x, z) - 0.033, z, 0.081, 0.891, iron, 9)
      post(x, g(x, z) + 0.834, z, 0.09, 0.086, stone, 9)
    }
  }
  for (let [x, z, a, n] of [
    [-93.43, 74.948, 0.72, 2],
    [-24.596, 84.996, -0.98, 2],
    [-10.38, 66.56, -0.98, 2],
  ])
    cafe(x, z, a, n, 1, 0xe3d9c6, 3.013)
  for (let v of [4, 18, 31, 45, 60]) {
    const [x, z] = f.p(7.38, v),
      h = g(x, z)
    post(x, h - 0.109, z, 0.086, 5.324, iron, 8)
    const p = f.point
    beam(p(7.38, h + 5.19, v), p(6.498, h + 5.392, v), 0.059, iron)
    f.box(6.201, h + 5.274, v, 0.793, 0.148, 0.312, iron)
    f.box(6.201, h + 5.203, v, 0.709, 0.074, 0.231, 0xffe5c2)
  }
  for (const [a, b, x, z] of [
    [-98, 71, -224, 197],
    [-121, 170, -74, 101],
    [-207, 109, -109, 182],
    [-38, 14, -96, 70],
    [-42, 109, -8, 59],
    [-110.42, 190.36, -126.74, 210.15],
    [-104.11, 196.22, -119.32, 215.17],
  ]) {
    let n = Math.floor(Math.hypot(x - a, z - b) / 9)
    for (let j = 1; j < n; j++) {
      let t = (j + 0.28 * sin(j * 1.671)) / n
      person(a + (x - a) * t + 0.53 * sin(j), b + (z - b) * t + 0.64 * cos(j), undefined, true)
    }
  }
  for (let u of [-19, -15, -12, 3, 11, 13, 18]) person(...mol.p(u, 9.49 + sin(u) * 1.936))
  tier(0)
}
