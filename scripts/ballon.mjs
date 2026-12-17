import { g, beam, frame, post, quad, tri, tier, polygon, lathe } from './mesh.mjs'
import { ballon, crossing, lane, impasse, lower, service, section } from './ballon-levels.mjs'
import { axis } from './milhau.mjs'

const asphalt = 0x69686a,
  joint = 0x47484a,
  walk = 0xc2b6a4,
  kerb = 0xd5cbbb,
  steel = 0x4a5356,
  white = 0xeee8db
const raise = ([x, y, z], h) => [x, y + h, z]
const level = ([x, , z], y) => [x, y, z]
function strip(a, b, c, d, col, material = 86) {
  const tex = ([x, , z]) => [(x - 308) * 0.32, (z + 143) * 0.32]
  tri(a, b, c, col, material, tex(a), tex(b), tex(c))
  tri(a, c, d, col, material, tex(a), tex(c), tex(d))
}
function paving(points, col = walk, m = 87) {
  polygon(
    [points],
    ([x, , z]) => [x, z],
    col,
    m,
    ([x, , z]) => [(x - 308) * 0.32, (z + 143) * 0.32],
  )
}
function wall(a, b, y, col = 0xa89e8e) {
  quad(a, b, level(b, y), level(a, y), col, 25)
}
function rail(a, b, n = 1) {
  for (let h of [0.31, 0.66, 1.07]) beam(raise(a, h), raise(b, h), h > 1 ? 0.047 : 0.025, steel)
  for (let j = 0; j < n; j++) {
    const foot = a.map((v, i) => v + ((b[i] - v) * j) / n)
    post(...raise(foot, -0.06), 0.046, 1.16, steel, 6)
  }
}
const outer = (a, s) => section(a, s * (s < 0 ? a[3] : a[4]), 0.094)
const band = (a, b, d, e, h, col) =>
  strip(section(a, d, h), section(b, d, h), section(b, e, h), section(a, e, h), col)
