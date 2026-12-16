import assert from 'node:assert/strict'
import { g } from '../scripts/mesh.mjs'
import { southernFronts } from '../scripts/verdun-fronts.mjs'
import { roofInfill } from '../scripts/verdun-roofs.mjs'
import { streets, verdunNames } from '../src/verdun-plan.js'
import { lettering } from '../src/lettering.js'

// The survey has five dormers per pitch facing the tracks, three facing
// Baudin, and a single mass replaced by two windows on the curved corner.
// Check both sill and head in the final mesh, independently of triangle count.
function checkAmans(mesh, start, groups) {
  const axes = [
    [126.16, -57.04],
    [129.13, -58.74],
    [132.77, -60.75],
    [136.34, -62.78],
    [139.3, -64.45],
    [142.39, -66.21],
    [144.56, -67.46],
    [147.39, -69.1],
    [150.3, -70.77],
    [152.45, -72.01],
    [123.67, -54.59],
    [123.79, -52.54],
    [128.91, -49.7],
    [134.19, -47.82],
    [139.43, -45.94],
  ]
  const heights = axes.map(() => [])
  let offset = start,
    slate = 0,
    highest = 0
  for (const [ox, oz, , count, n] of groups) {
    const base = offset
    offset += n * 14 + count * (n < 65536 ? 2 : 4)
    if (ox < 0 || ox > 360 || oz < -240 || oz > 120) continue
    for (let i = base; i < base + n * 14; i += 14) {
      const x = ox + mesh.readInt16LE(i) / 100,
        z = oz + mesh.readInt16LE(i + 4) / 100
      const y = mesh.readInt16LE(i + 2) / 100,
        mat = mesh[i + 13]
      // A moulding at no. 8 once extended nearly 40 m beyond the roof.
      if (x >= 173.85 && x <= 180.56 && Math.abs(z + 83.18 + 0.584 * (x - 173.91)) < 1.1)
        highest = Math.max(highest, y)
      if (mat === 206 && x > 123 && x < 156 && z > -74 && z < -44 && y > 47.5) slate++
      if (mat !== 170 || y < 48) continue
      const j = axes.findIndex(([u, v]) => Math.hypot(u - x, v - z) < 0.79)
      if (j >= 0) heights[j].push(y)
    }
  }
  assert.ok(highest > 44.85 && highest < 46, 'Unexpected vertical projection on the façade of no. 8')
  assert.ok(slate >= 15, 'Missing slate under the dormers')
  for (const [i, h] of heights.entries()) {
    assert.ok(h.length >= 4 && Math.max(...h) - Math.min(...h) > 1.55, 'Missing glazed opening at ' + axes[i])
  }
}

export function checkVerdun(mesh, start, groups, kept) {
  checkAmans(mesh, start, groups)
  const rows = new Map(kept.map((r) => [r[0], r]))
  assert.equal(southernFronts.size, 62)
  const blocks = new Set([...southernFronts.keys(), ...roofInfill])
  assert.equal(blocks.size, 88)
  for (const id of blocks) {
    const row = rows.get(id)
    assert.ok(row, id + ' missing from survey')
    if (southernFronts.has(id)) {
      assert.equal(row[19], '', id + ' survey flag')
      assert.ok(+row[15] >= 1100 && Math.abs(+row[23]) <= 0.45, id + ' missing frontage or roof mismatch')
    }
  }
  // Read the exported terrain along each axis and both sides of the paving.
  for (const { a, b, l, c, s, key } of streets) {
    for (const v of [-2, 0, 2]) {
      const height = (t) => g(a + c * t - s * v, b + s * t + c * v)
      let last = height(0)
      for (let i = 1; i <= Math.ceil(l); i++) {
        const y = height(Math.min(i, l))
        const limit = key === 'verdun' && b > 250 ? 0.16 : 0.1
        assert.ok(Math.abs(y - last) < limit, key + ' abrupt level change near ' + [a, b, i, v])
        last = y
      }
    }
  }
  assert.equal(verdunNames.length, 36)
  for (let j = 0; j < verdunNames.length; j++) {
    const [x, y, w, h] = lettering(122 + j)
    assert.ok(x + w <= 2048 && y + h <= 2048, verdunNames[j] + ' outside lettering atlas')
  }

  // Inspect the actual packed vertices. A fallback to orthophoto material 1
  // would put street shadows back onto individual roof planes.
  // Check the actual zinc mesh at every break in the gutter line. A
  // separate ornamental strip must not disguise a gap below the dormers.
  const bankRim = new Set([
    '11358,-2371',
    '9952,-4240',
    '10817,-4785',
    '10941,-4850',
    '11074,-4875',
    '11193,-4860',
    '13635,-3974',
  ])
  let offset = start,
    vanneau = 0,
    verdun = 0,
    zinc = 0,
    rooflight = 0,
    terrace = 0
  for (const [ox, oz, , count, n] of groups) {
    const base = offset
    offset += n * 14 + count * (n < 65536 ? 2 : 4)
    if (ox < -300 || ox > 500 || oz < -350 || oz > 600) continue
    for (let i = base; i < base + n * 14; i += 14) {
      const mat = mesh[i + 13]
      if (mat !== 1 && mat !== 247 && mat !== 249 && mat !== 183 && mat !== 251) continue
      if (mesh.readInt16LE(i + 2) < 3800) continue
      const x = ox + mesh.readInt16LE(i) / 100,
        z = oz + mesh.readInt16LE(i + 4) / 100
      if (mat === 247 && mesh.readInt16LE(i + 2) === 5445)
        bankRim.delete([Math.round(100 * x), Math.round(100 * z)].join(','))
      if (x > 77 && x < 180 && Math.abs(z - 40.29 + (x - 77.34) * 0.634) < 10) {
        if (mat === 249) vanneau++
      } else if (z > 20 && z < 135 && Math.abs(x - 66.92 - (z - 20.6) * 0.534) < 10) {
        if (mat === 249) verdun++
      } else if (x > 98 && x < 132 && z > -50 && z < -24) {
        if (mat === 247) zinc++
        // The rooflight and the upper terrace used to share the zinc material.
        if (mesh.readInt16LE(i + 2) >= 5800) {
          if (mat === 183) rooflight++
          if (mat === 251) terrace++
        }
      } else continue
      assert.notEqual(mat, 1, 'Shadowed roof at ' + [x, z])
    }
  }
  assert.deepEqual([...bankRim], [], 'Zinc stops before the Banque Populaire cornice')
  assert.ok(vanneau >= 80 && verdun >= 80, 'Missing clay tiles')
  assert.ok(zinc >= 70 && rooflight >= 18 && terrace >= 50, 'Missing bank mansard, skylight or upper terrace')
}
