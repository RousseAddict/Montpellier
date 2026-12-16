// The municipal survey captured construction platforms. Use the subsequent
// IGN surface model for the finished roofs, in the original building records.
import { frame, polygon, quad, tri, beam, post, pi, cos, sin, tier } from './mesh.mjs'
const pearl = 0xf4f1e8,
  rail = 0xd9ddde,
  oak = 0xab7953,
  sand = 0xdcc9b1
const glass = 0x405265,
  zinc = 0x828484
function block(path, base, roof, levels, style = 0) {
  const loop = path.map(([x, z]) => [x, roof, z])
  polygon([loop], ([x, h, z]) => [x, z], style === 4 ? 0x778066 : 0xb9b7af)
  // The long sides of the office block are broken into deep framed bays.
  for (let i = 0; i < path.length; i++) {
    const [x, z] = path[i],
      [a, b] = path[(i + 1) % path.length]
    const w = Math.hypot(a - x, b - z),
      f = frame(x, z, Math.atan2(b - z, a - x))
    const p = f.point,
      B = f.box
    const y0 = base < 26 ? 26.68 : base,
      pitch = (roof - y0) / levels
    const n = Math.max(1, Math.round(w / (style === 2 ? 2.64 : 3.6)))
    const span = w / n
    quad(p(0, base), p(w, base), p(w, roof), p(0, roof), style === 3 ? 0x988465 : pearl)
    B(w * 0.5, roof, -0.03, w + 0.09, 0.218, 0.182, pearl)
    if (style === 3) {
      tier(1)
      for (let u = 0.17; u < w; u += 0.256) B(u, y0, -0.365, 0.052, roof - y0, 0.093, 0xb4a385)
      tier(0)
    }
    for (let k = 0; k < levels; k++) {
      const h = y0 + k * pitch
      const margin = style === 1 ? 0.27 : style === 3 ? 0.56 : 0.18
      B(w * 0.5, h + pitch - 0.333, -0.101, w, 0.328, 0.343, style === 3 ? 0xc5ae94 : pearl)
      for (let j = 0; j < n; j++) {
        const u = (j + 0.5) * span,
          l = u - span / 2 + margin,
          r = u + span / 2 - margin
        const lo = h + (style === 3 ? 0.66 : 0.131),
          hi = h + pitch - 0.448
        if (r <= l + 0.25 || hi <= lo) continue
        quad(
          p(l, lo, -0.034),
          p(r, lo, -0.034),
          p(r, hi, -0.034),
          p(l, hi, -0.034),
          glass,
          30,
          j,
          0,
          j + 1,
          1,
        )
        B(u, lo, -0.079, 0.076, hi - lo, 0.101, style ? 0x877a6c : rail)
        B(
          u - span / 2,
          h,
          -0.145,
          Math.max(0.13, margin * 1.7),
          pitch - 0.21,
          0.367,
          style === 3 ? sand : pearl,
        )
        if (!style) B(u, hi - 1, -0.078, r - l, 0.092, 0.085, rail)
        if (style === 1) {
          B(u, lo, -0.421, span, 0.162, 1.09, pearl)
          B(u, lo + 1.083, -0.93, span, 0.065, 0.076, rail)
          tier(1)
          for (let t = 0; t < 11; t++)
            B(l + ((t + 0.5) * span) / 11 - 0.27, lo + 0.144, -0.933, 0.034, 0.939, 0.046, rail)
          tier(0)
        }
      }
    }
  }
}
const centre = [-77.5, 525.2]
const outline = [
  [-90.4, 534.2],
  [-89, 522.3],
  [-85.5, 515.6],
  [-77.4, 509.4],
  [-70, 513],
  [-63.9, 520.4],
  [-67.3, 528],
  [-75.2, 536.3],
  [-84.8, 541.2],
]
const count = outline.length * 8
function edge(i) {
  const u = i / 8,
    a = Math.floor(u),
    v = u - a
  const pt = (j) => outline[(a + j + outline.length) % outline.length]
  return [0, 1].map((j) => {
    const [p, q, r, s] = [-1, 0, 1, 2].map((k) => pt(k)[j])
    return q + 0.5 * v * (r - p + v * (2 * p - 5 * q + 4 * r - s + v * (3 * q - 3 * r + s - p)))
  })
}
function tower() {
  const ring = Array.from({ length: count }, (_, j) => edge(j))
  const point = (i, y, k) => {
    const [x, z] = ring[i % count]
    return [centre[0] + (x - centre[0]) * k, y, centre[1] + (z - centre[1]) * k]
  }
  const lip = (i, h, y, offset = 0) => {
    const t = (2 * pi * i) / count
    const stretch =
      1 + 0.061 * cos(4 * t + h * 1.13) + 0.047 * sin(7 * t + h * 0.713) + 0.021 * sin(3 * t - h * 0.82)
    return point(i, y, stretch + offset)
  }
  const step = 46 / 15
  for (let k = 0; k <= 15; k++) {
    const h = 33 + step * k,
      top = k === 15
    for (let j = 0; j < count; j++) {
      const q = (i, y, r = 0) => lip(i, k, y, r)
      const a = q(j, h),
        b = q(j + 1, h)
      quad(q(j, h - 0.435), q(j + 1, h - 0.435), b, a, pearl)
      quad(a, b, point(j + 1, h, 0.677), point(j, h, 0.677), top ? 0xb4b2a5 : oak)
      quad(
        q(j, h - 0.435),
        q(j + 1, h - 0.435),
        point(j + 1, h - 0.435, 0.668),
        point(j, h - 0.435, 0.668),
        0xd7ac79,
      )
      const y = h + (top ? 2.862 : 1.084)
      beam(q(j, y), q(j + 1, y), top ? 0.053 : 0.034, rail, 4)
      if (!top) {
        const p = (i, t) => point(i, h + t, 0.694)
        quad(
          p(j, 0),
          p(j + 1, 0),
          p(j + 1, step),
          p(j, step),
          j % 7 === 2 ? sand : glass,
          j % 7 === 2 ? 0 : 30,
          j % 9,
          0,
          (j % 9) + 1,
          1,
        )
        if (j % 2 === 0) beam(p(j, 0), p(j, step), 0.085, pearl, 5)
        if ((j + 2 * k) % 4 === 0) {
          const left = lip((j + count - 2) % count, k + 1, h + step - 0.399)
          const right = lip((j + 2) % count, k + 1, h + step - 0.399)
          beam(a, left, 0.041, pearl, 5)
          beam(a, right, 0.041, pearl, 5)
          if (((j + 2 * k) / 4 + k) % 3 === 1) tri(a, left, right, 0xfff7e9)
        }
      }
      tier(1)
      if (!top) {
        if (j % 2 === 0) beam(q(j, h), q(j, y), 0.022, rail, 4)
        for (let z of [0.326, 0.672]) beam(q(j, h + z), q(j + 1, h + z), 0.012, rail, 4)
        if ((j + 3 * k) % 13 === 0) {
          const p = point(j, h, 0.791)
          post(...p, 0.287, 0.503, 0xb7ada1, 7, 0.363)
          post(p[0], h + 0.452, p[2], 0.349, 0.812, 0x68734b, 7, 0.102)
        }
      } else if (j % 4 === 0) for (let n of [-2, 2]) beam(a, q((j + count + n) % count, y), 0.043, rail)
      tier(0)
    }
    if (top) polygon([ring.map((_, j) => point(j, h, 0.69))], ([x, y, z]) => [x, z], 0xdad9d2)
  }
  const f = frame(...centre, -0.785),
    B = f.box
  B(0, 79, -1.374, 10.95, 2.914, 7.41, pearl)
  B(0, 81.91, -1.374, 11.49, 0.203, 7.87, zinc)
  for (let i = 0; i < 4; i++) B(i * 2.26 - 3.21, 82.103, -1.3, 1.863, 0.597, 2.14, rail)
  B(-3.97, 79, 4.86, 10.84, 0.64, 3.53, pearl)
  B(-3.97, 79.64, 4.86, 10.54, 0.025, 3.23, 0x5bafbf)
  for (let s of [-1, 1]) post(...f.point(-4.21, 79.51, 4.91 + s * 1.93), 0.062, 4.73, pearl, 6)
}
function services(x, z, roof, a = 0) {
  const f = frame(x, z, a)
  f.box(0, roof, 0, 5.6, 1.68, 6.4, 0xb1b1aa)
  f.box(0, roof + 1.68, 0, 5.92, 0.184, 6.64, rail)
  for (let i of [-1, 0, 1]) {
    f.box(3.8, roof, i * 1.72, 1.28, 1.094, 1.33, zinc)
    post(...f.point(3.8, roof + 1.094, i * 1.72), 0.527, 0.094, 0x545857, 10)
  }
}
export function cityRoch(id, faces) {
  if (id === 'B115558') {
    parking(faces)
    return true
  }
  if (id === 'B115682') {
    block(
      [
        [-97, 465],
        [-85, 467],
        [-67, 478],
        [-56, 483],
        [-43, 498],
        [-80.7, 541.7],
        [-87, 540.1],
      ],
      23,
      33,
      1,
    )
    block(
      [
        [-97, 464],
        [-91, 465],
        [-75, 473],
        [-75.3, 483],
        [-84, 486],
        [-95, 480],
      ],
      33,
      49.96,
      5,
      1,
    )
    block(
      [
        [-68, 488],
        [-57, 483.6],
        [-43.7, 497.8],
        [-56, 510.9],
        [-67.7, 501],
      ],
      33,
      54.72,
      6,
      2,
    )
    services(-87, 474, 50, 0.41)
    services(-57, 495, 54.72, 0.77)
    tower()
  } else if (id === 'B115559') {
    block(
      [
        [-141, 467],
        [-115, 462],
        [-105.9, 520],
        [-118.5, 523],
        [-149, 527],
      ],
      24,
      32.76,
      1,
      4,
    )
    block(
      [
        [-130, 469],
        [-115.7, 464],
        [-112, 475],
        [-107, 501],
        [-106.3, 518],
        [-117.3, 522.2],
        [-123.7, 520],
        [-129, 491],
      ],
      32.76,
      49.95,
      6,
      1,
    )
    block(
      [
        [-150, 528],
        [-119.8, 531],
        [-126.2, 577.4],
        [-158.7, 573],
        [-157, 561],
        [-140.5, 563.4],
        [-138.1, 544.7],
        [-152, 542],
      ],
      23.25,
      49.86,
      7,
      3,
    )
    block(
      [
        [-155, 531],
        [-149, 531.2],
        [-155.4, 571.1],
        [-162.4, 569.8],
      ],
      23.25,
      45.91,
      6,
      3,
    )
    services(-118.6, 494, 49.95, -0.16)
    services(-133, 537.4, 49.86, 0.143)
    services(-137, 570, 49.86, 0.143)
  } else return false
  return true
}

