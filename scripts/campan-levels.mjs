// IGN BD TOPO, local metres and street elevations in NGF. Du Guesclin is
// at street level, distinct from both the tram and the Pont Juvénal cutting.
import { alignment, section } from './ballon-levels.mjs'
import { streets } from './pertuisanes-levels.mjs'
function path(w, left, right, ...points) {
  const result = alignment(points.map((p) => [...p, w, w]))
  result.left = left
  result.right = right
  return result
}
const junction = [269.2, 186.3, 25.7],
  campan = [309.9, 85.9, 26.2],
  baudin = [332.7, 25.2, 26.2]
const cross = [274.6, 71.5, 27.2],
  arch = [238.5, 57.7, 28.2],
  flau = [241, 151.4, 27.8],
  mareschal = [213.9, 114.3, 29.1],
  north = [263.2, 0.2, 27.8],
  corner = [299.5, 13.8, 26.8]
export const lanes = {
  guesclin: path(
    1.87,
    3.52,
    1.41,
    junction,
    [272, 181.6, 25.65],
    [276.2, 172.9, 26.1],
    [290, 137, 26.44],
    campan,
    baudin,
    [335.5, 19.9, 26.1],
    [337.7, 13.7, 26.2],
    [340.3, 4.5, 26.5],
    [343.8, -15.4, 26.7],
  ),
  campan: path(1.68, 2.49, 2.61, arch, cross, campan),
  boussairolles: path(1.87, 2.21, 2.38, [180.4, 68.9, 30.7], mareschal, flau, junction),
  juvenal: path(
    3.04,
    1.38,
    1.4,
    junction,
    [270.9, 191.8, 25.2],
    [272.9, 194.4, 24.9],
    [276.6, 196.9, 24.3],
    [283.4, 200, 23.4],
    [291.8, 203.6, 22.9],
    [309.9, 212.3, 23.3],
    [319.9, 216.9, 24.2],
    [328.6, 220.2, 25],
    [336.7, 222.7, 25.7],
    [345.1, 224.4, 26.3],
    [349.7, 224.4, 26.5],
    [354, 223.6, 26.6],
  ),
  ollivier: path(
    2.22,
    1.47,
    1.48,
    [229.5, 177.3, 27.5],
    [250.6, 187.2, 26.8],
    [256.8, 189.4, 26.6],
    [259.9, 189.6, 26.5],
    [263.1, 189.1, 26.3],
    junction,
  ),
  flaugergues: path(1.58, 1.68, 1.67, flau, cross, corner),
  baudin: path(1.76, 2.41, 2.38, [215.9, -17.1, 28.4], north, corner, baudin),
  cite: path(
    2.05,
    1.07,
    1.07,
    [335.8, 214.3, 26.5],
    [338.7, 207.8, 26.5],
    [349.3, 178.3, 26.6],
    streets.cite[0].slice(0, 3),
  ),
  service: path(
    1.89,
    1.22,
    1.14,
    [314.6, 205.5, 26.6],
    [325.1, 209.7, 26.5],
    [335.8, 214.3, 26.5],
    [344.1, 217, 26.5],
    [349.22, 218.46, 26.45],
    [352.9, 220.8, 26.6],
    [354, 223.6, 26.6],
  ),
  mareschal: path(1.76, 1.99, 2.19, [192.9, 160.6, 28.4], mareschal, [231.2, 74.4, 28.4], arch, north),
}
const all = Object.values(lanes).flat()
export function crossing(key, [x, , z], r) {
  return Object.entries(lanes).some(
    ([k, path]) =>
      k !== key && path.some(([a, b, , w]) => Math.abs(a - x) < r + w && Math.hypot(x - a, z - b) < w + r),
  )
}
const blend = (a, b, t) => a + (b - a) * Math.min(1, Math.max(0, t))
export function campanLevel(x, z, h) {
  let best = 12,
    base = h,
    ceiling = Infinity
  for (const [a, b, y, w] of all) {
    if (Math.abs(x - a) > 16 || Math.abs(z - b) > 16) continue
    const d = Math.hypot(x - a, z - b) - w
    // The terrain triangles can reach across the retaining wall to the
    // service road. Cut through the back of both sidewalks in that stretch.
    if (w === 3.04 && d < 3.98 && b > 193 && a < 335) ceiling = Math.min(ceiling, y - 0.079)
    if (d < 2.46) ceiling = Math.min(ceiling, y - 0.066 + Math.max(0, d - 1.24) * 0.08)
    if (a < 276.3 && a > 269 && b > 172 && b < 187 && d < 5.2)
      ceiling = Math.min(ceiling, y - 0.065 + Math.max(0, d - 3.12) * 0.079)
    if (d < best) {
      best = d
      base = y - 0.103
    }
  }
  if (best >= 12) return h
  // Keep the existing ramp beyond the south retaining wall.
  const limit = Math.min(x - 160, 372 - x, z + 32, 232 - z)
  return blend(h, Math.min(ceiling, blend(base, h, (best - 3.54) / 8.37)), limit / 4)
}
export function campanFootway(x, z) {
  if (x < 175 || x > 367 || z < -21 || z > 230) return
  let best = 4,
    near
  for (const p of all) {
    const d = Math.hypot(x - p[0], z - p[1])
    if (d < best && d < p[3] + 0.22) {
      near = p
      best = d
    }
  }
  if (!near) return
  const [, , , w, , dx, dz] = near
  const side = (z - near[1]) * dx > (x - near[0]) * dz ? 1 : -1
  for (let s of [side, -side]) {
    const foot = section(near, s * (w + 0.676), 0.174)
    if (!all.some(([a, b, , w]) => Math.hypot(foot[0] - a, foot[2] - b) < w + 0.26)) return foot
  }
}
