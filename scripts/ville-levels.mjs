// Origin at the centre of the north façade. U runs along the entrance,
// V from place Georges-Frêche to the park. All levels in NGF metres.
export const angle = -0.564
const c = Math.cos(angle),
  s = Math.sin(angle)
export const townUV = (x, z) => [
  (x - 1413.63) * c + (z - 1034.35) * s,
  (z - 1034.35) * c - (x - 1413.63) * s,
]
export const squareY = (v) => 16.229 + 0.0143 * v
export const lakeY = 9.986
export function townLevel(x, z, h) {
  if (x < 1280 || x > 1580 || z < 899 || z > 1190) return h
  const [u, v] = townUV(x, z)
  const shape = (low, k) => {
    let t = Math.min(1, Math.max(0, k))
    h += (low - h) * t * t * (3 - 2 * t)
  }
  if (v < 12 && v > -129)
    shape(squareY(Math.min(v, 0)), Math.min((26 - Math.abs(u)) / 6, (v + 129) / 13, (12 - v) / 4))
  // There is water beneath the cantilever. The terrain model interpolates
  // between the higher banks in the shadow of the building.
  if (u > -31 && u < 88 && v > 18 && v < 99) {
    const d = shore(u, v)
    // Leave room for the 2 m terrain triangles, particularly at corners
    // where the diagonal interpolates between two dry banks.
    const shoreCut = 0.59 * Math.max(0, Math.min(1, (4 - d) / 2))
    h = Math.min(h, lakeY - 0.66 + Math.max(0, d + 1.37) * 0.52 - shoreCut)
  }
  if (v > 75 && v < 103 && u > -8 && u < 13)
    shape(Math.min(22.08, h), Math.min((v - 75) / 4, (103 - v) / 6, (u + 8) / 3, (13 - u) / 4))
  return h
}

export const edge = [
  [-11.4, 39.35],
  [22, 39.35],
  [27, 43.08],
  [44, 43.3],
  [51, 42.06],
  [57, 39.4],
  [63.3, 42.1],
  [66.7, 48.2],
  [66.95, 56.8],
  [62.8, 67.6],
  [58.1, 72.8],
  [47, 75.038],
  [11.65, 76.76],
  [-11.4, 76.76],
]
export function shore(u, v) {
  let d = Infinity,
    inside = false
  for (let i = 0; i < edge.length; i++) {
    const [x, z] = edge[i],
      [a, b] = edge[(i + 1) % edge.length]
    const t = Math.min(
      1,
      Math.max(0, ((u - x) * (a - x) + (v - z) * (b - z)) / ((a - x) ** 2 + (b - z) ** 2)),
    )
    d = Math.min(d, Math.hypot(u - x - t * (a - x), v - z - t * (b - z)))
    if (z > v !== b > v && u < x + ((v - z) * (a - x)) / (b - z)) inside = !inside
  }
  return inside ? -d : d
}
