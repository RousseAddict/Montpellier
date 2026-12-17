import fs from 'node:fs'
import { local } from './coords.mjs'
import { frame, polygon, quad, beam, post, g, tier, sin, cos, pi, lathe } from './mesh.mjs'
import {
  entryY,
  spanV,
  spanY,
  campus,
  trackU,
  trackY,
  streetU,
  streetY,
  tramU,
  tramY,
  loubatU,
  loubatY,
  comteY,
} from './joffre-levels.mjs'

const f = frame(378.16, -357.162, -0.123),
  p = f.point,
  metal = 0x474e52,
  zinc = 0x9fa7a6,
  stone = 0xc8b999,
  pale = 0xeee7d9,
  charcoal = 0x393635
// Each profile is swept in a single frame, including the endpoints of adjacent
// surfaces. The stations of the sections coincide even on the curved viaduct.
function sweep(a, b, n, fn) {
  for (let i = 0; i < n; i++) fn(a + ((b - a) * i) / n, a + ((b - a) * (i + 1)) / n, i)
}
function ribbon(q, a, b, points) {
  for (let j = 1; j < points.length; j++) {
    const [u, y] = points[j - 1],
      [v, z, c, m] = points[j]
    quad(q(a, u, y), q(b, u, y), q(b, v, z), q(a, v, z), c, m)
  }
}
function alignment(u, y) {
  return (v, dx, h) => p(u(v) + dx, y(v) + h, v)
}
function parapet(q, a, b, s, i) {
  const r = (t, k, h) => q(t, s + k, h)
  for (let h of [0.34, 0.69, 1.036]) beam(r(a, 0, h), r(b, 0, h), h > 1 ? 0.046 : 0.026, zinc)
  beam(r(a, 0, 0), r(a, 0, 1.04), 0.048, metal)
  if (i % 2 === 0) beam(r(b, 0, 0), r(b, 0, 1.03), 0.042, metal)
}
function rails() {
  const q = alignment(trackU, trackY)
  function segment(a, b, i) {
    ribbon(q, a, b, [
      [-6, -0.14],
      [-4.24, 0.015, 0x887c69, 36],
      [4.24, 0.015, 0x7f7262, 36],
      [5.8, -0.14, 0x887c69, 36],
    ])
    for (let s of [-1, 1]) {
      const x = s * 1.88
      for (let k of [-0.718, 0.718]) {
        const t = x + k
        ribbon(q, a, b, [
          [t - 0.082, 0.085],
          [t - 0.05, 0.183, 0x714d39],
          [t + 0.05, 0.183, 0xc8c6b9],
          [t + 0.082, 0.085, 0x693d2e],
        ])
      }
      tier(1)
      for (let j = 0; j < 4; j++) {
        const v = a + j * 0.625 + 0.21
        f.box(trackU(v) + x, trackY(v) + 0.006, v, 2.51, 0.083, 0.24, j % 2 ? 0x9c9285 : 0xa8a092)
      }
      const wire = (v, t, h) => q(v, x + t, h - Math.min(0.64, Math.max(0, (v - 224) * 0.08)))
      for (let h of [5.31, 5.97]) beam(wire(a, 0, h), wire(b, 0, h), 0.022, metal, 3)
      if (i % 2 === 0) beam(wire(a, 0, 5.31), wire(a, 0, 5.97), 0.015, metal, 3)
      if (i % 11 === 2 && a < 231) {
        const m = s * 2.93
        for (let dx of [-0.17, 0.17]) beam(wire(a, m + dx, -0.16), wire(a, m + dx, 7.5), 0.063, zinc)
        for (let j = 0; j < 13; j++)
          beam(wire(a, m + 0.17, 0.565 * j), wire(a, m - 0.17, 0.565 * j + 0.53), 0.037, metal)
        beam(wire(a, m, 4.43), wire(a, -0.53 * s, 5.39), 0.043, zinc)
        beam(wire(a, m, 7.08), wire(a, -0.21 * s, 5.43), 0.034, metal)
        beam(wire(a, m, 6.12), wire(a, -0.37 * s, 6.02), 0.046, zinc)
      }
      tier(0)
    }
    if (a > 147) return
    const sidewall = (v) => p(streetU(v) + 4.54, trackY(v) - 0.11, v)
    if (a >= -106) quad(q(a, -6, -0.14), q(b, -6, -0.14), sidewall(b), sidewall(a), 0x867d70, 36)
    // Eastern revetment. The MNT picks up the vault near both bridges.
    const top = (v, d, h) =>
      p(
        trackU(v) + d,
        (v > -12 && v < 9
          ? 36.52
          : v < -144 && v > -164
            ? 35.24
            : Math.max(trackY(v) + 1.1, g(...f.p(trackU(v) + 10.8, v)) - 0.24)) + h,
        v,
      )
    quad(q(a, 5.34, -0.41), q(b, 5.34, -0.41), top(b, 6.42, 0), top(a, 6.42, 0), 0x9e927b, 25)
    quad(top(a, 6.42, 0), top(b, 6.42, 0), top(b, 11, -0.23), top(a, 11, -0.23), 0x707747, 36)
    beam(top(a, 6.41, -0.12), top(b, 6.41, -0.12), 0.142, stone)
  }
  sweep(-226, 178, 162, segment)
  sweep(178, 246, 28, (a, b, i) => segment(a, b, i + 162))
}
function traffic() {
  const q = alignment(streetU, streetY)
  sweep(-226, 146, 186, (a, b, i) => {
    const e = (v) => (v < -106 ? Math.min(4.61, tramU(v) - streetU(v) - 3.4) : 4.61)
    const k = (v) => (v < -106 ? -4.12 : -4.79)
    const section = (v, n, h) => q(v, n === 1 ? e(v) : k(v), h)
    for (let j of [-1, 1]) {
      quad(section(a, j, 0), section(b, j, 0), q(b, 0, 0), q(a, 0, 0), 0x605d5c, 36)
      const h = j < 0 ? -0.89 : -6.55
      quad(section(a, j, h), section(b, j, h), section(b, j, 0.09), section(a, j, 0.09), 0xae9f88, 25)
    }
    const wall = (v, d, h) => {
      const upper =
        v < -141
          ? streetY(v) + 0.7
          : v < -112
            ? 31 + (v + 141) * 0.344
            : v < -86
              ? 40.98
              : v < -15
                ? 37.63 - (v + 15) * 0.047
                : v < 61
                  ? 37.54 - 0.005 * v
                  : 37.16 - 0.031 * (v - 61)
      return p(streetU(v) + k(v) + d, Math.max(streetY(v) + 0.26, upper) + h, v)
    }
    // The last six metres turn towards the Mistral pedestrian crossing.
    if (a < 140) {
      quad(
        section(a, -1, -0.94),
        section(b, -1, -0.94),
        wall(b, -0.31, 0.13),
        wall(a, -0.31, 0.13),
        0xc7bbab,
        25,
      )
      quad(
        wall(a, -0.31, 0.13),
        wall(b, -0.31, 0.13),
        wall(b, -4.91, -0.16),
        wall(a, -4.91, -0.16),
        0xc8bfb0,
        36,
      )
      const soil = (v) => p(streetU(v) + k(v) - 4.91, g(...f.p(streetU(v) + k(v) - 4.91, v)) - 0.13, v)
      quad(wall(a, -4.91, -0.16), wall(b, -4.91, -0.16), soil(b), soil(a), stone, 25)
      beam(wall(a, -0.33, 0.09), wall(b, -0.33, 0.09), 0.126, pale)
    }
    const edge = (v, d, h) => q(v, e(v) + d, h)
    ribbon(edge, a, b, [
      [-0.61, 0],
      [-0.35, 0.72, 0xc3bcb2],
      [0.02, 0.72, 0xe0dfd3],
      [0.02, 0.012, 0xa09990],
    ])
    if (a < 140)
      ribbon(q, a, b, [
        [-3.64, 0],
        [-3.62, 0.15, stone],
        [-4.09, 0.15, pale],
      ])
    if (i % 4 < 2 && a > -96)
      ribbon(q, a, b, [
        [-0.125, 0.024],
        [0.014, 0.024, 0xe4e1d6],
      ])
    if (a > -135 && a < 140)
      ribbon(q, a, b, [
        [-3.35, 0.026],
        [-3.23, 0.026, 0xd9d7c9],
      ])
    tier(1)
    if (a > -106) parapet(edge, a, b, -0.16, i)
    if (a < -95 && i % 3 === 0) post(...q(a, -3.28, 0), 0.075, 0.79, 0xd9ae42, 6)
    tier(0)
  })
  // Tram viaduct approach and portal under the road. The TaM planimetric
  // traces (lines 1 and 2) otherwise put four tracks on the road surface.
  const t = alignment(tramU, tramY)
  sweep(-226, -103, 62, (a, b) => {
    ribbon(t, a, b, [
      [-3.62, -0.07],
      [3.62, -0.07, 0x857b71, 36],
    ])
    for (let x of [-1.67, 1.67]) {
      for (let dx of [-0.718, 0.718])
        ribbon(t, a, b, [
          [x + dx - 0.067, 0.03],
          [x + dx + 0.067, 0.03, zinc],
        ])
      beam(t(a, x, 4.39), t(b, x, 4.39), 0.023, metal, 3)
    }
  })
  f.box(-84.1, 26.22, -102, 7.38, 6.28, 0.3, 0x242429)
  f.box(-84.1, 32.31, -103.81, 7.92, 1.086, 4.09, 0xafa498, 25)
  for (let side of [-1, 1]) f.box(-84.1 + 3.697 * side, 26.22, -104.26, 0.51, 6.3, 4.92, stone, 25)
  f.box(-84.1, 33.21, -105.78, 8.04, 0.261, 0.312, pale)
  const l = alignment(loubatU, loubatY)
  sweep(-226, -59, 84, (a, b, i) => {
    ribbon(l, a, b, [
      [-2.23, -0.62],
      [2.23, -0.62, 0x847d72],
      [2.23, 0, stone],
      [-2.23, 0, 0x646160, 36],
      [-2.23, -0.62, stone],
    ])
    for (let s of [-1, 1]) {
      const q = (v, d, h) => l(v, s * (2.05 + d), h)
      ribbon(q, a, b, [
        [-0.16, 0.01],
        [-0.08, 0.31, stone],
        [0.2, 0.31, pale],
        [0.19, -0.34, stone],
      ])
      tier(1)
      if (a < -75 || s === 1) parapet(q, a, b, 0, i)
      tier(0)
    }
    if (i % 8 === 4 && a < -102) post(...l(a, 1.47, -7.83), 0.45, 7.29, 0xb6aca0)
  })
}
function comte() {
  const q = (u, v, h) => p(u, comteY(u) + h, v - 1.13)
  sweep(-93, -62, 32, (a, b, i) => {
    ribbon(q, a, b, [
      [-2.96, -0.21],
      [-2.2, -0.89, stone],
      [2.2, -0.89, 0x8b8374],
      [2.96, -0.21, stone],
      [2.96, 0, pale],
      [-2.96, 0, 0xdbd2c3, 36],
      [-2.96, -0.21, pale],
    ])
    for (let s of [-1, 1]) {
      const x = s * 2.807
      ribbon(q, a, b, [
        [x - 0.09, 0],
        [x - 0.09, 0.246, stone],
        [x + 0.09, 0.246, pale],
        [x + 0.09, 0, stone],
      ])
      for (let h of [0.31, 0.69, 1.14]) beam(q(a, x, h), q(b, x, h), 0.052, zinc)
      beam(q(a, x, 0.25), q(a, x, 1.14), 0.047, metal)
      tier(1)
      for (let j = 1; j <= 5; j++)
        beam(q(a + (j * (b - a)) / 6, x, 0.26), q(a + (j * (b - a)) / 6, x, 1.09), 0.017, zinc, 4)
      if (i % 2 === 0) beam(q(a, x, -0.41), q(a, x + s * 0.39, 0.93), 0.055, metal)
      tier(0)
    }
    if (i % 4 === 0) beam(q(a, -2.73, 0.013), q(a, 2.73, 0.013), 0.014, 0x968975)
  })
  for (let s of [-1, 1]) {
    const u = s < 0 ? -93 : -62,
      h = comteY(u)
    f.box(u + s * 1.51, 26.45, -1.13, 3.09, h - 26.47, 7.04, 0xb7a88f, 25)
    for (let v of [-1, 1]) f.box(u + s * 1.37, h - 0.21, -1.13 + v * 3.21, 2.84, 0.91, 0.49, stone)
  }
}
function northBridge() {
  // Upper link to the Corum at 39.3 m. A flight of steps returns to the
  // lower landing by the semicircular reflecting pool.
  const a = -0.123 + Math.atan2(12.4, 42.5),
    r = frame(...f.p(-94.5, -163.3), a)
  const q = (t, x, h) => r.point(t, 39.26 + 0.002 * t + h, x)
  sweep(-1.6, 42.6, 22, (a, b, i) => {
    ribbon(q, a, b, [
      [-1.54, -0.44],
      [1.54, -0.44, metal],
      [1.54, 0, stone],
      [-1.54, 0, 0xb9ad9e, 36],
      [-1.54, -0.44, stone],
    ])
    for (let s of [-1, 1]) parapet(q, a, b, s * 1.46, i)
  })
  r.box(42.17, 34.6, 0, 1.21, 4.74, 2.97, stone, 25)
  for (let i = 0; i < 24; i++) {
    const x = 42.6 + i * 0.305,
      y = 39.35 - (i + 1) * 0.1725
    r.box(x + 0.1525, 34.81, 0, 0.306, y - 34.81, 2.96, 0xd0c4b3)
    for (let s of [-1, 1]) {
      if (i % 3 === 0) r.box(x, y - 0.02, s * 1.39, 0.062, 1.03, 0.063, metal)
      beam(r.point(x, y + 1, s * 1.39), r.point(x + 0.305, y + 0.828, s * 1.39), 0.049, zinc)
    }
  }
}
export function cutting(person) {
  pond()
  publicWalk(person)
  boulevard()
  bastion()
  rails()
  traffic()
  comte()
  northBridge()
}

