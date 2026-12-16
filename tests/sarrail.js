import assert from 'node:assert/strict'
import sharp from 'sharp'
import { views } from '../src/views.js'
import { closeups } from '../src/closeups.js'
import { tour } from '../src/tour.js'
import { museumPanels } from '../src/fabre.js'
import { sarrailPanels, sarrailReliefs, sarrailSubgrade } from '../src/sarrail.js'
import { joinZ, planeTree, ramp, upperLevel, rampLevel } from '../src/sarrail-ground.js'
import { g } from '../scripts/mesh.mjs'
import { marksHeight } from '../src/midi-atlas.js'

// Sample the exported elevation grid and the packed ramp independently.
// A LiDAR return at the bottom of the cut must not pull down the upper walk.
function checkGaumont(mesh, start, groups) {
  const [tx, tz] = planeTree
  for (let z = joinZ; z <= -90; z += 2) {
    for (let x = 70; x <= 96; x += 2) {
      const h = g(x, z)
      assert.ok(Math.abs(h - upperLevel(z)) <= 0.0051, 'Uneven plaza at ' + [x, z])
      assert.equal(sarrailSubgrade(x, z, h), h)
    }
  }
  for (let x = tx - 2; x <= tx + 2; x += 0.25)
    for (let z = tz - 2; z <= tz + 2; z += 0.25)
      assert.ok(Math.abs(g(x, z) - g(tx, tz)) <= 0.021, 'Step around the tree grille')
  for (let x = 76; x < 108; x += 2)
    for (let z = -134; z <= -96; z += 2)
      assert.ok(Math.abs(g(x, z) - g(x + 2, z)) <= 0.071, 'Crossfall towards the Milhau deck')

  let offset = start
  const rows = new Map(),
    seam = new Set()
  for (const [ox, oz, level, count, n] of groups) {
    const base = offset
    offset += n * 14 + count * (n < 65536 ? 2 : 4)
    if (level !== 0 || ox !== 120 || oz !== -120) continue
    for (let k = base; k < base + n * 14; k += 14) {
      const material = mesh[k + 13]
      if (material !== 86 && material !== 87) continue
      const x = ox + mesh.readInt16LE(k) / 100,
        y = mesh.readInt16LE(k + 2) / 100,
        z = oz + mesh.readInt16LE(k + 4) / 100
      const u = x + 0.155 * z
      if (z === joinZ && u > 55 && u < 73) {
        assert.ok(Math.abs(y - g(x, z)) < 0.001, 'Floating edge at the crossing')
        seam.add(Math.round(u * 10))
      }
      if (z <= joinZ || z > -104 || u < 59 || u > 73) continue
      assert.ok(
        material === 86 && z >= ramp.start && z <= ramp.end && u >= ramp.west - 0.01 && u <= ramp.east + 0.01,
        'Street protrudes through the footway',
      )
      if (Math.abs(u - ramp.west) < 0.01 || Math.abs(u - ramp.east) < 0.01) {
        const h = rampLevel(z)
        if (Math.abs(y - h) > 0.006) continue
        if (!rows.has(z)) rows.set(z, new Set())
        rows.get(z).add(u < 70 ? 'west' : 'east')
      }
    }
  }
  assert.ok(seam.size >= 8, 'Missing kerb or crossing')
  for (let z = ramp.start; z <= ramp.end; z++) assert.equal(rows.get(z)?.size, 2, 'Broken ramp at ' + z)
  assert.equal(rampLevel(ramp.start), upperLevel(ramp.start))
  assert.ok(upperLevel(ramp.portal) - rampLevel(ramp.portal) > 2.7)
}