function road(path, half, colour) {
  const main = path === ballon,
    alley = path === impasse
  for (let j = 1; j < path.length; j++) {
    const a = path[j - 1],
      b = path[j],
      k = a[7]
    const lip = (p, s) => section(p, s * half, -0.036)
    const edge = (p, s) =>
      alley && p === path[0] ? section(crossing(s < 0 ? 5 : 6), -lane, -0.036) : lip(p, s)
    const crown = (p) => section(p, 0)
    for (let s of [-1, 1]) {
      const A = edge(a, s),
        B = edge(b, s)
      if (alley && j === 1) {
        const opening = ballon.filter((p) => p[7] >= 5 && p[7] <= 6)
        const side = s < 0 ? opening.slice(0, 4) : opening.slice(3)
        paving(
          [...side.map((p) => section(p, -lane, -0.036)), ...(s < 0 ? [crown(b), B] : [B, crown(b)])],
          colour,
          86,
        )
      } else strip(crown(a), crown(b), B, A, colour)
      if (main && s < 0 && k >= 5 && k < 6) continue
      if (turns.some((t) => t.axis === path && s === t.s && j > t.first && j <= t.last)) continue
      const C = outer(a, s),
        D = outer(b, s)
      const h = (p) =>
        main && p[7] >= 11 && p[7] <= 13 ? Math.min(0.13, 0.026 + Math.abs(p[0] - 332) * 0.05) : 0.13
      const E = raise(A, h(a)),
        F = raise(B, h(b))
      const inner = (p, q) => section(p, s * (half + 0.2), q[1] - p[2])
      const L = inner(a, E),
        R = inner(b, F)
      quad(A, B, F, E, kerb)
      strip(E, F, R, L, kerb)
      strip(L, R, D, C, alley ? 0xb5aca1 : walk, 87)
      if (!alley || k > 1) band(a, b, s * (half - 0.02), s * (half - 0.166), -0.018, 0x948f88)
      if (j % 11 === 2) {
        const v = s * (half - 0.26)
        band(a, b, v - 0.12, v + 0.12, -0.009, joint)
        tier(1)
        for (let t = -2; t <= 2; t++) band(a, b, v + t * 0.049, v + t * 0.049 + 0.021, 0.003, 0x878681)
        tier(0)
      }
      const bridge = main && k >= 12 && k < 20
      if (bridge) {
        quad(C, D, raise(D, -0.79), raise(C, -0.79), 0xaba190, 25)
        if ((s < 0 && k >= 13) || (s > 0 && k >= 16)) rail(C, D)
      } else if (!main || k < 11 || k >= 20) wall(C, D, 24.7)
    }
    if (main && k >= 12 && k < 20) {
      quad(
        ...[-1, 1].map((s) => raise(outer(a, s), -0.79)),
        ...[1, -1].map((s) => raise(outer(b, s), -0.79)),
        0x756e65,
      )
      for (let d of [-2.54, 0, 2.54]) beam(section(a, d, -0.77), section(b, d, -0.77), 0.18, 0x8c847a, 6)
    }
    if (main && k >= 14 && k < 23) {
      for (let s of [-1, 1]) band(a, b, s * 1.83, s * 1.91, -0.006, white)
    }
  }
}
function furniture(person) {
  // Parallel white bars over the crown at the entrance to the Triangle.
  const a = crossing(12)
  for (let i = -3; i <= 3; i++) {
    const p = (t, d) => {
      const [x, y, z] = section(a, d, 0.022 - 0.0166 * Math.abs(d))
      return [x + a[5] * t, y + 0.019 * t, z + a[6] * t]
    }
    for (let d of [-1, 1])
      quad(
        p(-1.12, i * 0.57),
        p(1.12, i * 0.57),
        p(1.12, i * 0.57 + 0.22 * d),
        p(-1.12, i * 0.57 + 0.22 * d),
        white,
      )
  }
  for (let i of [2, 4, 7, 9, 11, 14, 17, 20, 22]) {
    let a = crossing(i),
      s = i >= 14 ? 1 : -1
    const p = (d, h) => section(a, s * (2.8 + d), h)
    post(...p(0, 0.04), 0.096, 4.68, steel, 7, 0.059)
    post(...p(0, 0.05), 0.144, 0.52, steel)
    beam(p(0, 4.5), p(-0.85, 4.94), 0.058, steel, 6)
    const f = frame(a[0], a[1], Math.atan2(a[6], a[5]))
    f.box(0, a[2] + 4.86, s * 1.74, 0.35, 0.12, 0.77, steel)
    f.box(0, a[2] + 4.83, s * 1.74, 0.298, 0.043, 0.61, 0xffecc2, 24)
  }
  for (let i of [3, 6, 8, 12, 15, 19, 21]) {
    const a = crossing(i),
      [x, h, z] = section(a, i === 12 ? 3.62 : -3.25, 0.094)
    person(x, z, h, true)
  }
  for (let i of [3, 8, 10, 14, 18, 21]) {
    const [x, y, z] = section(crossing(i), 0.79)
    post(x, y + 0.002, z, 0.357, 0.02, 0x444442, 18)
    post(x, y + 0.022, z, 0.303, 0.011, 0x77726b, 18)
  }
  for (let i of [3, 8, 16, 21]) {
    const a = crossing(i),
      j = ballon.indexOf(a)
    const arrow = (u, v) => {
      const neighbour = ballon[j + Math.sign(u)]
      const t = Math.abs(u)
      return section(
        a.map((val, k) => val + (neighbour[k] - val) * t),
        v,
        0.024 - 0.016 * Math.abs(v),
      )
    }
    for (const d of [-1, 1]) {
      quad(arrow(-0.52, 0), arrow(1, 0), arrow(1, 0.081 * d), arrow(-0.52, 0.081 * d), white)
      tri(arrow(-1, 0), arrow(-0.34, 0), arrow(-0.34, d * 0.42), white)
    }
  }
}
// The quay runs against the sawtooth facade. Its outer kerb is also
// the foot of the wall that carries the rising Rue du Jeu de Ballon.
function quay() {
  const west = ballon.filter((a) => a[7] <= 9)
  const quayEdge = (a, d, h = 0) => {
    const [x, , z] = outer(a, 1)
    const drop = Math.min(1, Math.max(0, (x - 233) / 12))
    const y =
      a[2] -
      0.04 -
      drop * (0.88 + Math.min(1.2, Math.max(0, (x - 272) * 0.055))) * Math.min(1, Math.max(0, (309 - x) / 15))
    return [x, y + h, z + d * Math.min(1, 0.32 + Math.max(0, x - 233) / 12)]
  }
  for (let j = 1; j < west.length; j++) {
    const a = west[j - 1],
      b = west[j],
      A = outer(a, 1),
      B = outer(b, 1)
    const q = (x, d, h) => quayEdge(x, d, h)
    strip(q(a, 0), q(b, 0), q(b, 3.63), q(a, 3.63), 0x535356)
    strip(q(a, 3.63), q(b, 3.63), q(b, 3.8, 0.1), q(a, 3.8, 0.1), kerb)
    strip(q(a, 3.8, 0.1), q(b, 3.8, 0.1), q(b, 8.3, 0.1), q(a, 8.3, 0.1), 0xafa594, 87)
    if (a[7] >= 2 && a[7] < 8) {
      rail(A, B)
      beam(A, B, 0.103, kerb)
    }
  }
  // The first landing meets the three flights down from Mistral.
  const f = frame(212, -134, -0.52)
  paving([
    f.point(5.79, 28.548, 20.18),
    f.point(9.21, 28.548, 20.18),
    outer(west[1], -1),
    outer(west[0], -1),
    section(west[0], -lane, -0.036),
    [226.72, 28.41, -120.56],
  ])
  const last = west.at(-1),
    foot = quayEdge(last, 3.63)
  paving(
    [
      quayEdge(last, 0),
      foot,
      [315.3, 32.06, -97.1],
      [319, 32.3, -99.12],
      outer(crossing(10), 1),
      outer(last, 1),
    ],
    0x666465,
    86,
  )
}
// Tie the paved forecourt and the planted verge into the Pagezy stair,
// using the same edge vertices as the final landing in milhau.mjs.
function square() {
  const bank = ballon.filter((a) => a[7] >= 9 && a[7] <= 16).map((a) => outer(a, 1))
  const rim = [
    [-33, -36.61],
    [-25.4, -32.92],
    [-12.18, -32.92],
    [-9.22, -34.22],
  ].map(([u, v]) => axis.point(u, 32.8, v))
  const landing = [
    ...bank,
    [355, 32.91, -109.15],
    [363.12, 32.83, -100.41],
    rim[3],
    rim[2],
    rim[1],
    rim[0],
    axis.point(-34.1, 32.8, -24),
    [321, 32.63, -90.1],
    [312, 32, -98.62],
  ]
  paving(landing, 0xd2c4ad)
  for (let i = bank.length; i <= bank.length + 2; i++) {
    wall(landing[i - 1], landing[i], 32.03)
    rail(landing[i - 1], landing[i], 7)
  }
  for (let i of [0, 1]) wall(outer(crossing(i ? 20 : 12), -1), outer(crossing(i ? 20 : 12), 1), 24.7)
  for (let [x, z] of [
    [355, -102.3],
    [360.4, -95.3],
    [355.5, -92.8],
  ]) {
    lathe(
      x,
      32.65,
      z,
      [
        [1.94, 0],
        [1.94, 0.44],
        [1.79, 0.44],
        [1.79, 0.32],
        [0, 0.32, 0x544533],
      ],
      kerb,
      28,
    )
  }
  for (let i = 0; i < 6; i++) post(327.5 + 1.43 * i, 32.67, -100.54, 0.085, 0.99, steel, 8)
  for (let i = 0; i < 3; i++) {
    const f = frame(341 + i * 4.2, -97.46 + i * 0.81, 0.193)
    for (let u of [-1, 1]) f.box(u, 32.67, 0, 0.14, 0.61, 0.62, steel)
    for (let j = -2; j <= 2; j++) f.box(0, 33.27, j * 0.119, 2.38, 0.072, 0.093, 0x896444)
  }
}
export function ballonStreets(person) {
  tier(0)
  road(ballon, lane, asphalt)
  road(impasse, 2.02, 0x87827c)
  road(lower, 2.28, 0x57595b)
  road(service, 1.98, 0x656463)
  quay()
  portal()
  for (const t of turns) tieIn(t)
  lowCourt()
  retaining()
  blendEnd()
  square()
  gardens()
  furniture(person)
}

