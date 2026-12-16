// Citadelle de Montpellier. The plan du lycée and the IGN orthophoto
// identify the two ranges, H, P, restoration, the gym and the Espace block.
import { frame, polygon, quad, beam, post, pi, sin, cos, hyp, tier, g } from './mesh.mjs'
import { campus } from './joffre-levels.mjs'
const stone = 0xdacaad,
  iron = 0x3e4242,
  ash = 0xa08d75,
  ivory = 0xeee6d4,
  slate = 0x586270,
  terracotta = 0xc78665,
  cement = 0xc9bfb1,
  wood = 0x936447
const f = frame(378.16, -357.162, -0.123),
  p = f.point,
  b = f.box
const ground = (u, v) => g(...f.p(u, v))
const strip = (a, b) => ({
  ...frame((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.atan2(b[1] - a[1], b[0] - a[0])),
  w: hyp(a[0] - b[0], a[1] - b[1]),
})
export function pane(f, x, y, z, w, h, m = 1, n = 1, tone = 0x435058) {
  const q = f.point
  quad(
    q(x - w / 2, y, z),
    q(x + w / 2, y, z),
    q(x + w / 2, y + h, z),
    q(x - w / 2, y + h, z),
    tone,
    30,
    0,
    0,
    m,
    n,
  )
}
export function casement(f, x, y, z, w = 1.47, h = 3.26, trim = stone) {
  const b = f.box
  b(x, y, z, w + 0.08, h, 0.123, 0x3b3736)
  pane(f, x, y + 0.038, z + 0.078, w - 0.073, h - 0.119, 2, 4)
  for (let j of [-1, 1]) b(x + j * (w / 2 + 0.096), y, z + 0.042, 0.175, h + 0.092, 0.19, trim)
  for (let j of [0, h]) b(x, y + j, z + 0.087, w + 0.514, 0.144, 0.249, trim)
  b(x, y, z + 0.114, 0.063, h, 0.047, iron)
  b(x, y + h * 0.68, z + 0.114, w, 0.066, 0.061, iron)
}
function courtWing(faces) {
  // Complete the south pitch of the north range. The municipal model has
  // a flat bearing surface and hips but no face between these four edges.
  if (faces.some(([t, [r]]) => t === 'R' && r.some(([x]) => x === 412.63))) {
    const pitch = [
      [405.06, 48.89, -410.98],
      [412.63, 52.03, -420.61],
      [485.77, 52.03, -429.85],
      [486.29, 48.99, -421.5],
      [486.32, 48.89, -421.24],
      [423.6, 49.03, -413.64],
      [423.64, 48.89, -413.25],
    ]
    polygon([pitch], ([x, y, z]) => [x, z], terracotta, 207)
    beam(pitch[1], pitch[2], 0.112, 0xad634a)
  } else {
    // The east end of the south wing is split into seven short planes by
    // the projecting service core. Use a separate frame for each setback.
    for (let a of [
      wall(133.92, 67.54, 133.92, 61.89),
      wall(134.32, 61.89, 134.31, 54.69),
      wall(133.91, 54.69, 133.9, 48.99),
    ]) {
      const core = a.w > 6
      for (let y of [35.76, 39.81, 44.21, 48.43]) a.box(0, y, 0.128, a.w, 0.229, 0.445, ivory)
      for (let sign of [-1, 1]) {
        a.box(sign * (a.w / 2 - 0.237), 32.419, 0.084, 0.411, core ? 20.917 : 16.079, 0.271, stone, 250)
        if (!core)
          for (let y of [36.43, 40.63, 44.94]) casement(a, sign * 1.303, y, 0.101, 1.39, 2.611, ivory)
      }
      if (core) {
        entry(a, 0, 39.046, 2.42, true)
        for (let y of [40.427, 44.819, 49.036]) {
          casement(a, 0, y, 0.109, 2.327, 2.844, ivory)
          for (let s of [-1, 1]) a.box(s * 1.874, y, 0.104, 0.241, 2.97, 0.278, stone)
        }
        a.box(0, 53.102, 0.143, a.w + 0.221, 0.31, 0.553, ivory)
      }
    }
  }
  for (let [t, [path]] of faces) {
    if (t !== 'W' || Math.min(...path.map((q) => q[1])) > 36) continue
    const [x, , z] = path[0],
      pt = path.find(([a, , b]) => hyp(a - x, b - z) > 15)
    if (!pt) continue
    const [u, , v] = pt
    const side = (u - x) * ((z < -380 ? -425.8 : -309.31) - z) - (v - z) * (461 - x)
    const f = side > 0 ? strip([u, v], [x, z]) : strip([x, z], [u, v])
    const end = f.w < 21,
      n = end ? 5 : 17
    for (let h of [35.76, 39.81, 44.21, 48.43]) f.box(0, h, 0.115, f.w, 0.204, 0.374, stone)
    f.box(0, 48.217, 0.134, f.w, 0.145, 0.391, ash)
    f.box(0, 48.643, 0.198, f.w, 0.096, 0.681, ivory)
    f.box(0, 33.04, 0.028, f.w, 2.62, 0.163, 0xb6a08a, 250)
    for (let sign of [-1, 1]) {
      const x = sign * (f.w / 2 - 0.334)
      f.box(x, 34.52, 0.061, 0.618, 13.69, 0.246, stone, 250)
      f.box(x - sign * 0.441, 34.87, 0.274, 0.128, 13.624, 0.154, 0x786c5b)
      for (let k = 0; k < 8; k++) f.box(x, 35.866 + k * 1.55, 0.173, 0.774, 0.53, 0.154, ivory)
    }
    for (let j = 0; j < n; j++) {
      let x = ((j + 0.5) / n - 0.5) * f.w
      for (let h of [36.43, 40.63, 44.94]) {
        if (h === 36.43 && (end ? j === 2 : [2, 8, 14].includes(j))) {
          entry(f, x, 39.09, 2.14)
          continue
        }
        casement(f, x, h, 0.088, 1.48, 2.62, 0xe8d8bd)
        f.box(x, h - 0.093, 0.204, 2.05, 0.152, 0.37, ivory)
        f.box(x, h + 2.65, 0.195, 0.202, 0.224, 0.214, stone)
        tier(2)
        for (let y of [0.66, 1.17, 2.21]) f.box(x, h + y, 0.217, 1.422, 0.028, 0.034, 0x8a8981)
        tier(0)
      }
    }
  }
}
function wall(x, z, u, v) {
  return strip(f.p(x, z), f.p(u, v))
}
function entry(a, x, head, w, porch = false) {
  const base = g(...a.p(x, 0.43)) - 0.096
  a.box(x, base, 0.155, w, head - base, 0.264, iron)
  for (let s of [-1, 1]) {
    a.box(x + s * (w / 2 + 0.095), base, 0.229, 0.206, head - base, 0.357, ivory)
    a.box(x + s * w * 0.246, base, 0.309, w * 0.461, head - base - 0.189, 0.072, 0x475e62)
    pane(a, x + s * w * 0.246, base + 0.544, 0.376, w * 0.379, head - base - 0.972, 2, 3)
    a.box(x + s * 0.117, base + 0.836, 0.412, 0.067, 0.472, 0.11, 0xb6aba0)
  }
  a.box(x, head, 0.239, w + 0.677, 0.257, 0.543, ivory)
  if (porch) {
    a.box(x, head + 0.211, 1.196, w + 1.37, 0.134, 2.58, slate)
    for (let s of [-1, 1])
      a.box(x + s * (w / 2 + 0.467), base - 0.184, 2.24, 0.123, head - base + 0.414, 0.137, iron)
  }
}
// The short return of H faces the footbridge. Fit all eight saw-tooth
// half bays to the survey instead of a straight strip through the gables.
function hall() {
  for (let a of [wall(-32.62, -111, 10.37, -110.82), wall(10.53, -130.37, -32.45, -130.54)]) {
    a.box(0, 35.29, 0.118, a.w, 0.824, 0.34, ash)
    for (let j = 0; j < 8; j++) {
      let x = ((j - 3.5) * a.w) / 8
      if (j === 3) entry(a, x, 39.11, 2.85, true)
      else {
        pane(a, x, 36.18, 0.193, 4.484, 2.926, 5, 3)
        for (let k = -2; k <= 2; k++) a.box(x + k * 1.074, 36.11, 0.245, 0.083, 3.062, 0.126, ivory)
        for (let y of [36.095, 37.89, 39.108]) a.box(x, y, 0.243, 4.57, 0.112, 0.18, cement)
      }
      a.box(x - a.w / 16, 35.04, 0.163, 0.356, 4.67, 0.369, stone)
    }
    a.box(0, 39.38, 0.127, a.w, 0.218, 0.452, ivory)
    for (let i = 0; i < 4; i++) {
      let x = (i - 1.5) * 10.5
      for (let s of [-1, 1])
        beam(a.point(x, 42.69, 0.148), a.point(x + s * 5.24, 39.71, 0.148), 0.125, ivory, 6)
      pane(a, x, 39.98, 0.19, 2.47, 0.912, 6, 2)
      for (let j = -4; j <= 4; j++) a.box(x, 40.417 + j * 0.107, 0.232, 2.56, 0.043, 0.118, slate)
    }
  }
  for (let a of [wall(-32.45, -130.54, -32.62, -111), wall(10.37, -110.82, 10.53, -130.37)]) {
    a.box(0, 39.53, 0.106, a.w, 0.221, 0.52, stone)
    a.box(0, 35.22, 0.05, a.w, 0.861, 0.25, ash)
    for (let j = -2; j <= 2; j++) {
      if (!j) entry(a, 0, 39.02, 2.78, true)
      else casement(a, j * 3.779, 36.54, 0.093, 2.515, 2.27, ivory)
      a.box(j * 3.779 - 1.782, 35.41, 0.112, 0.297, 4.18, 0.291, stone)
    }
  }
}
function annex() {
  for (let a of [
    wall(0.32, -103.61, 0.16, -66.87),
    wall(10.34, -66.82, 10.52, -103.57),
    wall(0.16, -66.87, 10.34, -66.82),
    wall(10.52, -103.57, 0.32, -103.61),
  ]) {
    const n = a.w > 12 ? 9 : 3
    for (let h of [35.914, 39.49, 43.139]) a.box(0, h, 0.068, a.w, 0.256, 0.351, stone)
    a.box(0, 43.386, 0.112, a.w, 0.121, 0.584, ivory)
    for (let j = 0; j < n; j++) {
      let x = ((j - (n - 1) / 2) * a.w) / n
      if (j === (n - 1) / 2) entry(a, x, 39.013, 2.006, n === 9)
      else casement(a, x, 36.337, 0.08, 1.672, 2.674, ivory)
      casement(a, x, 39.997, 0.08, 1.672, 2.674, ivory)
      for (let h of [36.32, 39.975]) a.box(x, h - 0.113, 0.193, 2.218, 0.129, 0.318, stone)
    }
    if (n === 3) {
      pane(a, 0, 43.806, 0.089, 1.17, 1.1, 3, 3)
      for (let s of [-1, 1]) beam(a.point(0, 46.177, 0.067), a.point(s * 5.1, 43.464, 0.067), 0.11, stone)
    }
    for (let s of [-1, 1]) a.box(s * (a.w / 2 - 0.261), 35.223, 0.083, 0.497, 7.92, 0.292, stone, 250)
  }
}
// Espace, north range and restaurant have continuous banks of recessed
// glazing, unlike the individual limestone surrounds in the older blocks.
function curtain(a, sill, height, spacing, divisions, color, door = -1) {
  const n = Math.max(1, Math.round(a.w / spacing)),
    w = a.w / n
  for (let j = 0; j < n; j++) {
    const x = (j + 0.5 - n / 2) * w
    if (j === door) {
      entry(a, x, sill + height - 0.217, w - 0.927, true)
      continue
    }
    pane(a, x, sill, 0.059, w - 0.195, height, divisions, 2, color)
    for (let k = 1; k < divisions; k++)
      a.box(x + (k / divisions - 0.5) * w, sill, 0.105, 0.052, height, 0.111, iron)
    a.box(x, sill + height * 0.718, 0.111, w - 0.214, 0.091, 0.131, cement)
    a.box(x - w / 2 + 0.048, sill - 0.627, 0.082, 0.237, height + 0.883, 0.341, ivory)
  }
  a.box(0, sill - 0.166, 0.121, a.w, 0.171, 0.32, cement)
  a.box(0, sill + height, 0.147, a.w, 0.19, 0.479, ivory)
}
function northernRange() {
  for (let [u, v, w, h] of [
    [22.6, -140.65, 11.2, 50],
    [-11.417, -145.01, 5.123, 50.56],
    [8.27, -141.985, 2.77, 50.24],
    [-3.236, -141.715, 3.32, 49.74],
    [0.587, -145.152, 2.31, 50.51],
  ]) {
    b(u, h - 0.112, v, w + 0.369, 0.159, 0.275, cement)
    for (let j = 0; j < 10; j++) b(u, h - 0.378 - 0.165 * j, v + 0.155, w, 0.075, 0.185, 0x797a78)
  }
  const garden = wall(-28.08, -139.22, 73.82, -139.81)
  for (let a of [
    garden,
    wall(73.72, -157.4, -20.44, -156.86),
    wall(-28.15, -150.41, -28.08, -139.22),
    wall(-20.44, -156.86, -20.41, -150.45),
    wall(-20.41, -150.45, -28.15, -150.41),
    wall(73.82, -139.81, 73.72, -157.4),
  ]) {
    for (let i = 0; i < 3; i++) {
      const y = 36.184 + 3.61 * i
      curtain(a, y, 2.36, 3.802, 3, 0x485d6c, i === 0 ? (a.w < 17 ? 1 : 8) : -1)
      a.box(0, y + 2.292, 0.213, a.w, 0.234, 1.037, cement)
      if (i !== 2) a.box(0, y + 2.561, 0.077, a.w, 0.727, 0.381, 0x9f9c96)
    }
    a.box(0, 46.722, 0.082, a.w, 0.421, 0.512, ivory)
    a.box(0, 47.117, 0.015, a.w, 0.092, 0.557, slate)
    const n = Math.round(a.w / 3.802)
    for (let j = 0; j <= n; j += 2) a.box((j / n - 0.5) * a.w, 34.712, 0.527, 0.219, 12.165, 0.44, 0xcdc7b8)
  }
  for (let i = 0; i < 9; i++) {
    let u = -11.34 + 9.57 * i
    b(u, 47.353, -152, 3.255, 0.721, 2.427, cement)
    for (let s of [-1, 1]) {
      post(...p(u + s * 0.811, 48.054, -152), 0.627, 0.14, slate, 12)
      post(...p(u + s * 0.811, 48.19, -152), 0.198, 0.051, ivory)
    }
  }
  for (let i = 0; i <= 16; i++) {
    const u = -17.462 + i * 5.298
    b(u, 47.319, -150.326, 0.126, 0.506, 1.429, slate)
  }
  for (let v of [-159.361, -154.421])
    for (let j = 0; j < 4; j++) {
      let x = -30.196 + j * 1.742
      b(x, 35.136, v, 1.572, 1.122, 1.614, cement)
      b(x, 36.241, v, 1.637, 0.105, 1.676, ivory)
      for (let k = -2; k <= 2; k++) b(x + 0.24 * k, 36.342, v, 0.076, 0.083, 1.137, slate)
    }
  for (let v of [-150.84, -149.917]) b(25, 47.805, v, 86.23, 0.189, 0.158, 0x9e9c97)
  for (let j = -1; j <= 1; j++) b(-25 + 1.61 * j, 35.29, -154.312, 1.472, 2.067, 2.272, 0xb4b1a7)
}
function dining() {
  for (let a of [
    wall(50.22, -84.11, 74.92, -84.14),
    wall(74.916, -92.358, 86.39, -92.4),
    wall(40.49, -92.23, 50.21, -92.26),
    wall(37.41, -116.16, 36.17, -92.12),
    wall(115.33, -126.44, 91.4, -126.33),
    wall(67.51, -118.44, 55.39, -118.43),
    wall(89.68, -88.89, 102.2, -88.93),
    wall(105.54, -90.49, 118.53, -90.63),
    wall(118.43, -97.77, 118.29, -113.8),
    wall(115.39, -116.61, 115.34, -125.93),
  ]) {
    curtain(a, 35.964, 2.62, 3.77, 3, 0x465556, a.w > 22 ? 2 : -1)
    a.box(0, 38.954, 0.201, a.w, 0.378, 0.694, cement)
  }
  // Covered terrace and its six trellises on the classroom side.
  for (let j = 0; j <= 12; j++) {
    let x = 41.13 + j * 3.73
    b(x, 34.819, -82.317, 0.149, 4.621, 0.173, iron)
    b(x, 39.44, -86.842, 0.138, 0.212, 9.232, iron)
    if (j < 12) for (let k = 0; k < 4; k++) b(x + 0.39 + 0.928 * k, 39.656, -86.846, 0.194, 0.118, 9.23, wood)
  }
  b(63.497, 39.212, -82.32, 45.098, 0.235, 0.2, iron)
  for (let j = 0; j < 5; j++) b(45.23 + 8.339 * j, 41.094, -97.954, 0.932, 0.329, 1.284, slate)
}

function sports() {
  for (let a of [
    wall(155.42, -123.19, 155.52, -76.93),
    wall(155.52, -76.93, 171.84, -76.62),
    wall(171.84, -76.62, 171.74, -60.48),
    wall(171.74, -60.48, 217.89, -59.51),
    wall(217.89, -59.51, 237.66, -130.42),
    wall(226.77, -141.55, 155.42, -123.19),
  ]) {
    curtain(a, 41.76, 3.296, 4.54, 4, 0x47596a)
    a.box(0, 46.61, 0.131, a.w, 0.263, 0.588, stone)
    for (let j = 0, n = Math.round(a.w / 4.54); j <= n; j++)
      a.box((j / n - 0.5) * a.w, 33.128, 0.184, 0.429, 13.54, 0.516, cement)
    if (a.w < 48) entry(a, a.w * 0.048, 39.137, 3.28, true)
  }
}
function espace() {
  for (let a of [
    wall(167.07, 4.56, 166.22, 49.23),
    wall(166.22, 49.23, 165.97, 61.86),
    wall(165.97, 61.86, 185.74, 62.24),
    wall(185.74, 62.24, 186.2, 4.9),
  ]) {
    curtain(a, 34.578, 3.397, 4.13, 4, 0x3c4950, 1)
    curtain(a, 31.103, 2.773, 4.13, 3, 0x47555b)
    a.box(0, 38.424, 0.211, a.w, 0.255, 0.612, cement)
  }
  for (let a of [wall(177.31, -2.79, 166.22, 49.23), wall(185.98, 49.6, 177.31, -2.79)]) {
    curtain(a, 39.238, 1.92, 3.38, 4, 0x526476)
    a.box(0, 41.557, 0.211, a.w, 0.212, 0.646, ivory)
  }
  beam(p(177.31, 42.18, -2.79), p(176.65, 41.72, 49.43), 0.102, cement)
}
const buildings = {
  B106732: [northernRange, 0xbab4aa, 0xb6aaa2, 251],
  B106729: [dining, 0xc5bcb0, 0x909399, 247],
  B106734: [courtWing, 0xd4b89b, terracotta, 207],
  B106735: [courtWing, 0xd7bfa7, terracotta, 207],
  B106755: [hall, 0xc4ac90, 0xba765c, 207],
  B106774: [annex, 0xd5b89e, terracotta, 207],
  B106726: [sports, 0xd5c8b4, 0x995f52, 207],
  B106746: [espace, 0xb9aba1, 0x545d67, 247],
}
export function campusBuilding(id, faces) {
  if (!buildings[id]) return false
  const [decorate, stoneColor, roofColor, material] = buildings[id]
  for (let [kind, paths] of faces) {
    if (kind === 'G') continue
    const [[first]] = paths,
      [x, , z] = first
    if (kind === 'R') {
      // The hydrography and the municipal solid both include the curved
      // apron. Retain the pool in citadelle.mjs, remove the solid lid here.
      if (id === 'B106732' && first[1] === 36.27) continue
      const origin = campus(x, z),
        uv = ([a, , c]) => campus(a, c).map((q, i) => q - origin[i])
      polygon(paths, ([u, , v]) => [u, v], roofColor, material, material === 247 ? uv : undefined)
      if (material === 207)
        for (let [j, a] of paths[0].entries()) {
          const other = paths[0][(j + 1) % paths[0].length]
          if (a[1] > 39.11 && Math.abs(a[1] - other[1]) < 0.047 && hyp(a[0] - other[0], a[2] - other[2]) > 3)
            beam(a, other, 0.086, 0xc58a6b, 7)
        }
      continue
    }
    const q = paths[0].find(([a, , c]) => hyp(a - x, c - z) > 0.013)
    if (!q) continue
    const a = Math.atan2(q[2] - z, q[0] - x)
    const top = Math.max(...paths[0].map((q) => q[1]))
    if (id === 'B106732' && top === 36.27) continue
    const walls = paths.map((path) =>
      path.map(([x, y, z]) => [
        x,
        (y < 36 || (id === 'B106732' && y === 36.27)) && top > 36 ? Math.min(g(x, z) - 0.401, y) : y,
        z,
      ]),
    )
    const modern = material !== 207 || id === 'B106726'
    polygon(walls, ([u, y, v]) => [(u - x) * cos(a) + (v - z) * sin(a), y], stoneColor, modern ? 251 : 250)
  }
  decorate(faces)
  return true
}
function row(u, v, du, dv, n, size) {
  return Array.from({ length: n }, (_, j) => [
    ...f.p(u + j * du, v + j * dv),
    size + 0.96 * sin(j * 3.719 + v),
  ])
}
export const campusTrees = [
  ...row(36.2, -74.87, 7.055, 0, 14, 7.62),
  ...row(36.2, 72.73, 7.08, 0, 14, 7.15),
  ...row(-28.17, -107.18, 6.421, 0, 6, 6.16),
  ...row(16.29, -100.27, 0, 6.13, 6, 7.2),
  ...row(-36.54, -127.7, 0, 6.94, 8, 6.889),
  ...row(25.083, -134.13, 11.166, -0.092, 5, 5.916),
  ...row(145.91, 22.72, 0, 8.96, 4, 6.968),
  ...row(195.12, -51.14, 0, 7.313, 6, 8.163),
  ...row(206.56, -47.837, 0, 9.701, 5, 6.92),
  ...row(114.16, -132.392, 8.97, 0.068, 4, 7.21),
]
export function rearCourt() {
  // The bright rectangles beside the gym are at grade in the laser scan.
  // The east edge, by contrast, rises by about a metre before the drop.
  b(174.33, 32.69, -42.62, 8.171, 2.262, 22.96, cement, 251)
  for (let u of [170.192, 178.471]) b(u, 33.29, -42.62, 0.183, 1.826, 23.146, ivory)
  for (let v of [-54.12, -31.11]) b(174.33, 33.164, v, 8.46, 1.952, 0.174, ivory)
  for (let u of [154.133, 167.194]) {
    for (let j = 0; j < 24; j++) {
      const z = -55.28 + j
      const a = ground(u, z),
        c = ground(u, z + 1)
      beam(p(u, a + 0.146, z), p(u, c + 0.146, z + 1), 0.147, stone, 6)
    }
  }
  for (let i = 0; i < 18; i++) {
    const q = (j, y) => p(171.82 - 19.48 * cos((j * pi) / 36), y, -76.61 + 19.48 * sin((j * pi) / 36))
    const at = (j, h) => {
      const [x, , z] = q(j, 0)
      return [x, g(x, z) + h, z]
    }
    beam(at(i, 0.118), at(i + 1, 0.118), 0.125, cement)
    if (!(i % 3)) beam(at(i, 0), at(i, 0.89), 0.096, iron)
  }
  // Wide flight across the south terrace. The lower paving slopes away
  // from the last tread. Each riser is buried into the continuous terrain.
  for (let j = 0; j < 24; j++) {
    let z = 6.63 + j * 0.559,
      y = ground(154, z - 0.28) + 0.116
    b(154, y - 0.609, z, 8.181, 0.609, 0.559, j % 2 ? stone : cement)
    for (let x of [149.98, 154, 158.02]) {
      if (j % 3 === 0) b(x, y - 0.052, z, 0.063, 0.977, 0.066, iron)
      beam(p(x, y + 0.908, z), p(x, ground(154, z + 0.279) + 1.024, z + 0.559), 0.045, iron)
    }
  }
  for (let j = 0; j < 23; j++) {
    let z = -55 + j * 2.18,
      y = ground(180, z)
    post(...p(180, y - 0.183, z), 0.056, 1.278, iron)
    if (j < 22)
      for (let dh of [0.432, 1.059])
        beam(p(180, y + dh, z), p(180, ground(180, z + 2.18) + dh, z + 2.18), 0.048, iron)
  }
  for (let [u, v] of [
    [-16.67, -86.58],
    [-15.61, -95.768],
    [145.74, 31.792],
    [145.88, 41.134],
    [194.93, -40.74],
  ]) {
    const h = ground(u, v)
    post(...p(u, h - 0.17, v), 0.962, 0.742, 0x61723b, 10, 0.741)
  }
  tier(1)
  const car = (u, v, a, i) => {
    const h = ground(u, v),
      r = frame(...f.p(u, v), a - 0.123),
      q = r.point
    const paint = [0x6a7073, 0xede8da, 0xb6bec1, 0x35475a, 0x672827, 0x9da6aa][i % 6],
      d = 1.917 + 0.123 * cos(i * 4.57)
    r.box(0, h + 0.241, 0, 2 * d, 0.593, 1.703, paint)
    r.box(0, h + 0.384, 0, 2 * d + 0.087, 0.09, 1.634, iron)
    for (let s of [-1, 1]) {
      quad(
        q(-0.21 + s * 1.52, h + 0.823, -0.799),
        q(-0.21 + s * 1.52, h + 0.823, 0.799),
        q(-0.265 + s * 0.873, h + 1.363, 0.658),
        q(-0.265 + s * 0.873, h + 1.363, -0.658),
        0x334654,
      )
      quad(
        q(-1.73, h + 0.823, s * 0.799),
        q(1.31, h + 0.823, s * 0.799),
        q(0.608, h + 1.363, s * 0.658),
        q(-1.138, h + 1.363, s * 0.658),
        0x344655,
      )
      beam(q(0, h + 0.826, s * 0.794), q(-0.072, h + 1.338, s * 0.662), 0.06, paint)
      for (let t of [-1, 1]) {
        beam(q(t * 1.176, h + 0.277, 0.728 * s), q(t * 1.176, h + 0.277, 0.893 * s), 0.288, 0x252424, 9)
        beam(q(t * 1.176, h + 0.277, 0.893 * s), q(t * 1.176, h + 0.277, 0.916 * s), 0.146, cement, 9)
        r.box(t * d, h + 0.583, s * 0.612, 0.067, 0.154, 0.339, t < 0 ? 0x962f28 : ivory)
      }
    }
    r.box(-0.265, h + 1.355, 0, 1.781, 0.091, 1.378, paint)
  }
  for (let i of [0, 3, 4, 5, 8, 10, 13]) {
    car(-5.373, -105.3 + 2.6 * i, (i % 2) * pi, i)
    car(120.12 + 2.64 * i, -110, pi / 2, i + 3)
  }
  for (let i of [1, 3, 6, 9, 12, 14, 18, 22, 23, 24, 29, 31]) car(39.68 + 2.56 * i, 79.74, -pi / 2, i)
  tier(0)
  for (let u of [28.214, 49.25, 72.34, 96.48, 118.09, 139.61, 158.984]) {
    for (let v of [-5.02, 5.02]) {
      let h = ground(u, v)
      post(...p(u, h - 0.084, v), 0.088, 3.997, iron)
      post(...p(u, h + 3.84, v), 0.269, 0.131, iron, 10, 0.382)
      post(...p(u, h + 3.98, v), 0.326, 0.136, 0xffebbe, 10, 0.248)
      post(...p(u, h + 4.103, v), 0.287, 0.078, iron)
    }
  }
  for (let v of [-44.762, 44.724, -71.78, 70.78])
    for (let u of [43.29, 64.31, 77.716, 92.57, 105.82, 123.66]) {
      const h = ground(u, v)
      for (let s of [-1, 1]) b(u + s * 0.865, h - 0.161, v, 0.184, 0.61, 0.553, iron)
      for (let j = -2; j <= 2; j++) b(u, h + 0.412, v + j * 0.104, 2.24, 0.081, 0.087, wood)
    }
  for (let u of [-31.206, 27.812, 132.71]) {
    const v = u < 0 ? -149.95 : -95
    for (let j = 0; j < 9; j++) {
      let z = v + 0.928 * j,
        h = ground(u, z)
      for (let a of [-0.41, 0.41]) beam(p(u + a, h - 0.121, z), p(u + a, h + 0.77, z), 0.047, iron)
      beam(p(u - 0.41, h + 0.77, z), p(u + 0.41, h + 0.77, z), 0.047, iron)
    }
  }
}
