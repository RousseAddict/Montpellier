// Local BD TOPO alignments. Each station has X, Z, NGF, then the distance
// to the outer edge of each walk. Use the MNS on the deck and the MNT
// below it, including where the upper street crosses the two lower roads.
const stations = [
  [229.6, -117, 28.31, 4.8, 4.1],
  [235.7, -119.3, 27.98, 5.6, 5.6],
  [242.8, -119.5, 28.01, 4.6, 4.45],
  [254, -117.98, 28.19, 4.1, 4.32],
  [263, -116.23, 28.35, 4.45, 4.14],
  [270.55, -114.92, 28.53, 4.48, 4.07],
  [276.1, -113.94, 28.77, 4.48, 4.08],
  [285, -112.42, 29.48, 4.5, 4.08],
  [296.3, -110.55, 30.53, 4.74, 4.08],
  [309.4, -108.3, 31.77, 5.49, 4.08],
  [317.7, -106.8, 32.36, 5.91, 4.04],
  [324.3, -106.4, 32.69, 5.95, 4.27],
  [332, -106.7, 32.89, 5.5, 4.91],
  [335.7, -107.5, 32.94, 4.87, 4.96],
  [339.6, -109, 32.97, 4.3, 4.58],
  [344.1, -111.4, 32.96, 4.14, 4.12],
  [348, -114.1, 32.9, 4.12, 3.79],
  [353.7, -119.2, 32.68, 4.1, 3.67],
  [357.9, -125.4, 32.39, 4.05, 3.64],
  [361.6, -133.8, 31.92, 4, 3.68],
  [363.1, -139.3, 31.59, 3.92, 3.7],
  [365, -153, 30.73, 3.9, 3.63],
  [366.5, -164.8, 30.01, 3.85, 3.68],
  [368.9, -181.8, 28.99, 3.8, 3.7],
  [370.6, -187.3, 28.66, 3.85, 3.78],
  [373.8, -192.5, 28.28, 3.88, 3.82],
  [378.5, -198.2, 27.66, 3.95, 3.84],
  [383.4, -202.3, 27.18, 4, 3.9],
  [399.5, -212.6, 26.2, 4, 4],
  [411.6, -218.6, 26.44, 3.9, 3.93],
  [423.6, -224.2, 26.76, 3.71, 3.72],
]
export const section = ([x, z, y, , , dx, dz], d, h = 0) => [x - dz * d, y + h, z + dx * d]
const unit = (a, b) => {
  const x = b[0] - a[0],
    z = b[1] - a[1],
    length = Math.hypot(x, z)
  return [x / length, z / length]
}
// Interpolate in metres with a common tangent on both sides of each joint.
// The kerbs, slab returns, markings and terrain cut all use these sections.
export function alignment(nodes) {
  const axis = nodes.map((p, i) => unit(nodes[i - 1] || p, nodes[i + 1] || p))
  const points = []
  for (let j = 1; j < nodes.length; j++) {
    const a = nodes[j - 1],
      b = nodes[j],
      length = Math.hypot(b[0] - a[0], b[1] - a[1])
    const n = Math.ceil(length / 1.14)
    for (let i = 0; i < n; i++) {
      const t = i / n
      const q = a.map((v, k) =>
        k > 1
          ? v + t * (b[k] - v)
          : v +
            (b[k] - v) * t * t * (3 - 2 * t) +
            length * t * (1 - t) * ((1 - t) * axis[j - 1][k] - t * axis[j][k]),
      )
      points.push([
        ...q,
        ...unit(
          [0, 0],
          axis[j - 1].map((v, k) => v * (1 - t) + axis[j][k] * t),
        ),
        j - 1 + t,
      ])
    }
  }
  points.push([...nodes.at(-1), ...axis.at(-1), nodes.length - 1])
  return points
}
export const ballon = alignment(stations)
export const crossing = (i) => ballon.find((p) => p[7] === i)
export const lane = 2.17
const entrance = (i) => {
  const [x, h, z] = section(crossing(i), -lane)
  return [x, z, h - 0.036]
}
export const mouth = [entrance(5), entrance(6)]
const [l, r] = mouth
export const impasse = alignment([
  [...l.map((v, i) => (v + r[i]) / 2), 2.8, 2.8],
  [275.05, -122.55, 28.74, 3.6, 2.79],
  [277.19, -132.9, 28.9, 4.1, 2.75],
  [277.98, -136.4, 29.03, 4.25, 2.76],
  [280.8, -138.55, 29.29, 4.55, 2.81],
  [288.2, -141.8, 30.48, 5.49, 2.62],
  [296.3, -145.5, 31.61, 5.63, 2.47],
  [300.9, -147.22, 32.31, 4.26, 2.48],
  [304.4, -147.57, 32.52, 3.84, 2.54],
  [307.4, -146.76, 32.52, 4.13, 2.59],
  [309.45, -144.14, 32.52, 3.9, 2.64],
  [311.1, -135.1, 32.52, 3.5, 2.68],
  [313.4, -121.6, 32.52, 3.29, 2.86],
])
export const lower = alignment([
  [369.3, -204, 27.55, 3.48, 3.5],
  [356.5, -197.5, 28.1, 3.5, 3.5],
  [349.6, -193.5, 28.38, 3.5, 3.5],
  [345, -187.15, 28.28, 3.44, 3.5],
  [343.59, -180.65, 28.22, 3.37, 3.52],
  [345.74, -159, 28.04, 3.41, 3.52],
  [348.9, -133.3, 27.8, 3.45, 3.5],
  [350.3, -129.4, 27.5, 3.45, 3.51],
  [352.6, -125.8, 27.1, 3.46, 3.55],
  [359, -117.5, 26.29, 3.48, 3.57],
  [364.6, -111, 25.71, 3.47, 3.66],
  [369.4, -103.6, 25.4, 3.5, 3.77],
  [372.2, -96, 25.32, 3.59, 3.69],
  [374.4, -83.3, 25.21, 3.6, 3.64],
])
export const service = alignment([
  [389.55, -193.1, 26.02, 2.86, 2.9],
  [386, -186, 25.95, 2.89, 2.85],
  [379.5, -170, 25.55, 2.83, 2.85],
  [376, -145, 25.43, 2.82, 2.81],
  [374, -118.5, 25.46, 2.77, 2.82],
])
// Project each cutting onto the 2 m grid, recessing a full diagonal
// under the retaining walls. Never raise a lower road to the deck above.
const cuts = [ballon, impasse, lower, service].flatMap((path) =>
  path.slice(1).map((p, i) => {
    const [x, z, y, l, r] = path[i],
      dx = p[0] - x,
      dz = p[1] - z
    return { x, z, y, dx, dz, dy: p[2] - y, k: 1 / (dx * dx + dz * dz), w: Math.max(l, r, p[3], p[4]) }
  }),
)
export function ballonLevel(x, z, h) {
  if (x < 212 || x > 430 || z < -233 || z > -80) return h
  if (x >= 214 && x <= 232 && z >= -120 && z <= -103) h = Math.min(h, 27.6)
  if (x >= 348 && x <= 374 && z >= -116 && z <= -86) h = Math.min(h, 24.95)
  if (x >= 362 && x <= 380 && z >= -169 && z <= -119) h = Math.min(h, 25.04)
  if (x >= 370 && x < 398 && z > -116 && z < -81) h = Math.min(h, 24.94)
  if (x >= 354 && x <= 380 && z >= -127 && z <= -94) h = Math.min(h, 24.98)
  if (x >= 384 && x < 404 && z >= -214 && z <= -190) h = Math.min(h, 25.54)
  if (x >= 226 && x <= 278 && z >= -124 && z <= -103) h = Math.min(h, 26.74)
  if (x >= 271 && x <= 299 && z >= -141 && z <= -104) h = Math.min(h, 28.03)
  if (x >= 292 && x <= 335 && z >= -157 && z <= -92) h = Math.min(h, 30.4)
  if (x >= 332 && x < 365 && z >= -116 && z <= -94) h = Math.min(h, 31.76)
  if (x >= 280 && x <= 308 && z >= -155 && z <= -135) h = Math.min(h, 28.67 + Math.max(0, x - 288) * 0.14)
  if (z >= -190 && z < -95 && Math.abs(x - 341 - (z + 114.3) * 0.139) < 8.7) h = Math.min(h, 26.32)
  for (const a of cuts) {
    const u = x - a.x,
      v = z - a.z
    if (Math.abs(u) > 11 || Math.abs(v) > 11) continue
    const t = Math.max(0, Math.min(1, (u * a.dx + v * a.dz) * a.k))
    const edge = Math.hypot(u - a.dx * t, v - a.dz * t) - a.w
    if (edge > 4.7) continue
    const reach = Math.max(0, Math.min(1, (4.7 - edge) / 2.4, (z + 233) / 4, (430 - x) / 5))
    h += Math.min(0, a.y + a.dy * t - 0.32 - h) * reach
  }
  return h
}
export function ballonFootway(x, z) {
  let best = 8,
    foot
  for (const road of [ballon, lower, service, impasse])
    for (const a of road) {
      const d = Math.hypot(a[0] - x, a[1] - z)
      if (d >= best) continue
      best = d
      const side = (z - a[1]) * a[5] - (x - a[0]) * a[6] < 0 ? -1 : 1
      foot = section(a, side * (road === service ? 2.52 : road === impasse ? 2.45 : 3.07), 0.094)
    }
  return foot
}
