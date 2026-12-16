import { frame, quad, tri, polygon, tier, beam, post, tint, sin, cos, pi } from './mesh.mjs'
import { elevation } from './dressed-stone.mjs'
import { sullyPlate } from '../src/sully.js'

// B140386 includes both the hotel and the long retaining wall above the
// bend. The garden front is rotated a further twelve degrees from the bridge.
export const hotel = frame(92.58, -563.01, Math.atan2(4.38, 11.56))
const face = (x, z, u, v) => elevation(hotel.p(x, z), hotel.p(u, v))
const cream = 0xe6d3b2,
  light = 0xf3e5ca,
  shadow = 0xa38b73,
  brick = 0xbc7557,
  slate = 0x515462,
  metal = 0x3a3c3b
const signs = [-1, 1]
function panel(f, x, y, z, w, h, c, m = 0) {
  const p = f.point,
    l = x - w / 2,
    r = x + w / 2
  quad(p(l, y, z), p(r, y, z), p(r, y + h, z), p(l, y + h, z), c, m)
}
export function nameplate(f, x, y, z, w) {
  const [u, v, a, b] = sullyPlate,
    p = f.point,
    l = x - w / 2,
    r = x + w / 2,
    h = (w * b) / a
  quad(
    p(l, y, z),
    p(r, y, z),
    p(r, y + h, z),
    p(l, y + h, z),
    0xffffff,
    158,
    (u + 1) / 2048,
    1 - (v + b - 1) / 512,
    (u + a - 1) / 2048,
    1 - (v + 1) / 512,
  )
}
function course(f, y, top) {
  const b = f.box
  b(0, y - 0.145, 0.12, f.w + 0.52, 0.155, 0.31, shadow)
  b(0, y, 0.145, f.w + 0.558, 0.221, 0.39, cream, 250)
  b(0, y + 0.213, 0.168, f.w + 0.703, 0.101, 0.44, light)
  b(0, y + 0.305, 0.123, f.w + 0.57, 0.075, 0.352, shadow)
  if (!top) return
  tier(1)
  const n = Math.floor(f.w / 0.41)
  for (let i = 0; i < n; i++) {
    const x = f.w * ((i + 0.5) / n - 0.5)
    b(x, y - 0.196, 0.221, 0.167, 0.197, 0.191, cream)
    b(x, y - 0.219, 0.197, 0.2, 0.034, 0.175, light)
  }
  tier(0)
}
function blocks(f, x, y, h, w, depth) {
  const n = Math.ceil(h / 0.405)
  for (let i = 0; i < n; i++) {
    let l = w * (i % 2 ? 0.82 : 1),
      t = y + (i * h) / n
    f.box(x, t, depth * 0.5, l, h / n - 0.019, depth, tint(cream, 0.96 + 0.06 * cos(i * 2)), 251)
    f.box(x, t + 0.041, depth, l - 0.083, h / n - 0.102, 0.036, light, 251)
  }
}
function window(f, x, level, type, offset = 0) {
  const door = type === 'door',
    closed = type === 'closed'
  const bottom = level ? 46.144 : door ? 40.845 : 41.369,
    top = level ? 49.565 : 44.376
  const w = door ? 1.76 : 1.64,
    h = top - bottom
  const b = (u, y, z, a, k, d, c, m) => f.box(x + u, y, offset + z, a, k, d, c, m)
  const p = (u, y, z) => f.point(x + u, y, offset + z)
  b(0, bottom - 0.1, 0.04, w + 0.28, h + 0.34, 0.1, 0x574b42)
  panel(f, x, bottom, offset + 0.103, w, h, closed ? 0xc4c1bc : 0x42505a, closed ? 251 : 170)
  if (!door) {
    b(0, bottom - 0.238, 0.14, w + 0.65, 0.183, 0.36, light)
    b(0, bottom - 0.328, 0.09, w + 0.527, 0.103, 0.24, shadow)
    if (!level) {
      b(0, 40.903, 0.135, w - 0.11, 0.299, 0.13, cream)
      b(0, 40.956, 0.203, w - 0.29, 0.204, 0.028, light)
      b(0, 40.586, 0.148, 0.67, 0.201, 0.044, 0x483f39)
    }
  }
  tier(1)
  for (let s of signs) {
    blocks({ box: b }, s * (w / 2 + 0.164), bottom - 0.067, h + 0.104, 0.367, 0.228)
    b(s * (w / 2 + 0.012), bottom, 0.155, 0.077, h, 0.105, light)
  }
  if (!closed) {
    b(0, bottom, 0.146, 0.078, h, 0.085, 0xaca897)
    b(0, top - 0.81, 0.145, w, 0.128, 0.092, cream)
    if (door)
      for (let s of signs) {
        b(s * w * 0.25, bottom, 0.135, w * 0.495, 0.592, 0.046, 0xa7a79d)
        b(s * w * 0.25, bottom + 0.079, 0.176, w * 0.38, 0.432, 0.033, 0x797e7c)
        b(s * 0.093, bottom + 1.09, 0.226, 0.029, 0.42, 0.053, 0xc19958)
      }
  } else {
    for (let i = -8; i <= 8; i++) b((i * w) / 18, bottom, 0.117, 0.018, h, 0.024, 0x99968e)
    b(0, bottom, 0.134, w, 0.054, 0.049, 0x746f65)
  }
  if ((level && !closed) || type === 'balcony') {
    for (let i = -7; i <= 7; i++) b(i * 0.105, bottom, 0.224, 0.021, 0.78, 0.032, metal)
    for (let y of [0.13, 0.76]) b(0, bottom + y, 0.23, w, 0.045, 0.062, metal)
  }
  // Splayed blocks over the opening with a deeper central key.
  for (let i = -3; i <= 3; i++) {
    const d = i === 0 ? 0.323 : 0.263
    const a = p((i - 0.485) * 0.303, top, d),
      c = p((i + 0.485) * 0.303, top, d)
    const e = p((i + 0.485) * 0.359, top + 0.465, d),
      g = p((i - 0.485) * 0.359, top + 0.465, d)
    quad(a, c, e, g, i % 2 ? cream : light, 251)
    quad(a, c, p((i + 0.485) * 0.303, top, 0.04), p((i - 0.485) * 0.303, top, 0.04), shadow)
  }
  b(0, top + 0.179, 0.089, w + 0.733, 0.4, 0.151, cream)
  b(0, top - 0.105, 0.284, 0.177, 0.539, 0.127, light)
  b(0, top + 0.45, 0.177, w + 0.974, 0.144, 0.341, light)
  b(0, top + 0.589, 0.127, w + 0.652, 0.086, 0.252, shadow)
  tier(0)
}
function facade(f, cells, { low = false, wing = false, belt = false } = {}) {
  const b = f.box,
    top = low ? 45.81 : wing ? 50.66 : 51.49
  panel(f, 0, 39.86, 0, f.w, top - 39.86, brick, 172)
  b(0, 40.02, 0.05, f.w, 0.841, 0.17, 0xb9aa95, 250)
  b(0, 40.84, 0.077, f.w, 0.099, 0.213, cream)
  course(f, 45.43, false)
  if (!low) {
    const line = wing ? 50.288 : 50.605
    course(f, line, true)
    if (!wing) {
      b(0, 51.011, 0.06, f.w, 0.376, 0.114, brick, 172)
      b(0, 51.389, 0.093, f.w + 0.204, 0.121, 0.249, cream)
    }
  }
  for (const s of signs) {
    let u = s * (f.w / 2 - 0.187)
    tier(1)
    blocks(f, u, 40.91, 4.392, 0.566, 0.223)
    if (!low) blocks(f, u, 45.807, wing ? 4.275 : 4.58, 0.566, 0.223)
    tier(0)
  }
  for (const [a, t, m, off = 0] of cells) {
    const x = a - f.w / 2
    if (t) window(f, x, 0, t, off)
    if (m && !low) window(f, x, 1, m, off)
  }
  if (belt) for (const h of [40.925, 45.825]) blocks(f, 0, h, 4.39, 0.512, 0.177)
}
function dormer(f, x, y = 51.37) {
  const b = f.box
  b(x, y, -0.271, 1.95, 1.421, 0.673, 0x595555, 251)
  panel(f, x, y + 0.038, 0.081, 1.405, 1.323, 0x414653, 170)
  b(x, y, 0.108, 0.057, 1.411, 0.06, 0xbbb6a7)
  b(x, y - 0.059, 0.057, 2.11, 0.155, 0.326, cream)
  for (let s of signs) {
    b(x + s * 0.821, y, 0.052, 0.212, 1.403, 0.21, 0xb7b1a7)
    b(x + s * 0.834, y + 0.028, 0.149, 0.119, 1.311, 0.086, 0xddd6c7)
    b(x + s * 0.887, y + 0.018, 0.126, 0.325, 0.229, 0.223, light)
  }
  for (let i = 0; i < 12; i++) {
    function q(j, dy, d) {
      const a = j / 6 - 1
      return f.point(x + a * 1.119, y + 1.37 + 0.171 * (1 - a * a) + dy, d)
    }
    quad(
      q(i, -0.096, 0.219),
      q(i + 1, -0.096, 0.219),
      q(i + 1, 0.101, 0.219),
      q(i, 0.101, 0.219),
      0xd4cec0,
      251,
    )
    quad(q(i, 0.101, 0.219), q(i + 1, 0.101, 0.219), q(i + 1, 0.101, -0.65), q(i, 0.101, -0.65), 0x858383)
    quad(q(i, -0.096, 0.218), q(i + 1, -0.096, 0.218), q(i + 1, -0.096, -0.35), q(i, -0.096, -0.35), shadow)
  }
}

