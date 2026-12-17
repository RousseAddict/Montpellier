import { readFileSync } from 'node:fs'
import { frame, post, beam, tier, tri, quad, g } from './mesh.mjs'
import { section } from './ballon-levels.mjs'
import { streets } from './pertuisanes-levels.mjs'
import { lowerStreet } from '../src/pertuisanes.js'
import { planter } from './milhau.mjs'
import { palm } from './botanical.mjs'
import { car } from './vauban.mjs'
import { elevation } from './dressed-stone.mjs'
import { facade } from './polygone-sud.mjs'
import { nameplate } from './ponge.mjs'

const silver = 0xbac0c2,
  iron = 0x42484a,
  kerb = 0xc1b8aa,
  paint = 0xe7e0cc,
  black = 0x252629,
  white = 0xe7e6dd
const level = (x, z) => lowerStreet(x, z, g(x, z))
const signs = [-1, 1]
const paving = ([x, , z]) => [(x - 460) * 0.486, (z - 70) * 0.476]
function pavingSlab(a, b, c, d) {
  tri(a, b, c, 0xb7afa5, 87, paving(a), paving(b), paving(c))
  tri(a, c, d, 0xb7afa5, 87, paving(a), paving(c), paving(d))
}
const otherRoad = (name, [u, , v], space) =>
  Object.entries(streets).some(
    ([k, list]) =>
      k !== name &&
      list.some(([x, z, , w]) => Math.abs(u - x) < w + space && Math.hypot(u - x, v - z) < w + space),
  )

