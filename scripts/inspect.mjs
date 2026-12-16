import fs from 'node:fs'
import { project } from './projection.mjs'
import sharp from 'sharp'
import { gunzipSync } from 'node:zlib'
import assert from 'node:assert/strict'
const loaded = (n) => JSON.parse(fs.readFileSync('.cache/' + n + '.json'))
const rendered = loaded('rendered'),
  levels = loaded('levels'),
  audit = loaded('pass2')
const ids = Object.keys(rendered),
  rows = new Map(audit.map((row) => [row.id, row]))
const model = gunzipSync(fs.readFileSync('assets/model.bin'))
const start = model.readUInt32LE(0) + 4
const groups = JSON.parse(model.subarray(4, start))
let offset = start,
  total = 0
const geo = groups.map(([x, z, level, count, n]) => {
  const pos = new Int16Array(model.buffer, model.byteOffset + offset, 7 * n)
  offset += n * 14
  const indices =
    n < 65536
      ? new Uint16Array(model.buffer, model.byteOffset + offset, count)
      : new Uint32Array(Uint8Array.from(model.subarray(offset, offset + count * 4)).buffer)
  for (let i = 1; i < count; i++) indices[i] += indices[i - 1]
  for (let i = 0; i < count; i++) if (indices[i] >= n) throw Error('invalid vertex ' + i)
  offset += indices.byteLength
  total += count / 3
  return { x, z, pos, indices }
})
assert.equal(offset, model.length)
assert.equal(ids.length, audit.filter((r) => !r.omit).length)
for (let [i, id] of ids.entries()) {
  const r = rows.get(id),
    m = rendered[id]
  let points = 0,
    x0 = Infinity,
    x1 = -Infinity,
    y0 = Infinity,
    y1 = -Infinity,
    z0 = Infinity,
    z1 = -Infinity
  for (let [b, s, n] of m.ranges) {
    const { x, z, pos, indices } = geo[b]
    assert.ok(s + n <= indices.length)
    for (let j = s; j < s + n; j++) {
      const k = indices[j] * 7,
        a = x + pos[k] / 100,
        y = pos[k + 1] / 100,
        c = z + pos[k + 2] / 100
      x0 = Math.min(x0, a)
      x1 = Math.max(x1, a)
      y0 = Math.min(y0, y)
      y1 = Math.max(y1, y)
      z0 = Math.min(z0, c)
      z1 = Math.max(z1, c)
      points++
    }
  }
  assert.equal(points, m.triangles * 3)
  assert.ok(y1 > y0 && x1 > x0 && z1 > z0, id)
  const size = Math.hypot(x1 - x0, y1 - y0, z1 - z0) * 1.048
  Object.assign(r, {
    i,
    triangles: m.triangles,
    span: +size.toFixed(2),
    meshLow: y0,
    meshHigh: y1,
    levels: levels[id],
    textureTriangles: m.textures,
  })
  await project(r, m.ranges, geo, x0, z0, x1, z1, i === ids.length - 1)
}
fs.mkdirSync('.cache/sheets', { recursive: true })
for (let sheet = 0; sheet < Math.ceil(ids.length / 40); sheet++) {
  const path = '.cache/plates/' + sheet + '.png'
  const { data, info } = await sharp(path).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  assert.equal(info.width, 1920)
  assert.equal(info.height, 1320)
  for (let j = 0; j < 40 && sheet * 40 + j < ids.length; j++) {
    const o = rows.get(ids[sheet * 40 + j])
    o.pixels = []
    o.edges = 0
    const left = (j % 4) * 480,
      y = Math.floor(j / 4) * 132
    for (let v = 0; v < 3; v++) {
      let visible = 0
      for (let u = 0; u < 160; u++)
        for (let t = 0; t < 132; t++) {
          const k = ((y + t) * 1920 + left + v * 160 + u) * 3
          if (Math.abs(data[k] - 21) + Math.abs(data[k + 1] - 36) + Math.abs(data[k + 2] - 49) < 11) continue
          visible++
          if (u === 0 || u === 159 || t === 0 || t === 131) o.edges++
        }
      o.pixels.push(visible)
    }
    if (o.pixels.some((n) => !n)) throw Error('Empty view ' + o.id)
    o.ratio = +((o.pixels[0] * (o.span / 132) ** 2) / o.area).toFixed(2)
    o.residual = +(o.median - o.adjust).toFixed(2)
    o.flags = []
    if (o.edgeOnly || o.finalEdge) o.flags.push('Contour seul')
    if (Math.max(Math.abs(o.residual), Math.abs(o.finalMedian)) > 1.5) o.flags.push('Altitude')
    if (Math.max(o.ign, o.cadastre) < 60) o.flags.push('Emprise')
    if (o.ratio < 0.66 || o.ratio > 1.58) o.flags.push('Débord ou retrait')
    if (o.edges) o.flags.push('Cadrage')
  }
  await sharp(path)
    .webp({ quality: 86, effort: 3 })
    .toFile('.cache/sheets/' + sheet + '.webp')
}
const kept = ids.map((id) => rows.get(id))
const stats = {
  rendered: kept.length,
  finalSamples: kept.reduce((s, r) => s + r.finalCount, 0),
  finalEdge: kept.filter((r) => r.finalEdge).length,
  finalWithin1: kept.filter((r) => !r.finalEdge && Math.abs(r.finalMedian) <= 1).length,
  finalHigh: kept.filter((r) => Math.abs(r.finalMedian) > 1.5).length,
  views: kept.length * 3,
  total,
  samples: kept.reduce((s, r) => s + r.samples, 0),
  edge: kept.filter((r) => r.edgeOnly).length,
  within1: kept.filter((r) => !r.edgeOnly && Math.abs(r.residual) <= 1).length,
  adjusted: kept.filter((r) => r.adjust).length,
  levels: kept.filter((r) => r.levels).length,
  consistent: kept.filter((r) => !r.flags.length).length,
  clipped: kept.filter((r) => r.edges).length,
}
console.log(stats)
for (let f of ['Contour seul', 'Altitude', 'Emprise', 'Débord ou retrait', 'Cadrage'])
  console.log(f, kept.filter((r) => r.flags.includes(f)).length)
console.log(
  'ratio lowest',
  kept
    .sort((a, b) => a.ratio - b.ratio)
    .slice(0, 12)
    .map((r) => [r.id, r.area, r.ratio]),
)
fs.writeFileSync('.cache/pass3.json', JSON.stringify({ stats, rows: audit }))
