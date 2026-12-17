import { antigoneLevel } from './antigone-levels.mjs'
import { vaubanLevel } from './vauban-levels.mjs'
import { ballonLevel } from './ballon-levels.mjs'
import { mistralLevel } from './mistral-levels.mjs'
import { corumGrade, viaductGrade } from './corum-levels.mjs'
import { trackLevel } from './boulevard-levels.mjs'
import { townLevel } from './ville-levels.mjs'
import { magueloneLevel } from './maguelone-grade.mjs'
import { saintRochLevel } from './saint-roch-grade.mjs'
import { joffreLevel } from './joffre-levels.mjs'
import { triangleGrade } from './triangle-levels.mjs'
import { peyrouGrade } from './peyrou-levels.mjs'
// The MNT follows the lower road where two footways overlap. Interpolate
// longitudinal profiles along the upper walk and retain the recessed stairwell.
const esplanade = [
  [0, 35.68],
  [54, 36.01],
  [112, 36.49],
  [182, 37.01],
  [229, 37.54],
  [275, 38.21],
  [305, 38.72],
  [321, 39.02],
  [365, 39.06],
  [378, 38.93],
  [389, 36.9],
]
function interpolate(points, s) {
  const n = points.findIndex((q) => q[0] >= s)
  if (n <= 0) return points[0]
  const a = points[n - 1],
    b = points[n],
    t = (s - a[0]) / (b[0] - a[0])
  return a.map((x, j) => x + (b[j] - x) * t)
}
function taper(a, b, dist, span) {
  const t = Math.max(0, Math.min(1, dist / span))
  return a + (b - a) * t * t * (3 - 2 * t)
}
export function walkingLevel(x, z, h) {
  if (x > 70 && x < 386 && z > -166 && z < -14) h = triangleGrade(x, z, h)
  if (x > 75 && x < 226 && z < -118 && z > -550) {
    const u = (x - 129.22) * 0.98862 + (z + 146) * 0.15043
    const s = (x - 129.22) * 0.15043 - (z + 146) * 0.98862
    if (s > 0 && s < 389) {
      const [, y] = interpolate(esplanade, s)
      const width = s < 211 ? 15 : Math.min(26, 15 + (s - 211) * 0.16)
      h = taper(h, y - 0.008 * Math.abs(u), Math.min(width - Math.abs(u), 389 - s, s), 6)
    }
  }
  if (x > 143 && x < 240 && z < -415 && z > -590) {
    const u = (x - 188.55) * 0.98862 + (z + 457.02) * 0.15043
    const v = (z + 457.02) * 0.98862 - (x - 188.55) * 0.15043
    if (v > -2 && v < 29 && u > -14 && u < 43) {
      const y = 38.983 - 0.0173 * v + 0.0023 * u
      h = taper(h, y - 0.055, Math.min(u + 14, 43 - u, 29 - v, (v + 2) * 4), 6)
    }
    if (v < -1 && v > -12 && u > 1 && u < 47) h = Math.min(h, 39.92)
    if (v < 0 && v > -103 && u < 3 && u > -16) {
      const low = Math.min(34.79, 35.1 + 0.064 * (v + 95))
      // The forecourt continues past the head of the first flight.
      // The lower pedestrian strip widens at the return to the lift.
      const reveal = Math.min(1, Math.max(0, (-v - 49) / 8))
      h = taper(h, low, Math.min(-v, 3 - u, u + 2.71 + 13.29 * reveal, v + 103), 2.36)
    }
  }
  if (x > 200 && x < 233 && z > -241 && z < -201) {
    const u = (x - 220.965) * 0.98862 + (z + 218.16) * 0.15043
    const v = (z + 218.16) * 0.98862 - (x - 220.965) * 0.15043
    h = taper(h, 36.11, Math.min(u + 14, 10 - u, 17 - Math.abs(v)), 6)
  }
  if ((x < 81 && x > -584 && z > -459 && z < 370) || (x > 133 && x < 289 && z < -607 && z > -719))
    h = trackLevel(x, z, h)
  if (x < -460 && x > -865 && z > -415 && z < -222) h = peyrouGrade(x, z, h)
  if (x < -553 && x > -615 && z > -282 && z < -178) {
    const s = -(x + 551.52) * 0.99568 - (z + 308.91) * 0.09287,
      v = -(x + 551.52) * 0.09287 + (z + 308.91) * 0.99568
    const low = 43.864 - 0.009 * (v - 40) - 0.024 * Math.max(0, v - 77)
    const high = 51.445 - 0.073 * (v - 14)
    const target = taper(low, high, s - 23.62, 6.1)
    const railEdge = 16 - 0.171 * (v - 45)
    if (s > railEdge - 2)
      h = taper(h, Math.min(h, target), Math.min(s - railEdge + 2, 34 - s, v - 35, 121 - v), 4)
  }
  if (z > 0 && x > -300 && x < 480) h = saintRochLevel(x, z, magueloneLevel(x, z, h))
  if (x > 41 && x < 310 && z > -667 && z < -294) h = corumGrade(x, z, h)
  if (x > 253 && x < 425 && z > -815 && z < -549) h = viaductGrade(x, z, h)
  h = ballonLevel(x, z, mistralLevel(x, z, joffreLevel(x, z, townLevel(x, z, h))))
  return vaubanLevel(x, z, antigoneLevel(x, z, h))
}
