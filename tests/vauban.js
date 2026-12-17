import assert from 'node:assert/strict'
import { roads, boulevard, spirale, montmorency, frontage, edge, circle } from '../scripts/vauban-levels.mjs'
import { checkRoads } from './ballon.js'

function samples(probe) {
  // Follow the cross sections into both turns, including the first
  // narrow section connecting the two sides of the Joffre deck.
  for (const path of roads) {
    for (let i = 1; i < path.length; i++) {
      const a = path[i - 1],
        b = path[i]
      assert.ok(Math.abs(a[2] - b[2]) < 0.1 * Math.hypot(a[0] - b[0], a[1] - b[1]))
      for (let d = -9; d <= 9; d++) {
        const junction =
          (i === 1 && (path === spirale || path === montmorency || path === frontage)) ||
          (path === frontage && i === path.length - 1)
        if (junction && Math.abs(d) > 3) continue
        const f = (p) => edge(p, Math.sign(d) || 1, -p[d < 0 ? 3 : 4] * (1 - Math.abs(d) / 10))
        const A = f(a),
          B = f(b)
        for (let k = 0; k < 4; k++) probe(...A.map((v, j) => v + ((B[j] - v) * (k + 0.5)) / 4))
      }
    }
  }
  for (let i = 0; i < 360; i++)
    for (let j = 0; j < 8; j++) probe(...circle(((i + 0.5) * Math.PI) / 180, 8.61 + j * 0.43))
  assert.deepEqual(
    edge(boulevard[0], -1).map((x) => +x.toFixed(2)),
    [433.91, 32.1, -215.93],
  )
  for (let [x, y, z] of [
    [466.4, 30.6, -204.1],
    [476.9, 30.3, -193.6],
    [518.5, 29.34, -151.1],
    [517.6, 24.82, -162],
    [529.2, 26.98, -95.5],
    [541.7, 26.46, -78.3],
    [647.4, 23.1, -114.4],
    [719.9, 20.18, -108.1],
    [853.1, 18.6, -96.6],
    [790.5, 19.61, -114.7],
    [827.3, 19.6, -233.4],
    [679.2, 25.13, -221.9],
  ])
    probe(x, y, z)
}
export function checkVauban(mesh, start, groups) {
  checkRoads(mesh, start, groups, [360, 960, -360, 0], [0x505256], samples)
}
