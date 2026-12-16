import { frame, quad, polygon, beam, post, tier, g, tint } from './mesh.mjs'
import {
  courtUV,
  berlioz as low,
  belvedere as high,
  promenade,
  garden,
  lowerWalk,
  boulevard,
  bendStart,
  tunnel,
} from './corum-levels.mjs'
import { streetHeight } from './bonne-nouvelle.mjs'
const f = frame(188.55, -457.02, 0.151),
  p = f.point,
  b = f.box
const limestone = 0xc5b49a,
  coping = 0xe2d2b9,
  iron = 0x424343,
  paving = 0xd6c5ac,
  rose = 0xc49e8d,
  basalt = 0x6e6560
const mix = (a, b, t) => a + (b - a) * t
function slab(l, r, v, z, h, col = paving, m = 87, k = h) {
  quad(
    p(l, h, v),
    p(r, h, v),
    p(r, k, z),
    p(l, k, z),
    col,
    m,
    l % 16,
    v % 16,
    (l % 16) + r - l,
    (v % 16) + z - v,
  )
}
function wall(l, v, r, z, y, h, k = h, col = limestone, m = 250) {
  quad(p(l, y, v), p(r, y, z), p(r, k, z), p(l, h, v), col, m)
}
function rail(u, v, x, z, h, k = h) {
  const n = Math.ceil(Math.hypot(x - u, z - v) / 1.48)
  for (let i = 0; i <= n; i++) {
    const t = i / n
    post(...p(mix(u, x, t), mix(h, k, t) - 0.08, mix(v, z, t)), 0.041, 1.14, iron, 5)
  }
  for (let r of [0.2, 0.55, 1.03]) beam(p(u, h + r, v), p(x, k + r, z), r === 1.03 ? 0.043 : 0.025, iron, 5)
}
function lantern(x, z, y) {
  post(...p(x, y - 0.12, z), 0.105, 4.83, iron, 8, 0.063)
  post(...p(x, y, z), 0.175, 0.48, basalt)
  post(...p(x, y + 4.65, z), 0.171, 0.33, 0xffe3ab, 9, 0.28)
  post(...p(x, y + 4.98, z), 0.39, 0.138, iron, 10, 0.098)
}
function bench(x, z, h) {
  for (const t of [-0.76, 0.76]) b(x, h, z + t, 0.46, 0.378, 0.132, iron)
  for (let j = 0; j < 5; j++) b(x + 0.114 * (j - 2), h + 0.37, z, 0.098, 0.06, 2.23, 0x91644b)
  for (let i of [0, 1]) b(x - 0.248, h + 0.55 + i * 0.167, z, 0.071, 0.134, 2.19, 0x966c50)
  for (let s of [-1, 1]) b(x - 0.249, h + 0.14, z + s * 0.74, 0.073, 0.622, 0.081, iron)
}
// Low, broken planting rather than opaque rectangular blocks around each tree.
function bed(x, z, w, d, h) {
  b(x, h - 0.2, z, w, 0.39, d, 0x948570, 250)
  b(x, h + 0.16, z, w + 0.08, 0.109, d + 0.08, coping)
  b(x, h + 0.258, z, w - 0.34, 0.026, d - 0.34, 0x66643b, 86)
  const count = Math.ceil(w * d * 1.21)
  for (let i = 0; i < count; i++) {
    const t = 0.5 + 0.49 * Math.sin(3.21 * i + x + z),
      r = Math.min(w * 0.28, d * 0.28, 0.32 + 0.31 * t)
    const u = x + (w - 2 * r - 0.35) * (((i * 0.618) % 1) - 0.5),
      v = z + (d - 2 * r - 0.35) * (((i * 0.319) % 1) - 0.5)
    post(
      ...p(u, h + 0.27, v),
      r * 0.7,
      0.18 + t * 0.36,
      tint(i % 4 ? 0x657533 : 0x495d33, 0.83 + 0.33 * t),
      6,
      r,
    )
    post(...p(u, h + 0.45 + t * 0.36, v), r, 0.16 + 0.23 * t, i % 5 ? 0x788a44 : 0x909d62, 6, 0.16)
  }
}
function stair(l, r, v, z, h, k, runs, n, landing, base, centre = false) {
  const tread = (v - z - landing * (runs - 1)) / (runs * n),
    rise = (h - k) / (runs * n)
  for (let j = 0; j < runs; j++) {
    const a = v - j * (n * tread + landing),
      y = h - j * n * rise,
      end = a - n * tread,
      foot = y - rise * n
    for (let i = 0; i < n; i++) {
      const e = a - i * tread,
        top = y - (i + 1) * rise
      b(
        (r + l) / 2,
        base,
        e - tread / 2,
        r - l,
        top - base,
        tread + 0.005,
        i === 0 || i === n - 1 ? 0xb49d88 : 0xd2bda6,
        250,
      )
      slab(l, r, e - tread, e - 0.012, top + 0.012, i === n - 1 ? 0xbeab97 : 0xd5c2aa, 87)
      slab(l, r, e - tread, e - tread + 0.058, top + 0.026, 0x998c7e, 86)
    }
    if (j + 1 < runs) {
      b((r + l) / 2, base, end - landing / 2, r - l, foot - base - 0.012, landing, limestone, 250)
      slab(l, r, end, end - landing, foot, paving)
    }
    for (let u of [l + 0.15, r - 0.15, ...(centre ? [(l + r) / 2] : [])]) {
      rail(u, a, u, end, y, foot)
      if (j + 1 < runs) rail(u, end, u, end - landing, foot)
    }
    slab(l + 0.21, r - 0.21, a + 0.24, a + 0.63, y + 0.028, 0xebd6ac, 88)
  }
}
function foundation(x, z, u, v, top, bottom) {
  b((x + u) / 2, bottom, (z + v) / 2, u - x, top - bottom - 0.044, v - z, limestone, 250)
  slab(x, u, z, v, top)
}
// These two CityGML shells are half-buried parking decks. Stop their shared
// lid at the break of the steps. The street-facing edge stays on its survey line.
export function terraceBuilding(id, faces) {
  if (houses.includes(id)) return streetHouse(id, faces)
  if (villas.includes(id)) return villa(id, faces)
  if (id !== 'B145609' && id !== 'B145610') return false
  for (const [k, rings] of faces) {
    if (k === 'G') continue
    const paths = rings.map((r) =>
      r.map(([x, y, z]) => {
        let [u, v] = courtUV(x, z)
        v = Math.max(v, id === 'B145609' || u > -34.26 ? -54.96 : -85.89)
        return p(Math.max(-45.26, u), Math.min(y, 38.52), v)
      }),
    )
    let [a, c] = paths[0],
      axis = Math.abs(a[0] - c[0]) < Math.abs(a[2] - c[2]) ? 2 : 0
    polygon(
      paths,
      (q) => (k === 'W' ? [q[axis], q[1]] : [q[0], q[2]]),
      k === 'W' ? limestone : 0xc7bba9,
      250,
    )
  }
  return true
}
function terraces(person) {
  // Avenue of flags, full width of the walk and the quiet allée on the west.
  for (const [x, u, color] of [
    [-45.4, -34.3, 0xd9cbb3],
    [-34.3, -20.2, 0xc9b590],
    [-20.2, -3.24, paving],
  ]) {
    slab(x, u, -55, 0, high, color)
    for (let j = 0; j < 5; j++) {
      const a = j * 5,
        d = a + 5
      slab(
        x,
        Math.min(-8, u),
        Math.max(0.219, a),
        d,
        promenade(Math.max(0.219, a)),
        color,
        87,
        promenade(d),
      )
    }
    slab(x, Math.min(-8, u), 0, 0.219, high, color, 87, promenade(0.219))
    for (let v = -53; v < 0; v += 7.98) slab(x, u, v, v + 0.176, high + 0.016, 0xb6a592)
  }
  slab(-3.24, 0, -3.3, 0.219, high)
  slab(-8, -3.24, 0, 0.219, high)
  // Landing below the first flight, recessed passage, and the entrance.
  slab(-3.24, 0.33, -55, -10.43, low, rose)
  slab(-18.1, 0.33, -71, -55, low, rose)
  slab(-25.7, 0.33, -98.7, -71, low, rose)
  for (let i = 0; i < 8; i++) {
    const z = -94 + i * 5.055
    slab(z < -71 ? -25.7 : -18.1, 0, z, z + 0.23, low + 0.021, 0x997a6d)
  }
  for (let u of [-2.58, -10.8, -16.2]) slab(u, u + 0.134, -98.7, -55, low + 0.022, 0xa58879)
  wall(-3.24, -55, -3.24, -3.23, 33.91, high, high, rose, 25)
  rail(-3.24, -55, -3.24, -3.23, high)
  wall(-18.1, -55, -3.24, -55, 34.22, high, high, rose, 25)
  rail(-14.6, -55, -3.24, -55, high)
  // Cantilever landing joining the existing long footbridge.
  foundation(-18.1, -63.45, -14.59, -55, high, 34.84)
  rail(-18, -63.42, -14.62, -63.42, high)
  rail(-14.62, -59.2, -14.62, -55, high)
  rail(-18.02, -63.45, -18.02, -55, high)
  bed(-16.3, -57.01, 2.33, 2.81, high)
  for (const u of [-41.7, -23.13]) {
    for (let i = 0; i < 6; i++) {
      const v = -44.66 + i * 8
      bed(u, v, 3.95, 5.46, high)
      if (i % 2) bench(u + 2.58, v, high)
    }
    for (let z of [-51, -27, -3]) lantern(u + 2.36, z, high)
  }
  for (let u of [-39.18, -25.65, -20.72, -8.82, -3.58])
    slab(u - 0.12, u + 0.12, -55, -0.05, high + 0.028, u === -8.82 ? 0x9c796b : 0xb4a38f)
  for (let i = 0; i < 44; i++) {
    const u = -19.52 + 14.87 * ((i * 0.379) % 1),
      v = -52.67 + 50.29 * ((i * 0.773) % 1)
    if (Math.abs(u + 8.77) > 0.55) person(...f.p(u, v), high, true)
  }
  // Stair heads, side gardens, and intermediate landing at Berlioz.
  foundation(-45.4, -85.9, -34.3, -55, high, 30.01)
  rail(-34.39, -55, -34.39, -85.8, high)
  rail(-45.37, -85.8, -34.39, -85.8, high)
  bed(-42.12, -64.1, 2.8, 13.96, high)
  for (let v of [-81.7, -73.9, -57]) bench(-35.26, v, high)
  stair(-34.3, -27.4, -55, -71, high, low, 3, 8, 2.47, 29.68, true)
  stair(-25.7, -18.1, -55, -71, high, low, 3, 8, 2.47, 30, true)
  for (let j = 0; j < 8; j++) {
    const z = -55 - 2 * j,
      h = high - (j * (high - low)) / 8
    b(-26.55, 29.7, z - 1, 1.7, h - 29.7, 2, limestone, 250)
    bed(-26.55, z - 1, 1.62, 1.94, h)
  }
  rail(-18.11, -63.48, -18.11, -71, 37.04, low)
  slab(-34.3, -25.7, -73, -71, low)
  wall(-25.7, -98.7, -25.7, -73, 27.07, low)
  rail(-25.62, -98.7, -25.62, -73, low)
  stair(-34.3, -25.7, -73, -87, low, 30.28, 3, 9, 1.6, 29.6, true)
  for (let z of [-77, -91]) {
    bed(-22.64, z, 3.19, 9.24, low)
    bench(-20.47, z, low)
    lantern(-24.91, z, low)
  }
  for (let i = 0; i < 14; i++) person(...f.p(-12.5 + 4.17 * Math.sin(i * 3.58), -72 - i * 1.72), low, true)
}
function stationWalk(person) {
  // Below the bridge, two parallel flights descend around a planted spine.
  const bottom = 27.24
  for (let [l, r] of [
    [-25.7, -19.3],
    [-14.72, -9.26],
  ])
    stair(l, r, -98.7, -126, low, bottom, 5, 9, 2.04, 26.14)
  for (let i = 0; i < 15; i++) {
    let v = -98.7 - 1.82 * i,
      h = mix(low, bottom, (i + 0.15) / 15)
    b(-17.01, 26, v - 0.91, 4.58, h - 26, 1.82, limestone, 250)
    bed(-17.01, v - 0.91, 4.5, 1.78, h)
  }
  for (let x of [-25.7, -9.26]) wall(x, -98.7, x, -126, 20.1, low, bottom, rose, 25)
  // The lift has a stop at entrance level, one at the elevated bridge,
  // and a plinth extending to the service court.
  foundation(-9.26, -106.36, 0.08, -98.7, low, 26.2)
  b(-7.72, 20.13, -108.26, 3.04, 8.74, 3.71, 0x574947, 25)
  wall(-6.13, -106.36, 0.08, -106.36, 20, low, low, rose, 25)
  wall(-6.16, -106.36, -6.16, -98.7, 20, low, low, rose, 25)
  rail(-9.14, -106.24, -9.14, -98.73, low)
  for (let z of [-106.3, -110.19]) {
    b(-7.72, 34.97, z, 2.73, 2.95, 0.15, iron)
    for (let s of [-1, 1]) b(-7.72 + s * 0.582, 35.11, z, 1.119, 2.66, 0.2, 0x56777d, 52)
  }
  slab(-9.26, 0.1, -175, -106.36, 20.56, 0x746f69, 86, 20.64)
  wall(-9.26, -106.36, 0.14, -106.36, 20.23, 34.98, 34.98, rose, 25)
  for (const u of [-8.96, -0.61]) slab(u, u + 0.31, -175, -106.36, 20.59, 0xb5a396, 87, 20.68)
  for (let j = 0; j < 9; j++) slab(-5.04, -4.91, -168 + j * 7, -166 + j * 7, 20.67, 0xe1d5be)
  b(-4.09, 20.58, -106.52, 3.61, 4.63, 0.28, 0x352e2d, 74)
  b(-4.09, 25.23, -106.68, 3.92, 0.148, 0.93, iron)
  // Close the northern corner of the intermediate landing.
  wall(-25.7, -98.7, -9.26, -98.7, 25, low, low, rose, 25)
  for (let v of [-163, -152, -140, -126]) {
    let z = v === -163 ? -152 : v === -152 ? -140 : v === -140 ? -126 : -126
    if (v === z) continue
    const y = lowerWalk(v),
      k = lowerWalk(z)
    slab(-25.7, -9.26, v, z, y, 0xc9bca7, 87, k)
    for (let x of [-25.7, -9.26]) {
      wall(x, v, x, z, 20, y, k, 0xbd9f89)
      if (x > -11 || v < -151) rail(x, v, x, z, y, k)
    }
    for (let x of [-23.62, -17.12, -11.08]) slab(x, x + 0.174, v, z, y + 0.021, basalt, 86, k + 0.021)
  }
  for (let i = 0; i < 24; i++) {
    let v = -126.4 - i * 1.441,
      u = -17.1 + 6.66 * Math.sin(i * 1.7)
    if (v > -159.6) person(...f.p(u, v), lowerWalk(v), true)
  }
  for (let x of [-23.46, -11.04]) {
    lantern(x, -138, lowerWalk(-138))
    lantern(x, -150, lowerWalk(-150))
  }
  for (let [l, r] of [
    [-25.7, -23.11],
    [-18.5, -15.18],
    [-10.61, -9.26],
  ]) {
    foundation(l, -173.56, r, -163, 21.79, 20.33)
    wall(l, -163, r, -163, 20.3, 26.68)
    rail(l, -163, r, -163, 26.68)
  }
  for (let [l, r] of [
    [-23.11, -18.5],
    [-15.18, -10.61],
  ]) {
    stair(l, r, -163, -173.56, 26.68, 21.79, 2, 14, 1.32, 20.39)
  }
  slab(-25.7, -9.26, -173.56, -176.8, 21.79)
  bench(-22.02, -142, lowerWalk(-142))
}
// Intersect the offset edges at each bend, keeping shared vertices between
// road, gutter, upstand and footway even around the tight northern elbow.
function ribbon(path, outlet) {
  const normals = path.slice(1).map(([x, z], i) => {
    const [a, b] = path[i],
      d = Math.hypot(x - a, z - b)
    return [(b - z) / d, (x - a) / d]
  })
  const joints = path.map(([x, z, h], i) => {
    const [a, b] = normals[i - 1] || normals[0],
      [c, d] = normals[i] || normals.at(-1)
    const cos = 1 + a * c + b * d
    return (w, y = 0) => p(x + (w * (a + c)) / cos, h + y, z + (w * (b + d)) / cos)
  })
  if (outlet) joints.push(outlet)
  return (l, r, y, k, col, m, start = 0, end = joints.length - 1) => {
    for (let i = start; i < end; i++) {
      const a = joints[i],
        b = joints[i + 1],
        s = path[i],
        t = path[i + 1]
      quad(
        a(l, y),
        a(r, k),
        b(r, k),
        b(l, y),
        col,
        m,
        0,
        0,
        Math.hypot(l - r, k - y),
        t ? Math.hypot(t[0] - s[0], t[1] - s[1]) : 4,
      )
    }
  }
}
// Narrow onto the existing lane at En Barrat. The last cross-section
// follows an entire row of the two-metre terrain grid, including its camber.
function enBarrat(w, y) {
  const x = 92 + w * (Math.abs(w) <= 2.92 ? 2 / 2.92 : 4 / 5.69)
  return [x, g(x, -612) + (y < 0 ? y : 0), -612]
}
function road(path, isTunnel) {
  if (!isTunnel) path = [...path, [...courtUV(92.22, -607.96), 27.586]]
  const strip = ribbon(path, isTunnel ? null : enBarrat),
    w = isTunnel ? 3.26 : 2.92
  if (isTunnel) strip(-w, w, 0, 0, 0x706e6b, 86)
  else {
    // The middle of the terrain row is lower than the line between kerbs.
    strip(-w, 0, 0, 0, 0x706e6b, 86)
    strip(0, w, 0, 0, 0x706e6b, 86)
  }
  for (let s of [-1, 1]) {
    strip(s * (w - 0.39), s * (w - 0.27), 0.019, 0.019, 0xe6e1c8, 86, 0, path.length - 1)
    strip(s * (w - 0.2), s * w, 0.012, 0.012, 0x8e877c, 86)
    strip(s * w, s * w, 0, 0.122, limestone, 250)
    strip(s * w, s * (w + 0.22), 0.122, 0.122, coping, 87)
    strip(s * (w + 0.22), s * (isTunnel ? 4.02 : 5.69), 0.121, 0.121, isTunnel ? 0x948879 : 0xc9bdab, 87)
    const t = s * (isTunnel ? 4.015 : 5.686)
    strip(t, t, -4, 0.12, limestone, 250)
    if (isTunnel) {
      strip(t, t, 0.11, 2.53, 0xb8aa97, 250, 5)
      strip(t, t + s * 0.37, 2.53, 2.53, coping, 87, 5)
    }
  }
  if (isTunnel) strip(-0.068, 0.068, 0.018, 0.018, 0xefe7cf, 86)
  for (let i = 1; i < path.length; i++) {
    const [x, z, y] = path[i - 1],
      [a, d, h] = path[i],
      n = Math.floor(Math.hypot(a - x, d - z) / 5)
    for (let j = 0; j < n; j++) {
      const t = (j + 0.5) / n
      if (isTunnel) continue
      const r = frame(...f.p(mix(x, a, t), mix(z, d, t)), 0.151 + Math.atan2(d - z, a - x))
      const k = mix(y, h, t) - (0.78 * (h - y)) / Math.hypot(a - x, d - z)
      quad(
        r.point(-0.78, k + 0.024, 0),
        r.point(0.78, k + 0.024 + ((h - y) * 1.56) / Math.hypot(a - x, d - z), 0),
        r.point(0.78, k + 0.024 + ((h - y) * 1.56) / Math.hypot(a - x, d - z), 0.122),
        r.point(-0.78, k + 0.024, 0.122),
        0xeee6d3,
      )
    }
  }
}
function bonneNouvelle() {
  road(boulevard.slice(bendStart), false)
  road(tunnel, true)
  // Face of the parking terrace and the raised passage over the boulevard.
  wall(-45.4, -85.9, -45.4, 0, 29.73, high)
  wall(-34.3, -85.87, -25.7, -85.87, 28, 30.26)
  // A dark reveal along the stone capping helps distinguish the retaining wall.
  for (let z = -95; z < -19; z += 3.73)
    if (z < -82 || z > -74) {
      b(-56.59, 40.07, z, 0.28, 0.203, 3.738, 0xa99a83)
      b(-56.57, 40.29, z, 0.349, 0.19, 3.744, coping)
    }
  wall(-45.4, 0, -45.4, 26, 35.49, high, promenade(26))
  for (let v of [-90.9, -81, -68.7, -56, -44, -34, -21.4]) {
    const x = -56.43,
      h = 36.1 + v * 0.049
    b(x, h + 0.86, v, 0.161, 0.213, 2.762, limestone, 250)
    b(x, h + 1.16, v, 0.168, 1.53, 1.88, 0x66584e, 74)
    for (let e of [-1, 1]) b(x, h + 1.031, v + e * 1.084, 0.217, 1.97, 0.274, coping, 250)
    b(x, h + 2.91, v, 0.235, 0.29, 2.519, coping, 250)
  }
  for (let v = -84; v < 21; v += 4.61) {
    let h = promenade(v),
      j = 34 + v * 0.048
    b(-45.55, j - 3, v, 0.32, h - j + 3.05, 0.416, limestone, 250)
    b(-45.56, h - 0.34, v, 0.39, 0.238, 4.64, coping)
  }
  for (let [v, z] of [
    [-85.9, -79.85],
    [-75.76, 0],
  ])
    rail(-45.35, v, -45.35, z, high)
  rail(-45.35, 0, -45.35, 24, high, promenade(24))
  const tread = 11.3 / 9
  for (let i = 0; i < 9; i++) {
    const x = -56.7 + i * tread,
      y = garden(-77.81) + (high - garden(-77.81)) * i / 8
    b(x + tread/2, y - 0.677, -77.81, tread, 0.65, 4.094, 0xb6a698, 250)
    slab(x, x + tread, -79.86, -75.76, y)
    b(x+tread-.042,y-.109,-77.81,.093,.122,4.1,coping)
  }
  for (let v of [-79.79, -75.84]) rail(-56.7,v,-45.4,v,garden(-77.81),high)
  for (let [x, y] of [
    [-56.7, 40.51],
    [-45.61, 39.06],
  ])
    for (let z of [-79.61, -76.01]) b(x, 31, z, 0.89, y - 31, 0.67, limestone, 250)
  // Upper garden, carriage gate and the line of low buildings against its wall.
  for (let [v, z] of [
    [-99, -38],
    [-38, -16.08],
    [-16.08, -6],
    [-6, 60.46],
  ]) {
    const r = v < -16.08 ? -56.7 : -65.87,
      h = garden(v),
      k = garden(z)
    slab(-106, r, v, z, h, 0x82914e, 123, k)
    wall(r, v, r, z, 30, h, k)
    if (r === -56.7) {
      for (let i = v + 0.91; i < z; i += 4.6) {
        if (i > -81 && i < -75) continue
        b(r + 0.1, 31.32, i, 0.294, garden(i) - 31.28, 0.388, limestone, 250)
      }
    }
  }
  wall(-106, -99, -56.7, -99, 28, 40.46)
  wall(-106, 60.46, -65.87, 60.46, 35, 42.47)
  for (let [v, z] of [
    [-98.9, -79.9],
    [-75.72, -38],
    [-38, -16.1],
  ]) {
    wall(-56.72, v, -56.72, z, 40.19, garden(v) + 0.61, garden(z) + 0.61)
    rail(-56.74, v, -56.74, z, garden(v) + 0.53, garden(z) + 0.53)
  }
  for (let v = -93; v < 86; v += 18.65) {
    const y = v < -85.9 ? 36.02 + v * 0.049 : streetHeight(f.p(-46.7, v)[1])
    lantern(-46.7, v, y + 0.11)
  }
  // Parking access and tunnel mouth at two different levels.
  slab(-45.4, -25.7, -87, -102.6, 30.28, 0x9a9186, 86, 30.37)
  slab(-45.4, -34.3, -85.9, -87, 30.28, 0x9a9186, 86)
  wall(-45.4, -102.6, -25.7, -102.6, 22, 30.37)
  wall(-45.4, -102.6, -45.4, -85.9, 27.4, 31.12, 31.89)
  for (let x of [-40.59, -32.88]) {
    const paint = x < -38 ? 0x35536b : 0x873a31
    const y = 30.391
    b(x, y + 0.24, -99.21, 1.796, 0.621, 4.22, paint)
    b(x, y + 0.83, -99.43, 1.643, 0.576, 2.58, 0x28363a, 52)
    b(x, y + 1.396, -99.43, 1.65, 0.111, 2.594, paint)
    for (let s of [-1, 1]) {
      b(x + s * 0.819, y + 0.85, -99.4, 0.061, 0.58, 0.126, paint)
      for (let z of [-100.64, -97.93]) b(x + s * 0.883, y, z, 0.209, 0.543, 0.574, 0x302b27)
      b(x + s * 0.579, y + 0.59, -97.09, 0.476, 0.164, 0.066, 0xf5edc9)
      b(x + s * 0.579, y + 0.55, -101.33, 0.428, 0.21, 0.067, 0xbe392f)
    }
  }
  for (let j = 0; j < 6; j++)
    slab(-44.47 + j * 2.57, -44.36 + j * 2.57, -101.85, -97.08, 30.39, 0xede4d1, 86, 30.364)
  for (let i = 0; i < 3; i++) {
    const x = -42.97 + i * 3.19
    b(x, 30.28, -85.97, 2.784, 2.47, 0.183, 0x353838, 74)
    b(x, 32.81, -86.19, 3.06, 0.2, 0.656, iron)
  }
  // Over the portal the return slopes gently towards the lower allée.
  const front = [
    [-36.72, -102.47, 30.37],
    [-34.8, -108.65, 29.04],
    [-32.72, -114.57, 28.03],
    [-31.59, -119.06, 27.31],
    [-30.34, -126, 27.24],
  ]
  for (let i = 1; i < front.length; i++) {
    const [a, v, y] = front[i - 1],
      [d, z, k] = front[i]
    quad(p(a, y, v), p(-25.7, y, v), p(-25.7, k, z), p(d, k, z), 0x9a9483, 87, 0, 0, 8, v - z)
    wall(a, v, d, z, 21.86, y, k)
    rail(a, v, d, z, y, k)
    wall(-25.78, v, -25.78, z, 21.2, y, k, 0xb7a58e)
  }
  wall(-30.34, -126, -25.7, -126, 23.7, 27.24)
  wall(-45.4, -102.56, -36.74, -102.56, 22, 30.48)
  rail(-45.42, -102.56, -36.72, -102.56, 30.48)
  // The curved edge returns from the upper road to the garage apron.
  quad(
    p(-46.56, 31.24, -98),
    p(-45.42, 30.37, -98),
    p(-45.42, 30.39, -102.6),
    p(-49.11, 30.97, -102.6),
    0xbeb29e,
    86,
  )
  wall(-49.11, -102.6, -45.42, -102.6, 22.09, 30.97, 30.39)
  for (let v of [-86, -88, -90, -92, -94, -96]) {
    const y = 31.92 + 0.049 * (v + 86),
      k = y - 0.098
    quad(
      p(-45.29, y, v),
      p(-41.84, 30.32, v),
      p(-41.84, 30.32, v - 2),
      p(-45.29, k, v - 2),
      0xc1b296,
      87,
      0,
      0,
      3.45,
      2,
    )
  }
  const gate = frame(...f.p(-34.79, -108.65), 0.151 + 0.325)
  gate.box(0, 22.1, 0, 0.85, 6.86, 12.4, limestone, 250)
  gate.box(-0.46, 22.9, 0, 0.164, 4.54, 8.09, 0x242526)
  for (let z of [-4.02, 4.02]) gate.box(-0.586, 22.88, z, 0.475, 5.06, 0.449, coping, 250)
  gate.box(-0.6, 27.55, 0, 0.651, 0.44, 8.45, coping)
  for (let j = 0; j < 5; j++) gate.box(-0.599, 27.06, -3.21 + j * 1.6, 0.144, 0.075, 0.746, 0xffd8a1, 24)
}
export const gardenTrees = []
for (let i = 0; i < 39; i++) {
  const x = -95.56 + (i % 4) * 7.38 + Math.cos(i * 1.18) * 2.98,
    z = -58.4 + Math.floor(i / 4) * 12.11 + 3.67 * Math.sin(i * 1.465)
  if (x > -90 && x < -76 && z > -25 && z < 23) continue
  gardenTrees.push([...f.p(x, Math.max(-55.83, z)), 8.9 + 3 * Math.sin(i * 0.95)])
}
export function corumLandscape(person) {
  tier(0)
  terraces(person)
  stationWalk(person)
  bonneNouvelle()
  eastGarden(person)
}

