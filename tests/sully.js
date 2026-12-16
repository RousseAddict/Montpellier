import assert from 'node:assert/strict'
import { courtUV, garden, belvedere } from '../scripts/corum-levels.mjs'
import { views } from '../src/views.js'
import { closeups } from '../src/closeups.js'

export function checkSully(mesh, start, groups, rows) {
  // This lot includes the long retaining wall. Its LiDAR comparison and
  // three isolated views must be regenerated with the hotel.
  const r = rows.find((row) => row[0] === 'B140386')
  assert.ok(+r[15] > 10000 && r.slice(16, 19).every((v) => +v > 0))
  assert.ok(+r[21] > 1700 && Math.abs(+r[23]) < 0.4)
  const landing = garden(-77.81)
  const levels = new Map()
  let brick = 0,
    slate = 0,
    highest = 0,
    offset = start
  for (const [ox, oz, lod, count, n] of groups) {
    const base = offset
    offset += 14 * n + count * (n < 65536 ? 2 : 4)
    if (ox !== 120 || (oz !== -600 && oz !== -480) || lod) continue
    for (let k = base; k < base + 14 * n; k += 14) {
      const mat = mesh[k + 13]
      if (mat !== 87 && mat !== 172) continue
      const x = ox + mesh.readInt16LE(k) / 100,
        z = oz + mesh.readInt16LE(k + 4) / 100,
        y = mesh.readInt16LE(k + 2) / 100
      if (mat === 172) {
        if (mesh[k + 12] > mesh[k + 10]) {
          highest = Math.max(y, highest)
          slate++
        } else brick++
        continue
      }
      const [u, v] = courtUV(x, z)
      if (u < -56.72 || u > -45.38 || y < 39 || y > 40.6 || Math.abs(Math.abs(v + 77.81) - 2.05) > 0.015)
        continue
      if (!levels.has(y)) levels.set(y, new Set())
      levels.get(y).add(Math.round(u * 100))
    }
  }
  assert.ok(brick > 32 && slate > 20 && Math.abs(highest - 54.95) < 0.02, 'Brick front or mansard missing')
  const treads = [...levels].sort(([a], [b]) => b - a)
  assert.equal(treads.length, 9)
  let last = -5670
  for (const [i, [y, ends]] of treads.entries()) {
    assert.ok(Math.abs(y - (landing + ((belvedere - landing) * i) / 8)) < 0.006)
    assert.ok(Math.abs(Math.min(...ends) - last) <= 1, 'Gap across footbridge')
    last = Math.max(...ends)
  }
  assert.ok(Math.abs(last + 4540) <= 1)
  const site = views.find((v) => v.id === 'sully')
  assert.ok(site.alias.includes('Nelson Mandela') && Math.abs(site.cam[1] + 548) < 10)
  assert.ok(closeups.some(([id, parent]) => id === 'maison-mandela' && parent === site.id))
}
