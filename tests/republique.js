import assert from 'node:assert/strict'
import { routes } from '../scripts/republique.mjs'

export function checkRepublique(mesh, start, groups, rows) {
  const buildings = new Map(rows.map((r) => [r[0], r]))
  assert.equal(Object.keys(routes).length, 56)
  for (const [id, fronts] of Object.entries(routes)) {
    const ids = new Set(fronts.map(([i]) => i))
    assert.equal(ids.size, fronts.length, id + ' repeated elevation')
    assert.ok(+buildings.get(id)[15] >= 1500, id + ' missing relief')
  }
  for (const [id, minFaces, maxP90] of [
    ['B107370', 47000, 1.6],
    ['B107513', 17000, 2.4],
    ['B105500', 20000, 0.32],
    ['B107452', 8700, 0.3],
    ['B116377', 24000, 0.91],
    ['B116116', 14000, 1.06],
  ]) {
    const r = buildings.get(id)
    assert.ok(+r[15] >= minFaces && Math.abs(+r[23]) < 0.27 && +r[24] < maxP90, id + ' roof or facade')
  }

  // Check all three bearings on both storeys of the rotunda and the three
  // dormers above. A generic rectangular frontage leaves the bend blind.
  const glass = [new Set(), new Set(), new Set()]
  const finishes = new Set()
  let offset = start
  for (const [ox, oz, , count, n] of groups) {
    const base = offset
    offset += n * 14 + count * (n < 65536 ? 2 : 4)
    for (let i = base; i < base + n * 14; i += 14) {
      const m = mesh[i + 13]
      if (![183, 194, 195, 196, 208].includes(m)) continue
      const x = ox + mesh.readInt16LE(i) / 100
      const z = oz + mesh.readInt16LE(i + 4) / 100
      if (x < -266 && x > -505 && z < 190 && z > -21 && m !== 183) finishes.add(m)
      if (m !== 183) continue
      const h = mesh.readInt16LE(i + 2) / 100,
        radius = Math.hypot(x - 5.53, z - 336.94)
      if (radius < 3.98 || radius > 4.69 || h < 31.4) continue
      const theta = Math.atan2(z - 336.94, x - 5.53)
      if (theta < -1.14 || theta > 0.78) continue
      glass[h < 36.3 ? 0 : h < 42.27 ? 1 : 2].add(theta < -0.53 ? -1 : theta > 0.16 ? 1 : 0)
    }
  }
  assert.equal(finishes.size, 4, 'missing masonry, render or shutters on Jeu de Paume')
  assert.deepEqual(
    glass.map((s) => s.size),
    [3, 3, 3],
    'Pagezy curved glazing',
  )
}
