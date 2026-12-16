import { gzipSync, gunzipSync } from 'node:zlib'
import fs from 'node:fs'
import { ShapeUtils, Vector2 } from 'three'
export const pi = Math.PI,
  tau = pi * 2,
  cos = Math.cos,
  sin = Math.sin,
  hyp = Math.hypot
// Keep the reviewed façade style independent of the order and complexity of
// neighbouring buildings. New survey IDs get a stable FNV-1a seed.
const palettes = JSON.parse(fs.readFileSync(new URL('./palettes.json', import.meta.url)))
export function buildingPalette(id) {
  seed = palettes[id] ?? [...id].reduce((n, ch) => Math.imul(n ^ ch.charCodeAt(0), 16777619) >>> 0, 2166136261)
}
export function landscapePalette() {
  seed = 2202418081 // State at the start of the V9 tree inventory
}
let seed = 8675309,
  otherSeed = 439102,
  extension = false
export function extensionPalette(active) {
  if (active !== extension) {
    const saved = seed
    seed = otherSeed
    otherSeed = saved
    extension = active
  }
}
export const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
export const tint = (c, m) =>
  [16, 8, 0].reduce((s, i) => s + (Math.min(255, Math.round(((c >> i) & 255) * m)) << i), 0)
const heights = new Uint16Array(gunzipSync(fs.readFileSync('assets/heights.bin')).buffer)
export function g(x, z) {
  const a = Math.max(0, Math.min(2999.999, (x + 900) / 2)),
    b = Math.max(0, Math.min(1424.999, (z + 900) / 2))
  let i = Math.floor(a),
    j = Math.floor(b),
    k = j * 3001 + i,
    s = a - i,
    t = b - j
  return (
    ((heights[k] * (1 - s) + heights[k + 1] * s) * (1 - t) +
      (heights[k + 3001] * (1 - s) + heights[k + 3002] * s) * t) /
    100
  )
}
const groups = new Map()
const receipts = {}
let tracking
export function record(id) {
  if (!id) {
    tracking = null
    return
  }
  tracking = receipts[id] ??= {
    triangles: 0,
    low: Infinity,
    high: -Infinity,
    textures: 0,
    collapsed: 0,
    ranges: [],
  }
}
let detail = 0
export const tier = (n) => (detail = n)
function vertex(b, o, p, c, m, uv) {
  b.writeInt16LE(Math.round((p[0] - b.x) * 100), o)
  b.writeInt16LE(Math.round(p[1] * 100), o + 2)
  b.writeInt16LE(Math.round((p[2] - b.z) * 100), o + 4)
  b.writeInt16LE(Math.round(uv[0] * (m === 22 ? 16384 : 512)), o + 6)
  b.writeInt16LE(Math.round(uv[1] * (m === 22 ? 16384 : 512)), o + 8)
  b[o + 10] = c >> 16
  b[o + 11] = c >> 8
  b[o + 12] = c
  b[o + 13] = m
}
const zero = [0, 0]
export function tri(a, b, c, col, m = 0, u = zero, v = zero, w = zero) {
  // Drop collapsed faces at the centimetre resolution used by the file.
  // Cones, balusters and domes share a single vertex at each pole.
  const ax = Math.round(a[0] * 100),
    ay = Math.round(a[1] * 100),
    az = Math.round(a[2] * 100)
  const bx = Math.round(b[0] * 100) - ax,
    by = Math.round(b[1] * 100) - ay,
    bz = Math.round(b[2] * 100) - az
  const cx = Math.round(c[0] * 100) - ax,
    cy = Math.round(c[1] * 100) - ay,
    cz = Math.round(c[2] * 100) - az
  if (bx * cy === by * cx && bx * cz === bz * cx && by * cz === bz * cy) return
  if (tracking) {
    tracking.triangles++
    tracking.low = Math.min(tracking.low, a[1], b[1], c[1])
    tracking.high = Math.max(tracking.high, a[1], b[1], c[1])
    if (m >= 10) tracking.textures++
    if (
      (a[0] === b[0] && a[1] === b[1] && a[2] === b[2]) ||
      (b[0] === c[0] && b[1] === c[1] && b[2] === c[2])
    )
      tracking.collapsed++
  }
  let x = Math.round(a[0] / 120) * 120,
    z = Math.round(a[2] / 120) * 120
  const key = detail * 1000000 + x * 80 + z
  let batch = groups.get(key)
  if (!batch) groups.set(key, (batch = { index: groups.size, x, z, detail, blocks: [], size: 0 }))
  if (tracking) {
    const prev = tracking.ranges.at(-1)
    if (prev && prev[0] === batch.index && prev[1] + prev[2] === batch.size * 3) prev[2] += 3
    else tracking.ranges.push([batch.index, batch.size * 3, 3])
  }
  if (batch.size % 4096 === 0) {
    let buf = Buffer.allocUnsafe(4096 * 42)
    buf.x = x
    buf.z = z
    batch.blocks.push(buf)
  }
  const block = batch.blocks.at(-1),
    o = (batch.size++ % 4096) * 42
  vertex(block, o, a, col, m, u)
  vertex(block, o + 14, b, col, m, v)
  vertex(block, o + 28, c, col, m, w)
}
export function quad(a, b, c, d, col, m = 0, u = 0, v = 0, r = 1, t = 1) {
  tri(a, b, c, col, m, [u, v], [r, v], [r, t])
  tri(a, c, d, col, m, [u, v], [r, t], [u, t])
}
export function polygon(rings, project, col, m, uv = () => zero) {
  const points = rings.flat(),
    paths = rings.map((r) => r.map((p) => new Vector2(...project(p))))
  const indices = ShapeUtils.triangulateShape(paths[0], paths.slice(1))
  for (let [i, j, k] of indices)
    tri(points[i], points[j], points[k], col, m, uv(points[i]), uv(points[j]), uv(points[k]))
}
export function box(x, y, z, w, h, d, c, a = 0, m = 0) {
  const l = (w / 2) * cos(a),
    r = (w / 2) * sin(a),
    f = (d / 2) * cos(a),
    b = (d / 2) * sin(a)
  const p = [
      [x - l + b, y, z - r - f],
      [x + l + b, y, z + r - f],
      [x + l - b, y, z + r + f],
      [x - l - b, y, z - r + f],
    ],
    q = p.map(([x, y, z]) => [x, y + h, z])
  for (let i = 0; i < 4; i++) {
    let j = (i + 1) % 4
    quad(p[i], p[j], q[j], q[i], c, m)
  }
  quad(...q, c)
  quad(...p, tint(c, 0.8))
}
export function frame(x, z, a) {
  const p = (u, v = 0) => [x + cos(a) * u - sin(a) * v, z + sin(a) * u + cos(a) * v]
  return {
    p,
    box: (u, y, v, w, h, d, c, m = 0) => {
      let [i, j] = p(u, v)
      box(i, y, j, w, h, d, c, a, m)
    },
    point: (u, y, v = 0) => {
      let [i, j] = p(u, v)
      return [i, y, j]
    },
  }
}
export function lathe(x, y, z, profile, c, n = 14, offset = 0) {
  let p = profile.map(([r, h]) => [x + r * cos(offset), y + h, z + r * sin(offset)])
  for (let j = 1; j <= n; j++) {
    const a = offset + (j * tau) / n,
      q = profile.map(([r, h]) => [x + r * cos(a), y + h, z + r * sin(a)])
    for (let i = 1; i < profile.length; i++)
      quad(p[i - 1], q[i - 1], q[i], p[i], profile[i][2] ?? c, profile[i][3] ?? 0)
    p = q
  }
}
export function post(x, y, z, r, h, c, n = 8, r2 = r) {
  lathe(
    x,
    y,
    z,
    [
      [r, 0],
      [r2, h],
      [0, h],
    ],
    c,
    n,
  )
}
export function beam(a, b, r, c, n = 5) {
  let [x, y, z] = b.map((v, i) => v - a[i]),
    l = hyp(x, y, z),
    s = hyp(x, z)
  if (l < 0.001) return
  if (s < 0.001) return post(a[0], Math.min(a[1], b[1]), a[2], r, l, c, n)
  let v = [z / s, 0, -x / s],
    w = [(-y * x) / s / l, s / l, (-y * z) / s / l]
  const delta = (t) => v.map((v, i) => r * (cos(t) * v + sin(t) * w[i]))
  const add = (p, d) => p.map((x, i) => x + d[i])
  let d = delta(0)
  for (let i = 1; i <= n; i++) {
    let e = delta((i * tau) / n)
    quad(add(a, d), add(a, e), add(b, e), add(b, d), c)
    d = e
  }
}
export function pack() {
  fs.writeFileSync('.cache/rendered.json', JSON.stringify(receipts))
  const list = [],
    chunks = []
  for (let { x, z, detail, blocks, size } of groups.values()) {
    blocks[blocks.length - 1] = blocks.at(-1).subarray(0, (((size - 1) % 4096) + 1) * 42)
    const buf = Buffer.concat(blocks),
      count = size * 3,
      index = new Map(),
      unique = Buffer.allocUnsafe(buf.length)
    const refs = new Uint32Array(count)
    let n = 0
    for (let i = 0; i < count; i++) {
      let key = buf.toString('latin1', i * 14, i * 14 + 14),
        j = index.get(key)
      if (j === undefined) {
        j = n++
        index.set(key, j)
        buf.copy(unique, j * 14, i * 14, i * 14 + 14)
      }
      refs[i] = j
    }
    list.push([x, z, detail, count, n])
    // Store signed steps modulo the index width so repeated triangles compress well.
    for (let i = count - 1; i > 0; i--) refs[i] -= refs[i - 1]
    chunks.push(unique.subarray(0, n * 14), Buffer.from((n < 65536 ? Uint16Array.from(refs) : refs).buffer))
  }
  const json = JSON.stringify(list)
  const header = Buffer.from(json.padEnd(4 * Math.ceil(json.length / 4)))
  const offset = Buffer.alloc(4)
  offset.writeUInt32LE(header.length)
  const binary = Buffer.concat([offset, header, ...chunks])
  console.log(
    'groups',
    list.length,
    'triangles',
    list.reduce((s, g) => s + g[3] / 3, 0),
    'MiB',
    binary.length / 1048576,
  )
  fs.writeFileSync('assets/model.bin', gzipSync(binary, { level: 7 }))
}