// The eastern cut widens between the entrance terrace and the two bastions.
// Plantings inferred from the centres of crowns, excluding the bridge decks.
export const bastionTrees = [
  ...Array.from({ length: 34 }, (_, i) => [
    -57 + 3.3 * sin(i * 7.2),
    -201 + i * 11.22,
    10.5 + 3.6 * sin(i * 1.42),
  ]).filter(([u, v]) => Math.abs(v + 153) > 8 && Math.abs(v) > 18 && u < -39 - (v - 52) * 0.254),
  ...Array.from({ length: 9 }, (_, i) => [-45 + i * 3.87, -32 + 4.14 * sin(i), 10.1 + 2.89 * cos(i * 17)]),
  ...Array.from({ length: 8 }, (_, i) => [-43 + i * 4.08, 29 + 4.76 * cos(i), 11.2 + 3.92 * sin(i * 2.2)]),
  ...Array.from({ length: 9 }, (_, i) => [-42 + i * 0.35, -108 + i * 6.36, 8.2 + 2.88 * cos(i * 1.51)]),
  ...Array.from({ length: 8 }, (_, i) => [-29 + i * 5.5, -106.5, 6.82 + 0.94 * sin(i * 3)]),
  ...Array.from({ length: 7 }, (_, i) => [-31 + i * 8.15, -175 - 3.7 * cos(i), 9.7 + 3.12 * cos(i * 3)]),
].map(([u, v, h]) => [...f.p(u, v), h])

