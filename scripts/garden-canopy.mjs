import sharp from 'sharp'
import fs from 'node:fs'
import { ground, top } from './elevation.mjs'
import { inside } from './bounds.mjs'
import { axes, border, lake, gauges, projectGarden } from './garden-layout.mjs'

// Local maxima of the 50 cm surface model outside the glasshouses and
// formal walks. A peak may be a branch, so merge peaks by crown height.
const mask = await sharp('assets/garden.webp').ensureAlpha().raw().toBuffer()
const crowns = [],
  peaks = []
const walk = (x, z) => {
  const i = 4 * (Math.round((z + 845) * 10) * 3200 + Math.round((x + 760) * 10))
  return mask[i + 3] < 200 || mask[i] > 155
}
const h = (x, z) => top(x, z) - ground(x, z)
const skip = [
  [-681, -729, 27, 11],
  [-660, -770, 16, 16],
  [-660.5, -689.5, 4, 4],
  [-626, -725, 6, 4],
  [-536, -787, 10, 22],
]
for (let x = -722; x < -489; x += 0.5)
  for (let z = -793; z < -467; z += 0.5) {
    const y = h(x, z)
    if (y < 4.26 || y > 29 || walk(x, z) || !inside(x, z, border) || inside(x, z, lake)) continue
    const [u, v] = axes(x, z)
    if (
      (v < -37 && v > -64 && u > -65 && u < 98) ||
      (v > -34 && v < 28 && Math.abs(u) < 23) ||
      (v < -29 && v > -44 && u > -61 && u < 24) ||
      Math.hypot(u - 43, v + 19) < 8
    )
      continue
    if (skip.some(([a, b, w, d]) => Math.abs(x - a) < w && Math.abs(z - b) < d)) continue
    if (
      [
        [1, 0],
        [0, 1],
        [-1, 0],
        [0, -1],
        [1, 1],
        [-1, -1],
        [1, -1],
        [-1, 1],
      ].some(([dx, dz]) => h(x + dx, z + dz) > y + 0.067)
    )
      continue
    if (
      [
        [-0.7, 0],
        [0.7, 0],
        [0, 0.7],
        [0, -0.7],
      ].some(([dx, dz]) => walk(x + dx, z + dz))
    )
      continue
    peaks.push([x, z, Math.round(y * 10) / 10])
  }
for (let [x, z, y] of peaks.sort((a, b) => b[2] - a[2])) {
  const r = Math.max(1.83, Math.min(6.67, y * 0.335))
  if (crowns.some(([a, b, H, R]) => Math.hypot(x - a, z - b) < 1.01 * (r + R))) continue
  crowns.push([x, z, y, +r.toFixed(2)])
}
const colonnade = gauges.map(([u, v]) => {
  let peak = 0,
    s = u,
    t = v
  for (let i = -3; i <= 3; i += 0.5)
    for (let j = -2; j <= 2; j += 0.5) {
      let y = h(...projectGarden(u + i, v + j))
      if (y > peak) {
        peak = y
        s = u + i
        t = v + j
      }
    }
  return [s, t, Math.round(peak * 10) / 10]
})
// Clear the edges of paths, glasshouses and terraces before planting
// the lower storey. Density varies on either side of the arboretum.
const undergrowth = []
let seed = 1593
const random = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
for (let i = 0; i < 4800; i++) {
  const x = -718 + 220 * random(),
    z = -791 + 317 * random()
  const [u, v] = axes(x, z)
  if ((v > -64 && v < 28 && u > -62 && u < 97) || !inside(x, z, border) || inside(x, z, lake) || walk(x, z))
    continue
  if (
    skip.some(([a, b, w, d]) => Math.abs(x - a) < w + 2 && Math.abs(z - b) < d + 2) ||
    (x > -651 && z < -753)
  )
    continue
  const r = 0.48 + random() * 0.98
  if (
    [
      [r, 0],
      [-r, 0],
      [0, r],
      [0, -r],
    ].some(([a, b]) => walk(x + a, z + b))
  )
    continue
  if (Math.sin(0.37 * x) + Math.cos(0.29 * z) + random() * 1.25 < 0.52) continue
  undergrowth.push([+x.toFixed(2), +z.toFixed(2), +r.toFixed(2)])
}
// The walled Jardin de la Reine occupies the triangular block across
// rue du Faubourg Saint-Jaumes. Leave the buildings on its edges clear.
const reine = [
  [-778, -514],
  [-713, -607],
  [-688, -572],
  [-725, -530],
  [-742, -504],
]
const grove = [],
  candidates = []
for (let x = -778; x < -688; x += 0.5)
  for (let z = -607; z < -504; z += 0.5) {
    if (!inside(x, z, reine)) continue
    const y = h(x, z)
    if (y > 5 && y < 27) candidates.push([x, z, y])
  }
for (const [x, z, H] of candidates.sort((a, b) => b[2] - a[2])) {
  const r = Math.min(6.79, H * 0.354)
  if (!grove.some(([a, b, , R]) => Math.hypot(x - a, z - b) < 0.92 * (r + R)))
    grove.push([x, z, +H.toFixed(1), +r.toFixed(2)])
}
fs.writeFileSync('.cache/garden-canopy.json', JSON.stringify({ crowns, colonnade, undergrowth, grove }))
console.log(crowns.length, 'crowns', colonnade.map((p) => p[2]).join(' '))