// Low garden in the angle of the two ramps. Clip to the outer edges of
// the two footways rather than draping triangles on the sloping road.
function gardens() {
  const rim = (path, start, end, s) =>
    path.filter((a) => a[7] >= start && a[7] <= end).map((a) => outer(a, s))
  const west = rim(impasse, 0, 4, -1)
  const street = rim(ballon, 6, 8, -1)
  const hedge = rim(impasse, 0, 5, 1)
  const yard = [
    [295.94, 28.78, -114.62],
    [291.6, 28.78, -141.09],
  ]
  const fence = [...street.slice(0, -1), ...yard, ...hedge.reverse()]
  const low = fence.map((p) => level(p, 28.76))
  paving(low, 0x7b8053, 86)
  for (let j = 0; j < fence.length; j++) {
    const k = (j + 1) % low.length
    wall(low[j], low[k], 27.42)
    if (j < street.length - 1 || (j >= street.length + 1 && fence[j][1] > 29.19)) rail(fence[j], fence[k])
  }
  paving(
    [
      ...west,
      [278, 29.45, -144.6],
      [269.16, 29.31, -139.55],
      [260.54, 29.13, -151.05],
      [259.5, 28.86, -149.02],
      [272, 28.86, -131.34],
      outer(crossing(5), -1),
    ],
    0xb8ab99,
  )
  const back = rim(impasse, 4, 10, -1)
  const far = [
    [314.74, 32.42, -154.2],
    [313.84, 32.38, -165.2],
    [306.93, 32.36, -163.14],
    [303, 32.27, -156.65],
    [288.83, 30.32, -149.22],
    [278.0, 29.47, -143.72],
  ]
  paving([...back, ...far], 0xb6aa99)
  for (let j = 1; j < far.length; j++) wall(far[j - 1], far[j], 27.44)
  // Planted strip beside the secondary road. It tapers to a point at
  // the fork, with stone retaining faces on either side of the rails.
  const banks = [rim(ballon, 24, 26, 1), rim(service, 0, 1.6, 1)]
  const edge = banks.flat(),
    base = edge.map((a) => level(a, 25.58))
  paving(base, 0x74794d, 86)
  for (let i = 1; i < base.length; i++) wall(base[i - 1], base[i], 24.9)
  const green = rim(ballon, 18, 20, -1)
  const out = green.concat([
    [357.3, 30.47, -147],
    [352.9, 28.6, -145.1],
    [353.2, 27.96, -134],
    [356.26, 27.3, -129.18],
  ])
  paving(
    out.map((p) => level(p, 31.63)),
    0x76804f,
    86,
  )
  for (let i = green.length - 1; i < out.length; i++)
    wall(level(out[i], 31.63), level(out[(i + 1) % out.length], 31.63), 27.11)
}
export const ballonTrees = [
  [284.2, -129.15, 15.23],
  [288.32, -122.39, 11.82],
  [282.1, -121.25, 10.9],
  [344.01, -138.71, 12.92],
  [341.52, -168.04, 14.09],
]

