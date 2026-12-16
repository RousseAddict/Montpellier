import { frame, post, lathe, cos, sin, pi, tau, beam, tri, quad, polygon, g, tier, tint } from './mesh.mjs'
import { uv, photos } from './plates-photo.mjs'
const stone = 0xc4ab87,
  cream = 0xe3d2b3,
  zinc = 0x323b4a,
  iron = 0x323134,
  white = 0xffffff
const strip = (name, p, q, r, s, u, y, v, h) => quad(p, q, r, s, white, 22, ...uv(name, u, y), ...uv(name, v, h))
const tile = (f, name, x, y, v, w, h) =>
  strip(
    name,
    f.point(x - w / 2, y, v),
    f.point(x + w / 2, y, v),
    f.point(x + w / 2, y + h, v),
    f.point(x - w / 2, y + h, v),
    0,
    0,
    1,
    1,
  )
function rail(f, x, y, v, w, height = 0.84) {
  const a = x - w / 2,
    b = x + w / 2,
    p = f.point
  quad(
    p(a, y, v),
    p(b, y, v),
    p(b, y + height, v),
    p(a, y + height, v),
    iron,
    8,
    0,
    0,
    Math.min(62, Math.ceil(w / 0.35)),
    1,
  )
  f.box(x, y + height, v, w, 0.042, 0.061, iron)
  for (let j = 0; j <= Math.ceil(w / 1.75); j++)
    f.box(a + (w * j) / Math.ceil(w / 1.75), y, v, 0.045, height, 0.045, iron)
}
// The front and the returns share a continuous UV field. A change in the
// relief profile need not move the photographic features on the wall.
function relief(name, point, tex, xs, ys) {
  const add = (a, b, c) => tri(point(...a), point(...b), point(...c), white, 22, tex(...a), tex(...b), tex(...c))
  for (let i = 1; i < xs.length; i++)
    for (let j = 1; j < ys.length; j++) {
      const a = [xs[i - 1], ys[j - 1]],
        b = [xs[i], ys[j - 1]],
        c = [xs[i], ys[j]],
        d = [xs[i - 1], ys[j]]
      add(a, b, c)
      add(a, c, d)
    }
}
function lamp(f, x, y, v, scale) {
  const p = (u, h) => f.point(x + u * scale, y + h * scale, v)
  lathe(
    ...p(0, 0),
    [
      [0.33, 0],
      [0.33, 0.18],
      [0.21, 0.31],
      [0.13, 0.61],
      [0.094, 4.4],
      [0.16, 4.49],
      [0.084, 5.23],
    ].map(([r, h]) => [r * scale, h * scale]),
    iron,
    12,
  )
  for (let i of [-1, 0, 1]) {
    const u = i * 0.66,
      h = i ? 4.62 : 5.12
    beam(p(0, 4), p(u, h), 0.065 * scale, iron)
    lathe(
      ...p(u, h),
      [
        [0.1, 0],
        [0.18, 0.14],
        [0.247, 0.68, 0xf8e6b9, 24],
        [0.29, 0.73],
        [0.11, 0.89],
        [0, 1.12],
      ].map(([r, h, c, k]) => [r * scale, h * scale, c, k]),
      iron,
      6,
    )
  }
}
export function opera() {
  const f = frame(-12.76, 23.4, 0.707 + pi),
    b = f.box,
    p = f.point
  for (let i = 0; i < 7; i++)
    b(0, 34.19 + i * 0.165, 1.65 - i * 0.189, 27, 0.177, 5.61 - i * 0.378, tint(stone, 1 - i * 0.016))
  b(0, 34, -0.31, 24.76, 19.74, 0.76, stone)
  for (const s of [-1, 1]) b(s * 15.21, 34, -1.61, 5.83, 19.74, 0.84, stone)
  const tc = (x, h) => uv('theatre', 0.5 + x / 36.2, h)
  const edge = (x) => (Math.abs(x) > 12.37 ? -1.05 : 0.61)
  const shafts = [-9.51, -3.37, 3, 9.14]
  const elevation = (x, h) => {
    const t = Math.abs(x)
    let v = edge(x)
    if (h < 41.58) {
      if (t < 8.6 && Math.abs(x + 0.12 - 6.48 * Math.round((x + 0.12) / 6.48)) < 1.59 && h < 39.99) v -= 0.41
      if (h < 36.06 && t > 10.8) v += 0.13
    } else if (h < 51.59) {
      const d = Math.abs(x + 0.09 - 6.37 * Math.round((x + 0.09) / 6.37))
      if (t < 8.56 && Math.hypot(d, Math.max(0, h - 48.42)) < 1.79) v -= 0.47
      if (Math.abs(t - 15.38) < 0.94 && h < 46.49) v -= 0.12
    }
    return p(x, h, v)
  }
  const xs = [-18.1, -12.43, -12.35, 12.35, 12.43, 18.1]
  for (let i = -65; i <= 65; i++) xs.push(i * 0.273)
  const ys = [
    35.32, 35.95, 36.1, 39.97, 40.02, 41.37, 41.55, 41.61, 46.42, 46.52, 48.35, 48.7, 49.03, 49.31, 49.63, 49.89,
    50.06, 50.19, 50.31, 51.51, 51.65, 53.7, 54.25,
  ]
  relief(
    'theatre',
    elevation,
    tc,
    xs.sort((a, b) => a - b),
    ys,
  )
  // Turned shafts with bases, fluting and capitals sampled in the elevation.
  for (let x of shafts) {
    const levels = [
      [41.38, 0.75],
      [41.67, 0.77],
      [41.89, 0.62],
      [42.02, 0.68],
      [42.17, 0.55],
      [49.84, 0.51],
      [50, 0.64],
      [50.13, 0.57],
      [50.81, 0.78],
      [51.17, 0.89],
      [51.26, 0.92],
      [51.49, 0.9],
    ]
    const axis = (a, [y, r]) => [x + sin(a) * r, y, 0.76 + cos(a) * r]
    const angles = Array.from({ length: 25 }, (_, i) => ((i - 12) * pi) / 16)
    relief(
      'theatre',
      (a, b) => p(...axis(a, b)),
      (a, b) => tc(...axis(a, b)),
      angles,
      levels,
    )
    for (let s of [-1, 1]) post(...p(x + s * 0.69, 50.73, 1.06), 0.151, 0.32, stone, 9, 0.22)
    for (let h of [41.67, 42.01, 50, 51.27])
      b(x, h, 0.83, h > 51 ? 1.91 : 1.39, 0.068, h > 51 ? 1.63 : 1.22, stone)
    tier(2)
    for (let i = -6; i <= 6; i++)
      beam(p(...axis(i * 0.215, [42.16, 0.55])), p(...axis(i * 0.215, [49.86, 0.51])), 0.018, 0xad9679, 4)
    tier(0)
  }
  for (const s of [-1, 1]) {
    // Balustrade, raised wings and acroteria.
    b(15.25 * s, 34.2, -0.99, 5.67, 1.24, 0.42, stone)
    for (const h of [35.36, 36.12, 41.48, 42.11, 51.32, 53.48, 53.93]) {
      b(15.27 * s, h, -1, 5.71, 0.144, 0.84, stone)
      b(15.27 * s, h + 0.15, -1.03, 5.71, 0.07, 0.91, cream)
    }
    for (let i = 0; i < 8; i++) b(s * 17.57, 42.36 + i * 1.04, -1.02, 1, 0.12, 0.24, stone)
    for (let i = 0; i <= 23; i++) {
      const u = s * (3.32 + i * 0.342)
      lathe(
        ...p(u, 54.03, 0.55),
        [
          [0.126, 0],
          [0.124, 0.19],
          [0.069, 0.36],
          [0.109, 0.55],
          [0.061, 0.78],
          [0.12, 0.88],
        ],
        stone,
        7,
      )
    }
    b(s * 7.32, 54.89, 0.57, 8.49, 0.19, 0.57, stone)
    b(s * 7.32, 55.09, 0.57, 8.59, 0.071, 0.66, cream)
    for (let x of [7.6, 9.6, 15.85]) {
      const wing = x > 13
      lathe(
        ...p(s * x, wing ? 54.17 : 55.12, wing ? -1 : 0.56),
        [
          [0.34, 0],
          [0.33, 0.2],
          [0.184, 0.33],
          [0.35, 0.49],
          [0.37, 0.72],
          [0.17, 0.95],
          [0.24, 1.03],
          [0, 1.37],
        ],
        0x887b66,
        14,
      )
    }
    lamp(f, s * 12.05, 35.32, 1.64, 1.05)
    for (let x of [3.31, 9.91]) lamp(f, s * x, 37.58, 0.93, 0.302)
  }
  for (let [h, d, r] of [
    [41.35, 0.19, 1.14],
    [41.57, 0.12, 1.42],
    [41.76, 0.061, 1.3],
    [51.62, 0.094, 1.27],
    [52, 0.11, 1.24],
    [53.35, 0.114, 1.29],
    [53.6, 0.17, 1.64],
    [53.83, 0.13, 1.76],
    [54.18, 0.18, 1.37],
  ]) {
    b(0, h, r / 2, 24.85, d, r, h === 53.83 ? cream : stone)
  }
  for (let i = -39; i <= 39; i++) b(i * 0.312, 53.09, 0.852, 0.173, 0.24, 0.553, stone)
  // The silhouette of the allegorical group is cut along the stonework,
  // including the spaces between each wing and the central cartouche.
  const outline = [
    [258, 251],
    [260, 188],
    [268, 174],
    [279, 170],
    [291, 175],
    [304, 192],
    [311, 173],
    [307, 151],
    [319, 143],
    [282, 119],
    [281, 111],
    [313, 107],
    [339, 114],
    [357, 106],
    [372, 93],
    [394, 87],
    [386, 105],
    [401, 109],
    [407, 103],
    [403, 86],
    [413, 83],
    [413, 74],
    [430, 74],
    [433, 85],
    [440, 87],
    [439, 102],
    [452, 106],
    [456, 101],
    [452, 87],
    [474, 94],
    [493, 108],
    [508, 117],
    [520, 106],
    [537, 104],
    [565, 108],
    [567, 116],
    [534, 137],
    [529, 161],
    [538, 166],
    [519, 173],
    [530, 193],
    [543, 175],
    [555, 169],
    [568, 173],
    [576, 194],
    [576, 251],
  ]
  const pos = ([x, y], v) => p((x - 421) * 0.0247, 54.23 + (252 - y) * 0.0247, v)
  const front = outline.map((a) => pos(a, 1.29)),
    back = outline.map((a) => pos(a, -0.15))
  const project = (pt) => [(pt[0] + 12.76) * cos(0.707 + pi) + (pt[2] - 23.4) * sin(0.707 + pi), pt[1]]
  polygon([front], project, white, 22, (pt) =>
    uv('clock', 0.5 + project(pt)[0] / (0.0247 * 334), (pt[1] - 54.23) / (0.0247 * 182)),
  )
  polygon([back], project, stone)
  for (let i = 0; i < front.length; i++) {
    const j = (i + 1) % front.length
    quad(front[i], front[j], back[j], back[i], stone)
  }
  for (let j = 0; j < 48; j++) {
    const q = (a, r, v) => p(r * cos(a), 55.91 + r * sin(a), v),
      a = (tau * j) / 48,
      t = a + tau / 48
    beam(q(a, 0.684, 1.36), q(t, 0.684, 1.36), 0.059, 0x786349, 6)
    beam(q(a, 0.774, 1.39), q(t, 0.774, 1.39), 0.049, 0xc19e65, 6)
  }
  // Roof behind the ornamental group. Preserve the high fly tower at the rear.
  for (let s of [-1, 1]) {
    const x = s * 5.65
    tri(p(x - 1.86, 55.17, 0.76), p(x + 1.86, 55.17, 0.76), p(x, 55.97, 0.76), stone)
    for (let j of [-1, 1]) beam(p(x + j * 1.91, 55.18, 0.84), p(x, 55.99, 0.84), 0.103, cream, 6)
    for (let i = 0; i < 27; i++) b(s * (0.21 + i * 0.448), 54.19, -9.42, 0.094, 4.792, 0.163, 0x797977)
    for (let i = 0; i < 14; i++) b(s * 12.56, 54.19, -9.73 - i * 0.9, 0.113, 4.814, 0.068, 0x707170)
    for (let x of [4.46, 9.55]) {
      const [i, j] = f.p(s * x, 4.6),
        h = g(i, j)
      lathe(
        i,
        h - 0.143,
        j,
        [
          [0.553, 0],
          [0.584, 0.22],
          [0.336, 0.45],
          [0.447, 0.6],
          [0.656, 1.04],
          [0.709, 1.43],
          [0.747, 1.51],
          [0.724, 1.62],
          [0, 1.62],
        ],
        0xb3a06f,
        20,
      )
      for (let k = 0; k < 11; k++) {
        let a = (k * tau) / 11
        lathe(
          i + 0.43 * sin(a),
          h + 1.32,
          j + 0.43 * cos(a),
          [
            [0.244, 0],
            [0.396, 0.331],
            [0.31, 0.672],
            [0, 0.931 + 0.21 * cos(a * 4)],
          ],
          k % 2 ? 0x47532a : 0x627138,
          7,
        )
      }
    }
  }
  b(0, 54, -9.51, 24.91, 4.982, 0.298, 0x525861)
  for (let y of [54.22, 58.74, 59.03]) b(0, y, -9.497, 25.07, 0.139, 0.416, 0x82827d)
  // People obscure the lower panels in the photograph. Rebuild the recessed
  // timber doors and plinths instead of projecting the street onto them.
  for (let x of [-6.53, -0.139, 6.23]) {
    b(x, 35.26, 0.495, 3.355, 1.634, 0.373, 0x192021)
    for (let i of [-1, 1]) {
      const u = x + i * 0.744
      b(u, 35.44, 0.711, 1.266, 1.365, 0.079, 0x273033)
      b(u, 35.56, 0.758, 1.029, 1.132, 0.037, 0x172023)
      for (let j = -2; j <= 2; j++) b(u + j * 0.185, 35.61, 0.792, 0.039, 1.018, 0.049, 0x262f32)
      b(x + i * 0.117, 36.29, 0.748, 0.069, 0.435, 0.108, 0xa78453)
      const k = x + i * 1.899
      for (let j = 0; j < 3; j++) b(k, 35.24 + j * 0.532, 0.543, 0.613, 0.51, 0.423, j === 1 ? 0xbba488 : stone)
    }
    b(x, 35.26, 0.63, 3.352, 0.134, 0.628, 0x7a6b59)
    b(x, 36.844, 0.607, 3.246, 0.103, 0.237, 0x202729)
  }
  for (let s of [-1, 1]) {
    b(10.452 * s, 35.21, 0.42, 3.753, 0.902, 0.579, stone)
    b(10.452 * s, 36.09, 0.476, 3.832, 0.097, 0.662, cream)
    b(15.17 * s, 34.85, -0.816, 5.63, 1.21, 0.456, stone)
    b(15.17 * s, 35.96, -0.78, 5.68, 0.159, 0.613, cream)
    b(15.17 * s, 35.05, -0.699, 5.68, 0.379, 0.671, stone)
    b(s * 14.298, 35.36, -0.656, 1.62, 0.911, 0.117, 0x272725)
  }
}

