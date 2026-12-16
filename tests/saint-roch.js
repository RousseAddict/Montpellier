import assert from 'node:assert/strict'
import { frame, g } from '../scripts/mesh.mjs'
import { rochAngle, rochUV, railBed } from '../scripts/saint-roch-grade.mjs'

// Read back the centimetre-quantised vertices, including those split across
// neighbouring tiles. The ground grid alone cannot establish a clear span.
export function checkSaintRoch(mesh, start, groups) {
  const station = frame(122, 387, rochAngle)
  const ribs = [new Set(), new Set()]
  const columns = new Set()
  const rails = new Set()
  const axes = [14.92, 19.02, 28.48, 32.58, 38.12, 42.22]
  let offset = start
  let crown = 0
  let doors = 0
  let floor = 0
  for (let [x, z, , count, n] of groups) {
    const base = offset
    offset += n * 14 + count * (n < 65536 ? 2 : 4)
    if (x < -120 || x > 360 || z < 240 || z > 600) continue
    for (let j = 0; j < n; j++) {
      const k = base + j * 14
      const y = mesh.readInt16LE(k + 2) / 100
      if (y < 25.9 || y > 46) continue
      const [u, v] = rochUV(x + mesh.readInt16LE(k) / 100, z + mesh.readInt16LE(k + 4) / 100)
      if (u < -149 || u > 114 || v < -8 || v > 48) continue
      const col = mesh.readUIntBE(k + 10, 3)
      if (col === 0xf3f5f2 && Math.abs(y - 37.23) < 0.014 && Math.abs(Math.abs(v - 31.41) - 6.61) < 0.012) {
        const t = (u + 147.2) / 3.2
        if (Math.abs(Math.abs(t - Math.round(t)) - 0.07 / 3.2) < 0.003)
          ribs[v < 31 ? 0 : 1].add(Math.round(t))
      }
      if (col === 0xeadcc7 && Math.abs(y - 31.77) < 0.014) {
        const bay = Math.round((u - 2.21) / 3.278 + 3.5)
        const delta = u - 2.21 - (bay - 3.5) * 3.278
        if (Math.abs(Math.hypot(delta, v + 6.89) - 0.299) < 0.011) columns.add(bay)
      }
      if (col === 0xb0afa8 && Math.abs(u - 80) < 0.01) {
        for (let i = 0; i < axes.length; i++) {
          const d = v - axes[i]
          if (Math.abs(Math.abs(d) - 0.718) > 0.054) continue
          assert.ok(Math.abs(y - (railBed(80) + 0.177)) < 0.012)
          rails.add(i * 2 + (d > 0 ? 1 : 0))
        }
      }
      if (mesh[k + 13] === 9 && mesh.readInt16LE(k + 6) < -4096) {
        if (Math.abs(v - 31.41) < 0.02 && y > 45.48 && y < 45.66) crown++
        if (Math.abs(y - 33.36) < 0.01 && v > 24 && v < 39) floor++
      }
      if (col === 0x142230 && Math.abs(v + 4.374) < 0.012 && Math.abs(y - 26.8) < 0.01) doors++
    }
  }
  assert.deepEqual(
    ribs.map((s) => s.size),
    [61, 61],
    'Saint-Roch roof ribs',
  )
  assert.equal(columns.size, 8, 'Doric columns of the clock portico')
  assert.ok(doors >= 36, 'Nine paired doors in the historical hall')
  assert.equal(rails.size, 12, 'Six pairs of rails by the platforms')
  assert.ok(crown > 60 && floor >= 8, 'Upper concourse and ETFE canopy')
  for (let u = -175; u <= 130; u += 5)
    for (let v of [16, 30, 42]) {
      assert.ok(g(...station.p(u, v)) < railBed(u) + 0.02, 'Terrain over tracks at ' + u + ', ' + v)
    }
  for (let u = -12; u <= 16; u += 2) {
    const y = g(...station.p(u, -7.1))
    assert.ok(y > 26.5 && y < 26.81, 'Historical entrance level')
  }
}