function pond() {
  const water = JSON.parse(fs.readFileSync('.cache/surface_hydrographique.json')).features
  for (let { geometry: r } of water) {
    if (r.type !== 'MultiPolygon') continue
    for (let [ring] of r.coordinates) {
      const [u, v] = campus(...local(ring[0]))
      const north = u > -45 && u < -29 && v < -133 && v > -170
      if (!north && !(u > -170 && u < -124 && v > 19 && v < 81)) continue
      const h = north ? 35.54 : 35.63
      const path = ring.slice(0, -1).map((point) => {
        const [x, z] = local(point)
        if (north) {
          // Set the coping back from the footpath around the historic arc.
          const [u, v] = campus(x, z)
          return f.point(-35.86 + 0.963 * (u + 35.86), h, -151.81 + 0.963 * (v + 151.81))
        }
        return [x, h, z]
      })
      polygon([path], ([x, , z]) => [x, z], north ? 0x648d97 : 0x477265, 7)
      for (let [i, a] of path.entries()) {
        const b = path[(i + 1) % path.length],
          q = ([x, y, z], d) => [x, y + d, z]
        quad(q(a, -1.47), q(b, -1.47), q(b, 0.094), q(a, 0.094), 0xae9d7d, 25)
        beam(q(a, 0.083), q(b, 0.083), north ? 0.214 : 0.149, stone, 7)
        if (!north) {
          const edge = (t, d) => [a[0] + (b[0] - a[0]) * t, h + 0.19 + d, a[2] + (b[2] - a[2]) * t]
          const n = Math.ceil(Math.hypot(b[0] - a[0], b[2] - a[2]) / 1.67)
          for (let j = 0; j < n; j++) beam(edge(j / n, 0), edge(j / n, 0.724), 0.033, metal)
          for (let d of [0.23, 0.69]) beam(edge(0, d), edge(1, d), 0.033, metal)
        }
      }
    }
  }
  for (let [u, v, r] of [
    [-151, 41, 2.04],
    [-161, 58, 0.81],
  ]) {
    post(...p(u, 35.23, v), r, 0.63, 0x95886b, 13, r * 0.91)
    for (let j = 0; j < 32; j++) {
      let t = j * 2.4,
        k = Math.sqrt(j / 32) * r * 0.71
      const x = u + k * cos(t),
        z = v + k * sin(t)
      for (let i = 0; i < 4; i++)
        beam(
          p(x, 35.8, z),
          p(x + 0.29 * sin(i * 1.5), 36.23 + 0.59 * cos(i + j) ** 2, z + 0.25 * cos(i * 1.5)),
          0.063,
          i % 2 ? 0x91a151 : 0x637737,
          4,
        )
    }
  }
}
function bastion() {
  // Dress the sharp point supporting the circular wing with a battered
  // limestone base. Preserve the occupied upper floors above the cordon.
  let line = [
    [-37.98, 51.8],
    [-62.78, 149.62],
    [33.14, 123.49],
    [102.6, 109.27],
  ]
  for (let i = 1; i < line.length; i++) {
    const [x, z] = line[i - 1],
      [u, v] = line[i],
      l = Math.hypot(u - x, v - z)
    const r = frame(...f.p(x, z), -0.123 + Math.atan2(v - z, u - x))
    r.box(l / 2, 26.01, 0.078, l, 8.91, 0.377, 0xaca082, 25)
    r.box(l / 2, 34.61, 0.196, l, 0.37, 0.573, 0xdecdb0)
    r.box(l / 2, 34.53, 0.178, l, 0.085, 0.513, 0x917a63)
    const q = (t, h, d) => r.point(t, h, d)
    quad(q(0, 25.83, 1.13), q(l, 25.83, 1.13), q(l, 34.54, 0.311), q(0, 34.54, 0.311), 0x988a6d, 25)
    for (let j = 1; j < l; j += 4.8) r.box(j, 33.46, 0.482, 0.147, 0.32, 0.154, charcoal)
  }
  for (let s of [-1, 1]) {
    const r = frame(...f.p(-49.6, 10.68 * s), -0.123 + s * 0.048)
    r.box(20, 30.48, 0, 40.3, 5.44, 0.38, 0xae9876, 25)
    for (let j = 0; j < 20; j++) {
      const u = j * 2,
        h = entryY(u - 49.6)
      r.box(u + 1, h - 1.09, 0, 2.02, 1.075, 0.44, 0xbdae91, 25)
      r.box(u + 1, h - 0.12, 0, 2.024, 0.17, 0.55, stone)
      for (let k of [0.09, 0.57, 0.93])
        beam(r.point(u, h + k, 0), r.point(u + 2, h + k - 0.028, 0), 0.036, metal)
      post(...r.point(u, h, 0), 0.046, 0.98, metal, 6)
    }
  }
  // Gate connecting the northern footbridge and the Corum's upper foyer.
  const r = frame(...f.p(-94.57, -163.37), -0.123 - 1.435)
  r.box(0, 39.18, 0.078, 4.73, 3.14, 0.82, 0x533c37)
  for (let j of [-1, 1]) {
    r.box(j * 0.87, 39.33, 0.533, 1.67, 2.69, 0.09, 0x475b5e, 9)
    r.box(j * 1.97, 39.22, 0.467, 0.33, 3.24, 0.33, 0xca9286)
    r.box(j * 0.18, 40.19, 0.628, 0.064, 0.67, 0.058, zinc)
  }
  r.box(0, 42.11, 0.871, 5.08, 0.161, 2.75, metal)
  r.box(0, 39.19, 0.77, 3.95, 0.096, 2.56, stone)
}
function boulevard() {
  // Boulevard d'Antigone passes over the railway and over the bend of the
  // avenue des États du Languedoc. Both lower alignments remain continuous.
  const q = (u, v, h) => p(u, spanY(u) + h, spanV(u) + v)
  sweep(-102, 38, 70, (a, b, i) => {
    const curb = a >= -94 && a < -78 ? 0 : 0.13
    ribbon(q, a, b, [
      [-6.69, -0.891],
      [7.67, -0.891, 0x807b73],
      [7.67, 0.13, stone],
      [3.53, 0.13, 0xd5c9b6, 36],
      [3.53, 0, stone],
      [-3.6, 0, 0x5d5e60, 36],
      [-3.6, curb, pale],
      [-6.69, curb, curb ? 0xd5c9b6 : 0x5d5e60, 36],
      [-6.69, -0.891, stone],
    ])
    if (i % 3)
      ribbon(q, a, b, [
        [-0.064, 0.019],
        [0.064, 0.019, 0xf9f5df],
      ])
    if (a > -79) parapet(q, a, b, -6.48, i)
    if (a < -45) parapet(q, a, b, 7.48, i)
    if (i % 10 === 1) {
      const foot = q(a, 5, 0.09)
      post(...foot, 0.097, 5.47, metal, 8)
      beam(q(a, 5, 5.48), q(a, 3.92, 5.66), 0.065, metal)
      f.box(a, spanY(a) + 5.55, spanV(a) + 3.91, 0.36, 0.157, 0.636, 0xffefc1, 24)
    }
  })
  // Flared junction, keeping the two vehicle lanes and their kerbs at
  // road height where the abutment stands over the railway.
  for (let x of [-89, -85, -81]) {
    const pt = (t, v) => p(t, 34.97 + ((spanY(t) - 34.97) * (v - 145)) / (spanV(t) - 145) + 0.028, v)
    quad(
      pt(x - 2, 145),
      pt(x + 2, 145),
      pt(x + 2, spanV(x + 2) - 0.15),
      pt(x - 2, spanV(x - 2) - 0.15),
      0x5d5e60,
      36,
    )
  }
  f.box(-78.41, 26.11, 148.21, 0.371, 8.53, 5.22, stone, 25)
  for (let u of [-60, -37, -16, 6, 27]) f.box(u, 25.8, spanV(u), 1.15, spanY(u) - 26.61, 8.8, 0xb0a695, 25)
}
function publicWalk(person) {
  for (let u of [-177, -161, -137, -117, -99])
    for (let s of [-1, 1]) {
      const v = -1.21 + s * 4.61,
        y = g(...f.p(u, v))
      post(...p(u, y - 0.28, v), 0.083, 4.62, metal, 8, 0.057)
      lathe(
        ...p(u, y + 4.29, v),
        [
          [0.114, 0],
          [0.271, 0.324, 0xffedbf, 24],
          [0.311, 0.386],
          [0.01, 0.521],
        ],
        metal,
        8,
      )
      if (u < -110) {
        const h = g(...f.p(u - 3, v))
        for (let offset of [-0.86, 0.86]) f.box(u - 3 + offset, h - 0.17, v, 0.14, 0.65, 0.46, metal)
        for (let j = -2; j <= 2; j++) f.box(u - 3, h + 0.455, v + j * 0.103, 2.192, 0.062, 0.094, 0x967452)
        for (let j = 0; j < 3; j++)
          f.box(u - 3, h + 0.69 + j * 0.116, v + s * 0.28, 2.19, 0.102, 0.067, 0x916345)
      }
    }
  for (let i = 0; i < 46; i++) {
    const u = -178 + i * 3.77,
      v = -1.1 + sin(i * 6.4) * 1.24 + 0.75 * cos(1.612 * i)
    const pos = f.p(u, v)
    person(...pos, u >= -93 && u <= -62 ? comteY(u) : g(...pos), true)
    if (i % 4 === 0)
      person(...f.p(u + 0.41, v + 0.79), u >= -93 && u <= -62 ? comteY(u + 0.41) : g(...pos), true)
  }
  for (let j = 0; j < 26; j++) {
    const pos =
      j < 11
        ? f.p(139.2 + 1.271 * sin(j * 1.84), -50 + j * 5.38)
        : j < 18
          ? f.p(24.13 + 1.893 * sin(j * 1.52), -72 - (j - 11) * 6.27)
          : f.p(38.402 + (j - 18) * 10.611, -70.697 + 0.788 * sin(j * 5.1))
    person(...pos, g(...pos), true)
  }
  for (let i = 0; i < 29; i++) person(...f.p(18 + 3.68 * i, 3.6 * sin(i * 7.329)), undefined, true)
}
