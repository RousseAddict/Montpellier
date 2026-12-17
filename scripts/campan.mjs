import { frame, tier, post, quad, tri, beam } from './mesh.mjs'
import { lanes, crossing } from './campan-levels.mjs'
import { section } from './ballon-levels.mjs'
import { car } from './vauban.mjs'

export const axis = frame(309.9, 85.9, -1.201)
const iron = 0x394447,
  chalk = 0xf0e9d4,
  stone = 0xd8c9b1,
  curb = 0xbdb8ae
const uv = ([x, , z]) => [(x - 270) * 0.411, (z - 110) * 0.411]
export function paving(a, b, c, d) {
  for (let [p, q, r] of [
    [a, b, c],
    [a, c, d],
  ])
    tri(p, q, r, 0xb9b3a9, 87, uv(p), uv(q), uv(r))
}
export const campanTrees = [
  [-7.44, -8.72, 5.31],
  [23.71, -10.53, 8.846],
  [31.19, -10.5, 10.339],
  [38.06, -13.45, 8.562],
  [42.69, -8.31, 4.426],
  [-96.32, 44.214, 7.591],
  [-83.212, 44.182, 7.131],
  [-73.15, 46.31, 5.367],
  [-43.83, 45.44, 4.76],
  [-21.5, 43.65, 6.164],
  [-11.3, 42.84, 7.26],
  [4.8, 41.07, 7.182],
  [17, 37.2, 8.084],
  [27.7, 35.8, 8.896],
  [37.13, 34.7, 8.635],
  [46.145, 31.59, 7.981],
].map(([u, v, h]) => [...axis.p(u, v), h])