function railing(f, y) {
  const b = f.box,
    n = Math.floor(f.w / 0.137)
  for (const h of [0.061, 0.168, 0.823, 0.959]) b(0, y + h, 0, f.w, 0.036, 0.055, metal)
  b(0, y + 0.997, 0, f.w, 0.038, 0.085, 0x897660)
  for (let i = 0; i <= n; i++) {
    const w = i % 8 ? 0.024 : 0.048
    b(f.w * (i / n - 0.5), y, 0, w, 0.983, w, metal)
  }
  tier(2)
  for (let i = 1; i < n; i += 2) {
    const x = f.w * (i / n - 0.5),
      p = f.point
    for (let s of signs)
      for (let j of signs)
        beam(p(x, y + 0.49 + j * 0.215, 0.014), p(x + s * 0.112, y + 0.49, 0.014), 0.011, metal, 4)
  }
  tier(0)
}
function shell(faces, wallOnly) {
  for (const [i, [kind, rings]] of faces.entries()) {
    if (kind === 'G') continue
    if (kind === 'R') {
      const mansard = !wallOnly && ((i >= 2 && i <= 12) || i === 50 || i === 51)
      const tile = mansard ? slate : i === 1 && !wallOnly ? 0x988474 : 0xbfb4a6
      polygon(rings, (q) => [q[0], q[2]], tile, mansard ? 172 : 251)
      if (mansard)
        for (let j = 0; j < rings[0].length; j++) {
          const a = rings[0][j],
            b = rings[0][(j + 1) % rings[0].length]
          if (a[1] === b[1] && a[1] < 53) continue
          if (a[1] > b[1] || (a[1] === b[1] && a[0] < b[0])) beam(a, b, 0.045, 0x888681, 6)
        }
      continue
    }
    // Replace the upper elevations on the garden and street sides. Keep the
    // surveyed basement, corner returns, roof reveals and garden rampart.
    if (!wallOnly && [18, 19, 21, 22, 23, 24, 25, 38, 39, 40, 41, 42, 44, 45, 47, 57, 58, 59, 63].includes(i))
      continue
    const [a, ...rest] = rings[0]
    const e = rest.find((q) => Math.hypot(q[0] - a[0], q[2] - a[2]) > 0.025)
    if (!e) continue
    const axis = Math.abs(e[0] - a[0]) > Math.abs(e[2] - a[2]) ? 0 : 2
    polygon(rings, (q) => [q[axis], q[1]], wallOnly ? 0xb9a78e : 0xd0bea3, 250)
  }
}
export function sullyBuilding(id, faces) {
  if (id !== 'B140386' && id !== 'B140396') return false
  tier(0)
  shell(faces, id === 'B140396')
  if (id === 'B140396') return true
  const b = hotel.box
  // The steep fall on the Descente en Barrat exposes the stone podium.
  b(6.18, 31.47, -7.315, 12.34, 8.42, 14.61, 0xc2ae93, 250)
  b(9.39, 31.47, -15.88, 19.51, 8.42, 9.41, 0xbca686, 250)
  b(15.59, 31.47, -10.98, 6.44, 8.42, 4.9, 0xc7b49b, 250)
  const east = face(12.36, 0, 12.36, -8.55),
    south = face(0, 0, 12.36, 0)
  const west = face(0, -13.44, 0, 0),
    north = face(19.17, -20.6, -0.38, -20.6)
  const returnWall = face(19.16, -13.44, 19.16, -20.6)
  const patio = face(12.36, -8.55, 18.82, -8.55)
  const end = face(18.82, -8.55, 18.82, -13.44)
  facade(south, [
    [2.21, 'open', 'closed'],
    [6.18, 'closed', 'open'],
    [10.15, 'open', 'closed'],
  ])
  facade(
    east,
    [
      [2.17, 'open', 'balcony'],
      [6.38, 'door', 'closed', 0.081],
    ],
    { belt: true },
  )
  facade(west, [
    [2.51, 'closed', 'balcony'],
    [6.72, 'open', 'closed'],
    [10.93, 'open', 'balcony'],
  ])
  facade(
    north,
    [1.99, 5.88, 9.775, 13.66, 17.56].map((v, i) => [
      v,
      i % 2 ? 'open' : 'closed',
      i === 3 ? 'closed' : 'balcony',
    ]),
    { wing: true },
  )
  facade(
    returnWall,
    [
      [1.94, 'closed', 'balcony'],
      [5.29, 'open', 'closed'],
    ],
    { wing: true },
  )
  facade(
    patio,
    [
      [2.05, 'closed'],
      [4.76, 'closed'],
    ],
    { low: true },
  )
  facade(end, [[2.41, 'closed']], { low: true })
  const upper = face(12.36, -13.44, 19.16, -13.44)
  facade(
    upper,
    [
      [2.32, null, 'door'],
      [5.11, null, 'closed'],
    ],
    { wing: true },
  )
  const balcony = face(12.36, -8.55, 12.36, -13.44)
  panel(balcony, 0, 45.81, 0, 4.89, 5.68, brick, 172)
  window(balcony, 0, 1, 'door')
  course(balcony, 50.605, true)
  blocks(balcony, 2.18, 45.82, 4.58, 0.544, 0.22)
  balcony.box(0, 51.389, 0.093, 4.89, 0.121, 0.249, cream)
  panel(face(12.36, -13.44, 12.36, -14.63), 0, 50.66, 0, 1.19, 0.83, cream, 250)
  panel(face(-0.38, -20.61, -0.38, -13.44), 0, 39.89, 0, 7.17, 10.77, 0xd4bea1, 250)
  panel(face(-0.38, -13.44, 0, -13.44), 0, 39.89, 0, 0.38, 10.77, 0xd4bea1, 250)
  for (const f of [patio, end]) railing(f, 45.821)
  const westWing = face(-0.38, -20.61, -0.38, -13.44)
  course(westWing, 45.43, false)
  course(westWing, 50.288, true)
  for (let u of [-1.58, 1.58]) {
    window(westWing, u, 0, 'closed')
    window(westWing, u, 1, u > 0 ? 'open' : 'closed')
  }
  for (let u of [-3.351, 3.351]) blocks(westWing, u, 40.06, 10.09, 0.54, 0.204)
  // Flagstone entrance landing with two shallow steps.
  for (let j = 0; j < 3; j++) {
    const h = 40.43 + j * 0.14,
      w = 3.35 - j * 0.34,
      d = 4.41 - j * 0.32
    b(13.78, h, -6.41, w, 0.128, d, 0xbba88c, 251)
    b(13.78, h + 0.12, -6.41, w + 0.065, 0.041, d + 0.065, light, 251)
  }
  for (let j = 0; j < 5; j++) b(15.15, 40.874, -5.534 - 0.055 * j, 0.081, 0.009, 0.033, metal)

  east.box(0.056, 41.584, 0.32, 0.672, 1.43, 0.079, 0xdddbcd)
  nameplate(east, 0.056, 42.59, 0.363, 0.636)
  east.box(0.056, 41.704, 0.363, 0.291, 0.269, 0.012, 0x40558f)
  // Circular medallions on the garden balustrade.
  for (let j = 0; j < 3; j++) {
    const x = 15.41 + j * 1.263
    const at = (a, r, d) => hotel.point(x + r * cos(a), 46.366 + r * sin(a), -8.483 + d)
    for (let i = 0; i < 24; i++) {
      const a = (i * pi) / 12,
        k = a + pi / 12
      tri(at(0, 0, 0), at(a, 0.391, 0), at(k, 0.391, 0), [0x293858, 0xeee0cf, 0xcaa13c][j])
      beam(at(a, 0.394, 0.012), at(k, 0.394, 0.012), 0.022, 0x817561, 5)
      if (j === 1) tri(at(0, 0, 0.015), at(a, 0.204, 0.015), at(k, 0.204, 0.015), 0xaf3535)
      else if (i % 2 === 0)
        tri(
          at(a, 0.183, 0.016),
          at(a - 0.118, 0.256, 0.016),
          at(a + 0.118, 0.256, 0.016),
          j === 0 ? 0xecc464 : 0x4d3b35,
        )
    }
  }
  // Attic windows are seated in the steep outer apron of the measured hips.
  dormer(east, -1.61)
  // The gables in the survey extend over the dormer cheeks. Close
  // their reveals at the actual eaves instead of cutting into the slates.
  function gable(x, z, w, side) {
    const a = face(x, z + (w / 2) * side, x, z - (w / 2) * side)
    const p = a.point
    panel(a, 0, 51.45, 0, w, 1.61, 0x9e9688, 251)
    const peak = side > 0 ? 53.69 : 53.8
    tri(p(-w / 2, 53.058), p(w / 2, 53.058), p(0, peak), 0xa8a297, 251)
    for (let s of signs) {
      const u = s * w * 0.5
      quad(p(u, 51.46), p(u, 53.06), p(u, 53.06, -1.16), p(u, 51.46, -0.92), slate, 172)
      beam(p(u, 53.06, 0.038), p(0, peak, 0.038), 0.056, light, 6)
    }
    dormer(a, 0, 51.518)
  }
  gable(12.54, -7.281, 2.12, 1)
  gable(-0.306, -7.406, 2.33, -1)
  dormer(south, 0)
  for (const z of [-0.48, -14.17]) b(6.18, 51.426, z, 0.773, 2.625, 0.764, 0xdcc8aa, 250)
  for (let z of [-0.48, -14.17]) {
    b(6.18, 53.96, z, 0.91, 0.176, 0.887, light)
    for (let x of [5.99, 6.37]) post(...hotel.point(x, 54.11, z), 0.118, 0.445, 0x9e573c)
  }
  // Zinc hoods and the rear timber deck.
  for (let i = 0; i < 28; i++)
    b(9.38, 50.674, -20.408 + i * 0.202, 18.81, 0.032, 0.19, tint(0xa2876e, 0.941 + 0.073 * sin(i * 3.6)))
  railing(face(18.87, -20.32, -0.089, -20.32), 50.704)
  railing(face(18.88, -13.62, 18.88, -20.33), 50.704)
  for (const [x, z] of [
    [0.61, -0.12],
    [11.76, 0.176],
    [12.57, -8.31],
    [18.92, -13.02],
    [19.46, -20.089],
    [-0.709, -20.115],
  ]) {
    const y = x > 18 ? 50.29 : x < 0 ? 50.36 : 50.62
    tier(1)
    post(...hotel.point(x, 40.345, z), 0.069, y - 40.345, 0x69594b, 8)
    for (let i = 0; i < 7; i++) post(...hotel.point(x, 40.64 + 1.51 * i, z), 0.094, 0.067, 0x483c31)
    tier(0)
  }
  return true
}
