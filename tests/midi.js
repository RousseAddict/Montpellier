import assert from 'node:assert/strict'
import { marksHeight, ornaments } from '../src/midi-atlas.js'

// Check the packed coordinates. A swapped normal can hide an entire shop or
// the lettering behind the original survey wall, even with a valid mesh.
export function checkMidi(mesh, start, groups, rows) {
  const entries = Object.entries(ornaments)
  for (const [i, [name, [x, y, w, h]]] of entries.entries()) {
    assert.ok(x > 0 && y > 0 && x + w < 2048 && y + h < marksHeight - 2048, name + ' outside texture')
    for (const [other, [a, b, c, d]] of entries.slice(0, i)) {
      assert.ok(x + w < a || a + c < x || y + h < b || b + d < y, name + ' overlaps ' + other)
    }
  }
  for (const [id, minimum] of [
    ['B140080', 36000],
    ['B140104', 58000],
  ]) {
    const row = rows.find((r) => r[0] === id)
    assert.equal(row[19], '', id + ' flagged by survey')
    assert.ok(+row[15] >= minimum, id + ' missing relief')
    assert.ok(+row[21] > 1400 && Math.abs(+row[23]) < 0.4 && +row[24] < 1.2, id + ' roof registration')
  }
  const totals = { mosaic: 0, signs: 0, arcades: 0, hotelRails: 0, shopRails: 0, hotelRoof: 0, shopRoof: 0 }
  let offset = start
  for (const [ox, oz, layer, count, n] of groups) {
    const base = offset
    offset += n * 14 + count * (n < 65536 ? 2 : 4)
    if (Math.abs(ox) > 370 || Math.abs(oz) > 426) continue
    for (let p = base; p < base + 14 * n; p += 14) {
      const mat = mesh[p + 13]
      if (mat !== 218 && mat !== 219 && mat !== 207 && mat !== 41 && mat !== 18 && mat !== 206) continue
      const x = ox + mesh.readInt16LE(p) / 100,
        y = mesh.readInt16LE(p + 2) / 100,
        z = oz + mesh.readInt16LE(p + 4) / 100
      if (x < -24 || x > 45 || z < 27 || z > 96) continue
      const square = -(x - 33.5) * 0.4557 - (z - 33.165) * 0.8901
      const tram = -(x - 25.97) * 0.9625 + (z - 37.02) * 0.2713
      const hotel = (x + 2.09) * 0.2571 - (z - 62.685) * 0.9664
      if (mat === 206) {
        assert.equal(layer, 0)
        assert.ok(mesh.readInt16LE(p + 8) > 3000, 'Missing stone UV')
      }
      if (mat === 18 && y > 36 && y < 48) {
        assert.ok(!(Math.abs(square) < 0.05 && x > 26 && x < 40.9), 'Old Monoprix elevation')
        assert.ok(!(Math.abs(hotel) < 0.05 && x > -4.8 && x < 0.68), 'Old hotel elevation')
      }
      if (mat === 207) {
        assert.equal(layer, 0)
        if (x < 6 && z > 60 && y > 47) totals.hotelRoof++
        if (x > 24 && z < 65 && y > 51) totals.shopRoof++
      }
      if (mat === 219) {
        if (x < 5) totals.hotelRails++
        if (x > 23) totals.shopRails++
      }
      if (mat === 218 && z < 64 && x < 0.3 && y > 48) {
        assert.ok(hotel > 0.09 && hotel < 0.15 && y <= 51.26, 'Mosaic behind or above the crest')
        totals.mosaic++
      }
      if (mat === 41) {
        if (x > 26 && x < 41 && square > 0.24 && square < 0.31 && y > 36.5 && y < 37.4) totals.signs++
        if (z > 37 && z < 56 && tram > 0.14 && tram < 0.2 && y > 35.8 && y < 36.5) totals.arcades++
      }
    }
  }
  assert.equal(totals.mosaic, 4)
  assert.equal(totals.signs, 8)
  assert.equal(totals.arcades, 24)
  for (const name of ['shopRoof', 'hotelRoof', 'shopRails', 'hotelRails'])
    assert.ok(totals[name] >= 20, 'Missing ' + name)
}
