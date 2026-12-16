import assert from 'node:assert/strict'
import { frame, g } from '../scripts/mesh.mjs'
import { uv, deck, court, heading, centre, tramGrade } from '../scripts/triangle-levels.mjs'

// Probe the actual packed slab, including the joint between the two pieces.
// The DEM now describes the tramway under it and cannot validate the walkway.
export function checkTriangle(mesh, start, groups) {
  const mall = frame(363.53, -55.3, heading),
    samples = [],
    rails = []
  for (let u = -210; u <= -6; u++) {
    const v = -15 + 14 * Math.max(0, Math.min(1, (u + 186) / 39))
    for (let j of [-1.5, 0, 1.5]) samples.push([u, v + j, deck])
  }
  for (let u = -164; u <= -146; u += 2) samples.push([u, -24, court])
  // The seam in front of the square and the entire clear width below
  // the tower must have exactly one pedestrian surface per probe.
  for (let u = -245; u <= -204; u += 1.5) for (let v of [-21, -16, -13, -10]) samples.push([u, v, deck])
  for (let u = -19; u <= -7; u += 1.5) for (let v of [-7.4, -11, -15, -18.5]) samples.push([u, v, 34.27])
  for (let u = -24; u <= 11; u += 1.25) for (let v of [-30.2, -31.5, -32.24]) samples.push([u, v, 32.8])
  for (let u = -54; u < -43; u += 1.3) samples.push([u, 9.3, 29.81])
  samples.push([-54.53, 9.3, 29.81])
  for (let x = 108; x <= 182; x += 2) assert.equal(g(x, -134), deck, 'North apron joint')
  for (let z = -134; z <= -66; z += 2) assert.equal(g(108, z), deck, 'West apron joint')
  let offset = start
  const hits = samples.map(() => new Set())
  for (let [x, z, l, count, n] of groups) {
    const size = n < 65536 ? 2 : 4
    let base = offset
    offset += 14 * n
    if (Math.abs(x - 231) > 200 || Math.abs(z + 91) > 110) {
      offset += count * size
      continue
    }
    const points = []
    for (let i = 0; i < n; i++) {
      const k = base + i * 14,
        mat = mesh[k + 13]
      const [u, v] = uv(x + mesh.readInt16LE(k) / 100, z + mesh.readInt16LE(k + 4) / 100)
      const y = mesh.readInt16LE(k + 2) / 100
      points.push(mat === 6 ? [u, v, y] : null)
      if (mat === 36 && v > -22 && v < 6 && Math.abs(u - centre(v)) < 5.5) {
        rails.push([u, v, y])
        assert.ok(y < 32, 'Rail platform rises onto the pedestrian surface')
        const [a, b] = mall.p(u, v)
        assert.ok(Math.abs(y - tramGrade(a, b, g(a, b))) < 0.31, 'Tram bed diverges from vertical profile')
      }
    }
    let ref = 0
    const t = []
    for (let i = 0; i < count; i++) {
      ref = (ref + mesh.readUIntLE(offset, size)) % (size === 2 ? 65536 : 4294967296)
      offset += size
      t[i % 3] = points[ref]
      if (i % 3 !== 2 || !t[0] || !t[1] || !t[2]) continue
      const [a, b, c] = t
      const dx = b[0] - a[0],
        dz = b[1] - a[1],
        ex = c[0] - a[0],
        ez = c[1] - a[1],
        den = dx * ez - dz * ex
      if (Math.abs(den) < 0.001) continue
      samples.forEach(([u, v], j) => {
        const r = ((u - a[0]) * ez - (v - a[1]) * ex) / den,
          s = (dx * (v - a[1]) - dz * (u - a[0])) / den
        if (r >= -1e-5 && s >= -1e-5 && s + r <= 1.00001) hits[j].add(a[2])
      })
    }
  }
  samples.forEach(([u, v, y], i) => {
    assert.deepEqual([...hits[i]], [y], 'Incorrect walking surface at ' + [u, v])
    assert.ok(g(...mall.p(u, v)) <= y + 0.033, 'Terrain above slab at ' + [u, v])
  })
  for (let sign of [-1, 1])
    assert.ok(
      rails.some(([u, v]) => v < -10 && sign * (u - centre(v)) > 1.2),
      'Missing track in portal',
    )
}
