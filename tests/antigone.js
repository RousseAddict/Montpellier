import assert from 'node:assert/strict'
import { frame, g } from '../scripts/mesh.mjs'
import { axis, promenade } from '../scripts/antigone-levels.mjs'

export function checkAntigone(mesh, start, groups, transit) {
  const f = frame(681.6, 2.55, axis)
  for (let v of [-4, 0, 4]) {
    let last = g(...f.p(-106, v))
    for (let u = -105; u <= 231; u++) {
      const y = g(...f.p(u, v))
      assert.ok(Math.abs(y - last) < 0.04, 'Step on Antigone promenade at ' + [u, v])
      if (Math.abs(u) < 7) assert.ok(Math.abs(y - 20.31) < 0.015, 'Uneven jet basin')
      last = y
    }
    assert.ok(Math.abs(last - 18.28) < 0.06)
  }
  // Sample both ends and the middle of each strip underneath the rails.
  // Retain the true route rather than extrapolating through the bend.
  let sections = 0
  for (const { n, path } of transit.routes) {
    if (n !== 1) continue
    for (let i = 1; i < path.length; i++) {
      const [x, z] = path[i],
        [X, Z] = path[i - 1]
      if (x < 589 || x > 900 || z < -117 || z > 34) continue
      const dx = X - x,
        dz = Z - z,
        d = Math.hypot(dx, dz)
      const a = g(x, z),
        b = g(X, Z)
      assert.ok(Math.abs(b - a) < d * 0.045, 'Tram gradient at ' + [x, z])
      for (let k = 0; k <= 5; k++)
        for (let v of [-1.46, -0.8, 0.8, 1.46]) {
          const u = k / 5,
            ground = g(x + dx * u + (dz * v) / d, z + dz * u - (dx * v) / d)
          const clearance = Math.abs(v) > 0.9 ? 0.052 : 0.106
          assert.ok(ground < a + (b - a) * u + clearance, 'Ground through track at ' + [x, z])
        }
      sections++
    }
  }
  assert.ok(sections >= 215)
  // A flat triangulation of the circular walls can cap the entire opening
  // while preserving the roof statistics. Intersect the actual triangles
  // with a horizontal plane across the two pedestrian passages.
  let offset = start,
    walls = 0
  for (const [x, z, level, count, n] of groups) {
    const base = offset,
      size = n < 65536 ? 2 : 4
    offset += n * 14 + count * size
    if (level !== 0 || x < 480 || x > 840 || z < -120 || z > 120) continue
    const vertices = new Map()
    for (let i = 0; i < n; i++) {
      const j = base + i * 14
      if (![25, 52].includes(mesh[j + 13])) continue
      const [u, v] = promenade(x + mesh.readInt16LE(j) / 100, z + mesh.readInt16LE(j + 4) / 100)
      if (Math.abs(u) < 87 && Math.abs(v) < 65) vertices.set(i, [u, v, mesh.readInt16LE(j + 2) / 100])
    }
    if (!vertices.size) continue
    let ref = 0
    const t = []
    for (let i = 0; i < count; i++) {
      ref = (ref + mesh.readUIntLE(base + n * 14 + i * size, size)) % (size === 2 ? 65536 : 4294967296)
      t[i % 3] = vertices.get(ref)
      if (i % 3 !== 2 || !t.every(Boolean)) continue
      const cut = []
      for (let j = 0; j < 3; j++) {
        const [u, v, y] = t[j],
          [U, V, Y] = t[(j + 1) % 3]
        if ((y < 22) === (Y < 22)) continue
        const a = (22 - y) / (Y - y)
        cut.push([u + a * (U - u), v + a * (V - v)])
      }
      if (!cut.length) continue
      walls++
      const [[u, v], [U, V]] = cut
      if (Math.max(u, U) < -78 || Math.min(u, U) > 82) continue
      assert.ok(
        Math.min(v, V) > 2.8 || Math.max(v, V) < -2.8,
        'Obstructed Nombre d’Or passage at ' + [u, v, U, V],
      )
    }
  }
  assert.ok(walls > 120, 'Missing ground-floor walls')
}
