import assert from 'node:assert/strict'
import { g } from '../scripts/mesh.mjs'
import { xy } from '../scripts/peyrou-levels.mjs'
import { frontGroups } from '../scripts/ecusson-fronts.mjs'
import { courtyardTrees } from '../scripts/old-gardens.mjs'

export function checkBabote(mesh, start, groups) {
  let offset = start
  let arch = 0
  const gables = new Set(),
    median = new Set()
  const cos = Math.cos(0.235),
    sin = Math.sin(0.235)
  for (const [ox, oz, , count, n] of groups) {
    const base = offset
    offset += n * 14 + count * (n < 65536 ? 2 : 4)
    if (ox < -800 || ox > 170 || oz < -640 || oz > 550) continue
    for (let i = base; i < base + n * 14; i += 14) {
      const mat = mesh[i + 13]
      if (mat !== 244 && mesh.readUIntBE(i + 10, 3) !== 0xb09c7f) continue
      const x = ox + mesh.readInt16LE(i) / 100,
        z = oz + mesh.readInt16LE(i + 4) / 100,
        y = mesh.readInt16LE(i + 2) / 100
      if (mat === 244) {
        const u = (x + 146.23) * cos - (z - 210) * sin - 0.22
        const v = (x + 146.23) * sin + (z - 210) * cos
        if (Math.abs(v - 3.41) < 0.015 && y > 31 && y < 32.65) arch++
        if (y > 54 && Math.abs(u) > 5 && v < -3 && v > -10) gables.add(Math.sign(u))
        if (Math.abs(u) < 1.51 && Math.abs(v) < 3.95) assert.ok(y > 30.8, 'Masonry intrudes on the gate')
      } else if (x > -465 && x < -276 && Math.abs(z + 282 - 0.092 * (x + 252)) < 1) {
        const h = y - g(x, z)
        assert.ok(h > -0.112 && h < 0.157, 'Detached median on rue Foch')
        median.add(Math.round(x))
      }
    }
  }
  assert.ok(arch >= 20 && gables.size === 2, 'Incomplete arch or stair towers')
  assert.ok(median.size >= 120, 'Missing stone separator on rue Foch')
  // Sample the exported terrain through the transition to the square.
  for (const v of [-4, 0, 4]) {
    let prev = g(...xy(-77, v))
    for (let chain = 78; chain <= 292; chain++) {
      const y = g(...xy(-chain, v))
      assert.ok(Math.abs(y - prev) < 0.05, 'Step in rue Foch at metre ' + chain)
      prev = y
    }
  }
  assert.ok(Math.abs(g(-474, -443) - 45.59) < 0.03, 'Petit Jardin deck')
  assert.ok(Math.abs(g(-472, -470) - 38.48) < 0.03, 'Lower courtyard')
  assert.equal(courtyardTrees.filter(([, z]) => z < 0).length, 44)
  assert.equal(Object.keys(frontGroups.foch).length, 22)
  assert.equal(Object.keys(frontGroups.garden).length, 11)
  assert.equal(Object.keys(frontGroups.square).length, 12)
}

// Only roof residuals can be inferred from this survey. Check each street
// building separately so a missing frontage cannot hide in a city-wide sum.
export function checkFochRoofs(kept) {
  const buildings = new Map(kept.map((r) => [r[0], r]))
  for (const id of Object.keys(frontGroups.foch)) {
    const r = buildings.get(id)
    assert.ok(r && !r[19] && +r[22] === 0, id + ' missing interior roof samples or review flag')
    assert.ok(+r[15] >= 3200, id + ' missing detailed geometry on rue Foch')
    assert.ok(Math.abs(+r[23]) <= 0.25 && +r[24] < 3, id + ' roof outside rue Foch survey tolerance')
  }
}
