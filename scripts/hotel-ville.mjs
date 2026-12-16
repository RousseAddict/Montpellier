import { frame, quad, beam, post, polygon, tri, pi, tier, sin, cos, g } from './mesh.mjs'
import { letters } from './signs.mjs'
import { squareY, lakeY, angle, townUV, edge, shore } from './ville-levels.mjs'

const f = frame(1413.63, 1034.35, angle),
  p = f.point,
  b = f.box
const north = frame(...f.p(0), angle + pi)
const blue = 0x1e3951,
  ink = 0x182936,
  sky = 0x507b9a,
  steel = 0x95a7b1,
  pale = 0xdde2df,
  zinc = 0x586879
const along = (a, d, n, fn) => {
  for (let i = 0; i < n; i++) fn(a + ((d - a) * i) / n, a + ((d - a) * (i + 1)) / n, i)
}
function glass(r, l, t, h, H, z, n, col = sky, mat = 52) {
  const P = r.point
  quad(P(l, h, z), P(t, h, z), P(t, H, z), P(l, H, z), col, mat, 0, 0, n, (H - h) / 3.38)
  for (let i = 0; i <= n; i++) r.box(l + (i * (t - l)) / n, h, z + 0.044, 0.058, H - h, 0.115, blue)
}
function northWall() {
  const r = north,
    B = r.box,
    P = r.point
  // Tall double skin, five continuous banks of narrower sunshades above.
  for (let [l, t, y, n] of [
    [-25.07, -11.45, 15.89, 7],
    [11.32, 25.18, 15.89, 7],
    [-11.45, 11.32, 33.98, 12],
  ]) {
    glass(r, l, t, y, 54.78, 0.089, n)
    for (let i = 0; i <= n; i++) {
      let u = l + ((t - l) * i) / n
      B(u, y, 0.182, 0.088, 54.83 - y, 0.251, ink)
      if (i % 2 === 0) B(u, y, 0.373, 0.041, 54.98 - y, 0.058, steel)
    }
    for (let h of [16.93, 22.03, 28, 34.02, 37.42, 40.81, 44.16, 47.53, 50.95, 54.31]) {
      if (h < y) continue
      B((l + t) / 2, h, 0.24, t - l, 0.29, 0.52, blue)
      B((l + t) / 2, h + 0.267, 0.532, t - l, 0.056, 0.076, steel)
      if (h < 54) {
        const m = h < 33 ? 13 : 7
        tier(1)
        for (let j = 0; j < m; j++)
          B((l + t) / 2, h + 0.465 + 0.389 * j, 0.411, t - l, 0.046, 0.162, 0x446580)
        tier(0)
      }
    }
  }
  // Recessed cobalt glazing above the public lobby.
  glass(r, -11.45, 11.32, 17.32, 34, -2.929, 12, 0x163161, 62)
  for (let h of [23.58, 25.33, 27.11, 28.85, 30.65, 32.46]) B(0, h, -2.774, 22.68, 0.049, 0.111, steel)
  for (let j = -6; j <= 6; j++) {
    const x = j * 1.884
    B(x, 22.12, -2.761, 0.021, 11.84, 0.027, 0x91acbd)
    for (let i = 0; i < 6; i++) B(x, 23.55 + i * 1.78, -2.722, 0.081, 0.099, 0.088, pale)
  }
  for (let side of [-1, 1]) {
    B(side * 11.36, 17.27, -1.43, 0.184, 16.78, 3.25, blue)
    B(side * 11.37, 17.27, 0.33, 0.131, 16.81, 0.22, 0x355e89)
    for (let y of [19.38, 23.87, 29.11]) B(side * 11.22, y, -1.32, 0.083, 0.119, 2.93, 0x588aff, 24)
  }
  B(0, 33.907, -1.316, 22.91, 0.162, 3.34, ink)
  // Lobby ceiling, doors, handrails and the perforated balcony fascia.
  for (let j = -5; j <= 5; j++) B(j * 1.938, 33.833, -1.326, 0.076, 0.118, 3.237, 0x4172ac)
  for (let j = 0; j < 9; j++) {
    let z = 0.54 + 1.023 * j
    const y = 16.261 + j * 0.135
    b(0, 15.89, -9.69 + z, 22.85, y - 15.89, 1.036, 0xb9babe, 64)
    b(0, y, -10.174 + z, 22.84, 0.014, 0.071, pale)
  }
  for (let x of [-10.9, -5.69, 5.69, 10.9]) {
    for (let j = 0; j < 5; j++) post(...p(x, 16.19 + j * 0.27, -9.71 + j * 2.045), 0.039, 1.034, steel, 7)
    beam(p(x, 17.197, -9.93), p(x, 18.36, -1.013), 0.042, steel, 7)
  }
  B(0, 17.248, -0.072, 22.92, 0.184, 1.64, 0xc1c4c6)
  B(0, 21.48, -0.028, 22.91, 1.233, 1.071, blue)
  B(0, 21.404, -0.055, 22.905, 0.094, 1.198, steel)
  glass(r, -11.35, 11.23, 17.414, 21.48, -0.701, 18, 0x84979b, 63)
  for (let x of [-7.2, -2.4, 2.4, 7.2]) {
    B(x, 20.21, -0.378, 4.41, 0.147, 0.62, steel)
    for (let j = -1; j <= 1; j++) {
      B(x + j * 1.48, 17.412, -0.394, 0.075, 2.807, 0.134, pale)
      for (let s of [-1, 1]) B(x + j * 1.48 + s * 0.098, 18.11, -0.286, 0.032, 1.12, 0.036, steel)
    }
  }
  for (let j = -22; j <= 22; j++) B(j * 0.494, 21.235, -0.36, 0.067, 0.049, 0.74, 0xfff1c5, 24)
  for (let j = -61; j <= 61; j++) B(0.184 * j, 22.685, 0.523, 0.034, 0.959, 0.058, blue)
  B(0, 23.65, 0.503, 22.8, 0.064, 0.089, steel)
  letters(r, -7.93, 21.547, 0.556, 6.16, 0.852, 79)
  letters(r, 7.7, 21.604, 0.556, 6.48, 0.664, 80)
  for (let j = 0; j < 3; j++) {
    const x = 2.73 + j * 1.45
    beam(P(x, 22.61, 0.23), P(x, 31.75, 2.42), 0.035, steel, 6)
    for (let s = 0; s < 3; s++) {
      const flag = (t, h) =>
        P(x + 0.395 * t + sin(3.18 * t) * 0.088, 31.1 - h - 0.26 * t, 2.291 + 0.581 * t - h * 0.238)
      quad(
        flag(s, 0),
        flag(s + 1, 0),
        flag(s + 1, 2.438),
        flag(s, 2.438),
        [
          [0x1a3158, pale, 0xca3729],
          [0x213a81, 0x233d83, 0x213a81],
          [0xb8252e, 0xcd3531, 0xa91b23],
        ][j][s],
      )
    }
  }
}
function longWall(s) {
  const r = frame(...f.p(s * (s === 1 ? 25.126 : 25.27), 0), angle - (s * pi) / 2),
    B = r.box
  // At the Lez end the office floors bridge the pool. On the opposite
  // side the smaller opening is crossed by the lower gallery.
  for (let [a, d, y] of s === 1
    ? [
        [0, 39.3, 15.78],
        [39.3, 76.8, 34.81],
        [76.8, 90.26, 15.67],
      ]
    : [
        [0, 30, 15.78],
        [30, 65, 27.84],
        [65, 90.26, 16.09],
      ]) {
    let l = s === 1 ? -d : a,
      t = s === 1 ? -a : d
    glass(r, l, t, y, 54.76, 0.033, Math.round((d - a) / 1.414), 0x23394f)
    for (let h = 17.35; h < 54.5; h += 3.386) {
      if (h < y - 0.1) continue
      B((l + t) * 0.5, h, 0.17, d - a, 1.634, 0.384, blue, 74)
      B((l + t) * 0.5, h + 1.603, 0.332, d - a, 0.075, 0.215, 0x597694)
      tier(1)
      along(l, t, Math.ceil((d - a) / 2.82), (a, b, i) => {
        if ((i * 11 + Math.floor(h) * 7) % 5 === 1) {
          const q = (u, v) => r.point(u, h + 3.32 - 0.47 * v, 0.19 + 0.943 * v)
          quad(q(a, 0), q(b, 0), q(b, 1), q(a, 1), 0x587187, 74)
          for (let k of [a + 0.168, b - 0.168])
            beam(q(k, 0.856), r.point(k, h + 2.26, 0.14), 0.031, steel, 5)
        }
      })
      tier(0)
    }
  }
  const m = s === 1 ? -29.95 : 71.62
  B(m, 18, 0.59, 18.38, 34.37, 0.31, 0x1b3156, 74)
  for (let i = -7; i <= 7; i++) B(m + i * 1.293, 18, 0.83, 0.047, 34.37, 0.166, 0x364369)
  for (let i = 0; i <= 47; i++) B(m, 18 + i * 0.726, 0.828, 18.46, 0.071, 0.183, 0x495b8a)
}
function back() {
  const r = frame(...f.p(0, 90.35), angle)
  for (let [l, t, y] of [
    [-24.91, -7.54, 22.34],
    [-7.54, 11.68, 41.5],
    [11.68, 25.07, 16.12],
  ]) {
    glass(r, l, t, y, 54.8, 0.053, Math.round((t - l) / 1.389))
    for (let h = 23.09; h < 55; h += 3.37) {
      if (h < y) continue
      r.box((l + t) * 0.5, h, 0.096, t - l, 0.31, 0.54, blue)
      if (h < 41) r.box((l + t) * 0.5, h + 0.19, 1.29, t - l, 0.146, 2.52, steel)
    }
  }
  for (let h of [43.81, 47.18, 50.55, 53.92]) {
    r.box(0, h, 2.017, 49.82, 0.127, 4.251, 0x9baab4)
    r.box(0, h - 0.328, 4.095, 49.8, 0.303, 0.16, blue, 74)
    for (let j = -16; j <= 16; j++) r.box(j * 1.54, h + 0.157, 2.047, 0.057, 0.086, 4.195, steel)
  }
  for (let x of [-24.46, -23.96, 23.96, 24.46]) r.box(x, 23.15, 4.125, 0.156, 31.76, 0.169, blue)
  for (let j = 0; j < 6; j++) {
    const h = 23 + j * 3.37
    for (let x of [14.81, 18.74, 23.98]) r.box(x, h + 0.13, 2.57, 0.071, 1.118, 0.089, steel)
    r.box(19.36, h + 1.218, 2.58, 9.33, 0.066, 0.069, steel)
    for (let i = 0; i < 28; i++) r.box(14.81 + i * 0.339, h + 0.17, 2.58, 0.027, 1.056, 0.028, steel)
    for (let v of [1.459, 3.155]) {
      beam(r.point(19.1, h + 1.14, v), r.point(23.89, h + 4.411, v), 0.041, steel)
      for (let i = 0; i < 17; i += 2)
        r.box(19.1 + i * 0.284, h + 0.19 + i * 0.198, v, 0.041, 1.077, 0.041, steel)
    }
    beam(r.point(19.1, h, 3.12), r.point(23.926, h + 3.361, 3.12), 0.101, steel)
    for (let x of [14.81, 18.74, 23.98]) r.box(x, h + 0.13, 2.57, 0.071, 1.118, 0.089, steel)
    r.box(19.36, h + 1.218, 2.58, 9.33, 0.066, 0.069, steel)
    for (let i = 0; i < 28; i++) r.box(14.81 + i * 0.339, h + 0.17, 2.58, 0.027, 1.056, 0.028, steel)
    for (let v of [1.459, 3.155]) {
      beam(r.point(19.1, h + 1.14, v), r.point(23.89, h + 4.411, v), 0.041, steel)
      for (let i = 0; i < 17; i += 2)
        r.box(19.1 + i * 0.284, h + 0.19 + i * 0.198, v, 0.041, 1.077, 0.041, steel)
    }
    beam(r.point(19.1, h, 3.12), r.point(23.926, h, 3.12), 0.078, steel)
    for (let t = 0; t < 17; t++) r.box(19.1 + 0.284 * t, h + t * 0.198, 2.296, 0.285, 0.09, 1.66, zinc)
  }
}
function solar(l, t, a, d, h, H) {
  const pt = (u, v) => p(u, h + ((v - a) * (H - h)) / (d - a), v)
  quad(pt(l, a), pt(t, a), pt(t, d), pt(l, d), 0x243b53, 75, 0, 0, Math.round(t - l), 3)
  for (let x of [l, t]) beam(pt(x, a), pt(x, d), 0.065, steel)
  for (let v of [a, d]) beam(pt(l, v), pt(t, v), 0.066, pale)
  // Secondary triangular lattice visible through the slots between rows.
  const n = Math.round((t - l) / 1.73),
    pitch = (t - l) / n
  const bottom = H - 1.247
  b((l + t) / 2, bottom, d - 0.16, t - l, 0.126, 0.112, steel)
  for (let j = 0; j < n; j++) {
    const x = l + j * pitch,
      mid = p(x + pitch * 0.5, bottom, d - 0.16)
    for (let u of [x, x + pitch]) beam(mid, p(u, H - 0.079, d - 0.16), 0.051, pale, 5)
    beam(p(x, h - 0.102, a), p(x, H - 0.084, d), 0.043, zinc, 5)
  }
}
export function cityHall(id, faces) {
  if (id === 'batiment.20487492') {
    // The BD TOPO polygon inside the second patio identifies the array
    // visible from above. Its footprint has no street-level walls.
    for (let j = 0; j < 4; j++) {
      let v = 51.02 + j * 4.2
      solar(-11.47, 11.54, v, v + 3.61, 58.98, 58.438)
      for (let s of [-1, 1]) b(11.45 * s, 54.62, v + 1.82, 0.147, 4.26, 0.161, steel)
      for (let h of [55.32, 58.36]) b(0, h, v, 23.212, 0.167, 0.21, steel)
      for (let k = 0; k < 12; k++)
        beam(p(-11.49 + k * 1.913, 55.39, v), p(-9.577 + k * 1.913, 58.36, v), 0.048, steel)
    }
    return true
  }
  if (id !== 'B100663') return false
  for (const [kind, rings] of faces) {
    if (kind === 'G') continue
    let [x, y, z] = rings[0][0]
    if (kind === 'R' || kind === 'O') {
      if (kind === 'R' && y > 57.96) continue
      polygon(rings, ([x, h, z]) => [x, z], kind === 'R' ? 0x828993 : 0x7a8898, kind === 'O' ? 76 : 0)
    } else {
      const end = rings[0].find(([a, , b]) => Math.hypot(a - x, b - z) > 0.01)
      if (!end) continue
      const a = Math.atan2(end[2] - z, end[0] - x)
      const [u, v] = townUV(x, z)
      if (
        y >= 54.68 &&
        Math.abs(u) < 12.04 &&
        rings[0].every(([x, h, z]) => Math.abs(townUV(x, z)[0]) < 12.1 && h > 54)
      )
        continue
      polygon(rings, ([i, h, j]) => [(i - x) * cos(a) + (j - z) * sin(a), h], zinc, y > 54.6 ? 74 : 76)
    }
  }
  for (const [l, t, a, d, n] of [
    [-11.78, 11.74, 3.25, 19.76, 4],
    [-11.76, 11.76, 31.57, 51.11, 5],
    [-7.49, 11.68, 68.25, 87.94, 5],
  ]) {
    const pitch = (d - a) / n
    for (let j = 0; j < n; j++) {
      const v = a + j * pitch
      solar(l, t, v, v + pitch - 0.538, 58.975, 58.426)
      b((l + t) / 2, 58.21, v + 0.125, t - l, 0.553, 0.153, steel)
      for (let x of [l, t]) b(x, 54.57, v, 0.153, 4.35, 0.168, steel)
    }
  }
  for (let [x, a, d] of [
    [-17.55, 11.5, 26],
    [17.37, 11.4, 30.84],
    [-17.71, 65.1, 77.68],
    [17.29, 66.7, 77.7],
  ]) {
    b(x, 54.42, (a + d) / 2, 5.51, 3.97, d - a, zinc, 74)
    for (let j = 0; j < 5; j++) b(x - 2.04 + j * 1.018, 58.413, (a + d) / 2, 0.956, 0.106, d - a, 0xb6bdc1)
  }
  for (let s of [-1, 1]) {
    b(s * 25.014, 54.802, 45.13, 0.169, 0.41, 90.4, blue)
    for (let j = 0; j < 23; j++) b(s * 24.701, 54.82, 4.087 * j, 0.058, 1.149, 0.058, steel)
    for (let h of [55.45, 55.92]) b(s * 24.701, h, 45.13, 0.066, 0.059, 90.47, steel)
    longWall(s)
  }
  patio()
  northWall()
  back()
  return true
}
export function civicSquare(person) {
  const y = (v) => squareY(v) + 0.056
  const q = (x, v) => p(x, y(v), v)
  for (let i = 0; i < 57; i++) {
    const z = -119 + i * 2
    if (z + 2 > -8.5) break
    quad(q(-17.42, z), q(17.42, z), q(17.42, z + 2), q(-17.42, z + 2), 0xc6bfb3, 64)
  }
  for (let s of [-1, 1]) {
    for (let i = 0; i < 22; i++) {
      const v = -114.74 + i * 4.904
      b(s * 17.71, 19.612, v, 6.039, 0.277, 4.917, 0xd6d9da)
      b(s * 14.726, 19.52, v, 0.103, 0.238, 4.921, pale)
      b(s * 19.204, y(v) - 0.386, v, 0.187, 19.982 - y(v), 0.206, steel)
      b(s * 16.01, 19.571, v, 1.31, 0.044, 0.159, 0xffefc6, 24)
    }
    const r = frame(...f.p(s * 20.42), angle + (s * pi) / 2)
    for (let v = -114; v < -12; v += 6) {
      const h = y(v),
        a = v * s
      glass(r, a - 3, a + 3, h - 0.17, 19.57, 0, 5, 0x455a6b)
      r.box(a, 19.17, 0.08, 6, 0.401, 0.231, blue)
      r.box(a + 1, h, 0.07, 0.066, 2.87, 0.09, steel)
      r.box(a + 0.83, h + 0.74, 0.21, 0.065, 0.91, 0.073, pale)
      r.box(a + 2.94, h - 0.18, 0.05, 0.22, 19.61 - h, 0.33, steel)
    }
    for (let v = -100; v < -9; v += 15) {
      b(12.61 * s, y(v) - 0.034, v, 0.523, 0.422, 2.673, 0xacacad)
      b(12.61 * s, y(v) + 0.386, v, 0.566, 0.074, 2.682, 0x8a6f53)
      post(...p(14.25 * s, y(v) - 0.16, v + 2), 0.061, 4.843, ink)
      b(14.24 * s, y(v) + 4.629, v + 2, 0.342, 0.13, 0.414, steel)
    }
  }
  // A continuous water surface, with exposed edges retained at the bank.

  polygon([edge.map(([u, v]) => p(u, lakeY, v))], ([x, h, z]) => [x, z], 0x396159, 31)
  for (let i = 0; i < edge.length; i++) {
    let [x, z] = edge[i],
      [u, v] = edge[(i + 1) % edge.length]
    const w = Math.hypot(x - u, z - v),
      r = frame(...f.p(x, z), angle + Math.atan2(v - z, u - x))
    const h = i === 0 || i === 12 || i === 13 ? 16.84 : 10.739
    r.box(w * 0.5, 8.6, 0, w + 0.225, h - 8.6, 0.621, 0x958d80)
    r.box(w * 0.5, h, 0, w + 0.262, 0.148, 0.792, 0xbab4a5)
  }
  park(person)
  for (let i = 0; i < 39; i++) {
    const v = -97.82 + ((i * 43.76) % 86),
      u = 10.48 * sin(i * 32.57)
    person(...f.p(u, v), y(v), true)
  }
}
function patio() {
  // Inside returns of the two transverse openings. The glazing sits
  // behind a service gallery with an unbroken guard along the pool.
  const west = frame(...f.p(-11.38), angle - pi / 2)
  for (const [r, a, d, y, H, z] of [
    [f, -11.42, 25.02, 16.8, 34.81, 39.47],
    [west, -65.03, -39.48, 16.8, 27.82, 0.03],
    [north, -25, -11.62, 16.8, 34.81, -76.61],
    [north, 7.47, 11.48, 16.82, 34.8, -64.01],
  ]) {
    glass(r, a, d, y, H, z, Math.round((d - a) / 1.39), 0x496271)
    const m = (a + d) * 0.5,
      w = d - a
    for (let h = y; h < H - 0.3; h += 3.37) {
      r.box(m, h, z + 0.182, w, 0.411, 0.403, blue, 74)
      r.box(m, h + 0.354, z + 0.384, w, 0.061, 0.11, pale)
    }
    r.box(m, y - 0.192, z + 0.62, w, 0.215, 1.417, zinc)
    for (let j = a; j < d; j += 1.48) r.box(j, y, z + 1.194, 0.036, 1.11, 0.036, steel)
    for (let h of [0.54, 1.12]) r.box(m, y + h, z + 1.194, w, 0.044, 0.043, pale)
  }
  for (let x of [-11.29, -7.48, 11.64, 24.92])
    for (let v of [39.46, 76.73]) {
      if (x === -11.29 && v > 65) continue
      b(x, 9.8, v, 0.265, 24.94, 0.35, blue)
    }
  b(-17.96, 21.81, 47.43, 14.36, 6.09, 35.018, ink)
  for (let sign of [1, -1]) {
    const r = frame(...f.p(sign > 0 ? -10.685 : -25.23), angle - (pi / 2) * sign)
    glass(r, sign > 0 ? -65 : 30, sign > 0 ? -30 : 65, 22.09, 27.84, 0.043, 25)
    for (let h of [22.13, 24.88, 27.62]) r.box(-47.5 * sign, h, 0.186, 35, 0.21, 0.33, steel)
  }
  for (let j = 0; j < 16; j++) {
    const v = 40.56 + j * 1.546
    b(-11.072, 10.08, v, 0.241, 6.67, 0.203, 0x515c64)
    b(-10.921, 16.526, v, 0.362, 0.282, 0.131, steel)
  }
  for (let i = 0; i < 7; i++) {
    const h = 10.53 + i * 0.905
    b(-11.031, h, 52.12, 0.283, 0.14, 25.14, 0x829197)
  }
  // Plinth behind the lower promenade, tapering to the foot of the stairs.
  b(-18.27, 9.52, 51.84, 13.52, 6.683, 43.26, 0x858b91)
  b(-18.16, 16.2, 51.84, 13.85, 0.185, 43.26, 0xbabbb7)
  b(-16.32, 10.01, 84.56, 17.29, 6.572, 15.4, zinc)
  for (let i = 0; i < 28; i++) b(0.4, 10.04, 77.02 + i * 0.436, 21.75, 0.23 + i * 0.239, 0.444, 0xb2afa8)
  for (let x of [-7.31, 2.28, 11.41]) {
    beam(p(x, 11.233, 77.02), p(x, 17.714, 88.81), 0.047, steel)
    for (let j = 0; j < 7; j++) post(...p(x, 10.19 + j * 0.956, 77.02 + j * 1.744), 0.041, 1.061, steel)
  }
  for (let j = 0; j < 21; j++) b(18.21, 34.735, 40.06 + j * 1.799, 13.64, 0.134, 0.143, steel)
}
export const parkTrees = []
for (let i = 0; i < 100; i++) {
  const u = 27 + ((i * 11.547) % 38),
    v = -40 + ((i * 25.197) % 145)
  if ((v > -3 && shore(u, v) > 4.8 && u < 58 && v < 102) || (u < 40 && v < -8))
    parkTrees.push([...f.p(u, v), 5.13 + 2.71 * sin(i * 51.85)])
}
function park(person) {
  for (let i = 0; i < 28; i++) {
    let u = 27.66 + 0.885 * i,
      v = 40.62 - 1.664 * sin(i * 0.086)
    const [x, z] = f.p(u, v)
    const y = g(x, z)
    for (let j = 0; j < 5; j++) {
      const a = 0.59 * j + 0.788 * i
      beam(
        p(u, y - 0.5, v),
        p(u + 0.41 * cos(a), y + 0.463 + 0.483 * sin(i * 1.945 + j), v + 0.32 * sin(a)),
        0.129,
        0x66773d,
        5,
      )
    }
  }
  for (let i = 0; i < 8; i++) {
    const h = 10.32 + i * 0.776
    b(18.383, h, 76.75, 13.42, 0.139, 0.41, 0x4e6571)
    b(18.383, h + 0.136, 76.74, 13.42, 0.045, 0.472, 0x98a3a7)
  }
  for (let i = 0; i < 18; i++) {
    const u = -9.58 + i * 1.786
    b(u, 10.05, 39.741, 0.21, 6.82, 0.371, 0x677984)
  }
  for (let i = 0; i < 9; i++) {
    const h = 10.18 + i * 0.722
    b(6.75, h, 39.671, 32.17, 0.069, 0.373, 0xb0b8b1)
  }
  for (let j = 0; j < 8; j++) {
    let u = 29 + 1.57 * sin(j * 1.72),
      v = -6 + j * 5.71
    const [x, z] = f.p(u, v)
    person(x, z, g(x, z) + 0.068, true)
  }
}
