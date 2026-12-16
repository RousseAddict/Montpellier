import assert from 'node:assert/strict'
import sharp from 'sharp'
import { axes, projectGarden, lake, beds } from '../scripts/garden-layout.mjs'
import { g } from '../scripts/mesh.mjs'
import { views } from '../src/views.js'
import { eye } from '../src/tour.js'

export async function checkGarden(kept) {
  const { data, info } = await sharp('assets/garden.webp')
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
  assert.deepEqual([info.width, info.height, info.channels], [3200, 4000, 4])
  const color = (x, z) => {
    const index = 4 * (info.width * Math.floor((z + 845) * 10) + Math.floor((x + 760) * 10))
    return [...data.subarray(index, index + 4)]
  }
  assert.equal(color(-456, -732)[3], 0)
  assert.equal(color(-664, -667)[3], 255)
  assert.ok(g(-664, -667) < 30.643)
  for (const [x, z] of lake) assert.ok(g(x, z) < 30.81, 'Pond bank above coping')
  assert.equal(beds.length, 28)
  for (let [u, a, b] of beds) {
    const v = (a + b) / 2,
      pos = projectGarden(u, v)
    assert.ok(Math.hypot(...pos.map((t, i) => axes(...pos)[i] - [u, v][i])) < 1e-6)
    const [red, green, , alpha] = color(...pos)
    assert.ok(alpha === 255 && red < 165 && green < 150, 'Gravel crossing bed at ' + u + ',' + v)
    for (let t = a; t < b - 1; t += 1)
      assert.ok(Math.abs(g(...projectGarden(u, t)) - g(...projectGarden(u, t + 1))) < 0.08)
  }
  for (let i = -10; i < 8; i++) {
    const y = (k) => g(-500.27 + 0.936 * k, -632.52 + 0.352 * k)
    assert.ok(Math.abs(y(i) - y(i + 1)) < 0.25, 'Henri IV entrance step')
  }
  for (const [id, minimum, p90] of [
    ['B143644', 14500, 0.3],
    ['B143650', 31000, 1.2],
    ['B143648', 2800, 0.5],
    ['B143616', 4800, 0.25],
    ['B143653', 58000, 0.75],
  ]) {
    const row = kept.find((r) => r[0] === id)
    assert.ok(row && +row[15] >= minimum && +row[24] <= p90, id + ' geometry or height')
  }
  const garden = views.filter((v) => v.area === 'Jardin des plantes')
  assert.equal(garden.length, 6)
  for (const { cam, id } of garden) {
    const [x, z, y] = eye(cam)
    assert.ok(y > g(x, z) + 1, id + ' camera too low')
  }
}
