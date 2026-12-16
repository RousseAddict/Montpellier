import assert from 'node:assert/strict'
import { frame, g } from '../scripts/mesh.mjs'
import { boulevard, bendStart, courtSubgrade } from '../scripts/corum-levels.mjs'
import { fabreSubgrade } from '../src/fabre.js'
import { sarrailSubgrade } from '../src/sarrail.js'

// Recover the actual road surface after centimetre rounding, independent
// of the section generator. Do not let paint or a raised gutter hide a gap.
function asphalt(mesh, start, groups) {
  let offset = start
  const rows = new Map()
  for (const [ox, oz, lod, count, n] of groups) {
    const base = offset,
      size = n < 65536 ? 2 : 4
    offset += 14 * n + count * size
    if (lod || ox !== 120 || oz > -120 || oz < -600) continue
    const points = new Map()
    for (let j = 0; j < n; j++) {
      const k = base + 14 * j
      if (mesh[k + 13] !== 86 || mesh[k + 10] < 103 || mesh[k + 10] > 121) continue
      points.set(j, [
        ox + mesh.readInt16LE(k) / 100,
        oz + mesh.readInt16LE(k + 4) / 100,
        mesh.readInt16LE(k + 2) / 100,
      ])
    }
    if (!points.size) continue
    let idx = 0,
      tri = []
    for (let j = 0; j < count; j++) {
      idx = (idx + mesh.readUIntLE(base + 14 * n + j * size, size)) % 2 ** (8 * size)
      tri.push(points.get(idx))
      if (j % 3 !== 2) continue
      if (tri.every(Boolean)) {
        const zs = tri.map((p) => p[1])
        for (let z = Math.floor(Math.min(...zs)); z <= Math.max(...zs); z++) {
          if (!rows.has(z)) rows.set(z, [])
          rows.get(z).push(tri)
        }
      }
      tri = []
    }
  }
  return (x, z) => {
    const hits = []
    for (const [[a, b, h], [c, d, k], [e, f, l]] of rows.get(Math.floor(z)) ?? []) {
      const det = (c - a) * (f - b) - (d - b) * (e - a)
      if (!det) continue
      const u = ((x - a) * (f - b) - (z - b) * (e - a)) / det
      const v = ((c - a) * (z - b) - (d - b) * (x - a)) / det
      if (u >= -1e-7 && v >= -1e-7 && u + v <= 1.0000001) hits.push(h + (k - h) * u + (l - h) * v)
    }
    assert.ok(hits.length, 'Broken road at ' + [x, z])
    assert.ok(Math.max(...hits) - Math.min(...hits) < 0.011, 'Overlapping decks at ' + [x, z])
    return hits[0]
  }
}

function soil(x, z) {
  const a = 2 * Math.floor(x / 2),
    b = 2 * Math.floor(z / 2),
    u = (x - a) / 2,
    v = (z - b) / 2
  const at = (i, j) => sarrailSubgrade(i, j, fabreSubgrade(i, j, courtSubgrade(i, j, g(i, j))))
  return u + v <= 1
    ? at(a, b) * (1 - u - v) + at(a + 2, b) * u + at(a, b + 2) * v
    : at(a + 2, b + 2) * (u + v - 1) + at(a + 2, b) * (1 - v) + at(a, b + 2) * (1 - u)
}

export function checkBonneNouvelle(mesh, start, groups) {
  const road = asphalt(mesh, start, groups)
  const court = frame(188.55, -457.02, 0.151)
  const bend = ([u, v]) => court.p(u, v)
  // Two independent wheel tracks per direction, from the crossing above
  // the Gaumont ramp through both planted sections and the northern bend.
  const via = (u, z) => [u - 0.155 * z, z]
  const north = [...boulevard.slice(bendStart).map(bend), [92.22, -607.96], [92, -612]]
  const routes = [
    [
      [64.95, -154],
      [64.95, -326],
      [65.1, -390],
      [66.55, -408],
      [66.55, -516],
      [65.52, -545],
    ],
    [
      [69.73, -222],
      [69.73, -321],
      [68.52, -351],
      [68.52, -515],
      [66.5, -545],
    ],
  ]
  for (const route of routes) {
    const path = [...route.map(([u, z]) => via(u, z)), ...north]
    for (const track of [-0.82, 0, 0.82]) {
      let last
      for (let i = 1; i < path.length; i++) {
        const [a, b] = path[i - 1],
          [c, d] = path[i],
          len = Math.hypot(c - a, d - b)
        const count = Math.ceil(len * 4)
        for (let j = 0; j < count; j++) {
          const t = (j + 0.5) / count
          const x = a + (c - a) * t + (track * (b - d)) / len,
            z = Math.min(-154.01, b + (d - b) * t + (track * (c - a)) / len)
          const y = road(x, z)
          assert.ok(y > soil(x, z), 'Terrain pokes through at ' + [x, z, y, soil(x, z)])
          if (last) assert.ok(Math.abs(y - last) < 0.038, 'Step at ' + [x, z, y, last])
          last = y
        }
      }
    }
  }
  for (const x of [90, 92, 94]) assert.ok(Math.abs(road(x, -612) - g(x, -612)) < 0.001)
}
