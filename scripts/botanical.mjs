import fs from 'node:fs'
import { inside } from './bounds.mjs'
import { center, angle, border, beds, lake } from './garden-layout.mjs'
import { arch } from './garden-buildings.mjs'
import { frame, post, lathe, beam, quad, tri, polygon, tier, g, pi, tau, cos, sin, tint } from './mesh.mjs'
import { elevation } from './dressed-stone.mjs'

const court = frame(...center, angle)
const cream = 0xe2d1ae,
  stone = 0xb7a383,
  iron = 0x354945,
  trunk = 0x695039,
  green = 0x526238
let seed = 361089
const next = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
const sides = [-1, 1]
const colors = [0x7d9139, 0x7a8f58, 0x5f7839, 0x849951, 0x73833b, 0x66722d, 0x546626, 0x94a76d, 0x6d873f]
// Assemble the crowns from separate leafy clusters on branching limbs,
// leaving the lower trunk and the shaded paths visible from below.
function crown(x, y, z, w, h, color, k) {
  const u = (k % 2) * 0.5,
    v = k >= 2 ? 0.5 : 0
  for (let i = 0; i < 3; i++) {
    const a = x + (i * pi) / 3,
      dx = w * cos(a) * 0.5,
      dz = w * sin(a) * 0.5
    quad(
      [x - dx, y, z - dz],
      [x + dx, y, z + dz],
      [x + dx, y + h, z + dz],
      [x - dx, y + h, z - dz],
      color,
      3,
      u + 0.002,
      v + 0.002,
      u + 0.498,
      v + 0.498,
    )
  }
  for (let j = 0; j < 3; j++) {
    const a = j * 2.13 + z
    const p = (i, k) => [
      x + w * 0.42 * (i * cos(a) - k * sin(a)),
      y + h * (0.56 + j * 0.102 + 0.156 * i),
      z + w * 0.42 * (k * cos(a) + i * sin(a)),
    ]
    quad(p(-1, -1), p(1, -1), p(1, 1), p(-1, 1), color, 3, u + 0.002, v + 0.002, u + 0.498, v + 0.498)
  }
}
function tree(x, z, h, r) {
  const y = g(x, z),
    dark = [0xd8e5ad, 0xc2dab5, 0xe7e3ae, 0xdce4c3, 0xbfd495, 0xc4cfb6][Math.floor(6 * next())]
  const variety = Math.floor(4 * next())
  post(x, y - 0.33, z, h * 0.016 + 0.045, h * 0.48, trunk, 7, 0.112)
  crown(x, y + h * 0.193, z, r * 1.94, h * 0.81, dark, variety)
  tier(1)
  for (let j = 0; j < 5; j++) {
    const a = j * 2.4 + z,
      dx = r * (0.419 + next() * 0.28) * cos(a),
      dz = r * (0.421 + next() * 0.276) * sin(a)
    const q = [x + dx * 0.55, y + h * (0.37 + j * 0.028), z + dz * 0.55]
    beam([x, y + h * (0.18 + j * 0.028), z], q, 0.049 + h * 0.0054, trunk)
    beam(q, [x + dx, y + h * (0.45 + j * 0.043), z + dz], 0.037 + h * 0.0026, 0x726046)
    crown(
      x + dx,
      y + h * (0.218 + j * 0.063),
      z + dz,
      r * (0.817 + 0.263 * next()),
      h * 0.476,
      tint(dark, 0.781 + j * 0.049),
      variety,
    )
  }
  tier(0)
}
function cypress(x, z, h) {
  const y = g(x, z)
  post(x, y - 0.23, z, 0.2, 2.2, trunk, 8, 0.125)
  for (let i = 0; i < 8; i++) {
    const a = i * 2.4,
      dx = i ? 0.59 * cos(a) : 0,
      dz = i ? 0.59 * sin(a) : 0
    const height = (h - 0.842) * (i ? 0.65 + 0.302 * next() : 1),
      r = i ? 0.464 + 0.381 * next() : 1.267
    lathe(
      x + dx,
      y + 0.806 + next() * 0.35,
      z + dz,
      Array.from({ length: 12 }, (_, k) => {
        const t = k / 11
        return [
          0.03 + r * Math.pow(sin(t * pi), 0.486) * (1.3 - 0.537 * t) * (0.91 + 0.172 * next()),
          t * height,
          tint(0x577047, 0.82 + 0.284 * next()),
          254,
        ]
      }),
      green,
      7,
      a,
    )
  }
  tier(1)
  for (let k = 0; k < 64; k++) {
    const t = (k + 0.5) / 64,
      r = 0.936 * Math.pow(sin(pi * t), 0.472),
      a = k * 2.395 + z
    crown(
      x + r * cos(a),
      y + 0.692 + t * (h - 1.093),
      z + r * sin(a),
      0.294 + 0.463 * r,
      1.436,
      0x93b683,
      k % 4,
    )
  }
  tier(0)
}
export function palm(x, z, h, y = g(x, z)) {
  const profile = Array.from({ length: Math.max(6, Math.round(h * 3)) }, (_, j) => [
    0.236 + 0.075 * (j % 2) + 0.038 * sin(j * 0.54),
    j * 0.334,
    j % 2 ? 0x8b7455 : 0x6d553b,
  ])
  lathe(x, y - 0.08, z, profile, 0x957359, 9)
  const H = y + profile.at(-1)[1]
  for (let j = 0; j < 21; j++) {
    const a = j * 2.395,
      f = frame(x, z, a),
      w = 2.8 + 1.68 * next(),
      up = (j / 20) * 2.1
    const p = (k, v = 0) => f.point(k * w, H + 2.46 * k - 3.94 * k * k + up * k - 0.48 * Math.abs(v), v)
    const color = colors[j % 9]
    for (let i = 0; i < 10; i++) {
      const k = i * 0.1
      beam(p(k), p(k + 0.1), 0.026, 0x80874a, 4)
      for (let s of sides) {
        const r = (0.071 + 0.586 * sin((k + 0.05) * pi)) * s
        tri(p(k), p(k + 0.1), p(k + 0.19, r), tint(color, s === 1 ? 0.89 : 1.1))
        tri(p(k + 0.09), p(k + 0.02), p(k + 0.12, 0.91 * r), tint(color, 0.87))
      }
    }
  }
}
export function plantGarden() {
  const { crowns, colonnade, undergrowth, grove } = JSON.parse(fs.readFileSync('.cache/garden-canopy.json'))
  for (let p of crowns) tree(...p)
  const rows = []
  for (let [u, v, h] of colonnade) {
    if (h < 6 || rows.some(([s, t]) => Math.hypot(s - u, t - v) < 3)) continue
    cypress(
      ...court.p(u, -46.72 + Math.sign(v + 46.72) * Math.min(3.58, Math.max(2.62, Math.abs(v + 46.72)))),
      Math.min(20, h),
    )
    rows.push([u, v])
  }
  const palms = [
    [-667.52, -722.06, 7.91],
    [-697.72, -721.4, 6.21],
    [-704.92, -723.76, 4.29],
    [-652.1, -686.4, 5.26],
    [-553.5, -631.5, 3.16],
  ]
  for (let p of palms) palm(...p)
  tier(1)
  for (let [x, z, r] of undergrowth) {
    const y = g(x, z),
      h = r * (0.81 + next() * 0.97)
    crown(x, y - 0.174, z, r * 2.04, h + 0.22, 0xc9df99, Math.floor(next() * 4))
    if (r < 0.63) succulent(x, y - 0.111, z, r, h)
    else shrub(x, y - 0.173, z, r * 0.705, h * 0.754, colors[Math.floor(next() * 9)], 6)
  }
  tier(0)
  for (let [u, v, h] of [
    [51, -25, 10.7],
    [53.8, -21.2, 13.47],
    [52.1, -16.4, 11.54],
  ])
    cypress(...court.p(u, v), h)
  console.log('Garden canopy', crowns.length, rows.length + 3, palms.length, undergrowth.length)
  phillyrea()
  const originalSeed = seed
  for (const p of grove) tree(...p)
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 2; i++) {
      const x = -743.65 + i * 4.724 - j * 0.83,
        z = -474.53 + j * 3.79 + i * 1.056
      post(x, 38.91, z, 0.813, 0.175, stone, 14)
      post(x, 39.08, z, 0.701, 0.044, 0x68543b, 14)
      palm(x, z, 3.09 + 0.45 * ((2 * i + j) % 3))
    }
  seed = originalSeed
  return crowns.length + rows.length + 4 + palms.length + grove.length + 6
}
function shrub(x, y, z, w, h, col, n = 7) {
  lathe(
    x,
    y,
    z,
    [
      [w * 0.54, 0, col, 254],
      [w, h * 0.47, col, 254],
      [w * 0.76, h * 0.876, col, 254],
      [0, h, tint(col, 1.14), 254],
    ],
    col,
    n,
    x + z,
  )
}
function hedge(f, u, v, w, d, h) {
  const [x, z] = f.p(u, v)
  const y = g(x, z)
  f.box(u, y - 0.106, v, w, h + 0.106, d, 0x658044, 254)
  const n = Math.max(1, Math.floor(w / 0.61))
  for (let i = 0; i < n; i++) {
    const [a, b] = f.p(u + w * ((i + 0.5) / n - 0.5), v)
    shrub(a, y + h - 0.158, b, d * 0.53, 0.183 + next() * 0.132, 0x687f3d, 5)
  }
}
function bloom(x, y, z, r, c, n = 6) {
  for (let i = 0; i < n; i++) {
    const a = (tau * i) / n,
      q = (t, s, H) => [x + r * (cos(a) * t - sin(a) * s), y + r * H, z + r * (sin(a) * t + cos(a) * s)]
    quad(q(0, 0, 0), q(0.6, 0.31, 0.31), q(1, 0, 0.72), q(0.6, -0.31, 0.31), c)
  }
}
function succulent(x, y, z, w, h, n = 14) {
  for (let k = 0; k < n; k++) {
    const a = k * 2.4,
      z0 = (k + 0.5) / n,
      d = w * (1 - 0.731 * z0)
    const q = (t, r, m) => [
      x + d * t * cos(a) + r * w * sin(a),
      y + h * m * (0.25 + 0.85 * z0),
      z + d * t * sin(a) - r * w * cos(a),
    ]
    const c = k % 2 ? 0x739356 : 0x63917b
    for (let side of sides)
      quad(
        q(0, 0, 0),
        q(0.486, 0.144 * side, 0.45),
        q(1, 0, 1),
        q(0.574, 0, 0.37),
        tint(c, side > 0 ? 0.85 : 1),
      )
  }
}
function waterGarden() {
  const y = 30.643
  polygon([lake.map(([x, z]) => [x, y, z])], ([x, , z]) => [x, z], 0x326455, 7)
  for (let [i, [x, z]] of lake.entries()) {
    const [a, b] = lake[(i + 1) % lake.length],
      f = elevation([x, z], [a, b])
    f.box(0, y - 0.527, 0, f.w + 0.124, 0.6, 0.415, stone)
    f.box(0, y + 0.052, 0, f.w + 0.144, 0.109, 0.542, 0xcabc99)
    for (let j = 0; j < 3; j++) {
      let [p, q] = f.p(f.w * (next() - 0.5), -0.485 - next() * 0.43)
      if (i % 4 === 2 || i === 11 || i === 0) succulent(p, g(p, q) - 0.061, q, 0.539, 0.493 + next())
    }
  }
  tier(1)
  for (let j = 0; j < 1290; j++) {
    const x = -678.1 + 27.46 * next(),
      z = -673.9 + 12.18 * next()
    if (!inside(x, z, lake) || sin(x * 0.684 + z * 0.247) + sin(z * 0.833 - x * 0.253) + next() * 1.38 < 0.39)
      continue
    const h = y + 0.028 + next() ** 4 * 0.351,
      r = 0.084 + next() * 0.239
    const c = tint(colors[j % colors.length], 0.841 + next() * 0.216)
    const p = (i) => [
      x + r * cos(i * 0.586 + j),
      h + 0.033 * sin(i * 1.35) + 0.048,
      z + r * sin(i * 0.586 + j),
    ]
    for (let i = 0; i < 10; i++) tri([x, h, z], p(i), p(i + 1), c)
    if (h > y + 0.103) beam([x, y, z], [x, h, z], 0.013, green, 4)
    if (j % 6 === 2) {
      beam([x, y, z], [x, h + 0.287, z], 0.017, green)
      bloom(x, h + 0.282, z, 0.126 + next() * 0.084, j % 3 ? 0xe78f9f : 0xffc7d8, 10)
      bloom(x, h + 0.327, z, 0.112, 0xffc5d8, 7)
      post(x, h + 0.324, z, 0.031, 0.073, 0xe9a638, 6, 0.054)
    }
  }
  tier(0)
}
function fountain(u, v, r) {
  const [x, z] = court.p(u, v),
    y = g(x, z)
  lathe(
    x,
    y - 0.13,
    z,
    [
      [r, 0],
      [r, 0.34],
      [r + 0.054, 0.44],
      [r + 0.054, 0.54],
      [r - 0.192, 0.54],
      [r - 0.192, 0.38],
      [0, 0.38, 0x416962, 7],
    ],
    cream,
    40,
  )
  post(x, y + 0.27, z, 0.228, 0.59, stone, 16, 0.151)
  lathe(
    x,
    y + 0.816,
    z,
    [
      [0.117, 0],
      [0.277, 0.13],
      [0.309, 0.227],
      [0.08, 0.264],
      [0, 0.268],
    ],
    cream,
    16,
  )
}
function collections() {
  for (let [i, [u, a, b]] of beds.entries()) {
    const f = court
    const n = Math.ceil((b - a) / 2),
      step = (b - a) / n
    for (let j = 0; j < n; j++) {
      const v = a + (j + 0.5) * step,
        y = g(...f.p(u, v))
      f.box(u, y - 0.104, v, 2.306, 0.192, step + 0.023, 0x755339, 253)
      for (let s of sides) f.box(u + s * 1.127, y - 0.038, v, 0.064, 0.171, step + 0.017, stone)
      if (j === 0 || j === n - 1) f.box(u, y - 0.029, j === 0 ? a : b, 2.28, 0.142, 0.076, stone)
      const color = colors[(i * 7 + j * 5) % 9],
        mode = (i + j * 11) % 9
      tier(1)
      for (let l = 0; l < 6; l++) {
        let [x, z] = f.p(u + ((l % 3) - 1) * 0.683 + 0.12 * next(), v + step * (l < 3 ? -0.241 : 0.19))
        let h = 0.282 + next() * (mode < 3 ? 0.647 : 0.293)
        if (mode === 1 || mode === 6) succulent(x, y + 0.059, z, 0.428, h * 1.31, 11)
        else {
          shrub(x, y + 0.042, z, 0.243 + next() * 0.114, h * 0.916, color, 6)
          if (mode !== 0)
            crown(x, y + 0.056, z, 0.904, h * 1.185, mode % 2 ? 0xd4d584 : 0xc2dda7, (l + i) % 4)
          if (mode === 4 || mode === 7)
            for (let k = 0; k < 4; k++) {
              const a = x + 0.181 * cos(k * 2.4),
                b = z + 0.181 * sin(k * 2.4),
                H = y + h * (1.17 + k * 0.146)
              beam([x, y + 0.211, z], [a, H, b], 0.013, green, 4)
              for (let j = 0; j < 3; j++)
                bloom(a, H - j * 0.045, b, 0.043 + j * 0.012, mode === 4 ? 0xa188c1 : 0xf5c650, 5)
            }
          if (mode === 2 || mode === 3 || mode === 7)
            for (let s of sides)
              bloom(
                x + s * 0.116,
                y + h + 0.031,
                z + 0.133 * sin(l + s),
                0.092,
                [0x9673ad, 0xeeb957, 0xe08279, 0xede7cf][(j + i) % 4],
              )
        }
      }
      if (j % 2 === 0) {
        const x = u - 0.86
        f.box(x, y + 0.046, v, 0.035, 0.448, 0.032, iron)
        f.box(x, y + 0.442, v, 0.284, 0.171, 0.032, 0xe2dfc4)
        f.box(x, y + 0.52, v + 0.023, 0.185, 0.021, 0.015, iron)
      }
      tier(0)
    }
  }
  fountain(0, 0, 2.393)
  fountain(10.92, 0, 1.306)
  for (let u of [-47.86, -36.97])
    for (let s of sides) {
      const x = u + 2.26 * s
      for (let k = 0; k < 6; k++) {
        let v = -25.9 + 2.59 * k
        const y = g(...court.p(x, v))
        court.box(x, y - 0.111, v, 3.73, 0.43, 2.53, 0x968b74)
        court.box(x, y + 0.319, v, 3.58, 0.02, 2.41, 0x4f6650, 7)
        for (let j = 0; j < 9; j++) {
          let [a, b] = court.p(x + (next() - 0.5) * 3.35, v + (next() - 0.5) * 2.14)
          succulent(a, y + 0.33, b, 0.331, next() * 0.683 + 0.18)
        }
      }
    }
}

