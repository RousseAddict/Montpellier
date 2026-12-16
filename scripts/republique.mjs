import { tier, g, quad, polygon, frame, beam, lathe, tint, pi, sin, cos } from './mesh.mjs'
import { course, panelDoor, windowBay, pediment } from './dressed-stone.mjs'
import { segment, streetLevel } from './ecusson-fronts.mjs'
import { nearest, west } from './boulevard-levels.mjs'
import { motif, rosette } from './midi.mjs'
import { glass } from './heritage.mjs'

// WallSurface, bays, storeys above the street, finish, shopfront, balcony
// floors (1-based), optional point facing the wall and eaves override.
// AVAP Gambetta–Clemenceau–Figuerolles, sequence 22 and station frontage.
// Bay counts and shutters between the documented elevations are estimates.
export const routes = {
  B107513: [
    [12, 5, 4, 'ivoire', 'gare', '24', [106, 373], 43.34],
    [41, 1, 4, 'ivoire', 'gare', '24', [80, 348], 43.34],
  ],
  B107415: [[5, 4, 3, 'argile', 'boutique', '1', [68, 340]]],
  B107254: [
    [64, 2, 3, 'pierre', 'grille', '12'],
    [49, 3, 2, 'chaux', 'porte', '1'],
    [68, 2, 3, 'pierre', 'grille', '12'],
  ],
  B107489: [
    [28, 7, 3, 'craie', 'arcade', '1'],
    [34, 5, 3, 'craie', 'grille', '1', [7, 345]],
    [35, 5, 3, 'craie', 'grille', '', [17, 377]],
  ],
  B107370: [
    [696, 7, 2, 'blond', 'pagezy', '12'],
    [671, 4, 2, 'blond', 'retour', '12', [21, 345]],
    [670, 5, 2, 'blond', 'retour', '12', [1, 364]],
  ],
  B107253: [[26, 9, 3, 'pierre', 'arcade', '13']],
  B107281: [[22, 6, 3, 'craie', 'boutique', '1']],
  B107324: [[28, 5, 3, 'blond', 'porte', '12']],
  B107282: [[22, 6, 3, 'sable', 'grille', '1']],
  B107255: [[50, 6, 3, 'ivoire', 'boutique', '13']],
  B107498: [
    [31, 7, 3, 'pierre', 'arcade', '2'],
    [32, 1, 3, 'pierre', 'arcade', '2', [-144, 250], 42.34],
    [33, 5, 3, 'pierre', 'boutique', '2', [-141, 269], 42.34],
  ],
  B107452: [
    [16, 3, 3, 'blond', 'boutique', '13'],
    [12, 1, 3, 'blond', 'boutique', '13'],
    [30, 2, 3, 'blond', 'boutique', '13', [-153, 249]],
    [22, 1, 3, 'blond', 'porte', '13', [-152, 238], 43.06],
  ],
  B107543: [[14, 2, 3, 'chaux', 'porte', '1']],
  B107319: [[19, 3, 2, 'argile', 'boutique', '1']],
  B107388: [[13, 4, 3, 'sable', 'arcade', '']],
  B107479: [[64, 4, 3, 'pierre', 'boutique', '1']],
  B107383: [
    [9, 4, 3, 'ivoire', 'boutique', '13'],
    [10, 6, 3, 'ivoire', 'grille', '1', [-40, 280], 42.3],
  ],
  B105448: [
    [15, 5, 3, 'miel', 'boutique', '2'],
    [14, 2, 3, 'miel', 'porte', '2', [-38, 292], 41.1],
  ],
  B107486: [
    [491, 8, 2, 'craie', 'arcade', '1'],
    [483, 6, 2, 'craie', 'grille', '1', [40, 308]],
  ],
  B105500: [
    [32, 4, 4, 'ivoire', 'arcade', '13'],
    [23, 4, 4, 'ivoire', 'boutique', '13', [-118, 262], 46.1],
    [42, 5, 4, 'ivoire', 'boutique', '13', [-179, 235], 46.08],
  ],
  // Boulevard du Jeu de Paume. The two sides have different plot widths.
  B137164: [[6, 4, 3, 'sable', 'boutique', '1']],
  B136803: [[26, 5, 3, 'pierre', 'arcade', '13']],
  B145506: [
    [7, 3, 3, 'argile', 'boutique', '2'],
    [13, 4, 3, 'craie', 'grille', '1', [-481, 2]],
  ],
  B136799: [[13, 6, 3, 'chaux', 'porte', '']],
  B137098: [[17, 4, 3, 'miel', 'boutique', '1']],
  B136574: [[8, 5, 3, 'ivoire', 'arcade', '12']],
  B136467: [[13, 4, 2, 'argile', 'boutique', '']],
  B136578: [
    [26, 3, 2, 'sable', 'arcade', '1'],
    [42, 3, 2, 'sable', 'boutique', '1'],
  ],
  B136789: [[40, 4, 2, 'craie', 'arcade', '1']],
  B136579: [[25, 3, 3, 'cendre', 'boutique', '']],
  B137110: [[15, 3, 3, 'miel', 'porte', '12']],
  B136495: [[12, 2, 3, 'chaux', 'boutique', '1']],
  B136841: [[13, 5, 3, 'blond', 'arcade', '13']],
  B137082: [[76, 5, 3, 'craie', 'boutique', '2']],
  B136787: [[57, 3, 3, 'pierre', 'porte', '1']],
  B137095: [[21, 5, 3, 'argile', 'boutique', '1']],
  B136576: [[37, 4, 3, 'ivoire', 'arcade', '13']],
  B136850: [[8, 3, 3, 'sable', 'porte', '']],
  B136580: [[36, 5, 2, 'chaux', 'boutique', '1']],
  B137070: [
    [39, 3, 3, 'pierre', 'arcade', '12'],
    [37, 2, 3, 'pierre', 'arcade', '12'],
  ],
  B116135: [[48, 4, 3, 'chaux', 'boutique', '1']],
  B116490: [[30, 3, 3, 'sable', 'arcade', '']],
  B116281: [
    [11, 1, 3, 'ivoire', 'boutique', '1'],
    [37, 1, 3, 'ivoire', 'porte', '1'],
    [19, 1, 3, 'ivoire', 'boutique', '1'],
  ],
  B116791: [[49, 1, 2, 'argile', 'boutique', '']],
  B116290: [[17, 2, 2, 'argile', 'boutique', '1']],
  B116121: [[64, 7, 3, 'craie', 'arcade', '2']],
  B116590: [[90, 9, 4, 'blond', 'boutique', '13']],
  B116373: [[48, 5, 3, 'miel', 'porte', '1']],
  B116087: [[27, 5, 3, 'pierre', 'arcade', '12']],
  B116364: [
    [36, 1, 3, 'craie', 'boutique', '1'],
    [38, 2, 3, 'craie', 'porte', '1'],
    [40, 1, 3, 'craie', 'boutique', '1'],
  ],
  B116116: [
    [62, 4, 4, 'cendre', 'arcade', '13'],
    [59, 4, 4, 'cendre', 'boutique', '13', [-386, 122], 49.44],
  ],
  B116138: [[43, 8, 4, 'ivoire', 'boutique', '13']],
  B116377: [
    [36, 9, 3, 'pierre', 'fronton', '1'],
    [30, 4, 3, 'chaux', 'boutique', '12'],
  ],
  B116124: [[28, 7, 3, 'cendre', 'grille', '1']],
  B116347: [[21, 5, 3, 'miel', 'boutique', '']],
  B116457: [[9, 2, 3, 'blond', 'arcade', '12']],
}
// Finish, material, shutters or dark joinery, shop joinery.
export const tones = {
  pierre: [0xdbcdb5, 194, 0, 0x384647],
  blond: [0xe2c79e, 196, 0, 0x554337],
  ivoire: [0xede0c5, 194, 0, 0x654033],
  cendre: [0xbab2a8, 196, 0x787e78, 0x384245],
  sable: [0xdbc39e, 195, 0x667574, 0x655141],
  craie: [0xe8decb, 195, 0x8a8d77, 0x7c3932],
  miel: [0xdcb081, 195, 0x776f5e, 0x334741],
  argile: [0xc98e70, 195, 0x647987, 0x344447],
  chaux: [0xe2d1b1, 195, 0x567366, 0x4e4937],
}
const buff = 0xdcc7a7,
  edge = 0xf0e2c8,
  iron = 0x383738,
  both = [-1, 1]