function lane(key, path, rank, person) {
  // Give priority to the through street at each intersecting centreline.
  const h = key === 'cite' ? 0.046 : 0.089 - rank * 0.008
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1],
      b = path[i],
      w = a[3]
    const strip = (l, r, y, t, c, m = 0) => {
      const p = [section(a, l, h + y), section(b, l, h + y), section(b, r, h + t), section(a, r, h + t)]
      if (m === 87) paving(...p)
      else quad(...p, c, m)
    }
    strip(-w, w, 0, 0, w >= 3 ? 0x515357 : key === 'cite' ? 0x666265 : 0x605f60, 86)
    if (key === 'juvenal' && i > 6 && i % 6 < 3) strip(-0.06, 0.06, 0.018, 0.018, chalk)
    for (let s of [-1, 1]) {
      const middle = (d) => section(a, d).map((n, j) => (n + section(b, d)[j]) * 0.5)
      const inner = s * w,
        l = s * (w + 0.197),
        r = s * (w + (s === 1 ? path.right : path.left))
      if (crossing(key, middle(inner), 0.09)) {
        strip(inner, s * (w + 0.286), 0, -0.13, 0x656367, 86)
        continue
      }
      strip(inner - s * 0.159, inner, 0.015, 0.015, 0x888681)
      strip(inner, inner, -0.276, 0.132, curb)
      strip(inner, l, 0.132, 0.132, curb)
      let end = r
      while (Math.abs(end - l) > 0.21 && crossing(key, middle(end), 0.132)) end -= s * 0.193
      const bay = key === 'guesclin' && s < 0 && a[7] > 0.93 && a[7] < 5.02 && Math.abs(a[7] - 4) > 0.103
      if (bay && Math.abs(end) > 4.26) {
        strip(l, -3.79, 0.114, 0.114, 0x777475, 86)
        strip(-3.79, end, 0.115, 0.132, 0, 87)
        if (i % 5 === 0)
          quad(
            section(a, -3.742, h + 0.129),
            section(a, -2.18, h + 0.129),
            section(a, -2.18, h + 0.129).map((v, k) => v + [0.087 * a[5], 0, 0.087 * a[6]][k]),
            section(a, -3.742, h + 0.129).map((v, k) => v + [0.087 * a[5], 0, 0.087 * a[6]][k]),
            0xd7d1bd,
          )
      } else strip(l, end, 0.117, 0.132, 0, 87)
      strip(end, end, 0.132, -0.77, 0x9d9488)
      if (key === 'juvenal' && i > 11 && i < path.length - 15) {
        // Follow the crest continuously, including the sloping ends.
        const crest = (j) =>
          Math.min(27.02, path[j][2] + 0.291 + Math.min(j - 11, path.length - 15 - j) * 0.242)
        const top = crest(i - 1),
          next = crest(i)
        const p = (n, d, y) => section(n, d, y - n[2])
        const edge = end + s * 0.27
        quad(
          section(a, end, 0.098),
          section(b, end, 0.098),
          p(b, end, next),
          p(a, end, top),
          0xabaa9f,
          25,
          1,
          -52,
          1,
          -52,
        )
        if (i % 3 === 1) beam(section(a, end, 0.16), p(a, end, top - 0.176), 0.026, 0x817b71, 5)
        if (i % 8 === 2 && top > a[2] + 1.54) {
          beam(p(a, end - s * 0.065, top - 0.466), p(a, end - s * 0.065, top - 0.734), 0.115, iron)
          beam(p(a, end - s * 0.156, top - 0.526), p(a, end - s * 0.156, top - 0.672), 0.062, chalk)
        }
        quad(p(a, end, top), p(b, end, next), p(b, edge, next), p(a, edge, top), stone)
        quad(p(b, edge, next), p(a, edge, top), section(a, edge, 0.11), section(b, edge, 0.11), 0x95958e)
        beam(p(a, end, top + 0.78), p(b, end, next + 0.78), 0.045, iron)
        beam(p(a, end, top + 0.33), p(b, end, next + 0.33), 0.03, iron)
        beam(p(a, end, top - 0.119), p(b, end, next - 0.119), 0.07, curb, 5)
        if (i % 2 === 0) beam(p(a, end, top), p(a, end, top + 0.78), 0.049, iron)
      }
      tier(1)
      if (i % 19 === 4) strip(inner - s * 0.356, inner - s * 0.062, 0.023, 0.023, iron)
      if (i % 5 === 2 && w < 2.1 && !bay && Math.abs(end) > w + 0.98) {
        const [x, y, z] = section(a, s * (w + 0.378), h + 0.127)
        post(x, y, z, 0.065, 0.862, iron)
        post(x, y + 0.804, z, 0.076, 0.059, curb)
      }
      if (i % 39 === 17 && s === 1 && !crossing(key, middle(l), 1.162)) {
        const [x, y, z] = section(a, s * (w + 0.523), h + 0.124)
        post(x, y, z, 0.128, 0.687, iron)
        post(x, y, z, 0.085, 4.44, iron, 9, 0.053)
        const p = section(a, s * (w - 0.111), h + 4.642)
        beam([x, y + 4.209, z], p, 0.046, iron)
        post(p[0], p[1] - 0.124, p[2], 0.243, 0.122, chalk, 10, 0.31)
        post(p[0], p[1], p[2], 0.311, 0.14, iron, 10, 0.091)
      }
      if (i % 47 === 11 && Math.abs(end) > w + 1.22 && !crossing(key, middle(end), 1.41)) {
        const [x, y, z] = section(a, end - s * 0.64, h + 0.128)
        person(x, z, y)
      }
      tier(0)
    }
  }
}
function zebra(key, index) {
  const path = lanes[key]
  const w = path[index][3]
  for (let k = 1 - Math.ceil(w); k < Math.ceil(w); k++) {
    const t = k * 0.94
    for (let j of [index - 1, index]) {
      const p = (i, d) => section(path[i], t + d, 0.113)
      quad(p(j, -0.224), p(j, 0.224), p(j + 1, 0.224), p(j + 1, -0.224), chalk)
    }
  }
}
function enclosure(start, end, wall, gate, y) {
  const f = axis,
    d = -4.94,
    b = f.box
  const fence = (a, c) => {
    const u = (a + c) / 2
    b(u, 25.65, d, c - a, y + wall - 25.65, 0.357, stone)
    b(u, y + wall, d, c - a, 0.146, 0.46, 0xe9dfc9)
    b(u, y - 0.12, d, c - a, 0.55, 0.417, 0xb6a893)
    const h = wall > 1.3 ? 0.81 : 1.351
    for (let j of [0.139, h - 0.068]) b(u, y + wall + j, d, c - a, 0.051, 0.062, iron)
    tier(1)
    for (let x = a + 0.087; x < c; x += 0.141) b(x, y + wall + 0.125, d, 0.025, h, 0.032, iron)
    tier(0)
    b(u, y + 0.34, d - 0.735, c - a, 1.296, 0.97, 0x53642d)
  }
  fence(start, gate - 1.62)
  fence(gate + 1.62, end)
  for (let s of [-1, 1]) {
    const x = gate + s * 1.68
    b(x, y - 0.274, d, 0.472, 2.947, 0.481, stone)
    b(x, y + 2.561, d, 0.587, 0.147, 0.568, chalk)
    b(x, y + 2.698, d, 0.425, 0.107, 0.432, stone)
    b(gate + s * 0.729, y + 0.059, d, 1.432, 2.249, 0.102, 0x345258)
    b(gate + s * 0.729, y + 0.144, d + 0.064, 1.258, 0.912, 0.054, 0x253d43)
  }
}
export function campanStreets(person) {
  Object.entries(lanes).forEach(([k, path], i) => lane(k, path, i, person))
  for (let [k, i] of [
    ['guesclin', 7],
    ['boussairolles', -7],
    ['campan', -6],
    ['juvenal', 8],
    ['baudin', -6],
  ])
    zebra(k, i < 0 ? lanes[k].length + i : i)
  for (let [u, col] of [
    [-93, 0x4b4d54],
    [-82, 0x768695],
    [-62, 0xe0dfd9],
    [-57, 0x333f4a],
    [-39, 0xb9b7ba],
    [-26, 0x624040],
    [-13, 0x293843],
    [14, 0xe8e3d9],
    [35, 0x646764],
    [48, 0x3d515e],
  ]) {
    const [x, z] = axis.p(u, -2.819)
    const a = lanes.guesclin.reduce((a, p) =>
      Math.hypot(x - a[0], z - a[1]) < Math.hypot(x - p[0], z - p[1]) ? a : p,
    )
    const pos = section(a, -2.89)
    car(pos[0], pos[2], Math.atan2(a[6], a[5]), col, a[2] + 0.186)
  }
  enclosure(-16.7, -4.26, 0.925, -8, 26.38)
  enclosure(18.9, 45, 1.736, 28.15, 26.38)
  // Returns along Campan, in front of the two recessed houses.
  for (let [u, d] of [
    [-4.26, 8.88],
    [4.39, 12.21],
  ]) {
    axis.box(u, 26.1, -4.94 - d / 2, 0.366, 1.421, d, stone)
    axis.box(u, 27.49, -4.94 - d / 2, 0.478, 0.122, d, chalk)
    axis.box(u, 27.59, -4.94 - d / 2, 0.08, 0.935, d, iron, 8)
  }
}