function road(name, path) {
  const secondary = [
    'michelet',
    'tourne',
    'juvénal',
    'passage',
    'boucle',
    'avenue',
    'bayard',
    'bastion',
  ].includes(name)
  const h = name === 'olympie' ? 0.083 : secondary ? 0.014 : 0.046
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1],
      b = path[i],
      w = a[3]
    function strip(d, e, y, t, c, m = 0) {
      const r = [section(a, d, y + h), section(b, d, y + h), section(b, e, t + h), section(a, e, t + h)]
      if (m === 87) pavingSlab(...r)
      else quad(...r, c, m)
    }
    strip(-w, w, 0, 0, name === 'cite' ? 0x666265 : 0x535458, 86)
    if (
      w > 2.8 &&
      name !== 'olympie' &&
      i % 6 < 3 &&
      i > 5 &&
      i < path.length - 4 &&
      !otherRoad(name, section(a, 0), 1.5)
    )
      strip(-0.061, 0.061, 0.016, 0.016, paint)
    for (let s of signs) {
      const edge = s * w
      const middle = section(a, edge).map((v, i) => (v + section(b, edge)[i]) * 0.5)
      if (!(name === 'olympie' && s === 1) && otherRoad(name, middle, name === 'olympie' ? 0.09 : 0.18))
        continue
      strip(s * (w - 0.22), edge, 0.012, 0.012, 0x696a6c, 86)
      const curb = s * (w + 0.162),
        outer = s * (w + (name === 'cite' ? 1.07 : name === 'olympie' ? (s === 1 ? 0.46 : 1.06) : 1.43))
      strip(edge, edge, -0.31, 0.132, kerb)
      strip(edge, curb, 0.132, 0.132, kerb)
      const finish = otherRoad(name, section(a, outer), 0.05) ? curb + s * 0.26 : outer
      strip(curb, finish, 0.123, 0.135, 0, 87)
      strip(finish, finish, 0.135, name === 'cite' ? -2.83 : -0.65, 0x978e82)
      tier(1)
      if (i % 19 === 6) strip(edge - s * 0.35, edge - s * 0.094, 0.026, 0.026, iron)
      if (i % 2 === 1 && name !== 'olympie') strip(curb, curb, 0.116, 0.13, 0x8f8984)
      tier(0)
    }
  }
}
function zebra(name, index) {
  const [x, z, y, w, , dx, dz] = streets[name][index]
  const f = frame(x, z, Math.atan2(dz, dx))
  for (let k = -Math.floor(w - 0.29); k <= Math.floor(w - 0.29); k++)
    f.box(0, y + 0.06, k * 0.927, 3.01, 0.041, 0.478, paint)
  for (let s of signs) f.box(0, y + 0.175, (w + 0.61) * s, 2.41, 0.035, 0.47, 0xd1c9b5, 88)
}
function lantern(x, z, y, angle) {
  const f = frame(x, z, angle)
  post(x, y - 0.14, z, 0.16, 0.95, iron)
  post(x, y, z, 0.101, 5.23, iron, 8, 0.063)
  beam(f.point(0, y + 4.29), f.point(0.71, y + 5.147), 0.04, iron)
  f.box(0.622, y + 5.137, 0, 1.343, 0.088, 0.097, iron)
  f.box(1.41, y + 5.01, 0, 0.76, 0.212, 0.391, iron)
  f.box(1.41, y + 4.968, 0, 0.71, 0.049, 0.34, 0xffebbf)
}
function streetFurniture(person) {
  for (let [name, i] of [
    ['pertuisanes', 33],
    ['pertuisanes', 73],
    ['languedoc', 55],
    ['retour', 72],
    ['monde', 10],
    ['allee', 29],
    ['cite', 77],
    ['languedoc', 137],
  ])
    zebra(name, i)
  for (let [name, path] of Object.entries(streets)) {
    if (name === 'olympie' || path.length < 30) continue
    for (let i = 8; i < path.length - 5; i += 22) {
      const p = path[i],
        s = name === 'pertuisanes' || name === 'retour' ? 1 : -1
      const [x, y, z] = section(p, s * (p[3] + 0.61), 0.17)
      if (
        (name === 'languedoc' && x > 460) ||
        otherRoad(name, [x, y, z], 1.24) ||
        (Math.abs(z - 45 - 0.661 * (x - 424)) < 8 && x < 469) ||
        (x > 452 && z > 66 && z < 89) ||
        (x < 394 && z < 35)
      )
        continue
      lantern(x, z, y, Math.atan2(p[6], p[5]) - s * Math.PI * 0.5)
      if (i % 4 === 0 && !otherRoad(name, [x + p[5] * 1.66, y, z + p[6] * 1.66], 0.45))
        person(x + p[5] * 1.66, z + p[6] * 1.66, y)
    }
  }
  for (let [name, i, off, col] of [
    ['pertuisanes', 17, 0, 0x444951],
    ['pertuisanes', 53, 0, white],
    ['pertuisanes', 84, 0, 0x525c63],
    ['languedoc', 28, 1.4, 0xa4acac],
    ['languedoc', 68, -1.45, white],
    ['languedoc', 99, 1.46, 0x424e5c],
    ['languedoc', 122, -1.48, 0x9e4d3d],
    ['retour', 28, -1.3, 0xb4b8b5],
    ['retour', 44, 1.29, white],
    ['retour', 63, -1.36, 0x30343b],
    ['monde', 25, 1.32, white],
    ['cite', 38, 0, 0x35495b],
  ]) {
    const p = streets[name][i],
      [x, y, z] = section(p, off)
    car(x, z, Math.atan2(p[6], p[5]), col, y + 0.049)
  }
}

