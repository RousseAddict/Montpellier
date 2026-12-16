import { frame, quad, tri, beam, lathe, tint, cos, sin, pi, g, tier } from './mesh.mjs'
import { glass } from './heritage.mjs'

export const ivory = 0xf1e1c6,
  buff = 0xdac4a4,
  reveal = 0x988775,
  iron = 0x343b3a
export const both = [-1, 1]
// The measured segment is the back of the relief. Its outward normal is local +v.
export function elevation([x, z], [X, Z]) {
  const f = frame((X + x) / 2, (Z + z) / 2, Math.atan2(Z - z, X - x))
  f.w = Math.hypot(X - x, Z - z)
  f.grade = (u, v = 0.38) => g(...f.p(u, v))
  return f
}
export function course(f, y, w = f.w, u = 0, v = 0, rich = false) {
  for (const [h, d, o, c] of [
    [0.13, 0.27, 0, reveal],
    [0.18, 0.37, 0.13, buff],
    [0.09, 0.45, 0.31, ivory],
    [0.13, 0.55, 0.4, 0xe6d5be],
    [0.038, 0.54, 0.53, 0x958775],
  ])
    f.box(u, y + o, v + d / 2 - 0.04, w + d * 0.45, h, d, c)
  if (rich) {
    tier(2)
    const n = Math.floor(w / 0.45)
    for (let i = 0; i < n; i++)
      f.box(u + w * ((i + 0.5) / n - 0.5), y - 0.175, v + 0.123, 0.17, 0.215, 0.24, ivory)
    tier(1)
  }
}
export function pediment(f, u, y, v, w, rise) {
  const p = (x, h, z = 0) => f.point(u + x, y + h, v + z)
  const l = w * 0.5
  tri(p(-l, 0), p(l, 0), p(0, rise), 0xc6b195, 250)
  f.box(u, y - 0.135, v - 0.045, w + 0.18, 0.154, 0.39, ivory)
  for (let s of both)
    for (let [dy, d, t, c] of [
      [-0.103, 0.065, 0.125, reveal],
      [0, 0.148, 0.132, ivory],
      [0.136, 0.175, 0.054, 0xbfae97],
    ]) {
      const a = (l + 0.05) * s
      quad(p(a, dy, d), p(0, rise + dy, d), p(0, rise + dy + t, d), p(a, dy + t, d), c)
      quad(
        p(a, dy + t, d),
        p(0, rise + dy + t, d),
        p(0, rise + dy + t, -v - 0.07),
        p(a, dy + t, -v - 0.07),
        buff,
      )
      quad(p(a, dy, -v), p(a, dy, d), p(a, dy + t, d), p(a, dy + t, -v), c)
    }
}
export function column(f, u, y, v, h, r) {
  const a = Math.min(h * 0.16, r * 1.4)
  lathe(
    ...f.point(u, y, v),
    [
      [r * 1.33, 0],
      [r * 1.33, a * 0.26],
      [r * 1.09, a * 0.42],
      [r * 1.19, a * 0.63],
      [r, a * 0.8],
      [r, h * 0.31],
      [r * 0.85, h - a],
      [r * 1.04, h - 0.89 * a],
      [r * 0.96, h - 0.75 * a],
      [r * 1.31, h - 0.33 * a],
      [r * 1.34, h - 0.16 * a],
    ],
    buff,
    14,
  )
  f.box(u, y + h - a * 0.2, v, 2.87 * r, a * 0.24, 2.87 * r, ivory)
  for (let s of both)
    lathe(
      ...f.point(u + s * r * 0.98, y + h - a * 0.78, v + 0.6 * r),
      [
        [r * 0.18, 0],
        [r * 0.46, a * 0.36],
        [r * 0.36, a * 0.51],
        [0, a * 0.55],
      ],
      ivory,
      8,
    )
}
export function balcony(f, u, y, v, w) {
  const p = f.point
  for (let s of both) {
    f.box(u + s * w * 0.5, y, v - 0.173, 0.049, 0.91, 0.4, iron)
    f.box(u + s * w * 0.5, y + 0.89, v / 2, 0.05, 0.056, v, iron)
  }
  for (let [o, h] of [
    [0.02, 0.059],
    [0.79, 0.032],
    [0.889, 0.061],
  ])
    f.box(u, y + o, v, w + 0.083, h, 0.075, iron)
  quad(
    p(u - w / 2, y, v),
    p(u + w / 2, y, v),
    p(u + w / 2, y + 0.88, v),
    p(u - w / 2, y + 0.88, v),
    iron,
    8,
    0,
    0,
    Math.round(w / 0.46),
    1,
  )
}
export function windowBay(f, u, y, v, w, h, style = 'plain', col = 0x536269, trim = 0xb7b1a0) {
  const b = f.box,
    r = w / 2,
    arch = style === 'arch',
    top = y + h - (arch ? r : 0),
    dy = top - y
  glass(f, u, y, v, w, dy, Math.ceil(w / 0.7), Math.ceil(dy / 1.19), col)
  b(u, y - 0.14, v + 0.046, w + 0.62, 0.16, 0.377, ivory)
  b(u, y - 0.235, v + 0.025, w + 0.264, 0.099, 0.226, reveal)
  for (const s of both) {
    b(u + s * (r + 0.045), y, v + 0.008, 0.093, dy, 0.116, 0x756957)
    b(u + s * (r + 0.18), y, v + 0.027, 0.181, dy, 0.216, ivory)
    b(u + s * (r - 0.047), y, v + 0.03, 0.087, dy, 0.052, trim)
  }
  if (arch) {
    const p = (i, R, d) => f.point(u + R * cos((i * pi) / 16), top + R * sin((i * pi) / 16), v + d)
    for (let i = 0; i < 16; i++) {
      tri(f.point(u, top, v), p(i, r, 0), p(i + 1, r, 0), col)
      for (let [x, X, d, c] of [
        [r - 0.066, r, 0.06, trim],
        [r, r + 0.085, 0.093, reveal],
        [r + 0.085, r + 0.287, 0.147, i % 3 ? ivory : buff],
        [r + 0.285, r + 0.34, 0.105, buff],
      ])
        quad(p(i, x, d), p(i + 1, x, d), p(i + 1, X, d), p(i, X, d), c)
      if (!(i % 4)) beam(f.point(u, top, v + 0.027), p(i, r, 0.029), 0.038, trim, 5)
    }
    for (const s of both) b(u + s * (r + 0.16), top - 0.105, v + 0.087, 0.468, 0.175, 0.25, ivory)
    b(u, top + r - 0.14, v + 0.099, 0.315, 0.61, 0.27, ivory)
  } else {
    b(u, top, v + 0.023, w + 0.54, 0.205, 0.196, buff)
    if (style === 'gable' || style === 'cap') {
      b(u, top + 0.238, v + 0.02, w + 0.72, 0.185, 0.46, ivory)
      for (const s of both) b(u + s * (r + 0.171), top - 0.08, v + 0.102, 0.197, 0.327, 0.266, buff)
      if (style === 'gable') pediment(f, u, top + 0.5, v + 0.176, w + 0.76, w * 0.283)
    }
  }
  tier(2)
  let n = w > 2.2 ? 4 : 2
  for (let i = 1; i < n; i++)
    b(u + w * (i / n - 0.5), y, v + 0.037, i === n / 2 ? 0.081 : 0.052, dy, 0.063, trim)
  for (let t of dy > 2.75 ? [0.32, 0.704, 1] : [0.64, 1])
    b(u, y + t * dy - 0.068, v + 0.049, w, t === 1 ? 0.103 : 0.06, 0.069, trim)
  if (style === 'bars')
    for (let i = 0; i < 10; i++) b(u + w * ((i + 0.5) / 10 - 0.5), y, v + 0.145, 0.029, dy, 0.035, iron)
  tier(1)
}
export function panelDoor(f, u, y, v, w, h, col = 0x28504b) {
  const b = f.box
  b(u, y, v, w, h, 0.073, 0x302e29)
  for (const s of both) {
    const a = u + s * w * 0.238
    b(a, y + 0.035, v + 0.046, w * 0.46, h - 0.09, 0.063, col)
    for (let [q, d] of [
      [0.078, 0.215],
      [0.37, 0.542],
    ]) {
      b(a, y + q * h, v + 0.086, w * 0.344, d * h, 0.033, tint(col, 0.65))
      b(a, y + q * h + 0.063, v + 0.109, w * 0.302, d * h - 0.13, 0.041, tint(col, 1.12))
    }
    b(u + s * 0.086, y + 1.05, v + 0.15, 0.04, 0.31, 0.067, 0xc49e59)
  }
}
export function wallLight(f, u, y, v) {
  const p = f.point
  beam(p(u, y + 0.26, v), p(u, y + 0.6, v + 0.53), 0.04, iron, 6)
  lathe(
    ...p(u, y, v + 0.53),
    [
      [0.07, 0],
      [0.129, 0.12],
      [0.201, 0.58],
      [0.236, 0.64],
      [0.044, 0.78],
      [0, 0.88],
    ],
    iron,
    6,
  )
  lathe(
    ...p(u, y + 0.13, v + 0.53),
    [
      [0.138, 0],
      [0.221, 0.433],
    ],
    0xffe4aa,
    6,
  )
  for (let i = 0; i < 6; i++) {
    let a = (i * pi) / 3
    beam(
      p(u + 0.14 * cos(a), y + 0.13, v + 0.53 + 0.14 * sin(a)),
      p(u + 0.226 * cos(a), y + 0.571, v + 0.53 + 0.226 * sin(a)),
      0.016,
      iron,
      4,
    )
  }
}
