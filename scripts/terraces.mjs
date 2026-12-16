import { parapet, gardenLevel, gardenRim, stairHeight } from './terrace-levels.mjs'
import { frame, beam, post, polygon, quad, cos, sin, hyp } from './mesh.mjs'
const iron = 0x3f4340,
  cap = 0xe1d0b4,
  stone = 0xb6a187
function coping(a, b, rail) {
  const [x, y, z] = a,
    [u, v, w] = b,
    l = hyp(x - u, z - w)
  const at = (t, h = 0) => [x + (u - x) * t, y + (v - y) * t + h, z + (w - z) * t]
  for (const [r, h, c] of [
    [0.201, 0.043, stone],
    [0.225, 0.188, cap],
  ])
    beam(at(0, h), at(1, h), r, c, 8)
  const n = Math.ceil(l / 0.149)
  if (!rail) return
  for (let h of [0.42, 1.03, 1.148]) beam(at(0, h), at(1, h), 0.037, iron, 7)
  for (let i = 0; i < n; i++) post(...at(i / n, 0.31), i % 11 ? 0.017 : 0.047, 0.846, iron, 6)
  post(...at(1, 0.25), 0.047, 0.937, iron, 7)
}
export function terraces() {
  const foot = (x, z) => [x, gardenLevel(x, z), z]
  const edge = parapet.map(([x, z]) => foot(x, z))
  const inside = gardenRim.map(([x, z]) => foot(x, z))
  polygon([inside], ([x, y, z]) => [x, z], 0xdbcbb4, 250)
  for (let i = 0; i < edge.length; i++) {
    const a = edge[i],
      b = inside[i + 1]
    const floor = ([x, y, z]) => [x, y - 9.2, z]
    quad(floor(a), floor(b), b, a, stone, 250)
    if (i === edge.length - 1) continue
    coping(a, b, true)
    const l = hyp(a[0] - b[0], a[2] - b[2])
    const f = frame(a[0], a[2], Math.atan2(b[2] - a[2], b[0] - a[0]))
    for (let j = 0; j < Math.ceil(l / 5.5); j++) {
      const u = (j * l) / Math.ceil(l / 5.5),
        y = gardenLevel(...f.p(u))
      f.box(u, y - 9, 0.018, 0.48, 9.236, 0.55, 0xc8b59b, 250)
      f.box(u, y - 0.49, 0.053, 0.67, 0.181, 0.68, cap)
    }
    for (let h of [-0.39, -0.56]) beam([a[0], a[1] + h, a[2]], [b[0], b[1] + h, b[2]], 0.095, cap, 6)
  }
  // Close the two ends of the cap along the surveyed side streets.
  for (let i = edge.length; i < inside.length; i++) {
    const a = inside[i],
      b = inside[(i + 1) % inside.length]
    quad([a[0], a[1] - 9, a[2]], [b[0], b[1] - 9, b[2]], b, a, stone, 250)
  }
  const f = frame(-405.86, -489.1, 0.237),
    p = f.point,
    b = f.box
  const stair = stairHeight
  for (let i = 0; i < 14; i++) {
    const u = 3.84 - (i + 0.5) * 1.156,
      h = stair(u)
    b(u, 31.29, 1.665, 1.156, h - 31.29, 3.28, 0xc8b9a3, 250)
    b(u + 0.517, h - 0.084, 1.665, 0.126, 0.094, 3.273, cap)
  }
  for (let [u, v] of [
    [-25.64, -12.344],
    [3.84, 12.11],
  ]) {
    const y = stair((u + v) / 2)
    b((u + v) / 2, 31.25, 1.668, v - u, y - 31.25, 3.337, 0xcabdac, 250)
  }
  for (let i = -25; i < 12; i++) {
    const h = stair(i + 0.5),
      upper = 36.071 - i * 0.024
    b(i + 0.5, 31.4, 0.019, 1, h - 31.38, 0.294, stone, 250)
    b(i + 0.5, 31.4, 4.98, 1, upper - 31.4, 3.45, 0xcebea4, 250)
    b(i + 0.5, upper - 0.268, 3.28, 1, 0.28, 0.352, cap)
    if (i >= -25 && i < 4) coping(p(i, stair(i), 0.022), p(i + 1, stair(i + 1), 0.022), true)
    if (i > -10) coping(p(i, upper, 3.34), p(i + 1, upper - 0.024, 3.34), true)
  }

  // Wall at the western landing continues towards the faculty.
  b(-27.742, 31.97, 2.884, 4.286, 4.316, 1.024, stone, 250)
  b(-27.742, 36.244, 2.884, 4.316, 0.146, 1.176, cap)
  coping(p(-29.846, 36.37, 2.549), p(-25.593, 36.37, 2.549), true)
  // Narrow fascia, coping and shade of the low volume B138222.
  const block = frame(-437.785, -494.176, 0.216)
  block.box(0, 34.896, 0, 4.271, 0.231, 0.427, 0xcebc9a)
  for (let j = -4; j <= 4; j++) block.box(j * 0.383, 32.394, 0.103, 0.099, 2.522, 0.169, stone)
  for (let u of [-21.35, -16.51, 7.34]) {
    const h = stair(u)
    b(u, h - 0.12, 1.71, 1.918, 0.436, 0.514, stone)
    b(u, h + 0.309, 1.71, 2.131, 0.119, 0.636, cap)
  }
}
