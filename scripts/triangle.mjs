import { polygon, quad, beam, lathe, tier, frame, sin, cos, pi, hyp, tint } from './mesh.mjs'
import { uv, heading, deck, court } from './triangle-levels.mjs'
import { axis, segment, foliage, planter } from './milhau.mjs'
import { letters } from './signs.mjs'
const p = axis.point,
  limestone = 0xd2c5ad,
  black = 0x2d3032,
  bronze = 0x564d44,
  light = 0xf7f0de,
  silver = 0xb8b4ab,
  grey = 0x85847f,
  wine = 0x812339,
  brass = 0xb39a6c
const glass = (f, x, y, z, w, h, n = 1, m = 1, col = 0x62564e) => {
  const q = f.point,
    r = w / 2
  quad(q(x - r, y, z), q(x + r, y, z), q(x + r, y + h, z), q(x - r, y + h, z), col, 30, 0, 0, n, m)
}
function edge(a, b, t, r = 0.062, col = silver) {
  let f = segment(a, b)
  f.box(0, t, 0, f.length + 0.041, r * 1.42, r * 2, col)
}
function window(f, y, w, sign, colour, high, depth = 0.24) {
  const b = f.box,
    n = Math.max(4, Math.round(w / 2.25) * 2),
    pitch = w / n,
    lit = sign % 3,
    h = high - y - 0.72
  b(0, y - 0.04, depth - 0.176, w, h + 0.06, 0.32, black)
  // Separate glass, display recesses, mullions, plinth and door hardware.
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * pitch - w / 2,
      door = i === n / 2 || i === n / 2 - 1,
      z = depth + (door ? 0.01 : 0.103)
    glass(f, x, y, z, pitch - 0.041, h, 1, 1, door ? 0x393532 : 0x796955)
    b(x - pitch * 0.5, y, z + 0.012, 0.056, h, 0.135, bronze)
    b(x, y + h - 0.091, z + 0.024, pitch, 0.077, 0.14, 0x80746a)
    b(x, y + 0.057, z + 0.046, pitch, 0.119, 0.139, door ? grey : silver)
    tier(1)
    if (door) {
      b(x + pitch * (i === n / 2 ? -0.35 : 0.35), y + 0.69, z + 0.081, 0.037, 1.033, 0.047, silver)
      b(x, y + 1.19, z + 0.021, pitch - 0.07, 0.056, 0.026, 0xe7dfc7)
      b(x, y + 2.35, z + 0.06, pitch, 0.081, 0.124, black)
    } else {
      b(x, y + 0.23, z + 0.025, pitch - 0.08, 0.16, 0.07, 0xb9a48e)
      // Lit product plinths, shelving, prints and cosmetics below the transom.
      if ((i + lit) % 3 === 0) {
        b(
          x,
          y + 0.46,
          z + 0.044,
          pitch * 0.763,
          h * 0.598,
          0.051,
          [0xc1aa8b, 0x7a6472, 0x96634c, 0x506261][i % 4],
        )
        b(x, y + 0.54, z + 0.077, pitch * 0.63, 0.052, 0.021, light)
        b(x, y + 0.656, z + 0.077, pitch * 0.406, 0.038, 0.021, light)
        b(x, y + 1.064, z + 0.074, pitch * 0.41, 0.582, 0.022, tint(colour, 1.22))
      } else {
        for (let j = 0; j < 2; j++) {
          b(x, y + 0.39 + j * 0.665, z + 0.052, pitch - 0.1, 0.046, 0.124, 0xcebea1)
          for (let k = -2; k <= 2; k++) {
            let c = [0xd2a05d, 0xc4b3ac, 0x685f59, 0x993e46, 0xe1d7c2, 0x577074][(i + 2 * k + 12 + j) % 6]
            b(
              x + k * pitch * 0.146,
              y + 0.408 + j * 0.665,
              z + 0.055,
              pitch * 0.098,
              0.168 + 0.076 * ((k + i + j + 2) % 3),
              0.064,
              c,
            )
          }
        }
      }
    }
    b(x, y + h - 0.145, z + 0.111, pitch * 0.49, 0.042, 0.11, 0xffedd4, 24)
    tier(0)
  }
  b(w / 2, y, depth + 0.09, 0.09, h, 0.22, bronze)
  b(0, y + h, depth + 0.144, w - 0.032, 0.733, 0.502, colour)
  b(0, high - 0.018, depth + 0.131, w, 0.084, 0.61, grey)
  b(0, y + h - 0.083, depth + 0.18, w, 0.072, 0.48, 0xb4a790)
  const narrow = sign === 44 || sign === 48 || sign === 45 || sign === 49 || sign === 50
  if (sign)
    letters(f, 0, y + h + 0.034, depth + 0.407, Math.min(w * 0.85, narrow ? 4.7 : 7.81), 0.593, sign)
  for (let s of [-1, 1]) {
    b((w * 0.5 - 0.105) * s, y - 0.046, depth + 0.144, 0.2, h + 0.037, 0.38, limestone)
    b((w * 0.5 - 0.105) * s, y, depth + 0.146, 0.223, 0.29, 0.429, grey)
  }
}
function storefront(a, b, y, sign, colour, high) {
  const f = segment(a, b)
  window(f, y, f.length, sign, colour, high)
  return f
}
function marquee(f, w, bottom, top, z, depth) {
  const q = f.point,
    L = -w / 2,
    R = w / 2,
    m = Math.ceil(w / 1.1)
  quad(
    q(L, bottom, z + depth),
    q(R, bottom, z + depth),
    q(R, top, z),
    q(L, top, z),
    0x4e4a43,
    30,
    0,
    0,
    m,
    1,
  )
  for (let i = 0; i <= m; i++) {
    const x = L + (w * i) / m
    beam(
      q(x, bottom, z + depth),
      q(x, top, z),
      i === 0 || i === m ? 0.114 : 0.036,
      i === 0 || i === m ? limestone : bronze,
      5,
    )
  }
  for (let s of [0, 1]) f.box(0, s ? top : bottom, z + (s ? 0 : depth), w, 0.089, 0.131, silver)
}
function cornerShop() {
  const front = segment([-160.48, -33.81], [-148.61, -33.71])
  window(front, court, front.length, 50, 0x424649, 35.63, 0.21)
  const side = storefront([-164.42, -37.73], [-160.48, -33.81], court, 51, 0x41454a, 35.62)
  for (let f of [front, side]) {
    const b = f.box
    for (let i = 0; i < 16; i++)
      b((i / 16 - 0.47) * f.length, 34.84, 1.22, f.length / 16, 0.109, 1.568, i % 2 ? 0x4d514d : 0x545856)
    b(0, 34.65, 1.997, f.length, 0.25, 0.089, 0x383b39)
    letters(f, 0, 34.667, 2.054, Math.min(5, f.length * 0.77), 0.229, 51)
    marquee(f, f.length, 35.65, 36.96, 0.022, -4.11)
    for (let i = 0; i < 4; i++) b((i / 4 - 0.375) * f.length, 35.694, 0.411, 0.61, 0.033, 0.113, light, 24)
  }
  const blade = segment([-169.38, -39.81], [-165.91, -36.29])
  blade.box(0, 35.8, 0.044, blade.length, 1.074, 0.13, 0x484b4b)
  letters(blade, 0, 35.95, 0.14, 4.16, 0.76, 50)
  for (let j = 0; j < 4; j++) planter(front, -5.8 + j * 3.47, court, 2.52, 1.27, 0.67)
  for (let [a, b] of [
    [
      [-165.51, -44.5],
      [-160.08, -50.74],
    ],
    [
      [-160.08, -50.74],
      [-150.24, -40.92],
    ],
    [
      [-150.24, -40.92],
      [-151.32, -37.78],
    ],
    [
      [-151.32, -37.78],
      [-158.84, -37.84],
    ],
    [
      [-158.84, -37.84],
      [-161.76, -40.76],
    ],
  ]) {
    edge(a, b, 36.95, 0.099, 0xbebbae)
    edge(a, b, 37.057, 0.043, 0xf4efe1)
  }
  for (let i = 0; i < 2; i++) {
    axis.box(-158.71 + 2.33 * i, 36.91, -41.59, 1.93, 0.44, 1.83, silver)
    for (let k = -4; k <= 4; k++)
      axis.box(-158.71 + 2.33 * i, 37.36, -41.59 + 0.169 * k, 1.67, 0.043, 0.097, grey)
  }

  const annex = segment([-165.51, -44.5], [-169.52, -39.89])
  annex.box(0, 35.6, 0, annex.length, 0.47, 0.263, 0xa3907a)
  annex.box(0, 36.05, 0, annex.length, 0.082, 0.334, silver)
}
// The roof logo is laid out on the oblique plane itself. Interpolate the
// four measured corners, accounting for the skew along the front of the slab.
function sauramps() {
  const at = (s, t, dy = 0) =>
    p(
      -140 - 5.9 * s + (24.9 - 0.02 * s) * t,
      36.24 + 14.08 * t + dy,
      -31.56 + 14.22 * s - 0.08 * (1 - s) * t,
    )
  for (let i = 0; i <= 9; i++) {
    const h = i / 9
    beam(at(h, 0, 0.052), at(h, 1, 0.052), i % 9 ? 0.043 : 0.127, i % 9 ? 0x575552 : limestone, 6)
  }
  for (let i = 0; i <= 12; i++)
    beam(at(0, i / 12, 0.049), at(1, i / 12, 0.049), i % 12 ? 0.033 : 0.073, bronze, 5)
  for (let [r, w, a, b] of [
    [40, 0.279, 0.497, 0.534],
    [41, 0.454, 0.384, 0.476],
  ]) {
    const l = 0.5 - w,
      h = 0.5 + w,
      t = 0.5 - (r - 40) / 32
    quad(
      at(l, a, 0.161),
      at(h, a, 0.161),
      at(h, b, 0.161),
      at(l, b, 0.161),
      0xcee7e3,
      41,
      0.251,
      t - 0.03,
      0.499,
      t - 0.001,
    )
  }
  const f = segment([-140, -31.56], [-145.9, -17.34])
  window(f, court, f.length, 41, 0x4d4945, 36.15, 0.147)
  f.box(0, 36.07, 0.12, f.length + 0.39, 0.171, 0.53, black)
  for (let j of [-1, 0, 1]) f.box(j * 6.83, court, 0.685, 0.19, 3.99, 0.227, bronze)
  // The gable is one continuous triangular curtain wall above the lower patio.
  const z = -17.32,
    atSide = (u, h) => p(u, h, z + 0.042),
    top = (u) => 36.24 + ((u + 145.9) * 14.08) / 24.88
  for (let i = 0; i < 12; i++) {
    const l = -145.84 + i * 2.059,
      r = l + 2.059
    quad(atSide(l, court), atSide(r, court), atSide(r, top(r)), atSide(l, top(l)), 0x514d4c, 30, 0, 0, 1, 1)
    axis.box(l, court, z + 0.09, 0.091, top(l) - court, 0.164, bronze)
  }
  for (let h of [35.91, 38.64, 41.43, 44.31, 47.12]) {
    let l = Math.max(-145.8, -145.9 + ((h - 36.24) * 24.88) / 14.08)
    axis.box((l - 121.07) / 2, h, z + 0.127, -121.07 - l, 0.082, 0.119, 0x82796d)
  }
  beam(atSide(-145.9, 36.31), atSide(-121.04, 50.38), 0.126, limestone)
  for (let [l, r, h, z] of [
    [-132.62, -125.49, 38.33, -13.77],
    [-130.76, -121.91, 41.43, -15.51],
  ]) {
    const t = segment([l, z], [r, z]),
      b = t.box,
      w = t.length
    quad(
      t.point(-w / 2, 37, 0),
      t.point(w / 2, 37, 0),
      t.point(w / 2, h + w * 0.557, 0),
      t.point(-w / 2, h, 0),
      0x464343,
      30,
      0,
      0,
      4,
      3,
    )
    for (let j = 0; j <= 4; j++)
      b(w * (j / 4 - 0.5), 37, 0.07, 0.084, h + (w * 0.557 * j) / 4 - 37, 0.107, bronze)
    beam(t.point(-w / 2, h, 0.084), t.point(w / 2, h + w * 0.557, 0.084), 0.131, brass, 6)
  }
  const shop = segment([-132.58, -13.78], [-125.51, -13.83])
  window(shop, 34.49, shop.length, 41, wine, 38.33, 0.18)
  const q = shop.point
  shop.box(3.12, 34.48, 0.682, 0.879, 7.086, 0.182, 0x443f3a)
  quad(
    q(3.445, 34.9, 0.792),
    q(3.445, 41.43, 0.792),
    q(2.79, 41.43, 0.792),
    q(2.79, 34.9, 0.792),
    light,
    41,
    0.251,
    0.47,
    0.499,
    0.499,
  )
  planter(shop, -3.43, 34.53, 1.38, 1.47, 1.07)
  const blade = segment([-140.51, -17.14], [-135.54, -17.14])
  blade.box(0, 35.55, 0, 4.93, 5.243, 0.176, 0xdcdad6)
  letters(blade, 0, 39.68, 0.102, 3.58, 0.56, 41, 0x303234)
  for (let j = -2; j <= 2; j++) {
    blade.box(
      j * 0.73,
      36.27,
      0.119,
      0.602,
      1.897 + 0.444 * cos(j * 2),
      0.046,
      [0x3d5360, 0xac4b3a, 0x744b49, 0xcb935f, 0x796e62][j + 2],
    )
    blade.box(j * 0.73, 36.66, 0.157, 0.435, 0.064, 0.041, light)
  }
  const logo = segment([-115.19, -31.53], [-121.21, -17.31])
  logo.box(0, 50.27, 0.04, logo.length, 0.36, 0.32, grey)
  logo.box(0, 49.92, 0.091, logo.length, 0.445, 0.42, limestone)
  const hotel = segment([-107.41, -31.66], [-114.61, -14.57])
  hotel.box(0, 49.01, 0.169, hotel.length, 5.63, 0.373, limestone)
  hotel.box(0, 50.25, 0.399, hotel.length, 0.09, 0.158, grey)
  hotel.box(0, 54.52, 0.407, hotel.length, 0.176, 0.226, silver)
  letters(hotel, 5.95, 52.03, 0.391, 3.45, 0.883, 52, 0xa72822)
  glass(hotel, 0.51, 51.35, 0.415, 1.523, 1.673, 2, 1)

  for (let i = 0; i < 6; i++) {
    const [u, v, x, z, h] = fronts[i + 1]
    const f = segment([u, v], [x, z])
    const gable = frame(...f.p(-f.length / 2, -10.8), f.heading + pi / 2)
    const y = fronts[i][4]
    const floor = i === 0 ? 50.39 : y
    glass(gable, 0, floor + 0.53, 0.16, 13.62, Math.max(0.71, h - floor - 1.38), 8, 1)
    gable.box(0, floor + 0.32, 0.213, 13.94, 0.244, 0.49, silver)
    gable.box(0, floor + 1.14, 0.395, 13.95, 0.058, 0.061, bronze)
    for (let t = -4; t <= 4; t++) gable.box(1.721 * t, floor + 0.36, 0.395, 0.031, 0.819, 0.048, bronze)
  }
  for (let [l, t] of [
    [-140, -31.55],
    [-145.9, -17.34],
  ]) {
    axis.box(l, court, t, 0.249, 4.23, 0.221, 0x5f5c55)
  }
}
// Outer ends of the eleven front bays, measured in the plane of the mall.
// The six middle bays have a two-storey cantilever and projecting concrete fins.
const fronts = [
  [-122.45, -14.51, -115.35, -11.52, 48.78],
  [-115.29, -11.67, -108.99, -9.01, 54.68],
  [-107.92, -11.55, -101.23, -8.73, 60.27],
  [-100.06, -11.51, -93.34, -8.68, 64.97],
  [-92.17, -11.46, -85.43, -8.62, 69.6],
  [-84.25, -11.42, -77.53, -8.6, 74.37],
  [-76.36, -11.38, -69.72, -8.58, 79.11],
  [-68.54, -11.39, -61.8, -8.55, 83.48],
  [-60.23, -12.28, -53.6, -9.48, 88.42],
  [-52.37, -12.43, -45.69, -9.61, 92.42],
  [-44.54, -12.35, -37.51, -9.38, 96.39],
]
function facade(f, k, top) {
  const width = f.length,
    b = f.box
  const cantilever = k >= 2 && k <= 7
  const high = cantilever ? top - 6.19 : top - 0.36
  const low = k === 0 ? 39.13 : k > 7 ? 45.91 : 41.23
  const count = Math.round((high - low) / 3.19),
    pitch = (high - low) / count,
    w = width - 0.3
  const offset = k === 1 || k > 7 ? -1.81 : cantilever ? -1.43 : 0.042
  b(0, low, offset, width, high - low, 0.149, 0x504e4a)
  for (let i = 0; i < count; i++) {
    const y = low + i * pitch
    glass(f, 0, y, offset + 0.101, w, pitch, 6, 1, 0x6b6a64)
    for (let j = 0; j <= 6; j++) {
      const x = w * (j / 6 - 0.5)
      b(x, y, offset + 0.144, 0.056, pitch, 0.125, 0x403f40)
    }
    b(0, y, offset + 0.34, w, 0.14, 0.621, 0x7f7468)
    b(0, y + 0.128, offset + 0.61, w, 1.141, 0.065, 0x5c5755, 9)
    b(0, y + 1.259, offset + 0.61, w, 0.044, 0.091, 0x3c3936)
    tier(1)
    for (let j = 1; j < 6; j++) {
      let x = w * (j / 6 - 0.5)
      b(x, y + 0.094, offset + 0.65, 0.037, 1.17, 0.057, 0x2b2620)
      for (let h of [0.274, 1.04]) b(x, y + h, offset + 0.697, 0.058, 0.065, 0.042, 0xbcb09e)
      if (sin(49 * k + j * 97 + i * 71) > 0.22)
        b(x - w / 12, y + 1.36, offset + 0.133, w / 6 - 0.068, pitch - 1.503, 0.026, 0x928f89, 9)
    }
    tier(0)
  }
  for (let side of [-1, 1]) {
    const x = side * (width / 2 - 0.08)
    b(x, deck, offset + 0.22, 0.211, high - deck, 0.99, limestone)
    if (cantilever || k > 7) {
      b(x, deck, -0.606, 0.219, high - deck, 1.611, limestone)
      for (let j = 0; j < count; j++) b(x, low + j * pitch, -0.608, 0.233, 0.039, 1.596, 0xaca393)
    }
    if (cantilever) {
      b(x, high, -0.887, 0.213, 3.12, 2.36, limestone)
      b(x, high + 3.09, -2.41, 0.209, 3.12, 1.99, limestone)
      const q = f.point
      quad(q(x, high + 3.07, -1.79), q(x, high + 3.06, 0.31), q(x, top, -1.91), q(x, top, -2.43), limestone)
    }
  }
  if (cantilever) {
    b(0, high, -0.922, width, 0.254, 2.36, 0xafa38f)
    b(0, high + 0.18, 0.237, width, 1.14, 0.099, 0x544f4f, 9)
    b(0, high + 1.32, 0.239, width, 0.063, 0.12, silver)
    glass(f, 0, high + 0.26, -1.398, w, 2.8, 6, 1)
    b(0, high + 3.026, -0.843, width, 0.22, 2.241, limestone)
    b(0, high + 2.43, 0.162, width, 0.619, 0.179, 0x6d6860, 9)
    marquee(f, width, high + 3.18, top + 0.064, -1.966, 2.181)
    for (let s of [-1, 1]) {
      const x = s * width * 0.5
      for (let j = 0; j < 18; j++) {
        const pt = (i, r) =>
          f.point(x + s * 0.124, high - 0.976 + r * sin((i * pi) / 9), -0.596 + r * cos((i * pi) / 9))
        quad(pt(j, 0), pt(j + 1, 0.67), pt(j, 0.67), pt(j, 0), 0x332e2a)
        quad(pt(j, 0.67), pt(j + 1, 0.67), pt(j + 1, 0.723), pt(j, 0.723), 0xb0a797)
      }
    }
  }
  // Roof gardens run across the stepped skyline on the Comédie side.
  const side = frame(...f.p(-width * 0.5 + 0.34, -10.546), f.heading + pi / 2)
  side.box(0, top - 0.04, 0, 14.63, 0.52, 0.18, limestone)
  side.box(0, top + 0.469, 0, 14.71, 0.055, 0.213, grey)
  side.box(0, top + 0.5, 0, 14.58, 0.459, 0.054, 0x6d7171, 9)
  for (let i = -3; i <= 3; i++) side.box(i * 2.06, top + 0.45, 0, 0.04, 0.578, 0.057, black)
  if (k < 9) {
    for (let i = -2; i <= 2; i++) {
      const x = i * 2.579 + sin(k * 92 + i) * 0.6
      side.box(x, top, -0.63, 1.54, 0.402, 0.812, 0x9a8e77)
      foliage(side, x, top + 0.337, -0.63, 0.67 + 0.27 * cos(47 * k + i))
    }
  }
  const front = frame(...f.p(0, -19.94), f.heading + pi)
  front.box(0, top - 0.149, 0, width - 0.08, 0.217, 0.22, grey)
}
function southBays() {
  for (let [k, [u, v, x, z, y]] of fronts.entries()) {
    const f = segment([u, v], [x, z]),
      w = f.length
    facade(f, k, y)
    const [sign, col] = [
      [45, 0x294782],
      [46, 0x36302f],
      [47, 0x49413b],
      [48, 0x9771a1],
      [48, 0x9b78a4],
      [0, 0x405546],
      [0, 0x474340],
      [0, 0x3d3532],
      [0, 0x484a40],
      [0, 0x454444],
      [0, 0x494441],
    ][k]
    const top = k === 0 ? 39.11 : 38.72
    window(f, deck, w, sign, col, top, 0.18)
    if (k > 0) marquee(f, w, top, 41.28, 0.071, 0.62)
    // Wrap the returns seen along the westbound walk. The wall faces
    // between successive bays stand oblique to the line of sight.
    if (k < 10) {
      const [a, b] = fronts[k + 1],
        returnFace = segment([x, z], [a, b])
      const span = returnFace.length,
        r = returnFace.box
      if (span > 1.3) {
        glass(returnFace, 0, deck + 0.14, 0.073, span - 0.19, 2.82, 3, 1)
        r(0, deck + 2.98, 0.114, span, 0.63, 0.242, col)
        r(0, deck + 0.08, 0.101, span, 0.17, 0.23, silver)
        for (let j of [-1, 1]) r((j * span) / 6, deck, 0.13, 0.055, 3, 0.116, bronze)
        for (let j of [-1, 0, 1]) {
          r(
            j * span * 0.312,
            deck + 0.77,
            0.126,
            span * 0.271,
            1.322,
            0.05,
            [0x9d7e69, 0xcabca4, 0x796c5e][j + 1],
          )
          r(j * span * 0.312, deck + 0.92, 0.168, span * 0.193, 0.083, 0.047, light)
        }
        if (sign) letters(returnFace, 0, deck + 3.033, 0.254, span * 0.852, 0.446, sign)
        r(0, deck + 3.67, 0.146, span, 0.12, 0.469, silver)
        r(0, deck + 3.612, 0.361, span * 0.74, 0.056, 0.126, light, 24)
        for (let side of [-1, 1]) r((span * 0.5 - 0.066) * side, deck, 0.17, 0.138, 3.64, 0.363, limestone)
        for (let h = deck + 4.27; h < y - 3.46; h += 3.23)
          r(0, h, 0.044, span - 0.158, 0.043, 0.096, 0x9f9480)
      }
    }
    if (k > 0) {
      glass(f, 0, 41.26, 0.079, w - 0.25, k > 7 ? 4.59 : 1.52, 6, k > 7 ? 2 : 1)
      for (let i = -2; i <= 2; i++)
        f.box((w * i) / 6, 41.26, 0.14, 0.048, k > 7 ? 4.59 : 1.52, 0.123, bronze)
      if (k > 7) f.box(0, 43.43, 0.129, w, 0.106, 0.19, silver)
    }
  }
  const side = segment([-115.05, -31.53], [-122.44, -14.57])
  side.box(0, 48.94, 0.07, side.length, 1.47, 0.164, limestone)
  side.box(0, 50.36, 0.13, side.length, 0.126, 0.271, silver)
  // Tall concrete gable framing the narrow dark glass stair tower.
  for (let [a, b] of [
    [
      [-29.45, -14],
      [-32.31, -12.36],
    ],
    [
      [-32.31, -12.36],
      [-35.24, -10.7],
    ],
  ]) {
    const shop = storefront(b, a, deck, 0, 0x3e3b33, 38.91)
    shop.box(0, 39.05, 0.113, shop.length, 0.13, 0.419, limestone)
    glass(shop, 0, 39.19, 0.091, shop.length - 0.24, 1.01, 3, 1)
    for (let j of [-1, 1])
      shop.box(j * (shop.length * 0.5 - 0.086), deck, 0.248, 0.128, 4.92, 0.239, limestone)
  }
  const end = segment([-29.47, -28.43], [-36.68, -11.34])
  end.box(0, 39.14, -0.18, end.length, 56.99, 0.594, limestone)
  for (let x of [-2.46, 2.41]) end.box(x, 39.02, -1.54, 0.21, 55.49, 3.11, limestone)
  end.box(0, 94.38, -1.51, 5.16, 0.25, 3.14, black)
  for (let i = 0; i <= 16; i++) end.box(0, 39.18 + i * 3.251, -3.07, 4.86, 0.077, 0.097, bronze)
  for (let x of [-1.24, 1.18]) {
    glass(end, x, 39.18, -3.026, 2.4, 55.23, 3, 17)
    for (let i = -1; i <= 1; i++) end.box(x + 0.79 * i, 39.18, -3.08, 0.058, 55.23, 0.222, black)
  }
}
function arcade() {
  const cream = 0xe2d3ae
  // The short return between the west doors of the Polygone and Nocibé.
  // MNS breaks at 38.8, 40.1 and 42.6 m distinguish the three frontages.
  const front = segment([-4.35, 15.23], [-16.11, 14.63])
  const b = front.box
  b(0, deck - 0.08, -3.86, front.length, 7.09, 7.77, cream)
  b(0, 42.41, -3.86, front.length, 0.21, 7.78, 0xb0a793, 247)
  for (let j = 0; j < 3; j++) {
    const x = ((j - 1) * front.length) / 3,
      w = front.length / 3
    const f = frame(...front.p(x, 0), front.heading)
    window(f, deck, w, j === 2 ? 56 : 0, j === 2 ? 0xb18c56 : 0x423433, 38.73, 0.18)
    glass(f, 0, 38.82, 0.085, w - 0.41, 2.79, 3, 2, 0x534d47)
    for (let i of [-1, 1]) {
      f.box(i * (w / 2 - 0.123), deck, 0.23, 0.245, 6.63, 0.51, cream)
      f.box(i * (w / 2 - 0.123), deck, 0.26, 0.283, 0.42, 0.53, grey)
      f.box(i * (w / 2 - 0.123), 41.57, 0.25, 0.295, 0.29, 0.58, light)
    }
    for (let h of [39.11, 39.69, 39.78]) f.box(0, h, 0.401, w - 0.38, 0.044, 0.046, black)
    for (let i = -8; i <= 8; i++) f.box(i * 0.19, 39.12, 0.398, 0.021, 0.61, 0.027, bronze)
    f.box(0, 39.04, 0.241, w - 0.32, 0.096, 0.621, limestone)
    if (j === 0) {
      f.box(0, 39.95, 0.121, 2.15, 1.35, 0.064, 0x872a37)
      for (let i = -2; i <= 2; i++)
        f.box(i * 0.386, 40.1, 0.164, 0.25, 1.03, 0.035, i % 2 ? 0xe0b76f : 0xd3b1a4)
    }
  }
  for (let [y, h, d, c] of [
    [38.73, 0.14, 0.84, light],
    [41.66, 0.28, 0.61, cream],
    [41.95, 0.12, 0.86, light],
    [42.08, 0.48, 0.32, cream],
    [42.57, 0.095, 0.49, light],
  ])
    b(0, y, 0.14, front.length + 0.23, h, d, c)
  const side = storefront([-16.11, 14.63], [-21.91, 14.56], deck, 54, 0x53473a, 38.89)
  side.box(0, 38.89, 0.21, side.length, 0.95, 0.44, limestone)
  side.box(0, 39.85, 0.21, side.length + 0.19, 0.12, 0.81, light)
  // A glazed awning at the recessed portal, supported on thin bronze posts.
  const f = segment([-8.2, 14.37], [-20.72, 13.91])
  for (let i = 0; i < 8; i++) {
    const a = f.length * (i / 8 - 0.5),
      d = a + f.length / 8,
      q = f.point
    quad(q(a, 38.87, -0.81), q(d, 38.87, -0.81), q(d, 38.56, 2.15), q(a, 38.56, 2.15), 0x879497, 9)
    beam(q(a, 38.87, -0.81), q(a, 38.56, 2.15), 0.056, bronze, 6)
    f.box((a + d) / 2, 38.36, 1.95, 0.82, 0.052, 0.087, 0xffedcd, 24)
  }
  f.box(0, 38.39, 2.11, f.length, 0.22, 0.165, bronze)
  f.box(0, 38.59, 2.11, f.length + 0.14, 0.059, 0.22, light)
  for (let t of [-0.482, 0.134, 0.414]) {
    f.box(f.length * t, deck, 1.97, 0.14, 3.09, 0.141, bronze)
    f.box(f.length * t, deck, 1.97, 0.22, 0.37, 0.22, grey)
  }
  const shops = [
    [
      [-42, 14.19],
      [-50.01, 14.19],
    ],
    [
      [-50.01, 14.19],
      [-58.34, 14.19],
    ],
    [
      [-58.34, 14.19],
      [-67.34, 14.19],
    ],
    [
      [-67.21, 5.97],
      [-58.34, 5.97],
    ],
    [
      [-58.34, 5.97],
      [-50.01, 5.97],
    ],
    [
      [-50.01, 5.97],
      [-42, 5.97],
    ],
    [
      [-41.76, 5.91],
      [-41.76, 14.14],
    ],
  ]
  for (let [i, [a, b]] of shops.entries()) {
    const s = storefront(
      a,
      b,
      29.81,
      [0, 54, 0, 0, 53, 0, 43][i],
      [0xb6a995, 0x65524c, 0x958679, 0x816c5d][i % 4],
      33.77,
    )
    s.box(0, 33.79, 0.21, s.length, 0.75, 0.54, light)
    for (let z of [0.2, 0.41]) s.box(0, 33.81, z, s.length, 0.064, 0.279, bronze)
  }
  // Lower entrance tucked into the eastern end of the tower.
  const end = segment([-29.13, -20.19], [-31.28, -24.15])
  const lobby = segment([-30.74, -16.4], [-29.13, -20.19])
  for (let fac of [lobby, end]) {
    fac.box(0, 32.37, 0.304, fac.length + 0.14, 6.61, 0.56, limestone)
    fac.box(0, 36.96, 0.48, fac.length + 0.14, 0.165, 0.48, brass)
    glass(fac, 0, 37.14, 0.607, fac.length - 0.12, 2.01, 4, 2, 0x44434a)
  }
  window(frame(...lobby.p(0, 0.61), lobby.heading), 32.81, lobby.length, 43, bronze, 36.94)
  end.box(0, 35.786, 0.628, 3.91, 0.061, 0.109, brass)
  letters(end, 0, 36.013, 0.682, 3.84, 0.428, 43, bronze)
  letters(end, 0, 35.361, 0.682, 3.79, 0.283, 57, bronze)
  for (let i of [-1, 1]) lobby.box(i * 1.96, 32.61, 0.861, 0.14, 6.64, 0.215, bronze)
}

