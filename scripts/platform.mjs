import { beam, quad, tier } from './mesh.mjs'

export function fittings(f, u, v, y, side, length, major = false) {
  const b = f.box,
    p = f.point
  const gunmetal = 0x37414a,
    steel = 0x899293,
    timber = 0xaf7451
  const back = v + side * 0.73
  const w = length / 6
  for (let j = -3; j <= 3; j++) {
    let x = u + j * w
    beam(p(x, y + 2.95, back), p(x, y + 3.51, v - 0.57 * side), 0.052, gunmetal)
    b(x, y + 3.46, v, 0.083, 0.11, 2.35, steel)
    if (j === 3 || j === -3) b(x, y + 0.35, back, 0.137, 3.17, 0.137, gunmetal)
    if (j === 3) break
    b(x + w / 2, y + 3.761, v, 0.068, 0.04, 2.19, steel)
    if (Math.abs(j + 0.5) > 1.7) continue
    const a = x + 0.043,
      c = x + w - 0.043
    const panel = (z, h) => p(z, y + h, back)
    quad(panel(a, 0.59), panel(c, 0.59), panel(c, 2.72), panel(a, 2.72), 0x87a6aa, 9)
    b(x + w / 2, y + 1.54, back, w, 0.052, 0.094, 0xdfdccd)
    b(x + w / 2, y + 2.72, back, w, 0.079, 0.096, steel)
    b(x, y + 0.34, back, 0.076, 2.46, 0.083, gunmetal)
  }
  for (let s of [-1, 1]) {
    b(u, y + 3.53, v + s * 1.22, length + 0.16, 0.19, 0.12, gunmetal)
    b(u, y + 3.49, v + s * 1.036, length, 0.041, 0.065, 0xffefcb, 24)
  }
  tier(2)
  for (let j = -3; j <= 3; j++) {
    b(u + j * 1.002, y + 0.352, v + 0.32 * side, 0.105, 0.416, 0.36, gunmetal)
    for (let m = -2; m <= 2; m++)
      b(u + j * 1.002, y + 0.741, v + (0.313 + m * 0.102) * side, 0.988, 0.115, 0.085, timber)
    if (j % 2 === 0) b(u + j * 0.994, y + 0.817, v + 0.3 * side, 0.054, 0.163, 0.41, steel)
  }
  const x = u - 2.32 * w
  b(x, y + 0.33, back, 0.87, 1.95, 0.41, 0x3e4a54)
  b(x, y + 1.26, back - side * 0.218, 0.61, 0.542, 0.071, 0x6da5ae, 9)
  b(x, y + 1.96, back, 0.913, 0.204, 0.443, 0x3963a4)
  b(x, y + 1.064, back - side * 0.25, 0.33, 0.079, 0.055, 0x16171a)
  if (major) {
    b(u, y + 0.325, v - side * 1.244, length + 0.53, 0.045, 0.308, 0xe9dfc9)
    for (let i = -51; i <= 51; i++) b(u + i * 0.155, y + 0.364, v - side * 1.244, 0.049, 0.015, 0.261, 0xc5bba9)
    for (let i = 0; i < 3; i++) {
      b(u + 2.37 * w, y + 0.77 + i * 0.594, back, 0.77, 0.554, 0.166, 0xf0e4ce)
      b(u + 2.37 * w, y + 0.91 + i * 0.594, back - side * 0.095, 0.604, 0.189, 0.031, 0x49728f)
    }
  }
  tier(1)
}
