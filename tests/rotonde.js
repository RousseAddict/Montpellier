import assert from 'node:assert/strict'

// Verify the exported mesh rather than the input parameters of the generator.
export function checkRotonde(mesh, start, groups, rows) {
  const building = rows.find((row) => row[0] === 'B140076')
  assert.equal(building[19], '')
  assert.ok(+building[15] >= 48000, 'Missing sculpted facade')
  assert.ok(Math.abs(+building[23]) <= 0.1, 'Rotonde roof elevation')
  const layers = new Map([
    [230, [3, 37.48, 38.04, 215]],
    [242, [1, 38.15, 39.19, 95]],
    [231, [1, 42.01, 43.05, 120]],
    [247, [0, 51.25, 51.29, 20]],
    [249, [0, 51.16, 51.52, 6]],
  ])
  const totals = new Map()
  let curvedWall = 0,
    offset = start
  for (const [ox, oz, level, count, n] of groups) {
    const base = offset
    offset += n * 14 + count * (n < 65536 ? 2 : 4)
    if (Math.abs(ox - 9.43) > 310 || Math.abs(oz - 55.59) > 310) continue
    for (let p = base; p < base + n * 14; p += 14) {
      const material = mesh[p + 13]
      if (!layers.has(material) && material !== 232 && material !== 18 && material !== 1) continue
      const x = ox + mesh.readInt16LE(p) / 100,
        z = oz + mesh.readInt16LE(p + 4) / 100
      const radius = Math.hypot(x - 9.43, z - 55.59)
      if (z >= 57.47 || radius >= 6.85) continue
      const y = mesh.readInt16LE(p + 2) / 100
      if (material === 232) {
        if (z < 55.5 && y < 33) {
          assert.ok(Math.abs(radius - 4.02) < 0.045, 'Rotonde footprint moved')
          curvedWall++
        }
        continue
      }
      assert.notEqual(material, 18, 'Stretched stock elevation over the rotunda')
      assert.notEqual(material, 1, 'Aerial texture on the metal or tile roof')
      const [lod, low, high] = layers.get(material)
      assert.equal(level, lod, 'Incorrect render layer for material ' + material)
      assert.ok(y >= low && y <= high, 'Vertical alignment of material ' + material)
      totals.set(material, (totals.get(material) || 0) + 1)
    }
  }
  assert.ok(curvedWall >= 13, 'Incomplete curved ground floor')
  for (const [id, [, , , min]] of layers) assert.ok(totals.get(id) >= min, 'Missing Rotonde material ' + id)
}