function galleries() {
  arcade()
  // Step the metal cap over the storefronts, around the entire south terrace.
  const verges = [
    [-134.63, 11.69],
    [-131.11, 3.25],
    [-114.53, 3.28],
    [-114.11, 2.26],
    [-104.14, 2.44],
    [-101.35, 5.26],
    [-83.29, 5.31],
    [-72.61, 9.88],
    [-71.36, 14.14],
    [-52.56, 22.2],
    [-42.53, 18.21],
    [-39.2, 10.37],
    [-21.99, 10.14],
    [-21.9, 14.56],
  ]
  for (let i = 1; i < verges.length; i++) {
    const f = segment(verges[i - 1], verges[i]),
      y = i < 4 ? 38.66 : i < 6 ? 39.75 : 38.81
    f.box(0, y + 0.106, 0, f.length, 0.29, 0.189, 0xaea492)
    f.box(0, y + 0.396, 0, f.length + 0.044, 0.079, 0.241, 0xe4dbca)
    for (let j = 0; j < f.length; j += 1.38)
      f.box(j - f.length * 0.5, y + 0.138, 0, 0.025, 0.342, 0.274, 0x8e8d81)
  }

  const east = storefront([-21.9, 14.56], [-21.99, 10.14], deck, 49, 0x302b2f, 38.81)
  east.box(0, 38.81, 0.29, east.length + 0.76, 0.201, 0.691, 0xcabb88)
  east.box(0, 39.01, 0.29, east.length + 0.76, 0.084, 0.714, light)
  const west = storefront([-131.11, 3.25], [-134.63, 11.69], deck, 44, wine, 38.68)
  const shops = [
    [[-114.53, 3.28], [-122.76, 3.27], 0, 0x363c40, 38.66],
    [[-122.76, 3.27], [-131.11, 3.25], 44, wine, 38.66],
    [[-104.14, 2.44], [-114.11, 2.26], 0, 0x493d3a, 39.71],
    [[-101.35, 5.26], [-104.14, 2.44], 0, 0x493d3a, 39.64],
    [[-92.21, 5.28], [-101.35, 5.26], 0, 0x363637, 38.81],
    [[-83.29, 5.31], [-92.21, 5.28], 0, 0x554a42, 38.81],
    [[-72.61, 9.88], [-83.29, 5.31], 0, 0x33383b, 38.81],
    [[-39.2, 10.37], [-42.53, 18.21], 49, 0x302b2f, 38.81],
    [[-30.52, 10.24], [-39.2, 10.37], 49, 0x302b2f, 38.81],
    [[-21.99, 10.14], [-30.52, 10.24], 55, 0x302b2f, 38.81],
  ]
  for (let [a, b, sign, col, y] of shops) {
    const f = storefront(a, b, deck, sign, col, y)
    if (sign === 0) {
      const shop = f.length
      f.box(0, y - 0.48, 0.69, shop - 0.22, 0.28, 0.112, 0x453830)
      for (let i = -2; i <= 2; i++) {
        f.box(i * shop * 0.176, y - 0.347, 0.753, shop * 0.13, 0.026, 0.077, light, 24)
        f.box(i * shop * 0.176, y - 0.456, 0.753, shop * 0.081, 0.013, 0.074, 0xe5d6a4)
      }
    }
    const w = f.length
    f.box(0, y + 0.018, 0.241, w, 0.16, 0.778, 0xb7aa8b)
    f.box(0, y + 0.122, 0.259, w, 0.084, 0.784, silver)
    if ((sign === 49 || sign === 55) && a[0] !== -39.2) {
      f.box(0, y + 0.14, 0.05, w, 1.24, 0.351, 0xcabb88)
      f.box(0, y + 1.38, 0.074, w, 0.101, 0.48, light)
      for (let s of [-1, 1]) f.box(s * (w / 2 - 0.12), y + 0.15, 0.221, 0.063, 1.21, 0.093, brass)
    }
  }
  for (let j = -1; j <= 1; j++) {
    const x = j * 1.9
    west.box(x, deck + 0.736, 1.74, 1.249, 0.078, 0.74, light)
    for (let s of [-1, 1]) {
      west.box(x + s * 0.37, deck, 1.74, 0.064, 0.742, 0.115, bronze)
      west.box(x + s * 0.58, deck + 0.412, 2.37, 0.51, 0.082, 0.56, 0xddddd2)
      west.box(x + s * 0.58, deck + 0.484, 2.604, 0.51, 0.42, 0.067, 0x912134)
      west.box(x + s * 0.58, deck, 2.37, 0.127, 0.446, 0.125, grey)
    }
  }
  const sign = segment([-41.21, 5.91], [-41.21, 14.33]),
    b = sign.box
  for (let s of [-1, 1]) b(3.8 * s, deck, 0, 0.211, 5.31, 0.241, grey)
  b(0, 38.31, 0, 8.49, 2.53, 0.217, 0x51493b)
  for (let j = 0; j <= 4; j++) b(0, 38.35 + j * 0.59, 0.119, 8.46, 0.044, 0.034, 0x655f55)
  letters(sign, 0, 39.719, 0.161, 7.94, 0.778, 42)
  letters(sign, -1.22, 38.659, 0.161, 5.39, 0.91, 43)
  for (let x of [2.08, 3.23]) {
    b(x, 39.01, 0.171, 0.547, 0.077, 0.064, light)
    for (let j of [-1, 1])
      beam(sign.point(x, 38.81, 0.183), sign.point(x + j * 0.303, 39.12, 0.183), 0.045, light)
  }
  b(0, 40.839, 0, 8.62, 0.086, 0.397, silver)
  const reverse = segment([-41.21, 14.33], [-41.21, 5.91])
  letters(reverse, 0, 39.719, 0.153, 7.94, 0.778, 42)
  letters(reverse, 0, 38.659, 0.153, 5.39, 0.91, 43)
  const entry = segment([-71.34, 14.12], [-72.61, 9.88])
  window(entry, deck, entry.length, 54, 0x464038, 38.8, 0.171)
  for (let i = 0; i < 3; i++) {
    const a = -73.1 - i * 1.39
    axis.box(a, deck, 9.86, 0.083, 3.19, 0.097, bronze)
  }
  const rear = segment([-52.56, 22.2], [-71.36, 14.14])
  const across = segment([-42.53, 18.21], [-52.56, 22.2])
  for (let f of [rear, across]) {
    const n = Math.ceil(f.length / 6)
    for (let j = 0; j < n; j++) {
      const sub = frame(...f.p(f.length * ((j + 0.5) / n - 0.5), 0.205), f.heading)
      window(sub, deck, f.length / n, 0, 0x625343, 38.73)
    }
  }

  // Glazed clerestories and servicing on the upper terrace.
  for (let [u, v, w, z, y] of [
    [-117, 9.36, 6.28, 2.21, 39.75],
    [-96, 12.85, 7.5, 2.34, 39.75],
    [-62, 23.9, 6.24, 1.92, 38.81],
    [-40, 20.7, 4.4, 2.48, 38.81],
  ]) {
    const f = frame(...axis.p(u, v), heading)
    f.box(0, y, 0, w, 0.297, z, 0x88857b)
    for (let s of [-1, 1]) {
      const m = Math.ceil(w / 1.24),
        q = f.point
      quad(
        q(-w / 2, y + 0.298, s * z * 0.5),
        q(w / 2, y + 0.298, s * z * 0.5),
        q(w / 2, y + 0.701, 0),
        q(-w / 2, y + 0.701, 0),
        0x687477,
        30,
        0,
        0,
        m,
        1,
      )
      for (let i = 0; i <= m; i++) {
        const x = w * (i / m - 0.5)
        beam(q(x, y + 0.297, s * z * 0.5), q(x, y + 0.716, 0), 0.043, silver, 4)
      }
    }
  }
  for (let j = 0; j < 4; j++) {
    const u = -109.55 + j * 2.81
    axis.box(u, 39.75, 10.41, 2.16, 0.711, 1.52, 0xb4b1a9)
    lathe(
      ...p(u, 40.461, 10.41),
      [
        [0.583, 0],
        [0.557, 0.126],
        [0, 0.126],
      ],
      0x4d5250,
      12,
    )
    for (let i = -2; i <= 2; i++) axis.box(u + 0.149 * i, 40.593, 10.41, 0.028, 0.027, 0.94, silver)
  }
}
export function triangle(id, faces, shades) {
  const cafe = id === 'B106911'
  let index = 0
  for (let [t, rings] of faces) {
    if (t === 'G') continue
    const r = rings[0],
      h = r.map((v) => v[1]),
      hi = Math.max(...h),
      lo = Math.min(...h)
    let tone = shades[index++ % shades.length],
      local = r.map(([x, y, z]) => uv(x, z))
    if (t === 'W') {
      let a = r[0],
        b = r.find((v) => hyp(v[0] - a[0], v[2] - a[2]) > 0.05)
      if (!b) continue
      const angle = Math.atan2(b[2] - a[2], b[0] - a[0])
      if (
        lo === 35.29 &&
        hi > 56 &&
        hi < 81 &&
        local.every(([u, v]) => v > -12 && v < -8.25) &&
        hyp(b[2] - a[2], b[0] - a[0]) > 6
      ) {
        // Recess the glazed elevation behind the soffit of the two projecting floors.
        for (let pt of r) {
          pt[0] += 1.62 * sin(0.593)
          pt[2] -= 1.62 * cos(0.593)
        }
      }
      const along = ([x, y, z]) => [(x - a[0]) * cos(angle) + (z - a[2]) * sin(angle), y]
      const back = hi > 48 && local.every(([u, v]) => v < -24 && u > -112)
      polygon(rings, along, tint(cafe ? 0xc7bca9 : hi > 42 ? 0xd2c7b2 : 0xbcb5a9, tone), back ? 29 : 0)
    } else {
      const glassRoof = !cafe && hi === 50.32 && lo === 36.24
      const flat = hi === lo
      const project = ([x, y, z]) => [x, z]
      if (glassRoof) {
        polygon(rings, project, 0x413f3e, 30, ([x, y, z]) => {
          const [u, v] = uv(x, z)
          return [((v + 31.56) * 9) / 14.22, ((y - 36.24) * 12) / 14.08]
        })
      } else if (!cafe && hi === 35.29 && flat) polygon(rings, project, 0xffffff, 246)
      else if (flat && lo > 37) {
        polygon(rings, project, tint(lo > 44 ? 0x9b978c : 0xb1aca0, tone), 247, ([x, y, z]) => {
          const [u, v] = uv(x, z)
          return [(u - local[0][0]) * 0.521, (v - local[0][1]) * 0.648]
        })
        for (let i = 0; i < local.length; i++) {
          const a = local[i],
            b = local[(i + 1) % local.length]
          if (hyp(a[0] - b[0], a[1] - b[1]) > 0.51) edge(a, b, lo, 0.098)
        }
      } else
        polygon(rings, project, cafe ? 0x8a857a : 0xaba69b, cafe ? 247 : 0, ([x, y, z]) => [
          (x - r[0][0]) * 0.64,
          (z - r[0][2]) * 0.866,
        ])
    }
  }
  if (cafe) cornerShop()
  else {
    sauramps()
    southBays()
    galleries()
  }
  tier(0)
}
