import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { g } from '../scripts/mesh.mjs'
import { lanes } from '../scripts/campan-levels.mjs'
import { streets } from '../scripts/pertuisanes-levels.mjs'
import { section } from '../scripts/ballon-levels.mjs'
import { lowerStreet } from '../src/pertuisanes.js'

// Three.js PlaneGeometry splits each 2 m cell on its NE–SW diagonal.
function terrain(x, z) {
  const a = 2 * Math.floor(x / 2),
    b = 2 * Math.floor(z / 2)
  const u = (x - a) / 2,
    v = (z - b) / 2
  const at = (dx, dz) => lowerStreet(a + dx, b + dz, g(a + dx, b + dz))
  return u + v <= 1
    ? at(0, 0) * (1 - u - v) + at(2, 0) * u + at(0, 2) * v
    : at(2, 2) * (u + v - 1) + at(0, 2) * (1 - u) + at(2, 0) * (1 - v)
}

function checkRoads(streets) {
  let samples = 0
  for (let [id, path] of Object.entries(streets)) {
    for (let i = 1; i < path.length; i++) {
      const a = path[i - 1],
        b = path[i]
      const offsets = Array.from({ length: 9 }, (_, i) => ((i - 4) * a[3]) / 4)
      if (path.left) offsets.push(-a[3] - path.left, a[3] + path.right)
      for (let d of offsets) {
        const p = section(a, d),
          q = section(b, d)
        for (let t of [0, 0.25, 0.5, 0.75, 1]) {
          const [x, y, z] = p.map((n, j) => n + t * (q[j] - n))
          const kerb = Math.abs(d) > a[3] + 0.001 ? 0.115 : 0
          assert.ok(terrain(x, z) < y + kerb, id + ' terrain above road or sidewalk at ' + [x, z])
          samples++
        }
      }
    }
  }
  assert.ok(samples > 30000)

  return samples
}

export function checkPertuisanes(mesh, start, groups) {
  const samples = checkRoads(streets)
  const west = checkRoads(lanes)
  // Compare packed XYZ in centimetres, independently
  // of draw order or the vertex indices assigned to the surrounding blocks.
  const station = { rail: [], bed: [], steel: [] }
  const rail = [],
    bed = [],
    steel = []
  let j = start
  for (let [x, z, , count, n] of groups) {
    for (let i = 0; i < n; i++, j += 14) {
      if (x < 120 || x > 720 || z < -120 || z > 360) continue
      const X = x * 100 + mesh.readInt16LE(j),
        Z = z * 100 + mesh.readInt16LE(j + 4)
      if (X < 19000 || X > 61000 || Z < 0 || Z > 27600) continue
      const colour = mesh.readUIntBE(j + 10, 3)
      const target =
        mesh[j + 13] === 36 ? bed : colour === 0xb5bbbc ? rail : colour === 0x474c50 ? steel : null
      if (!target) continue
      const point = [X, mesh.readInt16LE(j + 2), Z].join(',')
      if (X >= 31500 && Z <= 17000) target.push(point)
      if (X <= 37500) station[target === rail ? 'rail' : target === bed ? 'bed' : 'steel'].push(point)
    }
    j += count * (n < 65536 ? 2 : 4)
  }
  const digest = (vertices) => createHash('sha256').update(vertices.sort().join(';')).digest('hex')
  // Version 31, Du Guesclin station and the bend to the Polygone.
  assert.equal(digest(station.rail), '3913bcfc6dfa7a9896dcb1e8e656fa63e448cfabc755ea6c93624d08797c2e28')
  assert.equal(digest(station.bed), '2b9087218c7c1b1f8ee8a120a44d7ff41caff5753c1edf3636d5075c1bbe4ca7')
  assert.equal(digest(station.steel), '97d76537f842876035a978f536d4116be1d7bca01e183d021c7bce1f4a1b8d6c')
  console.log(
    'Du Guesclin',
    west,
    'road samples,',
    Object.values(station).flat().length,
    'unchanged tram vertices',
  )
  // Version 30, east of the station.
  assert.equal(digest(rail), '383e589199d6c107e51c7e82a53416926ceee100eaf12af237f620d0395d5775', 'rail heads')
  assert.equal(digest(bed), 'b27a839255bec74e2ea834e837576c94dbc8667246dd6175d36d00d511a339e1', 'track bed')
  assert.equal(
    digest(steel),
    '193b536f480755ab370347426c698bb31c7db5ea3d69858d0f590173c7906e68',
    'rails and overhead lines',
  )
  console.log(
    'Pertuisanes',
    samples,
    'road samples,',
    rail.length + bed.length + steel.length,
    'unchanged tram vertices',
  )
}
