import { hugo, shift, deck } from '../src/opera-plan.js'
const blend = (h, y, d) => {
  const t = Math.max(0, Math.min(1, d))
  return h + (y - h) * t * t * (3 - 2 * t)
}
export function operaLevel(x, z, h) {
  if (x > -237 && x < -224 && z > -377 && z < -346) {
    const y = 46.6 + 0.064 * (z + 362)
    return blend(h, y, Math.min(x + 237, -224 - x, z + 377, -346 - z) / 4)
  }
  if (x > -198 && x < -167 && z > -366 && z < -341) {
    const y = 47.336 - 0.016 * (x + 168)
    return blend(h, y, Math.min(x + 198, -167 - x, z + 366, -341 - z) / 4)
  }
  if (x < -126 || x > 7 || z < 10 || z > 197) return h
  const [u, v] = hugo(x, z)
  if (v > -11 && v < 72 && Math.abs(u) < 11) {
    h = blend(h, deck(v), Math.min((10 - Math.abs(u - shift(v))) / 4, (v + 11) / 6, (72 - v) / 8))
  }
  const a = x + 12.76,
    b = z - 23.4,
    l = 0.760895 * a + 0.649877 * b,
    r = 0.760895 * b - 0.649877 * a
  if (Math.abs(l) < 34 && r > 8 && r < 105) {
    // Longitudinal falls of the flanks meet the crossfall of the forecourt.
    const y = 31.096 - 0.0394 * (r - 76) - l * (0.0115 + 0.000147 * (76 - r))
    h = blend(
      h,
      y,
      Math.min((34 - Math.abs(l)) / 6, (r - 8) / 14, (105 - r) / 12, (r + Math.abs(l) * 2.2 - 26) / 34),
    )
  }
  return h
}
