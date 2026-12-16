import assert from 'node:assert/strict'
import { navigationTarget, margin } from '../src/navigation.js'

export function checkPerimeter(rings) {
  // An interior edge of one district must not block travel in its neighbour.
  const blocks = [
    [
      [0, 0],
      [300, 0],
      [300, 300],
      [0, 300],
    ],
    [
      [290, 100],
      [720, 100],
      [720, 200],
      [290, 200],
    ],
  ]
  assert.deepEqual(navigationTarget(blocks, 512, 145), [512, 145])
  assert.deepEqual(navigationTarget(blocks, 50, -margin - 12), [50, -margin])
  assert.deepEqual(navigationTarget(blocks, 50, -margin + 4), [50, -margin + 4])
  // Move around the corner, keeping the outward force applied. The old
  // clipper returned exactly the same corner for this entire quarter turn.
  let last
  for (let i = 0; i <= 90; i++) {
    const a = (i * Math.PI) / 180
    const [x, z] = navigationTarget(blocks, -190 * Math.cos(a), -190 * Math.sin(a))
    assert.ok(Math.abs(Math.hypot(x, z) - margin) < 1e-6)
    if (last) assert.ok(x >= last[0] && z <= last[1] && Math.hypot(x - last[0], z - last[1]) > 1)
    last = [x, z]
  }
  // Test the walk from the Peyrou to the garden in both directions.
  for (const t of [-1, 1])
    for (let i = 0; i <= 240; i++) {
      const d = t === 1 ? i : 240 - i
      const p = [-788 + d * 0.396, -360 - d]
      assert.deepEqual(navigationTarget(rings, ...p), p)
    }
  for (const ring of rings) {
    for (const [x, z] of ring) {
      for (const [dx, dz] of [
        [104, 0],
        [-104, 0],
        [0, 104],
        [0, -104],
      ]) {
        const p = [x + dx, z + dz]
        assert.deepEqual(navigationTarget(rings, ...p), p)
      }
    }
  }
}
