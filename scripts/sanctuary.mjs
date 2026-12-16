// Église Saint-Roch, B137061. Dimensions in the municipal survey frame.
// Front elevation and mouldings based on DRAC Occitanie, DUO Saint Roch,
// and the exterior views in Wikimedia Commons, Église Saint-Roch de Montpellier.
import { frame, polygon, quad, tri, beam, post, lathe, cos, sin, pi, tier, g, tint } from './mesh.mjs'

const axis = -0.00595,
  front = frame(-268.46, -26.18, axis),
  sides = [-1, 1]
const chalk = 0xeadac0,
  stone = 0xd7c4a6,
  honey = 0xc1aa8d,
  shade = 0x806e5c,
  slate = 0x43474f,
  iron = 0x393738
const site = (u, v, theta = 0) => frame(...front.p(u, v), axis + theta)

// Sweep the profile from the reveal to the outer lip. Two centres give the
// pointed head a tangent at the spring and a sharp crown.
function ogive(f, x, y, z, r, profile, fill) {
  for (const s of sides) {
    const at = (i, [dr, dz]) => {
      let a = (i * pi) / 24
      return f.point(x + s * (2 * cos(a) - 1) * (r + dr), y + 2 * (r + dr) * sin(a), z + dz)
    }
    for (let i = 0; i < 8; i++) {
      if (fill) tri(f.point(x, y, z + profile[0][1]), at(i, profile[0]), at(i + 1, profile[0]), fill)
      for (let j = 1; j < profile.length; j++) {
        let a = profile[j - 1],
          b = profile[j]
        quad(at(i, a), at(i + 1, a), at(i + 1, b), at(i, b), b[2])
      }
    }
  }
}
function round(f, x, y, z, r, profile, fill, n = 48) {
  const at = (i, [dr, dz]) =>
    f.point(x + (r + dr) * cos((2 * pi * i) / n), y + (r + dr) * sin((2 * pi * i) / n), z + dz)
  for (let i = 0; i < n; i++) {
    if (fill) tri(f.point(x, y, z + profile[0][1]), at(i, profile[0]), at(i + 1, profile[0]), fill)
    for (let j = 1; j < profile.length; j++) {
      let a = profile[j - 1],
        b = profile[j]
      quad(at(i, a), at(i + 1, a), at(i + 1, b), at(i, b), b[2])
    }
  }
}
function rose() {
  const f = front,
    y = 52.1
  round(
    f,
    0,
    y,
    -0.19,
    2.48,
    [
      [0, 0],
      [0, 0.19, shade],
      [0.11, 0.24, chalk],
      [0.17, 0.11, honey],
      [0.23, 0.1, shade],
      [0.32, 0.25, stone],
      [0.45, 0.28, chalk],
      [0.5, -0.13, honey],
    ],
    0x27232a,
    80,
  )
  const p = (t, r, d) => f.point(r * cos(t), y + r * sin(t), d)
  for (let i = 0; i < 16; i++) {
    let t = (i * pi) / 8
    const blue = [0x263449, 0x3e3037, 0x333d50, 0x413437][i % 4]
    for (let s of sides) {
      tri(p(t, 0.36, -0.16), p(t + s * 0.158, 1.36, -0.16), p(t, 1.82, -0.16), blue)
      beam(p(t + (s * pi) / 16, 0.36, -0.04), p(t + (s * pi) / 16, 1.36, -0.04), 0.056, stone, 6)
      beam(p(t + (s * pi) / 16, 1.36, -0.04), p(t + s * 0.107, 1.65, -0.04), 0.056, chalk, 6)
      beam(p(t + s * 0.107, 1.65, -0.04), p(t + s * 0.185, 1.91, -0.04), 0.064, honey, 6)
      beam(p(t + s * 0.16, 2.19, -0.04), p(t + (s * pi) / 16, 2.5, -0.04), 0.066, chalk)
    }
    round(
      f,
      2 * cos(t),
      y + 2 * sin(t),
      -0.138,
      0.292,
      [
        [0, 0],
        [0, 0.09, honey],
        [0.078, 0.142, chalk],
        [0.119, 0.02, stone],
      ],
      blue,
      10,
    )
    tier(2)
    for (let j = 0; j < 3; j++) {
      const a = t + (j * 2 * pi) / 3
      round(
        f,
        2 * cos(t) + 0.152 * cos(a),
        y + 2 * sin(t) + 0.152 * sin(a),
        -0.103,
        0.143,
        [
          [0, 0],
          [0.026, 0.033, honey],
        ],
        null,
        8,
      )
    }
    tier(0)
  }
  round(
    f,
    0,
    y,
    -0.13,
    0.304,
    [
      [0, 0],
      [0.043, 0.164, honey],
      [0.142, 0.19, chalk],
      [0.167, 0.023, stone],
    ],
    0x514244,
    32,
  )
}
function portal(x, main) {
  const { point: p, box: b } = front
  const spring = main ? 40.26 : 39.86,
    radius = main ? 1.58 : 0.748,
    count = main ? 6 : 4,
    base = main ? -0.174 : 0.188,
    span = main ? 3.53 : 2.04,
    top = main ? 48.52 : 45.63
  const step = main ? 0.227 : 0.178
  const profile = [[0, 0]]
  for (let i = 0; i < count; i++) {
    let r = i * step,
      d = i * 0.105
    profile.push(
      [r + 0.024, d + 0.137, shade],
      [r + 0.087, d + 0.169, chalk],
      [r + step - 0.026, d + 0.14, stone],
      [r + step, d + 0.105, honey],
    )
    for (let s of sides) {
      let u = x + s * (radius + r + step * 0.5)
      b(u, 36.55, base + d - 0.109, step + 0.01, spring - 36.55, 0.396, honey)
      lathe(
        ...p(u, 36.65, base + d + 0.148),
        [
          [0.147, 0],
          [0.13, 0.4],
          [0.084, 0.52],
          [0.078, spring - 37.02],
          [0.137, spring - 36.86],
          [0.15, spring - 36.65],
        ],
        i % 2 ? stone : chalk,
        8,
      )
    }
  }
  profile.push(
    [step * count + 0.094, count * 0.105 + 0.126, stone],
    [step * count + 0.178, count * 0.105 + 0.152, chalk],
    [step * count + 0.195, -0.125, honey],
  )
  ogive(front, x, spring, base, radius, profile, stone)
  const lintel = spring - 0.06,
    w = radius * 2
  b(x, 36.56, base, w, lintel - 36.56, 0.047, 0x1b1715)
  for (let i = 0; i < 18; i++) {
    if (main && i < 9) continue
    b(
      x + ((i + 0.5) / 18 - 0.5) * w,
      36.64,
      base + 0.057,
      w / 18 - 0.012,
      lintel - 36.74,
      0.051,
      tint(0x2d554c, 1 + 0.107 * sin(i * 42)),
    )
  }
  b(x, lintel - 0.074, base + 0.109, w, 0.212, 0.196, honey)
  if (main)
    lathe(
      ...p(x, 36.65, 0.047),
      [
        [0.289, 0],
        [0.284, 0.37],
        [0.17, 0.579],
        [0.163, 2.99],
        [0.375, 3.16],
        [0.222, 3.74],
        [0.141, 3.79],
      ],
      chalk,
      8,
    )
  for (let s of sides) {
    const a = p(x + s * span, 42.97, 0.657),
      t = p(x, top, 0.657)
    quad(a, t, p(x, top, -0.21), p(x + s * span, 42.97, -0.21), honey)
    beam(a, t, 0.148, chalk, 7)
    beam(p(x + s * span, 42.67, 0.53), p(x, top - 0.3, 0.53), 0.098, honey, 7)
  }
  b(x, top - 0.19, 0.411, 0.46, 0.49, 0.64, chalk)
  round(
    front,
    x,
    main ? 45.66 : 43.72,
    main ? -0.191 : 0.158,
    main ? 0.694 : 0.429,
    [
      [0, 0],
      [0.043, 0.067, honey],
      [0.098, 0.083, chalk],
      [0.131, -0.12, honey],
    ],
    stone,
    32,
  )
}
function niche(f, x, y, z, r, h, glass) {
  const tone = glass ? 0x36353a : 0xbda98e
  f.box(x, y, z, r * 2, h, 0.066, tone)
  ogive(
    f,
    x,
    y + h,
    z,
    r,
    [
      [0, 0.03],
      [0.039, 0.144, shade],
      [0.118, 0.191, chalk],
      [0.162, 0.106, stone],
      [0.211, 0.184, honey],
      [0.243, -0.157, stone],
    ],
    tone,
  )
  for (let s of sides) f.box(x + s * (r + 0.083), y, z, 0.175, h, 0.302, stone)
  f.box(x, y - 0.153, z, 2 * r + 0.61, 0.155, 0.434, chalk)
  if (glass) {
    f.box(x, y, z + 0.094, 0.075, h, 0.125, honey)
    for (let s of sides) {
      ogive(f, x + (s * r) / 2, y + h, z + 0.064, r * 0.5 - 0.04, [
        [0, 0],
        [0.037, 0.082, stone],
        [0.086, 0.04, honey],
      ])
      f.box(x + (s * r) / 2, y, z + 0.067, 0.026, h, 0.047, iron)
    }
    for (let j = 1; j <= 5; j++) f.box(x, y + (j * h) / 5, z + 0.071, 2 * r, 0.044, 0.04, 0x201f24)
    round(
      f,
      x,
      y + h + r * 0.996,
      z + 0.072,
      r * 0.206,
      [
        [0, 0],
        [0.033, 0.072, stone],
        [0.076, 0.033, honey],
      ],
      0x432e33,
      16,
    )
  }
}
const landing = 36.65,
  run = 0.386,
  rise = 0.155,
  nose = 1.805,
  count = 12
