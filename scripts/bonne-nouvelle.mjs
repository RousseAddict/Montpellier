import { frame, quad, tier, lathe, post, beam, cos, sin, tint } from './mesh.mjs'
import { joinZ, upperLevel } from '../src/sarrail-ground.js'
import { school, forecourt } from './fabre-site.mjs'
import { boulevard, bendStart } from './corum-levels.mjs'

// Sarrail uses chainage along the city Z axis. Turn the last sections to
// meet the perpendicular joint at the Corum retaining wall, before the bend.
const court = frame(188.55, -457.02, 0.151)
const joints = boulevard.slice(0, bendStart + 1)
const [cx, cz] = court.p(...joints.at(-1))
const mid = cx + cz * 0.155
const mix = (a, b, t) => a + (b - a) * t
function ease(z, a, b) {
  const t = Math.min(1, Math.max(0, (z - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
const profile = [
  ...joints
    .slice(1)
    .reverse()
    .map(([u, v, h]) => [court.p(u, v)[1], h]),
  [-326, 37.128],
  [-316, 37.033],
  [-302, 36.961],
  [-290, 36.78],
  [-276, 36.684],
  [-263, 36.558],
  [-252, 36.514],
  [-236, 36.298],
  [-220, 36.204],
  [-208, 36.165],
  [-185, 36.004],
  [-174, 35.912],
  [-157, 35.806],
  [joinZ, upperLevel(joinZ)],
]
export function streetHeight(z) {
  if (z >= joinZ) return upperLevel(z)
  for (let i = 1; i < profile.length; i++) {
    let [a, y] = profile[i - 1],
      [b, h] = profile[i]
    if (z <= b) return y + ((h - y) * (z - a)) / (b - a)
  }
  return upperLevel(z)
}
export function location(u, z, h = 0) {
  const t = ease(z, -520, -545)
  return [
    u - 0.155 * z + (u - mid) * t * (Math.cos(0.151) - 1),
    streetHeight(z) + h,
    z + (u - mid) * t * Math.sin(0.151),
  ]
}

const crossings = [-405, -381, -326, -266, -215, -187, -156]
const distance = (z) => Math.min(...crossings.map((t) => Math.abs(t - z)))
export function kerb(z, east = false) {
  const height = mix(east ? 0.115 : 0.097, 0.122, ease(z, -328, -348))
  return Math.min(height, Math.max(0, joinZ - z) * 0.017, Math.max(0, distance(z) - 1.51) * 0.055)
}

// The two lanes part around the row of eleven trees, then join in front
// of the gallery. The second row, north of Girard, lines the west kerb.
const islands = [
  [-322, -270],
  [-262, -225],
]
function island(z) {
  for (const [a, b] of islands) if (z >= a && z <= b) return Math.min(z - a, b - z)
  return -1
}
function apronCorner(u) {
  const [x, z] = school.p(u, forecourt.edge)
  return [x + 0.155 * z, z]
}
const [southU, south] = apronCorner(forecourt.south)
const [northU, north] = apronCorner(forecourt.north)
function section(z) {
  const gallery = ease(z, -320, -351),
    girard = ease(z, -390, -408),
    elbow = ease(z, -516, -546)
  const west = mix(63.555 + 1.94 * girard, mid - 2.92, elbow)
  const east = mix(67.972 + 3.478 * ease(z, -198, -223) - 1.66 * gallery - 0.275 * girard, mid + 2.92, elbow)
  const curb = kerb(z),
    lip = kerb(z, true)
  const grade = streetHeight(z)
  // The outer edge of the museum apron is oblique to the street.
  const onCourt = z <= south && z >= north
  const edge = onCourt
    ? mix(southU, northU, (z - south) / (north - south))
    : z < north
      ? mix(northU, mid - 5.69, ease(z, north, -412))
      : mix(mix(59.226, 55.834, ease(z, -178, -174)), southU, ease(z, -356, south))
  const apron = onCourt ? 1 : z < north ? ease(z, -405, north) : ease(z, -358, south)
  const left = mix(curb, forecourt.level - grade, apron)
  const right = mix(72.641, mid + 5.69, ease(z, -376, -415))
  const gap = island(z),
    radius = gap < 0 ? 0 : mix(0.25, 0.927, ease(gap, 0, 1.42))
  const xy = (u, h = 0) => location(u, z, h)
  return { z, west, east, curb, lip, edge, left, right, gap, radius, xy }
}

function segment(a, b) {
  const length = b.z - a.z
  function band(l, r, col, m = 87) {
    const p = l(a),
      q = r(a),
      t = r(b),
      s = l(b)
    const width = Math.hypot(p[0] - q[0], p[2] - q[2])
    const v = a.z % 16
    quad(p, q, t, s, col, m, 0, v, width, v + length)
  }
  const edge =
    (side, d, h = 0) =>
    (s) =>
      s.xy(s[side] + d, typeof h === 'function' ? h(s) : h)
  const stone = ease(a.z, -321, -342)
  const paving = tint(0xc9bdab, 0.861 + 0.139 * stone)
  const w = (d, h) => edge('west', d, h),
    e = (d, h) => edge('east', d, h)
  const kerbW = (d) => w(d, (s) => s.curb),
    kerbE = (d) => e(d, (s) => s.lip)
  const asphalt = tint(0x706e6b, 0.922 + 0.078 * stone)
  band(
    edge('edge', 0, (s) => s.left),
    kerbW(-0.22),
    paving,
  )
  band(kerbW(-0.22), kerbW(0), 0xdccdb9)
  band(kerbW(0), w(0, -0.065), 0x94887a, 250)
  band(w(0), w(0.232), 0x797169, 86)
  const divided = a.gap >= 0 && b.gap >= 0
  const side =
    (sign, offset, h = 0) =>
    (s) =>
      s.xy(67.26 + sign * (s.radius + offset), h)
  if (divided) {
    band(w(0.232), side(-1, 0), asphalt, 86)
    band(side(1, 0), e(-0.232), asphalt, 86)
    for (const s of [-1, 1]) {
      band(side(s, 0), side(s, 0, 0.132), 0x998775, 250)
      band(side(s, 0, 0.132), side(s, -0.142, 0.132), 0xd6c9b4)
      band(side(s, -0.142, 0.132), side(s, -0.142, 0.084), 0x857660, 250)
    }
    band(side(-1, -0.142, 0.084), side(1, -0.142, 0.084), 0x847751, 148)
    for (const s of [a, b])
      if (s.gap === 0) quad(s.xy(67.01), s.xy(67.51), s.xy(67.51, 0.132), s.xy(67.01, 0.132), 0xcebea7, 250)
  } else band(w(0.232), e(-0.232), asphalt, 86)
  band(e(-0.232), e(0), 0x797169, 86)
  band(e(0, -0.065), kerbE(0), 0xb7a791, 250)
  band(kerbE(0), kerbE(0.22), 0xd5cabc)
  band(
    kerbE(0.22),
    edge('right', 0, (s) => s.lip),
    tint(0xc9bdab, 0.803 + 0.197 * stone),
  )
  band(
    edge('right', 0, (s) => s.lip),
    edge('right', 0, -0.66),
    0x8a8076,
    250,
  )
  band(
    edge('edge', 0, (s) => s.left),
    edge('edge', 0, -0.61),
    0x9b8e7d,
    250,
  )
  // Carry the edge paint into the bend. It stops at each pedestrian crossing.
  if (a.z < -332 && distance(a.z) > 2 && distance(b.z) > 2) {
    band(w(0.27, 0.019), w(0.39, 0.019), 0xe6e1c8, 86)
    band(e(-0.39, 0.019), e(-0.27, 0.019), 0xe6e1c8, 86)
  }
}

function paint(z, along, width, centre) {
  const a = section(z - along * 0.5),
    b = section(z + along * 0.5)
  const p = (s, w) => s.xy(mix(s.west, s.east, centre) + w, 0.024)
  quad(p(a, -width / 2), p(a, width / 2), p(b, width / 2), p(b, -width / 2), 0xeee6d3, 86)
}

// Place small items on the nearest footway, just behind the kerb.
export function onFootway(x, z, bin = false) {
  if (z < -545 || z > joinZ) return
  const u = x + 0.155 * z
  if (u < 58 || u > 74) return
  if (bin && Math.abs(z + 326) < 2) z = -329.1
  const s = section(z)
  if (u < s.edge || u > s.right) return
  const east = u > (s.east + s.west) / 2
  const margin = bin ? 0.72 : 1.22 + 0.31 * cos(x * 3.5)
  const at = east ? Math.max(u, s.east + margin) : Math.min(u, s.west - margin)
  return s.xy(at, east ? s.lip : mix(s.left, s.curb, (at - s.edge) / (s.west - 0.22 - s.edge)))
}

// Keep the inventory positions. The measured envelope includes the
// canopies behind the low row, so prune that row to the width of its bed.
export function boulevardTree(x, z, y, h, width) {
  const u = x + 0.155 * z
  if (island(z) > 0 && Math.abs(u - 67.26) < 0.34) {
    y = streetHeight(z) + 0.084
    post(x, y - 0.035, z, 0.082, 0.966, 0x756750, 7, 0.063)
    return [y + 0.53, 1.98 + 0.23 * sin(x), 1.53 + 0.062 * cos(z)]
  }
  const west = z > -516 && z < -408 && u > 64 && u < 65
  const east = z > -412 && z < -110 && u > 73 && u < 82
  if (!west && !east) return [y, h, width]
  if (west) {
    y = streetHeight(z) + kerb(z)
    lathe(
      x,
      y - 0.034,
      z,
      [
        [0.521, 0],
        [0.521, 0.064, 0x75634f],
        [0.433, 0.064, 0x47402f],
        [0, 0.046],
      ],
      0xb8a995,
      14,
    )
    width = Math.min(width, 5.95)
  } else width = Math.min(width, 9.15)
  const lift = Math.min(h * 0.51, 7.94),
    r = west ? Math.min(0.186, h * 0.027) : 0.226
  post(x, y - 0.22, z, r, lift + 0.541, 0x746855, 9, r * 0.748)
  for (let k = 0; k < 4; k++) {
    const a = x + 1.571 * k,
      reach = Math.min(1.32, width * 0.288)
    beam(
      [x, y + lift - 0.64, z],
      [x + reach * cos(a), y + lift + Math.min(h * 0.29, 2.93), z + reach * sin(a)],
      r * 0.385,
      0x756750,
    )
  }
  return [y + lift, h - lift, width]
}

export function boulevardSurface() {
  const stops = [
    cz,
    north,
    south,
    ...Array.from({ length: joinZ - Math.floor(cz) }, (_, i) => i + Math.ceil(cz)),
  ]
  const rows = stops.sort((a, b) => a - b).map(section)
  tier(0)
  for (let i = 1; i < rows.length; i++) segment(rows[i - 1], rows[i])
  for (let z = -547; z < -327; z += 5) if (distance(z) > 3.2) paint(z, 1.56, 0.12, 0.5)
  for (let z of crossings) {
    const s = section(z),
      n = Math.round((s.east - s.west) / 0.883)
    for (let i = 0; i < n; i++) paint(z, 2.49, 0.386, (i + 0.5) / n)
  }
  tier(1)
  for (const [start, end] of islands) {
    for (let z = start + 1; z < end - 1; z += 0.48) {
      const x = 67.26 + 0.334 * Math.sin(5.6 * z)
      const h = 0.133 + 0.069 * Math.cos(z * 2.2)
      lathe(
        ...location(x, z, 0.075),
        [
          [0.13, 0],
          [0.28, h, 0x657b3e, 146],
          [0.17, h + 0.157, 0x788e47, 146],
          [0, h + 0.212],
        ],
        0x536031,
        7,
        z,
      )
    }
  }
  tier(0)
}
