import assert from 'node:assert/strict'
import { frame, g } from '../scripts/mesh.mjs'
import { angle, lakeY, squareY, shore } from '../scripts/ville-levels.mjs'

// Work from the delivered network and the decoded vertices, independently
// of the centreline used to construct the pavement.
export function checkBoulevards(mesh, start, groups, transit) {
  const tracks = transit.routes
    .filter((r) => r.n === 4)
    .map((r) => r.path.filter(([x, z]) => x < 43 && z < 344 && z > -377 && z > -100 + x * 0.66))
    .filter((a) => a.length > 100)
  assert.equal(tracks.length, 2)
  const cells = new Set(),
    materials = new Map()
  let offset = start,
    panels = 0,
    canopy = 0
  const key = (x, z) => Math.round(x / 2) * 4096 + Math.round(z / 2)
  for (const [x, z, tier, count, num] of groups) {
    for (let i = 0; i < num; i++) {
      const k = offset + 14 * i,
        m = mesh[k + 13]
      if (m < 52) continue
      materials.set(m, 1 + (materials.get(m) || 0))
      if (m === 87) cells.add(key(x + mesh.readInt16LE(k) / 100, z + mesh.readInt16LE(k + 4) / 100))
      const y = mesh.readInt16LE(k + 2) / 100
      if (m === 75 && y > 58.3 && y < 59.1) panels++
      if (m === 100 && tier === 3 && y > 30.5 && y < 30.8) canopy++
    }
    offset += num * 14 + count * (num < 65536 ? 2 : 4)
  }
  for (const track of tracks) {
    let length = 0
    for (let i = 1; i < track.length; i++) {
      let [x, z] = track[i],
        [u, v] = track[i - 1],
        s = Math.hypot(x - u, z - v)
      length += s
      assert.ok(Math.abs(g(x, z) - g(u, v)) <= 0.079 * s + 0.016, 'rail profile at ' + [x, z])
      let found = false
      for (let a = -4; a <= 4; a += 2)
        for (let b = -4; b <= 4; b += 2) found ||= cells.has(key(x + a, z + b))
      assert.ok(found, 'missing platform pavement near ' + [x, z])
    }
    assert.ok(length > 1000 && length < 1080)
  }
  for (const m of [52, 62, 63, 64, 74, 75, 76, 87, 88, 98, 99, 110, 111, 112, 122])
    assert.ok(materials.get(m) >= (m === 62 || m === 63 ? 4 : 13), 'missing finish ' + m)
  assert.ok(canopy > 850 && panels >= 72, 'roof coverage')
  const hall = frame(1413.63, 1034.35, angle)
  for (let v = -112; v < 0; v += 2)
    for (let x of [-13, 0, 13]) assert.ok(Math.abs(g(...hall.p(x, v)) - squareY(v)) < 0.029, 'parvis slope')
  // Interpolate the two rendered triangles independently of the bilinear
  // height lookup. The last 31 cm sit inside the retaining kerb.
  for (let v = 39; v < 77; v += 0.2)
    for (let u = -11.4; u < 67; u += 0.2) {
      if (shore(u, v) > -0.31) continue
      const [x, z] = hall.p(u, v)
      const a = 2 * Math.floor(x / 2),
        b = 2 * Math.floor(z / 2),
        s = (x - a) / 2,
        t = (z - b) / 2
      const y =
        s + t > 1
          ? g(a + 2, b + 2) * (s + t - 1) + g(a + 2, b) * (1 - t) + g(a, b + 2) * (1 - s)
          : g(a, b) * (1 - s - t) + g(a + 2, b) * s + g(a, b + 2) * t
      assert.ok(y < lakeY - 0.07, 'terrain above water at ' + [x, z])
    }
}