export function parvisHeight(x, z, h) {
  const u = (x + 268.46) * cos(axis) + (z + 26.18) * sin(axis)
  const v = (z + 26.18) * cos(axis) - (x + 268.46) * sin(axis)
  if (Math.abs(u) > 10.69 || v < 0 || v > nose + count * run) return h
  return Math.max(h, landing - Math.max(0, Math.ceil((v - nose) / run)) * rise)
}
function facade() {
  const { box: b, point: p } = front
  b(0, 35.02, 0.66, 21.38, 1.63, 2.29, honey, 250)
  for (let j = 1; j <= count; j++) {
    let h = landing - j * rise,
      d = nose + (j - 0.5) * run
    b(0, h - 1.74, d, 21.38, 1.74, run, j % 2 ? stone : 0xd4c2a9, 250)
    b(0, h - 0.059, d + 0.199, 21.39, 0.055, 0.044, chalk)
  }
  for (let s of sides) {
    let u = 7.06 * s
    portal(u, false)
    niche(front, u, 48.34, 0.178, 0.923, 5.49, false)
    ogive(front, u, 53.85, 0.236, 1.07, [
      [0, 0],
      [0.106, 0.161, chalk],
      [0.198, -0.134, honey],
    ])
    for (let t of sides) {
      let x = u + t * 0.792
      for (let j = 0; j < 6; j++) {
        b(x, 51.06 + j * 0.522, 0.334, 0.215, 0.181, 0.211, honey)
        b(x - 0.048 * t, 51.197 + j * 0.522, 0.35, 0.278, 0.102, 0.247, chalk)
      }
      beam(p(u + t * 0.802, 53.72, 0.402), p(u + t * 0.529, 54.152, 0.402), 0.089, honey)
      beam(p(u + t * 0.529, 54.152, 0.402), p(u, 54.83, 0.402), 0.091, stone)
    }
    for (let x of [4.29 * s, 10.11 * s]) {
      b(x, 36.58, 0.448, 1.31, 10.86, 1.39, stone, 250)
      b(x, 36.61, 0.55, 1.59, 2.27, 1.51, honey, 250)
      b(x, 38.87, 0.56, 1.65, 0.23, 1.62, chalk)
      b(x, 42.87, 0.541, 1.466, 0.355, 1.515, shade)
      niche(front, x, 43.67, 1.179, 0.325, 2.56, false)
      for (let t of sides) {
        b(x + t * 0.489, 43.423, 1.202, 0.169, 3.525, 0.244, chalk)
        b(x + t * 0.328, 45.796, 1.25, 0.152, 0.332, 0.156, honey)
      }
      b(x, 46.758, 0.787, 1.294, 0.172, 1.146, honey)
      post(...p(x, 46.916, 0.851), 0.787, 1.069, stone, 4, 0.146)
      post(...p(x, 47.97, 0.904), 0.151, 0.27, chalk)
      b(x, 47.28, 0.347, 1.024, 10.25, 1.026, stone, 250)
      for (let h of [48.97, 55.77, 57.32]) b(x, h, 0.406, 1.173, 0.235, 1.116, honey)
      b(x, 56.17, 1.017, 0.482, 0.421, 1.71, shade)
      beam(p(x, 55.66, 0.751), p(x, 56.372, 1.734), 0.166, honey, 6)
      b(x, 56.128, 1.839, 0.371, 0.287, 0.37, honey)
      b(x, 56.56, 0.92, 0.674, 0.183, 1.988, stone)
    }
    for (let [h, d] of [
      [47.1, 0.234],
      [47.41, 0.124],
      [56.93, 0.162],
      [57.38, 0.3],
    ])
      b(u, h, 0.171, 7.15, d, 0.746, h === 47.1 ? shade : chalk)
    for (let i = -5; i <= 5; i++) {
      b(u + i * 0.53, 56.67, 0.249, 0.212, 0.266, 0.439, honey)
    }
    for (let j = -4; j <= 4; j++) {
      b(u + 0.508 * j, 47.544, 0.34, 0.081, 0.561, 0.148, stone)
      ogive(
        front,
        u + 0.508 * j + 0.254,
        47.744,
        0.291,
        0.176,
        [
          [0, 0],
          [0.042, 0.077, chalk],
          [0.068, 0.036, honey],
        ],
        shade,
      )
    }
    b(u, 48.117, 0.177, 5.33, 0.171, 0.737, chalk)
    beam(p(s * 3.76, 57.44, -0.195), p(0, 62.48, -0.195), 0.111, chalk, 6)
  }
  portal(0, true)
  rose()
  for (let sign of sides) {
    b(sign * 3.42, 47.46, -0.031, 0.232, 9.619, 0.542, stone, 250)
    for (let i = 0; i < 7; i++) b(sign * 3.42, 48.08 + i * 1.347, 0.113, 0.319, 0.194, 0.368, chalk)
  }
  b(0, 57.14, -0.134, 7.47, 0.36, 0.476, stone)
  for (let j = -6; j <= 6; j++) b(j * 0.518, 56.82, -0.113, 0.21, 0.332, 0.312, honey)
  b(0, 62.18, -0.37, 0.48, 0.476, 0.4, stone)
  b(0, 62.59, -0.37, 0.082, 0.898, 0.086, iron)
  b(0, 63.04, -0.37, 0.592, 0.076, 0.086, iron)
  round(
    front,
    7.06,
    51.46,
    0.312,
    0.476,
    [
      [0, 0],
      [0.027, 0.086, iron],
      [0.082, -0.126, iron],
    ],
    0xe5e1d6,
    36,
  )
  for (let i = 0; i < 12; i++) {
    const q = (r) => p(7.06 + r * cos((i * pi) / 6), 51.46 + r * sin((i * pi) / 6), 0.354)
    beam(q(0.31), q(0.446), 0.028, iron, 4)
  }
  for (let [x, h] of [
    [-0.235, 0.022],
    [0.092, 0.386],
  ])
    beam(p(7.06, 51.46, 0.401), p(7.06 + x, 51.46 + h, 0.401), 0.027, iron)
}