// The roof steps of the five low structures along Bonne-Nouvelle rise
// out of the garden retaining wall. Do not flatten the higher returns.
const houses = ['B140346', 'B140373', 'B140358', 'B140337', 'B140374']
const villas = [
  'B141912',
  'B142335',
  'B142099',
  'B142340',
  'B142389',
  'B106713',
  'B106783',
  'B106706',
  'B106717',
]
function masonry(rings, col, m = 250) {
  const a = rings[0][0],
    q = rings[0].find((v) => Math.hypot(v[0] - a[0], v[2] - a[2]) > 0.02)
  if (!q) return
  const j = Math.abs(a[0] - q[0]) > Math.abs(a[2] - q[2]) ? 0 : 2
  polygon(rings, (v) => [v[j], v[1]], col, m)
}
function streetHouse(id, faces) {
  const i = houses.indexOf(id),
    bounds = [-16.08, 0.28, 15.36, 26.88, 44.38, 60.45]
  const v = bounds[i],
    z = bounds[i + 1],
    w = z - v
  const front = frame(...f.p(-56.61, (v + z) / 2), 0.151 - Math.PI / 2)
  const stone = [0xc8b59c, 0xd5c4a9, 0xcbbb9e, 0xd8c5a6, 0xcbb9a5][i]
  for (const [k, rings] of faces) {
    if (k === 'W') masonry(rings, stone)
    if (k === 'R') {
      const high = Math.max(...rings[0].map((q) => q[1])) > 43
      polygon(rings, ([x, y, z]) => [x, z], high ? 0xba896f : 0xbdad95, high ? 1 : 250)
    }
  }
  const top = 41.96
  front.box(0, top - 0.26, -0.07, w, 0.23, 0.54, limestone, 250)
  front.box(0, top - 0.04, -0.14, w, 0.14, 0.78, coping)
  front.box(0, top + 0.06, -0.34, w, 0.49, 0.42, limestone, 250)
  front.box(0, top + 0.51, -0.34, w, 0.14, 0.54, coping)
  const n = Math.round(w / 4)
  for (let j = 0; j <= n; j++) {
    let a = (j / n - 0.5) * w
    front.box(a, 35, -0.16, 0.396, 6.91, 0.526, stone, 250)
    front.box(a, 41.29, -0.12, 0.562, 0.24, 0.559, coping)
    front.box(a, 41.52, -0.12, 0.687, 0.15, 0.617, limestone)
    if (j === n) continue
    let x = a + w / (2 * n)
    front.box(x, 40.88, -0.018, 0.91, 0.43, 0.172, basalt)
    for (let t = 0; t < 8; t++) front.box(x - 0.4 + t * 0.113, 40.84, 0.071, 0.042, 0.493, 0.046, iron)
    front.box(x, 41.34, 0.014, 1.16, 0.133, 0.26, coping)
  }
  for (let j = 0; j < 2; j++) {
    const a = v + w * (0.287 + j * 0.427)
    bed(-63.41, a, 2.56, 2.68, top)
  }
  return true
}
// Houses on the far side of the tram. Keep every wing, hip and ridge.
function villa(id, faces) {
  const i = villas.indexOf(id) % 5
  const col = [0xe2cab1, 0xe1cbac, 0xe5d7bf, 0xd9b999, 0xf2daba][i],
    shutters = [0x698078, 0x867768, 0x65777d, 0x6d7360, 0x8e6754][i]
  for (const [k, rings] of faces) {
    if (k === 'G') continue
    if (k === 'R') {
      polygon(rings, ([x, y, z]) => [x, z], i % 2 ? 0xc78b6d : 0xbb7960, 1)
      const r = rings[0]
      for (let j = 0; j < r.length; j++) {
        const a = r[j],
          d = r[(j + 1) % r.length]
        if (Math.hypot(a[0] - d[0], a[2] - d[2]) > 1.01)
          beam(a, d, 0.095, Math.abs(a[1] - d[1]) < 0.18 ? 0xd5a98c : 0xb97254, 6)
      }
      continue
    }
    masonry(rings, col, 0)
    const r = rings[0],
      y = Math.min(...r.map((q) => q[1]))
    const ground = r.filter((q) => q[1] - y < 0.05)
    if (ground.length !== 2 || y > 23.1) continue
    const [x, , z] = ground[0],
      [a, , d] = ground[1]
    const w = Math.hypot(x - a, z - d)
    if (w < 2.76) continue
    const height = Math.min(...r.filter((q) => q[1] > y + 0.2).map((q) => q[1])) - y
    const floors = height > 5.14 ? 2 : 1,
      bays = Math.max(1, Math.round(w / 3.22))
    const angle = Math.atan2(d - z, a - x)
    const ctr = faces.find((q) => q[0] === 'G')[1][0]
    const sign = Math.sign(
      ctr.reduce((s, [u, , v]) => s + (x - u) * -Math.sin(angle) + (z - v) * Math.cos(angle), 0),
    )
    const face = frame((a + x) / 2, (z + d) / 2, angle + (sign < 0 ? Math.PI : 0))
    face.box(0, y - 0.58, 0, w, 0.936, 0.24, 0xb7aba1, 250)
    face.box(0, y + height - 0.18, 0, w + 0.28, 0.16, 0.48, 0xf0dac4)
    face.box(0, y + height - 0.29, 0, w, 0.11, 0.32, limestone)
    for (let j = 0; j < bays; j++)
      for (let k = 0; k < floors; k++) {
        const u = w * ((j + 0.5) / bays - 0.5),
          h = y + (k * height) / floors
        const door = k === 0 && j === 0 && w > 7.1
        const sill = h + (door ? 0.11 : 0.73),
          head = h + Math.min(2.48, height / floors - 0.42)
        if (head < sill + 0.76) continue
        face.box(u, sill, 0.063, 1.19, head - sill, 0.13, 0x433731)
        face.box(
          u,
          sill + 0.06,
          0.14,
          1.067,
          head - sill - 0.119,
          0.073,
          door ? shutters : 0x46566b,
          door ? 0 : 52,
        )
        face.box(u, sill - 0.062, 0.111, 1.43, 0.11, 0.348, coping)
        face.box(u, head, 0.1, 1.41, 0.135, 0.22, 0xf5e1c2)
        face.box(u, sill, 0.189, 0.055, head - sill, 0.06, coping)
        face.box(u, head - 0.4, 0.19, 1.071, 0.061, 0.057, coping)
        for (let s of [-1, 1]) {
          face.box(u + s * 0.639, sill, 0.102, 0.105, head - sill, 0.193, coping)
          if (!door) face.box(u + s * 0.945, sill, 0.086, 0.486, head - sill, 0.106, shutters, 74)
        }
      }
    for (let j of [-1, 1])
      face.box(j * (w / 2 - 0.08), y + 0.309, 0.091, 0.139, height - 0.44, 0.184, coping)
  }
  if (villas.indexOf(id) >= 5) return true
  const [x, v, y] = [
    [129.4, -207, 30.51],
    [143.83, -206.13, 30.59],
    [153.58, -201.58, 30.78],
    [162.8, -200, 28.48],
    [176.23, -202.49, 29.19],
  ][i]
  b(x, y - 2.01, v, 0.54, 2.43, 0.69, limestone, 250)
  b(x, y + 0.36, v, 0.675, 0.145, 0.81, coping)
  for (let s of [-1, 1]) post(...p(x, y + 0.501, v + s * 0.17), 0.113, 0.28, 0xa5674a)
  return true
}
function eastGarden(person) {
  const east = (v) => 83 + 0.292 * v
  const pavement = (v) => 40.26 + 0.012 * v - 0.028 * Math.max(0, v - 10)
  for (let [v, z] of [
    [-17.83, -9],
    [-9, 0],
    [0, 10],
    [10, 20],
    [20, 30],
    [30, 34],
  ]) {
    const a = east(v),
      d = east(z),
      y = pavement(v),
      h = pavement(z)
    const x = v < 0 ? 45 : 39.71
    quad(p(x, y, v), p(a, y, v), p(d, h, z), p(x, h, z), 0xc1b6a5, 124)
    wall(a, v, d, z, 29.15, y, h, 0xbca88d)
    rail(a - 0.11, v, d - 0.11, z, y, h)
    if (v >= 0) {
      wall(x, v, x, z, 37.6, y, h)
      if (v >= 20) {
        const a = Math.max(v, 22.24)
        quad(
          p(34, 38.63, a),
          p(x, pavement(a), a),
          p(x, h, z),
          p(34, 38.45, z),
          paving,
          87,
          0,
          0,
          5.7,
          z - a,
        )
      }
    }
    for (let offset of [0.26, 1.44])
      quad(
        p(a - offset, y + 0.02, v),
        p(a - offset - 0.18, y + 0.02, v),
        p(d - offset - 0.18, h + 0.02, z),
        p(d - offset, h + 0.02, z),
        basalt,
      )
  }
  wall(45, -17.82, east(-17.82), -17.82, 31, 40.08)
  for (let z of [-13, -1, 11, 24]) {
    const x = east(z) - 3.67
    bed(x, z, 3.65, 6.14, pavement(z))
    lantern(x - 2.39, z, pavement(z))
    if (z > 0) bench(x - 3.13, z + 1, pavement(z))
  }
  for (let x of [51.8, 64.2]) bed(x, 30.51, 4.42, 5.31, pavement(30.51))
  for (let i = 0; i < 10; i++) {
    const x = 47.18 + i * 2.462
    slab(x, x + 0.073, -17.52, -0.62, pavement(-17.52) + 0.025, basalt, 86, pavement(-0.62) + 0.025)
  }
  // Short lateral stair beside the main steps and the raised tree court.
  for (let i = 0; i < 9; i++) {
    let x = 37.1 + i * 0.29
    b(x, 38.05, 13.48, 0.292, 0.81 + i * 0.184, 17.61, limestone, 250)
  }
  for (let z of [4.74, 10.48, 16.32, 22.23]) rail(37.02, z, 39.7, z, 38.88, 40.34)
  for (let j = 0; j < 14; j++) {
    const u = 46.2 + ((j * 7.481) % 21.2),
      v = -11.8 + ((j * 4.78) % 29.3)
    person(...f.p(u, v), pavement(v), true)
  }
  for (let x of [51.8, 64.2])
    for (let z of [5.1, 18.25]) {
      bed(x, z, 4.51, 6.9, pavement(z))
      bench(x - 2.91, z, pavement(z))
    }
}
