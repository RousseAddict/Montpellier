import { frame, g, post, quad, beam, tier, sin, cos } from './mesh.mjs'
import { letters } from './signs.mjs'
import { jet } from './water.mjs'
import { person } from './landmarks.mjs'

const basalt = 0x575853,
  limestone = 0xddd2be,
  edge = 0xbdb2a0,
  metal = 0x666a67
const f = frame(-210, -272, -0.85),
  p = f.point,
  b = f.box
export const planes = [
  [-14, -5.7, 47.454, 10],
  [-5.7, 2.93, 47.286, 9],
  [2.93, 13.26, 47.118, 10],
]
const yAt = (v) => planes.find(([a, end]) => v < end)?.[2] ?? 47.118
const uv = (x, z) => [
  (x + 210) * cos(0.85) - (z + 272) * sin(0.85),
  (z + 272) * cos(0.85) + (x + 210) * sin(0.85),
]
const ramp = frame(-234.66, -265.9, 0.718)
export function occupied(x, z) {
  if (x < -245 || x > -180 || z < -296 || z > -242) return false
  const [u, v] = uv(x, z)
  const l = (x + 234.66) * cos(0.718) + (z + 265.9) * sin(0.718)
  const w = -(x + 234.66) * sin(0.718) + (z + 265.9) * cos(0.718)
  return (
    (Math.abs(u) < 12.1 && Math.abs(v) < 15.2) ||
    (u < -11 && u > -18 && v > -13 && v < -4) ||
    (l > -1 && l < 21 && Math.abs(w) < 3.6)
  )
}
function stoneSeat(u, v, y, width) {
  const n = Math.ceil(width / 2.19)
  for (let i = 0; i < n; i++) {
    const x = u - width / 2 + ((i + 0.5) * width) / n
    b(x, y + 0.326, v, width / n - 0.011, 0.14, 0.836, limestone)
    b(x, y + 0.3, v, width / n - 0.023, 0.027, 0.77, edge)
  }
  for (let i = 0; i <= n; i++) b(u + (i / n - 0.5) * (width - 0.314), y - 0.334, v, 0.186, 0.66, 0.694, edge)
}
function fountains() {
  for (const [a, z, y, n] of planes) {
    b(0, y - 0.842, (a + z) / 2, 21, 0.82, z - a, edge)
    quad(p(-10.5, y, a), p(10.5, y, a), p(10.5, y, z), p(-10.5, y, z), basalt, 243)
    for (let side of [-1, 1]) {
      b(side * 10.46, y - 0.398, (a + z) / 2, 0.17, 0.4, z - a, limestone)
      b(side * 10.27, y - 0.061, (a + z) / 2, 0.054, 0.063, z - a, metal)
    }
    b(0, y - 0.214, z - 0.226, 20.99, 0.23, 0.451, limestone)
    b(0, y - 0.188, a + 0.132, 20.99, 0.202, 0.266, edge)
    for (let i = 0; i < 4; i++) b(0, y + 0.013, z - 0.392 + 0.068 * i, 20.92, 0.012, 0.019, 0x8a8072)
    for (let i = 0; i < n; i++)
      for (let j = 0; j < 5; j++) {
        const u = (i - (n - 1) / 2) * 1.61,
          v = (a + z) / 2 + (j - 2) * 1.196
        b(u, y - 0.028, v, 0.23, 0.044, 0.228, 0xa87d55)
        for (const s of [-1, 1])
          for (const k of [-1, 1]) post(...p(u + s * 0.088, y + 0.017, v + k * 0.088), 0.009, 0.01, brass, 5)
        const h = 0.12 + 2.31 * (0.5 + 0.5 * sin(i * 0.71 + j * 0.422 + v * 0.41)) ** 3
        jet(...f.p(u - 0.034, v), h, y - 0.039, 0.023, true)
        post(...p(u + 0.04, y + 0.016, v), 0.024, 0.013, 0xffd38a, 8, 0.021, 24)
      }
  }
  for (let [x, z, w] of [
    [-193.07, -270.95, 5.14],
    [-198.91, -264.66, 5.96],
    [-205.72, -257.06, 5.51],
    [-200.63, -272.01, 5.04],
    [-206.47, -265.56, 5.24],
    [-216.57, -273.13, 5.18],
    [-225.3, -275.81, 4.53],
    [-206.95, -271.04, 5.19],
  ]) {
    const [u, v] = uv(x, z)
    const h =
      Math.abs(v - 13.2) < 0.5
        ? 47.118
        : Math.abs(v + 5.7) < 0.45
          ? 47.454
          : Math.abs(v - 2.94) < 0.46
            ? 47.286
            : Math.abs(v + 14) < 0.31
              ? 47.454
              : yAt(v)
    stoneSeat(u, v, h + 0.03, w)
  }
}
const brass = 0xc7a675
function railing(t, u, v, l, r, y, end) {
  const n = Math.ceil(Math.hypot(u - l, v - r) / 0.127)
  for (let i = 0; i <= n; i++) {
    const q = i / n
    post(
      ...t.point(u + (l - u) * q, y + (end - y) * q - 0.039, v + (r - v) * q),
      i % 10 ? 0.016 : 0.038,
      1.139,
      metal,
      5,
    )
  }
  for (let h of [0.135, 1.07]) beam(t.point(u, y + h, v), t.point(l, end + h, r), 0.038, metal, 6)
}
function parking() {
  const p = ramp.point
  const edgeHeight = (u, v) => g(...ramp.p(u, v))
  const start = edgeHeight(0, 0)
  const base = (t) => start + 0.015 - 0.157 * t
  for (let i = 0; i < 24; i++) {
    const a = i * 0.78,
      z = a + 0.78
    quad(p(a, base(a), -2.46), p(z, base(z), -2.46), p(z, base(z), 2.46), p(a, base(a), 2.46), 0x454644)
    if (i % 3 !== 2)
      quad(
        p(a, base(a) + 0.01, -0.055),
        p(z, base(z) + 0.01, -0.055),
        p(z, base(z) + 0.01, 0.055),
        p(a, base(a) + 0.01, 0.055),
        0xe0dcca,
      )
    for (let side of [-1, 1]) {
      const d = side * 2.39,
        e = edgeHeight(a, d) + 0.141,
        h = edgeHeight(z, d) + 0.141
      quad(p(a, base(a) - 0.36, d), p(z, base(z) - 0.36, d), p(z, h, d), p(a, e, d), limestone, 250)
      quad(p(a, e, d), p(z, h, d), p(z, h, d + 0.31 * side), p(a, e, d + 0.31 * side), edge)
      quad(
        p(a, e - 0.64, d + 0.31 * side),
        p(z, h - 0.64, d + 0.31 * side),
        p(z, h, d + 0.31 * side),
        p(a, e, d + 0.31 * side),
        edge,
      )
      if (i % 2 === 0)
        railing(ramp, a, d + 0.16 * side, a + 1.56, d + 0.16 * side, e, edgeHeight(a + 1.56, d) + 0.141)
      beam(p(a, base(a) + 0.116, d - side * 0.12), p(z, base(z) + 0.116, d - side * 0.12), 0.132, 0x888382, 6)
    }
  }
  ramp.box(18.64, base(18.72) - 0.2, 0, 0.34, 3.28, 4.91, 0x191e21)
  ramp.box(18.65, edgeHeight(18.6, 0) - 0.5, 0, 0.61, 0.573, 5.51, edge)
  railing(ramp, 18.64, -2.54, 18.64, 2.54, edgeHeight(18.6, -2.54) + 0.12, edgeHeight(18.6, 2.54) + 0.12)
  const sign = frame(...ramp.p(17.94), 0.718 + Math.PI / 2)
  sign.box(0, edgeHeight(18.6, 0) - 0.46, 0, 4.75, 0.413, 0.117, 0x203e5c)
  letters(sign, 0, edgeHeight(18.6, 0) - 0.39, 0.072, 1.79, 0.275, 96)
  // Recessed stair, enclosed independently of the two-way vehicle ramp.
  const floor = g(...f.p(-14.7, -11.86))
  for (let i = 0; i < 18; i++) {
    const y = floor - 0.151 * (i + 1),
      v = -11.91 + i * 0.33
    b(-14.71, y - 0.214, v + 0.165, 3.32, 0.214, 0.331, 0xc7bbac)
    b(-14.71, y - 0.042, v + 0.308, 3.33, 0.058, 0.044, limestone)
  }
  b(-14.71, floor - 0.56, -12.03, 3.42, 0.57, 0.31, edge)
  for (let u of [-16.32, -13.1]) {
    const h = g(...f.p(u, -8.96))
    b(u, h - 3.31, -8.97, 0.294, 3.48, 6.25, edge)
    railing(f, u, -12.07, u, -5.85, h + 0.17, h + 0.17)
    beam(
      p(u + (u < -14 ? 0.245 : -0.245), floor + 0.944, -11.81),
      p(u + (u < -14 ? 0.245 : -0.245), floor - 1.786, -6.14),
      0.041,
      metal,
    )
  }
  b(-14.71, floor - 3.12, -5.88, 3.56, 3.21, 0.276, 0x4a4a42)
  railing(f, -16.39, -5.88, -13.04, -5.88, floor + 0.1, floor + 0.1)
}
export const planted = [
  [-203.54, -248.58],
  [-197.63, -254.73],
  [-188.92, -265.36],
  [-187.63, -294.32],
  [-197.74, -295.35],
  [-190.06, -284.56],
  [-231.79, -304.72],
]
export function resistance() {
  fountains()
  parking()
  for (let [i, [x, z]] of planted.entries()) {
    const y = g(x, z)
    const q = frame(x, z, i < 3 ? -0.85 : 0.096)
    post(x, y - 0.28, z, 0.147, 3.82, 0x60523f, 8, 0.096)
    for (let s of [-1, 1]) {
      q.box(s * 0.686, y - 0.133, 0, 0.086, 0.243, 1.47, edge)
      q.box(0, y - 0.133, s * 0.686, 1.33, 0.243, 0.086, edge)
      for (let d of [-1, 1]) q.box(s * 0.424, y - 0.19, d * 0.392, 0.065, 1.978, 0.065, 0x997253)
      for (let k of [1.18, 1.69]) q.box(0, y + k, s * 0.392, 0.896, 0.073, 0.052, 0x8a694c)
    }
    for (let j = -7; j <= 7; j++) q.box(j * 0.087, y - 0.074, 0, 0.046, 0.148, 1.27, 0x58544a)
  }
  for (let [x, z] of [
    [-230, -291],
    [-186, -281],
    [-217, -248],
    [-241, -280],
    [-175, -290],
    [-195, -260],
  ]) {
    const y = g(x, z)
    post(x, y - 0.17, z, 0.086, 6.84, 0x777972, 8, 0.058)
    post(x, y + 6.61, z, 0.197, 0.149, 0xffdfab, 12, 0.214, 24)
    post(x, y + 6.765, z, 0.242, 0.059, metal, 12)
  }
  for (let i = 0; i < 42; i++) {
    const u = -22 + ((i * 3.873) % 43),
      v = (i % 2 ? 1 : -1) * (16.1 + 2.16 * sin(i * 7.83)),
      [x, z] = f.p(u, v)
    if (!occupied(x, z) && z < -249 && z > -296 && x > -236 && x < -186) person(x, z, g(x, z), true)
  }
}
