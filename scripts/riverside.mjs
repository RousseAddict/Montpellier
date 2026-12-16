// Measured walls of the two groups framing the Hôtel de Région, the
// guinguettes on the opposite bank and residences facing Port Juvénal.
import { polygon, frame, quad, tier, post, beam, g, pi, lathe } from './mesh.mjs'
const residences = new Set(['B102808', 'B102809', 'B102813', 'B102815'])
const cafes = new Set(['B106896', 'B106899', 'B106901', 'B106902'])
const south = new Set(['B107105', 'B107078', 'B106988', 'B102560', 'B102677', 'B107082'])
const limestone = 0xe2d0ae,
  trim = 0xeee1c7,
  sand = 0xbca98c,
  metal = 0x434647
export function riverWall(id, rings, project, lo, x, z, dx, dz, w, base, cap, covered) {
  const cafe = cafes.has(id),
    modern = south.has(id)
  if (!(cafe || modern || residences.has(id))) return false
  const h = cap - base
  const housing = residences.has(id)
  if (w < (housing ? 0.48 : 1.04) || h < 1.95) return false
  const floors = Math.round(h / (cafe ? 3.58 : 3.04)),
    count = Math.max(1, Math.round(w / (modern ? 3.25 : cafe ? 2.49 : 2.05)))
  const bx = covered(x - dz * 0.83, z + dx * 0.83),
    bz = covered(x + dz * 0.83, z - dx * 0.83)
  const f = frame(x, z, Math.atan2(dz, dx) + (bx ? pi : 0)),
    p = f.point,
    b = f.box
  const pitch = w / count,
    start = cafe ? 12.41 : modern ? base : 13.68
  // Shared datum across adjacent facets, including the stepped top floor.
  const step = modern ? h / Math.max(1, floors) : cafe ? 3.52 : 3.1
  polygon(rings, project, cafe ? 0xe6d6bd : modern ? 0xece4d8 : limestone, cafe ? 38 : modern ? 40 : 37, (pt) => [
    (project(pt)[0] - lo) / pitch / 4,
    (pt[1] - start) / step,
  ])
  if ((bx && bz) || base > g(x, z) + 3.45) return true
  if (housing && h > 23 && w < 2.24) {
    // Narrow window strips convex in plan on the ends of both wings.
    b(w / 2 - 0.093, base, 0.114, 0.192, h, 0.351, limestone)
    for (let k = 1; k < 10; k++) {
      const y = start + step * k
      if (y > cap - 0.1) break
      b(0, y - 0.247, 0.15, w + 0.02, 0.43, 0.45, limestone)
      if (k % 2) b(0, y - 0.186, 0.31, w + 0.14, 0.171, 0.59, trim)
    }
    b(0, cap - 0.41, 0.193, w + 0.135, 0.56, 0.657, limestone)
    return true
  }
  if (w < 2.24) return true
  // Do not extend the stone ribs through the pitched or receding upper floors.
  const tops = rings[0].map((q) => q[1]).filter((y) => y > base + 1.78)
  const crown = Math.min(...tops),
    top = Number.isFinite(crown) ? crown : cap
  if (cafe) {
    b(0, base - 0.18, 0.055, w, 0.56, 0.38, sand)
    b(0, top - 0.37, 0.11, w + 0.16, 0.24, 0.64, limestone)
    b(0, top - 0.13, 0.17, w + 0.23, 0.13, 0.72, trim)
    for (let i = 0; i <= count; i++) b((i - count / 2) * pitch, base, 0.143, 0.205, top - base, 0.396, limestone)
    if (w > 4 && top - base > 2.38) {
      const y = Math.min(15.56, top - 0.18),
        u = w / 2 - 0.21
      b(0, y - 0.37, 0.23, w, 0.348, 0.42, metal)
      quad(
        p(-u, y - 0.25, 0.37),
        p(u, y - 0.25, 0.37),
        p(u, y - 0.62, 2.24),
        p(-u, y - 0.62, 2.24),
        id === 'B106899' ? 0x80483b : 0xe3ceb0,
      )
      b(0, y - 0.81, 2.24, w - 0.42, 0.192, 0.056, id === 'B106899' ? 0x613732 : 0x9d8361)
      for (let s of [-1, 1]) beam(p(s * u, y - 1.21, 0.35), p(s * u, y - 0.66, 2.13), 0.038, metal)
      if (x > 1380 && w > 5)
        for (let j = 1; j < count; j++) {
          const u = (j - count / 2) * pitch,
            [a, d] = f.p(u, 1.33),
            y = g(a, d)
          lathe(
            a,
            y,
            d,
            [
              [0.227, 0],
              [0.087, 0.143],
              [0.074, 0.68],
              [0.456, 0.718],
              [0.458, 0.781],
              [0, 0.793],
            ],
            0x84644b,
            12,
          )
          for (let s of [-1, 1]) {
            b(u + s * 0.663, y + 0.39, 1.36, 0.47, 0.1, 0.461, metal)
            b(u + s * 0.879, y, 1.36, 0.068, 0.83, 0.474, 0x9a704f)
          }
        }
    }
    return true
  }
  if (!modern && h > 21 && w > 4.2) {
    const river = f.p(0, 1)[0] < x - 0.57
    const projected = river && x < 1510
    const courts = x > 1502 && x < 1541 && ((z > 129 && z < 180) || (z > -37 && z < 18))
    if (courts && w > 6.63) {
      // Stacked recessed terraces on the inner returns of Port Juvénal.
      const depth = 1.09
      for (let k = 1; k < 9; ++k) {
        const y = start + step * k
        if (y > top - 2.71) break
        b(0, y - 0.117, depth * 0.537, w, 0.266, depth + 0.19, trim)
        b(0, y + 0.101, depth, w, 0.516, 0.18, limestone)
        b(0, y + 0.929, depth, w, 0.068, 0.061, metal)
        for (let j = 0; j <= count; j++) b((j - count / 2) * pitch, y + 0.616, depth, 0.048, 0.321, 0.042, metal)
        for (let s of [-1, 1]) b(s * (w / 2 - 0.206), y, 0.744, 0.416, step - 0.05, 1.16, limestone)
      }
    }
    for (let j = 0; j <= count; j++) {
      if (j > 0 && j < count && j !== 1 && j !== count - 1 && j % 3 !== 0) continue
      const u = (j - count * 0.5) * pitch
      b(u, base, 0.161, 0.466, top - base, 0.626, limestone)
      b(u, start + step, 0.515, 0.314, top - start - step - 0.35, 0.245, trim)
      for (let y = start + step; y < top - 0.25; y += 2 * step) {
        b(u, y - 0.18, 0.512, 0.534, 0.27, 0.312, sand)
        b(u, y + 0.064, 0.532, 0.596, 0.156, 0.407, trim)
      }
    }
    if (projected) {
      b(0, start + step - 0.36, 0.531, w + 0.344, 0.39, 1.211, limestone)
      b(0, start + step, 0.523, w + 0.587, 0.129, 1.333, trim)
      for (let j = 0; j < count; j++) {
        const u = (j + 0.5 - count * 0.5) * pitch
        b(u, start + 0.26, 0.119, pitch - 0.284, 2.5, 0.253, 0x324954)
        b(u, start + 0.34, 0.284, 0.055, 2.414, 0.068, 0xb8b2a1)
        b(u, start + 2.11, 0.287, pitch - 0.312, 0.052, 0.072, 0xb8b2a1)
      }
      for (let s of [-1, 1]) {
        const u = s * (w * 0.5 - 0.272)
        b(u, start, 0.69, 0.542, top - start - 0.249, 0.77, limestone)
        b(u, top - 0.78, 0.813, 0.763, 0.453, 0.947, trim)
      }
      b(0, top - 0.35, 0.56, w + 0.402, 0.31, 1.52, limestone)
      b(0, top - 0.09, 0.71, w + 0.588, 0.142, 1.43, trim)
    }
  }
  const balcony = modern && w > 5
  const border = modern ? 0.18 : 0.31
  for (let s of [-1, 1]) {
    b(s * (w / 2 - border * 0.5), base, 0.093, border, top - base, 0.324, limestone)
    b(s * (w / 2 - border * 0.5), top - 0.68, 0.166, border + 0.13, 0.512, 0.43, trim)
  }
  for (let j = 0; j < count; j++) {
    const u = (j + 0.5 - count * 0.5) * pitch
    if (!modern && j > 0) {
      const wide = j === 1 || j === count - 1 || j % 3 === 0
      b(u - pitch * 0.5, base, 0.087, wide ? 0.42 : 0.153, top - base, 0.266, wide ? limestone : trim)
      if (wide) b(u - pitch * 0.5, base + 3, 0.19, 0.212, Math.max(0.25, top - base - 3.38), 0.148, trim)
    }
  }
  for (let y = start + step; y < top - 0.5; y += step) {
    if (balcony) {
      const d = Math.abs(dx) < 0.81 ? 1.47 : 1.01
      b(0, y - 0.18, d * 0.44, w + 0.05, 0.189, d * 1.1, trim)
      b(0, y - 0.154, d * 0.95, w, 0.071, 0.147, sand)
      b(0, y + 0.935, d, w, 0.067, 0.069, metal)
      b(0, y + 0.122, d, w, 0.37, 0.118, 0xc6c4b9)
      for (let i = 0; i <= 2 * count; i++) b((i - count) * pitch * 0.5, y, d, 0.047, 0.976, 0.05, metal)
      for (let s of [-1, 1]) b(s * (w / 2 - 0.083), y, d / 2, 0.136, 0.99, d, limestone)
      for (let j = 2; j < count; j += 2)
        b((j - count * 0.5) * pitch, y, d * 0.48, 0.16, step - 0.17, d * 0.953, trim)
    } else {
      const main = Math.round((y - start) / step) % 2
      b(0, y - (main ? 0.228 : 0.093), 0.085, w, main ? 0.532 : 0.196, main ? 0.794 : 0.356, limestone)
      if (main) b(0, y + 0.231, 0.136, w, 0.086, 0.382, trim)
      if (!modern)
        for (let j = 0; j < count; j++) {
          const u = (j + 0.5 - count * 0.5) * pitch
          b(u, y + 0.41, 0.087, pitch * 0.68, 0.096, 0.297, stoneSill(j))
        }
    }
  }
  for (let [dy, height, d, col] of [
    [-0.59, 0.36, 0.43, limestone],
    [-0.224, 0.116, 0.72, sand],
    [-0.12, 0.176, 0.826, trim],
  ])
    b(0, top + dy, 0.102, w + 0.1, height, d, col)
  if (cap - top < 0.9 && cap > 37 && !modern) {
    for (let i = 0; i < count; i++) b((i + 0.5 - count * 0.5) * pitch, top - 0.92, 0.168, 0.261, 0.38, 0.371, trim)
  }
  return true
}
function stoneSill(j) {
  return j % 3 ? limestone : trim
}
export function promenade() {
  for (const [x, z, angle] of [
    [1496, 153, 0.082],
    [1494, 168, 0.082],
    [1520, 157, 0.082],
    [1507, -17, 0.082],
    [1506, -1, 0.082],
    [1525, -5, 0.082],
  ]) {
    const f = frame(x, z, angle),
      base = g(x, z)
    f.box(0, base - 0.68, 0, 3.22, 1.28, 3.22, limestone)
    f.box(0, base + 0.57, 0, 3.32, 0.116, 3.32, trim)
    f.box(0, base + 0.697, 0, 2.88, 0.061, 2.88, 0x544633)
    post(x, base + 0.71, z, 0.18, 3.6, 0x785a42, 9, 0.133)
    for (let j = 0; j < 4; j++) {
      const f = frame(x, z, (j * pi) / 4 + x),
        v = (j % 2) * 0.5
      const t = (a, h) => f.point(a * (3.21 + 0.38 * Math.sin(z)), base + h, 0)
      quad(t(-1, 0), t(1, 0), t(1, 8.29), t(-1, 8.29), 0xd4dfa8, 3, 0.002, v + 0.002, 0.498, v + 0.498)
      const leaf = (u, w) => f.point(2.42 * u, base + 5.12 + 0.374 * j - w * 0.573, 2.42 * w)
      quad(leaf(-1, -1), leaf(1, -1), leaf(1, 1), leaf(-1, 1), 0xd4dfa8, 3, 0.002, v + 0.136, 0.498, v + 0.497)
    }
  }
  for (let z of [-32, -10, 19, 38, 86, 101, 123, 144]) {
    for (let i = 0; i < 2; i++) {
      const x = 1401.7 - 0.084 * z,
        t = z + 3.79 * i,
        f = frame(x, t, 0.084),
        y = g(x, t)
      lathe(
        x,
        y,
        t,
        [
          [0.062, 0],
          [0.044, 2.28],
          [1.701, 2.294],
          [1.719, 2.444],
          [0.488, 2.868],
          [0, 2.907],
        ],
        i ? 0xeddfc3 : 0xf8ead7,
        10,
      )
      for (let a of [-0.6, 0.6]) f.box(a, y + 0.584, 0, 0.51, 0.098, 1.51, 0x896441)
      f.box(0, y + 0.627, 0, 0.858, 0.113, 1.689, 0xb4936e)
    }
  }
  const lawn = frame(1340, 56, 0.084)
  for (let s of [-1, 1]) {
    for (let i = 0; i < 58; i++) {
      const x = -i * 1.543,
        z = 5.12 * s
      const at = (u, h) => lawn.point(u, g(...lawn.p(u, z)) + h, z)
      beam(at(x, -0.097), at(x, 0.326), 0.039, metal)
      beam(at(x, 0.244), at(x - 1.543, 0.244), 0.033, metal)
      if (i % 9 === 1) {
        const [u, v] = lawn.p(x, 6.22 * s),
          f = frame(u, v, 0.084),
          y = g(u, v)
        post(u, y - 0.23, v, 0.094, 5.62, metal, 9, 0.065)
        f.box(0, y + 5.17, -0.366 * s, 0.387, 0.284, 0.918, metal)
        f.box(0, y + 5.088, -0.532 * s, 0.321, 0.093, 0.47, trim, 24)
      }
    }
  }
  // Follow the sloping lower walkway and leave openings at both footbridges.
  for (let i = -23; i < 77; i++) {
    const p = (n, h) => {
      const z = n * 2.024,
        x = 1427.7 - z * 0.084
      return [x, g(x, z) + h, z]
    }
    if ((i >= -11 && i <= -7) || (i >= 71 && i <= 75) || (i >= 28 && i <= 37)) continue
    beam(p(i, -0.18), p(i, 0.988), 0.051, metal, 7)
    for (const h of [0.22, 0.96]) beam(p(i, h), p(i + 1, h), 0.039, metal, 6)
    beam(p(i, 0.22), p(i + 1, 0.96), 0.022, metal, 4)
    beam(p(i, 0.96), p(i + 1, 0.22), 0.022, metal, 4)
    if (i % 7 === 0) {
      const [x, , z] = p(i, 0),
        y = g(x - 4.8, z)
      lathe(
        x - 4.8,
        y - 0.26,
        z,
        [
          [0.144, 0],
          [0.138, 0.43],
          [0.069, 0.86],
          [0.052, 4.07],
          [0.29, 4.12],
          [0.22, 4.52, 0xfce3ac, 24],
          [0.35, 4.61],
          [0, 4.78],
        ],
        metal,
        10,
      )
    }
  }
}