// Retaining walls use the two surveyed alignments as read-only inputs.
// Each half shares its top edge with the underside of its own ballast.
function abutments() {
  const { routes } = JSON.parse(readFileSync('.cache/transit.json'))
  for (const { n, path } of routes) {
    if (n !== 1) continue
    const p = path.filter(([x, z]) => x >= 462 && x < 582 && z > 59 && z < 96).sort((a, b) => a[0] - b[0])
    if (p.length < 20) continue
    const side = p.find(([x]) => x >= 491)[1] > 83 ? 1 : -1
    const points = p.map(([x, z], i) => {
      const [a, b] = p[i - 1] || p[i],
        [u, v] = p[i + 1] || p[i]
      const f = frame(x, z, Math.atan2(v - b, u - a))
      const grade = g(x, z)
      const top = x < 474 ? 29.54 - 0.065 * (x - 468) : grade
      return (d, h = 0, y = top) => f.point(0, y + h, side * d)
    })
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1],
        b = points[i]
      const x = p[i][0]
      const shelf = side === -1 ? 2.32 : 2.95
      quad(a(-2.24, -0.095), a(shelf, -0.095), b(shelf, -0.095), b(-2.24, -0.095), 0x948d81, 86)
      quad(a(shelf, -0.095), b(shelf, -0.095), b(shelf, 0, 19.7), a(shelf, 0, 19.7), 0xaca8a1, 250)

      quad(a(shelf - 0.24, 0.16), b(shelf - 0.24, 0.16), b(shelf + 0.08, 0.16), a(shelf + 0.08, 0.16), kerb)
      quad(a(shelf + 0.08, 0.16), b(shelf + 0.08, 0.16), b(shelf + 0.08, -0.29), a(shelf + 0.08, -0.29), kerb)
      if (x < 478) continue
      // The side screen bridges the opening over the Bastion Ventadour ramp.
      const cap = (q, j) => q(shelf - 0.044, 1.065, Math.max(q(0)[1], 25.76 - 0.068 * (p[j][0] - 532)))
      const from = cap(a, i - 1),
        to = cap(b, i)
      beam(from, to, 0.058, iron)
      beam(a(shelf - 0.044, 0.11), from, 0.055, iron)
      quad(from, to, b(shelf - 0.044, 0.084), a(shelf - 0.044, 0.084), 0x797775)
      tier(1)
      for (let k = 0; k < 9; k++) {
        const [u, y, v] = from.map((t, l) => t + ((to[l] - t) * k) / 9)
        post(u, y - 0.886, v, 0.034, 0.893, 0xb2afa5, 4)
      }
      tier(0)
    }
  }
}
function portal(x, z, angle, y, w, h) {
  const f = frame(x, z, angle)
  f.box(0, y - 0.39, 0, w, h + 0.41, 0.264, 0x171a1e)
  f.box(0, y + h, 0.359, w + 0.87, 0.37, 0.94, kerb)
  for (let s of signs) {
    f.box(s * (w * 0.5 + 0.12), y - 0.32, 0.34, 0.35, h + 0.38, 0.932, 0xbeb8af)
    f.box(s * w * 0.439, y + h - 0.38, 0.219, 0.105, 0.117, 0.118, 0xe7ca83)
    f.box(s * w * 0.5, y + 0.91, 0.579, 0.17, 0.186, 0.497, paint)
  }
}
function forecourt(person) {
  // Parking access between the bank and hotel, framed by two splayed cheeks.
  const f = frame(487.74, 61.13, 0.211)
  // Descending deck between the walls of the car park.
  const ramp = (s, v) => f.point(s * 3.05, 23.888 + v * 0.166, v)
  quad(ramp(-1, 0), ramp(1, 0), ramp(1, -13.05), ramp(-1, -13.05), 0x383738, 86)
  for (let s of signs)
    quad(ramp(s, 0), ramp(s, -13.05), f.point(s * 3.05, 24.46, -13.05), f.point(s * 3.05, 24.46, 0), 0xbd7053)
  f.box(0, 21.36, -12.99, 6.22, 3.12, 0.091, black)
  f.box(0, 23.46, -14.86, 12.28, 0.603, 3.61, 0x797773, 86)
  for (let s of signs) f.box(s * 4.68, 23.46, -6.34, 3.21, 0.609, 13.48, 0x797773, 86)
  f.box(0, 23.49, 1.353, 12.52, 0.367, 2.735, 0x716c68, 86)
  for (let s of signs) {
    f.box(s * 3.1, 23.43, -6.53, 0.22, 1.03, 13.64, kerb)
    f.box(s * 3.1, 24.44, -6.53, 0.34, 0.122, 13.71, white)
    f.box(s * 3.02, 23.76, -0.34, 0.224, 3.68, 0.218, silver)
    f.box(s * 3.02, 23.76, 0.35, 0.406, 0.86, 0.431, 0xdf7f36)
  }
  f.box(0, 26.56, -0.34, 6.39, 1.38, 0.39, 0x28292f)
  nameplate(f, -0.05, 27.18, -0.119, 5.19, 0.492, 'POLYGONE', white)
  nameplate(f, 0.22, 26.76, -0.119, 2.48, 0.218, 'PARKING', silver)
  for (let i = -5; i < 6; i++) f.box(i * 0.544, 26.12, -0.313, 0.541, 0.124, 0.16, i % 2 ? 0xbf5234 : paint)
  for (let j = 1; j <= 7; j++) f.box(0, 23.903 - j * 1.48 * 0.166, -j * 1.48, 5.7, 0.023, 0.048, 0x6d6761)
  for (let j = 0; j < 8; j++) {
    const a = frame(468.02, 60.01, 0.2)
    const [x, z] = a.p((j - 3.5) * 2.31, 1.88)
    post(x, level(x, z) - 0.06, z, 0.099, 0.977, silver)
    post(x, level(x, z) + 0.82, z, 0.105, 0.066, white)
  }
  for (const [i, col] of [0xe4ded3, 0x607381, 0x3c4351, 0xad9d82, 0x898982].entries()) {
    const [x, z] = f.p((i - 2) * 2.683, -23.78)
    const y = level(x, z)
    f.box((i - 2) * 2.683 - 1.34, y + 0.058, -23, 0.108, 0.027, 5.16, paint)
    car(x, z, 1.781, col, y + 0.026)
  }
  for (const u of [-5.13, 5.11]) {
    for (let j = 0; j < 3; j++) {
      const [x, z] = f.p(u, -3.8 - j * 5.56)
      car(x, z, 1.78, [white, iron, 0x69869a][(j + (u < 0 ? 0 : 2)) % 3], 24.073)
    }
  }
  for (let [x, z, h] of [
    [520.38, 48.16, 9.13],
    [517.97, 59.67, 8.54],
  ]) {
    const y = level(x, z)
    post(x, y - 0.13, z, 0.964, 0.53, kerb, 18)
    post(x, y + 0.374, z, 0.852, 0.063, 0x59613f, 18)
    palm(x, z, h, y + 0.422)
  }
  const hotel = frame(515.17, 53.31, 0.2)
  for (let j = 0; j < 3; j++) {
    const [x, z] = hotel.p(6.53, -8.6 - j * 1.63)
    const y = level(x, z)
    post(x, y, z, 0.057, 7.18, silver)
    const a = frame(x, z, -0.74)
    for (let k = 0; k < 6; k++) {
      const flag = (t) => a.point(t * 0.211, y + 6.97 - 0.283 * t * 0.211, Math.sin(t * 1.31) * 0.13)
      const p = flag(k),
        q = flag(k + 1)
      quad(
        p,
        q,
        [q[0], q[1] - 1.95, q[2]],
        [p[0], p[1] - 1.95, p[2]],
        j === 1 ? [0x3e608e, white, 0xbd5449][Math.floor(k / 2)] : j ? white : 0x324057,
      )
    }
  }
  for (let [x, z, a, w] of [
    [501.15, 66.91, 0.19, 4.82],
    [518, 44.82, -1.37, 3.54],
    [458.46, 56.64, 0.19, 3.57],
    [484.02, 49.43, -1.38, 6.21],
    [471.03, 61.73, 0.198, 3.32],
    [439.9, 39.2, 0.53, 6.46],
  ])
    planter(frame(x, z, a), 0, level(x, z) - 0.117, 0, w, 1.07)
  for (let [x, z] of [
    [461.15, 59.88],
    [469.74, 61.43],
    [519.14, 57.21],
    [520.34, 46.22],
    [510.44, 67.78],
    [499.3, 64.27],
    [453.88, 54.72],
    [515.34, 62.26],
  ])
    person(x, z, level(x, z) + 0.025)
  portal(531.56, 26.62, 0.197, 24.17, 6.14, 4.32)
  portal(398.71, 41.78, -0.974, 24.73, 7.86, 4.28)
  portal(422.21, 31.44, -0.97, 24.44, 4.34, 4.1)
  portal(532.74, 84.31, 0, 20.21, 4.34, 3.78)
}
function islands() {
  // The median tapers with the two carriageways. The tree pits remain
  // below the viaduct parapet instead of following the elevated rails.
  for (const [x, z, a, w, d] of [
    [466.52, 98.3, 0.58, 6.21, 0.81],
    [481.71, 106.44, 0.45, 8.26, 0.87],
    [494.31, 112.52, 0.46, 4.12, 0.65],
  ]) {
    const f = frame(x, z, a)
    const y = level(x, z)
    f.box(0, y - 0.24, 0, w, 0.674, d, 0xa59c8e)
    f.box(0, y + 0.439, 0, w - 0.17, 0.061, d - 0.15, 0x645342)
    for (let j = 0.41; j < w - 0.27; j += 0.57)
      post(
        ...f.point(j - w / 2, y + 0.487, 0),
        0.332,
        0.37 + 0.16 * Math.cos(j * 3),
        j % 2 < 1 ? 0x687739 : 0x566631,
        7,
        0.237,
      )
  }
  const centre = [535.1, 22.963, 121.61]
  for (let i = 1; i < streets.olympie.length; i++) {
    const a = streets.olympie[i - 1],
      b = streets.olympie[i]
    const p = section(a, 3.56, 0.194),
      q = section(b, 3.56, 0.194)
    tri(centre, p, q, 0x67794a, 86)
    if (i % 2 === 0) {
      const pt = section(a, 4.59, 0.201)
      post(...pt, 0.41, 0.46, i % 4 === 0 ? 0x546436 : 0x889157, 8, 0.311)
    }
  }
  for (const [x, z, a, w] of [
    [415.46, 84.97, 0.346, 5.96],
    [405.92, 116.1, 0.344, 6.03],
    [432.38, 85.46, 0.73, 5.67],
    [447.38, 104.07, 0.56, 9.49],
    [512.36, 101.65, 0.465, 7.31],
  ]) {
    const f = frame(x, z, a)
    for (let t = 0.5; t < w; t += 0.93) {
      const [u, v] = f.p(t - w / 2, 0.18 * Math.cos(t))
      post(
        u,
        level(u, v) - 0.16,
        v,
        0.584,
        0.83 + 0.25 * Math.sin(t * 3.1),
        t % 2 < 1 ? 0x636d38 : 0x555f32,
        8,
        0.43,
      )
    }
  }
}
export const southTrees = [
  [366.6, 48, 8.16],
  [359.5, 58.22, 9.56],
  [358.74, 71.83, 7.28],
  [351.7, 84.17, 9.56],
  [427.19, 77.37, 6.82],
  [427.16, 85.44, 8.96],
  [422.9, 97.71, 8.11],
  [418.75, 92.23, 7.86],
  [416.61, 111.64, 9.46],
  [437.6, 90.24, 8.35],
  [445.44, 96.51, 7.23],
  [453.78, 104.36, 7.62],
  [463.25, 112.07, 9.28],
  [473.16, 91.56, 5.39],
  [484.16, 95.86, 6.37],
  [492.84, 97.93, 6.43],
  [502.52, 99.14, 7.78],
  [509.72, 104.21, 6.54],
  [518.11, 98.72, 6.77],
  [524.23, 95.85, 6.22],
  [539.12, 58.6, 7.65],
  [546.94, 54.79, 8.6],
  [556.13, 59.12, 7.62],
  [567.63, 56.82, 8.51],
  [535.24, 121.44, 5.88],
  [406, 109.76, 6.14],
  [411.98, 95.62, 7.41],
  [413.37, 88.19, 6.18],
  [431.58, 107.94, 8.36],
  [439.21, 104.39, 7.42],
  [474.8, 127.71, 8.34],
  [487.12, 122.22, 7.17],
  [501.52, 130.24, 8.15],
  [515.91, 133.3, 8.17],
]
export function pertuisanes(person) {
  for (let [key, roadway] of Object.entries(streets)) road(key, roadway)
  abutments()
  forecourt(person)
  citeBenoit()
  islands()
  tier(1)
  streetFurniture(person)
  tier(0)
}