export function wall(f, paths, [color, material]) {
  const [x, z] = f.p(0),
    [a, b] = f.p(1)
  const local = ([X, y, Z]) => [(a - x) * (X - x) + (b - z) * (Z - z), y]
  const fixed = paths.map((r) =>
    r.map(([X, y, Z]) => [X, y < g(X, Z) + 0.32 ? Math.min(y, g(X, Z) - 0.42) : y, Z]),
  )
  polygon(fixed, local, color, material, local)
}
export function screen(f, u, y, w, h, color, pattern) {
  const p = f.point,
    closed = pattern === 0
  for (let s of both) {
    const wide = closed ? w * 0.51 : w * 0.441
    const x = u + (closed ? w * 0.252 : w * 0.5 + 0.098 + wide / 2) * s
    const v = closed ? 0.243 : 0.161
    f.box(x, y, v, wide, h, 0.076, tint(color, 0.71))
    quad(
      p(x - wide * 0.5, y, v + 0.047),
      p(x + wide * 0.5, y, v + 0.047),
      p(x + wide * 0.5, y + h, v + 0.047),
      p(x - wide * 0.5, y + h, v + 0.047),
      tint(color, 1 + pattern * 0.014),
      208,
    )
    if (!closed) {
      tier(2)
      for (let k of [0.15, 0.82])
        f.box(x - s * wide * 0.32, y + h * k, v + 0.057, wide * 0.27, 0.04, 0.024, iron)
      tier(1)
    }
  }
}
export function guard(f, u, y, width, full, ornate) {
  const depth = full ? 0.837 : 0.46
  const p = (x, h, v = depth) => f.point(u + x, y + h, v)
  let w = width / 2
  f.box(u, y - 0.159, depth * 0.5, width + 0.083, 0.182, depth + 0.07, buff)
  f.box(u, y - 0.047, depth * 0.5, width + 0.126, 0.077, depth + 0.121, edge)
  for (let [h, t] of [
    [0.04, 0.054],
    [0.84, 0.047],
    [0.94, 0.054],
  ])
    f.box(u, y + h, depth, width + 0.056, t, 0.064, iron)
  const style = ornate ? 182 : 8
  // Keep repeating UV coordinates within the signed 16-bit vertex format.
  const repeats = Math.max(1, Math.round(width / (ornate ? 0.615 : 0.477)))
  for (let i = 0; i < repeats; i += 63) {
    const n = Math.min(63, repeats - i)
    const left = width * (i / repeats - 0.5)
    const right = width * ((i + n) / repeats - 0.5)
    quad(p(left, 0.08), p(right, 0.08), p(right, 0.94), p(left, 0.94), iron, style, 0, 0, n, 1)
  }
  for (let s of both) {
    f.box(w * s, y + 0.921, depth * 0.5, 0.043, 0.064, depth, iron)
    quad(p(w * s, 0.08, 0), p(w * s, 0.08), p(w * s, 0.94), p(w * s, 0.94, 0), iron, style, 0, 0, 2, 1)
  }
  tier(2)
  const n = Math.max(1, Math.round(width / 1.77))
  for (let j = 0; j <= n; j++) {
    const x = (j / n - 0.5) * (width - 0.13)
    f.box(u + x, y, depth, 0.053, 0.96, 0.06, iron)
    if (full) {
      f.box(u + x, y - 0.376, 0.207, 0.197, 0.239, 0.433, buff)
      f.box(u + x, y - 0.266, 0.298, 0.242, 0.125, 0.532, edge)
    }
  }
  tier(1)
}

