// Kaelis Comédie. The municipal mesh predates completion. Follow the
// curved east footprint (IGN BD TOPO 20487528) with a continuous shop
// gallery, deep reveals above it and a recessed top storey.
import { quad, beam, tier, post } from './mesh.mjs'
import { planter } from './milhau.mjs'
import { elevation } from './dressed-stone.mjs'
import { band, curtain, pane, vent, nameplate } from './ponge.mjs'
import { axis as f, paving } from './campan.mjs'

const concrete = 0xefeadd,
  recess = 0xc6beb0,
  shadow = 0x978e81,
  bronze = 0x74665c,
  metal = 0x535250,
  glass = 0x475c68
const edge = [
  [-105, 26.6],
  [-102.3, 26.8],
  [-75.6, 28],
  [-59.1, 28.2],
  [-41.2, 27.1],
  [-30.8, 26.4],
  [-23.4, 26],
  [-9.5, 24.6],
  [3.4, 22.9],
  [17.5, 20.6],
  [30.4, 18],
  [41.9, 15.6],
  [51.8, 13.1],
]
const west = (u) => 3.05 + 0.007 * u
function east(u) {
  const i = Math.max(
    1,
    edge.findIndex((p) => u <= p[0]),
  )
  const [a, x] = edge[i - 1],
    [b, y] = edge[i]
  return x + ((y - x) * (u - a)) / (b - a)
}
const deck = 33.735
// Local coordinates are measured along the street and towards the tracks.
function volume(a, b, back, front, y, top, col, roof) {
  const r = [
    [a, back(a)],
    [b, back(b)],
    [b, front(b)],
    [a, front(a)],
  ]
  const p = (i, h) => f.point(r[i][0], h, r[i][1])
  quad(p(0, top), p(1, top), p(2, top), p(3, top), roof, 86)
  quad(p(0, y), p(1, y), p(2, y), p(3, y), shadow)
  return r.map(([u, v], i) => {
    const k = (i + 1) % 4
    quad(p(i, y), p(k, y), p(k, top), p(i, top), col, 25, 1, -52, 1, -52)
    return elevation(f.p(...r[k]), f.p(u, v))
  })
}

