import { campus, streetU } from './joffre-levels.mjs'
// Stations along the building line, positive from the tourist office towards
// the Antigone bridge. The LiDAR ground class falls into the open ramp.
export const angle = -0.52
const c = Math.cos(angle),
  s = Math.sin(angle)
export const avenue = (x, z) => [(x - 212) * c + (z + 134) * s, (z + 134) * c - (x - 212) * s]
export const portal = 12.35,
  crest = 94
const clip = (t) => Math.max(0, Math.min(1, t))
const mix = (x, y, t) => x + clip(t) * (y - x)
export const front = (u) => 35.39 - 0.00168 * Math.max(0, u)
export const park = (u) => 35.39 + 0.25 * clip((u - 4) / 34) - 0.24 * clip((u - 68) / 26)
export const limit = (u) => -7.38 - 0.0134 * u
export const width = 8.27
// Monotone vertical curves through the bare-earth samples. The upper part
// flattens out before the pedestrian crossing.
const points = [
  [12.35, 30.115, 0.048],
  [23, 30.844, 0.073],
  [61, 33.561, 0.068],
  [79, 34.56, 0.039],
  [94, 35.12, 0.011],
]
export function ramp(u) {
  for (let i = 1; i < points.length; i++) {
    const [a, h, m] = points[i - 1],
      [b, k, n] = points[i]
    if (u > b) continue
    const dx = b - a,
      t = clip((u - a) / dx)
    return mix(h, k, t * t * (3 - 2 * t)) + t * (1 - t) * dx * ((1 - t) * m - t * n)
  }
  return points.at(-1)[1]
}
export function mistralLevel(x, z, h) {
  if (x < 182 || x > 349 || z < -245 || z > -72) return h
  const [u, v] = avenue(x, z)
  // The Champ de Mars terrace ends on the upper pavement of the street
  // above the railway. Recess only the ground under the paved fan.
  if (u > 89 && u < 130 && v < -7 && v > -52) {
    const [i, j] = campus(x, z)
    if (j > 113 && i < streetU(j) - 6.5) {
      const target = 34.82 + Math.min(0.84, Math.max(0, (-v - 19) * 0.044))
      h = mix(h, Math.min(h, target), Math.min((j - 113) / 5, (-7 - v) / 3, (u - 89) / 4, (v + 52) / 9))
    }
  }
  // Courtyard on a separate concrete deck. Keep the surveyed roof,
  // including the lower alley along its south-west face, above the DTM.
  if (u > 58 && u < 110 && v > 26 && v < 74) h = Math.min(h, 32.03)
  if (u < -13 || u > 111 || v < -40 || v > 21) return h
  if (u > 4 && u < 11.6 && v > 0 && v < 21) {
    return Math.min(h, 34.16 - 0.402 * v)
  }
  if (u > 10 && u < 111 && v > -0.01 && v < 4) h = Math.min(h, front(u) - 0.15)
  if (v > 2.69) return h
  if (u > 91 && v < 0 && v > -19 && u < 111) h = Math.min(h, 34.68)
  if (u > 100) return h
  const edge = limit(u)
  const y = v < edge - 4 ? park(u) - 0.12 + 0.023 * Math.max(0, edge - width - v) : front(u) - 0.132
  const fade = Math.min((u + 12) / 3, (v + 38) / 6, (102 - u) / 6, (2.68 - v) / 2)
  h = mix(h, y, fade)
  // Extend the low surface beneath both abutments far enough that a
  // diagonal of the 2 m grid never protrudes through a retaining wall.
  if (u > -3.25 && u < 97 && v < edge + 2.65 && v > edge - width - 2.65) h = Math.min(h, ramp(u) - 0.395)
  return h
}