const line = -0.683,
  front = frame(9.5, -37.25, line)
const houses = {
  B140277: ['midi', -0.06, 13.72, [0.145, 0.315, 0.493, 0.678, 0.866]],
  B140293: ['gazette', 13.72, 33.53, [0.104, 0.27, 0.425, 0.581, 0.745, 0.908]],
  B140298: ['bank', 33.53, 56.92, [0.123, 0.306, 0.498, 0.685, 0.882]],
}
function windowTop(f, x, v, y, w, h, name) {
  const b = f.box,
    p = f.point
  b(x, y, v - 0.6, w - 0.17, h * 0.77, 1.16, zinc)
  b(x, y + h * 0.74, v - 0.57, w * 0.83, h * 0.112, 1.13, stone)
  b(x, y + h * 0.83, v - 0.54, w * 0.45, h * 0.104, 1.04, stone)
  const outline = [
    [0, 0],
    [0.02, 0.56],
    [0.13, 0.69],
    [0.27, 0.765],
    [0.31, 0.87],
    [0.44, 0.96],
    [0.5, 0.993],
    [0.6, 0.96],
    [0.72, 0.87],
    [0.75, 0.79],
    [0.9, 0.68],
    [0.99, 0.54],
    [1, 0],
  ]
  const proj = ([u, t]) => [x + (u - 0.5) * w, y + t * h]
  const verts = outline.map((pt) => p(...proj(pt), v))
  polygon(
    [verts],
    (pt) => outline[verts.indexOf(pt)],
    white,
    22,
    (pt) => uv(name, ...outline[verts.indexOf(pt)]),
  )
  for (let i = 1; i < outline.length; i++) {
    const a = proj(outline[i - 1]),
      d = proj(outline[i])
    quad(p(...a, v), p(...d, v), p(...d, v - 0.54), p(...a, v - 0.54), stone)
    if (i > 1 && i < outline.length - 1) beam(p(...a, v + 0.012), p(...d, v + 0.012), 0.044, cream, 6)
  }
}
function stripGlass(f, u, h, v, w, height, n) {
  const q = (x, y) => f.point(u + x * w, h + y * height, v)
  quad(q(-0.5, 0), q(0.5, 0), q(0.5, 1), q(-0.5, 1), 0x223847, 30, 0, 0, n, 1)
}
function turret(east) {
  const [x, z] = east ? front.p(58.43, -4.09) : front.p(-0.76, -4.5)
  const r = east ? 4.405 : 4.566,
    name = east ? 'corner' : 'rotunda',
    base = east ? 38.22 : 38
  const end = east ? 57.48 : 57.45,
    bays = east ? 8 : 9,
    ang = tau / bays
  const p = (a, h, d) => front.point((east ? 58.43 : -0.76) + d * sin(a), h, (east ? -4.09 : -4.5) + d * cos(a))
  lathe(
    x,
    33,
    z,
    [
      [r - 0.22, 0],
      [r - 0.22, base - 33],
      [r, base - 33],
    ],
    0x47413a,
    72,
  )
  const ys = east
    ? [
        base,
        38.44,
        39.83,
        41.1,
        41.47,
        41.72,
        42.61,
        44.79,
        45.75,
        46.13,
        46.89,
        48.97,
        49.91,
        50.3,
        51.15,
        53,
        54,
        54.44,
        55.3,
        56.49,
        end,
      ]
    : [base, 41.42, 45.91, 50.1, 54.06, 54.44, 55.3, end]
  for (let i = 0; i < bays; i++) {
    const axis = i * ang + (east ? 0.116 : -0.154)
    const tangent = frame(x, z, line - axis)
    const pt = (u, y) =>
      p(axis + (u - 0.5) * ang, y, r - (y > 54 ? (y - 54) * 0.214 : 0) - 0.08 * cos((u - 0.5) * tau))
    for (let j = 0; j < 14; j++)
      for (let k = 1; k < ys.length; k++) {
        const l = j / 14,
          u = (j + 1) / 14,
          y = ys[k - 1],
          t = ys[k]
        strip(name, pt(l, y), pt(u, y), pt(u, t), pt(l, t), l, y, u, t)
      }
    const w = east ? 2.38 : 2.19
    tangent.box(0, 34.1, r - 0.166, w, base - 34.1, 0.18, 0x23323a)
    stripGlass(tangent, 0, 34.18, r - 0.027, w - 0.052, base - 34.36, 3)
    for (let s of [-1, 1]) {
      tangent.box((s * w) / 2, 34.06, r - 0.045, 0.21, base - 34.06, 0.29, stone)
      tangent.box(s * w * 0.218, 34.1, r - 0.02, 0.045, base - 34.1, 0.07, iron)
    }
    if (east && i === 1) tile(tangent, 'fin', 0, 36.98, r + 0.019, 1.41, 0.87)
    for (let h of [34.52, 36.84, base - 0.12]) tangent.box(0, h, r - 0.046, w, 0.081, 0.13, iron)
    if (east) {
      const ornaments = frame(x, z, line - axis - ang * 0.5)
      tile(ornaments, 'putti', 0, 50.04, r + 0.188, 1.405, 3.36)
      tile(ornaments, 'arch', 0, 38.41, r + 0.18, 1.45, 2.96)
      // Closely paired engaged columns on the curved intermediate storeys.
      for (let s of [-1, 1]) {
        const pt = p(axis + ang * s * 0.393, 41.45, r + 0.027)
        lathe(
          ...pt,
          [
            [0.29, 0],
            [0.29, 0.24],
            [0.24, 0.32],
            [0.25, 0.47],
            [0.206, 0.56],
            [0.187, 7.02],
            [0.23, 7.11],
            [0.225, 7.28],
            [0.31, 7.54],
            [0.337, 7.75],
            [0.373, 7.84],
          ],
          0xc09e71,
          12,
        )
        const shaft = frame(x, z, line - axis - ang * s * 0.393)
        for (let k = 0; k < 10; k++) {
          const side = (u, h) =>
            shaft.point(0.267 * sin((u - 0.5) * pi), h, r + 0.064 + 0.246 * cos((u - 0.5) * pi))
          const a = k * 0.1,
            b = a + 0.1
          strip('shaft', side(a, 41.77), side(b, 41.77), side(b, 49.17), side(a, 49.17), a, 0, b, 1)
        }
        for (let j = -1; j <= 1; j++)
          post(...p(axis + ang * s * 0.393 + j * 0.033, 48.62, r + 0.212), 0.052, 0.43, stone, 6, 0.081)
      }
      tangent.box(0, 45.59, r + 0.128, 1.93, 0.162, 0.425, stone)
      rail(tangent, 0, 45.76, r + 0.35, 1.87, 0.88)
      for (let s of [-1, 1]) tile(tangent, 'console', s * 1.175, 38.82, r + 0.001, 0.388, 1.66)
    }
  }
  for (let [y, d, h] of [
    [base, 0.22, 0.07],
    [41.47, 0.46, 0.16],
    [45.75, 0.16, 0.062],
    [49.91, 0.58, 0.178],
    [54, 0.56, 0.159],
  ]) {
    lathe(
      x,
      y,
      z,
      [
        [r - 0.25, -h - 0.216],
        [r + d * 0.41, -h - 0.17],
        [r + d * 0.62, -h - 0.11],
        [r + d * 0.78, -h - 0.073],
        [r + d * 0.81, -h],
        [r + d, -h],
        [r + d, 0.016],
        [r - 0.28, 0.028],
      ],
      stone,
      72,
    )
    if (y === 54 || (!east && y > 40)) {
      const rad = r + d - 0.048
      for (let i = 0; i < 72; i++) {
        const a = (i * tau) / 72,
          t = ((i + 1) * tau) / 72
        quad(p(a, y, rad), p(t, y, rad), p(t, y + 0.89, rad), p(a, y + 0.89, rad), iron, 8, 0, 0, 1, 1)
        beam(p(a, y + 0.89, rad), p(t, y + 0.89, rad), 0.034, iron, 5)
      }
    }
    if (y === 49.91 || y === 41.47) {
      for (let i = 0; i < 72; i++) {
        const a = (i * tau) / 72,
          t = ((i + 1) * tau) / 72
        if (east)
          strip(
            name,
            p(a, y, r + d - 0.054),
            p(t, y, r + d - 0.054),
            p(t, y + 0.87, r + d - 0.054),
            p(a, y + 0.87, r + d - 0.054),
            (i % 9) / 9,
            y,
            ((i % 9) + 1) / 9,
            y + 0.87,
          )
        if (i % 3 === 0)
          lathe(
            ...p(a, y - 0.74, r + 0.082),
            [
              [0.086, 0],
              [0.156, 0.28],
              [0.255, 0.48],
              [0.27, 0.57],
            ],
            stone,
            8,
          )
      }
    }
  }
  // Radial sections of the two roof surveys. Include the returns behind the
  // dormers and a continuous cap under the neck of the eastern lantern.
  const prof = east
    ? [
        [3.64, 57.41],
        [3.71, 57.55],
        [3.69, 57.69],
        [3.08, 57.83],
        [2.87, 58.12],
        [2.68, 58.43],
        [2.62, 58.86],
        [2.64, 59.11],
        [3.01, 59.43],
        [3.21, 59.98],
        [3.28, 60.49],
        [3.09, 61.12],
        [2.76, 61.41],
        [2.05, 61.9],
        [1.78, 62.14],
        [1.68, 62.69],
      ]
    : [
        [3.76, 57.37],
        [3.83, 57.9],
        [3.22, 58.3],
        [3.31, 58.8],
        [3.24, 59.63],
        [3.01, 60.33],
        [2.63, 61],
        [2.11, 61.5],
        [1.48, 61.9],
        [0.77, 62.2],
      ]
  lathe(
    x,
    end - 0.08,
    z,
    [
      [0, 0],
      [3.83, 0],
      [3.94, 0.07],
      [3.82, 0.22],
      [0, 0.22],
    ],
    stone,
    72,
  )
  for (let j = 0; j < 72; j++) {
    const a = (tau * j) / 72,
      t = (tau * (j + 1)) / 72
    for (let i = 1; i < prof.length; i++) {
      const [rr, h] = prof[i - 1],
        [dd, H] = prof[i]
      quad(p(a, h, rr), p(t, h, rr), p(t, H, dd), p(a, H, dd), tint(zinc, 1 + 0.05 * cos(j * 1.55)))
      if (j % 6 === 0) beam(p(a, h, rr + 0.018), p(a, H, dd + 0.018), 0.035, 0x677078, 6)
    }
  }
  for (let i = 0; i < 6; i++) {
    const a = (i * tau) / 6 + 0.115,
      f = frame(x, z, line - a),
      y = east ? 60.52 : 59.55,
      rad = east ? 3.39 : 3.42
    const eye = (t, r, d) => f.point(r * cos(t), y + r * 1.16 * sin(t), d)
    for (let j = 0; j < 28; j++) {
      const t = (j * tau) / 28,
        b = ((j + 1) * tau) / 28
      const tex = (t) => uv('eye', 0.5 + 0.45 * cos(t), 0.5 + 0.498 * sin(t))
      tri(eye(0, 0, rad), eye(t, 0.944, rad), eye(b, 0.944, rad), white, 22, uv('eye', 0.5, 0.5), tex(t), tex(b))
      quad(eye(t, 0.941, rad), eye(t, 0.94, rad - 1.28), eye(b, 0.94, rad - 1.28), eye(b, 0.941, rad), zinc)
      beam(eye(t, 0.937, rad), eye(b, 0.937, rad), 0.061, 0x939392, 6)
      beam(eye(t, 0.741, rad + 0.02), eye(b, 0.741, rad + 0.02), 0.038, 0xa3a09a, 5)
    }
  }
  lathe(
    x,
    prof.at(-1)[1] - 0.06,
    z,
    east
      ? [
          [1.731, 0],
          [1.58, 0.11],
          [1.37, 0.26],
          [0.94, 0.31],
          [0.95, 0.44],
          [1.13, 0.55],
          [0.915, 0.91],
          [0.76, 1],
          [0.67, 1.14],
          [0.85, 1.22],
          [0.92, 1.65],
          [0.75, 2.05],
          [0.42, 2.39],
          [0.36, 2.58],
          [0.59, 2.63],
          [0.28, 2.75],
          [0.187, 3.12],
          [0.27, 3.25],
          [0.083, 3.47],
          [0.027, 5.25],
          [0, 5.47],
        ]
      : [
          [0.79, 0],
          [0.54, 0.39],
          [0.18, 0.8],
          [0.12, 1.3],
          [0.46, 2.62],
          [0.43, 2.91],
          [0.12, 3.07],
          [0, 5.17],
        ],
    0x555b62,
    36,
  )
}
export function frontage(id, faces) {
  if (!houses[id]) return faces
  const [name, l, r, centres] = houses[id]
  const w = r - l,
    b = front.box,
    p = front.point,
    bank = name === 'bank',
    midi = name === 'midi'
  const controls = photos[name].at(-1),
    [start, a, c, d, end] = controls.map((row) => row[0]),
    xc = (l + r) / 2
  const axes = centres.map((u) => l + w * u)
  const xs = [l, r],
    width = bank ? 0.97 : midi ? 0.735 : 0.826
  const ys = [start, end]
  for (let i = 0; i < 4; i++) {
    const y = controls[i][0],
      next = controls[i + 1][0]
    ys.push(y + 0.21, y + 0.3, next - 0.939, next - 0.84, next)
  }
  for (let x of axes)
    xs.push(x - width - 0.21, x - width - 0.05, x - width, x, x + width, x + width + 0.05, x + width + 0.21)
  const pt = (x, y) => {
    const dx = Math.min(...axes.map((u) => Math.abs(x - u)))
    const inside = controls.slice(1).some(([h], i) => y >= controls[i][0] + 0.276 && y < h - 0.87)
    return p(x, y, 0.344 - (inside && dx <= width + 0.01 ? 0.271 : 0))
  }
  relief(
    name,
    pt,
    (x, h) => uv(name, (x - l) / w, h),
    xs.sort((a, b) => a - b),
    [...new Set(ys)].sort((a, b) => a - b),
  )
  b(xc, 33, -0.31, w, start - 33, 0.73, stone)
  for (let u of [l + 0.097, r - 0.097]) b(u, start, -0.07, 0.186, end - start, 0.829, stone)
  if (bank)
    for (let [i, u] of axes.entries()) {
      const width = i === 0 || i === 4 ? 4.04 : 3.72
      b(u, 34.12, 0.086, width, 3.67, 0.16, 0x22353e)
      stripGlass(front, u, 34.2, 0.179, width, 3.49, 4)
      for (let s of [-1, 1]) b(u + s * 0.176, 35.13, 0.28, 0.04, 0.73, 0.12, 0xa49980)
      b(u, 34.19, 0.115, width, 0.229, 0.364, 0x61534a)
      for (let j = -2; j <= 2; j++) b(u + (width * j) / 4, 34.12, 0.197, 0.069, 3.67, 0.09, iron)
      b(u, 36.691, 0.203, width, 0.103, 0.083, iron)
      if (i === 3 || i === 4) tile(front, 'fin', u, 36.82, 0.277, 1.49, 0.85)
    }
  for (let [h, dz] of [
    [start, 0.41],
    [a, 0.804],
    [c, 0.486],
    [d, 0.792],
    [end, 0.726],
  ]) {
    b(xc, h - 0.187, dz * 0.439, w, 0.161, dz * 1.12, stone)
    b(xc, h - 0.032, dz * 0.457, w, 0.057, dz * 1.14, cream)
    if (h === d || h === end || (!bank && h === a)) rail(front, xc, h, dz, w - 0.089, h === end ? 0.674 : 0.828)
    if (h === a && bank)
      strip(name, p(l, h, dz), p(r, h, dz), p(r, h + 0.886, dz), p(l, h + 0.886, dz), 0, h, 1, h + 0.886)
    if (h === start) continue
    for (let u of axes) {
      for (let s of [-1, 1]) {
        const x = u + s * (bank ? 1.264 : midi ? 0.966 : 1.08)
        if (h !== c) {
          b(x, h - 0.44, 0.502, 0.206, 0.292, 0.341, stone)
          b(x, h - 0.663, 0.42, 0.157, 0.245, 0.193, stone)
          if (bank) tile(front, 'console', x, h - 1.74, 0.685, 0.662, 1.61)
          else beam(p(x, h - 0.701, 0.341), p(x, h - 0.186, dz - 0.113), 0.093, stone, 6)
        }
      }
      if (h === c) {
        const width = bank ? 2.39 : midi ? 2.73 : 2.958
        b(u, h - 0.14, 0.497, width, 0.136, 0.722, stone)
        rail(front, u, h, 0.852, width, 0.819)
      }
    }
  }
  for (let i = 0; i < axes.length; i++) {
    const u = axes[i],
      big = bank && (i === 0 || i === 4)
    windowTop(
      front,
      u,
      0.08,
      end,
      big ? 2.981 : bank ? 2.21 : 1.723,
      big ? 4.31 : bank ? 3.36 : midi ? 2.71 : 2.8,
      big ? 'large' : bank ? (i === 3 ? 'side' : 'dormer') : 'west',
    )
  }
  const n = Math.ceil(w / 0.624),
    h = bank ? 57.56 : 56.57
  for (let i = 0; i < n; i++) {
    const x = l + (i * w) / n,
      t = x + w / n
    strip('tiles', p(x, end - 0.022, 0.277), p(t, end - 0.022, 0.277), p(t, h, -0.71), p(x, h, -0.71), 0, 0, 1, 1)
    beam(p(x, end, 0.288), p(x, h, -0.688), 0.019, 0x747572, 5)
  }
  b(xc, h - 0.03, -0.742, w, 0.143, 0.229, 0x737678)
  const chimneys = bank
    ? [
        [38.956, 60.66],
        [46.846, 60.66],
        [51.424, 60.69],
      ]
    : midi
      ? []
      : [
          [18.072, 59.27],
          [29.99, 59.35],
        ]
  for (let [u, t] of chimneys) {
    b(u, h + 0.27, -3.52, 0.835, t - h - 0.27, 1.861, 0xa67b65)
    b(u, t - 0.063, -3.52, 0.952, 0.141, 1.938, 0x945a47)
    for (let d of [-0.41, 0.41]) post(...p(u, t + 0.044, -3.52 + d), 0.172, 0.342, 0x894a33, 9, 0.144)
  }
  if (bank || midi) turret(bank)
  return faces.filter(([kind, [ring]]) => {
    if (kind === 'G') return true
    let u = ring.map(([x, y, z]) => (x - 9.5) * cos(line) + (z + 37.25) * sin(line))
    let v = ring.map(([x, y, z]) => -(x - 9.5) * sin(line) + (z + 37.25) * cos(line))
    if (Math.min(...v) > -1.04) return false
    if (bank && Math.min(...u) > 54.63 && Math.min(...v) > -8.32) return false
    if (midi && Math.max(...u) < 2.72 && Math.min(...v) > -9.25) return false
    return true
  })
}
