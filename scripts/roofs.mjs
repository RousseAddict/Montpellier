import { source } from './survey.mjs'
import { top } from './elevation.mjs'
import fs from 'node:fs'
import { ShapeUtils, Vector2 } from 'three'
const info = new Map(JSON.parse(fs.readFileSync('.cache/pass1.json')).map((r) => [r.id, r]))
const grid = new Uint16Array(12000 * 5700)
function quantile(series, p) {
  return series.length ? series[Math.floor((series.length - 1) * p)] : null
}
function compare(id, f) {
  const row = info.get(id)
  let minimum = Infinity,
    maximum = -Infinity,
    count = 0
  const samples = new Map()
  for (let [kind, rings] of f) {
    if (kind === 'G') for (let [x, y, z] of rings[0]) minimum = Math.min(minimum, y / 100)
    if (kind !== 'R') continue
    count++
    const paths = rings.map((r) => r.map(([x, y, z]) => new Vector2(x / 100, z / 100)))
    const vectors = rings.flat().map(([x, y, z]) => [x / 100, y / 100, z / 100])
    const triangles = ShapeUtils.triangulateShape(paths[0], paths.slice(1))
    for (let [i, j, k] of triangles) {
      const [x, y, z] = vectors[i],
        [a, b, c] = vectors[j],
        [l, m, n] = vectors[k]
      maximum = Math.max(y, b, m, maximum)
      const den = (c - n) * (x - l) + (l - a) * (z - n)
      if (!den) continue
      for (let u = Math.ceil(2 * Math.min(x, l, a)) / 2; u <= Math.max(x, l, a); u += 0.5)
        for (let v = Math.ceil(2 * Math.min(z, n, c)) / 2; v <= Math.max(z, n, c); v += 0.5) {
          const s = ((c - n) * (u - l) + (l - a) * (v - n)) / den,
            t = ((n - z) * (u - l) + (x - l) * (v - n)) / den
          if (s < 0 || t < 0 || s + t > 1) continue
          const key = (v + 900) * 24000 + (u + 900) * 2
          const h = y * s + b * t + m * (1 - s - t)
          if (h > (samples.get(key) || 0)) samples.set(key, h)
        }
    }
  }
  let deltas = [],
    overlap = 0
  for (let [k, h] of samples) {
    if (grid[k]) overlap++
    if (!id.includes('.')) grid[k] = Math.max(grid[k], Math.round(h * 100))
    if (!samples.has(k - 2) || !samples.has(k + 2) || !samples.has(k - 24000) || !samples.has(k + 24000)) continue
    const x = (k % 12000) * 0.5 - 900,
      z = Math.floor(k / 12000) * 0.5 - 900
    let measured = top(x, z)
    if (measured > 0) deltas.push(+(measured - h).toFixed(2))
  }
  const edgeOnly = deltas.length < 1
  if (edgeOnly)
    for (let [k, h] of samples) {
      const x = (k % 12000) * 0.5 - 900,
        z = Math.floor(k / 12000) * 0.5 - 900
      const measured = top(x, z)
      if (measured > 0) deltas.push(+(measured - h).toFixed(2))
    }
  deltas.sort((a, b) => a - b)
  const median = quantile(deltas, 0.5),
    q1 = quantile(deltas, 0.25),
    q3 = quantile(deltas, 0.75)
  const mad = quantile(
    deltas.map((d) => Math.abs(d - median)).sort((a, b) => a - b),
    0.5,
  )
  const stable =
    deltas.length >= 55 && row.raised > 85 && Math.max(row.ign, row.cadastre) > 72 && q3 - q1 < 0.67 && mad < 0.32
  const custom = [
    'B102558',
    'B102810',
    'B100663',
    'B106856',
    'B140050',
    'B137169',
    'B145689',
    'B139045',
    'B145523',
    'B137061',
  ].includes(id)
  const adjust =
    id === 'B100726'
      ? median
      : !custom && stable && Math.abs(median) > 0.42 && Math.abs(median) < 4.4 && maximum + median - minimum > 3.2
        ? median
        : 0
  const duplicate = id.includes('.') && overlap > samples.size * 0.12
  const absent =
    !custom &&
    !id.includes('.') &&
    row.raised < 28 &&
    row.ign < 9 &&
    row.cadastre < 9 &&
    median < -2.6 &&
    deltas.length >= 12
  // The two small blocks south of Richter have become an open car park.
  const omit = ['B100565', 'B100578'].includes(id)
    ? 'orthophoto + LiDAR + IGN'
    : duplicate
      ? 'roof overlap'
      : absent
        ? 'unsupported by all three sources'
        : ''
  return {
    ...row,
    minimum,
    maximum,
    roofFaces: count,
    edgeOnly,
    samples: deltas.length,
    median,
    mad,
    adjust,
    omit,
  }
}
const out = source().map((b) => compare(...b))
fs.writeFileSync('.cache/pass2.json', JSON.stringify(out))
console.log({
  checked: out.length,
  samples: out.reduce((s, r) => s + r.samples, 0),
  noInterior: out.filter((r) => !r.samples).length,
  within1m: out.filter((r) => r.samples && Math.abs(r.median) < 1).length,
  adjusted: out.filter((r) => r.adjust).length,
  omitted: out.filter((r) => r.omit).length,
})
console.log(
  out
    .filter((r) => r.omit)
    .slice(0, 8)
    .map((r) => [r.id, r.area, r.median, r.omit]),
)
console.log(
  'Largest outliers',
  out
    .filter((r) => !r.omit && r.area > 160 && Math.abs(r.median) > 3.5)
    .map((r) => [r.id, r.x, r.z, r.area, r.median, r.mad])
    .slice(0, 25),
)
