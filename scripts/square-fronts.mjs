import { sites, margin } from '../src/square-sites.js'
import { frame, lathe, beam, quad, tri, pi, cos, sin, hyp, tier, polygon } from './mesh.mjs'

export const frontages = sites.map(() => new Map())
export function facingSquare(id, x, z, a, covered) {
  const dx = -sin(a),
    dz = cos(a)
  let best = -Infinity,
    index = -1
  for (const [i, q] of sites.entries()) {
    if (!q.mode || margin(q, x, z) < -6) continue
    const u = q.x - x,
      v = q.z - z,
      d = hyp(u, v)
    const exposure = u * dx + v * dz
    if (exposure < Math.max(1.6, d * 0.29)) continue
    const rank = exposure / d - d / 54
    if (rank <= best) continue
    let visible = true
    for (let t = 1.6; t < Math.min(exposure, 10); t += 1.4)
      if (covered(x + t * dx, z + t * dz)) {
        visible = false
        break
      }
    if (visible) {
      best = rank
      index = i
    }
  }
  if (index < 0) return
  const map = frontages[index]
  map.set(id, (map.get(id) || 0) + 1)
  return sites[index]
}
export function reveals(f, w, dy, n, floors, floor, seed) {
  const b = f.box,
    p = f.point,
    pitch = w / n
  const stone = seed > 0.56 ? 0xe8dac0 : 0xdac7ab
  for (const d of [-1, 1]) {
    b(d * (w / 2 - 0.142), floor + 0.02, 0.054, 0.257, dy * floors - 0.432, 0.137, stone)
    for (let k = 1; k < floors; k++)
      b(d * (w / 2 - 0.148), floor + k * dy - 0.19, 0.129, 0.313, 0.184, 0.237, 0xf2e4cd)
  }
  b(0, floor + floors * dy - 0.279, 0.169, w, 0.09, 0.351, 0xcebdab)
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5 - n * 0.5) * pitch,
      r = 0.225 * pitch
    for (let k = 1; k < floors; k++) {
      const y = floor + k * dy
      b(u, y + 0.042, 0.129, 2 * r + 0.247, 0.113, 0.352, stone)
      for (const d of [-1, 1]) {
        b(u + d * (r + 0.031), y + 0.127, 0.065, 0.105, dy * 0.817 - 0.126, 0.128, stone)
        if (k === 1 && seed > 0.52)
          b(u + d * (r + 0.076), y + dy * 0.783, 0.113, 0.204, 0.144, 0.214, 0xf0dfc2)
      }
      if (k === 1 && seed > 0.31) {
        b(u, y + dy * 0.817, 0.109, 2 * r + 0.23, 0.12, 0.173, stone)
        b(u, y + dy * 0.796, 0.192, 0.196, 0.261, 0.153, 0xede1ce)
      }
      if (k === 2 && seed > 0.36 && floors > 3) {
        quad(
          p(u - r, y + 0.14, 0.268),
          p(u + r, y + 0.14, 0.268),
          p(u + r, y + 0.851, 0.268),
          p(u - r, y + 0.851, 0.268),
          0x44433d,
          8,
          0,
          0,
          4,
          1,
        )
        b(u, y + 0.831, 0.263, r * 2 + 0.11, 0.056, 0.059, 0x49463e)
      }
    }
  }
}
// The Saint-Côme survey includes the drum, dome ribs, and lantern as
// hundreds of narrow roof and wall strips. Keep those measured outlines.
const center = [-167.57, 24.84]
const stone = 0xd9bf98,
  cream = 0xf3e1bd,
  slate = 0x515766