function belfry() {
  const { box: b, point: p } = front
  b(-7.11, 57.46, -3.17, 6.8, 0.252, 6.62, shade)
  b(-7.11, 59.33, -3.17, 6.91, 0.244, 6.94, slate)
  b(-7.11, 59.49, -3.17, 7.04, 0.188, 7.01, 0x77736c)
  for (let i = 0; i < 4; i++) {
    const a = (i * pi) / 2
    const f = site(-7.11 - 2.904 * sin(a), -3.17 + 2.904 * cos(a), a)
    for (let x of [-2.9, 0, 2.9]) f.box(x, 57.7, 0, 0.198, 1.65, 0.194, iron)
    for (let s of sides)
      for (let t of [0, 2.9])
        beam(f.point(s * t, 57.72, 0), f.point(s * (t === 0 ? 1.227 : 1.725), 59.33, 0), 0.088, iron, 4)
    beam(f.point(-2.9, 59.53, 0.317), p(-7.26, 61.77, -3.19), 0.068, 0x96958d)
  }
  for (let x of [-8.52, -5.71]) {
    post(...p(x, 58.08, -2.06), 0.57, 0.648, 0x514939, 12, 0.286)
    post(...p(x, 58.73, -2.06), 0.067, 0.66, iron)
  }
}
function aisles() {
  for (let s of sides) {
    const east = s > 0
    for (let j = 0; j < 4; j++) {
      let v = (east ? -8.76 : -8.43) - 4.506 * j
      let low = site(east ? 10.01 - j * 0.028 : -10.086 - j * 0.025, v, (-s * pi) / 2)
      let high = site(east ? 5.077 - j * 0.029 : -5.183 - j * 0.026, v, (-s * pi) / 2)
      niche(low, 0, 38.69, 0.104, 0.984, 4.93, true)
      niche(high, 0, 49.23, 0.127, 1.055, 4.668, true)
      for (let h of [38.12, 46.97]) {
        low.box(0, h, 0.042, 3.93, 0.282, 0.494, shade)
        low.box(0, h + 0.271, 0.085, 3.93, 0.149, 0.531, stone)
      }
      high.box(0, 57.1, 0.04, 4.62, 0.325, 0.492, stone)
      if (j < 3) {
        let x = east ? 11.07 : -11.52,
          z = (east ? -11.084 : -10.912) - 4.482 * j
        let butt = site(x, z, (-s * pi) / 2)
        for (let h of [38.51, 46.96, 51.14, 53.41]) {
          butt.box(0, h, 0.038, 1.454, 0.186, 0.444, honey)
          butt.box(0, h + 0.181, 0.046, 1.55, 0.142, 0.501, chalk)
        }
        butt.box(0, 52.96, 0.369, 0.433, 0.301, 1.569, shade)
        post(...butt.point(0, 54.26, -0.748), 0.281, 0.616, chalk, 8, 0.163)
        post(...butt.point(0, 54.81, -0.748), 0.191, 0.467, honey, 8, 0.016)
      }
    }
    let f = site(east ? 10.502 : -10.47, -3.27, (-s * pi) / 2)
    niche(f, 0, 48.65, 0.136, 0.752, 5.11, false)
    for (let h of [47.14, 56.85, 57.33]) f.box(0, h, 0.073, 6.71, 0.191, 0.584, stone)
    for (let offset of [-2.81, 2.81]) {
      f.box(offset, 36, 0.095, 0.986, 21.42, 0.77, stone, 250)
      f.box(offset, 55.67, 0.544, 0.493, 0.439, 1.581, shade)
    }
    const u = east ? 10.32 : -10.49,
      v = east ? -3.13 : -3.24
    lathe(
      ...front.point(u, 46.29, v),
      [
        [1.06, 0],
        [1.18, 0.269],
        [1.09, 0.382],
        [0.895, 2.229],
        [1.014, 2.317],
        [0.873, 2.469],
        [0.103, 4.065],
        [0, 4.33],
      ],
      stone,
      8,
      axis + pi / 8,
    )
    for (let h of [40.93, 44.24, 47.54]) f.box(0, h, east ? 0.843 : 1.104, 0.184, 1.009, 0.118, iron)
  }
  const back = site(-0.396, -33.22, pi)
  niche(back, 0, 38.814, 0.056, 1.603, 6.151, true)
  back.box(0, 49.09, 0.024, 5.269, 0.265, 0.452, stone)
  for (let s of sides) {
    const face = site(s > 0 ? 3.537 : -4.326, -31.89, (-s * 3 * pi) / 4)
    niche(face, 0, 39.05, 0.117, 0.791, 5.74, true)
    const chapel = site(s > 0 ? 6.759 : -7.315, s > 0 ? -30.488 : -30.355, pi)
    niche(chapel, 0, 39, 0.1, 0.614, 4.579, true)
    niche(site(s > 0 ? 10.159 : -10.797, -26.498, (-s * pi) / 2), 0, 39.12, 0.098, 0.687, 4.616, true)
  }
  const gable = site(-0.249, -24.79, pi)
  for (let x of [-1.808, 0, 1.808]) niche(gable, x, 52.02, 0.128, 0.559, x ? 4.208 : 5.263, true)
  front.box(-0.176, 57.28, -24.88, 18.96, 0.249, 0.386, stone)
  beam(front.point(0, 62.44, -0.26), front.point(-0.15, 62.44, -24.78), 0.097, 0x86868a)
}
export function sanctuary(faces) {
  for (let [i, [k, paths]] of faces.entries()) {
    if (k === 'G') continue
    if (k === 'W') {
      // Only the upper 1.8 m of the west tower is open framing.
      const rings = paths.map((path) =>
        path.map(([x, y, z]) => [
          x,
          y < 35.2 ? Math.min(y, g(x, z) - 0.33) : i >= 98 && i <= 101 ? Math.min(y, 57.58) : y,
          z,
        ]),
      )
      const [x, , z] = rings[0][0],
        other = rings[0].find(([a, , b]) => Math.hypot(x - a, z - b) > 0.009)
      if (!other) continue
      const a = Math.atan2(other[2] - z, other[0] - x)
      polygon(rings, ([u, h, v]) => [(u - x) * cos(a) + (v - z) * sin(a), h], stone, 250)
    } else {
      const plan = ([x, , z]) => [x, z],
        zinc = ([x, , z]) => [z + 26, x + 268]
      if ((i <= 14 && i !== 4 && i !== 9) || i === 145) polygon(paths, plan, 0xb7785b, 207)
      else if (i < 20 || (i >= 55 && i <= 58) || i >= 65) polygon(paths, plan, slate, 247, zinc)
      else polygon(paths, plan, 0xb4a79a, 251)
    }
  }
  facade()
  belfry()
  aisles()
}