function avenue() {
  const f = court
  for (let j = 0; j < 36; j++)
    for (let v of [-41.9, -55.9, -58.5, -50.94]) {
      const u = -54 + j * 4,
        y = g(...f.p(u, v))
      if (v < -50 && (u > 56 || Math.abs(u - 37) < 3 || Math.abs(u + 18) < 2)) continue
      f.box(u, y - 0.626, v, 4.057, 0.761, 0.38, stone)
      f.box(u, y + 0.067, v, 4.057, 0.144, 0.477, cream)
      if (j % 9 > 0) hedge(f, u, v, 4, 0.644, v < -54 ? 0.406 : 0.611)
    }
  for (let v of [-72.9, -62.6]) {
    for (let t of sides) hedge(f, 79.08, v + t * 4.09, 10.7, 0.716, 0.758)
    for (let t of sides) {
      let [x, z] = f.p(79.08 + t * 3.13, v)
      const y = g(x, z)
      shrub(x, y - 0.144, z, 3.617, 0.497, 0x7c873f, 14)
      succulent(x, y + 0.126, z, 2.116, 2.197, 38)
      for (let i = 0; i < 12; i++)
        shrub(x + 2.42 * cos((i * pi) / 6), y + 0.031, z + 2.45 * sin((i * pi) / 6), 0.729, 0.673, 0x7e8e55)
      let a = angle + pi / 2
      hedge(frame(...f.p(79.08 + t * 6.68, v), a), 0, 0, 5.67, 0.772, 0.73)
    }
  }
}
export function gardenWalks(person) {
  waterGarden()
  collections()
  avenue()
  noria()
  terraces()
  boundary()
  visitors(person)
  bank()
}

