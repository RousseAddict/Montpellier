import { frame, g, lathe, box, hyp, pi, cos, sin, quad, beam, tint } from './mesh.mjs'
import { letters } from './signs.mjs'
const cream = 0xf4e9d1,
  stone = 0xddccb0,
  iron = 0x343839,
  slate = 0x4b555f,
  brass = 0xcb9f59
const square = frame(24, -19.15, -0.687)
const noise = (n) => {
  const x = Math.sin(n * 36.72) * 7791.53
  return x - Math.floor(x)
}
export const details = { balconies: 0, shopfronts: 0, windows: 0, downpipes: 0 }
function grille(f, x, v, y, w, h) {
  const p = f.point
  quad(
    p(x - w / 2, y, v),
    p(x + w / 2, y, v),
    p(x + w / 2, y + h, v),
    p(x - w / 2, y + h, v),
    iron,
    8,
    0,
    0,
    Math.min(62, Math.ceil(w / 0.36)),
    1,
  )
}
function balcony(f, u, v, y, w, sign, deep) {
  const dz = deep ? 0.78 : 0.42
  const b = f.box
  b(u, y - 0.16, v + sign * (dz / 2 - 0.035), w, 0.172, dz + 0.09, stone)
  b(u, y - 0.075, v + sign * (dz / 2 - 0.025), w + 0.096, 0.079, dz + 0.19, cream)
  grille(f, u, v + sign * dz, y, w, 0.867)
  b(u, y + 0.849, v + sign * dz, w + 0.046, 0.053, 0.064, iron)
  for (let s of [-1, 1]) {
    const x = u + w * s * 0.488
    b(x, y, v + sign * (dz * 0.5), 0.043, 0.059, dz, iron)
    b(x, y + 0.848, v + sign * (dz * 0.5), 0.055, 0.055, dz, iron)
    b(x, y, v + sign * dz, 0.047, 0.865, 0.048, iron)
    if (deep) b(u + (w * 0.5 - 0.37) * s, y - 0.39, v + sign * 0.17, 0.23, 0.32, 0.52, stone)
  }
  details.balconies++
}
function cornice(f, u, y, v, w, d, c = cream) {
  f.box(u, y, v, w, 0.162, d, c)
  f.box(u, y + 0.162, v, w + 0.055, 0.101, d + 0.157, c)
  f.box(u, y - 0.076, v, w - 0.027, 0.081, d * 0.73, stone)
}
// Add thickness only where the wall is on a street or courtyard. Use
// the same floor and bay counts as the texture, not a second grid.
export function streetWall(f, sign, w, bottom, h, levels, n, mat, x, z, cap, own) {
  const s = noise(3.2 * x + z),
    old = mat >= 10 && mat < 18,
    modern = mat === 21
  const close = hyp(x - 28, z + 26) < 126
  const classic = mat === 18 || mat === 19
  if ((!old && !classic && !modern) || w < 3.15 || h < 7 || w > 88) return
  if (!close && !classic && w > 5.3 && w < 42 && s < 0.67) {
    f.box(w / 2 - 0.167, bottom, sign * 0.147, 0.103, h - 0.11, 0.129, 0x766f61)
    details.downpipes++
  }
  if (modern || h > 28 || (!old && !close) || (close && classic && w > 10)) return
  const pitch = w / n,
    step = h / (levels || 4),
    floors = levels || 4
  if (pitch < 2.05 || step < 2.58 || step > 5.1) return
  if (old && (s < 0.32 || close) && w < 26 && h > 9.6) {
    const height = bottom + step
    const prominent = close || s < 0.098
    if (prominent || s > 0.23) balcony(f, 0, 0, height + 0.028, w - 0.42, sign, prominent)
    else
      for (let i = 0; i < n; i++) {
        const u = (i + 0.5 - n * 0.5) * pitch
        grille(f, u, sign * 0.296, height + 0.05, pitch * 0.555, 0.8)
        details.balconies++
      }
  }
  if (!own && old && h >= 8.5 && w >= 4.95 && step > 2.85 && s < 0.34) {
    const c = [0x454f49, 0x795444, 0x29454d, 0x53322b, 0x676654][Math.floor(noise(x + 3) * 5)]
    f.box(0, bottom + 0.724 * step, 0.26 * sign, w * 0.91, 0.19, 0.55, c)
    if (s < 0.19) {
      const p = (a, v, y) => f.point(a, bottom + y, sign * v)
      const l = -w * 0.443,
        r = -l
      quad(
        p(l, 0.18, step * 0.778),
        p(r, 0.18, step * 0.778),
        p(r, 1.23, step * 0.64),
        p(l, 1.23, step * 0.64),
        c,
      )
      quad(
        p(l, 1.23, step * 0.64),
        p(r, 1.23, step * 0.64),
        p(r, 1.23, step * 0.64 - 0.165),
        p(l, 1.23, step * 0.64 - 0.165),
        tint(c, 0.83),
      )
    }
    details.shopfronts++
  }
  if (!old || w > 24 || (s > 0.62 && !close)) return
  // Shallow stone lintels and vertical reveals follow the shutter positions.
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5 - n * 0.5) * pitch
    for (let j = 1; j < floors; j++) {
      const y = bottom + j * step
      const p = (a, v, b) => f.point(u + a, y + b, sign * v)
      const width = 0.225 * pitch
      for (let d of [-width, width])
        quad(
          p(d, 0.005, 0.095),
          p(d, 0.159, 0.078),
          p(d, 0.159, step * 0.858),
          p(d, 0.005, step * 0.875),
          0xb19c84,
        )
      quad(
        p(-width - 0.097, 0.03, step * 0.875),
        p(width + 0.097, 0.03, step * 0.875),
        p(width + 0.097, 0.199, step * 0.84),
        p(-width - 0.097, 0.199, step * 0.84),
        cream,
      )
      details.windows++
    }
  }
}
function beauxArts() {
  for (let [x, z, r, y] of [[65.7, -4.3, 4.1, 54.35]]) {
    const sign = frame(x, z, 0)
    for (let h of [40.66, 49.21, 53.72])
      if (h < y - 0.26)
        lathe(
          x,
          h,
          z,
          [
            [r - 0.32, -0.34],
            [r + 0.19, -0.28],
            [r + 0.36, -0.17],
            [r + 0.45, 0.014],
            [r + 0.34, 0.13],
            [r - 0.41, 0.13],
          ],
          stone,
          44,
        )
    for (let i = 0; i < 12; i++) {
      const a = (pi * i) / 6
      const w = frame(x, z, a - pi / 2)
      w.box(0, y + 0.18, r - 0.07, 1.38, 0.19, 0.38, cream)
      w.box(-0.599, y + 0.27, r - 0.035, 0.121, 1.26, 0.405, stone)
      w.box(0.599, y + 0.27, r - 0.035, 0.121, 1.26, 0.405, stone)
      if (i % 2 === 0) {
        for (let j = 0; j < 16; j++) {
          const q = (k) => w.point(0.55 * cos((k * pi) / 8), y + 2.971 + 0.752 * sin((k * pi) / 8), r + 0.162)
          beam(q(j), q(j + 1), 0.099, 0xd4b779)
        }
        w.box(0, y + 2.31, r + 0.168, 0.051, 1.29, 0.074, brass)
        w.box(0, y + 2.96, r + 0.168, 1.04, 0.05, 0.055, brass)
      }
    }
    lathe(
      x,
      y + r + 1.62,
      z,
      [
        [0.86, 0],
        [0.71, 0.25],
        [0.79, 0.37],
        [0.53, 0.54],
        [0.5, 0.93],
        [0.29, 1.23],
        [0.43, 1.44],
        [0, 1.95],
      ],
      0x948675,
      16,
    )
  }
}
function shop(f, w, y, color, row, extended = false) {
  const b = f.box,
    p = f.point,
    n = Math.max(2, Math.round(w / 2.55)),
    pitch = w / n
  for (let j = 0; j < n; j++) {
    const u = (j + 0.5 - n * 0.5) * pitch
    const x = u - pitch / 2
    quad(
      p(x, y, 0.153),
      p(x + pitch, y, 0.153),
      p(x + pitch, y + 3.54, 0.153),
      p(x, y + 3.54, 0.153),
      0x493e31,
      30,
      0,
      0,
      2,
      1,
    )
    for (let t of [-0.5, 0, 0.5]) b(u + t * pitch, y, 0.226, t === 0 ? 0.072 : 0.128, 3.39, 0.156, color)
    for (let h of [0.18, 2.55, 3.18]) b(u, y + h, 0.23, pitch, 0.104, 0.15, color)
    b(u, y + 0.95, 0.253, 0.087, 0.63, 0.1, brass)
    for (let s of [-1, 1]) b(u + pitch * s * 0.33, y + 2.85, 0.25, 0.097, 0.077, 0.111, 0xf2d39c, 24)
  }
  b(0, y + 3.19, 0.251, w, 0.733, 0.445, color)
  letters(f, 0, y + 3.238, 0.489, Math.min(10, w * 0.83), 0.573, row)
  b(0, y + 3.909, 0.31, w + 0.08, 0.056, 0.49, brass)
  const len = extended ? 2.78 : 1.43
  const l = -w / 2,
    r = -l
  quad(
    p(l, y + 3.16, 0.27),
    p(r, y + 3.16, 0.27),
    p(r, y + 2.634, len),
    p(l, y + 2.634, len),
    tint(color, 1.22),
  )
  b(0, y + 2.422, len, w, 0.23, 0.055, color)
  for (let u of [l + 0.14, r - 0.14]) beam(p(u, y + 2.28, 0.17), p(u, y + 2.61, len), 0.036, iron)
  details.shopfronts++
}
function terraces() {
  for (let [u, v, w, c, row, angle] of [
    [-46.05, -21.88, 8, 0x47564e, 9, -0.104],
    [-37.3, -22.53, 5.2, 0x724834, 26, -0.062],
    [-31.8, -22.72, 5.73, 0x2a383d, 24, -0.05],
    [-26.5, -22.91, 4.66, 0x722632, 15, -0.05],
    [-21.86, -23.47, 4.21, 0x343a3d, 28, -0.05],
    [6.94, -23.04, 13.5, 0x323d31, 30, 0],
    [18.81, -22.97, 9.3, 0x272e2e, 12, 0],
    [28.43, -22.93, 9.68, 0x56382b, 31, 0],
    [34.32, 32.18, 18.5, 0x662828, 11, pi - 0.169],
    [52.34, 29.55, 11.63, 0x202825, 28, pi - 0.141],
  ]) {
    const [x, z] = square.p(u, v),
      f = frame(x, z, -0.687 + angle)
    shop(f, w, g(x, z) - 0.12, c, row, u > 0)
  }
  for (let u of [-42, -35, -29, -20, 8, 15, 22, 32, 41, 50, 56]) {
    const v = u < 0 ? -14.87 : -14.93
    const [x, z] = square.p(u, v),
      y = g(x, z)
    const f = frame(x, z, -0.687)
    f.box(0, y - 0.1, 0, 2.41, 0.61, 0.623, 0x544238)
    for (let j = -3; j <= 3; j++)
      lathe(
        ...f.point(0.33 * j, y + 0.5, 0.033),
        [
          [0.203, 0],
          [0.392, 0.33],
          [0.24, 0.5 + noise(j + u) * 0.43],
          [0, 0.87],
        ],
        j % 2 ? 0x4c6738 : 0x65773e,
        7,
      )
    f.box(1.84, y, 0.07, 0.684, 1.17, 0.112, 0x9d7551)
    f.box(1.84, y + 0.129, 0.136, 0.58, 0.952, 0.033, 0x293534)
    for (let j = 0; j < 9; j++)
      f.box(1.849, y + 0.27 + j * 0.072, 0.163, 0.21 + noise(u + j) * 0.25, 0.023, 0.014, cream)
  }
}
export function decor() {
  beauxArts()
  terraces()
}
