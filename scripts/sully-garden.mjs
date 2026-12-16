import { frame, quad, tri, post, lathe, beam, polygon, tier, cos, sin, pi, tint } from './mesh.mjs'
import { courtUV, garden } from './corum-levels.mjs'
import { elevation } from './dressed-stone.mjs'
import { palm } from './botanical.mjs'
import { hotel, nameplate } from './sully.mjs'

const f = frame(188.55, -457.02, 0.151),
  p = f.point,
  b = f.box
const level = garden(-77.81),
  stone = 0xd7c8ac,
  light = 0xe9d7b8,
  steel = 0x323e3b,
  bronze = 0x817561
const along = (u, v, x, z) => elevation(f.p(u, v), f.p(x, z))
const sides = [-1, 1]
const shrub = (x, y, z, r, h, c = 0x596d37, n = 8) =>
  lathe(
    x,
    y,
    z,
    [
      [0.29 * r, 0],
      [r, 0.29 * h, c, 146],
      [0.83 * r, 0.74 * h, tint(c, 1.12), 146],
      [0.47 * r, 0.93 * h, tint(c, 1.18), 146],
      [0, h, c, 146],
    ],
    c,
    n,
    x,
  )
function pot(x, y, z, h) {
  lathe(
    x,
    y,
    z,
    [
      [0.264, 0],
      [0.283, 0.112],
      [0.376, 0.597, 0xad6e45],
      [0.387, 0.627, 0xc69469],
      [0.395, 0.707, 0x9b613c],
      [0.335, 0.719],
      [0.297, 0.649],
      [0, 0.647, 0x4a402f],
    ],
    0x905031,
    13,
  )
  post(x, y + 0.58, z, 0.047, h * 0.61, 0x59483a)
  shrub(x, y + h * 0.377, z, 0.427, h * 0.61, 0x40552e)
  for (let j = 0; j < 6; j++)
    shrub(x + 0.287 * cos(j), y + h * 0.46, z + 0.287 * sin(j), 0.213, h * 0.304, 0x556534, 6)
}
function floral(x, z, w, d, n) {
  for (let j = 0; j < n; j++) {
    let t = j * 2.39996,
      k = Math.sqrt((j + 0.5) / n)
    const u = x + w * cos(t) * k,
      v = z + d * sin(t) * k,
      r = 0.21 + 0.102 * sin(t * 3.5)
    shrub(
      ...p(u, level - 0.04, v),
      r * 1.44,
      0.393 + 0.22 * cos(j),
      [0x799047, 0x869252, 0x657745, 0x536039][j % 4],
      6,
    )
    if (j % 4 === 0)
      for (let i = 0; i < 5; i++) {
        beam(
          p(u, level + 0.048, v),
          p(u + 0.183 * cos(i * 2), level + 0.566 + 0.062 * sin(i), v + 0.186 * sin(i * 2)),
          0.012,
          0x516330,
          3,
        )
        shrub(
          ...p(u + 0.183 * cos(i * 2), level + 0.52 + 0.062 * sin(i), v + 0.186 * sin(i * 2)),
          0.063,
          0.106,
          [0xeac19c, 0xe3b046, 0xd28c97, 0xad7998, 0xf0ece1][j % 5],
          5,
        )
      }
  }
}
function lamp(x, z) {
  const q = (dy) => p(x, level + dy, z)
  lathe(
    ...q(0),
    [
      [0.196, 0],
      [0.199, 0.167],
      [0.141, 0.226],
      [0.127, 0.58],
      [0.163, 0.638],
      [0.095, 0.719],
      [0.067, 3.07],
      [0.113, 3.18],
      [0.237, 3.3],
      [0.305, 3.811, 0xffe8b7, 24],
      [0.363, 3.85],
      [0.196, 4.008],
      [0.066, 4.074],
      [0.042, 4.23],
      [0, 4.271],
    ],
    steel,
    6,
  )
  for (let i = 0; i < 6; i++) {
    const k = (i * pi) / 3
    beam(
      p(x + 0.229 * cos(k), level + 3.268, z + 0.229 * sin(k)),
      p(x + 0.302 * cos(k), level + 3.853, z + 0.302 * sin(k)),
      0.021,
      steel,
      4,
    )
  }
}
function fence(a, y, h) {
  const b = a.box,
    n = Math.ceil(a.w / 0.137)
  for (let i = 0; i <= n; i++) {
    const x = a.w * (i / n - 0.5),
      r = i % 13 === 0 ? 0.072 : 0.027
    b(x, y - 0.048, 0, r, h + 0.041, r, steel)
    if (i % 13 === 0) post(...a.point(x, y + h - 0.05, 0), 0.078, 0.21, steel, 5, 0.006)
  }
  for (let t of [0.121, h * 0.81, h - 0.159]) b(0, y + t, 0, a.w, 0.048, 0.041, steel)
}
function pier(x, z) {
  b(x, level - 0.04, z, 0.606, 2.784, 0.61, stone, 250)
  for (const [y, w, h] of [
    [0.0, 0.735, 0.31],
    [0.32, 0.709, 0.106],
    [2.48, 0.697, 0.114],
    [2.613, 0.84, 0.157],
    [2.767, 0.76, 0.087],
  ])
    b(x, level + y, z, w, h, w, light, 251)
  lathe(
    ...p(x, level + 2.849, z),
    [
      [0.19, 0],
      [0.14, 0.06],
      [0.196, 0.195],
      [0.137, 0.334],
      [0, 0.387],
    ],
    light,
    11,
  )
}
function entrance() {
  // Gate leaves fold inwards along the garden side of the two pillars.
  for (const s of sides) {
    pier(-57.19, -77.81 + 2.174 * s)
    fence(along(-57.49, -77.81 + 2 * s, -59.46, -77.81 + 2.271 * s), level + 0.08, 2.386)
    fence(along(-57.21, -77.81 + 2.45 * s, -57.21, -77.81 + 5.07 * s), level + 0.58, 1.67)
    lamp(-60.56, -77.81 + 2.26 * s)
    floral(-60.11, -77.81 + 3.84 * s, 1.58, 1.49, 31)
    pot(...p(-63.16, level, -77.81 + 1.94 * s), 1.978)
  }
  const plate = along(-56.628, -79.365, -56.628, -80.546)
  plate.box(0, level + 1.414, 0, 1.081, 0.619, 0.113, bronze)
  plate.box(0, level + 1.439, 0.058, 1.034, 0.567, 0.018, 0xe5deca)
  nameplate(plate, 0, level + 1.58, 0.075, 0.981)
  for (const s of sides)
    for (const t of sides)
      beam(
        plate.point(s * 0.472, level + 1.731 + 0.219 * t, 0.059),
        plate.point(s * 0.472, level + 1.731 + 0.219 * t, 0.081),
        0.018,
        steel,
        6,
      )
  for (let s of sides) {
    const x = -76 + 1.427 * s
    pot(...p(x, level, -74.99), 2.136)
    floral(x + 0.46 * s, -72.118, 0.83, 2.69, 38)
  }
}
function fountain() {
  // Fountain centred on the small gravel apron. The stepped mosaic
  // continues out into the path towards the hotel.
  const a = along(-75.997, -58.95, -81.803, -58.95),
    w = a.box,
    q = a.point
  const red = 0xc46354,
    tile = 0x616d83
  w(0, level - 0.04, 0, 5.806, 2.576, 0.328, red, 251)
  for (let j = 0; j < 24; j++) {
    const point = (i, d) => q(1.287 * cos((i * pi) / 24), level + 2.523 + 0.699 * sin((i * pi) / 24), d)
    tri(q(0, level + 2.523, 0.164), point(j, 0.164), point(j + 1, 0.164), red, 251)
    quad(point(j, 0.166), point(j, -0.16), point(j + 1, -0.16), point(j + 1, 0.166), 0x9c4838)
  }
  w(0, level + 0.106, 0.177, 1.27, 1.861, 0.065, stone)
  w(0, level + 0.13, 0.235, 1.151, 1.792, 0.079, 0x586783)
  tier(1)
  for (let j = 0; j < 9; j++)
    for (let i = 0; i < 14; i++) {
      const z = level + 0.212 + 0.124 * i,
        x = (j - 4) * 0.125
      const tileCol = [0x8ea8b0, 0xe1dabc, 0x5e7588, 0xb5cad1, 0x455976][(i * 2 + j * 3) % 5]
      w(x, z, 0.277, 0.118, 0.118, 0.015, tileCol)
      quad(
        q(x - 0.059, z + 0.059, 0.289),
        q(x, z + 0.118, 0.289),
        q(x + 0.059, z + 0.059, 0.289),
        q(x, z, 0.289),
        0x344762,
      )
    }
  lathe(
    ...q(0, level + 1.043, 0.376),
    [
      [0.104, 0],
      [0.216, 0.177],
      [0.217, 0.312],
      [0.117, 0.442],
      [0, 0.482],
    ],
    bronze,
    11,
  )
  for (let i = 0; i < 18; i++) {
    const a = (i * pi) / 9
    const q1 = (r, d, t = 0) => q(r * cos(a + t), level + 1.273 + r * sin(a + t), d)
    tri(
      q1(0.163, 0.496, -0.19),
      q1(0.26 + 0.019 * sin(5 * a), 0.411),
      q1(0.171, 0.534, 0.19),
      i % 2 ? 0x978270 : 0x695e4f,
    )
  }
  for (let s of sides) {
    beam(q(0.146 * s, level + 1.354, 0.498), q(0.059 * s, level + 1.329, 0.597), 0.036, bronze, 6)
    beam(q(0.093 * s, level + 1.303, 0.559), q(0.069 * s, level + 1.295, 0.588), 0.022, 0x393e38, 6)
  }
  beam(q(0, level + 1.306, 0.563), q(0, level + 1.21, 0.643), 0.058, bronze)
  beam(q(0, level + 1.151, 0.485), q(0, level + 1.108, 0.726), 0.058, 0x5e6748)
  beam(q(0, level + 1.102, 0.72), q(0, level + 0.402, 0.794), 0.014, 0xaddcea)
  tier(0)
  w(0, level, 0.693, 1.486, 0.383, 0.963, tile, 250)
  w(0, level + 0.39, 0.693, 1.574, 0.083, 1.034, light)
  w(0, level + 0.47, 0.706, 1.408, 0.021, 0.878, 0x558990, 145)
  w(0, level + 0.009, 2.612, 1.81, 0.025, 3.18, 0x92969b, 251)
  for (const s of sides) {
    w(s * 0.92, level + 0.018, 2.612, 0.033, 0.024, 3.18, steel)
    pot(...q(1.83 * s, level, 0.796), 2.39)
  }
  lathe(
    ...q(0, level + 0.014, 4.513),
    [
      [1.27, 0],
      [1.266, 0.019, steel],
      [1.218, 0.026, steel],
      [0, 0.026, 0x909698, 251],
    ],
    tile,
    36,
  )
  for (let i = 0; i < 20; i++)
    shrub(...q(2.86 - i * 0.298, level + 2.31, -0.08), 0.349, 0.684 + 0.199 * cos(i), 0x455b31)
}
function colonnade() {
  for (let i = 0; i < 7; i++) {
    let u = -100.18 + 2.94 * i
    const z = -66.711
    b(u, level, z, 0.676, 0.166, 0.676, 0xc5b49c, 250)
    lathe(
      ...p(u, level + 0.16, z),
      [
        [0.315, 0],
        [0.318, 0.075],
        [0.245, 0.145],
        [0.22, 0.215],
        [0.208, 2.424],
        [0.252, 2.495],
        [0.315, 2.58],
        [0.312, 2.645],
      ],
      light,
      14,
    )
    b(u, level + 2.797, z, 0.692, 0.137, 0.689, light)
    if (i === 2 || i === 6) continue
    for (let j = 0; j < 14; j++) {
      const a = j * 0.85 + i,
        h = level + 0.179 + j * 0.196
      beam(
        p(u + 0.27 * cos(a), h, z + 0.27 * sin(a)),
        p(u + 0.268 * cos(a + 0.85), h + 0.197, z + 0.268 * sin(a + 0.85)),
        0.045,
        0x624c38,
      )
      if (j > 4) shrub(...p(u + 0.283 * cos(a), h, z + 0.283 * sin(a)), 0.156, 0.414, 0x475d34, 6)
    }
  }
  b(-91.36, level + 2.936, -66.711, 18.751, 0.159, 0.218, 0x6c5b41)
  for (let j = 0; j < 49; j++) {
    for (let t = 0; t < 4; t++) {
      const v = -66.71 + 0.378 * sin(3 * j + t * 1.632)
      const u = -100.64 + 0.381 * j + 0.147 * sin(t * 2)
      const y = level + 2.913 - 0.332 * cos(j * 0.825 + t)
      beam(p(u, level + 3.11, -66.71), p(u, y, v), 0.019, 0x514434, 4)
      shrub(
        ...p(u, y - 0.178, v),
        0.119 + 0.056 * sin(j + 2 * t),
        0.331 + 0.062 * cos(t),
        t % 2 ? 0x416233 : 0x597535,
        6,
      )
    }
    shrub(
      ...p(-100.64 + 0.381 * j, level + 2.705 + 0.174 * cos(j * 2.7), -66.71 + 0.19 * sin(j)),
      0.514 + 0.107 * sin(j * 1.23),
      0.638 + 0.208 * cos(j),
      0x4f6e35,
    )
  }
}