// The ruined three-bay arcade looks across the old school from the
// top of a planted retaining wall. Keep the sky open behind each arch.
function noria() {
  const f = frame(...court.p(41.46, -19.23), angle + pi / 2),
    b = f.box
  const block = 0xb4a078
  for (let k = 0; k < 8; k++) {
    for (let j = 0; j < 12; j++) {
      const u = (j - 5.5) * 1.123 + (k % 2) * 0.39
      b(
        u,
        31.78 + k * 0.38,
        -0.357,
        1.134,
        0.384,
        1.5 + next() * 0.094,
        tint(block, 0.82 + next() * 0.236),
        250,
      )
    }
  }
  b(0.18, 34.795, -1.72, 13.93, 0.192, 4.658, stone)
  b(0.13, 34.855, 0.375, 14.04, 0.24, 0.587, cream)
  for (let k = 0; k < 4; k++) {
    let u = (k - 1.5) * 3.37
    b(u, 34.973, 0, 0.814, 0.299, 1.04, stone)
    for (let j = 0; j < 5; j++)
      b(
        u,
        35.256 + j * 0.275,
        0,
        0.637 + next() * 0.072,
        0.277,
        0.823,
        tint(block, 0.94 + next() * 0.18),
        250,
      )
    b(u, 36.606, 0, 0.795, 0.196, 0.902, cream)
    if (k < 3) {
      arch(f, u + 1.685, 36.774, -0.38, 1.353, 0.336, 0.76, 0xc9b58b, 15)
      const reverse = frame(...f.p(u + 1.685, 0), angle - pi / 2)
      arch(reverse, 0, 36.774, 0.35, 1.353, 0.336, 0.044, 0xbfa77d, 15)
    }
  }
  for (let u of [-5.56, -2.77, 1.427, 4.28, 6.06]) {
    const [x, z] = f.p(u, 0.692)
    succulent(x, g(x, z), z, 1.33, 1.16 + next(), 22)
  }
  tier(1)
  for (let k = 0; k < 370; k++) {
    const u = next() * 13 - 6.4
    const [a, c] = f.p(u, 0.63 + next() * 0.804)
    const h = g(a, c) - 0.073
    const green = colors[k % 9],
      w = 0.175 + next() * 0.376
    shrub(a, h, c, w, 0.24 + next() * 0.717, green, 6)
    if (k % 3 === 0) succulent(a, h, c, w + 0.34, 0.641 + next() * 0.61, 11)
  }
  for (let k = 0; k < 198; k++) {
    const u = -6.13 + next() * 12.27
    const [x, z] = f.p(u, 0.594 + next() * 0.37)
    const y = 34.732 - (1.14 + 1.09 * sin(u * 2.64)) * next() ** 2
    shrub(x, y, z, 0.21 + 0.229 * next(), 0.27 + 0.49 * next(), colors[(k + 2) % 6], 5)
    crown(x, y - 0.24, z, 0.957, 0.916, 0xc1e782, k % 4)
    if (k % 3 === 1) bloom(x, y + 0.424, z, 0.136, k % 2 ? 0xf1dacc : 0xf4b1c2)
  }
  for (let i = 0; i < 320; i++) {
    const a = pi * next(),
      t = i < 266 ? -3.37 : 3.37
    const [x, z] = f.p(t + 1.67 * cos(a) + 0.53 * (next() - 0.5), 0.396 + next() * 0.178)
    const y = 36.72 + 1.71 * sin(a) - (t < 0 ? 1.33 : 0.34) * next() ** 2
    shrub(x, y, z, 0.143 + 0.189 * next(), 0.424, t === -3.37 ? 0x65722d : 0x536334, 5)
    if (i % 2 === 0) crown(x, y - 0.142, z, 0.67, 0.823, 0xbadf87, i % 4)
    if (t < 0)
      for (let s of sides) bloom(x + s * 0.103, y + 0.25, z + 0.227, 0.152, i % 3 ? 0xb34186 : 0xd45997)
  }
  for (let u of [-3.37, 0, 3.37]) {
    for (let k = 0; k < 15; k++) {
      const a = ((k + 0.5) * pi) / 15
      const point = (t, r) => f.point(u + r * cos(a + t), 36.774 + r * sin(a + t), 0.393)
      quad(
        point(-0.098, 1.355),
        point(0.098, 1.355),
        point(0.098, 1.692),
        point(-0.098, 1.692),
        tint(0xd0bd98, 0.861 + 0.17 * next()),
        250,
      )
      if (k % 3)
        b(u + 1.626 * cos(a), 36.698 + 1.647 * sin(a), 0.031, 0.306, next() * 0.27 + 0.094, 0.737, stone)
    }
  }
  tier(0)
  const [x, z] = court.p(47.52, -19.64)
  lathe(
    x,
    34.56,
    z,
    [
      [1.513, 0],
      [1.513, 1.02],
      [1.592, 1.02],
      [1.592, 1.239],
      [1.108, 1.239],
      [1.108, 0.71],
      [0, 0.71, 0x2e3b29],
    ],
    cream,
    32,
  )
  for (let i = 0; i < 17; i++) {
    const u = 7.977 - i * 0.008,
      y = 32.503 + i * 0.151,
      v = 1.965 - i * 0.412
    b(u, y - 0.462, v, 2.195, 0.486, 0.434, 0xc8b597)
    for (let s of sides) b(u + s * 1.218, y - 0.589, v, 0.274, 0.864, 0.437, stone)
  }
  const a = frame(...court.p(41.27, -11.79), angle + pi / 2)
  const y = g(...a.p(0, 0))
  a.box(0, y - 0.65, -0.737, 2.569, 2.722, 1.6, stone)
  a.box(0, y - 0.314, 0.091, 1.435, 1.631, 0.104, 0x3e382b)
  for (let i = 0; i < 15; i++) {
    const p = (t) => a.point(0.714 * cos((t * pi) / 15), y + 1.308 + 0.714 * sin((t * pi) / 15), 0.147)
    tri(a.point(0, y + 1.295, 0.147), p(i), p(i + 1), 0x3e382b)
  }
  arch(a, 0, y + 1.299, 0.036, 0.709, 0.341, 0.288, cream)
  for (let s of sides) a.box(s * 0.876, y - 0.38, 0.231, 0.353, 1.7, 0.294, cream)
  for (let k = -4; k <= 4; k++)
    a.box(k * 0.146, y - 0.27, 0.206, 0.038, 1.575 + Math.sqrt(0.502 - k * k * 0.0213), 0.047, iron)
}
function monument(f, u, v, scale = 1) {
  const y = g(...f.p(u, v)),
    b = (w, t, h, c) => f.box(u, y + t * scale, v, w * scale, h * scale, w * scale, c)
  b(1.307, -0.44, 0.62, stone)
  b(1.128, 0.17, 0.12, cream)
  b(0.889, 0.286, 0.182, stone)
  b(0.81, 0.436, 1.271, 0xd4c3a4)
  b(0.94, 1.68, 0.106, stone)
  b(1.024, 1.778, 0.102, cream)
  const [x, z] = f.p(u, v)
  f.box(u, y + 0.984 * scale, v + 0.422 * scale, 0.493 * scale, 0.277 * scale, 0.043, 0x595344)
  lathe(
    x,
    y,
    z,
    [
      [0.226, 1.88],
      [0.207, 1.953],
      [0.151, 2.002],
      [0.343, 2.241],
      [0.283, 2.378],
      [0.119, 2.441],
      [0.104, 2.512],
      [0.151, 2.55],
      [0.18, 2.73],
      [0.139, 2.833],
      [0, 2.876],
    ].map(([r, h]) => [r * scale, h * scale]),
    cream,
    12,
  )
  for (let s of sides)
    beam(
      f.point(u + s * 0.111 * scale, y + 2.365 * scale, v),
      f.point(u + s * 0.401 * scale, y + 2.215 * scale, v),
      0.103 * scale,
      cream,
      8,
    )
}
function terraces() {
  for (let u of [37, -18]) {
    for (let j = 0; j < 13; j++) {
      const v = -57.35 + j * 0.537,
        y = 30.51 - 0.013 * u + (j + 1) * 0.155
      court.box(u, y - 0.55, v, 2.23, 0.603, 0.546, 0xc5b38d)
      for (let s of sides) court.box(u + 1.216 * s, y - 0.677, v, 0.225, 0.918, 0.56, stone)
    }
  }
  for (let u of [-25.3, 25.9]) for (let v of [-28, -13, 10, 23]) monument(court, u, v)
  for (let s of sides) monument(court, 1.06 + s * 19.071, -32.331, 0.981)
  // On the shaded side of the ridge, bordering the arboretum.
  const f = frame(...court.p(11, -61.82), angle + pi)
  const y = g(...f.p(0, 0))
  for (let j = 0; j < 4; j++)
    f.box(0, y - 0.373 + j * 0.227, 0, 6.08 - j * 0.38, 0.51, 2.91 - j * 0.32, stone)
  for (let s of sides)
    for (let j = 0; j < 6; j++) f.box(s * 1.912, y + 0.816 + j * 0.24, -0.397, 1.763, 0.249, 0.805, cream)
  monument(f, 0, -0.4, 1.58)
}

