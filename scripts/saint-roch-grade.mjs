// Axes of B107476. U follows the ridge from Pont de Sète to Pont de Lattes.
// V points towards rue des Deux-Ponts. The tracks continue below the concourse.
export const rochAngle = -0.782
const c = Math.cos(rochAngle),
  s = Math.sin(rochAngle)
export const rochUV = (x, z) => [(x - 122) * c + (z - 387) * s, (z - 387) * c - (x - 122) * s]
export const railBed = (u) => 26.13 - Math.max(0, u - 60) * 0.0036 - Math.max(0, -u - 100) * 0.0016
export const ferryEdge = (u) => -10 + u * 0.03 + Math.max(0, -130 - u) * 0.0278
const level = [
  [-166, 26.56],
  [-155, 26.56],
  [-127, 26.22],
  [-93, 25.86],
  [-75, 26.05],
  [-47, 26.25],
  [-20, 26.6],
  [46, 26.62],
  [88, 27.04],
  [109, 27.05],
  [129, 26.8],
  [139, 31.8],
  [149, 32.07],
]
const sat = (x) => Math.min(1, Math.max(0, x))
const mix = (a, b, p) => a + sat(p) * (b - a)
export function forecourt(u, v) {
  let k = 1
  while (k < level.length - 1 && u > level[k][0]) k++
  const [a, ya] = level[k - 1],
    [b, yb] = level[k]
  const y = mix(ya, yb, (u - a) / (b - a))
  const top = 26.77 - 0.19 * sat((-u - 38) / 36) + 0.09 * sat((u - 55) / 30)
  return mix(y, top, (v - ferryEdge(u)) / (0.4 - ferryEdge(u)))
}
export function saintRochLevel(x, z, h) {
  if (x < -70 || x > 246 || z < 256 || z > 578) return h
  const [u, v] = rochUV(x, z)
  if (u < -191 || u > 148) return h
  if (u < -163) {
    if (v < -51 || v > 80) return h
    if (v < -34) return Math.min(h, 31.233 + 0.081 * (v + 34))
    if (v < -10.2) return h
    if (v < 6.17) return mix(h, 26.51, Math.min((u + 191) / 5, (v + 11) / 2))
    if (v > 55) return Math.min(h, 32.227 - Math.max(0, v - 58) * 0.094)
    return mix(h, railBed(u) - 0.17, Math.min((u + 191) / 6, (55 - v) / 3))
  }
  if (v < ferryEdge(u) || v > 55.5) return h
  if (u > 138.8 && v < 5.5) return h
  const y = forecourt(u, v)
  const crossing = u > 132 ? sat((u - 133) / 6) * sat((9 - v) / 4) : 0
  const cut = mix(y, railBed(u) - 0.14, Math.max(sat((v - 6) / 3), crossing * (1 - sat((7 - v) / 2))))
  const transition = Math.min((v - ferryEdge(u)) / 1.4, (148 - u) / 3.1, (55.5 - v) / 1.84)
  return mix(h, cut - 0.04, transition)
}