// The stone piers and the little grille between the arches at no. 28.
function oculus(f, u, y) {
  const p = (a, r, d) => f.point(u + cos(a) * r, y + sin(a) * r, d)
  f.box(u, y - 0.56, 0.131, 1.02, 1.25, 0.185, buff)
  for (let j = 0; j < 28; j++) {
    const a = (j * pi) / 14,
      b = ((j + 1) * pi) / 14
    for (const [r, R, v, t, c] of [
      [0, 0.355, 0.245, 0.245, 0x262526],
      [0.355, 0.409, 0.246, 0.332, edge],
      [0.409, 0.47, 0.334, 0.231, j % 2 ? buff : edge],
    ]) {
      quad(p(a, r, v), p(b, r, v), p(b, R, t), p(a, R, t), c)
    }
    if (j % 4 === 0) {
      const scroll = (t) => p(a + 0.37 * sin((t * pi) / 8), 0.085 + 0.235 * sin((t * pi) / 16), 0.276)
      for (let k = 0; k < 16; k++) beam(scroll(k), scroll(k + 1), 0.013, 0x796d5e, 4)
    }
  }
  if (u < 0) return
  f.box(u, y - 0.756, 0.216, 0.41, 0.238, 0.06, 0x2b415e)
  // Enamel house number.
  const bars = [
    [0, 1, 3, 5, 6],
    [0, 1, 2, 3, 4, 5, 6],
  ]
  for (let [i, T] of bars.entries())
    for (let j of T) {
      const [a, b, h] = [
        [0, 1, 1],
        [1, 0.5, 0],
        [-1, 0.5, 0],
        [0, 0, 1],
        [1, -0.5, 0],
        [-1, -0.5, 0],
        [0, -1, 1],
      ][j]
      f.box(
        u + (i - 0.5) * 0.14 + a * 0.04,
        y - 0.652 + b * 0.076,
        0.255,
        h ? 0.092 : 0.019,
        h ? 0.018 : 0.084,
        0.012,
        edge,
      )
    }
}
function portico(f, u, y, w, top, shade, door = false) {
  const r = Math.max(0.52, Math.min((w - 0.77) / 2, 1.33))
  windowBay(f, u, y, 0.09, r * 2, top - y - 0.43, 'arch', 0x384044, shade)
  f.box(u, top - r - 0.54, 0.185, 2 * r, 0.139, 0.1, shade)
  if (door) panelDoor(f, u, y, 0.233, r * 1.97, top - r - 0.55 - y, shade)
  else {
    f.box(u, y, 0.177, 2 * r, 0.29, 0.127, shade)
    for (let s of both) f.box(u + s * r * 0.5, y, 0.174, 0.073, top - r - 0.53 - y, 0.091, shade)
  }
}
function pilaster(f, u, y, h, w) {
  const b = f.box
  b(u, y, 0.094, w, h, 0.188, buff)
  b(u, y + 0.2, 0.17, w * 0.81, h - 0.59, 0.102, edge)
  b(u, y, 0.15, w + 0.146, 0.21, 0.281, edge)
  for (let i of [-1, 0, 1]) b(u + i * w * 0.215, y + 0.35, 0.227, w * 0.086, h - 0.89, 0.032, 0xc1ad91)
  b(u, y + h - 0.443, 0.158, w + 0.108, 0.096, 0.28, edge)
  b(u, y + h - 0.347, 0.163, w + 0.046, 0.273, 0.333, buff)
  b(u, y + h - 0.119, 0.193, w + 0.262, 0.124, 0.371, edge)
}
function frenchFlag(f, u, y) {
  const p = f.point
  beam(p(u, y, 0.19), p(u - 0.24, y + 1.6, 2.11), 0.036, 0x664f3b)
  for (let k = 0; k < 6; k++) {
    const q = (j, drop) =>
      p(
        u - 0.219 - j * 0.198,
        y + 1.56 - drop * (0.67 + 0.04 * j) - 0.079 * j + sin(j * 1.4) * 0.048,
        2.013 + 0.095 * sin(j * 1.3) - drop * 0.118,
      )
    quad(q(k, 0), q(k + 1, 0), q(k + 1, 1), q(k, 1), [0x23396d, 0xfffaf1, 0xbb3538][k >> 1])
  }
}
export function house(f, n, levels, palette, kind, balconies, cap, seed, sharedDeck) {
  const [paint, , timber, shade] = tones[palette],
    b = f.box,
    base = f.grade(0)
  const monumental = kind === 'pagezy' || kind === 'retour',
    classical = kind === 'fronton',
    gare = kind === 'gare'
  const height = cap - base,
    pitch = (f.w - 0.34) / n
  const lobby =
    sharedDeck ??
    (monumental
      ? 31.4
      : gare
        ? 29.92
        : classical
          ? 34.78
          : base + Math.min(5.08, (height / (levels + 1)) * 1.154))
  const interval = (cap - lobby - 0.457) / levels
  const ornate = monumental || classical || gare || palette === 'ivoire' || palette === 'blond'
  const floors = Array.from({ length: levels }, (_, k) =>
    classical ? [lobby, 38.81, 42.03][k] : gare ? [lobby, 32.816, 36.227, 39.681][k] : lobby + k * interval,
  )
  const door = Math.floor(n * 0.5)
  tier(1)
  const baseHeight = Math.min(base, f.grade(-f.w * 0.47), f.grade(f.w * 0.47)) - 0.31
  b(0, baseHeight, 0.039, f.w, 0.67, 0.114, tint(paint, 0.734))
  b(0, lobby - 0.411, 0.081, f.w, 0.241, 0.211, buff)
  b(0, lobby - 0.193, 0.128, f.w, 0.102, 0.304, edge)
  course(f, cap - 0.545, f.w - 0.095, 0, 0, ornate)
  if (classical) {
    pediment(f, 0, cap - 0.018, 0.04, pitch * 3.49, 1.41)
    for (let s of both) pilaster(f, s * pitch * 1.515, lobby + 0.067, cap - lobby - 0.71, 0.574)
    oculus(f, -pitch / 2, base + 3.38)
    oculus(f, pitch / 2, base + 3.38)
  }
  for (let [i, y] of floors.entries()) {
    if (i > 0) {
      b(0, y - 0.246, 0.081, f.w, 0.156, 0.176, tint(paint, 0.91))
      b(0, y - 0.09, 0.112, f.w, 0.093, 0.26, edge)
    }
    if (balconies.includes(i + 1)) guard(f, 0, y, f.w - (monumental ? 0.08 : 0.416), true, ornate)
  }
  if (monumental) {
    for (let i = 1; i <= 8; i++) b(0, base + i * 0.535, 0.023, f.w, 0.032, 0.068, 0x9d8566)
    if (kind === 'pagezy') {
      frenchFlag(f, 0.03, lobby + 1.14)
      for (let s of both) {
        const u = s * pitch * 2.51
        for (let y of [lobby + 0.98, lobby + 3.61]) b(u, y, 0.552, 0.06, 0.043, 1.063, iron)
        b(u, lobby + 0.995, 0.733, 0.049, 2.594, 0.63, 0x34417c)
        for (let side of both) {
          const banner = frame(
            ...f.p(u + side * 0.034, 0.733),
            Math.atan2(f.p(1)[1] - f.p(0)[1], f.p(1)[0] - f.p(0)[0]) + side * pi * 0.5,
          )
          motif(banner, 0, lobby + 1.155, 0, 2.26, 0.218, 'pagezy', 0xffffff, true)
        }
      }
    }
  }
  for (let i = 0; i < n; i++) {
    const x = pitch * (i - (n - 1) / 2),
      y = f.grade(x) - 0.137
    const main = i === door,
      v = (seed + i) % 7,
      wood = v < 3 ? shade : tint(shade, 1.12)
    f.glassMaterial = 184
    if (monumental) {
      if (main && kind === 'pagezy') portico(f, x, y, pitch + 0.23, lobby - 0.19, 0x383631, true)
      else {
        windowBay(f, x, base + 1.51, 0.099, 1.346, lobby - base - 2.524, 'bars', 0x384143, 0x867d71)
        b(x, base + 0.293, 0.101, 1.102, 0.532, 0.145, 0x312e29)
        for (let j = -3; j <= 3; j++) b(x + j * 0.135, base + 0.3, 0.193, 0.033, 0.534, 0.03, 0x716956)
        b(x, base + 1.065, 0.115, pitch, 0.132, 0.26, edge)
      }
    } else if (gare) {
      streetLevel(f, x, y, pitch, lobby - 0.47, 0x822e37, n < 3)
    } else if (kind === 'arcade' || classical || (main && kind === 'porte')) {
      // Leave enough stone between archivolts for the oculi. Use the
      // same clear radius for the fanlights and their stone surrounds.
      const span = classical ? 2.7 : pitch
      portico(f, x, y, span, lobby - 0.307, classical && main ? 0x904829 : wood, main && n > 2)
      if (classical) {
        tier(2)
        const R = (span - 0.77) * 0.5,
          spring = lobby - 0.737 - R
        if (main) {
          const leaf = spring - 0.12 - y
          for (const s of both) {
            const u = x + s * R * 0.47
            for (const t of [0.067, 0.414, 0.93]) b(u, y + t * leaf, 0.318, R * 0.76, 0.056, 0.054, 0xb16e45)
            for (const side of both)
              b(u + side * R * 0.369, y + 0.07 * leaf, 0.319, 0.046, 0.863 * leaf, 0.052, 0xb06d42)
            b(u, y + leaf * 0.94, 0.31, 0.86, 0.112, 0.093, 0x744125)
            rosette(f, u, y + leaf * 0.719, 0.339, 0.106)
          }
        }
        for (let side of both)
          for (let step = 0; step < 14; step++) {
            const fan = (t) =>
              f.point(
                x + side * R * (1 - cos((t * pi) / 28)) * (1 - 0.5 * sin((t * pi) / 28)),
                spring + 0.942 * R * sin((t * pi) / 28),
                0.194,
              )
            beam(fan(step), fan(step + 1), 0.021, 0x85847a, 4)
          }
        for (let side of [-1, 0, 1]) {
          const u = x + side * 1.181
          b(u, lobby - 0.608, 0.295, 0.234, 0.412, 0.548, buff)
          b(u, lobby - 0.482, 0.415, 0.304, 0.217, 0.53, edge)
          rosette(f, u, lobby - 0.417, 0.681, 0.123)
        }
        tier(1)
      }
    } else if (kind === 'grille' && !main) {
      windowBay(
        f,
        x,
        y + 0.812,
        0.088,
        Math.min(1.56, pitch - 0.92),
        lobby - y - 1.628,
        'bars',
        0x444b4b,
        wood,
      )
    } else if ((main && n > 2 && kind !== 'boutique') || (main && (n === 5 || n > 6))) {
      const w = Math.min(1.82, pitch * 0.67)
      windowBay(f, x, y, 0.09, w, lobby - y - 0.924, 'cap', 0x303334, wood)
      panelDoor(f, x, y, 0.193, w - 0.026, lobby - y - 1.49, wood)
    } else
      streetLevel(
        f,
        x,
        y,
        pitch,
        lobby - 0.508,
        wood,
        (seed % 3 === 0 || (i < door && seed % 4 === 1)) && pitch >= 2.5,
      )
    f.glassMaterial = 183
    for (let [k, deck] of floors.entries()) {
      const top = floors[k + 1] ?? cap - 0.53
      const clear = top - deck,
        full = balconies.includes(k + 1)
      const open = gare
        ? k !== 0
        : full || monumental || k === 0 || ((seed + k + i) % 4 === 0 && clear > 3.19)
      const w = Math.min(
        monumental ? 1.469 : gare ? 1.23 : classical ? 1.562 : 1.383,
        pitch * (timber ? 0.425 : 0.491),
      )
      const sill = deck + (gare ? 0.171 : open ? 0.139 : Math.min(0.706, clear * 0.226))
      let shape = monumental
        ? k
          ? 'cap'
          : 'gable'
        : gare && k === 0 && main
          ? 'arch'
          : !timber && clear > 3.3 && k < 2
            ? 'cap'
            : 'plain'
      if (classical && k === 1 && i === 4) shape = 'cap'
      const h = Math.min(
        top - sill - (shape === 'gable' ? 1.47 : shape === 'plain' ? 0.561 : 0.889),
        monumental ? 3.55 : k === 0 ? 2.974 : 2.642,
      )
      windowBay(
        f,
        x,
        sill,
        0.08,
        w,
        h,
        shape,
        tint(0x556371, 0.79 + ((k * 13 + i * 3 + seed) % 8) * 0.044),
        timber ? 0xc4bcae : 0xd6cec1,
      )
      if ((monumental || classical || gare) && h > 1.5) {
        tier(2)
        for (const sign of both) {
          const a = x + sign * (w * 0.5 + 0.285)
          b(a, sill - 0.015, 0.104, 0.054, h + 0.217, 0.144, buff)
          b(a, sill + h - 0.017, 0.166, 0.171, 0.093, 0.179, edge)
          if (monumental || (classical && k === 0)) {
            b(a, deck - 0.494, 0.244, 0.171, 0.258, 0.441, buff)
            b(a, deck - 0.474, 0.438, 0.164, 0.222, 0.164, edge)
            b(a, deck - 0.294, 0.445, 0.213, 0.179, 0.254, buff)
            rosette(f, a, deck - 0.36, 0.556, 0.079)
          }
        }
        tier(1)
      }
      if (timber) screen(f, x, sill, w, h, timber, (i + k * 3 + seed) % 9)
      if (!full && open && !(classical && k === 1 && Math.abs(x) < pitch * 1.23))
        guard(f, x, deck, w + 0.542, false, ornate)
      if (classical && k === 1 && Math.abs(x) < 0.1) guard(f, 0, deck, pitch * 2.56, true, true)
      if (monumental || (classical && k === 0) || (gare && k === 1)) {
        tier(2)
        rosette(f, x, sill + h + 0.201, 0.361, 0.136)
        for (let s of both) {
          const u = x + s * (w * 0.5 + 0.17)
          b(u, sill + h - 0.394, 0.18, 0.186, 0.483, 0.231, edge)
          b(u, sill + h - 0.439, 0.239, 0.159, 0.113, 0.137, buff)
          rosette(f, u, sill + h - 0.137, 0.302, 0.092)
        }
        tier(1)
      }
      if (!full && !open && h > 1.47) {
        b(x, sill + 0.22, 0.277, w + 0.22, 0.049, 0.052, iron)
        for (let s of both) b(x + (w * 0.5 + 0.104) * s, sill, 0.266, 0.049, 0.261, 0.061, iron)
      }
      if (monumental) {
        pilaster(f, x - pitch * 0.5, deck + 0.14, clear - 0.417, 0.4)
        for (let s of both) b(x + s * 0.949, sill + h - 0.416, 0.212, 0.156, 0.625, 0.196, buff)
      }
    }
  }
  if (gare && n > 2) {
    b(0, lobby - 0.898, 0.344, f.w - 0.21, 0.481, 0.193, 0x832c31)
    motif(f, 0, lobby - 0.249, 0.484, 10.21, 0.529, 'brasserie', 0xeeb976)
    for (let j = -2; j <= 2; j++) pilaster(f, j * pitch - 0.51 * pitch, lobby + 2.89, 6.782, 0.295)
  }
  const a = f.w * 0.5 - 0.146
  if (!monumental && a > 2.5) {
    beam(f.point(a, base - 0.16, 0.251), f.point(a, cap - 0.41, 0.251), 0.058, 0x78746a, 7)
    for (let y of floors) b(a, y + 0.3, 0.223, 0.164, 0.071, 0.192, iron)
  }
  tier(0)
}

