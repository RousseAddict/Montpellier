import assert from 'node:assert/strict'
import { ledru, poitevine, pagezy } from '../scripts/ledru-rollin.mjs'
import { g } from '../scripts/mesh.mjs'
import { west, nearest } from '../scripts/boulevard-levels.mjs'

export function checkWest(mesh, start, groups, rows) {
  const model = new Map(rows.map((r) => [r[0], r]))
  const fronts = { ...ledru, ...poitevine, ...pagezy }
  assert.equal(Object.keys(fronts).length, 44)
  assert.ok(+model.get('B137284')[15] > 900, 'Lunas belvedere')
  for (const [id, walls] of Object.entries(fronts)) {
    assert.equal(new Set(walls.map(([i]) => i)).size, walls.length, id + ' duplicate wall')
    assert.ok(+model.get(id)[15] >= 300, id + ' missing mesh')
  }
  for (const [id, n] of [
    ['B142951', 18000],
    ['B137085', 25000],
    ['B137044', 30000],
    ['B136581', 8000],
    ['B137059', 12000],
    ['B107502', 24000],
    ['B105450', 22000],
    ['B107382', 21000],
  ]) {
    const r = model.get(id)
    assert.ok(+r[15] >= n && Math.abs(+r[23]) < 0.4 && +r[24] < 2, id + ' detail or height')
  }
  // Test the actual ground grid used by the viewer through the narrow lane.
  let previous
  for (let s = 12; s <= 118; s += 2) {
    const y = g(-549 + s * 0.84975, -160 - s * 0.5272)
    if (previous !== undefined) assert.ok(Math.abs(y - previous) < 0.42, 'Poitevine at ' + s)
    previous = y
  }
  // The old full-width tram sidewalk ran across the road at both junctions.
  // The track bed must remain in place after the outer strips are removed.
  const junctions = [
    [-156.36, 233.23],
    [17.9, 326.07],
  ]
  const rail = [0, 0]
  const floors = new Set()
  let offset = start
  for (const [ox, oz, , count, n] of groups) {
    const first = offset
    offset += 14 * n + count * (n < 65536 ? 2 : 4)
    if (ox < -320 || ox > 195 || oz < 60 || oz > 570) continue
    for (let k = first; k < first + 14 * n; k += 14) {
      const m = mesh[k + 13]
      if (m !== 87 && m !== 183) continue
      const x = ox + mesh.readInt16LE(k) / 100,
        z = oz + mesh.readInt16LE(k + 4) / 100
      if (m === 183) {
        const y = mesh.readInt16LE(k + 2) / 100
        if (x > 37.9 && x < 42.8 && z > 420.7 && z < 425.4 && y > 30 && y < 49)
          floors.add([33.2, 36.4, 39.55, 43.15, 45.9, 49].findIndex((h) => y < h))
        continue
      }
      for (const [i, [a, b]] of junctions.entries()) {
        if (Math.hypot(x - a, z - b) > 7.65) continue
        const distance = nearest(west.path, x, z).d
        if (distance < 3.5) rail[i]++
        if (Math.abs((x - a) * 0.88 + (z - b) * 0.47) < 3.55)
          assert.ok(distance < 4.05, 'Tram pavement obstructs crossing ' + i)
      }
    }
  }
  assert.ok(
    rail.every((n) => n > 10),
    'Both crossing tracks',
  )
  assert.equal(floors.size, 6, 'Jules Ferry bow and setbacks')
}