function bedrooms(wall, y, levels, spacing, screen = false) {
  const n = Math.max(1, Math.round(wall.w / spacing)),
    pitch = wall.w / n,
    b = wall.box
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5 - n / 2) * pitch,
      w = Math.min(1.183, pitch * 0.61)
    for (let j = 0; j < levels; j++) {
      const t = y + 3.019 * j,
        k = (i * 7 + 13 * j + n + Math.floor(wall.p(0)[0])) % 9
      b(u, t + 0.344, 0.064, w + 0.213, 2.376, 0.16, k === 5 ? 0x817971 : 0x665d56)
      pane(wall, u, t + 0.438, 0.161, w, 2.189, k === 2 ? 0x344455 : glass, 2, 2)
      b(u, t + 0.371, 0.187, 0.047, 2.27, 0.059, 0xc2bdb2)
      if (k < 3) b(u, t + 1.88 - k * 0.49, 0.215, w, 0.817 + k * 0.49, 0.056, 0xbdb6a7)
      b(u, t + 0.346, 0.18, w + 0.143, 0.094, 0.277, concrete)
      tier(1)
      for (let l of [0.466, 1.35]) b(u, t + l, 0.318, w + 0.16, 0.044, 0.056, metal)
      for (let s of [-1, 1]) b(u + s * (w / 2 + 0.056), t + 0.434, 0.321, 0.044, 0.956, 0.062, metal)
      tier(0)
    }
    if (screen && i < n - 1) {
      const span = pitch - w - 0.35
      for (let k = 1; k < 10; k++)
        b(
          u + 0.5 * pitch + span * (k / 10 - 0.5),
          y + 0.11,
          0.362,
          0.053,
          levels * 3.019 - 0.252,
          0.176,
          0xb6aea1,
        )
    }
  }
}
function street(wall, a, b) {
  const n = Math.max(2, Math.round(wall.w / 3.23)),
    pitch = wall.w / n
  band(wall, 25.49, 1.212, 0.117, 0xa39d94)
  for (let j of [29.96, 33.38, 37.71]) band(wall, j, 0.252, 0.242, concrete)
  for (let k = 0; k < n; k++) {
    const u = pitch * (k + 0.5 - n / 2)
    const lobby = k === Math.floor(n / 2) && b - a > 11
    const base = wall.grade(u) + 0.21
    if (lobby) {
      pane(wall, u, base, 0.113, pitch - 0.32, 29.84 - base, glass, 3, 2)
      for (let s of [-1, 0, 1])
        wall.box(u + s * (pitch * 0.5 - 0.169), base, 0.152, 0.077, 29.85 - base, 0.079, bronze)
      wall.box(u, 29.48, 0.618, pitch + 0.3, 0.194, 1.331, bronze)
      wall.box(u, base - 0.265, 0.246, pitch, 0.292, 0.535, shadow)
    } else {
      wall.box(u, base + 0.52, 0.081, pitch - 0.437, 2.32, 0.161, 0x817c75)
      tier(1)
      for (let j = 0; j < 14; j++)
        wall.box(u, base + 0.61 + j * 0.151, 0.201, pitch - 0.55, 0.056, 0.084, 0xb6aea0)
      tier(0)
    }
    wall.box(u - pitch / 2 + 0.1, 26.19, 0.14, 0.264, 7.25, 0.317, recess)
  }
  bedrooms(wall, 30.268, 1, 2.97)
  bedrooms(wall, 33.956, 1, 3.11, true)
}
function gallery(wall, sign) {
  const n = Math.max(3, Math.round(wall.w / 1.58))
  curtain(wall, deck + 0.03, 4.54, n, 1, 0x3d5362)
  wall.box(0, 37.022, 0.201, wall.w, 0.971, 0.179, 0x414345)
  for (let i = 0; i <= n; i += 4) wall.box((i / n - 0.5) * wall.w, deck, 0.225, 0.392, 4.648, 0.506, concrete)
  if (sign) {
    const w = Math.min(8.7, wall.w - 0.84)
    nameplate(wall, 0, 37.197, 0.312, w, 0.558, 'FITNESS PARK', 0xfff2d6)
    wall.box(-w * 0.106, 37.077, 0.318, w * 0.742, 0.054, 0.032, 0xf5cb32)
  }
}
function highWing(a, b, index) {
  const mid = (a + b) / 2,
    y = 38.35
  const rear = (u) => west(u) + (index % 2 ? 0.88 : 0.15)
  const end = (u) => east(u) - (index === 2 ? 1.52 : 0.286)
  const height = 44.625
  const [back, right, front, left] = volume(a, b, rear, end, y, height, concrete, 0xbfb6a9)
  for (let wall of [back, right, front, left]) band(wall, height - 0.21, 0.252, 0.218, concrete)
  bedrooms(back, y + 0.16, 2, 2.965, index % 2 === 0)
  if (index === 0) bedrooms(left, y + 0.12, 2, 6.4, true)
  if (index === 6) bedrooms(right, y + 0.12, 2, 3.241)
  // Deep, double-height aluminium reveals behind the pale outer shell.
  const n = Math.round(front.w / 5.78)
  const pitch = front.w / n
  for (let j = 0; j < n; j++) {
    const u = pitch * (j + 0.5 - n / 2)
    const dark = (j + index * 2) % 5 === 1
    const wall = elevation(front.p(u - pitch * 0.494, 0.014), front.p(u + pitch * 0.494, 0.014))
    if (dark) {
      wall.box(0, y + 0.292, 0.055, pitch - 0.558, 5.758, 0.103, bronze)
      bedrooms(wall, y + 0.127, 2, 2.682, true)
    } else {
      bedrooms(wall, y + 0.128, 2, 4.59)
      if (index < 3)
        for (let k = 0; k < 11; k++)
          wall.box(-1.993 + 0.126 * k, y + 0.29, 0.249, 0.067, 5.737, 0.272, 0xb6aea4)
    }
  }
  // The projecting floor has a visible underside over the shop windows.
  band(front, y, 0.343, 0.274, concrete)
  const setback = [4.06, 2.165, 3.439, 1.68, 2.873, 1.76, 2.681][index]
  const side = [3.61, 1.132, 1.23, 2.44, 1.451, 1.53, 1.61][index]
  const top = volume(
    a + side,
    b - 1.363,
    (u) => rear(u) + 1.184,
    (u) => end(u) - setback,
    height,
    47.327,
    index < 3 ? 0x79685a : 0xb9b1a4,
    [0xc9c3b3, 0xcfc7b8, 0xd0caba][index % 3],
  )
  for (let wall of top) {
    band(wall, 47.234, 0.24, 0.165, concrete)
    band(wall, 47.464, 0.062, 0.212, 0xa39e96)
  }
  for (let wall of [top[1], top[3]]) {
    const n = Math.round(wall.w / 2.9)
    for (let j = 1; j < n; j++) {
      const x = (j / n - 0.5) * wall.w
      pane(wall, x, 44.979, 0.081, 1.113, 1.982, glass, 2, 2)
      wall.box(x, 44.918, 0.13, 1.21, 0.096, 0.24, recess)
    }
  }
  for (let j = 0; j < 3; j++) {
    const u = (j - 1) * front.w * 0.267
    if (j !== index % 3) planter(front, u, 44.633, -0.824, 2.088, 0.764)
    front.box(u + 2.67, 44.633, -setback * 0.532, 0.134, 1.513, setback - 0.22, 0xe5dfd1)
  }
  for (let wall of [top[0], top[2]]) {
    const n = Math.floor(wall.w / 3.02)
    for (let j = 0; j < n; j++) {
      const u = ((j + 0.5 - n / 2) * wall.w) / n
      pane(wall, u, 44.91, 0.072, 1.484, 2.109, glass, 2, 2)
      wall.box(u, 44.881, 0.132, 0.074, 2.153, 0.11, recess)
    }
  }
  for (let wall of [front, back]) {
    for (let h of [0.092, 0.919]) wall.box(0, height + h, -0.167, wall.w, 0.056, 0.068, metal)
    const n = Math.ceil(wall.w / 1.521)
    for (let k = 0; k <= n; k++) wall.box((k / n - 0.5) * wall.w, height, -0.167, 0.049, 0.956, 0.053, metal)
  }
  const v = rear(mid) + [6.17, 8.34, 5.68, 6.16, 7.29, 5.88, 4.13][index]
  const equip = mid + [0.416, 1.33, -2.697, -1.59, 0.32, -1.36, 0.2][index]
  // Roof hatches, service runs and ventilation groups seen from above.
  const d = end(mid) - setback - rear(mid) - 1.184
  const w = b - a - side - 1.363
  for (let j = 0; j < Math.floor(w / 3); j++)
    f.box(a + side + 1.13 + 3 * j, 47.327, v, 0.057, 0.031, Math.min(5.5, d * 0.69), 0x9a9489)
  f.box(equip, 47.338, v + 1.466, 10.68, 0.069, 0.502, 0xa19e95)
  if (d > 12) {
    const rearRow = v + 4.666
    for (let k = 0; k < 4; k++) {
      const u = mid + 2.691 * k - 3.74
      f.box(u, 47.336, rearRow, 2.512, 0.233, 1.635, 0x9f9c93)
      f.box(u, 47.561, rearRow, 2.331, 0.059, 1.489, 0x808c91)
      f.box(u, 47.622, rearRow, 0.061, 0.04, 1.49, 0xd3d0c4)
    }
  }
  f.box(equip - 1.77, 47.32, v, 4.39, 0.856, 3.268, recess)
  f.box(equip - 1.77, 48.16, v, 4.518, 0.111, 3.411, 0x968e83)
  for (let k = 0; k < 1 + (index % 3); k++) vent(f, equip + 1.91 + 2.07 * k, 47.35, v, 1.538, 1.987)
  tier(1)
  for (let s of [-1, 1])
    beam(f.point(equip, 47.468, v + s * 0.3), f.point(equip + 3.12, 47.468, v + s * 0.3), 0.096, shadow, 7)
  tier(0)
}