// Complete the interrupted street fronts across the original clipping
// boundary. Endpoints are the party walls from IGN BD TOPO, adjusted
// where the neighbouring municipal solids extend past the parcel line.
function citeBenoit() {
  for (let [a, b, d, y, colour] of [
    [[385.68, 62.35], [383.11, 69.71], 10.8, 35.61, 0xe0d3bb],
    [[383.11, 69.71], [380.29, 77.66], 11.83, 35.22, 0xd6c4aa],
    [[376.65, 87.18], [373.11, 97.81], 12.36, 35.54, 0xd8c4ac],
    [[372.59, 99.51], [368.51, 111.01], 11.77, 39.62, 0xe2d6c2],
    [[368.51, 111.01], [364.97, 121.21], 11.77, 39.88, 0xdbc3aa],
    // Continue to the Pont Juvénal corner, where only the garden
    // pavilion and the tall end building are in the municipal mesh.
    [[364.97, 121.21], [360.71, 133.4], 14.06, 40.68, 0xd6cbba],
    [[360.71, 133.4], [357.41, 142.42], 10.16, 32.84, 0xe4d7bd],
    [[357.41, 142.42], [353.83, 152.41], 11.94, 32.68, 0xd7c0a5],
    [[353.83, 152.41], [351.16, 160.14], 11.95, 32.55, 0xdbcab7],
    [[351.16, 160.14], [347.63, 169.87], 11.84, 32.59, 0xe8d9c2],
    [[347.63, 169.87], [344.04, 179.51], 11.78, 32.68, 0xcdb9a3],
    [[388.98, 89.47], [392.41, 79.45], 11.89, 40.08, 0xdccdbb],
    [[385.16, 100.6], [388.98, 89.47], 13.37, 39.19, 0xcbb397],
    [[381.69, 110.74], [385.16, 100.6], 11.61, 36.09, 0xe1d6c4],
    [[378.06, 121.55], [381.69, 110.74], 12.36, 38.15, 0xd8bea2],
  ]) {
    const f = elevation(b, a),
      w = f.w / 2,
      base = level(...f.p(0, 1.4))
    f.box(0, 23.46, -d * 0.5, 2 * w, y - 23.46, d, colour)
    facade(f, base, y, colour)
    facade(elevation(f.p(w, -d), f.p(-w, -d)), base, y, colour)
    if ((a[0] === 347.63 || a[0] === 378.06)) {
      const end = a[0] < 370 ? -1 : 1
      const c = f.p(end * w, 0),
        e = f.p(end * w, -d)
      facade(end > 0 ? elevation(e, c) : elevation(c, e), base, y, colour)
    }
    const peak = y + 1.86,
      ridge = (t) => f.point(t * (w - 0.64), peak, -d / 2)
    for (let s of signs) {
      const edge = (t) => f.point(t * (w + 0.046), y + 0.06, -d * 0.5 + s * (d * 0.5 + 0.23))
      quad(edge(-1), edge(1), ridge(1), ridge(-1), 0xc77a56, 207)
      tri(
        edge(s),
        ridge(s),
        f.point(s * (w + 0.046), y + 0.06, -d * 0.5 - s * (d * 0.5 + 0.23)),
        0xba734f,
        207,
      )
      beam(edge(1), edge(-1), 0.086, 0xa89780, 5)
    }
    beam(ridge(-1), ridge(1), 0.124, 0xe09471, 6)
    f.box(-w + 1.34, y + 1.13, -d * 0.39, 1.03, 1.84, 0.672, 0xd6b892)
    f.box(-w + 1.34, y + 2.96, -d * 0.39, 1.18, 0.14, 0.843, 0x955a47)
    for (let i of signs) post(...f.point(-w + 1.34 + 0.242 * i, y + 3.07, -d * 0.39), 0.126, 0.374, 0xb16c4c)
  }
}
