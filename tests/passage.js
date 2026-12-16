import assert from 'node:assert/strict'
import { travelHeight } from '../src/travel.js'
import { frame, g } from '../scripts/mesh.mjs'

// The old wall had been removed behind the projecting shop windows.
// Inspect its actual indexed triangles, including both ends of the row.
export function checkPassage(mesh, start, groups) {
  const c = Math.cos(0.158),
    s = Math.sin(0.158)
  const triangles = []
  let offset = start
  for (const [x, z, level, count, n] of groups) {
    const base = offset,
      size = n < 65536 ? 2 : 4
    offset += n * 14 + size * count
    if (level !== 0 || x < -120 || x > 120 || z > 0 || z < -240) continue
    const vertices = new Map()
    for (let i = 0; i < n; i++) {
      const o = base + i * 14
      if (mesh[o + 13] !== 25 || mesh.readUIntBE(o + 10, 3) !== 0xd3bc9a) continue
      const u = x + mesh.readInt16LE(o) / 100 - 31.76
      const v = z + mesh.readInt16LE(o + 4) / 100 + 89.52
      if (Math.abs(v * c - u * s) < 0.04) vertices.set(i, [u * c + v * s, mesh.readInt16LE(o + 2) / 100])
    }
    if (!vertices.size) continue
    let index = 0,
      t = []
    for (let i = 0; i < count; i++) {
      index = (index + mesh.readUIntLE(base + n * 14 + i * size, size)) % (size === 2 ? 65536 : 4294967296)
      t.push(vertices.get(index))
      if (i % 3 === 2) {
        if (t.every(Boolean)) triangles.push(t)
        t = []
      }
    }
  }
  function covers(t, u, y) {
    const sides = t.map(([a, h], i) => {
      const [b, k] = t[(i + 1) % 3]
      return (b - a) * (y - h) - (k - h) * (u - a)
    })
    return sides.every((n) => n >= -1e-5) || sides.every((n) => n <= 1e-5)
  }
  for (let u = -35.21; u < 35.2; u += 0.19)
    for (let y = 35.48; y < 50.51; y += 0.22)
      assert.ok(
        triangles.some((t) => covers(t, u, y)),
        'Gaumont opening at ' + [u, y],
      )
}

export function checkTravel() {
  const ground = (x, z) => g(2 * Math.round(x / 2), 2 * Math.round(z / 2))
  const avenue = frame(212, -134, -0.52)
  for (const u of [0, 19, 40, 68, 91]) {
    const h = (v) => travelHeight(ground, ...avenue.p(u, v))
    for (let v = -24; v < 0.5; v += 0.1) {
      assert.ok(Math.abs(h(v) - h(v - 0.1)) < 0.065, 'Camera jump across Mistral at ' + [u, v])
    }
  }
  // Interpolation must be independent of the event frequency and preserve
  // height on level ground, even at a grid boundary.
  for (const x of [-2, -1.999, 0, 0.1, 1.97, 2, 45.31])
    assert.ok(Math.abs(travelHeight(() => 42, x, -1.5) - 42) < 1e-9)
}