// The short tangent walls in the survey describe a single bend. Lay out
// the balcony by cumulative arc length, including the straight returns.
const bends = {
  B107370: [673, 694, [18, 331], 3],
  B105500: [24, 31, [-125, 247], 1],
  B107486: [479, 482, [24, 332], 1],
  B136789: [34, 39, [-408, 100], 1],
  B107489: [29, 33, [14, 326], 1],
  B107452: [23, 26, [-153, 251], 1],
  B116116: [60, 61, [-390, 108], 1],
}
function bend(id, faces, done, plan = bends[id]) {
  const [start, end, target, n, indices] = plan,
    grand = id === 'B107370'
  const [, , levels, coat, , balconies] = routes[id][0]
  const pts = []
  for (const i of indices ?? Array.from({ length: end - start + 1 }, (_, j) => j + start)) {
    const [, paths] = faces[i],
      f = segment(paths[0], ...target)
    wall(f, paths, tones[coat])
    done.add(i)
    for (const [x, , z] of paths[0]) if (!pts.some((a) => a.x === x && a.z === z)) pts.push({ x, z })
  }
  if (grand) pts.push({ x: 8.88, z: 340.24 }, { x: 6.31, z: 332.48 })
  const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
  // Order the two endpoints first, then walk from one end to the other.
  const first = pts.reduce((a, p) => (distance(p, pts[0]) > distance(a, pts[0]) ? p : a))
  pts.sort((a, b) => distance(first, a) - distance(first, b))
  for (let [j, a] of pts.entries()) {
    const l = pts[Math.max(j - 1, 0)],
      r = pts[Math.min(j + 1, pts.length - 1)]
    a.s = j ? l.s + distance(l, a) : 0
    let dx = (l.z - r.z) / distance(l, r),
      dz = (r.x - l.x) / distance(l, r)
    const m = (target[0] - a.x) * dx + (target[1] - a.z) * dz > 0 ? 1 : -1
    a.dx = m * dx
    a.dz = m * dz
    if (grand && a.z > 339.7) {
      a.dx = 0.932
      a.dz = 0.363
    }
    if (grand && a.x < 7) {
      a.dx = 0.461
      a.dz = -0.887
    }
  }
  const length = pts.at(-1).s
  const base = g(pts[0].x, pts[0].z),
    cap = Math.max(...faces[start][1][0].map((p) => p[1]))
  const lobby = grand ? 31.4 : base + Math.min(5.08, ((cap - base) / (levels + 1)) * 1.154)
  const rise = (cap - lobby - 0.457) / levels
  for (let [i, a] of pts.entries()) {
    if (!i) continue
    const b = pts[i - 1]
    const p = (q, h, v) => [q.x + q.dx * v, h, q.z + q.dz * v]
    const strip = (y, v, h, V, color, mat = 0) =>
      quad(p(a, y, v), p(b, y, v), p(b, h, V), p(a, h, V), color, mat, a.s / 0.57, 0, b.s / 0.57, 1)
    const lip = (y, h, v, c) => {
      strip(y, -0.131, y, v, tint(c, 0.821))
      strip(y, v, y + h, v, c)
      strip(y + h, v, y + h, -0.135, c)
    }
    lip(cap - 0.505, 0.243, 0.248, buff)
    lip(cap - 0.262, 0.186, 0.476, edge)
    lip(lobby - 0.412, 0.207, 0.206, buff)
    if (grand) {
      lip(base + 1.064, 0.131, 0.25, edge)
      for (let j = 1; j <= 8; j++) strip(base + j * 0.535, 0.043, base + j * 0.535 + 0.032, 0.043, 0xa9967b)
    }
    for (let j = 0; j < levels; j++) {
      const y = lobby + rise * j
      if (balconies.includes(j + 1)) {
        lip(y - 0.159, 0.168, 0.891, buff)
        lip(y - 0.043, 0.074, 0.95, edge)
        strip(y + 0.064, 0.837, y + 0.954, 0.837, iron, 182)
        lipRail(y + 0.042)
        lipRail(y + 0.915)
        function lipRail(h) {
          strip(h, 0.855, h + 0.065, 0.855, iron)
          strip(h + 0.065, 0.855, h + 0.065, 0.79, iron)
        }
      } else lip(y - 0.18, 0.142, 0.22, edge)
    }
  }
  for (let i = 0; i < n; i++) {
    const s = (length * (i + 0.5)) / n,
      k = pts.findIndex((q) => q.s >= s)
    const a = pts[k - 1],
      b = pts[k],
      t = (s - a.s) / (b.s - a.s)
    const f = frame(
      a.x + (b.x - a.x) * t,
      a.z + (b.z - a.z) * t,
      Math.atan2(a.dz + b.dz, a.dx + b.dx) - pi / 2,
    )
    const w = grand ? 1.298 : Math.min(1.3, length * 0.49)
    f.glassMaterial = 183
    if (grand) {
      windowBay(f, 0, base + 1.51, 0.12, w, 2.91, 'bars', 0x464949)
      f.box(0, base + 0.293, 0.099, 1.102, 0.532, 0.141, 0x332f2d)
    } else if (length > 2.57) portico(f, 0, base - 0.08, 2.347, lobby - 0.336, tones[coat][3], false)
    for (let j = 0; j < levels; j++) {
      const y = lobby + rise * j
      windowBay(
        f,
        0,
        y + 0.138,
        0.101,
        w,
        Math.min(3.49, rise - 1.36),
        grand && !j ? 'gable' : 'cap',
        0x4e5e70,
      )
      if (grand) {
        rosette(f, 0, y + 3.859, 0.38, 0.153)
        for (let s of both) rosette(f, s * 0.847, y + 3.37, 0.309, 0.108)
      }
      if (!balconies.includes(j + 1)) guard(f, 0, y, w + 0.361, false, true)
      if (grand) {
        const c = frame(5.53, 336.94, Math.atan2(a.dz + b.dz, a.dx + b.dx) - pi / 2)
        for (let d of both) {
          f.box(d * 0.945, y - 0.437, 0.226, 0.229, 0.365, 0.476, buff)
          f.box(d * 0.945, y - 0.293, 0.393, 0.305, 0.214, 0.49, edge)
          rosette(f, d * 0.945, y - 0.276, 0.642, 0.12)
          c.box(d * 0.936, y - 0.423, 4.3, 0.278, 0.342, 0.524, buff)
          c.box(d * 0.936, y - 0.309, 4.446, 0.302, 0.159, 0.596, edge)
        }
      }
    }
  }
}
function dome() {
  const x = 5.53,
    z = 336.94,
    metal = 0x535967
  // Profiles sampled from the crown rings in the city's roof mesh.
  const profile = [
    [4.13, 42.27],
    [3.44, 45.11],
    [2.98, 45.79],
    [2.75, 46.44],
    [2.39, 47.02],
    [1.91, 47.5],
    [1.33, 47.87],
    [0.69, 48.09],
  ]
  for (let j = 0; j < 12; j++) {
    let a = (j * pi) / 6 + 0.073
    const p = ([r, h]) => [x + (r + 0.037) * cos(a), h + 0.026, z + (r + 0.037) * sin(a)]
    for (let k = 1; k < profile.length; k++) beam(p(profile[k - 1]), p(profile[k]), 0.051, 0x969792, 5)
  }
  lathe(
    x,
    48.08,
    z,
    [
      [0.736, 0],
      [0.743, 0.112],
      [0.492, 0.153],
      [0.37, 0.373],
      [0.21, 0.479],
      [0.149, 0.693],
      [0.071, 0.789],
      [0.049, 1.582],
      [0, 1.871],
    ],
    metal,
    24,
  )
  for (let k of [-1, 0, 1]) {
    const angle = k * 0.673 - 0.177
    const f = frame(x, z, angle - pi / 2)
    f.box(0, 42.613, 3.396, 1.611, 1.647, 0.993, 0x93928f)
    f.glassMaterial = 183
    for (let side of both) f.box(side * 0.809, 42.696, 3.736, 0.114, 1.388, 0.622, 0xb2ac9e)
    windowBay(f, 0, 42.695, 4.034, 1.041, 1.944, 'arch', 0x41505b, 0x969791)
    f.box(0, 42.402, 3.997, 1.88, 0.171, 0.552, edge)
  }
}
const dormers = [1291, 1295, 1298, 1301, 1303, 1306, 1309, 1312, 1321, 1324, 1328, 1330, 1333, 1339]
function pagezyRoof(faces, done) {
  for (let i of dormers) {
    let [, paths] = faces[i],
      r = paths[0]
    const target = i <= 1301 ? [20, 348] : i <= 1312 || i === 1339 ? [-4, 370] : [3, 310]
    const f = segment(r, ...target)
    f.glassMaterial = 183
    windowBay(f, 0, f.low + 0.049, 0.076, Math.max(0.69, f.w - 0.221), 1.354, 'plain', 0x4e5b67, 0x9a9a92)
    wall(f, paths, [0x858784, 194])
    done.add(i)
  }
  const f = segment(faces[610][1][0], -6, 305)
  wall(f, faces[610][1], tones.blond)
  done.add(610)
  for (let u of [-1.19, 1.19]) windowBay(f, u, 42.584, 0.07, 1.071, 1.657, 'cap')
  dome()
}
export function roof(rings, id, clay) {
  const path = rings[0],
    ys = path.map((p) => p[1])
  const lo = Math.min(...ys),
    hi = Math.max(...ys)
  if (id === 'B107370' && hi > 42.28) {
    const [x, , z] = path[0],
      last = path.reduce((a, p) => (Math.hypot(a[0] - x, a[2] - z) < Math.hypot(p[0] - x, p[2] - z) ? p : a))
    const az = Math.atan2(last[2] - z, last[0] - x)
    const dark = hi > 45.18 || hi - lo > 0.57
    polygon(
      rings,
      ([x, , z]) => [x, z],
      dark ? 0x525a69 : 0x9c9a94,
      247,
      ([u, y, v]) => [(u - x) * cos(az) + (v - z) * sin(az), y],
    )
  } else {
    const flat = hi - lo < 0.071
    polygon(rings, ([x, , z]) => [x, z], flat ? 0xb7ab9d : clay, flat ? 250 : 207)
  }
}
export function boulevardFronts(id, faces) {
  const plans = routes[id]
  if (!plans) return faces
  const done = new Set(),
    seed = Number(id.slice(1))
  for (const [i, n, floors, coat, type, balconies, point, top] of plans) {
    const [kind, paths] = faces[i],
      r = paths[0]
    if (kind !== 'W') throw Error('Unexpected frontage ' + id + ' / ' + i)
    const [x, , z] = r[0],
      { x: X, z: Z } = nearest(west.path, x, z)
    const f = segment(r, ...(point || [X, Z]))
    const cap = top ?? Math.max(...r.map((p) => p[1]))
    wall(f, paths, tones[coat])
    if (id === 'B116377' && i === 36) {
      wall(f, faces[37][1], tones[coat])
      done.add(37)
    }
    house(f, n, floors, coat, type, balconies, cap, seed)
    done.add(i)
  }
  if (id === 'B107513') brasserie(faces, done)
  if (bends[id]) bend(id, faces, done)
  if (id === 'B105500') bend(id, faces, done, [33, 41, [-166, 231], 1, [33, 34, 35, 36, 37, 38, 39, 102, 41]])
  if (id === 'B107370') {
    for (let i of [672, 695]) {
      wall(segment(faces[i][1][0], 10, 333), faces[i][1], tones.blond)
      done.add(i)
    }
    pagezyRoof(faces, done)
  }
  const clay = [0xc98565, 0xc6886b, 0xd6936d, 0xc77f61, 0xb97b62][seed % 5]
  return faces.map(([k, rings], i) => {
    if (done.has(i)) return ['modelled', rings]
    if (k === 'R') roof(rings, id, clay)
    else return [k, rings]
    return ['modelled', rings]
  })
}

