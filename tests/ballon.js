import assert from 'node:assert/strict'
import { ballon, impasse, lower, service, section } from '../scripts/ballon-levels.mjs'
import { g } from '../scripts/mesh.mjs'

// Index only the cells traversed by the probes. At the crossing the same
// XZ point can hit a track, the deck soffit, the road and a handrail.
function terrain(x, z) {
  const a = Math.floor(x / 2) * 2,
    b = Math.floor(z / 2) * 2,
    u = (x - a) / 2,
    v = (z - b) / 2
  return u + v <= 1
    ? g(a, b) * (1 - u - v) + g(a + 2, b) * u + g(a, b + 2) * v
    : g(a + 2, b + 2) * (u + v - 1) + g(a, b + 2) * (1 - u) + g(a + 2, b) * (1 - v)
}
export function checkBallon(mesh, start, groups) {
  checkRoads(mesh, start, groups, [240, 480, -240, 0], [0x69686a, 0x57595b, 0x656463, 0x87827c], ballonPoints)
}
function ballonPoints(probe) {
  for (const path of [ballon, impasse, lower, service]) {
    for (let j = 1; j < path.length; j++) {
      const a = path[j - 1],
        b = path[j]
      const distance = Math.hypot(b[0] - a[0], b[1] - a[1])
      assert.ok(distance < 1.2 && Math.abs(a[2] - b[2]) < distance * 0.17)
      for (let k = 0; k < 4; k++) {
        const point = a.map((q, i) => q + ((b[i] - q) * (k + 0.5)) / 4)
        for (let d = -9; d <= 9; d++) probe(...section(point, d * 0.19))
      }
    }
  }
  // Independent spot heights from the BD TOPO / IGN transects.
  for (let [x, z, h] of [
    [242.8, -119.5, 28.01],
    [332, -106.7, 32.89],
    [357.9, -125.4, 32.39],
    [366.5, -164.8, 30.01],
    [399.5, -212.6, 26.2],
    [311.1, -135.1, 32.52],
    [359, -117.5, 26.29],
  ])
    probe(x, h, z)
}

export function checkRoads(mesh, start, groups, [left, right, top, bottom], colours, collect) {
  const points = new Map()
  const key = (u, v) => u * 1000 + v
  function probe(x, y, z) {
    const id = key(Math.floor(x), Math.floor(z))
    if (!points.has(id)) points.set(id, [])
    assert.ok(terrain(x, z) < y - 0.045, 'Ground breaks through road at ' + [x, z])
    points.get(id).push({ x, y, z, road: false })
  }
  collect(probe)
  function sample(a, b, c) {
    const [ax, az, ay] = a
    const dx = b[0] - ax,
      dz = b[1] - az,
      ex = c[0] - ax,
      ez = c[1] - az
    const det = dx * ez - dz * ex
    if (Math.abs(det) < 0.00015) return
    for (let i = Math.floor(Math.min(ax, b[0], c[0])); i <= Math.max(ax, b[0], c[0]); i++)
      for (let j = Math.floor(Math.min(az, b[1], c[1])); j <= Math.max(az, b[1], c[1]); j++) {
        const list = points.get(key(i, j))
        if (!list) continue
        for (let p of list) {
          const u = ((p.x - ax) * ez - (p.z - az) * ex) / det
          const v = (dx * (p.z - az) - dz * (p.x - ax)) / det
          if (u < 0 || v < 0 || u + v > 1) continue
          const diff = ay + u * (b[2] - ay) + v * (c[2] - ay) - p.y
          if (Math.abs(diff) < 0.09 && a[3] === 86 && roads.has(a[4])) p.road = true
          assert.ok(diff < 0.12 || diff > 3.24, 'Obstruction above roadway at ' + [p.x, p.z, diff, a[4]])
        }
      }
  }
  const roads = new Set(colours)
  let offset = start
  for (let [x, z, , count, n] of groups) {
    const base = offset,
      size = n < 65536 ? 2 : 4
    offset += 14 * n + size * count
    if (x < left || x > right || z > bottom || z < top) continue
    const vertices = []
    for (let i = base; i < base + 14 * n; i += 14) {
      const y = mesh.readInt16LE(i + 2) / 100
      if (y > 41 || y < 15 || mesh[i + 13] === 3) vertices.push(null)
      else
        vertices.push([
          x + mesh.readInt16LE(i) / 100,
          z + mesh.readInt16LE(i + 4) / 100,
          y,
          mesh[i + 13],
          mesh.readUIntBE(i + 10, 3),
        ])
    }
    let ref = 0,
      face = []
    for (let i = 0; i < count; i++) {
      ref = (ref + mesh.readUIntLE(base + 14 * n + i * size, size)) % (size === 2 ? 65536 : 4294967296)
      face[i % 3] = vertices[ref]
      if (i % 3 === 2 && face.every(Boolean)) sample(...face)
    }
  }
  for (let list of points.values())
    for (let p of list) assert.ok(p.road, 'Missing road surface at ' + [p.x, p.z, p.y])
}
