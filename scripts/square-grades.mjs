import { terraceLevel } from './terrace-levels.mjs'
import { sites, margin } from '../src/square-sites.js'
const smooth = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x))
const mix = (a, b, t) => a + (b - a) * t
// Use a robust local average of the already surveyed slope. Isolated LiDAR
// returns at basement windows and removed ramps used to pinch the footways.
export function gradeSquares(grid) {
  const source = Buffer.from(grid)
  const offset = (x, z) => (z + 900) * 3001 + x + 900
  const height = (x, z) => source.readUInt16LE(offset(x, z)) / 100
  for (const q of sites) {
    if (!q.mode) continue
    const span = Math.ceil(Math.hypot(q.w, q.d) / 2) * 2 + 8
    for (let x = 2 * Math.round(q.x / 2) - span; x <= q.x + span; x += 2)
      for (let z = 2 * Math.round(q.z / 2) - span; z <= q.z + span; z += 2) {
        const edge = margin(q, x, z)
        if (edge < -6) continue
        const sample = []
        for (let j = -4; j <= 4; j += 2) for (let i = -4; i <= 4; i += 2) sample.push(height(x + i, z + j))
        sample.sort((a, b) => a - b)
        const median = sample[12],
          y = height(x, z)
        const mean = sample.slice(5, 20).reduce((s, v) => s + v, 0) / 15
        let target = mix(y, mean, Math.abs(y - median) > 0.36 ? 1 : 0.72)
        if (q.mode === 4) {
          // The continuous fall is towards rue de la Loge and the post office.
          // Interpolate to the surviving gate and to the Foch and Loge thresholds.
          const fx = x + 210,
            fz = z + 272
          const base = 47.23 - 0.012 * fx - 0.015 * fz - 0.00055 * Math.max(0, fx) ** 2
          target = mix(target, base, smooth((edge + 5) / 9))
        }
        if (q.mode === 3 && q === sites[1]) {
          target = mix(target, 47.18 - 0.005 * (x + 144) - 0.006 * (z + 344), smooth((edge + 1) / 10))
        }
        grid.writeUInt16LE(Math.round(100 * mix(y, target, smooth((edge + 6) / 8))), offset(x, z))
      }
  }

  for (let x = -440; x <= -332; x += 2)
    for (let z = -508; z <= -394; z += 2) {
      const at = offset(x, z)
      grid.writeUInt16LE(Math.round(100 * terraceLevel(x, z, grid.readUInt16LE(at) / 100)), at)
    }
}
