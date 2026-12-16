// The CityGML model already contains the curved dormer and the high pavilion.
// Replace only that connected component, never the adjoining tiled hips.
import { frame, beam, tri, quad, post, polygon, lathe, pi, sin, cos, hyp, tier } from './mesh.mjs'
const c = cos(0.096),
  s = sin(0.096)
const local = ([x, y, z]) => [(x + 205.18) * c + (z + 306.92) * s, (z + 306.92) * c - (x + 205.18) * s, y]
export function upperPavilion([kind, [ring]]) {
  if (kind !== 'W' && kind !== 'R') return false
  return (
    ring.every((pt) => {
      const [u, v, h] = local(pt)
      return Math.abs(u) < 8.19 && v > -12.28 && v < 0.25 && h >= 61.95
    }) && ring.some((pt) => pt[1] > 65.6)
  )
}
export function pavilion(f) {
  const b = f.box,
    p = f.point
  const zinc = 0x76828d,
    slate = 0x586577,
    stone = 0xe1cdb0
  // Heights and breaks in slope from the LiDAR profile in the clock axis.
  const rect = (x, front, back, y) => [
    p(-x - 0.09, y, front),
    p(x - 0.09, y, front),
    p(x - 0.09, y, back),
    p(-x - 0.09, y, back),
  ]
  const foot = rect(6.58, -2.51, -10.94, 66.7),
    hip = rect(5.09, -3.44, -9.98, 72),
    tip = p(-0.09, 73.64, -6.72)
  // Zinc flashing around the base sits inside the balustrade.
  b(-0.07, 66.36, -6.33, 15.75, 0.316, 11.57, 0x929394)
  b(-0.07, 66.632, -6.702, 13.36, 0.082, 8.65, zinc)
  function along(a, b, t) {
    return a.map((v, i) => v + (b[i] - v) * t)
  }
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    const w = hyp(foot[i][0] - foot[j][0], foot[i][2] - foot[j][2])
    const count = Math.round(w / 0.749)
    // Split the front plane around the stone dormer, including the arch.
    if (i === 0) {
      for (let d of [-1, 1]) {
        const ix = d === 1 ? 1 : 0
        quad(foot[ix], p(d * 2.02, 66.7, -2.51), p(d * 2.02, 72, -3.44), hip[ix], slate, 247, 0, 0, 4.5, 5.38)
      }
      for (let n = 0; n < 20; n++) {
        const q = (i) => {
          let x = (i - 10) / 10,
            h = 71.04 + 0.801 * Math.sqrt(Math.max(0, 1 - x * x))
          return p(x * 2.02, h, -2.51 - (0.93 * (h - 66.7)) / 5.3)
        }
        quad(q(n), q(n + 1), p((n - 9) * 0.202, 72, -3.44), p((n - 10) * 0.202, 72, -3.44), slate)
      }
    } else quad(foot[i], foot[j], hip[j], hip[i], slate, 247, 0, 0, w, 5.46)
    tri(hip[i], hip[j], tip, 0x84909a, 247, [0, 0], [w, 0], [w / 2, 4.04])
    beam(foot[i], hip[i], 0.085, zinc, 8)
    beam(hip[i], hip[j], 0.132, 0xb3b7b6, 8)
    beam(hip[i], tip, 0.069, 0xa7adae, 7)
    tier(1)
    for (let k = 1; k < count; k++) {
      const a = along(foot[i], foot[j], k / count),
        h = along(hip[i], hip[j], k / count)
      if (i !== 0 || Math.abs(local(h)[0]) > 2.05) beam(a, h, 0.018, 0x899098, 5)
      if (k % 2 === 0) beam(h, along(h, tip, 0.83), 0.015, 0xb5b9b5, 5)
    }
    for (const h of [71.77, 71.91, 72.11]) {
      const a = hip[i].slice(),
        z = hip[j].slice()
      a[1] = z[1] = h
      beam(a, z, 0.054, 0xb8b7af, 6)
    }
    tier(0)
  }
  // Round copper cap over the gable. The photograph shows a shallow
  // segmental arch, with a sculpted crest, rather than a triangular tympanum.
  const arch = (t, v, r = 1) => p(2.027 * r * cos(t), 71.04 + 0.804 * r * sin(t), v)
  for (let i = 0; i < 36; i++) {
    const a = (i * pi) / 36,
      z = ((i + 1) * pi) / 36
    quad(arch(a, 0.795), arch(z, 0.795), arch(z, -3.463), arch(a, -3.463), zinc)
    tri(p(0, 71.02, 0.794), arch(a, 0.794), arch(z, 0.794), stone)
    for (let r of [1, 0.847]) beam(arch(a, 0.84, r), arch(z, 0.84, r), r === 1 ? 0.121 : 0.054, 0xf1dfc1, 7)
  }
  for (const d of [-1, 1]) {
    for (const u of [2.08, 6.78])
      lathe(
        ...p(d * u, u > 4 ? 66.44 : 70.79, u > 4 ? -1.71 : 0.396),
        [
          [0.24, 0],
          [0.24, 0.18],
          [0.135, 0.24],
          [0.12, 0.46],
          [0.208, 0.59],
          [0.21, 0.71],
          [0.096, 0.81],
          [0.053, 1.03],
          [0, 1.17],
        ],
        stone,
        10,
      )
    b(7.84 * d, 61.73, -6.75, 0.36, 4.72, 10.88, 0xddc7a9, 250)
    b(7.87 * d, 65.52, -6.75, 0.54, 0.24, 11.15, stone)
    b(7.89 * d, 65.97, -6.75, 0.672, 0.26, 11.43, 0xeedfc8)
    for (let j = 0; j < 27; j++) b(7.97 * d, 65.85, -1.67 - 0.389 * j, 0.451, 0.192, 0.194, stone)
  }
  // Small stone spindles remain visible against the metal apron.
  for (const d of [-1, 1]) {
    b(5.189 * d, 66.345, -0.514, 4.397, 0.19, 0.465, stone)
    b(5.185 * d, 67.093, -0.508, 4.407, 0.143, 0.433, stone)
    for (let j = 0; j < 15; j++) {
      lathe(
        ...p(d * (3.219 + 0.28 * j), 66.504, -0.512),
        [
          [0.098, 0],
          [0.081, 0.085],
          [0.114, 0.163],
          [0.064, 0.35],
          [0.119, 0.595],
        ],
        stone,
        9,
      )
    }
    for (let j = 0; j < 5; j++)
      b(7.39 * d, 66.202 + j * 0.193, -0.578, 0.658 + (j === 4 ? 0.235 : 0), 0.193, 0.85, stone)
    for (let j = 0; j < 11; j++) {
      const q = (k) => p(d * (0.224 + 0.099 * k), 71.182 + 0.184 * sin((k * pi) / 11), 0.961)
      beam(q(j), q(j + 1), 0.048, stone, 6)
      beam(q(j), p(d * (0.235 + 0.105 * j), 71.32 + 0.158 * sin((j * pi) / 11), 0.979), 0.05, 0xf0dcba, 6)
    }
  }
  b(0, 61.84, -12.047, 15.99, 4.557, 0.341, stone, 250)
  b(0, 66.08, -12.061, 16.04, 0.32, 0.637, 0xeedec1)
  lathe(
    ...tip,
    [
      [0.237, -0.12],
      [0.213, 0.115],
      [0.082, 0.212],
      [0, 0.264],
    ],
    zinc,
    14,
  )
  lathe(
    ...p(0, 71.36, 0.864),
    [
      [0.23, 0],
      [0.286, 0.131],
      [0.177, 0.301],
      [0.148, 0.614],
      [0, 0.828],
    ],
    stone,
    12,
  )
}
const ridges = new Set()
export function prefCover(rings) {
  const r = rings[0],
    ys = r.map((p) => p[1]),
    hi = Math.max(...ys),
    lo = Math.min(...ys)
  const flat = hi - lo < 0.11
  const north = r.every((q) => q[2] < -355)
  polygon(
    rings,
    ([x, y, z]) => [x, z],
    flat ? (north ? 0xb4ac9e : 0xa7a6a1) : north ? 0xb7957d : 0xc48566,
    flat ? 86 : 249,
  )
  if (flat) return
  tier(1)
  for (let j = 0; j < r.length; j++) {
    const a = r[j],
      b = r[(j + 1) % r.length]
    const length = hyp(b[0] - a[0], b[2] - a[2])
    const key = [a.join(','), b.join(',')].sort().join('|')
    if (ridges.has(key) || length < 1.6 || Math.max(a[1], b[1]) < hi - 0.08) continue
    ridges.add(key)
    if (Math.abs(a[1] - b[1]) < 0.1 || length < 10) {
      beam(a, b, 0.116, 0xe1a27d, 8)
      for (let k = 0.2; k < length; k += 0.45) {
        const q = (t) => a.map((x, i) => x + ((b[i] - x) * t) / length)
        beam(q(k), q(k + 0.042), 0.127, 0xc78967, 6)
      }
    }
  }
  tier(0)
}