// Keep the stepped ramps and cores from CityGML. The screen's pattern is
// projected in metres so both long elevations share the same module.
function parking(faces) {
  for (const [kind, rings] of faces) {
    if (kind === 'G') continue
    if (kind === 'R') {
      polygon(rings, ([x, y, z]) => [x, z], 0x9ea1a2, 51)
      continue
    }
    const first = rings[0][0]
    const other = rings[0].find((p) => Math.hypot(p[0] - first[0], p[2] - first[2]) > 0.1)
    if (!other) continue
    const a = Math.atan2(other[2] - first[2], other[0] - first[0])
    const project = ([x, y, z]) => [(x - first[0]) * cos(a) + (z - first[2]) * sin(a), y]
    const full = Math.max(...rings[0].map((p) => p[1])) < 54
    polygon(rings, project, full ? 0xb78765 : 0xcec8b4, full ? 50 : 0)
  }
  const f = frame(-21.92, 514.79, 2.3372),
    B = f.box
  for (let u = 0; u <= 94; u += 4.25) {
    B(u, 34.66, 0.12, 0.108, 18.45, 0.256, rail)
    B(u, 53, 0.093, 0.121, 1.152, 0.126, zinc)
    B(u, 53, -18.02, 0.121, 1.152, 0.126, zinc)
  }
  for (let d of [0.125, -18.03]) {
    for (let h of [53.39, 54.096]) B(47.2, h, d, 94.6, 0.073, 0.076, zinc)
    for (let k = 0; k <= 6; k++) B(47.2, 34.68 + 3.043 * k, d, 94.6, 0.124, 0.175, 0xb9a38a)
  }
  for (let j = 0; j < 32; j++) {
    for (let d of [-3.14, -14.6]) B(1.5 + j * 2.78, 53.061, d, 0.113, 0.018, 4.71, pearl)
  }
  for (let d of [-6, -11.9]) B(44.99, 53.067, d, 88.1, 0.018, 0.098, pearl)
}