export function saintCome(faces) {
  const [x, z] = center
  const out = []
  for (let face of faces) {
    const [type, rings] = face,
      r = rings[0]
    const drum = r.every(([u, y, v]) => hyp(u - x, v - z) < 10.07)
    if (!drum || type === 'G') {
      out.push(face)
      continue
    }
    const low = Math.min(...r.map((pt) => pt[1])),
      high = Math.max(...r.map((pt) => pt[1]))
    if (low < 47.2) {
      out.push(type === 'W' ? ['S', rings] : face)
      continue
    }
    const [u, , v] = r[0]
    let [a, , b] = r.reduce((q, t) => (hyp(q[0] - u, q[2] - v) > hyp(t[0] - u, t[2] - v) ? q : t))
    const project =
      type === 'R' ? ([x, , z]) => [x, z] : ([x, y, z]) => [(x - u) * (a - u) + (z - v) * (b - v), y]
    polygon(rings, project, high < 48 ? stone : low >= 57.16 && high < 63 ? 0xc4ac8d : slate, 0)
  }
  tier(1)
  for (let i = 0; i < 8; i++) {
    const angle = 0.29 + (i * pi) / 4
    const f = frame(x, z, angle),
      p = f.point,
      b = f.box
    for (const [h, d, c] of [
      [46.69, 8.266, stone],
      [47.05, 8.41, cream],
      [47.29, 8.47, 0x827667],
      [48.4, 8.49, 0x847768],
    ]) {
      b(0, h, d, 2 * d * Math.tan(pi / 8), 0.173, 0.41, c)
    }
    for (let j = -6; j <= 6; j++)
      lathe(
        ...p(0.47 * j, 47.468, 8.45),
        [
          [0.112, 0],
          [0.113, 0.13],
          [0.074, 0.197],
          [0.141, 0.41],
          [0.083, 0.71],
          [0.131, 0.947],
        ],
        stone,
        8,
      )
    b(3.359, 47.259, 8.373, 0.601, 1.394, 0.683, stone)
    b(3.354, 48.478, 8.351, 0.764, 0.192, 0.827, cream)
    // Pilasters and arched lights on the free sides facing Grand-Rue.
    if (i === 0 || i > 4) continue
    const side = frame(x, z, angle),
      q = side.point,
      s = side.box
    for (let d of [-1, 1]) {
      s(2.206 * d, 34.21, 8.353, 0.642, 11.551, 0.461, stone)
      for (let y of [34.66, 44.91, 45.368, 45.892]) s(d * 2.21, y, 8.49, 0.81, 0.212, 0.617, cream)
    }
    s(0, 38.21, 8.427, 1.84, 5.377, 0.097, 0x353c47)
    s(0, 37.95, 8.412, 2.617, 0.286, 0.413, cream)
    for (let d of [-1, 1]) s(d * 1.039, 38.19, 8.454, 0.243, 5.427, 0.251, stone)
    for (let k = 0; k < 20; k++) {
      const arc = (i, r) => q(r * cos((pi * i) / 20), 43.581 + r * sin((pi * i) / 20), 8.493)
      tri(q(0, 43.57, 8.491), arc(k, 0.93), arc(k + 1, 0.93), 0x353c47)
      quad(arc(k, 0.925), arc(k + 1, 0.925), arc(k + 1, 1.183), arc(k, 1.183), k % 2 ? stone : cream)
    }
    for (let j = -2; j <= 2; j++) s(j * 0.348, 38.23, 8.533, 0.045, 6.263 - j * j * 0.079, 0.079, 0x968570)
    for (let j = 0; j < 10; j++) s(0, 38.288 + j * 0.586, 8.546, 1.893, 0.044, 0.078, 0x968570)
    s(0, 44.397, 8.576, 0.392, 0.474, 0.35, cream)
  }
  for (let i = 0; i < 8; i++) {
    const f = frame(x, z, -0.121 + (i * pi) / 4),
      p = f.point,
      b = f.box
    // The oculi stand on the curved skin, inset from the balustrade.
    // Follow the radial MNS profile and taper the cheek into the slates.
    const radius = 6.83
    const eye = (j, r, depth = 0) =>
      p(r * 0.605 * cos((j * pi) / 16), 51.79 + r * 0.845 * sin((j * pi) / 16), radius - depth)
    for (let d of [-1, 1]) {
      b(d * 0.696, 50.642, radius - 0.066, 0.121, 1.187, 0.177, stone)
      b(d * 0.714, 51.68, radius - 0.045, 0.217, 0.152, 0.234, cream)
    }
    for (let j = 0; j < 32; j++) {
      const back = (k) => eye(k, 1.235, 0.56 + 0.64 * (1 + sin((k * pi) / 16)))
      quad(eye(j, 1.235), eye(j + 1, 1.235), back(j + 1), back(j), slate)
      tri(p(0, 51.79, radius - 0.002), eye(j, 1), eye(j + 1, 1), 0x343841)
      quad(eye(j, 1), eye(j + 1, 1), eye(j + 1, 1.235), eye(j, 1.235), stone)
      beam(eye(j, 1.235), eye(j + 1, 1.235), 0.064, cream)
    }
    b(0, 50.957, radius + 0.039, 0.058, 1.658, 0.069, stone)
    b(0, 51.719, radius + 0.038, 1.198, 0.064, 0.078, stone)
    b(0, 50.53, radius - 0.041, 1.607, 0.206, 0.335, cream)
    b(0, 57.98, 1.797, 0.823, 3.868, 0.066, 0x41414c)
    b(0, 58, 1.86, 0.053, 3.791, 0.074, stone)
    for (let j = 0; j < 6; j++) b(0, 58.27 + j * 0.603, 1.865, 0.79, 0.055, 0.052, stone)
    for (let d of [-1, 1]) b(d * 0.57, 57.51, 1.702, 0.201, 4.573, 0.294, stone)
  }
  for (let i = 0; i < 8; i++) {
    const f = frame(x, z, 0.29 + (i * pi) / 4)
    const curve = [
      [8.797, 47.831],
      [7.798, 49.421],
      [7.059, 51.955],
      [6.21, 53.631],
      [4.796, 55.314],
      [3.382, 56.306],
      [2.146, 56.981],
      [1.896, 57.15],
    ]
    for (let k = 1; k < curve.length; k++) {
      const [r, h] = curve[k - 1],
        [s, t] = curve[k]
      beam(f.point(0, h, r), f.point(0, t, s), 0.097, 0x737982, 7)
    }
    for (const d of [-1, 1]) {
      f.box(2.312 * d, 45.93, 8.427, 0.663, 0.494, 0.618, stone)
      for (let j = -1; j <= 1; j++) f.box(2.312 * d + 0.173 * j, 46.23, 8.637, 0.104, 0.351, 0.25, cream)
    }
  }
  lathe(
    x,
    61.948,
    z,
    [
      [1.869, 0],
      [1.985, 0.139],
      [1.992, 0.31],
      [1.827, 0.494],
      [1.91, 0.675],
      [1.945, 0.84],
    ],
    stone,
    32,
  )
  lathe(
    x,
    63.75,
    z,
    [
      [0.26, 0],
      [0.168, 0.46],
      [0.252, 0.617],
      [0.089, 0.859],
      [0.046, 1.572],
      [0, 1.72],
    ],
    0x615045,
    12,
  )
  tier(0)
  return out
}