function terraces() {
  // Extend the original slab to the two oblique edges. The only join on
  // the east is the landing of the bridge at v=-77.81.
  const deck = (points) =>
    polygon([points.map(([x, z]) => p(x, level, z))], (q) => [q[0], q[2]], 0x859355, 123)
  deck([
    [-106, -90.36],
    [-106, -58],
    [-115.03, -58],
    [-115.03, -90.36],
  ])
  deck([
    [-89.51, -99],
    [-87.91, -105.92],
    [-56.7, -99],
  ])
  for (const [x, z, u, v] of [
    [-115, -90.36, -115, -58],
    [-115, -90.36, -106, -90.36],
    [-115, -58, -106, -58],
    [-87.91, -105.92, -56.79, -99.02],
  ]) {
    const a = along(x, z, u, v)
    a.box(0, 33.76, 0, a.w, level - 33.76, 0.215, 0xc7b496, 250)
    a.box(0, level, 0, a.w, 0.531, 0.372, 0xd1bfa4, 250)
    a.box(0, level + 0.52, 0, a.w, 0.113, 0.446, light, 251)
    fence(a, level + 0.61, 1.095)
  }
  for (let u = -114; u < -58; u += 1.25) {
    if (u > -80 && u < -72) continue
    b(u, level + 0.664, -58.427, 1.34, 0.468, 0.622, 0x5b763f, 254)
    shrub(...p(u, level + 0.875, -58.515), 0.895, 1.374 + 0.328 * cos(u), 0x37542a)
  }
  b(-85.98, level - 0.22, -58.4, 57.768, 1.73, 0.32, 0xbcae99, 250)
  b(-85.98, level + 1.466, -58.4, 57.768, 0.154, 0.451, stone)
  for (let z of [-63, -70.92, -84.35, -92]) {
    lamp(-58.41, z)
    for (let t of [-0.73, 0.73]) b(-58.096, level, z + t, 0.554, 0.387, 0.094, steel)
    for (let i = 0; i < 5; i++) b(-58.096 + 0.102 * (i - 2), level + 0.382, z, 0.095, 0.061, 2.133, 0x896042)
    for (let h of [0.65, 0.81]) b(-57.841, level + h, z, 0.064, 0.136, 2.133, 0x855c41)
    for (let s of sides) b(-57.857, level + 0.281, z + 0.764 * s, 0.054, 0.624, 0.048, steel)
  }
}
export function sullyGarden() {
  tier(0)
  terraces()
  entrance()
  colonnade()
  fountain()
  for (const [u, v] of [
    [-90.21, -93.55],
    [-94.62, -82.23],
    [-77.91, -80.42],
    [-77.9, -76.22],
    [-88, -59.86],
    [-64.43, -61],
  ])
    lamp(u, v)
  for (const [u, v, h] of [
    [-74.07, -73.66, 4.9],
    [-88.13, -73.03, 4.51],
    [-66.72, -84.62, 4.14],
  ])
    palm(...f.p(u, v), h, level)
  for (const [u, v] of [
    [-97.42, -79.81],
    [-84.7, -74.89],
    [-86.11, -71.49],
    [-69.3, -61.43],
    [-68, -60.72],
    [-85.429, -96.91],
  ]) {
    post(...p(u, level, v), 0.13, 2.81, 0x6a5a47)
    shrub(...p(u, level + 0.627, v), 0.862, 5.72 + 1.286 * sin(u), 0x2d4e30, 11)
  }
  for (const [x, z, w, d] of [
    [-94, -68.3, 6, 0.951],
    [-88, -61.7, 5, 1.75],
    [-70.3, -76.3, 3, 0.51],
    [-70.1, -80.14, 3.22, 0.62],
    [-63.15, -87.07, 1.425, 5.48],
    [-80.52, -81.33, 2.374, 0.956],
    [-91.4, -78.67, 3.13, 1.147],
    [-109, -76, 1.93, 7],
    [-107, -62, 5, 1.711],
  ])
    floral(x, z, w, d, Math.round(w * d * 6 + 12))
  for (let x of [1.366, 4.48, 8.42, 11.436]) pot(...hotel.point(x, level, 0.797), 2.417)
  for (let [x, z] of [
    [13.14, -1.04],
    [13.205, -7.85],
    [19.57, -8.24],
    [18.34, -6.79],
  ])
    pot(...hotel.point(x, level, z), 2.07)
  tier(0)
}

