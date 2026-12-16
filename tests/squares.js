import assert from 'node:assert/strict'
import fs from 'node:fs'
import { g, frame } from '../scripts/mesh.mjs'
import { sites } from '../src/square-sites.js'
import { pierUV, walkingSurface } from '../scripts/terrace-levels.mjs'

// Test final encoded vertices, independent of which options are enabled
// during scene generation. A second tile material over the clock is a defect.
export function checkSquares(mesh, start, groups) {
  const f = frame(-210, -272, -0.85)
  const plates = new Set(),
    points = new Map(),
    treads = new Set(),
    zinc = []
  let offset = start
  for (const [x, z, detail, count, n] of groups) {
    const base = offset
    offset += n * 14 + count * (n < 65536 ? 2 : 4)
    if (x < -600 || x > 0 || z < -720 || z > 0) continue
    for (let at = base; at < base + 14 * n; at += 14) {
      const u = x + mesh.readInt16LE(at) / 100,
        h = mesh.readInt16LE(at + 2),
        v = z + mesh.readInt16LE(at + 4) / 100
      const mat = mesh[at + 13],
        color = mesh.readUIntBE(at + 10, 3)
      if (u > -232 && u < -189 && v > -293 && v < -251) {
        if (mat === 243) {
          if (!points.has(h)) points.set(h, new Set())
          points.get(h).add([u, v].join(','))
        }
        if (color === 0xa87d55) plates.add([u, h, v].join(','))
      }
      if (Math.abs(u + 204.67) < 8.45 && Math.abs(v + 313.3) < 7 && h > 6575) {
        assert.notEqual(mat, 249, 'Clay through clock pavilion')
        if (mat === 247) zinc.push(h)
      }
      if (color === 0xc8b9a3 && h > 3320 && h < 3600) {
        const [a, b] = pierUV(u, v)
        if (a > -12.36 && a < 3.86 && b > 0 && b < 3.41) treads.add(h)
      }
    }
  }
  assert.deepEqual([...points.keys()].sort(), [4712, 4729, 4745])
  assert.ok([...points.values()].every((r) => r.size === 4))
  assert.equal(plates.size, 8 * 145, 'One solid bronze plate per jet')
  assert.ok(zinc.length > 16 && Math.max(...zinc) === 7364, 'Missing high roof')
  assert.equal(treads.size, 14)
  for (let u = -10; u <= 10; u += 0.5)
    for (let v = -14; v <= 13; v += 0.5) {
      const [x, z] = f.p(u, v)
      const h = g(x, z)
      assert.ok(
        Math.abs(h - g(x + 1, z)) < 0.06 && Math.abs(h - g(x, z + 1)) < 0.06,
        'Abrupt grade at fountain',
      )
    }
  assert.ok(walkingSurface(-353, -429, g(-353, -429)) > 48.4)
  assert.ok(walkingSurface(-353, -434, g(-353, -434)) < 42.7)
  const rows = fs
    .readFileSync('Montpellier-places.csv', 'utf8')
    .trim()
    .split(/\r?\n/)
    .slice(1)
    .map((s) => s.split(';'))
  assert.equal(rows.length, 37)
  assert.deepEqual(
    rows.map((r) => r[0]),
    sites.map((s) => s.name),
  )
  for (const r of rows) {
    assert.ok(+r[4] > 0 && Number.isFinite(+r[5]) && +r[7] > 0, r[0])
    assert.equal(+r[7], r[10].split(' ').length)
    assert.ok(r[11].split(' ').every((id) => r[10].includes(id)))
  }
  assert.ok(
    rows[0][11].includes('B142758') && rows[0][11].includes('B138293') && rows[0][11].includes('B142760'),
  )
}
