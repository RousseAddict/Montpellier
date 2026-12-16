import assert from 'node:assert/strict'
import { sv, xy, chaussée, giral } from '../scripts/peyrou-levels.mjs'
import { g } from '../scripts/mesh.mjs'

// Inspect the decoded triangles, including separate decks, not just the MNT.
// A vertical ray through the centre of the opening must see the street, then
// the underside of the vault. A ray over the rails also crosses the bridge.
export function checkPeyrou(mesh, start, groups) {
  let offset = start
  const rays = []
  for (let i = 0; i < 84; i++)
    for (let v of [-1.15, 0.13, 1.15]) rays.push({ s: -8.77 + i * 0.5, v, hits: [] })
  let tile = 0
  for (const [x, z, tier, count, n] of groups) {
    const base = offset,
      size = n < 65536 ? 2 : 4
    offset += 14 * n
    if (Math.abs(x + 547) > 143 || Math.abs(z + 330) > 143) {
      offset += count * size
      continue
    }
    const positions = []
    for (let i = 0; i < n; i++) {
      const k = base + 14 * i,
        a = x + mesh.readInt16LE(k) / 100,
        y = mesh.readInt16LE(k + 2) / 100,
        b = z + mesh.readInt16LE(k + 4) / 100,
        m = mesh[k + 13]
      const [s, v] = sv(a, b)
      if (s > -57 && s < -10 && v < -17 && v > -72 && y > 65) {
        assert.notEqual(m, 1, 'Orthophoto on court roof')
        if (m === 249) tile++
      }
      if (Math.abs(s) < 3.3 && Math.abs(v) < 9 && y > 52 && y < 68.7)
        assert.notEqual(m, 1, 'Aerial image inside gate')
      positions.push([s, v, y, m])
    }
    let ref = 0
    const points = []
    for (let i = 0; i < count; i++) {
      ref = (ref + mesh.readUIntLE(offset, size)) % (size === 2 ? 65536 : 4294967296)
      offset += size
      points[i % 3] = positions[ref]
      if (i % 3 !== 2) continue
      const [a, b, c] = points
      if (Math.min(a[1], b[1], c[1]) > 1.2 || Math.max(a[1], b[1], c[1]) < -1.2) continue
      const r = b[0] - a[0],
        t = b[1] - a[1],
        u = c[0] - a[0],
        v = c[1] - a[1],
        d = r * v - t * u
      if (Math.abs(d) < 1e-6) continue
      for (const ray of rays) {
        const h = ray.s - a[0],
          k = ray.v - a[1]
        const l = (v * h - u * k) / d,
          p = (r * k - t * h) / d
        if (l < -0.0001 || p < -0.0001 || l + p > 1.0001) continue
        ray.hits.push([a[2] + l * (b[2] - a[2]) + p * (c[2] - a[2]), a[3]])
      }
    }
  }
  assert.ok(tile > 15, 'Clay roof missing')
  for (let { s, v, hits } of rays) {
    const y = chaussée(s),
      below = g(...xy(s, v))
    assert.ok(
      hits.some(([h, m]) => m === 252 && Math.abs(h - y) < 0.044),
      'Foch missing at ' + s,
    )
    assert.ok(
      hits.every(([h]) => h < y + 0.13 || h > 60.75),
      'Obstruction on rue Foch at ' + s,
    )
    assert.ok(below < y + 0.008, 'Terrain crosses street at ' + s)
    if (Math.abs(s) < 2.4)
      assert.ok(
        hits.some(([h]) => h > 60.72 && h < 61.22),
        'Missing arch at ' + v,
      )
    if (s > 10.5 && s < 15.5) {
      assert.ok(below < 44.55, 'Track bed obstructed')
      assert.ok(
        hits.every(([h]) => h < below + 0.3 || h > below + 5.59),
        'Insufficient wire clearance at ' + s,
      )
    }
  }
  assert.ok(Math.abs(giral(0) - chaussée(33)) < 0.03)
}