// The three low walls below the station facade belong to the glazed
// terrace. The fabric roof follows its measured bevels at both ends.
function brasserie(faces, done) {
  for (const i of [0, 1, 2]) {
    polygon(faces[i][1], ([x, , z]) => [x, z], 0x872a39, 0)
    done.add(i)
  }
  for (const i of [15, 16, 17]) {
    const [, paths] = faces[i],
      f = segment(paths[0], ...(i === 15 ? [94, 407] : i === 17 ? [90, 355] : [100, 377]))
    const b = f.box,
      n = i === 16 ? 6 : 2,
      step = f.w / n
    const base = f.grade(0) - 0.15,
      header = 28.707
    f.glassMaterial = 184
    wall(f, paths, [0x292928, 195])
    for (let k = 0; k < n; k++) {
      const x = step * (k + 0.5 - n / 2)
      glass(f, x, base + 0.363, 0.058, step - 0.065, header - base - 0.325, 1, 1, 0x484f55)
      b(x, base, 0.11, step, 0.416, 0.157, 0x392e2d)
      b(x + step * 0.5 - 0.024, base, 0.106, 0.073, header - base, 0.165, 0x332f2c)
      b(x, header - 0.36, 0.092, step, 0.042, 0.08, 0x645441)
      b(x, base + 0.421, 0.145, step, 0.046, 0.123, 0x948166)
    }
    b(0, header, 0.05, f.w + 0.06, 0.306, 0.195, 0x8c2735)
    b(0, header + 0.29, 0.046, f.w + 0.08, 0.057, 0.236, edge)
    if (i === 16) {
      for (let s of both) motif(f, s * 3.43, header + 0.021, 0.16, 3.66, 0.246, 'brasserie')
    }
    done.add(i)
  }
  const f = segment(faces[40][1][0], 100, 373)
  wall(f, faces[40][1], tones.ivoire)
  done.add(40)
  f.glassMaterial = 183
  for (let j = -2; j <= 2; j++) {
    const x = j * 3.96
    windowBay(f, x, 43.776, 0.09, 1.228, 1.962, 'cap', tint(0x4e5569, 1 + j * 0.049))
    guard(f, x, 43.691, 1.652, false, false)
  }
  course(f, 46.227, f.w)
  for (let i of [39, 38]) {
    const [, paths] = faces[i],
      side = segment(paths[0], 89, 404)
    wall(side, paths, tones.ivoire)
    house(side, 1, 4, 'ivoire', 'gare', '24', 43.34, 107513)
    windowBay(side, 0, 43.77, 0.09, 1.228, 1.962, 'cap')
    course(side, 46.22)
    done.add(i)
  }
  f.box(0, 46.759, -0.014, f.w - 0.12, 0.094, 0.227, 0xd5c3a8)
  const flank = segment(faces[41][1][0], 80, 348)
  flank.glassMaterial = 183
  windowBay(flank, 0, 43.776, 0.09, 1.228, 1.962, 'cap')
  guard(flank, 0, 43.691, 1.652, false, false)
  course(flank, 46.227)
}