// Raise the crown around the courtyard, preserving the surveyed trunk
// position. Tree heights include the upper canopy of the next tree.
export function sullyTree(x, z, y, h, width) {
  const [u, v] = courtUV(x, z)
  if (v >= -58 || v < -106 || u < -115 || u > -56.7) return [y, h, width]
  const lime = u < -86,
    lift = Math.min(h * 0.56, lime ? 8.51 : 7.27)
  const r = Math.min(h * 0.018, 0.283)
  lathe(
    x,
    level - 0.066,
    z,
    [
      [r * 1.58, 0],
      [r * 1.13, 0.269, 0x80715e, 255],
      [r, lift * 0.34, 0x6f604e, 255],
      [r * 0.854, lift * 0.653, 0x766555, 255],
      [r * 0.534, lift + 0.416, 0x736251, 255],
    ],
    0x594b3f,
    11,
    x,
  )
  for (let i = 0; i < 5; i++) {
    const a = 1.257 * i + x + 0.295 * sin(z * i),
      reach = Math.min(h * 0.158, 1.854) * (0.87 + 0.244 * cos(5 * a))
    const q = (t, s, bend = 0) => [
      x + cos(a + bend) * reach * t,
      level + lift + s,
      z + sin(a + bend) * reach * t,
    ]
    const joint = q(0.412, -lift * (0.218 + 0.06 * sin(a)), 0.182 * cos(a))
    const elbow = q(0.718, -lift * 0.049, -0.18)
    beam(q(0, -lift * (0.419 + 0.155 * sin(a))), joint, r * 0.46, 0x695947, 7)
    beam(joint, elbow, r * 0.359, 0x70604d, 6)
    beam(elbow, q(1, h * 0.166), r * 0.257, 0x5e5141, 6)
    beam(joint, q(0.795, h * 0.123, 0.48), r * 0.172, 0x625744, 5)
    if (lime && i % 2 === 0) shrub(...q(0.97, h * 0.089), r * 2.35, r * 4.38, 0x495d35)
  }
  return [level + lift, h - lift, Math.min(width * 0.781, lime ? 5.04 : 6.76)]
}
