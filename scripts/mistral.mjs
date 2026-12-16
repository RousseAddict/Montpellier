import { frame, quad, tri, beam, post, tier, sin, cos, pi, lathe } from './mesh.mjs'
import { letters } from './signs.mjs'
import { spanV, spanY, streetU, streetY } from './joffre-levels.mjs'
import { angle, front, park, portal, crest, ramp, limit, width } from './mistral-levels.mjs'

const f = frame(212, -134, angle),
  p = f.point,
  b = f.box
const lime = 0xc8b59f,
  cap = 0xe0cdb2,
  ivory = 0xf3efdd,
  metal = 0x454849,
  cycle = 0x57808a,
  road = 0x666465
const side = (u, d, h = 0) => p(u, ramp(u) + h, limit(u) - d)
function panel(a, z, x, t, y, k, col, m = 87) {
  quad(p(a, y, x), p(z, k, x), p(z, k, t), p(a, y, t), col, m, a % 8, x, z - a + (a % 8), t)
}
function band(a, z, d, e, h, y, col, m = 86) {
  quad(side(a, d, h), side(z, d, h), side(z, e, y), side(a, e, y), col, m, a % 8, d, (a % 8) + z - a, e)
}
function retaining(a, z, west, i) {
  const d = west ? width : 0,
    sign = west ? -1 : 1,
    top = west ? park : front
  const q = (u, l, h) => p(u, top(u) + h, limit(u) - d - sign * l)
  quad(side(a, d, -0.48), side(z, d, -0.48), q(z, 0, 0.22), q(a, 0, 0.22), 0xbba995, 25)
  quad(q(a, 0, 0.22), q(z, 0, 0.22), q(z, -0.44, 0.22), q(a, -0.44, 0.22), cap, 250)
  quad(q(a, -0.44, 0.22), q(z, -0.44, 0.22), q(z, -0.44, -0.14), q(a, -0.44, -0.14), lime, 250)
  if (a > 86) return
  for (let h of [0.34, 0.63, 1.18]) beam(q(a, -0.19, h), q(z, -0.19, h), h > 1 ? 0.052 : 0.026, metal, 6)
  beam(q(a, -0.19, 0.2), q(a, -0.19, 1.19), 0.046, metal, 5)
  tier(1)
  if (a < 76) {
    for (let j = 1; j < 7; j++) {
      const u = a + ((z - a) * j) / 7
      beam(q(u, -0.19, 0.37), q(u, -0.19, 1.16), 0.017, metal, 4)
    }
  }
  if (i % 2 === 0 && a < 68) beam(side(a, d + sign * 0.04, 0.13), q(a, 0.04, -0.23), 0.046, 0x928575)
  tier(0)
}
// White symbols follow the slope, with two wheel rings, crank, frame and
// direction arrow. Each half of the two-way path reads in its own direction.
function stencil(u, d, s) {
  let arrow = false
  const pt = (x, t) => (arrow ? side(u + s * x, d - s * t, 0.031) : side(u - s * t, d - s * x, 0.031))
  const line = (x, t, a, z) => beam(pt(x, t), pt(a, z), 0.028, ivory, 5)
  for (let x of [-0.397, 0.397])
    for (let i = 0; i < 14; i++) {
      const r = (i * pi) / 7,
        k = ((i + 1) * pi) / 7
      line(x + 0.197 * cos(r), 0.158 + 0.197 * sin(r), x + 0.197 * cos(k), 0.158 + 0.197 * sin(k))
    }
  line(-0.39, 0.14, -0.12, -0.26)
  line(-0.12, -0.26, 0.057, 0.14)
  line(0.057, 0.14, -0.39, 0.14)
  line(-0.12, -0.26, 0.281, -0.22)
  line(0.281, -0.22, 0.057, 0.14)
  line(0.397, 0.16, 0.219, -0.4)
  line(0.218, -0.4, 0.076, -0.4)
  line(-0.238, -0.328, -0.04, -0.328)
  arrow = true
  line(0.8, 0, 1.63, 0)
  for (let t of [-0.19, 0.19]) line(1.39, t, 1.66, 0)
}
function trench() {
  const n = 54
  for (let i = 0; i < n; i++) {
    const a = portal + (i * (crest - portal)) / n,
      z = portal + ((i + 1) * (crest - portal)) / n
    band(a, z, 0, 4.07, 0, 0, cycle)
    band(a, z, 4.07, width, 0, 0, road)
    for (let d of [0.03, 7.94]) band(a, z, d, d + 0.26, 0.018, 0.018, 0xa59e91, 87)
    for (let d of [0.38, 3.68, 4.66, 7.72]) band(a, z, d, d + 0.079, 0.019, 0.019, ivory)
    if (i % 2 === 0) band(a, z, 2.017, 2.093, 0.021, 0.021, ivory)
    if (a < 91) {
      band(a, z, 3.94, 3.94, 0, 0.203, 0x928675)
      band(a, z, 3.94, 4.36, 0.203, 0.203, cap, 87)
      band(a, z, 4.36, 4.36, 0.203, 0, 0x958c7d)
      if (i % 3 === 0) {
        post(...side(a, 4.15, 0.193), 0.071, 0.73, metal)
        post(...side(a, 4.15, 0.742), 0.081, 0.068, ivory)
      }
    }
    for (let west of [true, false]) retaining(a, z, west, i)
  }
  for (let u of [19, 39, 59, 79, 89]) {
    stencil(u, 1.19, 1)
    stencil(u, 2.87, -1)
    band(u - 0.84, u + 1.22, 6.058, 6.284, 0.024, 0.024, ivory)
    tri(side(u - 1.7, 6.17, 0.026), side(u - 0.6, 5.54, 0.026), side(u - 0.6, 6.81, 0.026), ivory)
  }
}
function entrance() {
  // The first several metres behind the portal are visible from the ramp.
  const head = front(portal)
  const sign = frame(...f.p(portal, limit(portal)), angle + pi / 2)
  const box = sign.box
  const v = limit(portal),
    h = ramp(portal)
  const n = 6
  for (let j = 0; j < n; j++) {
    const l = portal / n,
      x = portal - l * (j + 0.5)
    const tone = [0x7c7269, 0x625e57, 0x47464a, 0x313336, 0x24282e, 0x151a21][j]
    const floor = [0x454647, 0x333534, 0x25282b, 0x1c2124, 0x15171c, 0x0e1215][j]
    b(x, 34.06, v - 4.13, l, 1.18, 8.4, floor)
    for (let d of [0.01, 4.12, 8.26]) {
      b(x, h - 0.46, v - d, l, 4.43, 0.228, tone)
      for (let k of [-1, 1]) {
        b(x, h + 0.82, v - d + k * 0.126, l, 0.093, 0.036, j < 3 ? 0x9a8566 : 0x524d43)
        b(x, h + 0.19, v - d + k * 0.13, l, 0.33, 0.039, floor)
      }
    }
    for (let d of [2.03, 6.2]) {
      b(x, h - 0.189, v - d, l, 0.189, 4.13, d < 3 && j === 0 ? 0x40616c : floor)
      b(x, 33.863, v - d, 0.12, 0.22, 3.97, tone)
      if (j % 2 === 0) b(x, 33.805, v - d, 0.22, 0.069, 1.38, 0xffecc4, 24)
    }
    for (let d of [0.4, 3.71, 4.7, 7.76, 2.08])
      b(x, h + 0.009, v - d, d === 2.08 ? 1.13 : l, 0.021, 0.078, j < 3 ? 0xc7c5ad : 0x6f716b)
  }
  b(0.03, h - 0.28, v - 4.13, 0.2, 4.42, 8.33, 0x0c1115)
  box(-4.14, 34.06, -0.193, 8.63, head - 33.96, 0.58, 0x403f3f)
  for (let d of [0.027, 4.12, 8.23]) box(-d, 29.82, -0.228, 0.324, 5.65, 0.376, metal)
  box(-6.18, 34.327, -0.51, 4.078, 0.835, 0.227, 0x202933)
  // Local face normal points up the ramp.
  const face = frame(...f.p(portal + 0.659, limit(portal) - 6.18), angle - pi / 2)
  letters(face, 0, 34.558, 0, 3.61, 0.345, 90)
  for (let j of [-1, 1]) box(-2 + j * 0.83, 34.56, -0.537, 0.66, 0.088, 0.082, 0xb4edd1, 24)
  for (let i = 0; i < 5; i++) {
    b(portal - 0.418, head + 0.03, limit(portal) - 0.42 - i * 1.86, 0.139, 1.14, 0.092, metal)
  }
  for (let h of [0.24, 0.63, 1.11])
    b(portal - 0.415, head + h, limit(portal) - 4.14, 0.117, 0.064, 7.62, metal)
}
function pavements() {
  const q = (x, d, h = 0) => p(x, front(x) + h, limit(x) - d)
  const r = (x, d, h = 0) => p(x, park(x) + h, limit(x) - width - d)
  const cuts = [portal, 17, 25, 34, 42, 51, 59, 68, 76, 83, 88, crest]
  for (let j = 1; j < cuts.length; j++) {
    const a = cuts[j - 1],
      z = cuts[j],
      u = a % 8
    quad(
      q(a, 0),
      q(z, 0),
      p(z, front(z), 2.43),
      p(a, front(a), 2.43),
      0xd1c0ab,
      87,
      u,
      limit(a),
      u + z - a,
      2.43,
    )
    for (let [d, w, col] of [
      [0.53, 0.118, 0x8b8273],
      [3.42, 0.132, 0x9f917e],
      [3.68, 0.106, 0xa89889],
    ]) {
      quad(q(a, -d, 0.015), q(z, -d, 0.015), q(z, -d - w, 0.015), q(a, -d - w, 0.015), col)
    }
    quad(r(a, 0), r(z, 0), r(z, 4.63, 0.18), r(a, 4.63, 0.18), 0xc3b099, 87, u, 0, u + z - a, 4.63)
    quad(r(a, 4.63, 0.18), r(z, 4.63, 0.18), p(z, 36.01, -34), p(a, 36.01, -34), 0xcab597, 86)

    panel(a, a + 0.139, limit(a) + 0.48, 0.32, front(a) + 0.019, front(a) + 0.019, 0xaca18f)
    if (j % 2) {
      const x = a + 0.927
      b(x, front(x) - 0.044, limit(x) + 1.011, 0.518, 0.086, 0.673, 0x5b5652)
      for (let k = 0; k < 9; k++)
        b(x - 0.212 + 0.053 * k, front(x) + 0.046, limit(x) + 1.01, 0.022, 0.021, 0.629, 0x978c7f)
    }
  }
  // Upper apron on top of the tunnel. Its lower tip coincides with the
  // joint in the existing Jules-Milhau slab.
  for (let [a, z] of [
    [-9.23, 0],
    [0, 6],
    [6, portal],
  ]) {
    panel(a, z, -18, 0.63, front(a), front(z), 0xd2bfa9)
    quad(p(a, front(a), -18), p(z, front(z), -18), p(z, 36.01, -34), p(a, 36.01, -34), 0xcdbb9f, 86)
  }
  for (let u of [-8.63, -4.35, 0.03, 4.49, 8.96])
    panel(u, u + 0.124, -17.86, 0.35, front(u) + 0.02, front(u) + 0.02, 0xac9885)
  panel(8.71, portal, 0.63, 2.43, front(8.71), front(portal), 0xd2bfa9)
  // Close the sides of the promenade above the stairwell.
  for (let [a, z] of [
    [-9.22, 6.01],
    [8.92, 44.8],
    [44.8, 87],
    [87, crest],
  ])
    quad(p(a, front(a), 0.36), p(z, front(z), 0.36), p(z, 27.56, 0.36), p(a, 27.56, 0.36), lime, 25)
}
function sideStairs() {
  // IGN stair axis runs between the small pavilion and number 6.
  for (let j = 0; j < 3; j++) {
    const v = 0.59 + j * 5.32
    for (let k = 0; k < 13; k++) {
      const h = 35.369 - (13 * j + k + 1) * 0.175
      b(7.28, 27.58, v + k * 0.34 + 0.17, 3.06, h - 27.58, 0.345, 0xcfbda9, 250)
      b(7.28, h, v + k * 0.34 + 0.296, 3.05, 0.016, 0.072, 0x998675)
    }
    const y = 35.369 - 13 * j * 0.175
    b(7.28, 27.59, v + 4.87, 3.06, y - 2.275 - 27.59, 0.91, lime, 250)
    for (let x of [5.88, 8.68]) {
      beam(p(x, y + 1, v), p(x, y - 1.275, v + 4.42), 0.046, metal)
      beam(p(x, y - 1.275, v + 4.42), p(x, y - 1.275, v + 5.32), 0.046, metal)
      for (let i = 0; i < 4; i++) post(...p(x, y - i * 0.758 - 0.28, v + i * 1.47), 0.039, 1.28, metal)
    }
  }
  panel(5.79, 9.21, 16.52, 20.18, 28.548, 28.548, lime)
}
function junction() {
  // Share the end cross-section, including the two kerb upstands, with
  // boulevard() in citadelle.mjs. The stationing is oblique at this joint.
  const bridge = frame(378.16, -357.162, -0.123)
  const end = (k, h = 0) => bridge.point(-102, spanY(-102) + h, spanV(-102) + k)
  const A = side(crest, width),
    B = side(crest, 4.07),
    C = side(crest, 0)
  const D = p(crest, front(crest), 2.43)
  const apron = p(crest, 36.01, -34),
    outer = p(crest, park(crest) + 0.18, limit(crest) - width - 4.63)

  quad(A, end(-3.6), end(0), B, 0x5d5e60, 36)
  quad(B, end(0), end(3.53), C, cycle, 86)
  quad(outer, end(-6.69, 0.13), end(-3.6, 0.13), A, 0xd5c9b6, 36)
  quad(A, end(-3.6, 0.13), end(-3.6), A, cap)
  quad(C, end(3.53, 0.13), end(3.53), C, cap)
  quad(C, end(3.53, 0.13), end(7.67, 0.13), D, 0xd2c1aa, 87, 0, 0, 6, 8)
  const point = bridge.point
  const endWalk = end(7.67, 0.13)
  const toBuilding = p(100.76, 35.232, 2.43)
  tri(D, endWalk, toBuilding, 0xd2c1aa, 87, [0, 8], [6, 4], [6, 8])
  const corner = p(109.9, 35.232, 1.67)
  tri(endWalk, corner, toBuilding, 0xd2c1aa, 87, [6, 4], [15, 8], [6, 8])
  for (let u = -100; u <= -92; u += 2) {
    const edge = (i) => point(i, spanY(i) + 0.13, spanV(i) + 7.67)
    tri(edge(u - 2), edge(u), corner, 0xd2c1aa, 87, [u + 94, 4], [u + 96, 4], [2, 8])
  }
  const ring = [outer, end(-6.69, 0.13)]
  for (let u = -100; u <= -94; u += 2) ring.push(bridge.point(u, spanY(u) + 0.13, spanV(u) - 6.69))
  // The original bridge and street sweeps met at right angles. Join
  // their tangent points with a rounded kerb and a single sloping walk.
  const r = ring.at(-1),
    e = streetU(140),
    y = streetY(140)
  const curve = [
    point(-94, spanY(-94) + 0.13, spanV(-94) - 3.6),
    point(-92.71, 35.18, 147.19),
    point(-91.49, 35.19, 146.51),
    point(-90.65, 35.21, 145.68),
    point(-90.04, 35.24, 144.52),
    point(-89.78, 35.29, 142.97),
    point(e - 5.1, y + 0.39, 140),
  ]
  const low = (q, h) => [q[0], h, q[2]]
  const inner = point(e - 9.7, y + 0.1, 140)
  const mid = point(-92.22, 35.17, 143.63)
  const path = [r, ...curve, inner, r]
  for (let i = 1; i < path.length; i++) tri(mid, path[i - 1], path[i], 0xd5c9b6, 36)
  for (let i = 1; i < curve.length; i++) {
    const a = curve[i - 1],
      b = curve[i]
    quad(a, b, low(b, 34.57), low(a, 34.57), lime, 25)
    beam(a, b, 0.073, cap, 6)
    tri(point(-88.9, 34.957, 145.74), low(a, 34.96), low(b, 34.96), 0x5d5e60, 36)
  }
  tri(point(-88.9, 34.957, 145.74), point(e - 4.79, y, 140), low(curve.at(-1), 34.96), 0x5d5e60, 36)
  for (let v = 140; v >= 120; v -= 2) {
    const h = Math.max(streetY(v) + 0.26, 37.16 - 0.031 * (v - 61)) - 0.16
    ring.push(bridge.point(streetU(v) - 9.7, h, v))
  }
  const far = ring.length - 1
  ring.push(p(112, 36.02, -40), apron, outer)
  const center = p(105, 35.69, -24)
  for (let j = 1; j < ring.length; j++) {
    const a = ring[j - 1],
      z = ring[j]
    tri(a, z, center, 0xcab597, 86)
    if (j > far && j < ring.length - 1) quad(a, z, [z[0], 34, z[2]], [a[0], 34, a[2]], lime, 25)
  }
  const lerp = (a, b, t, h = 0.029) => a.map((v, i) => v + t * (b[i] - v) + (i === 1 ? h : 0))
  for (let j = 0; j < 9; j++) {
    const l = (2 * j) / 18 + 0.024,
      k = l + 0.058
    const point = (v, t) => {
      const right = v < 0.5 ? lerp(A, B, 2 * v, 0) : lerp(B, C, 2 * v - 1, 0)
      const arch = v < 0.5 ? lerp(end(-3.6), end(0), 2 * v, 0) : lerp(end(0), end(3.53), 2 * v - 1, 0)
      return lerp(right, arch, t)
    }
    // Use constant station distances across both halves of the crossing.
    const t = (v) => 2.38 / (9.52 - 4.12 * v)
    quad(point(l, t(l)), point(k, t(k)), point(k, 1.88 * t(k)), point(l, 1.88 * t(l)), ivory)
  }
  // Tactile strips run parallel to the zebra crossing.
  for (let [a, b] of [
    [A, outer],
    [C, D],
  ]) {
    const l = a === A ? end(-3.6, 0.13) : end(3.53, 0.13)
    const r = a === A ? end(-6.69, 0.13) : end(7.67, 0.13)
    const t = a === A ? 0.25 : 0.38
    const spot = (s, d) => lerp(lerp(a, l, s, 0), lerp(b, r, s, 0), d, 0.024)
    const k = t * 1.88
    quad(spot(t, 0.064), spot(k, 0.064), spot(k, 0.168), spot(t, 0.168), 0xf3dfba, 88, 0, 0, 2.17, 0.53)
  }
  for (let x of [88.25, 90.17, 92.09, 94.01]) {
    for (let v of [-0.82, 1.21]) {
      const d = v < 0 ? v : width + v
      const y = v < 0 ? front(x) : park(x) + 0.044
      const z = limit(x) - d
      post(...p(x, y - 0.06, z), 0.088, 0.954, metal)
      post(...p(x, y + 0.713, z), 0.092, 0.075, ivory)
    }
  }
}
// Aerial footprint behind the Pavillon populaire. The survey resolves
// the landing at 36.9 and the two ends of the cornice at about 43.5 m.
function memorial() {
  const court = frame(...f.p(106.7, -37.97), angle - 0.386)
  const box = court.box
  const stone = 0xd4c5aa,
    shade = 0xab9e86
  const arc = (i, r, h) => court.point(r * cos((i * pi) / 60), h, r * sin((i * pi) / 60))
  const shelf = (a, r, y, k, col) => {
    for (let i = -30; i < 30; i++) {
      quad(arc(i, a, k), arc(i + 1, a, k), arc(i + 1, r, k), arc(i, r, k), col)
      for (let t of [a, r]) if (t) quad(arc(i, t, y), arc(i + 1, t, y), arc(i + 1, t, k), arc(i, t, k), col)
      if (a) quad(arc(i, a, y), arc(i + 1, a, y), arc(i + 1, r, y), arc(i, r, y), shade)
    }
    for (let i of [-30, 30]) quad(arc(i, a, y), arc(i, r, y), arc(i, r, k), arc(i, a, k), col)
  }
  shelf(0, 9.37, 34.63, 36.9, stone)
  box(-2.17, 34.7, 0, 4.36, 2.2, 18.74, stone)
  for (let j = 0; j < 6; j++) {
    const h = 35.88 + j * 0.17
    box(-6.43 + j * 0.38, 35.1, 0, 0.401, h - 34.93, 16.03, stone)
    box(-6.61 + j * 0.38, h + 0.122, 0, 0.069, 0.047, 16.01, cap)
  }
  for (let d of [-1, 1]) {
    box(-5.31, 35, d * 8.79, 2, 2, 1.47, lime, 25)
    box(-5.31, 37, d * 8.79, 2.13, 0.17, 1.58, cap)
  }
  // Jointed limestone landing, with two concentric bands beside the columns.
  for (let t of [5.94, 6.34]) shelf(t, t + 0.086, 36.902, 36.923, shade)
  for (let k of [-3.94, -3.22, -2.5, -1.78, -1.06, -0.34]) box(k, 36.9, 0, 0.048, 0.017, 15.9, 0xb6a792)
  shelf(6.68, 9.18, 36.9, 37.34, lime)
  shelf(6.58, 9.26, 37.34, 37.55, cap)
  shelf(8.69, 9.04, 37.55, 42.08, stone)
  shelf(6.53, 9.18, 42.02, 42.32, shade)
  shelf(6.48, 9.26, 42.32, 42.45, cap)
  shelf(6.63, 9.14, 42.45, 42.99, stone)
  shelf(6.38, 9.41, 42.99, 43.18, cap)
  shelf(6.53, 9.18, 43.18, 43.48, lime)
  shelf(6.64, 9.02, 43.48, 43.53, 0xb5a687)
  for (let i = 0; i < 16; i++) {
    const a = ((i - 7.5) * pi) / 17
    const [x, z] = court.p(7.2 * cos(a), 7.2 * sin(a))
    lathe(
      x,
      37.55,
      z,
      [
        [0.452, 0],
        [0.452, 0.157],
        [0.372, 0.232],
        [0.357, 0.35],
        [0.305, 0.42],
        [0.267, 3.82],
        [0.285, 3.88],
        [0.285, 3.99],
        [0.434, 4.273],
        [0.434, 4.41],
        [0.495, 4.419],
        [0.495, 4.5],
      ],
      stone,
      16,
    )
    const q = frame(...court.p(9.06 * cos(a), 9.06 * sin(a)), angle - 0.386 + a)
    q.box(0.01, 38.04, 0, 0.126, 2.11, 1.36, 0x9b907e)
    for (let j of [-1, 1]) {
      q.box(0.115, 38.14, j * 0.308, 0.05, 1.91, 0.591, 0x766e62)
    }
    tier(1)
    for (let j = 0; j < 12; j++) {
      const l = (j * pi) / 6
      beam(
        [x + 0.304 * cos(l), 37.95, z + 0.304 * sin(l)],
        [x + 0.262 * cos(l), 41.38, z + 0.262 * sin(l)],
        0.028,
        cap,
        4,
      )
      post(x + 0.334 * cos(l), 41.59, z + 0.334 * sin(l), 0.068, 0.242, lime, 5, 0.103)
    }
    for (let j = 0; j < 21; j++)
      for (let t of [-1, 1])
        q.box(0.147, 38.25 + 0.084 * j, t * 0.307, 0.021, 0.022, 0.353 + 0.082 * cos(4.7 * j + i))
    tier(0)
  }
  for (let d of [-1, 1]) {
    const z = d * 7.98
    box(0.037, 36.9, z, 1.58, 6.38, 2.19, stone, 25)
    box(0.033, 37.28, z, 1.89, 0.23, 2.36, cap)
    box(0.033, 42.96, z, 1.97, 0.22, 2.63, cap)
    box(0.033, 43.18, z, 1.79, 0.31, 2.42, lime)
    box(-0.758, 38.24, z, 0.081, 2.86, 1.39, shade)
    box(-0.803, 38.31, z, 0.046, 2.73, 1.26, 0xc3b497)
    lathe(
      ...court.point(0.08, 43.46, z),
      [
        [0.49, 0],
        [0.47, 0.21],
        [0.259, 0.26],
        [0.211, 0.466],
        [0.451, 0.616],
        [0.526, 0.951],
        [0.553, 1.03],
        [0.336, 1.16],
        [0.231, 1.42],
        [0, 1.87],
      ],
      stone,
      16,
    )
  }
}
function furniture(person) {
  for (let u of [15.43, 30.31, 45.27, 60.18, 75.26, 89.8]) {
    const v = limit(u) + 0.923,
      y = front(u)
    post(...p(u, y - 0.045, v), 0.152, 0.411, metal)
    post(...p(u, y + 0.31, v), 0.089, 4.32, metal, 8, 0.051)
    beam(p(u, 4.52 + y, v), p(u + 0.38, 4.86 + y, v + 0.87), 0.065, metal)
    b(u + 0.4, y + 4.77, v + 1.08, 0.34, 0.143, 0.8, metal)
    b(u + 0.4, y + 4.74, v + 1.08, 0.284, 0.058, 0.678, 0xffefcb, 24)
  }
  for (let j = 0; j < 12; j++) {
    const a = 20.17 + j * 5.86,
      v = limit(a) - width - 2.37,
      h = park(a) + 0.06
    const x = j === 2 || j === 3 ? 1.7 : 2.44
    b(a, h - 0.147, v, 5.51, 0.42, x, lime, 250)
    b(a, h + 0.259, v, 5.57, 0.085, x + 0.07, cap)
    b(a, h + 0.34, v, 5.18, 0.025, x - 0.3, 0x675d40)
    for (let t = 0; t < 21; t++) {
      const u = a + 2.18 * sin(t * 7.33 + j),
        z = v + (0.5 * x - 0.54) * cos(t * 4.48 + j)
      const r = 0.27 + 0.106 * sin(t * 2.45 + u),
        y = h + 0.59 + 0.22 * sin(u + t)
      post(...p(u, h + 0.29, z), r * 0.81, y - h - 0.29, 0x535e32, 7, r)
      post(
        ...p(u, y, z),
        r,
        0.19 + (j % 3) * 0.032,
        [0x78814c, 0x596937, 0x7d8d51, 0x819158][(t + j) % 4],
        7,
        0.088,
      )
    }
    if (j % 3 === 0) {
      const z = v - 1.74
      for (let s of [-1, 1]) b(a + 0.84 * s, h - 0.02, z, 0.149, 0.481, 0.51, metal)
      for (let k = -2; k <= 2; k++) b(a, h + 0.449, z + 0.108 * k, 2.18, 0.07, 0.091, 0x936644)
      for (let k = 0; k < 2; k++) b(a, h + 0.64 + 0.142 * k, z + 0.22, 2.16, 0.119, 0.064, 0x936644)
    }
  }
  for (let j = 0; j < 21; j++) {
    const a = -6.1 + j * 5.04
    person(...f.p(a, -2.91 - 1.49 * sin(j * 8.621)), front(a), true)
    if (j > 4) person(...f.p(a - 0.75, -24.1 - 2.73 * cos(2.448 * j)), park(a) + 0.239, true)
  }
  for (let j = 0; j < 6; j++)
    person(...f.p(j - 0.49, -6.41 - 6.26 * (0.5 + 0.48 * sin(j * 7.361))), front(j), true)
}
export function mistral(person) {
  tier(0)
  trench()
  entrance()
  pavements()
  sideStairs()
  junction()
  memorial()
  furniture(person)
}