// Drop the two secondary kerbs at the junctions and use the actual chain
// of road-edge vertices as the opposite side of each flared connection.
function turn(axis, s, half, from, to, end) {
  const at = (value) => axis.findIndex((q) => q[7] >= value)
  return { axis, s, half, first: at(from), last: at(to), end }
}
const turns = [
  turn(ballon, 1, lane, 27.45, 27.99, service[0]),
  turn(lower, -1, 2.28, 9.84, 10.98, service.at(-1)),
]
function tieIn({ axis, s, half, first, last, end }) {
  const side = (p, h) => section(p, half * s, h)
  const mouth = axis.slice(first, last + 1).map((a) => side(a, -0.036))
  const centre = section(end, 0)
  // The secondary alignment points south. Positive offsets are west.
  const ends = [section(end, 1.98, -0.036), centre, section(end, -1.98, -0.036)]
  const middle = mouth[Math.floor(mouth.length / 2)].map((n, i) => (n + centre[i]) * 0.5)
  const ring = [...mouth, ...ends.reverse(), mouth[0]]
  for (let i = 1; i < ring.length; i++) strip(middle, ring[i - 1], ring[i], middle, asphalt)
  for (let [a, d] of [
    [axis[first], 1],
    [axis[last], -1],
  ]) {
    const A = side(a, -0.036),
      B = section(end, d * 1.98, -0.036),
      C = raise(B, 0.13),
      D = raise(A, 0.13)
    quad(A, B, C, D, kerb)
    strip(D, C, outer(end, d), outer(a, s), walk, 87)
    wall(outer(end, d), outer(a, s), 24.79)
    beam(D, C, 0.049, kerb)
  }
}
function portal() {
  // One can see beneath the lower terrace from the bend in the street.
  // Keep the ceiling behind the landing edge, with progressively darker
  // linings towards the covered part of the quay.
  const a = ballon[0]
  const at = (j, d, h = 0) => {
    if (!j) return section(a, d, h - (Math.abs(d) * 0.036) / lane)
    return [a[0] - j * 1.76 + 0.48 * d, 28.31 + h - 0.067 * j, -117 + j * 0.951 + 0.88 * d]
  }
  for (let j = 1; j <= 7; j++) {
    const col = [0, 0x888480, 0x736d64, 0x5c5752, 0x494746, 0x333231, 0x232324, 0x171717][j]
    for (let s of [-1, 1]) {
      const d = s * lane
      strip(at(j - 1, 0), at(j, 0), at(j, d), at(j - 1, d), j < 3 ? asphalt : col)
      const q = (k, h) => at(k, d + s * 0.12, h)
      quad(at(j - 1, d), at(j, d), q(j, 0.108), q(j - 1, 0.108), kerb)
      quad(q(j - 1, 0.108), q(j, 0.108), q(j, 3.58), q(j - 1, 3.58), col, 25)
      for (let h of [0.38, 2.74]) beam(q(j - 1, h), q(j, h), 0.057, j <= 4 ? kerb : steel)
    }
    quad(at(j - 1, -2.4, 3.58), at(j - 1, 2.4, 3.58), at(j, 2.4, 3.58), at(j, -2.4, 3.58), col)
    if (j < 6 && j % 2) beam(at(j, -0.86, 3.52), at(j, 0.86, 3.52), 0.057, 0xffe4ae)
  }
  quad(at(7, -2.4, 0), at(7, 2.4, 0), at(7, 2.4, 3.58), at(7, -2.4, 3.58), 0x111313)
  const f = frame(a[0], a[1], Math.atan2(a[6], a[5]))
  f.box(0.03, 31.79, 0, 0.47, 0.47, 5.42, 0xb9ad9b)
  f.box(-2.3, 31.96, 0, 4.64, 0.2, 5.52, 0xb9ad9b)
  for (let i = -8; i <= 8; i++) f.box(0.271, 31.82, i * 0.28, 0.033, 0.16, 0.18, i % 2 ? 0x363737 : 0xe2c27a)
  for (let s of [-1, 1]) f.box(0, 27.85, s * 2.49, 0.59, 4.27, 0.39, stoneColour)
  // Service shutters set into the otherwise featureless flank of Sauramps.
  for (let [x, z, w] of [
    [238.42, -114.36, 5.46],
    [249.51, -109.76, 13.39],
  ]) {
    const f = frame(x, z, 0.193 + Math.PI)
    f.box(0, 27.1, 0.015, w, 8.9, 0.14, 0xb9ae9b, 250)
    f.box(0, 32.12, 0.24, w, 0.33, 0.6, 0x989386)
    f.box(0, 35.41, 0.14, w, 0.18, 0.34, kerb)
    const n = Math.round(w / 3)
    for (let i = 0; i < n; i++) {
      const u = w * ((i + 0.5) / n - 0.5),
        pitch = w / n
      f.box(u, 27.4, 0.1, pitch - 0.37, 3.86, 0.16, 0x484847)
      for (let j = 0; j < 16; j++) f.box(u, 27.77 + j * 0.211, 0.19, pitch - 0.54, 0.189, 0.047, 0x727371)
      f.box(u, 31.3, 0.179, pitch - 0.44, 0.61, 0.096, steel)
      f.box(u, 32.98, 0.167, pitch - 0.47, 1.92, 0.074, 0x3e484f)
      for (let j = 0; j < 12; j++) f.box(u, 33.04 + j * 0.15, 0.214, pitch - 0.42, 0.077, 0.114, 0x867f71)
    }
  }
}
const stoneColour = 0xb3a798
function lowCourt() {
  // The Pagézy slab hides a second street. Carry the concrete support
  // walls down to that street, retaining a clear opening over its lanes.
  const edge = [
    axis.point(-33, 32.03, -36.61),
    axis.point(-25.4, 32.03, -32.92),
    axis.point(-12.18, 32.03, -32.92),
  ]
  const walkout = [
    axis.point(-9.22, 32.8, -34.22),
    [382, 32.8, -86],
    [391.82, 32.61, -85.52],
    [390.58, 32.61, -79.31],
    [382, 32.8, -82],
  ]
  paving(walkout.slice(1), 0xb9b09e)
  wall(walkout[1], walkout[2], 25.18)
  rail(walkout[1], walkout[2], 7)
  for (let i = 1; i <= 2; i++) wall(edge[i - 1], edge[i], 25.18)

  const approach = lower.filter((a) => a[7] >= 11).map((a) => outer(a, -1))
  const east = service.map((a) => outer(a, -1))
  const pavement = [
    ...east,
    ...approach,
    [392, 25.42, -81.4],
    [395, 25.52, -108],
    [400, 25.62, -149],
    [407, 25.95, -182],
  ]
  paving(pavement, 0xa49888, 86)
  const turf = [
    ...east.slice(16, -3),
    [380.9, 25.64, -112.49],
    [388.4, 25.84, -126],
    [396.3, 25.97, -163],
    [389.81, 26.01, -175.83],
  ]
  paving(
    turf.map((a) => raise(a, 0.13)),
    0x778053,
    86,
  )
  for (let i = 0; i < turf.length; i++)
    wall(raise(turf[i], 0.13), raise(turf[(i + 1) % turf.length], 0.13), 24.88)
  for (let i = 0; i < 7; i++) {
    const f = frame(383.25 + i * 1.12, -119.76 - i * 6.19, 0.186)
    f.box(0, 25.54, 0, 1.88, 0.53, 5.33, 0x687240)
    for (let k = 0; k < 5; k++)
      post(
        ...f.point(0.49 * Math.cos(k + i), 26, -2.2 + k * 1.04),
        0.67,
        0.49 + 0.19 * Math.sin(i + k),
        k % 2 ? 0x536535 : 0x768248,
        7,
        0.32,
      )
  }
}
function retaining() {
  const edge = lower.filter((a) => a[7] >= 8 && a[7] <= 12).map((a) => outer(a, 1))
  // Continuous stone apron between the underside of the tower square
  // and the lower walk. Its north end runs beneath the curved span.
  const bank = [
    ...edge,
    [367.6, 25.19, -87.73],
    [350.11, 25.35, -91.56],
    [345.4, 26.21, -106.02],
    [346.8, 26.6, -116.1],
  ]
  paving(bank, 0xaca091, 86)
  for (let i = 0; i < bank.length; i++) wall(bank[i], bank[(i + 1) % bank.length], 24.74)
  const gore = lower.filter((a) => a[7] >= 8.68 && a[7] < 9.84).map((a) => outer(a, -1))
  paving([...gore, outer(service.at(-1), 1), outer(service.at(-6), 1), [364.9, 25.67, -127.8]], 0x958b79, 86)
  const slope = ballon.filter((a) => a[7] >= 18.5 && a[7] <= 24).map((a) => outer(a, 1))
  const foot = slope.map((p) => level(p, 25.55))
  const bottom = service.filter((a) => a[7] >= 1.6).map((a) => outer(a, 1))
  paving([...foot, ...bottom], 0x7b845a, 86)
  for (let j = 1; j < slope.length; j++) {
    const a = slope[j - 1],
      b = slope[j]
    wall(a, b, 25.16, 0xada191)
    if (j % 3 === 0) beam(level(a, 25.34), a, 0.142, 0xbeb097, 5)
    if (a[2] < -136 && a[2] > -172) rail(a, b)
    beam(a, b, 0.103, kerb)
  }
  const railEnd = frame(341.15, -113.3, -0.14)
  for (let s of [-1, 1]) railEnd.box(5.94 * s, 26.13, 3.9, 0.49, 6.05, 9.68, 0xad9c83, 25)
  railEnd.box(0, 26.27, 8.63, 11.86, 5.96, 0.42, 0x202127)
  railEnd.box(0, 31.94, 5.36, 11.89, 0.28, 6.46, 0x988d7a)
  // A dark recess behind the bridge fascia, with a masonry sill and
  // vertical pilasters beneath the triangular landing.
  const landing = [
    [347.02, -108.31],
    [355, -109.15],
    [363.12, -100.41],
    [361.04, -90.65],
    [367.65, -88.77],
  ]
  for (let i = 1; i < landing.length; i++) {
    const [x, z] = landing[i - 1],
      [u, v] = landing[i]
    const w = Math.hypot(u - x, v - z),
      f = frame((x + u) / 2, (z + v) / 2, Math.atan2(v - z, u - x))
    f.box(0, 25.23, 0, w + 0.14, 6.91, 0.32, 0xb6aa94, 250)
    for (let y of [26.27, 31.71]) f.box(0, y, 0, w + 0.28, 0.21, 0.48, stoneColour)
    for (let t of [-0.46, 0, 0.46]) f.box(w * t, 25.31, 0, 0.33, 6.83, 0.59, 0xc2b4a2)
  }
}
// Keep the road open as it leaves the modelled area. Sample the same
// diagonal as PlaneGeometry and collapse the kerbs into the existing grade.
function blendEnd() {
  const soil = (x, z) => {
    const a = 2 * Math.floor(x / 2),
      b = 2 * Math.floor(z / 2),
      u = (x - a) / 2,
      v = (z - b) / 2
    return u + v <= 1
      ? g(a, b) * (1 - u - v) + g(a + 2, b) * u + g(a, b + 2) * v
      : g(a + 2, b + 2) * (u + v - 1) + g(a, b + 2) * (1 - u) + g(a + 2, b) * (1 - v)
  }
  for (const [a, sign, half] of [
    [ballon.at(-1), 1, lane],
    [lower[0], -1, 2.28],
  ]) {
    const q = (d, h, i) => {
      const [x, y, z] = section(a, d, h)
      const u = x + sign * a[5] * i,
        v = z + sign * a[6] * i
      return [u, Math.max(y + ((soil(u, v) - y) * i) / 9, soil(u, v) + 0.031), v]
    }
    for (let i = 0; i < 9; i++)
      for (let s of [-1, 1]) {
        const d = s * half,
          edge = s * (s < 0 ? a[3] : a[4])
        const p = (d, h = 0) => q(d, h, i),
          r = (d, h = 0) => q(d, h, i + 1)
        strip(p(0), r(0), r(d, -0.036), p(d, -0.036), asphalt)
        quad(p(d, -0.036), r(d, -0.036), r(d, 0.094), p(d, 0.094), kerb)
        strip(p(d, 0.094), r(d, 0.094), r(edge, 0.094), p(edge, 0.094), walk, 87)
      }
  }
}
