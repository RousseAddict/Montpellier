import { frame, quad, post, beam, tier, g } from './mesh.mjs'
import { railSection, courtUV } from './corum-levels.mjs'
const f = frame(188.55, -457.02, 0.151),
  p = f.point
const stone = 0xb4a994,
  steel = 0x545253
const end = -132.564171
const upper = [
  [-360, 139.61, 21.36],
  [-340, 130.15, 23.49],
  [-318, 119.9, 26.81],
  [-305.4, 114.9, 27.31],
  [-283.1, 107, 28],
  [-276.4, 104.7, 28.2],
  [-261.1, 100, 29.1],
  [-245.4, 95.9, 29.5],
  [-230.1, 92.2, 30],
  [-214.3, 89, 30.7],
  [-198.8, 86.3, 31.3],
  [-183.4, 84.2, 31.9],
  [-167.9, 82.7, 32.4],
  [-152.5, 81.4, 32.53],
  [-137, 80.6, 32.6],
  [-130.279, 80.52, 32.62],
]
function roadSection(v, t, h) {
  const z = v + 2.285 * Math.max(0, 1 - (end - v) / 16)
  const j = upper.findIndex(([d]) => d >= z)
  const [a, x, y] = upper[Math.max(0, j - 1)],
    [b, r, k] = upper[Math.max(1, j)]
  const u = (z - a) / (b - a)
  const near = Math.min(1, (z + 360) / 16)
  return p(x + (r - x) * u + 0.962696 * t, y + (k - y) * u + h * near, z - 0.270589 * t)
}
function lateral(v, w, h) {
  const [u, y, s] = railSection(v)
  const normal = w / Math.hypot(1, s)
  // The endpoint normal is shared exactly with the old section at Joffre.
  const a = Math.max(0, 1 - (end - v) / 11)
  return p(u + normal * (1 - a) + w * 0.962696 * a, y + h, v + normal * s * (1 - a) - w * 0.270589 * a)
}
export function railwayNorth() {
  for (const [start, stop, open] of [
    [-360, -312.7, 0],
    [-312.7, -299.4, 1],
    [-299.4, -279.2, 0],
    [-279.2, -248.5, 1],
    [-248.5, -206, 0],
    [-206, -188.3, 1],
    [-188.3, end, 0],
  ]) {
    const n = Math.ceil((stop - start) / 2.52),
      step = (stop - start) / n
    for (let j = 0; j < n; j++) {
      const a = start + j * step,
        z = a + step,
        q = (x, h) => lateral(a, x, h),
        r = (x, h) => lateral(z, x, h)
      const strip = (l, u, y, k, col, m = 0) => quad(q(l, y), q(u, k), r(u, k), r(l, y), col, m)
      strip(-5.96, 5.83, 0.014, 0.014, 0x867966, 36)
      if (open) strip(-5.96, 5.83, -0.61, -0.61, 0x766e65)
      for (let s of [-1, 1]) {
        const x = s * 1.88,
          w = s < 0 ? -5.96 : 5.83
        for (let d of [-0.718, 0.718]) {
          let l = x + d
          strip(l - 0.076, l - 0.052, 0.072, 0.183, 0x674835)
          strip(l - 0.052, l + 0.052, 0.183, 0.183, 0xc8c6b9)
          strip(l + 0.052, l + 0.076, 0.183, 0.072, 0x64402c)
        }
        strip(w, w, open ? -0.61 : -7.9, 0.31, open ? steel : stone, open ? 0 : 250)
        strip(w, w - s * 0.4, 0.31, 0.31, 0xd0c1a8, 250)
        for (let h of [0.42, 1.26]) beam(q(w, h), r(w, h), 0.045, steel, 5)
        beam(q(w, 0.31), q(w, 1.28), 0.04, steel, 5)
        if (j % 10 === 1) {
          const arm = x + s * 2.98
          beam(q(arm, 0.13), q(arm, 7.52), 0.118, steel, 6)
          beam(q(arm, 7.47), q(x, 5.95), 0.049, steel, 6)
          beam(q(arm, 4.69), q(x, 5.36), 0.056, steel, 6)
        }
        tier(1)
        for (let h of [5.31, 5.97]) beam(q(x, h), r(x, h), 0.026, steel, 4)
        for (let k = 0; k < 4; k++) {
          const t = a + ((k + 0.5) * step) / 4
          quad(
            lateral(t - 0.117, x - 1.29, 0.084),
            lateral(t - 0.117, x + 1.29, 0.084),
            lateral(t + 0.117, x + 1.29, 0.084),
            lateral(t + 0.117, x - 1.29, 0.084),
            0xa89b87,
          )
        }
        tier(0)
      }
      if (open && (j === 0 || j === n - 1)) {
        const t = j ? r : q
        quad(t(-5.96, -8.32), t(5.83, -8.32), t(5.83, -0.603), t(-5.96, -0.603), stone, 250)
      }
      // The raised carriageway parallels the railway on its western edge.
      const lane = (l, u, y, t, col, m = 0) =>
        quad(roadSection(a, l, y), roadSection(a, u, t), roadSection(z, u, t), roadSection(z, l, y), col, m)
      lane(-2.23, 2.23, 0, 0, 0x676567, 86)
      lane(-2.23, 2.23, -0.62, -0.62, 0x68655d)
      for (const w of [-2.23, 2.23]) {
        const dir = w < 0 ? 1 : -1
        lane(w, w, -0.62, 0.31, 0xbeb8aa, 250)
        lane(w, w + dir * 0.36, 0.31, 0.31, 0xd6c8ad)
        lane(w + dir * 0.52, w + dir * 0.65, 0.018, 0.018, 0xe5dfcc)
        beam(roadSection(a, w, 0.99), roadSection(z, w, 0.99), 0.045, steel)
        beam(roadSection(a, w, 0.31), roadSection(a, w, 0.99), 0.047, steel)
      }
      if (!open && j % 7 === 3) {
        const [x, y, v] = roadSection(a, 0, -0.57)
        post(x, 19.23, v, 0.71, y - 19.23, stone, 12, 1.02)
      }
    }
  }
}
// Green margins and gates in front of the five houses along the tram.
export function villaPlots(trees) {
  for (let [u, v, h] of [
    [102, -207, 6.3],
    [129, -234, 6.1],
    [141, -224, 7.6],
    [115, -233, 10.4],
    [112, -217, 11.2],
    [120, -211, 9.5],
    [129, -215, 9.3],
    [150, -214, 8.4],
    [191, -205.7, 6.8],
    [183, -176, 7.5],
    [141, -182, 6.4],
    [126, -181, 5.8],
    [122, -216, 9],
    [134, -215, 9],
    [138, -215, 7],
    [159, -214, 8],
    [169, -211, 6],
    [184, -206, 9],
    [113, -225, 11],
    [114, -237, 10],
    [102, -165, 8],
    [100, -159, 8],
    [111, -174, 9],
    [127, -177, 5.6],
    [133, -179, 6.3],
    [148, -179, 7.2],
    [163, -175, 6.7],
    [166, -176, 8.1],
  ]) {
    if (
      !trees.some(([x, z]) => {
        const [r, t] = courtUV(x, z)
        return Math.hypot(r - u, t - v) < 2.4
      })
    )
      trees.push([...f.p(u, v), h])
  }
}
export function villaFences() {
  for (const [l, r, v, z] of [
    [121, 137, -196.7, -195.21],
    [137, 149, -195.21, -194.32],
    [149, 158, -194.32, -193.59],
    [170, 183, -193.5, -192.18],
    [117, 138, -177.81, -175.26],
    [138, 154, -175.26, -173.6],
    [154, 167, -173.6, -172.1],
  ]) {
    const n = Math.ceil((r - l) / 0.24),
      q = (i, h) => {
        let x = l + ((r - l) * i) / n,
          u = v + ((z - v) * i) / n
        return p(x, g(...f.p(x, u)) + h, u)
      }
    for (let j = 0; j < n; j++) {
      const door = j < 12
      if (!door) quad(q(j, -0.17), q(j + 1, -0.17), q(j + 1, 0.47), q(j, 0.47), 0xd2b999, 250)
      beam(q(j, door ? 0.05 : 0.47), q(j, 1.29), 0.022, steel, 4)
      if (j === 0 || j === 12 || j === n - 1) post(...q(j, -0.06), 0.202, 1.59, 0xd3c8b6, 4)
    }
    for (let h of [0.55, 1.22]) beam(q(0, h), q(n, h), 0.037, steel)
  }
}