export function kaelis(person) {
  const breaks = [-105, -89.41, -71.8, -49.662, -28.2, -5.7, 13.56, 32.4, 51.8]
  for (let i = 1; i < breaks.length; i++) {
    const a = breaks[i - 1],
      b = breaks[i]
    const steps = i === 3,
      front = (u) => (steps ? 21.1 : east(u) - 3.64)
    const [back, right, shops, left] = volume(a, b, west, front, 25.1, 38.35, recess, 0xa7a196)
    street(back, a, b)
    gallery(shops, i === 6 || i === 8)
    if (i === 1 || i === 8) {
      const side = i === 1 ? left : right
      gallery(side, false)
      bedrooms(side, 26.681, 2, 3.054)
    }
    const walk = (u) => (steps ? 23.09 : east(u) + 1.82)
    const p = (u, v) => f.point(u, deck, v)
    paving(p(a, front(a)), p(b, front(b)), p(b, walk(b)), p(a, walk(a)))
    quad(
      p(a, walk(a)),
      p(b, walk(b)),
      f.point(b, deck - 0.56, walk(b)),
      f.point(a, deck - 0.56, walk(a)),
      recess,
    )
    if (steps) {
      // The lower landing is open beneath the centre of the arcade.
      paving(
        f.point(a, 26.762, 21.108),
        f.point(b, 26.753, 21.108),
        f.point(b, 26.73, 27.24),
        f.point(a, 26.73, 27.24),
      )
      for (let u = a; u <= b; u += 1.349) post(...f.point(u, deck, 22.955), 0.044, 1.065, metal)
      for (let h of [0.12, 0.59, 1.05])
        beam(f.point(a, deck + h, 22.955), f.point(b, deck + h, 22.955), 0.044, metal)
    } else {
      const mid = (a + b) * 0.5
      if (i !== 4 && i !== 5) planter(f, mid - 3.23, deck + 0.012, east(mid - 3.23) - 0.804, 2.32, 0.821)
      person(...f.p(mid, east(mid) - 1.63), deck)
    }
  }
  const high = [-105, -83.73, -55.1, -31.2, -7.11, 13.32, 32.89, 51.8]
  for (let i = 1; i < high.length; i++) {
    const a = high[i - 1],
      b = high[i]
    highWing(a + (i === 1 ? 0 : 1.158), b - (i === 7 ? 0 : 1.158), i - 1)
    if (i === 7) continue
    const [back, , front] = volume(
      b - 1.16,
      b + 1.16,
      (u) => west(u) + 2,
      (u) => east(u) - 2.87,
      38.35,
      44.533,
      bronze,
      shadow,
    )
    for (let w of [front, back]) curtain(w, 38.47, 5.874, 2, 2)
  }
  tier(0)
}
