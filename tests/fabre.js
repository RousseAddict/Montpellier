import assert from 'node:assert/strict'
import { views } from '../src/views.js'
import { tour, nearestStop } from '../src/tour.js'
import { closeups } from '../src/closeups.js'
import { fabreSubgrade, museumPanels } from '../src/fabre.js'
import { marksHeight } from '../src/midi-atlas.js'
import { photos } from '../scripts/plates-photo.mjs'
import { g } from '../scripts/mesh.mjs'

export function checkFabre(mesh, start, groups, rows) {
  const main = views.findIndex((v) => v.id === 'fabre')
  const entries = views.filter((v) => v.id.startsWith('fabre'))
  assert.equal(entries.length, 3)
  assert.deepEqual(
    tour.filter((i) => views[i].id.startsWith('fabre')),
    [main],
  )
  for (const v of entries) {
    assert.equal(v.collection, 'Esplanade')
    assert.equal(v.area, 'Écusson')
  }
  const details = closeups.filter(([id]) => id.startsWith('fabre-'))
  assert.equal(details.length, 9)
  for (const [id, parent, , cam] of details) {
    assert.ok(
      entries.some((v) => v.id === parent),
      id,
    )
    assert.equal(nearestStop(cam[0], cam[1], parent), main, id)
  }
  for (const [name, [x, y, w, h]] of Object.entries(museumPanels)) {
    assert.ok(x > 0 && y > 0 && x + w < 2048 && y + h + 2560 < marksHeight, name)
  }
  // Regression for the 12-slot packing of generic multi-storey walls.
  const materials = [134, 135, 136, 146, 147, 148, 158, 159]
  const usage = new Map(materials.map((m) => [m, 0]))
  for (const id of materials) assert.ok([8, 9, 10].includes((id - 42) % 12))
  const stone = Object.entries(photos).filter(([name]) => name.startsWith('fabre'))
  const used = new Set()
  let offset = start
  const bands = new Set()
  let corners = []
  for (const [ox, oz, , count, n] of groups) {
    const end = offset + n * 14
    if (ox >= 0 && ox <= 120 && oz >= -480 && oz <= -240)
      for (let k = offset; k < end; k += 14) {
        const m = mesh[k + 13]
        if (usage.has(m)) usage.set(m, usage.get(m) + 1)
        if (m === 134) bands.add(mesh.readInt16LE(k + 2))
        if (m === 135) corners.push([mesh.readInt16LE(k + 6), mesh.readInt16LE(k + 8)])
        if (m === 22) {
          const x = mesh.readInt16LE(k + 6) / 4,
            y = 8192 - mesh.readInt16LE(k + 8) / 2
          for (const [id, [u, v, w, h]] of stone) if (x > u && x < u + w && y > v && y < v + h) used.add(id)
        }
      }
    offset = end + count * (n < 65536 ? 2 : 4)
  }
  for (const [m, n] of usage) assert.ok(n >= 4, 'Missing Fabre material ' + m)
  assert.equal(bands.size, 14, 'Seven courses of glass')
  assert.equal(used.size, 7, 'Architectural detail panels')
  assert.equal(corners.length, 4, 'One uninterrupted perspective on La Portée')
  for (const [x, z] of corners) {
    assert.ok((x === 0 || x === 7 * 512) && (z === 0 || z === 35 * 512))
  }
  // Check all terrain grid vertices supporting the mosaic, including the
  // extra row that interpolates between the threshold and the Esplanade.
  for (let x = 78; x < 116; x += 2)
    for (let z = -390; z <= -374; z += 2) {
      const h = fabreSubgrade(x, z, g(x, z))
      assert.ok(h < 37.62, 'Ground breaks through the parvis')
    }
  for (let [x, z] of [
    [82, -414],
    [100, -352],
    [126, -380],
    [53, -378],
  ])
    assert.equal(fabreSubgrade(x, z, 42), 42)
  for (const [id, p90] of [
    ['B140350', 0.5],
    ['B140364', 1],
  ]) {
    const row = rows.find(([k]) => id === k)
    assert.ok(+row[15] > 50000 && Math.abs(+row[23]) < 0.12 && +row[24] <= p90, id)
  }
}
