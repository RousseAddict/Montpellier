// B137169. Split impost, voussoirs and raised attic from the opening.
// The 2020 shell classifies the soffit as a roof and draws a lid over the roof walk.
import { frame, tri, quad, post, pi, cos, sin, tint } from './mesh.mjs'
import { angle, xy } from './peyrou-levels.mjs'
import { uv } from './plates-photo.mjs'
const ochre = 0xd7ae7d,
  limestone = 0xe8c89d,
  shadow = 0xad835c,
  metal = 0x4b4641
export function flag(f, x, y, z, k) {
  post(...f.point(x, y, z), 0.046 * k, k * 4.83, metal, 8, 0.026 * k)
  post(...f.point(x, y + k * 4.8, z), 0.072 * k, 0.13 * k, 0xb49143)
  function p(t, h) {
    return f.point(
      x - k * t * 2.38,
      y + k * (4.67 - 0.13 * t - 0.6 * t * t + 0.1 * sin(t * 8) - 1.57 * h),
      z + k * t * (0.5 + sin(9 * t + 0.84 * h) * 0.48),
    )
  }
  for (let i = 0; i < 24; i++)
    for (let j = 0; j < 5; j++) {
      quad(
        p(i / 24, j / 5),
        p((i + 1) / 24, j / 5),
        p((i + 1) / 24, (j + 1) / 5),
        p(i / 24, (j + 1) / 5),
        [0x253e76, 0xfaf6eb, 0xc83539][i >> 3],
      )
    }
}
export function porte(shades) {
  const f = frame(...xy(0, 0), angle - pi / 2),
    p = f.point,
    b = f.box
  const radius = 3.145,
    half = 8.98,
    offset = 2.47
  for (let s of [-1, 1]) {
    b((s * (half + radius)) / 2, 50.84, 0, half - radius, 13.08, 4.92, ochre, 250)
    for (let j = 0; j < 22; j++) {
      const h = 53.56 + j * 0.462
      b(s * 8.989, h, 0, 0.12, 0.44, 4.95, tint(0xdab586, shades[j + (s > 0 ? 22 : 0)]), 250)
      if (j < 10) b(s * 3.138, h, 0, 0.038, 0.436, 4.93, 0xcba87c, 250)
    }
    b(s * 3.38, 57.68, 0, 0.9, 0.29, 5.03, limestone)
    b(s * 3.39, 57.96, 0, 0.98, 0.088, 5.12, ochre)
  }
  for (let i = 0; i < 48; i++) {
    const a = (i * pi) / 48,
      d = ((i + 1) * pi) / 48
    const q = (t, s) => p(radius * cos(t), 58 + radius * sin(t), s * offset)
    quad(q(a, -1), q(d, -1), q(d, 1), q(a, 1), i % 3 ? 0xc69b70 : 0xcda77e, 250)
    for (let sign of [-1, 1]) {
      const k = (t) => p(radius * cos(t), 63.92, sign * offset)
      quad(q(a, sign), q(d, sign), k(d), k(a), ochre)
    }
  }
  // Four continuous coping courses, then a recessed, open roof terrace.
  for (let [y, w, d, h, c] of [
    [63.4, 18.37, 5.35, 0.25, ochre],
    [63.85, 18.82, 5.77, 0.22, shadow],
    [64.07, 19.24, 6.05, 0.17, limestone],
    [64.24, 19.64, 6.42, 0.18, ochre],
    [64.42, 17.92, 4.92, 3.29, ochre],
  ]) {
    b(0, y, 0, w, h, d, c)
  }
  b(0, 67.702, 0, 16.02, 0.049, 2.91, 0x91877a)
  for (let s of [-1, 1]) {
    b(0, 67.68, 1.99 * s, 17.94, 0.79, 0.99, ochre)
    b(8.42 * s, 67.68, 0, 1.06, 0.8, 3.1, ochre)
    b(8.44 * s, 68.45, 0, 1.16, 0.14, 5.19, limestone)
    b(0, 68.44, 2.04 * s, 18.26, 0.16, 1.08, limestone)
    const side = frame(...xy(0, 0), angle - pi / 2 + (s < 0 ? pi : 0))
    const point = side.point,
      block = side.box,
      east = s === 1
    // Crop the foreground lamps from the Foch photograph. Keep the shield,
    // inscription and individual historical reliefs unique on each side.
    function patch(arr, v, key, scale = 1) {
      const vert = ([x, h]) => point(x, h, v)
      const coords = ([x, h]) => uv(key, 0.5 + (x / 17.96) * scale, h)
      for (let i = 2; i < arr.length; i++) {
        let vs = [arr[0], arr[i - 1], arr[i]]
        tri(...vs.map(vert), 0xffffff, 22, ...vs.map(coords))
      }
    }
    function plane(x1, x2, h1, h2, v, key = 'arcWest') {
      patch(
        [
          [x1, h1],
          [x2, h1],
          [x2, h2],
          [x1, h2],
        ],
        v,
        key,
      )
    }
    for (let r of [-1, 1]) {
      const u = 5.95 * r
      block(r * 6.08, 51.05, 2.48, 5.92, 1.99, 0.24, limestone, 250)
      plane(r * radius, r * half, 52.82, 63.44, 2.625)
      // Carved panels are recessed relative to the chamfered piers.
      if (east) plane(u - 1.35, u + 1.35, 53.15, 59.59, 2.655, 'arcEast')
      for (let x of [3.852, 8.19]) {
        for (let j = 0; j < 18; j++) {
          if (x < 4 && j > 9) break
          const h = 53.52 + j * 0.5
          const w = x < 4 ? 1.39 : 1.51
          block(r * x, h, 2.541, w, 0.468, 0.29, limestone)
          plane(r * (x - w / 2 + 0.022), r * (x + w / 2 - 0.022), h + 0.024, h + 0.443, 2.701)
        }
        block(r * x, 57.75, 2.63, 1.64, 0.25, 0.44, limestone)
        block(r * x, 58, 2.63, 1.71, 0.075, 0.52, ochre)
      }
      for (let i = 0; i < 48; i++) {
        const circle = (j, d, z) => point(u + d * cos((j * pi) / 24), 58.03 + d * sin((j * pi) / 24), z)
        quad(
          circle(i, 1.36, 2.68),
          circle(i + 1, 1.36, 2.68),
          circle(i + 1, 1.455, 2.743),
          circle(i, 1.455, 2.743),
          0xc4925b,
        )
        quad(
          circle(i, 1.455, 2.743),
          circle(i + 1, 1.455, 2.743),
          circle(i + 1, 1.514, 2.659),
          circle(i, 1.514, 2.659),
          0xb98a56,
        )
      }
      block(u, 56.47, 2.688, 2.56, 0.115, 0.22, 0xd6a06b)
      block(u, 55.15, 2.682, 1.81, 0.96, 0.053, 0xe3d6c7)
      block(u, 54.12, 2.617, 0.71, 0.104, 0.245, 0xb7814a)
    }
    for (let i = 0; i < 40; i++) {
      const a = (i * pi) / 40,
        d = ((i + 1) * pi) / 40
      const q = (t) => [radius * cos(t), 58 + radius * sin(t)]
      patch(
        [q(a), q(d), [radius * cos(d), 63.44], [radius * cos(a), 63.44]],
        2.641,
        east ? 'arcEast' : 'arcWest',
      )
    }
    for (let j = 0; j < 19; j++) {
      const lo = ((j + 0.018) * pi) / 19,
        hi = ((j + 0.982) * pi) / 19
      const q = (a, r) => [cos(a) * r, 58 + sin(a) * r]
      let ring = [q(lo, radius), q(hi, radius), q(hi, 3.61), q(lo, 3.61)]
      quad(...ring.map(([u, h]) => point(u, h, 2.689)), limestone)
      patch(ring, 2.714, east ? 'arcEast' : 'arcWest')
    }
    plane(-8.94, 8.94, 64.47, 68.37, 2.515, east ? 'arcEast' : 'arcWest')
    for (let h of [64.43, 64.84, 68.15]) block(0, h, 2.535, 18.04, 0.134, 0.28, ochre)
    for (let x of [-8.53, 8.53]) block(x, 64.66, 2.538, 0.71, 3.55, 0.23, 0xd6ac7a, 250)
    for (let j = -5; j <= 5; j++) block(j * 1.59, 63.615, 2.776, 0.489, 0.262, 0.49, limestone)
    for (let x of [-4.48, 4.48]) block(x, 62.235, 2.665, 8.88, 0.092, 0.23, 0xc39a6b)
    plane(-1.04, 1.04, 61.32, 63.66, 2.825, east ? 'arcEast' : 'arcWest')
    for (let j = -7; j <= 7; j++) block(j * 1.05, 67.69, 1.4, 0.052, 1.13, 0.055, metal)
    block(0, 68.79, 1.4, 15.6, 0.048, 0.061, metal)
  }
  flag(f, 0, 67.71, 0, 1)
}