export async function checkSarrail(mesh, start, groups, kept) {
  const entries = views.filter((v) => v.id.startsWith('sarrail'))
  assert.equal(entries.length, 2)
  for (let v of entries) {
    assert.equal(v.collection, 'Esplanade')
    assert.equal(v.area, 'Écusson')
    assert.ok(!tour.includes(views.indexOf(v)))
  }
  const details = closeups.filter(([key]) => key.startsWith('sarrail-'))
  assert.equal(details.length, 10)
  for (let [key, parent] of details)
    assert.ok(
      entries.some((v) => v.id === parent),
      key,
    )
  const source = await sharp('assets/sarrail.webp').metadata()
  assert.deepEqual([source.width, source.height], [680, 150])
  const bounds = [
    ...Object.values(museumPanels),
    ...Object.values(sarrailPanels),
    [252, 8, source.width, source.height],
  ]
  function disjoint(rects, width, height) {
    for (let [i, [x, y, w, h]] of rects.entries()) {
      assert.ok(x >= 0 && y >= 0 && x + w <= width && y + h <= height)
      for (let [a, b, c, d] of rects.slice(0, i))
        assert.ok(x >= a + c || x + w <= a || y >= b + d || y + h <= b, 'Overlapping atlas rectangles')
    }
  }
  disjoint(bounds, 2048, marksHeight - 2560)
  disjoint(Object.values(sarrailReliefs), 680, 150)
  checkGaumont(mesh, start, groups)
  // North of the crossing, the underlay only lowers high spots.
  assert.equal(sarrailSubgrade(90, -125, 33.74), 33.74)
  assert.equal(sarrailSubgrade(102, -346, 38), 38)
  assert.equal(sarrailSubgrade(150, -188, 39), 39)
  for (let z = -324; z < joinZ - 1; z += 1) {
    const x = 65.5 - 0.155 * z
    const h = sarrailSubgrade(x, z, 38)
    assert.ok(h > 35.2 && h < 37.1)
    assert.ok(Math.abs(h - sarrailSubgrade(x, z + 1, 38)) < 0.01)
  }
  const ids = [
    'B140310',
    'B140330',
    'B140322',
    'B140321',
    'B140325',
    'B140308',
    'B140316',
    'B140323',
    'B140302',
    'B140283',
    'B140297',
    'B140278',
    'B140304',
    'B140282',
  ]
  const row = kept.filter(([id]) => ids.includes(id))
  assert.equal(row.length, 14)
  for (let r of row) {
    assert.ok(+r[15] >= 700 && +r[21] > 0 && Math.abs(+r[23]) <= 0.45, r[0] + ' roof sample')
    assert.ok(+r[16] > 0 && +r[17] > 0 && +r[18] > 0, r[0] + ' isolated views')
  }
  const used = new Set(),
    signs = new Set()
  let offset = start
  for (let [ox, oz, , count, n] of groups) {
    const end = offset + n * 14
    if (ox >= 0 && ox <= 180 && oz >= -480 && oz <= 0) {
      for (let k = offset; k < end; k += 14) {
        const m = mesh[k + 13]
        if (m !== 158 && m !== 160) continue
        const x = mesh.readInt16LE(k + 6),
          y = mesh.readInt16LE(k + 8)
        if (m === 160) {
          const tile = Object.entries(sarrailReliefs).find(
            ([, [a, b, w, h]]) => x >= a && x <= a + w && y >= b && y <= b + h,
          )
          assert.ok(tile, 'Projected UV outside the stone atlas')
          used.add(tile[0])
        } else {
          for (let [key, [a, b, w, h]] of Object.entries(sarrailPanels)) {
            if (4 * x >= a && 4 * x <= a + w && 512 - y >= b && 512 - y <= b + h) signs.add(key)
          }
        }
      }
    }
    offset = end + count * (n < 65536 ? 2 : 4)
  }
  assert.deepEqual([...used].sort(), Object.keys(sarrailReliefs).sort())
  for (let name of ['pathe', 'centre', 'tabac', 'bank', 'cafe', 'boris', 'sg', 'notaire', 'poste'])
    assert.ok(signs.has(name), name)
}
