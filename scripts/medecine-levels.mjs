import { pierUV } from './terrace-levels.mjs'

const smooth = (t) => (t < 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t))
export const high = (u) => 36.071 - u * 0.024 + 0.192 * smooth((-u - 31) / 22)
export function schoolLevel(x, z, h) {
  if (x < -540 || x > -373 || z < -612 || z > -470) return h
  const [u, v] = pierUV(x, z)
  const blend = (y, s) => h + (y - h) * smooth(s)
  // Lowered garden, drawn independently of the upper pavement in medecine.mjs.
  if (u >= -96 && u < -25 && v > -14 && v < 16) {
    const terrace = 32.67 - 0.011 * (u + 27) + 0.044 * v
    const weight = Math.min((u + 96) / 8, (-25 - u) / 5, (v + 14) / 5, (16 - v) / 5)
    return blend(terrace + (high(u) - 0.046 - terrace) * smooth((v - 3.8) / 5), weight)
  }
  if (x > -479 && x < -432 && z > -557 && z < -516)
    return blend(31.654 - 0.003 * (x + 452), Math.min(x + 479, -432 - x, z + 557, -516 - z) / 9)
  // Preserve the existing fourteen treads cut into the Saint-Pierre landing.
  if (u >= -25 && u < 29 && v < 0 && v > -24)
    return blend(32.71 - 0.006 * u + 0.061 * v, Math.min(-v / 3, (u + 25) / 4, (29 - u) / 8, (v + 24) / 6))
  return h
}