// Local peaks above the measured planes. Positions and elevations come
// from the 50 cm surface model. Cross-sections are estimated from BD ORTHO.
const stacks = {
  B142758: [
    [-185.5, -338, 63.76, 65.39],
    [-200.5, -338, 63.91, 65.46],
    [-179.5, -310, 62.96, 64.82],
    [-220, -321, 62.79, 65.18],
    [-229.5, -317, 63.27, 64.54],
    [-179, -306, 61.95, 63.69],
  ],
  B138293: [
    [-265.5, -292.5, 67.41, 69.19],
    [-262.5, -292.5, 67.5, 68.84],
    [-246, -312, 67.64, 68.93],
    [-246.5, -299, 67.52, 69.32],
    [-247.5, -307, 68.03, 69.75],
  ],
  B136613: [[-179.5, -255, 64.16, 66.12]],
  B136796: [
    [-195.5, -242, 64.36, 65.94],
    [-181.5, -244, 63.22, 65.94],
  ],
  B136807: [
    [-171, -262, 66.65, 68.03],
    [-166, -261, 66.94, 68.76],
  ],
  B137074: [
    [-230, -244.5, 66.39, 67.92],
    [-236.5, -253.5, 65.37, 66.65],
    [-245.5, -246.5, 66.73, 68.69],
    [-232.5, -239.5, 66.12, 68.01],
  ],
  B136609: [
    [-248.5, -247, 65.03, 66.27],
    [-239.5, -252, 65.34, 67.05],
  ],
  B137159: [[-253.5, -269, 63.5, 65.31]],
}
export function roofDetails(id) {
  const fixtures = stacks[id]
  if (!fixtures) return
  for (const [x, z, base, top] of fixtures) {
    const f = frame(x, z, z > -272 ? 0.72 : 0.096),
      b = f.box
    b(0, base - 0.76, 0, 1.02, 1.029, 0.714, 0x85807b)
    b(0, base - 0.36, 0, 0.793, top - base - 0.052, 0.521, 0xd9b998, 250)
    b(0, top - 0.518, 0, 0.901, 0.083, 0.642, 0xb67856)
    b(0, top - 0.423, 0, 0.96, 0.106, 0.708, 0xd7c3a4)
    for (let d of [-1, 1]) {
      lathe(
        ...f.point(d * 0.218, top - 0.329, 0),
        [
          [0.14, 0],
          [0.12, 0.238],
          [0.144, 0.256],
          [0.144, 0.327],
          [0.097, 0.327],
          [0.097, 0.206, 0x513c2c],
          [0, 0.206, 0x392d25],
        ],
        0x9f593c,
        12,
      )
    }
  }
}
