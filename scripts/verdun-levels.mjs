import { streets } from '../src/verdun-plan.js'
const smooth = (t) => (t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t))
// Average the profiles only near the common endpoints. A hard choice between
// two crossfalls produces diagonal creases where narrow streets meet.
export function verdunLevel(x, z, ground) {
  let y = 0,
    weights = 0,
    coverage = 0
  for (const q of streets) {
    const u = x - q.a,
      v = z - q.b,
      s = u * q.c + v * q.s,
      t = Math.max(0, Math.min(q.l, s))
    const d = Math.hypot(s - t, u * q.s - v * q.c)
    if (d > q.halfWidth + 3.3) continue
    const w = smooth((q.halfWidth + 3.3 - d) / 4.1)
    const weight = w / (2 + d * d)
    const crown = q.asphalt
      ? 0.03 - 0.012 * Math.min(3.1, d) + 0.064 * smooth((d - 2.4) / 0.99)
      : 0.012 * Math.min(d, 3.22)
    y += weight * (q.y + ((q.h - q.y) * t) / q.l + crown)
    coverage = Math.max(coverage, w)
    weights += weight
  }
  if (!weights) return ground
  return ground + coverage * (y / weights - ground) * smooth((z + 62) / 10) * smooth((266 - z) / 12)
}
