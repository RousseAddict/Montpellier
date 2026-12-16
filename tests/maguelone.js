import assert from 'node:assert/strict'
import { g } from '../scripts/mesh.mjs'
import { magueloneRail } from '../scripts/maguelone-grade.mjs'

export function checkMaguelone(mesh, start, groups, transit) {
  // Grade changes through both branches of the junction, including the
  // elevated line to Du Guesclin. Sample each rail as well as the centre.
  const levels = (x, z) => magueloneRail(x, z, g(x, z))
  const lines = new Set()
  let links = 0
  for (const { n, path } of transit.routes) {
    for (let j = 1; j < path.length; j++) {
      const [a, b] = path[j - 1],
        [x, z] = path[j]
      if (!((x >= -90 && x <= 492 && z >= 31 && z < 568) || (x > 330 && x < 410 && z > 0 && z < 31)))
        continue
      const length = Math.hypot(x - a, z - b)
      if (length < 0.01) continue
      lines.add(n)
      links++
      const grade = Math.abs(levels(a, b) - levels(x, z)) / length
      assert.ok(grade < 0.099, 'Abrupt tram grade at ' + [x, z, grade])
      for (let d of [-0.718, 0.718]) {
        const ground = g(x - (d * (z - b)) / length, z + (d * (x - a)) / length)
        assert.ok(ground < levels(x, z) + 0.1, 'Buried tram rail at ' + [x, z])
      }
    }
  }
  assert.ok(links >= 1600 && [1, 2, 3, 4].every((i) => lines.has(i)), 'Incomplete Saint-Roch junction')
  let offset = start,
    basin = 0,
    crest = 0,
    screen = 0,
    viaduct = 0
  const windows = new Set()
  for (let [x, z, , count, n] of groups) {
    const base = offset
    offset += 14 * n + count * (n < 65536 ? 2 : 4)
    if (x < -120 || x > 480 || z < 0 || z > 600) continue
    for (let i = 0; i < n; i++) {
      const k = base + 14 * i
      const m = mesh[k + 13],
        c = mesh.readUIntBE(k + 10, 3)
      if (m !== 7 && m !== 35 && m !== 36 && c !== 0x26313c && c !== 0xd79571) continue
      const u = x + mesh.readInt16LE(k) / 100,
        y = mesh.readInt16LE(k + 2) / 100,
        v = z + mesh.readInt16LE(k + 4) / 100
      if (m === 7 && Math.abs(Math.hypot(u - 57.04, v - 313.7) - 10.44) < 0.012) {
        assert.ok(y > 26.63 && y < 26.66 && y > g(u, v), 'Water level in the Jardin Planchon')
        basin++
      }
      if (m === 35 && u < 28 && v > 410 && v < 482 && y > 32) screen++
      if (m === 36 && u > 316 && u < 342 && v > 96 && v < 158) {
        assert.ok(Math.abs(y - 33.79) < 0.021, 'Du Guesclin platform level')
        viaduct++
      }
      if (c === 0xd79571 && y > 52.9 && Math.hypot(u - 115.11, v - 274.1) < 0.1) crest++
      if (
        c === 0x26313c &&
        y > 36 &&
        y < 41 &&
        Math.abs(0.96251 * (u - 99.46) - 0.27126 * (v - 278.43)) < 0.11
      ) {
        const span = 0.27126 * (u - 99.46) + 0.96251 * (v - 278.43)
        if (Math.abs(span) < 5.24) windows.add(Math.round(span / 4.52))
      }
    }
  }
  assert.ok(basin >= 84, 'Circular coping and water')
  assert.ok(crest > 0 && windows.size === 3, 'Temple crest and three arched window groups')
  assert.ok(screen > 600, 'Belaroïa metal screens')
  assert.ok(viaduct > 50, 'Du Guesclin viaduct')
}
