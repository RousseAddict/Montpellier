import assert from 'node:assert/strict'
import { frame, g } from '../scripts/mesh.mjs'
import { courtUV, courtSubgrade, boulevard, tunnel } from '../scripts/corum-levels.mjs'

// Sample the two triangles used by PlaneGeometry, including the cut below
// the upper walk. The logical ground lookup alone does not describe a bridge.
const court = frame(188.55, -457.02, 0.151)
function subsoil(u, v) {
  const [x, z] = court.p(u, v),
    a = 2 * Math.floor(x / 2),
    b = 2 * Math.floor(z / 2),
    s = (x - a) / 2,
    t = (z - b) / 2
  const y = (i, j) => courtSubgrade(a + i, b + j, g(a + i, b + j))
  return s + t > 1
    ? y(2, 2) * (s + t - 1) + y(0, 2) * (1 - s) + y(2, 0) * (1 - t)
    : y(0, 0) * (1 - s - t) + s * y(2, 0) + t * y(0, 2)
}
function clearance(u, v, y) {
  const h = subsoil(u, v)
  assert.ok(y - h > 0.012, 'Soil at ' + h + ' intersects deck at ' + [u, v, y])
}
export function checkCorum(mesh, start, groups) {
  for (let [l, r, a, b, y, k = y] of [
    [-44.9, -3.31, -54.8, -0.01, 39.045],
    [-3, 0, -54.8, -10.35, 35.014],
    [-25.5, 0, -98.6, -71.1, 35.014],
    [-25.6, -9.4, -162.8, -126.1, 26.68, 27.24],
    [-45.2, -25.8, -102, -87.2, 30.28],
    [-45.21, -34.41, -85.7, -54.8, 39.045],
    [-17.8, -0.23, -70.7, -55.1, 35.014],
    [45.1, 77, -17.6, 19, 40.04, 40.14],
  ])
    for (let u = l; u < r; u += 0.2)
      for (let v = a; v < b; v += 0.2) clearance(u, v, y + ((k - y) * (v - a)) / (b - a))
  for (let path of [boulevard, tunnel])
    for (let i = 1; i < path.length; i++) {
      const [a, b, h] = path[i - 1],
        [c, d, k] = path[i],
        l = Math.hypot(a - c, b - d)
      for (let j = 0; j <= l; j += 0.2)
        for (let x = -2.79; x < 2.8; x += 0.2)
          clearance(
            a + ((c - a) * j) / l - ((d - b) * x) / l,
            b + ((d - b) * j) / l + ((c - a) * x) / l,
            h + ((k - h) * j) / l,
          )
    }
  // Recover actual noses from the centimetre-quantised model. Check both
  // sides independently, including their flat landings and last step.
  const flights = [
    [-34.3, -27.4, -55, -71, 39.045, 35.014, 24],
    [-25.7, -18.1, -55, -71, 39.045, 35.014, 24],
    [-34.3, -25.7, -73, -87, 35.014, 30.28, 27],
    [-25.7, -19.3, -98.7, -126, 35.014, 27.24, 45],
    [-14.72, -9.26, -98.7, -126, 35.014, 27.24, 45],
    [-23.11, -18.5, -163, -173.56, 26.68, 21.79, 28],
    [-15.18, -10.61, -163, -173.56, 26.68, 21.79, 28],
  ].map(([l, r, a, b, h, k, n]) => ({ l, r, a, b, h, k, n, left: new Set(), right: new Set() }))
  let offset = start
  const railCuts = [-197, -261].map((v) => ({ v, rails: new Set() }))
  for (const [x, z, , count, n] of groups) {
    const base = offset
    offset += n * 14 + count * (n < 65536 ? 2 : 4)
    if (x < -60 || x > 570 || z > -240 || z < -890) continue
    for (let i = base; i < base + n * 14; i += 14) {
      const c = mesh.readUIntBE(i + 10, 3)
      if (c !== 0x998c7e && c !== 0xc8c6b9) continue
      const [u, v] = courtUV(x + mesh.readInt16LE(i) / 100, z + mesh.readInt16LE(i + 4) / 100)
      const y = mesh.readInt16LE(i + 2) / 100
      if (c === 0x998c7e) {
        for (let f of flights) {
          if (v > f.a + 0.01 || v < f.b - 0.01) continue
          if (Math.abs(u - f.l) < 0.012) f.left.add(y)
          if (Math.abs(u - f.r) < 0.012) f.right.add(y)
        }
      } else
        for (let cross of railCuts) {
          if (Math.abs(v - cross.v) > 2.6 || y < 27 || y > 28) continue
          const delta =
            cross.v === -197
              ? u - (93.1 - ((v + 188.3) * 3.2) / 17.7)
              : u - (106.3 - ((v + 248.5) * 5.5) / 16.6)
          if (Math.abs(delta) < 3.25) cross.rails.add(Math.sign(delta) * (Math.abs(delta) > 2 ? 2 : 1))
        }
    }
  }
  for (const f of flights) {
    assert.deepEqual(f.left, f.right, 'Twisted stair at ' + f.a)
    assert.equal(f.left.size, f.n, 'Incomplete stair at ' + f.a)
    let last = f.h
    for (let y of [...f.left].sort((a, b) => b - a)) {
      assert.ok(last - y > 0.115 && last - y < 0.19, 'Uneven riser at ' + y)
      last = y
    }
    assert.ok(Math.abs(last - f.k) < 0.035)
  }
  for (let { v, rails } of railCuts) assert.equal(rails.size, 4, 'Main line cut off above ' + v)
}
