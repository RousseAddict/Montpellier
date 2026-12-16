// B107472. The LoD2 exterior closes off the void between the hotel wings.
// Retain all surveyed roof faces and rebuild the folded sides below them.
// Local coordinates on the Jules Ferry frontage, in metres. Heights are NGF.
import { frame, polygon, quad, post, lathe, tier, g, hyp } from './mesh.mjs'
import { letters } from './signs.mjs'
const axis = -0.767
const block = frame(-11.09, 474.8, axis)
const porcelain = 0xf8f6ee,
  white = 0xecece9,
  liner = 0xb8babd,
  shadow = 0x373d43,
  glass = 0x253849
function edge(a, b) {
  const [x, z] = block.p(...a),
    [u, v] = block.p(...b)
  return { ...frame(x, z, Math.atan2(v - z, u - x)), length: hyp(u - x, v - z) }
}
function panel(f, a, b, y, h, d, c, m = 0, n = 1, k = 1) {
  const p = f.point
  quad(p(a, y, d), p(b, y, d), p(b, y + h, d), p(a, y + h, d), c, m, 0, 0, n, k)
}
function floor(poly, y, c, m = 0) {
  polygon([poly.map(([s, t]) => block.point(s, y, t))], ([x, , z]) => [x, z], c, m)
}
function glazing(f, bottom, top, n, d = 0) {
  const pitch = f.length / n
  panel(f, 0, f.length, bottom, top - bottom, d, glass, 30, n, 1)
  tier(1)
  for (let i = 0; i <= n; i++) f.box(i * pitch, bottom, d + 0.043, 0.065, top - bottom, 0.113, shadow)
  for (let y of [bottom, top - 0.107]) f.box(f.length / 2, y, d + 0.049, f.length, 0.107, 0.097, shadow)
  tier(0)
}
function base(a, b, single = false) {
  const f = edge(a, b),
    n = Math.ceil(f.length / 1.65)
  glazing(f, 24.99, 28.94, n)
  f.box(f.length / 2, 28.94, -0.073, f.length, single ? 0.628 : 1.61, 0.32, white)
  if (!single) {
    glazing(f, 30.55, 32.22, n)
    f.box(f.length / 2, 32.22, -0.082, f.length, 1.18, 0.31, porcelain)
  }
  tier(1)
  for (let i = 0; i <= n; i += 3) {
    f.box((i * f.length) / n, 25.58, 0.098, 0.123, 3.4, 0.172, shadow)
  }
  if (!single) f.box(f.length / 2, 29.71, 0.086, f.length, 0.048, 0.083, liner)
  tier(0)
}
function hotel(a, b, inside = false, low = 33.4, top = 47.81) {
  const f = edge(a, b)
  const n = Math.max(2, Math.round(f.length / 1.787)),
    floors = Math.round((top - low) / 2.886)
  const w = f.length / n,
    h = (top - low) / floors
  // Warm backing under the soffit and blue-grey glazing behind sliding
  // panels. The staggered apertures are cut in the shader at true scale.
  panel(f, 0, f.length, low, top - low, -0.108, inside ? 0x674939 : glass, 30, n, floors)
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) * w
    for (let j = 0; j < floors; j++) {
      const y = low + j * h
      const open = !inside && (i * 11 + j * 13 + Math.round(a[0] * 11)) % 29 === 3
      if (open) {
        f.box(u, y, 0.011, w, 0.341, 0.246, white)
        f.box(u, y + 0.341, 0.045, 0.072, h - 0.34, 0.126, liner)
        continue
      }
      panel(f, i * w, (i + 1) * w, y, h, 0.013, inside ? 0xf7ebdc : porcelain, 35)
    }
    f.box(i * w, low, -0.046, 0.026, top - low, 0.133, liner)
  }
  for (let j = 1; j <= floors; j++)
    f.box(f.length / 2, low + h * j - 0.034, -0.027, f.length, 0.034, 0.106, liner)
  if (inside) {
    for (let j = 0; j < 4; j++) {
      const x = ((j + 0.5) * f.length) / 4
      f.box(x, low, 0.12, 0.974, 2.049, 0.124, shadow)
      panel(f, x - 0.423, x + 0.423, low + 0.113, 1.82, 0.192, glass, 9)
    }
  }
}
function apartments(a, b, n, levels = 4) {
  const f = edge(a, b),
    w = f.length / n
  const top = levels === 4 ? 60.18 : 57.21,
    h = (top - 47.81) / levels
  for (let j = 0; j < levels; j++) {
    const y = 47.81 + j * h
    f.box(f.length / 2, y, -0.854, f.length, 0.239, 1.789, white)
    f.box(f.length / 2, y + h - 0.117, -0.865, f.length, 0.119, 1.77, porcelain)
    glazing(f, y + 0.19, y + h - 0.112, n * 3, -1.67)
    for (let i = 0; i < n; i++) {
      let u = i * w
      const open = (i + 2 * j) % 5 !== 1
      const w1 = w * (open ? 0.321 : 0.64)
      f.box(u + 0.029, y + 0.21, -0.862, 0.086, h - 0.32, 1.752, liner)
      f.box(u + w1 / 2, y + 0.16, -0.29, w1, h - 0.27, 0.106, shadow)
      panel(f, u, u + w1, y + 0.172, h - 0.274, 0.017, white, 35, Math.max(1, Math.round(w1 / 1.84)))
      if (!open) {
        panel(f, u + w1, u + w, y + 0.18, h - 0.35, -0.064, glass, 30, 2, 1)
        f.box(u + w - 0.31, y + 0.21, 0.015, 0.675, h - 0.27, 0.15, white)
        f.box(u + w1 + 0.341, y + 0.21, 0.019, 0.668, h - 0.27, 0.171, white)
      } else {
        f.box(u + w1 + (w - w1) / 2, y + 1.093, -0.223, w - w1, 0.035, 0.047, 0x858a8e)
        for (let m = 0; m < 15; m++)
          f.box(u + w1 + ((w - w1) * (m + 0.5)) / 15, y + 0.22, -0.221, 0.027, 0.876, 0.038, 0x929396)
        if ((j * 3 + i * 5) % 7 < 3) panel(f, u + w - 0.879, u + w, y + 0.221, h - 0.324, -0.116, white, 35)
      }
    }
  }
}
function gallery() {
  const f = block
  const rows = [
    [7.1, -3.62],
    [12, -3.12],
    [17, -1.62],
    [22, -0.34],
    [28, 0.136],
    [33.27, 0.092],
  ]
  for (let [a, b] of [
    [rows[0], rows[1]],
    [rows[1], rows[3]],
    [rows[3], rows[5]],
  ]) {
    const rail = edge(a, b)
    rail.box(rail.length / 2, 33.486, 0, rail.length, 0.912, 0.043, 0xb6c8cb, 9)
    rail.box(rail.length / 2, 34.398, 0, rail.length, 0.061, 0.069, 0x8e9397)
    for (let i = 0; i < 5; i++) rail.box((i * rail.length) / 5, 33.43, 0.008, 0.034, 1, 0.062, liner)
  }
  tier(1)
  for (let u of [10.72, 14.67, 18.67, 23.13, 27.98, 31.17]) {
    const v = u < 17 ? -6.9 : -3.33
    const [x, z] = f.p(u, v)
    post(x, 33.43, z, 0.051, 2.88, white, 6)
    lathe(
      x,
      36.17,
      z,
      [
        [1.39, -0.18],
        [1.39, 0],
        [0.16, 0.44],
        [0, 0.51],
      ],
      u < 20 ? 0xad6857 : 0x99644f,
      10,
    )
    post(x, 33.43, z, 0.156, 0.64, shadow, 6)
    post(x, 34.07, z, 0.58, 0.071, 0x977e68, 12)
    for (let s of [-1, 1]) {
      f.box(u + s * 0.92, 33.43, v, 0.093, 0.43, 0.091, shadow)
      f.box(u + s * 0.92, 33.839, v, 0.431, 0.066, 0.406, 0x81736b)
      f.box(u + s * 1.1, 33.86, v, 0.06, 0.43, 0.406, 0x81736b)
    }
  }
  // Sky-lit, perforated soffit over the terrace.
  for (let u = 10; u <= 32; u += 3.45) {
    const v = Math.min(0, (u - 23.67) * 0.367)
    for (let k = 0; k < 4; k++) {
      const p = (a, b) => f.point(a, 47.774, b)
      const front = v - 0.13 - k * 2.64
      quad(
        p(u, front),
        p(u + 3.45, front),
        p(u + 3.45, front - 2.64),
        p(u, front - 2.64),
        0xf2d4c2,
        35,
        0,
        0,
        2,
        1,
      )
    }
  }
  tier(0)
}
export function belaroia(faces) {
  for (let [type, rings] of faces) {
    const path = rings[0]
    if (type === 'R') {
      const y = path[0][1]
      polygon(rings, ([x, , z]) => [x, z], y > 47 && y < 48 ? 0x738659 : y > 56 ? 0xd3d1ca : 0xc7b5a3, 251)
    } else if (type === 'W' && Math.min(...path.map((p) => p[1])) >= 47.81) {
      const hs = path.map((p) => p[1])
      if (Math.max(...hs) - Math.min(...hs) > 3.24) continue
      let span = (i) => Math.max(...path.map((p) => p[i])) - Math.min(...path.map((p) => p[i]))
      const dim = span(0) > span(2) ? 0 : 2
      polygon(rings, (p) => [p[dim], p[1]], 0xdbdad3)
    }
  }
  const A = [-0.2, 0.13],
    B = [6.79, -4.47],
    C = [18, -16.87],
    D = [33.45, -16.24],
    E = [33.45, 0.09],
    F = [47.48, -0.02]
  const periphery = [
    F,
    [47.48, -16.2],
    [42.85, -38.33],
    [20.68, -31.57],
    [7.53, -23.17],
    [-8.52, -12.92],
    A,
  ]
  for (let i = 1; i < periphery.length; i++) {
    base(periphery[i - 1], periphery[i])
    hotel(periphery[i - 1], periphery[i])
  }
  base([-9.37, -0.06], A, true)
  base([-9.98, -11.99], [-9.37, -0.06], true)
  base([-8.52, -12.92], [-9.98, -11.99], true)
  base(A, [23.67, 0.17])
  base([23.67, 0.17], F)
  hotel(A, B)
  hotel(B, C, true)
  hotel(C, D, true)
  hotel(D, E, true)
  hotel(E, F)
  const bridge = [
    [1.77, -7.84],
    [19.62, -1.32],
    [23.67, 0.17],
    [33.45, 0.09],
    F,
    [47.48, -6.71],
    [47.48, -16.2],
    [40.45, -16.22],
    [26.84, -16.26],
    [7.38, -23.22],
    [5.15, -17.08],
  ]
  floor(bridge, 47.81, 0xdbc3b3)
  floor([A, B, C, D, E, [23.67, 0.17]], 33.43, 0xc7b39a, 250)
  const count = [4, 1, 2, 3, 2, 2, 2, 3, 4, 1, 2]
  for (let j = 0; j < bridge.length; j++)
    apartments(bridge[j], bridge[(j + 1) % bridge.length], count[j], [5, 6].includes(j) ? 3 : 4)
  gallery()
  const front = edge([23.67, 0.17], F)
  front.box(14.6, 29.015, 0.136, 11.5, 1.324, 0.151, 0xdeddd8)
  letters(front, 14.6, 29.24, 0.223, 10.65, 0.952, 74, 0x365a73)
  const f = edge(A, [23.67, 0.17])
  for (let i = 0; i < 6; i++) {
    const k = 30.5 + i * 2.59
    block.box(k, 26.49, 0.184, 2.47, 2.21, 0.103, 0x815133, 9)
    block.box(k, 28.4, 0.242, 2.43, 0.057, 0.078, 0xffc983, 24)
    for (let s of [-1, 0, 1]) block.box(k + s * 0.926, 26.49, 0.246, 0.067, 2.298, 0.071, shadow)
  }
  for (let i of [1, 4]) {
    block.box(35.2 + i * 1.84, 30.73, 0.197, 2.01, 1.34, 0.093, 0xae8058, 9)
    block.box(35.2 + i * 1.84, 30.73, 0.252, 0.083, 1.34, 0.071, shadow)
  }
  letters(f, 15.65, 32.315, 0.117, 10.41, 1.018, 74, 0xfff3d8)
  for (let u of [1.6, 5.6, 9.6, 23.8, 28, 32.5, 44.96]) {
    const [x, z] = block.p(u, 1.21)
    const base = g(x, z)
    block.box(u, base - 0.12, 1.21, 1.53, 0.71, 0.776, 0x413f3b)
    lathe(
      x,
      base + 0.53,
      z,
      [
        [0.51, 0],
        [0.613, 0.425],
        [0.406, 0.747],
        [0, 0.882],
      ],
      0x536e3b,
      9,
    )
  }
}
