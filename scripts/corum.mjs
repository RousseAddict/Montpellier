import { lettering } from '../src/lettering.js'
import { g, tier, frame, tri, quad, beam, post, pi, cos, sin } from './mesh.mjs'
import { letters } from './signs.mjs'

const a = 0.151,
  f = frame(188.55, -457.02, a),
  west = frame(...f.p(0, 0), a + pi / 2)
const granite = 0xc89081,
  shadow = 0x644a48,
  metal = 0x343539,
  white = 0xf7f1dc,
  steel = 0x928d87
function ribbon(r, x, y, z, w, h, n, l = 1, tone = 0x293941) {
  const b = r.box,
    p = r.point
  b(x, y - 0.078, z - 0.062, w + 0.17, h + 0.16, 0.176, 0x262429)
  quad(
    p(x - w / 2, y, z + 0.045),
    p(x + w / 2, y, z + 0.045),
    p(x + w / 2, y + h, z + 0.045),
    p(x - w / 2, y + h, z + 0.045),
    tone,
    30,
    0,
    0,
    Math.min(n, 52),
    l,
  )
  for (let i = 0; i <= n; i++) b(x + w * (i / n - 0.5), y, z + 0.096, 0.076, h, 0.153, metal)
  for (let i = 0; i <= l; i++) b(x, y + (h * i) / l, z + 0.077, w, 0.071, 0.196, i === 0 ? steel : metal)
  b(x, y + h + 0.042, z + 0.111, w + 0.31, 0.106, 0.4, shadow)
}
function type(r, x, y, z, w, h, k) {
  letters(r, x + 0.055, y - 0.08, z, w, h, k, 0x513c39)
  letters(r, x, y, z + 0.079, w, h, k, white)
}
function emblem(r, x, y, z, w) {
  const p = (i) =>
    r.point(
      x + w * sin((i * pi) / 5) * (i % 2 ? 0.64 : 1),
      y + w * cos((i * pi) / 5) * (i % 2 ? 0.64 : 1),
      z,
    )
  for (let j = 0; j < 10; j++) beam(p(j), p(j + 1), w * 0.13, white, 9)
}
function westFront() {
  // Berlioz and congress levels share continuous reveals, not separate bays.
  for (let [start, end] of [
    [2, 32.5],
    [33.2, 69.8],
    [70.4, 101.8],
    [105, 130],
    [133, 173.7],
  ]) {
    const w = end - start,
      k = -(end + start) / 2
    for (let y of [41.51, 43.75]) ribbon(west, k, y, 0.153, w, 0.694, Math.round(w / 1.34))
  }
  for (let i = 0; i < 5; i++) {
    const x = -10.88 - i * 19.86
    ribbon(west, x, 34.91, 0.082, 19.81, 5.39, 12, 3, 0x29292c)
    west.box(x, 40.34, 0.38, 19.86, 0.242, 0.95, shadow)
    for (let j = -1; j <= 1; j++) {
      let u = x + 6.62 * j
      post(...west.point(u, 34.71, 0.641), 0.321, 5.74, granite, 14)
      west.box(u, 40.254, 0.73, 0.395, 0.044, 0.29, 0xffedce, 24)
    }
  }
  for (let j = 0; j < 6; j++) {
    const x = -11.16 - j * 3.19
    ribbon(west, x, 35.11, 0.58, 3.04, 3.74, 4, 2)
    for (let s of [-1, 1]) west.box(x + 0.14 * s, 36.09, 0.769, 0.038, 1.21, 0.06, steel)
  }
  // Rounded corner of the recessed lobby at the foot of the stair.
  for (let j = 0; j < 14; j++) {
    const t = ((j + 0.5) * pi) / 28
    const r = frame(...f.p(3.96 - 4.1 * cos(t), -87.35 - 4.1 * sin(t)), a + pi / 2 + t)
    ribbon(r, 0, 35, 0.08, 0.465, 5.34, 1, 3)
  }
  west.box(-87.26, 37.64, 0.374, 15.24, 1.16, 0.351, metal)
  type(west, -87.26, 37.83, 0.59, 14.65, 0.784, 63)
  for (let y of [26.4, 30.32, 34.22, 38.01]) {
    for (let [x, w] of [
      [-114, 20],
      [-151.6, 42.25],
    ]) {
      if (y === 30.32 && w > 30) continue
      ribbon(west, x, y, 0.202, w, 0.72, Math.round(w / 1.51), 1, 0x293b44)
    }
  }
  type(west, -152.02, 31.19, 0.283, 21.65, 2.85, 60)
  type(west, -152.02, 29.61, 0.252, 21.71, 0.96, 61)
  emblem(west, -166, 36.56, 0.353, 1.21)
  type(west, -157.3, 36.18, 0.235, 12.33, 0.78, 62)
  // The last high panel is returned square at the tram end.
  const westHead = frame(...f.p(10.27, -174.85), a + pi / 2)
  ribbon(westHead, 0, 46.7, 0.129, 17.8, 1.63, 13, 2)
}
function nose() {
  // Surveyed crown. Letter groups follow the curvature without stretching.
  const r = 44.12
  function bay(angle) {
    return frame(...f.p(27.57 + r * sin(angle), -145.01 - r * cos(angle)), a + pi + angle)
  }
  for (let j = 0; j < 28; j++) {
    const t = (j - 13.5) * 0.02855,
      fac = bay(t)
    ribbon(fac, 0, 20.14, 0.14, 1.254, 3.72, 1, 2)
    if (j > 2 && j < 25) ribbon(fac, 0, 39.54, 0.189, 1.247, 5.37, 1, 5, 0x1f3c52)
    fac.box(0, 48.57, 0.16, 1.27, 0.17, 0.61, shadow)
    fac.box(0, 49.19, 0.11, 1.283, 0.135, 0.46, white)
    fac.box(0, 53.48, 0.11, 1.286, 0.173, 0.39, granite)
  }
  for (let [y, w, h, label] of [
    [35.02, 21.31, 2.85, 60],
    [33.12, 23.16, 0.94, 61],
    [46.11, 27.13, 1.281, 62],
  ]) {
    const segmentCount = 28
    for (let j = 0; j < segmentCount; j++) {
      const t = ((0.5 - (j + 0.5) / segmentCount) * w) / r
      const p = bay(t).point,
        k = (0.51 * w) / segmentCount
      const u = j / segmentCount,
        v = (j + 1) / segmentCount,
        [x0, top, w0, height] = lettering(label),
        high = 1 - (top + 2) / 2048
      quad(
        p(-k, y, 0.304),
        p(k, y, 0.304),
        p(k, y + h, 0.304),
        p(-k, y + h, 0.304),
        white,
        41,
        (x0 + 2 + (w0 - 4) * u) / 2048,
        1 - (top + height - 2) / 2048,
        (x0 + 2 + (w0 - 4) * v) / 2048,
        high,
      )
    }
  }
  emblem(bay(0), 0, 28.25, 0.398, 2.97)
}
function atrium() {
  const b = f.box,
    p = f.point
  // 19.8 by 65.8 m lantern, with a narrower projecting strip on its ridge.
  for (let s of [-1, 1]) {
    const edge = s < 0 ? 17.92 : 37.67,
      crest = s < 0 ? 27.75 : 32.26
    for (let i = 0; i < 32; i++) {
      const z = -33.31 - (65.74 * i) / 32,
        d = z - 65.74 / 32
      const pt = (k, t) => p(edge + (crest - edge) * k, 50.052 + 0.56 * k, t)
      const m = s === -1 ? 6 : 4
      for (let j = 0; j < m; j++)
        quad(
          pt(j / m, z),
          pt(j / m, d),
          pt((j + 1) / m, d),
          pt((j + 1) / m, z),
          [0x49616d, 0x475865, 0x586570, 0x415867][(j * 7 + i * 3) % 4],
          9,
        )
      beam(pt(0, z), pt(1, z), i % 4 ? 0.049 : 0.104, steel, 6)
      if (i % 4 === 0) beam(pt(0, z - 0.17), pt(1, z - 0.17), 0.053, white, 5)
      if (s < 0) {
        quad(
          p(27.76, 51.045, z),
          p(32.27, 51.045, z),
          p(32.27, 51.045, d),
          p(27.76, 51.045, d),
          0x69818c,
          9,
        )
        beam(p(27.74, 51.084, z), p(32.28, 51.084, z), 0.056, metal)
      }
    }
    for (let j = 0; j <= (s < 0 ? 6 : 4); j++) {
      const k = j / (s < 0 ? 6 : 4)
      b(edge + (crest - edge) * k, 50.042 + 0.56 * k, -66.19, 0.089, 0.098, 65.85, steel)
    }
    b(edge, 49.91, -66.21, 0.32, 0.38, 65.89, granite)
    b(crest, 50.56, -66.19, 0.139, 0.61, 65.84, metal)
  }
  for (let i = 0; i < 8; i++)
    for (let x of [24.99, 27.71, 30.46]) {
      b(x, 53.19, -150 - i * 1.86, 2.51, 0.12, 1.68, 0x526068, 9)
    }
  for (let z of [-108.25, -112.1, -115.9, -119.63]) {
    b(27.64, 52.94, z, 17.19, 0.24, 3.67, 0x707573)
    for (let j = 0; j < 11; j++) b(27.64, 53.19, z - 1.62 + 0.31 * j, 17.32, 0.055, 0.049, 0x979997)
  }
  ribbon(f, 27.7, 43.59, -33.08, 16.58, 6.46, 13, 4)
  type(f, 27.74, 47.64, -32.84, 10.69, 1.37, 60)
  for (let s of [-1, 1]) ribbon(f, 27.7 + s * 6.46, 43.56, -32.87, 3.23, 3.07, 4)
}
function east() {
  for (let [x, z, x1, z1] of [
    [56.28, -194.89, 56.27, -137.48],
    [56.27, -137.48, 70.32, -36.68],
    [70.32, -36.68, 76.09, -17.85],
  ]) {
    const span = Math.hypot(x1 - x, z1 - z),
      r = frame(...f.p((x + x1) / 2, (z + z1) / 2), a + Math.atan2(z - z1, x - x1))
    for (let j of [39.6, 42.36]) ribbon(r, 0, j, 0.272, span * 0.871, 1.01, Math.round(span / 1.93))
    r.box(0, 45.81, 0.146, span, 0.19, 0.481, granite)
    for (let j = 0; j < span; j += 7.72) r.box(j - span / 2, 45.98, -0.211, 0.158, 0.88, 0.148, steel)
    r.box(0, 46.79, -0.21, span, 0.095, 0.092, steel)
  }
  type(f, 60.37, 42.06, -17.43, 17.17, 1.156, 62)
  emblem(f, 49.32, 42.91, -17.19, 1.48)
  ribbon(f, 60.19, 40.11, -17.5, 6.13, 1.44, 6)
  const left = frame(...f.p(4.18, -4.18), a + 0.7854)
  ribbon(left, 0, 40.31, 0.13, 11.2, 4.61, 6, 3)
  const right = frame(...f.p(40.62, -15.08), a + 0.7854)
  type(right, 0.91, 46.01, 0.47, 7.91, 0.664, 62)
  emblem(right, -4.41, 46.4, 0.67, 0.99)
}
export function corum() {
  westFront()
  nose()
  atrium()
  east()
  foyer()
}
function flight(z1, z2, h1, h2, w1, w2, n) {
  const q = (j, s, h) => f.point(27.78 + (w1 + ((w2 - w1) * j) / n) * s * 0.5, h, z1 + ((z2 - z1) * j) / n)
  for (let j = 0; j < n; j++) {
    const h = h1 + ((j + 1) * (h2 - h1)) / n
    quad(q(j, -1, h), q(j, 1, h), q(j + 1, 1, h), q(j + 1, -1, h), 0xd2b9a5)
    quad(q(j, -1, h), q(j, 1, h), q(j, 1, h - (h2 - h1) / n), q(j, -1, h - (h2 - h1) / n), 0xa87968)
    beam(q(j, -1, h), q(j, 1, h), 0.021, white, 4)
  }
  for (let t of [-0.956, -0.37, 0.37, 0.956]) {
    for (let k = 0; k <= n; k += 2) post(...q(k, t, h1 + ((h2 - h1) * k) / n - 0.08), 0.028, 1.03, metal)
    beam(q(0, t, h1 + 0.93), q(n, t, h2 + 0.93), 0.036, metal)
  }
}
export function corumWalk() {
  // First flight is centred 8 m further west than the upper flight.
  for (let i = 0; i < 7; i++) {
    const start = i * 0.344
    f.box(18.83 + start, 38.86, -start + 0.082, 37.49, 0.217 + i * 0.184, 0.35, 0xd9bda8)
  }
  flight(-10.34, -19.47, 40.21, 43.58, 34.46, 16.73, 21)
  for (let t of [9.76, 19.2, 29.07]) {
    beam(f.point(t, 39.97, 0.26), f.point(t + 2.34, 41.15, -2.16), 0.044, metal)
    post(...f.point(t, 38.93, 0.26), 0.041, 1.04, metal)
    post(...f.point(t + 2.34, 40.14, -2.16), 0.041, 1.01, metal)
  }
  // Lower plaza, external lift and steel walkway.
  const lift = frame(...west.p(-108.26, 7.72), a + pi / 2)
  lift.box(0, 28.86, 0, 3.71, 11.3, 3.04, 0x354548, 9)
  for (let s of [-1, 1]) {
    for (let j = -1; j <= 1; j++) lift.box(j * 1.82, 28.9, s * 1.567, 0.112, 11.4, 0.126, metal)
    for (let j = 0; j <= 6; j++) lift.box(0, 29 + j * 1.8, s * 1.57, 3.76, 0.124, 0.102, metal)
  }
  west.box(-83.96, 38.59, 7.72, 45.62, 0.336, 3.27, steel)
  for (let s of [-1, 1]) {
    const v = 7.72 + s * 1.63
    for (let h of [38.58, 38.97, 39.94]) west.box(-83.96, h, v, 45.63, 0.078, 0.082, metal)
    for (let i = 0; i < 26; i++) {
      const u = -61.21 - 1.74 * i
      beam(west.point(u, 39, v), west.point(u - 1.74, 39.94, v), 0.047, steel)
      beam(west.point(u, 39.94, v), west.point(u - 1.74, 39, v), 0.047, steel)
    }
  }
  // The upper bridge returns to the public promenade above the entrance.
  west.box(-61.3, 38.58, 11.83, 4.18, 0.373, 11.49, 0xb6a495)
  for (let j of [-1, 1]) {
    const u = -61.3 + 2.04 * j
    for (let h of [39.13, 39.46, 39.97]) west.box(u, h, 12.14, 0.057, 0.061, 7.16, metal)
    for (let z = 9; z < 16.2; z += 1.4) west.box(u, 38.89, z, 0.063, 1.14, 0.067, metal)
  }
  const b = west.box
  for (let i = 0; i < 22; i++) {
    const z = -3.46 - i * 0.325,
      y = 38.99 - i * 0.182
    b(z, 34.51, 1.61, 0.327, y - 34.51, 2.83, 0xd4bba1)
  }
  for (let v of [0.39, 2.92]) {
    beam(west.point(-3.29, 39.95, v), west.point(-10.38, 35.97, v), 0.051, metal)
    for (let j = 0; j <= 5; j++)
      post(...west.point(-3.46 - 1.32 * j, 38.91 - 0.742 * j, v), 0.041, 1.03, metal)
  }
  // Protect the stair landing from the rising DTM on the east side.
  const corners = [
    [2.11, -2.13],
    [8.4, -8.4],
    [8.41, -10.49],
    [45.04, -10.66],
    [45, -2.31],
  ]
  for (let i = 1; i < corners.length - 1; i++) {
    const p = (j) => f.point(corners[j][0], 40.206, corners[j][1])
    tri(p(0), p(i), p(i + 1), 0xd5baa9)
  }
  for (let i = 0; i < 16; i++) f.box(26.33, 40.213, -3.2 - i * 0.437, 31.6, 0.009, 0.024, 0xb29686)
  for (let i = 0; i <= 18; i++) f.box(10.53 + 1.732 * i, 40.215, -6.48, 0.025, 0.01, 6.99, 0xb09687)
  for (let u of [-102, -91, -80, -69]) post(...west.point(u, 28.4, 7.7), 0.29, 10.24, steel)
}