const gateLetters = {
  J: '0424211001',
  A: '001420 0121',
  R: '00041423221202 1220',
  D: '00041423211000',
  I: '1014',
  N: '00042024',
  E: '20000424 0222',
  S: '0010211202031424',
  P: '00041423221202',
  L: '040020',
  T: '0424 1410',
}
function gate(f, south) {
  const y = g(...f.p(0, 0)),
    b = f.box,
    metal = south ? 0x252e31 : 0x52776a,
    gold = south ? 0xd5ab51 : 0x90ac92
  for (let side of sides) {
    let u = side * 5.225
    b(u, y - 0.55, 0, 1.097, 4.923, 1.142, stone)
    for (let j = 0; j < 9; j++)
      b(u, y + j * 0.477, 0, 1.13, 0.443, 1.192, tint(cream, 0.891 + 0.086 * next()))
    for (let [h, w, d] of [
      [0, 1.284, 0.483],
      [3.615, 1.277, 0.132],
      [4.17, 1.412, 0.197],
      [4.36, 1.219, 0.193],
    ])
      b(u, y + h, 0, w, d, w, cream)
    post(...f.point(u, y + 4.514, 0), 0.421, 0.286, iron, 12, 0.26)
    const stem = side * 1.784
    b(stem, y - 0.434, 0, 0.198, 4.788, 0.213, metal)
    b(stem, y + 4.216, 0, 0.29, 0.224, 0.295, gold)
    b(side * 3.204, y - 0.514, 0, 2.964, 1.073, 0.512, stone)
    b(side * 3.204, y + 0.508, 0, 2.964, 0.131, 0.574, cream)
    for (let k = 0; k < 16; k++) {
      const t = side * (1.877 + k * 0.179)
      b(t, y + 0.635, 0, 0.04, 3.274, 0.039, metal)
      post(...f.point(t, y + 3.892, 0), 0.074, 0.238, gold, 5, 0.008)
    }
    for (let h of [0.789, 3.331, 3.637]) b(side * 3.18, y + h, 0, 2.89, 0.061, 0.081, metal)
    // Open leaves pivot inwards. Allow a clear walking passage between them.
    const leaf = frame(
      ...f.p(stem, 0),
      Math.atan2(f.p(0, -1)[1] - f.p(0, 0)[1], f.p(0, -1)[0] - f.p(0, 0)[0]),
    )
    leaf.box(0.848, y + 0.052, 0, 1.699, 0.604, 0.089, metal)
    for (let i = 0; i < 11; i++) leaf.box(i * 0.167, y + 0.559, 0, 0.043, 3.014, 0.047, metal)
    for (let h of [0.685, 3.113, 3.526]) leaf.box(0.85, y + h, 0, 1.72, 0.079, 0.122, metal)
  }
  for (let h of [3.726, 4.185]) b(0, y + h, 0, 3.59, 0.089, 0.166, metal)
  tier(2)
  for (let [i, l] of [...'JARDIN DES PLANTES'].entries()) {
    if (l === ' ') continue
    for (let stroke of gateLetters[l].split(' ')) {
      const p = (k) =>
        f.point(
          (i - 8.5) * 0.187 + (Number(stroke[k]) - 1) * 0.062,
          y + 3.858 + Number(stroke[k + 1]) * 0.068,
          0.076,
        )
      for (let k = 2; k < stroke.length; k += 2) beam(p(k - 2), p(k), 0.014, gold, 4)
    }
  }
  tier(0)
}
function boundary() {
  for (let i = 17; i <= 32; i++) {
    const f = elevation(border[i], border[i + 1])
    const cut = i === 17 ? -f.w / 2 + 24.11 : i === 19 ? 0 : null
    if (cut !== null) gate(elevation(f.p(cut + 1), f.p(cut - 1)), i === 19)
    const spans =
      cut === null
        ? [[-f.w / 2, f.w / 2]]
        : [
            [-f.w / 2, cut - 5.61],
            [cut + 5.61, f.w / 2],
          ]
    for (let [start, end] of spans) {
      if (end <= start) continue
      const n = Math.ceil((end - start) / 2.644),
        w = (end - start) / n
      for (let j = 0; j < n; j++) {
        const u = start + w * (j + 0.5),
          y = f.grade(u, 0),
          h = i === 17 ? 1.26 : 2.19
        f.box(u, y - 1.17, 0, w + 0.036, h + 1.14, 0.589, tint(stone, 0.926 + next() * 0.153), 253)
        f.box(u, y + h - 0.036, 0, w + 0.066, 0.193, 0.718, cream)
        if (i === 17) {
          f.box(u, y + h, 0, 0.136, 1.794, 0.136, iron)
          f.box(u, y + h + 1.495, 0, w + 0.075, 0.064, 0.073, iron)
          tier(1)
          const m = Math.round(w / 0.172)
          for (let k = 0; k < m; k++)
            f.box(u + w * ((k + 0.5) / m - 0.5), y + h, 0.012, 0.032, 1.68, 0.037, iron)
          tier(0)
        }
      }
    }
  }
}
function bench(x, z, a) {
  const y = g(x, z),
    f = frame(x, z, a)
  for (let s of sides) {
    for (let t of sides) f.box(s * 0.741, y - 0.186, t * 0.182, 0.096, 0.63, 0.127, iron)
    beam(f.point(0.74 * s, y + 0.274, -0.131), f.point(0.74 * s, y + 0.913, -0.329), 0.043, iron)
  }
  for (let k = 0; k < 4; k++) f.box(0, y + 0.419, k * 0.141 - 0.2, 1.961, 0.063, 0.122, 0x976641)
  for (let k = 0; k < 3; k++)
    f.box(0, y + 0.591 + k * 0.124, -0.186 - k * 0.04, 1.961, 0.104, 0.063, 0xa37854)
}
function visitors(person) {
  tier(1)
  for (let [u, v] of [
    [-33, -42.78],
    [-7, -42.78],
    [18, -42.78],
    [54, -42.78],
    [23.29, -24],
    [23.29, 15],
    [-23.3, 15],
    [65, -68],
  ])
    bench(...court.p(u, v), angle + (v === -42.78 ? pi : (Math.sign(u) * pi) / 2))
  for (let p of [
    [-669, -659, pi],
    [-651, -674, 2.72],
    [-685, -693, -1.42],
    [-645, -710, 1.42],
    [-584, -675, -1.52],
    [-653, -724, 2.13],
    [-699, -723, 2.78],
  ])
    bench(...p)
  tier(0)
  const visitors = [
    [-588, -697],
    [-583, -676],
    [-581, -679],
    [-676, -722],
    [-693, -726],
    [-694, -726.4],
    [-669, -675.81],
    [-658, -659],
    [-658.8, -658.6],
    [-680, -666],
    [-682, -669],
    [-651, -701],
    [-609, -746],
    [-581, -738],
    [-619, -746],
    [-569, -718],
    [-665, -643],
    [-588, -650],
    [-681, -711],
    [-648, -665],
  ]
  for (let [u, v] of [
    [-29, -46],
    [-31, -47],
    [18, -47],
    [19, -46],
    [49, -46],
    [73, -47],
    [70, -67],
    [76, -68],
    [89, -75],
    [105, -56],
    [101, -58],
    [-16, -31],
    [-14.8, -31],
    [-22, -16],
    [22, 6],
    [22, 7.4],
    [6, 0.38],
    [14, 0.21],
    [-22, 21],
    [0, 33],
    [-12, 26],
    [33, -9],
    [36, -23],
    [-26, -20],
    [-44, -6],
  ])
    visitors.push(court.p(u, v))
  for (let [x, z] of visitors) person(x, z, g(x, z) + 0.028, true)
}

