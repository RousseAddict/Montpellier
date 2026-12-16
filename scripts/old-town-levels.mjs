import { sv, chaussée } from './peyrou-levels.mjs'
const smooth = (t) => (t < 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t))
function mix(a, b, t) {
  return a + smooth(t) * (b - a)
}
// Work in the same chainage as the stone bridge under the Porte du Peyrou.
// Ease from the surface beneath the last mesh panel onto the terrain.
export function fochLevel(x, z, h) {
  const [s, v] = sv(x, z),
    l = -s
  if (l < 71 || l > 311 || Math.abs(v) > 10) return h
  const centre = chaussée(-72) - 0.01142 * (l - 72)
  const crown =
    0.055 - 0.014 * Math.min(Math.abs(v + 0.412), 3.172) + 0.079 * smooth((Math.abs(v + 0.412) - 3.04) / 0.61)
  return mix(h, centre + crown, Math.min((l - 71) / 5, (311 - l) / 17, (10 - Math.abs(v)) / 4))
}
export function courtyardLevel(x, z, h) {
  if (x > -168 && x < -122 && z > 165 && z < 221) {
    const u = 0.83205 * (x + 144) + 0.5547 * (z - 193)
    return mix(
      h,
      28.352 - 0.0301 * (z - 193) - 0.0062 * (x + 144),
      Math.min((z - 165) / 10, (221 - z) / 6, (x + 168) / 6, (-122 - x) / 5, (14 - Math.abs(u)) / 6),
    )
  }
  if (x < -501 || x > -398 || z < -481 || z > -404) return h
  // The hotel gardens rise from the street to the restaurant terraces.
  const v = z + 450,
    u = x + 451
  const line = v - 0.302 * u
  const d = Math.min((x + 501) / 13, (-398 - x) / 11, (line + 17) / 6, (27 - line) / 8, (v + 31) / 14)
  let height = 38.37 + 2.18 * smooth((line + 16) / 8) + 1.283 * smooth((line + 10) / 4) + 0.018 * v
  height += 1.807 * smooth((line + 3) / 8) + 1.543 * smooth((line - 7) / 6) + 1.572 * smooth((line - 16) / 10)
  const patio = (x + 474) * 0.769 + (z + 443) * 0.64,
    cross = -(x + 474) * 0.64 + (z + 443) * 0.769
  height = mix(
    height,
    45.587 + 0.012 * cross,
    Math.min((10.6 - Math.abs(patio)) / 3, (7.5 - Math.abs(cross)) / 3),
  )
  return mix(h, height, d)
}