// Porte de l'Esplanade. The actual threshold lies another 13.7 metres
// behind the top step. Panel joints follow the two oblique side walls.
function foyer() {
  const b = f.box,
    p = f.point
  for (let i = 0; i < 10; i++) {
    let z = -32.98 + i * 1.35
    quad(
      p(19.1, 43.603, z),
      p(36.31, 43.603, z),
      p(36.31, 43.603, z + 1.35),
      p(19.1, 43.603, z + 1.35),
      0xd6b9a6,
      87,
      0,
      z,
      17.21,
      z + 1.35,
    )
  }
  for (let i = 0; i < 6; i++) {
    const x = 20.931 + 2.705 * i
    ribbon(f, x, 43.622, -31.908, 2.57, 3.14, 2, 1, 0x264454)
    for (let s of [-1, 1]) {
      b(x + s * 0.133, 44.29, -31.717, 0.049, 1.331, 0.061, 0xbfb9a6)
      b(x + s * 1.23, 43.64, -31.719, 0.089, 3.14, 0.093, steel)
    }
    b(x, 45.08, -31.711, 2.578, 0.071, 0.06, white)
    b(x, 46.804, -31.463, 2.702, 0.179, 1.375, metal)
    b(x, 46.735, -31.012, 1.98, 0.043, 0.164, 0xffedc1, 24)
  }
  for (let [u, v, z] of [
    [19.31, 10.33, -10.3],
    [36.09, 45.02, -10.3],
  ]) {
    for (let k = 0; k < 22; k++) {
      const s = k / 21,
        x = v + s * (u - v)
      const y = 40.17 + 3.38 * s
      b(x, y, z - s * 9.218, 0.485, 0.29, 0.486, granite, 25)
      b(x, y + 0.246, z - s * 9.218, 0.483, 0.072, 0.481, 0xd5ac99)
    }
  }
  for (let [v, h] of [
    [-10.23, 40.233],
    [-19.59, 43.614],
  ]) {
    let w = v > -12 ? 33.87 : 16.6
    quad(
      p(27.78 - w / 2, h, v),
      p(27.78 + w / 2, h, v),
      p(27.78 + w / 2, h, v + (h > 42 ? -0.482 : 0.482)),
      p(27.78 - w / 2, h, v + (h > 42 ? -0.482 : 0.482)),
      0xe6d4ba,
      88,
      0,
      0,
      w,
      0.48,
    )
  }
  for (let j = 0; j < 6; j++) {
    let z = -79.77 - j * 2.993
    ribbon(west, z, 35.134, 0.796, 2.816, 3.011, 2, 1, 0x4c6270)
    for (let s of [-1, 1]) west.box(z + s * 0.127, 35.792, 0.982, 0.044, 1.337, 0.068, white)
    west.box(z, 38.131, 1.322, 3.02, 0.175, 1.987, shadow)
    west.box(z, 38.101, 2.187, 2.041, 0.045, 0.107, 0xffebcf, 24)
  }
  west.box(-87.34, 38.247, 1.803, 18.16, 0.724, 1.092, 0x483834)
  type(west, -87.39, 38.366, 2.398, 6.51, 0.47, 81)
  // Scored recesses either side of the lettering over the tram entrance.
  for (let [y, w] of [
    [28.66, 23.01],
    [35.34, 24.03],
  ]) {
    west.box(-152.08, y, 0.186, w, 0.198, 0.281, shadow)
    west.box(-152.08, y + 0.161, 0.355, w, 0.105, 0.104, granite)
  }
}
// The railway shelter is a single translucent roof, carried by four
// square cores. Struts fork out from each core to the eight panel bays.
export function glassHall() {
  const b = f.box,
    p = f.point
  const x = -16.839,
    start = -218.481,
    length = 64.074
  for (let v of [-210.7, -194.53, -178.41, -162.37]) {
    b(x, 20.62, v, 2.749, 8.826, 2.698, 0x8c9c8d, 52)
    for (let s of [-1, 1]) {
      for (let j of [-1, 1]) {
        b(x + s * 1.386, 20.62, v + j * 1.364, 0.128, 9.122, 0.136, metal)
        beam(
          p(x + s * 1.292, 26.926, v + j * 1.26),
          p(x + s * 6.067, 30.264, v + j * 5.917),
          0.104,
          metal,
          7,
        )
        beam(p(x + s * 1.339, 25.917, v + j * 1.31), p(x + s * 1.41, 30.354, v + j * 6.14), 0.102, steel, 7)
      }
      for (let j = 0; j < 6; j++) {
        b(x, 21.395 + j * 1.518, v + s * 1.4, 2.816, 0.073, 0.115, steel)
        b(x + s * 1.427, 21.395 + j * 1.518, v, 0.082, 0.077, 2.74, steel)
      }
    }
    b(x, 29.46, v, 3.438, 0.62, 3.476, 0x37484c)
  }
  for (let i = 0; i <= 32; i++) {
    const v = start + (i * length) / 32
    b(x, 30.329, v, 16.091, i % 4 ? 0.122 : 0.252, 0.101, 0x425354)
    if (i % 2 === 0)
      for (let s of [-1, 1]) {
        beam(p(x + s * 7.834, 30.292, v), p(x + s * 4, 29.611, v), 0.058, metal, 6)
        beam(p(x + s * 4, 29.611, v), p(x, 30.318, v), 0.058, metal, 6)
        b(x + s * 4, 29.607, v, 0.077, 0.761, 0.109, metal)
      }
  }
  for (let j = -4; j <= 4; j++) {
    b(x + j * 1.991, 30.416, start + length * 0.5, 0.096, 0.242, length, 0x4e6463)
    if (j % 2 === 0) b(x + j * 1.986, 29.641, start + length * 0.5, 0.094, 0.086, length, 0x394c4d)
  }
  tier(3)
  for (let k = 0; k < 32; k++)
    for (let i = -4; i < 4; i++) {
      const corner = (u, v) =>
        p(x + 1.99 * u, 30.585 + 0.133 * (1 - Math.abs(u) / 4), start + (v * length) / 32)
      quad(corner(i, k), corner(i + 1, k), corner(i + 1, k + 1), corner(i, k + 1), 0x8badad, 100)
    }
  tier(0)
}
function pennants() {
  const blue = 0x193b80,
    red = 0xc03235,
    w = 0xe7e4d9,
    gold = 0xedad3b,
    green = 0x398360
  const colors = [
    [blue, w, red],
    [blue, blue, blue],
    [0x25262b, red, gold],
    [red, gold, red],
    [green, w, red],
    [red, w, red],
    [0x252224, gold, red],
    [w, red, red],
    [red, w, blue],
    [green, w, 0xe7902b],
    [blue, gold, blue],
    [w, blue, w],
    [blue, w, red],
    [blue, blue, blue],
  ]
  for (let i = 0; i < colors.length; i++) {
    const z = -8.76 - i * 3.201
    const x = -8.77 - Math.max(0, -z - 46) * 0.811,
      y = 39.045
    post(...f.point(x, y - 0.23, z), 0.092, 11.33, 0xd9dbd5, 8, 0.047)
    post(...f.point(x, y + 11.08, z), 0.094, 0.13, white)
    f.box(x, y - 0.14, z, 0.49, 0.481, 0.523, steel)
    const pt = (u, v) =>
      f.point(
        x - 0.157 * u + 0.116 * sin(u * 1.47 + z * 0.5 + v * 0.42),
        y + 10.97 - 0.664 * v - 0.028 * u + 0.11 * cos(u * 0.611 + i),
        z + 0.367 * u,
      )
    for (let j = 0; j < 9; j++)
      for (let k = 0; k < 3; k++) {
        const flag = colors[i][[0, 4, 6, 9, 12].includes(i) ? Math.floor(j / 3) : k]
        quad(pt(j, k), pt(j + 1, k), pt(j + 1, k + 1), pt(j, k + 1), flag)
      }
    if (i === 1 || i === 13)
      for (let k = 0; k < 12; k++) {
        const [a, h, b] = pt(4.41 + 1.634 * cos((k * pi) / 6), 1.44 + 0.85 * sin((k * pi) / 6))
        post(a - 0.043, h, b, 0.057, 0.099, gold, 5)
      }
  }
}
export function corumCourt(person) {
  eastReturn()
  const p = f.point,
    b = f.box
  const q = (x, z, h = 0) => p(x, 38.983 - 0.0173 * z + 0.0023 * x + h, z)
  for (let i = 0; i < 22; i++) {
    const z = 0.219 + i
    for (let [x, u, c] of [
      [-8, 0, 0xd4c5ad],
      [0, 37, 0xd3bca8],
    ]) {
      quad(q(x, z), q(u, z), q(u, z + 1), q(x, z + 1), c, 87, x, z, u, z + 1)
    }
  }
  for (let x of [0, 9, 18, 27, 36]) {
    quad(q(x, 1, 0.014), q(x + 0.16, 1, 0.014), q(x + 0.16, 22, 0.014), q(x, 22, 0.014), 0x968475)
    for (let s of [3.61, 4.95]) {
      const h = q(x, s)[1] - 0.034
      post(...p(x, h, s), 0.101, 0.712, metal, 10, 0.096)
      post(...p(x, h + 0.592, s), 0.108, 0.048, white, 10)
    }
  }
  for (let i = 0; i < 38; i++) {
    let u = 2 + 34 * (0.5 + 0.488 * sin(i * 4.47)),
      z = 1.5 + 20 * ((i * 0.378) % 1)
    person(...f.p(u, z), q(u, z)[1], true)
  }
  for (let j = 0; j < 15; j++) {
    const x = 12.25 + 29 * ((j * 0.389) % 1)
    person(...f.p(x, -2.91 - 6.42 * ((j * 0.633) % 1)), 40.251, true)
    if (j % 2) person(...f.p(20.31 + j, -25 + 2.26 * sin(j)), 43.613, true)
  }
  for (let i = 0; i < 19; i++)
    person(...west.p(-63.16 - i * 1.741, 4.82 + sin(i * 5.41) * 2.41), 35.02, true)
  pennants()
  // The lower allée climbs under the glass canopy. Use the terrain's
  // own vertices at the returns and keep the crossing clear of the rails.
  for (let i = 0; i < 32; i++) {
    let u = -2.48 + 1.79 * i
    const v = -151.36 - Math.sqrt(47.17 ** 2 - (u - 26) ** 2)
    const [x, z] = f.p(u, v)
    const h = g(x, z)
    post(x, h - 0.193, z, 0.089, 1.031, metal, 8)
    post(x, h + 0.695, z, 0.099, 0.075, white, 8)
    if (i % 6 === 2) {
      post(x, h + 0.59, z, 0.056, 5.52, steel, 7)
      b(u, h + 6.083, v, 0.29, 0.158, 0.879, 0x424e52)
      b(u, h + 6.041, v - 0.15, 0.262, 0.058, 0.524, 0xffefd0, 24)
    }
  }
  for (let i = 0; i < 24; i++) {
    let u = -8 + 31 * ((i * 0.372) % 1),
      v = -199.6 - 2.9 * sin(i * 24.901)
    const [x, z] = f.p(u, v)
    if (Math.abs(0.47 * (x - 204) + 0.883 * (z + 661)) > 6.1) person(x, z, g(x, z) + 0.015, true)
  }
  for (let i = 0; i < 30; i++) {
    const u = -23.91 + ((i * 5.352) % 4) * 4.32,
      v = -194.64 + 18 * ((i * 0.317) % 1)
    if (Math.abs(u + 16.8) < 2.23) continue
    const [x, z] = f.p(u, v)
    person(x, z, g(x, z) + 0.053, true)
  }
}
function eastReturn() {
  // Six additional metres of raised pavement to the east of the flight.
  for (let i = 0; i < 7; i++) {
    const u = 37.46 + 0.344 * i
    f.box(u, 38.604, 2.02, 0.351, 0.47 + i * 0.186, 5.46, 0xd8bfa6)
    f.box(u - 0.148, 39.076 + i * 0.186, 2.04, 0.053, 0.021, 5.42, white)
  }
  f.box(42.57, 39.27, 1.17, 5.85, 0.928, 7.044, 0xcdb19c)
  for (let i = 0; i < 8; i++) f.box(42.61, 40.199, -1.93 + 0.856 * i, 5.78, 0.019, 0.022, shadow)
}
