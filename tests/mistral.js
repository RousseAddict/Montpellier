import assert from 'node:assert/strict'
import { frame, g } from '../scripts/mesh.mjs'
import {
  angle,
  avenue,
  front,
  park,
  limit,
  width,
  ramp,
  portal,
  crest,
} from '../scripts/mistral-levels.mjs'

const site = frame(212, -134, angle)
// Sample the actual triangles of the two-metre grid, not the bilinear
// interpolation used to seat furniture. A single high corner can cross a lane.
function clearance(u, v, h) {
  const [x, z] = site.p(u, v),
    a = 2 * Math.floor(x / 2),
    b = 2 * Math.floor(z / 2),
    s = (x - a) / 2,
    t = (z - b) / 2
  const soil =
    s + t > 1
      ? g(a + 2, b + 2) * (s + t - 1) + g(a, b + 2) * (1 - s) + g(a + 2, b) * (1 - t)
      : g(a, b) * (1 - s - t) + s * g(a + 2, b) + t * g(a, b + 2)
  assert.ok(soil < h - 0.018, 'Terrain through Mistral at ' + [u, v, soil, h])
}
export function checkMistral(mesh, start, groups) {
  for (let u = 0.15; u <= crest; u += 0.2) {
    const edge = limit(Math.max(u, portal)),
      h = ramp(u)
    for (let d = 0.08; d < width; d += 0.16) clearance(u, edge - d, h)
    if (u < portal) continue
    for (let v = edge; v <= 0.32; v += 0.16) clearance(u, v, front(u))
    for (let d = 0.04; d < 4.63; d += 0.16) clearance(u, edge - width - d, park(u) + (0.18 * d) / 4.63)
  }
  // Recover both edges of both lanes from the exported mesh. Verify the
  // crossfall and longitudinal grade independently of the height generator.
  const edges = [new Map(), new Map(), new Map(), new Map()]
  let offset = start
  for (const [x, z, , count, n] of groups) {
    const base = offset
    offset += n * 14 + count * (n < 65536 ? 2 : 4)
    if (x < 120 || x > 360 || z < -240 || z > 0) continue
    for (let i = base; i < base + 14 * n; i += 14) {
      if (mesh[i + 13] !== 86) continue
      const color = mesh.readUIntBE(i + 10, 3)
      if (color !== 0x57808a && color !== 0x666465) continue
      const [u, v] = avenue(x + mesh.readInt16LE(i) / 100, z + mesh.readInt16LE(i + 4) / 100)
      if (u < 12.34 || u > 94.01) continue
      const d = limit(u) - v
      // The Jeu de Ballon terrace behind the block uses the same asphalt.
      // Only the ramp between the two pavements belongs to this section.
      if (d < -1 || d > width + 1) continue
      const index = color === 0x57808a ? (d < 2 ? 0 : 1) : d < 6 ? 2 : 3
      const j = Math.round(((u - 12.35) * 54) / 81.65)
      assert.ok(Math.abs(u - (12.35 + (81.65 * j) / 54)) < 0.009)
      assert.ok(Math.abs(d - [0, 4.07, 4.07, 8.27][index]) < 0.009)
      edges[index].set(j, mesh.readInt16LE(i + 2))
    }
  }
  for (const edge of edges) {
    assert.equal(edge.size, 55)
    assert.ok(Math.abs(edge.get(0) - 3011.5) <= 0.51)
    assert.equal(edge.get(54), 3512)
    for (let i = 1; i <= 54; i++) {
      const step = edge.get(i) - edge.get(i - 1)
      assert.ok(step > 0 && step <= 13, 'Mistral longitudinal slope at ' + i)
      assert.equal(edge.get(i), edges[0].get(i))
    }
  }
}