// A hollow ring of separate, twisting stems at the start of allée Cusson.
function phillyrea() {
  const f = frame(...court.p(61.5, -55.11), angle),
    y = g(...f.p(0, 0))
  for (let k = 0; k < 17; k++) {
    const a = (k * tau) / 17,
      p = (t, r, h) => f.point(cos(t) * r, y + h, sin(t) * r)
    const c = tint(0x79634a, 0.72 + next() * 0.57)
    const path = [
      p(a, 1.76, -0.19),
      p(a, 0.881, 0.357),
      p(a + 0.283, 0.621, 1.343),
      p(a + 0.476, 0.822, 2.62),
      p(a + 0.327, 1.58, 3.218),
      p(a, 2.28 + next() * 1.56, 4.54 + next() * 1.64),
    ]
    for (let j = 0; j < 5; j++) beam(path[j], path[j + 1], [0.223, 0.219, 0.162, 0.146, 0.094][j], c, 7)
    const [x, b, z] = path.at(-1)
    crown(x, b - 1.17, z, 4.29, 4.028, 0xbace79, k % 4)
    if (k % 3 === 1)
      f.box(0.731 * cos(a + 0.27), y + 1.374, 0.731 * sin(a + 0.27), 0.081, 0.055, 0.097, cream)
  }
}
function bank() {
  tier(1)
  for (let [x, z, w, d] of [
    [-673, -673, 2.51, 1.174],
    [-658, -675.01, 3.11, 0.751],
    [-650.54, -664.41, 0.547, 2.193],
    [-679.64, -667.94, 0.359, 1.882],
    [-668, -687, 4.185, 2.174],
    [-668, -680, 3.654, 0.844],
    [-653, -688, 1.441, 2.722],
    [-647, -713, 3.373, 3.315],
  ]) {
    for (let j = 0; j < 57; j++) {
      const a = x + cos(j * 2.39) * w * next(),
        b = z + sin(j * 2.39) * d * next()
      if (inside(a, b, lake)) continue
      const h = g(a, b) - 0.063
      const H = 0.311 + next() * 1.103
      succulent(a, h, b, 0.39 + H * 0.211, H, 11)
      if (j % 3 === 0) {
        beam([a, h, b], [a, h + H + 0.236, b], 0.018, green, 4)
        for (let k = 0; k < 3; k++)
          bloom(a, h + H + k * 0.091, b, 0.128 - k * 0.018, j % 2 ? 0xe0bb70 : 0xa0a1d4)
      }
    }
  }
  tier(0)
}
